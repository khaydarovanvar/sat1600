/* English Academy · unit b1-u9 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-rel-def", level: "b1", unit: "b1-u9", title: "Defining relative clauses",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to say exactly which person, thing, place or time you mean with defining relative clauses (who, which, that, whose, where, when), leave out the pronoun when it is the object, and avoid an extra pronoun.",
      ru: "Вы научитесь точно указывать, о каком человеке, предмете, месте или времени идёт речь, с помощью определительных придаточных (who, which, that, whose, where, when), опускать местоимение, когда оно является дополнением, и не добавлять лишнее местоимение.",
      uz: "Siz aniqlovchi nisbiy ergash gaplar (who, which, that, whose, where, when) yordamida qaysi odam, narsa, joy yoki vaqt haqida gapirayotganingizni aniq aytishni, olmosh to‘ldiruvchi bo‘lganda uni tushirib qoldirishni va ortiqcha olmosh qo‘shmaslikni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Which one? who, which, that, whose, where, when", ru: "Который? who, which, that, whose, where, when", uz: "Qaysi biri? who, which, that, whose, where, when" },
        body: {
          en: "A defining relative clause comes straight after a noun and tells us WHICH person, thing, place or time we mean. Without it, the sentence is not clear: The man is my uncle. (Which man?) → The man who is standing by the door is my uncle. The clause is necessary information, so we don't use commas. The relative pronoun takes the place of he, she, it or they and joins two ideas into one sentence.",
          ru: "Определительное придаточное стоит сразу после существительного и сообщает, КАКОГО именно человека, предмет, место или время мы имеем в виду. Без него предложение непонятно: The man is my uncle. (Какой мужчина?) → The man who is standing by the door is my uncle. Это необходимая информация, поэтому запятые не ставятся. Относительное местоимение заменяет he, she, it или they и соединяет две мысли в одно предложение — как русское «который».",
          uz: "Aniqlovchi nisbiy ergash gap otdan darhol keyin keladi va AYNAN qaysi odam, narsa, joy yoki vaqtni nazarda tutayotganimizni bildiradi. Usiz gap tushunarsiz: The man is my uncle. (Qaysi erkak?) → The man who is standing by the door is my uncle. Bu zarur ma’lumot, shuning uchun vergul qo‘yilmaydi. Nisbiy olmosh he, she, it yoki they o‘rnini egallaydi va ikki fikrni bitta gapga birlashtiradi. E’tibor bering: o‘zbek tilida aniqlovchi otdan OLDIN keladi (eshik oldida turgan erkak), ingliz tilida esa otdan KEYIN.",
        },
        rules: [
          { en: "who / that → people: the girl who sings in the choir", ru: "who / that → люди: the girl who sings in the choir", uz: "who / that → odamlar: the girl who sings in the choir" },
          { en: "which / that → things and animals: the bus which goes to the airport", ru: "which / that → предметы и животные: the bus which goes to the airport", uz: "which / that → narsalar va hayvonlar: the bus which goes to the airport" },
          { en: "whose → possession (his / her / their): the boy whose father is a pilot", ru: "whose → принадлежность (his / her / their), «чей»: the boy whose father is a pilot", uz: "whose → egalik (his / her / their), «kimning»: the boy whose father is a pilot" },
          { en: "where → places (= in / at which): the café where we met", ru: "where → места (= in / at which), «где»: the café where we met", uz: "where → joylar (= in / at which), «qayerda»: the café where we met" },
          { en: "when → times: the day when we arrived", ru: "when → время, «когда»: the day when we arrived", uz: "when → vaqt, «qachon»: the day when we arrived" },
        ],
        pattern: "noun + who / which / that / whose / where / when + clause (no commas)",
      },
      {
        t: "explain",
        head: { en: "Subject or object? When you can leave the pronoun out", ru: "Подлежащее или дополнение? Когда местоимение можно опустить", uz: "Ega yoki to‘ldiruvchi? Olmoshni qachon tushirib qoldirish mumkin" },
        body: {
          en: "Look at the word after who / which / that. If a verb comes next, the pronoun is the subject of the clause and you must keep it: the man who lives next door. If a new subject comes next (I, you, my sister…), the pronoun is the object and you can leave it out. This is very common in speech: the book (that) I read, the people (who) we met. The pronoun already replaces the object, so never add it, him, her or them at the end. Prepositions usually go at the end of the clause.",
          ru: "Посмотрите на слово после who / which / that. Если дальше идёт глагол, местоимение — подлежащее придаточного, и его нужно сохранить: the man who lives next door. Если дальше идёт новое подлежащее (I, you, my sister…), местоимение — дополнение, и его можно опустить. В разговорной речи так говорят очень часто: the book (that) I read, the people (who) we met. Местоимение уже заменяет дополнение, поэтому никогда не добавляйте в конце it, him, her или them. Предлоги обычно ставятся в конец придаточного.",
          uz: "who / which / that dan keyingi so‘zga qarang. Agar undan keyin fe’l kelsa, olmosh ergash gapning egasi bo‘ladi va uni qoldirish shart: the man who lives next door. Agar undan keyin yangi ega kelsa (I, you, my sister…), olmosh to‘ldiruvchi bo‘ladi va uni tushirib qoldirish mumkin. Og‘zaki nutqda bu juda ko‘p uchraydi: the book (that) I read, the people (who) we met. Olmosh to‘ldiruvchining o‘rnini allaqachon egallagan, shuning uchun oxiriga it, him, her yoki them qo‘shmang. Predloglar odatda ergash gapning oxiriga qo‘yiladi.",
        },
        rules: [
          { en: "Subject → keep it: the woman who lives upstairs (who + verb)", ru: "Подлежащее → сохраняем: the woman who lives upstairs (who + глагол)", uz: "Ega → qoldiramiz: the woman who lives upstairs (who + fe’l)" },
          { en: "Object → you can drop it: the woman (who) I met at work (who + I + verb)", ru: "Дополнение → можно опустить: the woman (who) I met at work (who + I + глагол)", uz: "To‘ldiruvchi → tushirish mumkin: the woman (who) I met at work (who + I + fe’l)" },
          { en: "No extra pronoun: the book that I read ✓ · the book that I read it ✗", ru: "Без лишнего местоимения: the book that I read ✓ · the book that I read it ✗", uz: "Ortiqcha olmoshsiz: the book that I read ✓ · the book that I read it ✗" },
          { en: "Preposition at the end: the flat (that) we live in · the man (who) I spoke to", ru: "Предлог в конце: the flat (that) we live in · the man (who) I spoke to", uz: "Predlog oxirida: the flat (that) we live in · the man (who) I spoke to" },
          { en: "where = in which: the town where I was born = the town (that) I was born in", ru: "where = in which: the town where I was born = the town (that) I was born in", uz: "where = in which: the town where I was born = the town (that) I was born in" },
        ],
        pattern: "the film (that) we watched · the man who called (who must stay)",
      },
      {
        t: "explain",
        head: { en: "that or which? And why not what?", ru: "that или which? И почему не what?", uz: "that yoki which? Va nega what emas?" },
        body: {
          en: "In defining clauses, that is the most common choice for things in everyday English; which is also correct and sounds a little more formal. For people, who is more common, but that is fine too. Never use which for people. Never use what after a noun: what already means 'the thing that', so it has no noun before it: What I need is a holiday. Russian speakers often say 'the book what…' because of что; Uzbek speakers sometimes forget the pronoun completely.",
          ru: "В определительных придаточных для предметов в повседневном английском чаще всего используют that; which тоже правильно и звучит чуть официальнее. Для людей чаще говорят who, но that тоже возможно. Никогда не используйте which для людей. Никогда не ставьте what после существительного: what уже значит «то, что», поэтому перед ним нет существительного: What I need is a holiday. Русскоязычные часто говорят «the book what…» из-за слова «что».",
          uz: "Aniqlovchi ergash gaplarda narsalar uchun kundalik ingliz tilida ko‘pincha that ishlatiladi; which ham to‘g‘ri va biroz rasmiyroq eshitiladi. Odamlar uchun ko‘pincha who ishlatiladi, lekin that ham bo‘ladi. Odamlar uchun hech qachon which ishlatmang. Otdan keyin hech qachon what qo‘ymang: what o‘zi «… narsa» degan ma’noni beradi, shuning uchun undan oldin ot kelmaydi: What I need is a holiday. O‘zbek tilida so‘zlashuvchilar ba’zan olmoshni butunlay unutib qo‘yishadi: the man lives next door ✗.",
        },
        rules: [
          { en: "Things: the car that / which I bought — both correct, that is more common in speech.", ru: "Предметы: the car that / which I bought — оба варианта верны, в речи чаще that.", uz: "Narsalar: the car that / which I bought — ikkalasi ham to‘g‘ri, og‘zaki nutqda that ko‘proq." },
          { en: "People: the teacher who / that taught me — not which.", ru: "Люди: the teacher who / that taught me — не which.", uz: "Odamlar: the teacher who / that taught me — which emas." },
          { en: "the film what we saw ✗ → the film that we saw ✓", ru: "the film what we saw ✗ → the film that we saw ✓", uz: "the film what we saw ✗ → the film that we saw ✓" },
          { en: "what = the thing(s) that, with no noun before it: I didn't understand what he said.", ru: "what = «то, что», без существительного перед ним: I didn't understand what he said.", uz: "what = «… narsa(lar)», undan oldin ot yo‘q: I didn't understand what he said." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "The woman who lives upstairs is a nurse.", tr: { ru: "Женщина, которая живёт этажом выше, — медсестра.", uz: "Yuqori qavatda yashaydigan ayol hamshira." }, hl: "who lives upstairs" },
          { en: "This is the bus that goes to Chorsu Bazaar.", tr: { ru: "Это автобус, который идёт до базара Чорсу.", uz: "Bu Chorsu bozoriga boradigan avtobus." }, hl: "that goes to Chorsu Bazaar" },
          { en: "I've lost the book which you lent me.", tr: { ru: "Я потерял книгу, которую ты мне одолжил.", uz: "Sen menga bergan kitobni yo‘qotib qo‘ydim." }, hl: "which you lent me" },
          {
            en: "The book I'm reading now is really exciting.", tr: { ru: "Книга, которую я сейчас читаю, очень увлекательная.", uz: "Hozir o‘qiyotgan kitobim juda qiziqarli." }, hl: "The book I'm reading",
            note: { en: "No pronoun: I is the subject, so that / which (the object) can go.", ru: "Местоимения нет: подлежащее — I, поэтому that / which (дополнение) можно опустить.", uz: "Olmosh yo‘q: ega — I, shuning uchun that / which (to‘ldiruvchi) tushib qolishi mumkin." },
          },
          { en: "Aziz is the boy whose father is a pilot.", tr: { ru: "Азиз — тот мальчик, чей папа лётчик.", uz: "Aziz — otasi uchuvchi bo‘lgan bola." }, hl: "whose father" },
          { en: "That's the café where we first met.", tr: { ru: "Это то кафе, где мы впервые встретились.", uz: "Bu biz ilk bor uchrashgan kafe." }, hl: "where we first met" },
          { en: "I'll never forget the day when I got my exam results.", tr: { ru: "Я никогда не забуду день, когда получил результаты экзамена.", uz: "Imtihon natijalarimni olgan kunimni hech qachon unutmayman." }, hl: "when I got my exam results" },
          { en: "Do you know anyone who speaks Korean?", tr: { ru: "Ты знаешь кого-нибудь, кто говорит по-корейски?", uz: "Koreyscha gapiradigan birortasini taniysanmi?" }, hl: "who speaks Korean" },
          {
            en: "The flat we live in has two bedrooms.", tr: { ru: "В квартире, в которой мы живём, две спальни.", uz: "Biz yashaydigan kvartirada ikkita yotoqxona bor." }, hl: "The flat we live in",
            note: { en: "The preposition in goes to the end of the clause.", ru: "Предлог in уходит в конец придаточного.", uz: "in predlogi ergash gapning oxiriga o‘tadi." },
          },
          {
            en: "What I need now is a cup of tea.", tr: { ru: "Что мне сейчас нужно, так это чашка чая.", uz: "Hozir menga kerak bo‘lgan narsa — bir piyola choy." }, hl: "What I need",
            note: { en: "what = the thing that. There is no noun before it.", ru: "what = «то, что». Перед ним нет существительного.", uz: "what = «… narsa». Undan oldin ot yo‘q." },
          },
          { en: "Samarkand is the city where my grandparents were born.", tr: { ru: "Самарканд — город, где родились мои бабушка и дедушка.", uz: "Samarqand — bobom va buvim tug‘ilgan shahar." }, hl: "where my grandparents were born" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "neighbour", ipa: "/ˈneɪ.bə/", pos: "noun", def: { en: "a person who lives next to you or near you", ru: "человек, который живёт рядом с вами; сосед", uz: "yoningizda yoki yaqiningizda yashaydigan odam" }, tr: { ru: "сосед", uz: "qo‘shni" }, ex: "Our neighbour, Mrs Karimova, waters our plants when we travel.", exTr: { ru: "Наша соседка, госпожа Каримова, поливает наши цветы, когда мы уезжаем.", uz: "Qo‘shnimiz Karimova opa biz safarga ketganda gullarimizni sug‘oradi." } },
          { w: "stranger", ipa: "/ˈstreɪn.dʒə/", pos: "noun", def: { en: "a person who you don't know", ru: "человек, которого вы не знаете; незнакомец", uz: "siz tanimaydigan odam" }, tr: { ru: "незнакомец", uz: "notanish odam" }, ex: "A stranger who saw my bag on the bus gave it back to me.", exTr: { ru: "Незнакомец, который увидел мою сумку в автобусе, вернул её мне.", uz: "Avtobusda sumkamni ko‘rgan notanish odam uni menga qaytarib berdi." } },
          { w: "owner", ipa: "/ˈəʊ.nə/", pos: "noun", def: { en: "a person who has something, for example a shop, a car or a dog", ru: "человек, которому что-то принадлежит (магазин, машина, собака); владелец", uz: "biror narsaga (do‘kon, mashina, it) ega bo‘lgan odam" }, tr: { ru: "владелец", uz: "egasi" }, ex: "The owner of the café is a friend of my father's.", exTr: { ru: "Владелец кафе — друг моего отца.", uz: "Kafe egasi otamning do‘sti." } },
          { w: "landmark", ipa: "/ˈlænd.mɑːk/", pos: "noun", def: { en: "a famous building or place that helps you to know where you are", ru: "известное здание или место, по которому легко ориентироваться; достопримечательность", uz: "qayerdaligingizni bilishga yordam beradigan mashhur bino yoki joy" }, tr: { ru: "ориентир, достопримечательность", uz: "diqqatga sazovor joy" }, ex: "The TV tower is a landmark that you can see from all over Tashkent.", exTr: { ru: "Телебашня — ориентир, который видно со всего Ташкента.", uz: "Teleminora — butun Toshkentdan ko‘rinadigan diqqatga sazovor joy." } },
          { w: "souvenir", ipa: "/ˌsuː.vəˈnɪə/", pos: "noun", def: { en: "a thing that you buy to remember a place or a trip", ru: "вещь, которую покупают на память о месте или поездке; сувенир", uz: "biror joy yoki safarni eslab qolish uchun sotib olinadigan narsa" }, tr: { ru: "сувенир", uz: "esdalik sovg‘a" }, ex: "This is the plate that I bought as a souvenir in Rishtan.", exTr: { ru: "Это тарелка, которую я купил на память в Риштане.", uz: "Bu Rishtonda esdalik uchun sotib olgan likopchamdir." } },
          { w: "guest", ipa: "/ɡest/", pos: "noun", def: { en: "a person who you invite to your home or to an event", ru: "человек, которого пригласили домой или на мероприятие; гость", uz: "uyingizga yoki tadbirga taklif qilgan odamingiz" }, tr: { ru: "гость", uz: "mehmon" }, ex: "The guests who came from Moscow stayed for a week.", exTr: { ru: "Гости, которые приехали из Москвы, остались на неделю.", uz: "Moskvadan kelgan mehmonlar bir hafta qolishdi." } },
          { w: "receptionist", ipa: "/rɪˈsep.ʃən.ɪst/", pos: "noun", def: { en: "a person whose job is to welcome visitors and answer the phone in a hotel or office", ru: "человек, чья работа — встречать посетителей и отвечать на звонки в отеле или офисе; администратор", uz: "mehmonxona yoki ofisda tashrif buyuruvchilarni kutib olish va telefonga javob berish uning ishi bo‘lgan odam" }, tr: { ru: "администратор", uz: "qabulxona xodimi" }, ex: "The receptionist who checked us in spoke perfect English.", exTr: { ru: "Администратор, который нас заселял, отлично говорил по-английски.", uz: "Bizni ro‘yxatga olgan qabulxona xodimi inglizchada a’lo gapirardi." } },
          { w: "device", ipa: "/dɪˈvaɪs/", pos: "noun", def: { en: "a small machine or tool that does a special job, for example a phone", ru: "небольшая машина или инструмент для особой задачи, например телефон; устройство", uz: "maxsus vazifani bajaradigan kichik mashina yoki asbob, masalan, telefon" }, tr: { ru: "устройство", uz: "qurilma" }, ex: "A charger is a device that gives power to your phone.", exTr: { ru: "Зарядка — это устройство, которое заряжает телефон.", uz: "Quvvatlagich — telefoningizga quvvat beradigan qurilma." } },
          { w: "recipe", ipa: "/ˈres.ə.pi/", pos: "noun", def: { en: "instructions that tell you how to cook something", ru: "инструкция, как что-то приготовить; рецепт", uz: "biror taomni qanday tayyorlashni aytadigan ko‘rsatma" }, tr: { ru: "рецепт", uz: "retsept" }, ex: "This is the plov recipe my grandmother gave me.", exTr: { ru: "Это рецепт плова, который мне дала бабушка.", uz: "Bu buvim menga bergan palov retsepti." } },
          { w: "square", ipa: "/skweə/", pos: "noun", def: { en: "an open public area in a town, often with buildings around it", ru: "открытое общественное место в городе, часто окружённое зданиями; площадь", uz: "shahardagi ochiq jamoat joyi, atrofida ko‘pincha binolar bo‘ladi" }, tr: { ru: "площадь", uz: "maydon" }, ex: "Registan is the square where tourists take the most photos.", exTr: { ru: "Регистан — площадь, где туристы делают больше всего фотографий.", uz: "Registon — sayyohlar eng ko‘p surat oladigan maydon." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f2", text: "Are these the photos from your cousin's wedding? Let me see!", tr: { ru: "Это фотографии со свадьбы твоей двоюродной сестры? Дай посмотреть!", uz: "Bu amakivachchangning to‘yidagi suratlarmi? Ko‘rsatchi!" } },
          { who: "Madina", voice: "f", text: "Yes. This is my cousin Nilufar, the bride. And the man who's standing next to her is her husband, Bekzod.", tr: { ru: "Да. Это моя двоюродная сестра Нилуфар, невеста. А мужчина, который стоит рядом с ней, — её муж Бекзод.", uz: "Ha. Bu amakivachcham Nilufar, kelin. Yonida turgan yigit esa uning eri Bekzod." } },
          { who: "Olga", voice: "f2", text: "He looks nice. And who's the woman in the green dress?", tr: { ru: "Симпатичный. А кто женщина в зелёном платье?", uz: "Yoqimtoy yigit ekan. Yashil ko‘ylakdagi ayol kim?" } },
          { who: "Madina", voice: "f", text: "That's Bekzod's aunt, the one whose son plays football for Pakhtakor.", tr: { ru: "Это тётя Бекзода, та, чей сын играет в футбол за «Пахтакор».", uz: "Bu Bekzodning xolasi, o‘g‘li «Paxtakor»da futbol o‘ynaydigan." } },
          { who: "Olga", voice: "f2", text: "Really? Where was the wedding? The hall looks beautiful.", tr: { ru: "Правда? А где была свадьба? Зал выглядит красиво.", uz: "Rostdanmi? To‘y qayerda bo‘ldi? Zal juda chiroyli ekan." } },
          { who: "Madina", voice: "f", text: "It was in the same restaurant where my parents had their wedding thirty years ago.", tr: { ru: "В том же ресторане, где тридцать лет назад была свадьба моих родителей.", uz: "Ota-onam o‘ttiz yil oldin to‘y qilgan restoranning o‘zida." } },
          { who: "Olga", voice: "f2", text: "How romantic! And what's that? The cake is enormous!", tr: { ru: "Как романтично! А это что? Торт огромный!", uz: "Qanday romantik! Anavi nima? Tort juda katta-ku!" } },
          { who: "Madina", voice: "f", text: "That's the cake my grandmother made. It took her two days.", tr: { ru: "Это торт, который испекла моя бабушка. У неё ушло на это два дня.", uz: "Bu buvim pishirgan tort. Unga ikki kun ketdi." } },
          { who: "Olga", voice: "f2", text: "And who's the little boy who's dancing on the table?", tr: { ru: "А кто тот мальчик, который танцует на столе?", uz: "Stol ustida raqs tushayotgan kichkina bola kim?" } },
          { who: "Madina", voice: "f", text: "Oh, that's my brother. That was the moment when my mum got really angry!", tr: { ru: "Ой, это мой брат. Это был тот момент, когда мама по-настоящему рассердилась!", uz: "Voy, bu ukam. Bu onam rosa jahli chiqqan payt edi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The man who he lives next door is a doctor.", right: "The man who lives next door is a doctor.",
            why: { en: "who already replaces he. Don't add another subject pronoun.", ru: "who уже заменяет he. Не добавляйте второе местоимение-подлежащее.", uz: "who allaqachon he o‘rnini egallagan. Yana bitta ega-olmosh qo‘shmang." },
          },
          {
            wrong: "This is the book what I told you about.", right: "This is the book that I told you about.",
            why: { en: "After a noun use that or which, never what. Russian что is not what here.", ru: "После существительного используйте that или which, но не what. Русское «что» здесь не переводится как what.", uz: "Otdan keyin that yoki which ishlating, hech qachon what emas." },
          },
          {
            wrong: "I have a friend which lives in London.", right: "I have a friend who lives in London.",
            why: { en: "which is for things and animals. For people use who (or that).", ru: "which — для предметов и животных. Для людей используйте who (или that).", uz: "which — narsalar va hayvonlar uchun. Odamlar uchun who (yoki that) ishlating." },
          },
          {
            wrong: "That's the girl who her mother is a teacher.", right: "That's the girl whose mother is a teacher.",
            why: { en: "who + her = whose. Use one word for possession.", ru: "who + her = whose. Принадлежность выражается одним словом.", uz: "who + her = whose. Egalik bitta so‘z bilan ifodalanadi." },
          },
          {
            wrong: "This is the house which I was born.", right: "This is the house where I was born.",
            why: { en: "For a place without a preposition use where (or: the house which I was born in).", ru: "Для места без предлога используйте where (или: the house which I was born in).", uz: "Predlogsiz joy uchun where ishlating (yoki: the house which I was born in)." },
          },
          {
            wrong: "The film that I watched it yesterday was boring.", right: "The film that I watched yesterday was boring.",
            why: { en: "that is already the object of watched. Don't add it.", ru: "that уже является дополнением к watched. Не добавляйте it.", uz: "that allaqachon watched ning to‘ldiruvchisi. it qo‘shmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e1", kind: "mc", instr: CHOOSE,
          prompt: "The man ___ repaired our car was very friendly.",
          options: ["who", "which", "whose", "where"], answer: 0,
          wrong: {
            1: { en: "which is for things, and a man is a person.", ru: "which — для предметов, а мужчина — человек.", uz: "which — narsalar uchun, erkak esa odam." },
            2: { en: "whose means his / her: the man whose car…", ru: "whose значит «чей»: the man whose car…", uz: "whose «kimning» degan ma’noni beradi: the man whose car…" },
          },
          hint: { en: "A person + a verb comes next.", ru: "Человек, дальше идёт глагол.", uz: "Odam, keyin fe’l keladi." },
          why: { en: "For people we use who (or that). who is the subject of repaired.", ru: "Для людей используем who (или that). who — подлежащее для repaired.", uz: "Odamlar uchun who (yoki that) ishlatamiz. who — repaired ning egasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e2", kind: "mc", instr: CHOOSE,
          prompt: "Is this the bus ___ goes to the airport?",
          options: ["that", "who", "where", "what"], answer: 0,
          wrong: {
            2: { en: "where needs a subject after it (where we…). Here a verb comes next.", ru: "После where нужно подлежащее (where we…). Здесь сразу идёт глагол.", uz: "where dan keyin ega kerak (where we…). Bu yerda darhol fe’l keladi." },
            3: { en: "Never what after a noun.", ru: "После существительного никогда не ставится what.", uz: "Otdan keyin hech qachon what kelmaydi." },
          },
          hint: { en: "A bus is a thing.", ru: "Автобус — это предмет.", uz: "Avtobus — narsa." },
          why: { en: "For things we use that or which: the bus that goes to the airport.", ru: "Для предметов используем that или which: the bus that goes to the airport.", uz: "Narsalar uchun that yoki which ishlatamiz: the bus that goes to the airport." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e3", kind: "mc", instr: CHOOSE,
          prompt: "I met a woman ___ brother works with my dad.",
          options: ["whose", "who", "that", "which"], answer: 0,
          wrong: { 1: { en: "who brother is not possible. We need 'her brother' → whose brother.", ru: "who brother невозможно. Нужно «её брат» → whose brother.", uz: "who brother bo‘lmaydi. «Uning akasi» kerak → whose brother." } },
          hint: { en: "Whose brother? Her brother.", ru: "Чей брат? Её брат.", uz: "Kimning akasi? Uning akasi." },
          why: { en: "whose replaces her: I met a woman. Her brother works with my dad. → whose brother.", ru: "whose заменяет her: I met a woman. Her brother works with my dad. → whose brother.", uz: "whose her o‘rnini egallaydi: I met a woman. Her brother works with my dad. → whose brother." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e4", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "That's the hotel ___ we stayed last summer.",
          answer: ["where"],
          tr: { ru: "Это отель, где мы жили прошлым летом.", uz: "Bu o‘tgan yozda biz to‘xtagan mehmonxona." },
          hint: { en: "A place, and there is no preposition at the end.", ru: "Место, и в конце нет предлога.", uz: "Joy, oxirida predlog yo‘q." },
          why: { en: "where = in which: the hotel where we stayed. (Or: the hotel that we stayed at.)", ru: "where = in which: the hotel where we stayed. (Или: the hotel that we stayed at.)", uz: "where = in which: the hotel where we stayed. (Yoki: the hotel that we stayed at.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e5", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "Do you remember the year ___ we moved to Tashkent?",
          answer: ["when", "that"],
          tr: { ru: "Ты помнишь год, когда мы переехали в Ташкент?", uz: "Toshkentga ko‘chib kelgan yilimizni eslaysanmi?" },
          hint: { en: "A time word: the year.", ru: "Слово времени: the year.", uz: "Vaqt so‘zi: the year." },
          why: { en: "For times we use when (that is also possible): the year when we moved.", ru: "Для времени используем when (that тоже возможно): the year when we moved.", uz: "Vaqt uchun when ishlatamiz (that ham bo‘ladi): the year when we moved." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e6", kind: "match",
          instr: { en: "Match each relative word with what it is used for.", ru: "Соедините относительное слово с тем, для чего оно используется.", uz: "Har bir nisbiy so‘zni u nima uchun ishlatilishi bilan moslang." },
          pairs: [
            { en: "who", m: { en: "people", ru: "люди", uz: "odamlar" } },
            { en: "which", m: { en: "things and animals", ru: "предметы и животные", uz: "narsalar va hayvonlar" } },
            { en: "whose", m: { en: "possession (his / her / their)", ru: "принадлежность (чей)", uz: "egalik (kimning)" } },
            { en: "where", m: { en: "places", ru: "места", uz: "joylar" } },
            { en: "when", m: { en: "times", ru: "время", uz: "vaqt" } },
          ],
          hint: { en: "that can replace who and which, but it is not in this list.", ru: "that может заменить who и which, но его нет в списке.", uz: "that who va which o‘rnida kelishi mumkin, lekin u bu ro‘yxatda yo‘q." },
          why: { en: "who → people, which → things, whose → possession, where → places, when → times.", ru: "who → люди, which → предметы, whose → принадлежность, where → места, when → время.", uz: "who → odamlar, which → narsalar, whose → egalik, where → joylar, when → vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e7", kind: "multi",
          instr: { en: "In which sentences can you leave out the relative pronoun? Choose all.", ru: "В каких предложениях можно опустить относительное местоимение? Выберите все.", uz: "Qaysi gaplarda nisbiy olmoshni tushirib qoldirish mumkin? Hammasini tanlang." },
          prompt: "Can you drop that / who / which?",
          options: ["The cake that my grandmother made was delicious.", "The woman who lives next door is from Moscow.", "The people who we met in Khiva were very kind.", "The bus that goes to the centre is number twelve.", "Is this the phone which you bought yesterday?"], answer: [0, 2, 4],
          hint: { en: "Is there a new subject (my grandmother, we, you) after the pronoun?", ru: "Есть ли после местоимения новое подлежащее (my grandmother, we, you)?", uz: "Olmoshdan keyin yangi ega (my grandmother, we, you) bormi?" },
          why: { en: "In 1, 3 and 5 the pronoun is the object (a new subject follows), so you can drop it. In 2 and 4 a verb follows (lives, goes): the pronoun is the subject and must stay.", ru: "В 1, 3 и 5 местоимение — дополнение (дальше новое подлежащее), его можно опустить. Во 2 и 4 дальше идёт глагол (lives, goes): местоимение — подлежащее и должно остаться.", uz: "1, 3 va 5 da olmosh to‘ldiruvchi (keyin yangi ega keladi), uni tushirish mumkin. 2 va 4 da keyin fe’l keladi (lives, goes): olmosh ega va qolishi shart." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e8", kind: "order", instr: ORDER,
          words: ["The", "cake", "my", "grandmother", "made", "tasted", "amazing."],
          tr: { ru: "Торт, который испекла моя бабушка, был потрясающим на вкус.", uz: "Buvim pishirgan tort juda mazali edi." },
          hint: { en: "The cake + (that) my grandmother made + tasted…", ru: "The cake + (that) my grandmother made + tasted…", uz: "The cake + (that) my grandmother made + tasted…" },
          why: { en: "The clause my grandmother made comes straight after cake. that is left out because my grandmother is the subject.", ru: "Придаточное my grandmother made стоит сразу после cake. that опущено, потому что подлежащее — my grandmother.", uz: "my grandmother made ergash gapi cake dan darhol keyin keladi. that tushib qolgan, chunki ega — my grandmother." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e9", kind: "order", instr: ORDER_Q,
          words: ["Who", "is", "the", "man", "who", "is", "talking", "to", "Madina?"],
          tr: { ru: "Кто тот мужчина, который разговаривает с Мадиной?", uz: "Madina bilan gaplashayotgan erkak kim?" },
          hint: { en: "Who is the man + who is talking to Madina?", ru: "Who is the man + who is talking to Madina?", uz: "Who is the man + who is talking to Madina?" },
          why: { en: "The first Who is a question word; the second who starts the relative clause after the man.", ru: "Первое Who — вопросительное слово; второе who начинает придаточное после the man.", uz: "Birinchi Who — so‘roq so‘zi; ikkinchi who esa the man dan keyingi ergash gapni boshlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e10", kind: "fix", instr: FIX,
          sentence: "The woman which lives upstairs is a nurse.", at: 2, answer: ["who", "that"],
          hint: { en: "Is a woman a thing?", ru: "Женщина — это предмет?", uz: "Ayol narsami?" },
          why: { en: "For people use who or that, not which.", ru: "Для людей используйте who или that, а не which.", uz: "Odamlar uchun which emas, who yoki that ishlating." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e11", kind: "fix", instr: FIX,
          sentence: "That's the boy who father is a pilot.", at: 3, answer: ["whose"],
          hint: { en: "His father → ?", ru: "His father → ?", uz: "His father → ?" },
          why: { en: "Possession needs whose: the boy whose father is a pilot.", ru: "Для принадлежности нужно whose: the boy whose father is a pilot.", uz: "Egalik uchun whose kerak: the boy whose father is a pilot." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e12", kind: "fix", instr: FIX,
          sentence: "I didn't like the film what we watched yesterday.", at: 5, answer: ["that", "which"],
          hint: { en: "Which word never comes after a noun?", ru: "Какое слово никогда не ставится после существительного?", uz: "Qaysi so‘z hech qachon otdan keyin kelmaydi?" },
          why: { en: "After a noun use that or which: the film that we watched.", ru: "После существительного используйте that или which: the film that we watched.", uz: "Otdan keyin that yoki which ishlating: the film that we watched." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e13", kind: "fix", instr: FIX,
          sentence: "This is the village which my father grew up.", at: 4, answer: ["where"],
          hint: { en: "A place, and no preposition at the end.", ru: "Место, и в конце нет предлога.", uz: "Joy, oxirida predlog yo‘q." },
          why: { en: "grew up in a place → the village where my father grew up (or: which my father grew up in).", ru: "grew up in a place → the village where my father grew up (или: which my father grew up in).", uz: "grew up in a place → the village where my father grew up (yoki: which my father grew up in)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e14", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["The flat we live in is quite small.", "The flat we live in it is quite small.", "The flat where we live in is quite small.", "The flat what we live in is quite small."], answer: 0,
          wrong: {
            1: { en: "No extra it: the clause already refers to the flat.", ru: "Без лишнего it: придаточное уже относится к flat.", uz: "Ortiqcha it kerak emas: ergash gap allaqachon flat ga tegishli." },
            2: { en: "where already means 'in which', so don't add in.", ru: "where уже значит «в котором», поэтому in не нужен.", uz: "where o‘zi «ichida» degan ma’noni beradi, shuning uchun in kerak emas." },
          },
          hint: { en: "Object pronoun left out + preposition at the end.", ru: "Местоимение-дополнение опущено + предлог в конце.", uz: "To‘ldiruvchi olmosh tushirilgan + predlog oxirida." },
          why: { en: "The flat (that) we live in: the pronoun is dropped and in stays at the end. Also correct: the flat where we live.", ru: "The flat (that) we live in: местоимение опущено, in остаётся в конце. Тоже верно: the flat where we live.", uz: "The flat (that) we live in: olmosh tushirilgan, in oxirida qoladi. Bu ham to‘g‘ri: the flat where we live." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e15", kind: "listen", instr: LISTEN,
          say: "The girl whose phone was stolen is talking to the police.",
          prompt: "Who is talking to the police?",
          options: ["The girl who lost her phone to a thief", "The girl who stole a phone", "A police officer who found a phone"], answer: 0,
          wrong: { 1: { en: "whose phone was stolen = someone stole HER phone.", ru: "whose phone was stolen = кто-то украл ЕЁ телефон.", uz: "whose phone was stolen = kimdir UNING telefonini o‘g‘irlagan." } },
          hint: { en: "Listen for whose.", ru: "Слушайте whose.", uz: "whose ga quloq soling." },
          why: { en: "whose phone = her phone. Her phone was stolen, and now she is talking to the police.", ru: "whose phone = её телефон. Её телефон украли, и теперь она говорит с полицией.", uz: "whose phone = uning telefoni. Uning telefoni o‘g‘irlangan, endi u politsiya bilan gaplashyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e16", kind: "listen", instr: LISTEN,
          say: "The restaurant we wanted to try was full, so we ate at the café where Timur works.",
          prompt: "Where did they eat?",
          options: ["At the café where Timur works", "At the restaurant they wanted to try", "At Timur's house"], answer: 0,
          wrong: { 1: { en: "The restaurant was full, so they didn't eat there.", ru: "Ресторан был полон, поэтому они там не ели.", uz: "Restoran to‘la edi, shuning uchun ular u yerda ovqatlanmadi." } },
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "…so we ate at the café where Timur works. Timur works at that café.", ru: "…so we ate at the café where Timur works. Тимур работает в этом кафе.", uz: "…so we ate at the café where Timur works. Temur o‘sha kafeda ishlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e17", kind: "dict", instr: DICT,
          say: "The man who lives next door is a doctor.",
          answer: ["The man who lives next door is a doctor.", "The man that lives next door is a doctor."],
          hint: { en: "who + lives (a verb), so you hear who.", ru: "who + lives (глагол), поэтому who слышно.", uz: "who + lives (fe’l), shuning uchun who eshitiladi." },
          why: { en: "who is the subject of lives, so it can't be left out.", ru: "who — подлежащее для lives, поэтому его нельзя опустить.", uz: "who — lives ning egasi, shuning uchun uni tushirib bo‘lmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-def-e18", kind: "dict", instr: DICT,
          say: "This is the town where I was born.",
          answer: ["This is the town where I was born."],
          hint: { en: "Eight words. A place word joins the two parts.", ru: "Восемь слов. Две части соединяет слово для места.", uz: "Sakkiz so‘z. Ikki qismni joy so‘zi bog‘laydi." },
          why: { en: "where = in which: the town where I was born.", ru: "where = in which: the town where I was born.", uz: "where = in which: the town where I was born." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Don't pause before who / that / where: a defining clause is said together with its noun, in one breath.",
          ru: "Послушайте и повторите. Не делайте паузу перед who / that / where: определительное придаточное произносится вместе с существительным, на одном дыхании.",
          uz: "Tinglang va takrorlang. who / that / where dan oldin to‘xtamang: aniqlovchi ergash gap o‘z oti bilan birga, bir nafasda aytiladi.",
        },
        lines: [
          { voice: "f", text: "The woman who lives upstairs is a nurse.", tr: { ru: "Женщина, которая живёт этажом выше, — медсестра.", uz: "Yuqori qavatda yashaydigan ayol hamshira." } },
          { voice: "m", text: "That's the café where we first met.", tr: { ru: "Это то кафе, где мы впервые встретились.", uz: "Bu biz ilk bor uchrashgan kafe." } },
          { voice: "f2", text: "Aziz is the boy whose father is a pilot.", tr: { ru: "Азиз — тот мальчик, чей папа лётчик.", uz: "Aziz — otasi uchuvchi bo‘lgan bola." } },
          { voice: "m2", text: "The book I'm reading now is really exciting.", tr: { ru: "Книга, которую я сейчас читаю, очень увлекательная.", uz: "Hozir o‘qiyotgan kitobim juda qiziqarli." } },
          { voice: "f", text: "I'll never forget the day when I got my results.", tr: { ru: "Я никогда не забуду день, когда получил результаты.", uz: "Natijalarimni olgan kunimni hech qachon unutmayman." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short text (at least 100 words) called 'Things and people that matter to me'. Describe at least six people, places, things or times that are important to you. Use a different defining relative clause for each: who, which / that, whose, where, when, and one with no pronoun.",
          ru: "Напишите короткий текст (не меньше 100 слов) «Things and people that matter to me». Опишите не меньше шести людей, мест, вещей или моментов, которые для вас важны. Для каждого используйте определительное придаточное: who, which / that, whose, where, when и одно без местоимения.",
          uz: "«Things and people that matter to me» nomli qisqa matn yozing (kamida 100 so‘z). Siz uchun muhim bo‘lgan kamida oltita odam, joy, narsa yoki vaqtni tasvirlang. Har biri uchun aniqlovchi ergash gap ishlating: who, which / that, whose, where, when va olmoshsiz bittasini.",
        },
        tips: [
          { en: "Put the clause straight after the noun it describes, with no commas.", ru: "Ставьте придаточное сразу после существительного, без запятых.", uz: "Ergash gapni u tasvirlaydigan otdan darhol keyin, vergulsiz qo‘ying." },
          { en: "No extra pronoun: the watch that my dad gave me (not … gave me it).", ru: "Без лишнего местоимения: the watch that my dad gave me (а не … gave me it).", uz: "Ortiqcha olmoshsiz: the watch that my dad gave me (… gave me it emas)." },
          { en: "Leave out that / who when a new subject follows: the song I listen to every morning.", ru: "Опускайте that / who, если дальше новое подлежащее: the song I listen to every morning.", uz: "Keyin yangi ega kelsa, that / who ni tushiring: the song I listen to every morning." },
        ],
        model: "The person who matters most to me is my grandmother. She is the woman who taught me to cook, and the plov recipe she gave me is still my favourite. Another important person is my friend Jasur, whose jokes always make me laugh. The place where I feel happiest is our summer house near Chimgan. There is an old apple tree that my grandfather planted fifty years ago, and I often read under it. The thing I can't live without is my old guitar, which I bought with my first salary. And the day when I passed my driving test will always be special to me.",
        modelTr: {
          ru: "Человек, который для меня важнее всех, — моя бабушка. Это женщина, которая научила меня готовить, и рецепт плова, который она мне дала, до сих пор мой любимый. Ещё один важный человек — мой друг Жасур, чьи шутки всегда меня смешат. Место, где я чувствую себя счастливее всего, — наша дача недалеко от Чимгана. Там есть старая яблоня, которую дедушка посадил пятьдесят лет назад, и я часто читаю под ней. Вещь, без которой я не могу жить, — моя старая гитара, которую я купил на первую зарплату. А день, когда я сдал экзамен на права, навсегда останется для меня особенным.",
          uz: "Men uchun eng muhim inson — buvim. U menga ovqat pishirishni o‘rgatgan ayol, u bergan palov retsepti esa hanuz eng sevimli taomim. Yana bir muhim inson — do‘stim Jasur, uning hazillari meni doim kuldiradi. O‘zimni eng baxtli his qiladigan joyim — Chimyon yaqinidagi dala hovlimiz. U yerda bobom ellik yil oldin ekkan eski olma daraxti bor, men ko‘pincha uning tagida kitob o‘qiyman. Usiz yasholmaydigan narsam — birinchi maoshimga sotib olgan eski gitaram. Haydovchilik imtihonidan o‘tgan kunim esa men uchun doim alohida bo‘lib qoladi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-rel-def-q1", kind: "mc", instr: CHOOSE,
        prompt: "I've got a friend ___ sister is a famous singer.",
        options: ["whose", "who", "which", "that"], answer: 0,
        hint: { en: "Her sister → ?", ru: "Her sister → ?", uz: "Her sister → ?" },
        why: { en: "Possession: whose sister.", ru: "Принадлежность: whose sister.", uz: "Egalik: whose sister." },
      },
      {
        id: "b1-rel-def-q2", kind: "fill",
        instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
        prompt: "This is the park ___ I learned to ride a bike.",
        answer: ["where"],
        tr: { ru: "Это парк, где я научился кататься на велосипеде.", uz: "Bu men velosiped haydashni o‘rgangan bog‘." },
        hint: { en: "A place, no preposition at the end.", ru: "Место, в конце нет предлога.", uz: "Joy, oxirida predlog yo‘q." },
        why: { en: "where = in which: the park where I learned to ride a bike.", ru: "where = in which: the park where I learned to ride a bike.", uz: "where = in which: the park where I learned to ride a bike." },
      },
      {
        id: "b1-rel-def-q3", kind: "fix", instr: FIX,
        sentence: "Is this the bag what you lost yesterday?", at: 4, answer: ["that", "which"],
        hint: { en: "A noun comes before the wrong word.", ru: "Перед неправильным словом стоит существительное.", uz: "Noto‘g‘ri so‘zdan oldin ot turibdi." },
        why: { en: "After a noun use that or which (or nothing): the bag (that) you lost.", ru: "После существительного — that или which (или ничего): the bag (that) you lost.", uz: "Otdan keyin that yoki which (yoki hech narsa): the bag (that) you lost." },
      },
      {
        id: "b1-rel-def-q4", kind: "order", instr: ORDER,
        words: ["I", "can't", "find", "the", "keys", "you", "gave", "me."],
        tr: { ru: "Я не могу найти ключи, которые ты мне дал.", uz: "Sen bergan kalitlarni topa olmayapman." },
        hint: { en: "the keys + (that) you gave me", ru: "the keys + (that) you gave me", uz: "the keys + (that) you gave me" },
        why: { en: "The object pronoun that is left out: the keys (that) you gave me.", ru: "Местоимение-дополнение that опущено: the keys (that) you gave me.", uz: "To‘ldiruvchi olmosh that tushirilgan: the keys (that) you gave me." },
      },
      {
        id: "b1-rel-def-q5", kind: "mc", instr: CHOOSE,
        prompt: "In which sentence is the relative pronoun NECESSARY?",
        options: ["The teacher who helped me lives in Bukhara.", "The teacher who I asked was very kind.", "The present that you bought me is lovely."], answer: 0,
        hint: { en: "Is the pronoun followed by a verb?", ru: "После местоимения сразу идёт глагол?", uz: "Olmoshdan keyin darhol fe’l keladimi?" },
        why: { en: "who helped: who is the subject, so it must stay. In the others a new subject (I, you) follows, so the pronoun can go.", ru: "who helped: who — подлежащее, поэтому должно остаться. В остальных дальше новое подлежащее (I, you), и местоимение можно опустить.", uz: "who helped: who — ega, shuning uchun qolishi shart. Qolganlarida keyin yangi ega (I, you) keladi, olmoshni tushirish mumkin." },
      },
    ],
  },
  {
    id: "b1-rel-nondef", level: "b1", unit: "b1-u9", title: "Non-defining relative clauses",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to add extra information about people, things and places with non-defining relative clauses: use commas, choose who, which, whose, where or when (never that), keep the pronoun, and use which to comment on a whole idea.",
      ru: "Вы научитесь добавлять дополнительную информацию о людях, предметах и местах с помощью неопределительных придаточных: ставить запятые, выбирать who, which, whose, where или when (никогда that), не опускать местоимение и использовать which для комментария ко всей мысли.",
      uz: "Siz qo‘shimcha ma’lumot beruvchi nisbiy ergash gaplar yordamida odamlar, narsalar va joylar haqida qo‘shimcha ma’lumot qo‘shishni o‘rganasiz: vergul qo‘yish, who, which, whose, where yoki when ni tanlash (hech qachon that emas), olmoshni tushirmaslik va butun fikrga izoh berish uchun which ishlatish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Extra information between commas", ru: "Дополнительная информация в запятых", uz: "Vergullar orasidagi qo‘shimcha ma’lumot" },
        body: {
          en: "A non-defining relative clause gives extra information about a person, thing or place that is already clear: a name, my mother, Samarkand. We already know who or what it is, so the sentence is complete without the clause. Put commas around it, or one comma before it when it ends the sentence. Use who, which, whose, where or when. Two strict rules: you can NEVER use that here, and you can NEVER leave the pronoun out, even when it is the object.",
          ru: "Неопределительное придаточное даёт дополнительную информацию о человеке, предмете или месте, которые и так понятны: имя, my mother, Samarkand. Мы уже знаем, о ком или о чём речь, поэтому предложение полное и без придаточного. Выделяйте его запятыми с двух сторон или одной запятой перед ним, если оно заканчивает предложение. Используйте who, which, whose, where или when. Два строгих правила: здесь НИКОГДА нельзя использовать that и НИКОГДА нельзя опускать местоимение, даже если это дополнение.",
          uz: "Qo‘shimcha ma’lumot beruvchi nisbiy ergash gap allaqachon aniq bo‘lgan odam, narsa yoki joy haqida qo‘shimcha ma’lumot beradi: ism, my mother, Samarkand. Kim yoki nima haqida gap ketayotganini bilamiz, shuning uchun gap ergash gapsiz ham to‘liq. Uni ikki tomondan vergul bilan ajrating, agar gapni tugatsa, oldidan bitta vergul qo‘ying. who, which, whose, where yoki when ishlating. Ikkita qat’iy qoida: bu yerda HECH QACHON that ishlatilmaydi va olmosh HECH QACHON tushirilmaydi, hatto u to‘ldiruvchi bo‘lsa ham.",
        },
        rules: [
          { en: "who → people: My mother, who is a teacher, speaks three languages.", ru: "who → люди: My mother, who is a teacher, speaks three languages.", uz: "who → odamlar: My mother, who is a teacher, speaks three languages." },
          { en: "which → things: Bukhara, which I visited last year, is beautiful.", ru: "which → предметы: Bukhara, which I visited last year, is beautiful.", uz: "which → narsalar: Bukhara, which I visited last year, is beautiful." },
          { en: "whose / where / when: Timur, whose flat is near the metro… · Khiva, where we stayed… · in May, when it's warm…", ru: "whose / where / when: Timur, whose flat is near the metro… · Khiva, where we stayed… · in May, when it's warm…", uz: "whose / where / when: Timur, whose flat is near the metro… · Khiva, where we stayed… · in May, when it's warm…" },
          { en: "Never that: Tashkent, that is… ✗ → Tashkent, which is… ✓", ru: "Никогда that: Tashkent, that is… ✗ → Tashkent, which is… ✓", uz: "Hech qachon that emas: Tashkent, that is… ✗ → Tashkent, which is… ✓" },
          { en: "Never drop the pronoun: My car, I bought last year, … ✗ → My car, which I bought last year, … ✓", ru: "Местоимение не опускается: My car, I bought last year, … ✗ → My car, which I bought last year, … ✓", uz: "Olmosh tushirilmaydi: My car, I bought last year, … ✗ → My car, which I bought last year, … ✓" },
        ],
        pattern: "noun, + who / which / whose / where / when + extra info, + rest of the sentence",
      },
      {
        t: "explain",
        head: { en: "Defining or non-defining? Commas change the meaning", ru: "Определительное или неопределительное? Запятые меняют смысл", uz: "Aniqlovchi yoki qo‘shimcha? Vergullar ma’noni o‘zgartiradi" },
        body: {
          en: "Compare: My brother who lives in Moscow is a doctor. (no commas: I have more than one brother, and I mean the one in Moscow) and My brother, who lives in Moscow, is a doctor. (commas: I have only one brother; Moscow is just extra information). After names, unique things (the Sun, the capital) and my mother / my father, the clause is almost always non-defining. Ask yourself: can I remove the clause and still know who or what it is? If yes, use commas.",
          ru: "Сравните: My brother who lives in Moscow is a doctor. (без запятых: у меня больше одного брата, и я говорю о том, кто в Москве) и My brother, who lives in Moscow, is a doctor. (с запятыми: у меня один брат, Москва — просто дополнительная информация). После имён, единственных в своём роде вещей (the Sun, the capital) и my mother / my father придаточное почти всегда неопределительное. Спросите себя: если убрать придаточное, понятно, о ком или о чём речь? Если да — ставьте запятые.",
          uz: "Solishtiring: My brother who lives in Moscow is a doctor. (vergulsiz: mening bir nechta akam bor, Moskvadagisini nazarda tutyapman) va My brother, who lives in Moscow, is a doctor. (vergul bilan: bitta akam bor, Moskva — shunchaki qo‘shimcha ma’lumot). Ismlar, yagona narsalar (the Sun, the capital) va my mother / my father dan keyin ergash gap deyarli har doim qo‘shimcha ma’lumot beradi. O‘zingizdan so‘rang: ergash gapni olib tashlasam, kim yoki nima haqida gap ketayotgani tushunarlimi? Ha bo‘lsa, vergul qo‘ying.",
        },
        rules: [
          { en: "No commas = which one? (necessary): the students who were late had to wait.", ru: "Без запятых = какой именно? (необходимо): the students who were late had to wait.", uz: "Vergulsiz = aynan qaysi? (zarur): the students who were late had to wait." },
          { en: "Commas = extra fact (can be removed): The students, who were tired, went home.", ru: "С запятыми = дополнительный факт (можно убрать): The students, who were tired, went home.", uz: "Vergul bilan = qo‘shimcha fakt (olib tashlasa bo‘ladi): The students, who were tired, went home." },
          { en: "Names and unique things usually take commas: Olga, who…; the Amu Darya, which…", ru: "Имена и единственные в своём роде вещи обычно с запятыми: Olga, who…; the Amu Darya, which…", uz: "Ismlar va yagona narsalar odatda vergul bilan: Olga, who…; the Amu Darya, which…" },
        ],
      },
      {
        t: "explain",
        head: { en: "…, which was great: commenting on a whole idea", ru: "…, which was great: комментарий ко всей мысли", uz: "…, which was great: butun fikrga izoh" },
        body: {
          en: "which can refer to the whole of the previous clause, not just one noun: Aziz passed his driving test, which surprised everyone. (The fact that he passed surprised everyone.) This is very useful for adding your opinion or a result. Use which, never what. Non-defining clauses are more typical of writing. In conversation people often use two short sentences or and instead: My sister lives in Moscow. She's a doctor. When you do say them, pause at the commas and say the extra part a little lower and faster.",
          ru: "which может относиться ко всему предыдущему предложению, а не к одному слову: Aziz passed his driving test, which surprised everyone. (Удивил сам факт, что он сдал.) Это удобно, чтобы добавить своё мнение или результат. Используйте which, никогда what (русское «что» здесь тоже переводится which). Неопределительные придаточные более характерны для письменной речи. В разговоре чаще используют два коротких предложения или and: My sister lives in Moscow. She's a doctor. Если всё же произносите их, делайте паузы на месте запятых и говорите дополнительную часть чуть ниже и быстрее.",
          uz: "which bitta otga emas, oldingi butun gapga ham tegishli bo‘lishi mumkin: Aziz passed his driving test, which surprised everyone. (Uning imtihondan o‘tgani hammani hayron qoldirdi.) Bu fikringizni yoki natijani qo‘shish uchun juda qulay. which ishlating, hech qachon what emas. Qo‘shimcha ma’lumot beruvchi ergash gaplar ko‘proq yozma nutqqa xos. Suhbatda odamlar ko‘pincha ikkita qisqa gap yoki and ishlatishadi: My sister lives in Moscow. She's a doctor. Agar ularni aytsangiz, vergul o‘rnida to‘xtang va qo‘shimcha qismni biroz pastroq va tezroq ayting.",
        },
        rules: [
          { en: "It rained all weekend, which was a pity. (which = the fact that it rained)", ru: "It rained all weekend, which was a pity. (which = то, что шёл дождь)", uz: "It rained all weekend, which was a pity. (which = yomg‘ir yoqqani)" },
          { en: "We missed the bus, which meant we were late. ✓ · …, what meant… ✗", ru: "We missed the bus, which meant we were late. ✓ · …, what meant… ✗", uz: "We missed the bus, which meant we were late. ✓ · …, what meant… ✗" },
          { en: "Speech: My uncle's a chef. He works in a hotel. = Writing: My uncle, who is a chef, works in a hotel.", ru: "Речь: My uncle's a chef. He works in a hotel. = Письмо: My uncle, who is a chef, works in a hotel.", uz: "Og‘zaki: My uncle's a chef. He works in a hotel. = Yozma: My uncle, who is a chef, works in a hotel." },
        ],
        pattern: "clause, + which + verb (= and this…)",
      },
      {
        t: "examples",
        items: [
          { en: "My mother, who is a teacher, speaks three languages.", tr: { ru: "Моя мама, которая работает учителем, говорит на трёх языках.", uz: "O‘qituvchi bo‘lib ishlaydigan onam uchta tilda gapiradi." }, hl: ", who is a teacher," },
          { en: "Samarkand, which is over two thousand years old, is famous for its blue domes.", tr: { ru: "Самарканд, которому больше двух тысяч лет, знаменит своими голубыми куполами.", uz: "Ikki ming yildan ortiq tarixga ega Samarqand moviy gumbazlari bilan mashhur." }, hl: ", which is over two thousand years old," },
          { en: "I'm staying with Timur, whose flat is near the metro.", tr: { ru: "Я живу у Тимура, чья квартира рядом с метро.", uz: "Men Temurnikida turibman, uning kvartirasi metro yaqinida." }, hl: ", whose flat is near the metro" },
          { en: "We had lunch at Chorsu Bazaar, where you can buy almost anything.", tr: { ru: "Мы пообедали на базаре Чорсу, где можно купить почти всё.", uz: "Biz Chorsu bozorida tushlik qildik, u yerda deyarli hamma narsani sotib olish mumkin." }, hl: ", where you can buy almost anything" },
          { en: "In 2019, when I finished school, I moved to Tashkent.", tr: { ru: "В 2019 году, когда я окончил школу, я переехал в Ташкент.", uz: "2019-yilda, maktabni bitirganimda, Toshkentga ko‘chib keldim." }, hl: ", when I finished school," },
          {
            en: "Aziz passed his driving test, which surprised everyone.", tr: { ru: "Азиз сдал экзамен на права, что всех удивило.", uz: "Aziz haydovchilik imtihonidan o‘tdi, bu hammani hayron qoldirdi." }, hl: ", which surprised everyone",
            note: { en: "which = the fact that he passed, not the test.", ru: "which = то, что он сдал, а не сам экзамен.", uz: "which = uning o‘tgani, imtihonning o‘zi emas." },
          },
          {
            en: "Our neighbour, who we hardly ever see, is a pilot.", tr: { ru: "Наш сосед, которого мы почти никогда не видим, — лётчик.", uz: "Deyarli ko‘rmaydigan qo‘shnimiz uchuvchi." }, hl: ", who we hardly ever see,",
            note: { en: "who is the object here, but in a non-defining clause it can't be left out.", ru: "Здесь who — дополнение, но в неопределительном придаточном его нельзя опустить.", uz: "Bu yerda who — to‘ldiruvchi, lekin qo‘shimcha ma’lumot beruvchi ergash gapda uni tushirib bo‘lmaydi." },
          },
          { en: "It rained all weekend, which was a pity.", tr: { ru: "Все выходные шёл дождь, и это было обидно.", uz: "Dam olish kunlari davomida yomg‘ir yog‘di, bu juda achinarli bo‘ldi." }, hl: ", which was a pity" },
          { en: "Olga's dog, which is fourteen years old, still loves long walks.", tr: { ru: "Собака Ольги, которой четырнадцать лет, до сих пор любит долгие прогулки.", uz: "Olganing o‘n to‘rt yoshli iti hali ham uzoq sayrlarni yaxshi ko‘radi." }, hl: ", which is fourteen years old," },
          {
            en: "My brother who lives in Moscow is a doctor.", tr: { ru: "Мой брат, который живёт в Москве (а не другой), — врач.", uz: "Moskvada yashaydigan akam (boshqasi emas) shifokor." }, hl: "who lives in Moscow",
            note: { en: "No commas: I have more than one brother. This is the one in Moscow.", ru: "Без запятых: у меня несколько братьев. Речь о том, который в Москве.", uz: "Vergulsiz: mening bir nechta akam bor. Gap Moskvadagisi haqida." },
          },
          { en: "My father, whose job is very stressful, loves fishing at the weekend.", tr: { ru: "Мой папа, у которого очень напряжённая работа, любит рыбачить по выходным.", uz: "Ishi juda asabiy bo‘lgan otam dam olish kunlari baliq ovlashni yaxshi ko‘radi." }, hl: ", whose job is very stressful," },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "capital", ipa: "/ˈkæp.ɪ.təl/", pos: "noun", def: { en: "the most important city of a country, where the government is", ru: "главный город страны, где находится правительство; столица", uz: "mamlakatning eng muhim shahri, hukumat joylashgan joy" }, tr: { ru: "столица", uz: "poytaxt" }, ex: "Tashkent, which is the capital of Uzbekistan, has a beautiful metro.", exTr: { ru: "В Ташкенте, столице Узбекистана, красивое метро.", uz: "O‘zbekiston poytaxti Toshkentda chiroyli metro bor." } },
          { w: "century", ipa: "/ˈsen.tʃər.i/", pos: "noun", def: { en: "a period of one hundred years", ru: "период в сто лет; век", uz: "yuz yillik davr" }, tr: { ru: "век", uz: "asr" }, ex: "The mosque, which was built in the 16th century, is still used today.", exTr: { ru: "Мечеть, построенная в XVI веке, используется до сих пор.", uz: "XVI asrda qurilgan masjid hozir ham ishlatiladi." } },
          { w: "ancient", ipa: "/ˈeɪn.ʃənt/", pos: "adjective", def: { en: "very, very old; from a time thousands of years ago", ru: "очень-очень старый, из далёкого прошлого; древний", uz: "juda-juda eski; ming yillar oldingi" }, tr: { ru: "древний", uz: "qadimiy" }, ex: "Bukhara is an ancient city on the Silk Road.", exTr: { ru: "Бухара — древний город на Великом шёлковом пути.", uz: "Buxoro — Buyuk ipak yo‘lidagi qadimiy shahar." } },
          { w: "be famous for", ipa: "/bi ˈfeɪ.məs fɔː/", pos: "phrase", def: { en: "to be known by many people because of something", ru: "быть известным благодаря чему-то; славиться", uz: "biror narsa tufayli ko‘pchilikka tanilgan bo‘lmoq" }, tr: { ru: "славиться", uz: "… bilan mashhur bo‘lmoq" }, ex: "Rishtan, which is in the Fergana Valley, is famous for its blue pottery.", exTr: { ru: "Риштан, который находится в Ферганской долине, славится голубой керамикой.", uz: "Farg‘ona vodiysidagi Rishton moviy sopol buyumlari bilan mashhur." } },
          { w: "population", ipa: "/ˌpɒp.jəˈleɪ.ʃən/", pos: "noun", def: { en: "the number of people who live in a place", ru: "количество людей, живущих в каком-то месте; население", uz: "biror joyda yashaydigan odamlar soni" }, tr: { ru: "население", uz: "aholi" }, ex: "Our town, which has a population of about fifty thousand, is very quiet.", exTr: { ru: "Наш город с населением около пятидесяти тысяч очень тихий.", uz: "Aholisi ellik mingga yaqin bo‘lgan shaharchamiz juda sokin." } },
          { w: "architecture", ipa: "/ˈɑː.kɪ.tek.tʃə/", pos: "noun", def: { en: "the style and design of buildings", ru: "стиль и устройство зданий; архитектура", uz: "binolarning uslubi va tuzilishi" }, tr: { ru: "архитектура", uz: "me’morchilik" }, ex: "Tourists come to Khiva for its architecture, which is unique.", exTr: { ru: "Туристы приезжают в Хиву ради её архитектуры, которая уникальна.", uz: "Sayyohlar Xivaga noyob me’morchiligi uchun kelishadi." } },
          { w: "relative", ipa: "/ˈrel.ə.tɪv/", pos: "noun", def: { en: "a member of your family", ru: "член вашей семьи; родственник", uz: "oilangiz a’zosi" }, tr: { ru: "родственник", uz: "qarindosh" }, ex: "We visited our relatives in Namangan, who were very happy to see us.", exTr: { ru: "Мы навестили родственников в Намангане, которые были очень рады нас видеть.", uz: "Namangandagi qarindoshlarimizni ko‘rgani bordik, ular bizni ko‘rib juda xursand bo‘lishdi." } },
          { w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun", def: { en: "a person who you work with", ru: "человек, с которым вы работаете; коллега", uz: "siz bilan birga ishlaydigan odam" }, tr: { ru: "коллега", uz: "hamkasb" }, ex: "My colleague Anna, who is from London, is learning Uzbek.", exTr: { ru: "Моя коллега Анна из Лондона учит узбекский.", uz: "Londonlik hamkasbim Anna o‘zbek tilini o‘rganyapti." } },
          { w: "pity", ipa: "/ˈpɪt.i/", pos: "noun", def: { en: "(it's a pity) something that makes you a little sad or disappointed", ru: "(it's a pity) что-то, что немного огорчает; жаль", uz: "(it's a pity) biroz xafa qiladigan narsa; afsus" }, tr: { ru: "жаль", uz: "afsus" }, ex: "The museum was closed, which was a pity.", exTr: { ru: "Музей был закрыт, и это было жаль.", uz: "Muzey yopiq edi, bu afsuslanarli bo‘ldi." } },
          { w: "surprise", ipa: "/səˈpraɪz/", pos: "verb", def: { en: "to make someone feel that something is unexpected", ru: "вызвать у кого-то чувство неожиданности; удивлять", uz: "kimdadir kutilmaganlik hissini uyg‘otmoq" }, tr: { ru: "удивлять", uz: "hayron qoldirmoq" }, ex: "She spoke perfect Uzbek, which surprised me.", exTr: { ru: "Она прекрасно говорила по-узбекски, что меня удивило.", uz: "U o‘zbekchada a’lo gapirdi, bu meni hayron qoldirdi." } },
        ],
      },
      {
        t: "reading",
        title: "Meet my family",
        text: "My name is Dilnoza, and I live in Tashkent with my parents and my younger brother. My father, who is an engineer, works for a company that builds bridges. My mother, whose cooking is famous in our mahalla, runs a small bakery near our house. My brother Sardor, who is fifteen, spends most of his free time playing football.\n\nEvery summer we visit my grandparents in Namangan, where my father grew up. Their house, which has a big garden full of apricot trees, is always full of relatives. Last July, when we were there, my grandfather turned eighty. More than a hundred guests came to the party, which went on until two in the morning! My grandmother, who never sits still, cooked for three days. I helped her, which was hard work but a lot of fun.",
        tr: {
          ru: "Меня зовут Дильноза, я живу в Ташкенте с родителями и младшим братом. Мой папа, инженер, работает в компании, которая строит мосты. Мама, чья стряпня славится на всю нашу махаллю, держит маленькую пекарню рядом с домом. Мой брат Сардор, которому пятнадцать, проводит почти всё свободное время за футболом.\n\nКаждое лето мы навещаем бабушку и дедушку в Намангане, где вырос папа. Их дом, в котором большой сад с абрикосовыми деревьями, всегда полон родственников. Прошлым июлем, когда мы были там, дедушке исполнилось восемьдесят. На праздник, который продолжался до двух часов ночи, пришли больше ста гостей! Бабушка, которая никогда не сидит на месте, готовила три дня. Я помогала ей, и это была тяжёлая работа, но очень весёлая.",
          uz: "Mening ismim Dilnoza, men Toshkentda ota-onam va ukam bilan yashayman. Muhandis bo‘lgan otam ko‘priklar quradigan kompaniyada ishlaydi. Pishirgan taomlari mahallamizda mashhur bo‘lgan onam uyimiz yaqinida kichik novvoyxona yuritadi. O‘n besh yoshli ukam Sardor bo‘sh vaqtining ko‘p qismini futbol o‘ynab o‘tkazadi.\n\nHar yozda biz otam o‘sib-ulg‘aygan Namangandagi bobom va buvimnikiga boramiz. O‘rik daraxtlariga to‘la katta bog‘i bor ularning uyi doim qarindoshlarga to‘la bo‘ladi. O‘tgan iyulda, biz u yerda bo‘lganimizda, bobom sakson yoshga to‘ldi. Tungi soat ikkigacha davom etgan bazmga yuzdan ortiq mehmon keldi! Hech qachon tinch o‘tirmaydigan buvim uch kun ovqat pishirdi. Men unga yordam berdim, bu og‘ir, lekin juda qiziqarli ish bo‘ldi.",
        },
        note: {
          en: "Find the commas: each pair of commas (or a comma before the end) shows a non-defining clause. One clause has no commas — a company that builds bridges — because it tells us which company.",
          ru: "Найдите запятые: каждая пара запятых (или запятая перед концом предложения) показывает неопределительное придаточное. Одно придаточное без запятых — a company that builds bridges, — потому что оно уточняет, какая именно компания.",
          uz: "Vergullarni toping: har bir juft vergul (yoki gap oxiridan oldingi vergul) qo‘shimcha ma’lumot beruvchi ergash gapni ko‘rsatadi. Bitta ergash gap vergulsiz — a company that builds bridges — chunki u aynan qaysi kompaniya ekanini bildiradi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My brother, that lives in Moscow, is a doctor.", right: "My brother, who lives in Moscow, is a doctor.",
            why: { en: "Never use that after a comma. Use who for people and which for things.", ru: "После запятой никогда не используется that. Для людей — who, для предметов — which.", uz: "Verguldan keyin hech qachon that ishlatilmaydi. Odamlar uchun who, narsalar uchun which." },
          },
          {
            wrong: "He passed all his exams, what was a big surprise.", right: "He passed all his exams, which was a big surprise.",
            why: { en: "To comment on a whole idea, use which, not what. Russian «что» here is which.", ru: "Чтобы прокомментировать всю мысль, используйте which, а не what. Русское «что» здесь — which.", uz: "Butun fikrga izoh berish uchun what emas, which ishlating." },
          },
          {
            wrong: "My car, I bought last year, has already broken down.", right: "My car, which I bought last year, has already broken down.",
            why: { en: "In a non-defining clause the pronoun can't be left out, even when it is the object.", ru: "В неопределительном придаточном местоимение нельзя опустить, даже если это дополнение.", uz: "Qo‘shimcha ma’lumot beruvchi ergash gapda olmoshni tushirib bo‘lmaydi, hatto u to‘ldiruvchi bo‘lsa ham." },
          },
          {
            wrong: "Tashkent, which it is the capital of Uzbekistan, has a metro.", right: "Tashkent, which is the capital of Uzbekistan, has a metro.",
            why: { en: "which is already the subject. Don't add it.", ru: "which уже подлежащее. Не добавляйте it.", uz: "which allaqachon ega. it qo‘shmang." },
          },
          {
            wrong: "My father who is a pilot travels a lot.", right: "My father, who is a pilot, travels a lot.",
            why: { en: "You have only one father, so the clause is extra information and needs commas.", ru: "Папа у вас один, поэтому придаточное — дополнительная информация и требует запятых.", uz: "Otangiz bitta, shuning uchun ergash gap qo‘shimcha ma’lumot va vergul talab qiladi." },
          },
          {
            wrong: "Our teacher, who's son is in my class, lives near us.", right: "Our teacher, whose son is in my class, lives near us.",
            why: { en: "who's = who is. For possession write whose.", ru: "who's = who is. Для принадлежности пишется whose.", uz: "who's = who is. Egalik uchun whose yoziladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e1", kind: "mc", instr: CHOOSE,
          prompt: "My grandmother, ___ is eighty, still works in her garden every day.",
          options: ["who", "that", "which", "whose"], answer: 0,
          wrong: {
            1: { en: "Never that after a comma.", ru: "После запятой никогда не ставится that.", uz: "Verguldan keyin hech qachon that kelmaydi." },
            2: { en: "which is for things, not people.", ru: "which — для предметов, а не людей.", uz: "which — narsalar uchun, odamlar uchun emas." },
          },
          hint: { en: "A person + commas.", ru: "Человек + запятые.", uz: "Odam + vergullar." },
          why: { en: "Non-defining clause about a person → who.", ru: "Неопределительное придаточное о человеке → who.", uz: "Odam haqidagi qo‘shimcha ma’lumot beruvchi ergash gap → who." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e2", kind: "mc", instr: CHOOSE,
          prompt: "Bukhara, ___ I visited last spring, is full of old mosques and madrasas.",
          options: ["which", "where", "that", "what"], answer: 0,
          wrong: {
            1: { en: "visit needs an object: I visited Bukhara. So use which, not where.", ru: "У visit должно быть дополнение: I visited Bukhara. Поэтому which, а не where.", uz: "visit to‘ldiruvchi talab qiladi: I visited Bukhara. Shuning uchun where emas, which." },
            2: { en: "Never that after a comma.", ru: "После запятой никогда не ставится that.", uz: "Verguldan keyin hech qachon that kelmaydi." },
          },
          hint: { en: "I visited WHAT? → the city itself.", ru: "I visited ЧТО? → сам город.", uz: "I visited NIMANI? → shaharning o‘zini." },
          why: { en: "Bukhara is the object of visited, so we need which. where is used when there is no object: Bukhara, where I stayed for a week.", ru: "Бухара — дополнение к visited, поэтому нужно which. where — когда дополнения нет: Bukhara, where I stayed for a week.", uz: "Buxoro — visited ning to‘ldiruvchisi, shuning uchun which kerak. where to‘ldiruvchi bo‘lmaganda ishlatiladi: Bukhara, where I stayed for a week." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e3", kind: "mc", instr: CHOOSE,
          prompt: "We spent two days in Khiva, ___ we walked around the old city walls.",
          options: ["where", "which", "that", "when"], answer: 0,
          wrong: { 1: { en: "walked around already has an object (the walls). We need a place word.", ru: "У walked around уже есть дополнение (the walls). Нужно слово места.", uz: "walked around ning to‘ldiruvchisi bor (the walls). Joy so‘zi kerak." } },
          hint: { en: "We walked there = in Khiva.", ru: "Мы гуляли там = в Хиве.", uz: "Biz u yerda sayr qildik = Xivada." },
          why: { en: "where = in Khiva: …Khiva, where we walked around the old city walls.", ru: "where = в Хиве: …Khiva, where we walked around the old city walls.", uz: "where = Xivada: …Khiva, where we walked around the old city walls." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e4", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "My friend Olga, ___ husband is from Tashkent, speaks very good Uzbek.",
          answer: ["whose"],
          tr: { ru: "Моя подруга Ольга, у которой муж из Ташкента, очень хорошо говорит по-узбекски.", uz: "Eri toshkentlik bo‘lgan dugonam Olga o‘zbekchada juda yaxshi gapiradi." },
          hint: { en: "Her husband → ?", ru: "Her husband → ?", uz: "Her husband → ?" },
          why: { en: "whose = her: Olga, whose husband is from Tashkent.", ru: "whose = her: Olga, whose husband is from Tashkent.", uz: "whose = her: Olga, whose husband is from Tashkent." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e5", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "Aziz forgot my birthday, ___ made me quite sad.",
          answer: ["which"],
          tr: { ru: "Азиз забыл про мой день рождения, и это меня довольно сильно расстроило.", uz: "Aziz tug‘ilgan kunimni unutdi, bu meni ancha xafa qildi." },
          hint: { en: "The word refers to the whole first part.", ru: "Слово относится ко всей первой части.", uz: "So‘z butun birinchi qismga tegishli." },
          why: { en: "which = the fact that Aziz forgot my birthday.", ru: "which = то, что Азиз забыл про мой день рождения.", uz: "which = Azizning tug‘ilgan kunimni unutgani." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e6", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "In 2020, ___ the schools were closed, we studied online.",
          answer: ["when"],
          tr: { ru: "В 2020 году, когда школы были закрыты, мы учились онлайн.", uz: "2020-yilda, maktablar yopiq bo‘lganida, biz onlayn o‘qidik." },
          hint: { en: "A year is a time.", ru: "Год — это время.", uz: "Yil — vaqt." },
          why: { en: "For times use when: In 2020, when the schools were closed, …", ru: "Для времени — when: In 2020, when the schools were closed, …", uz: "Vaqt uchun when: In 2020, when the schools were closed, …" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e7", kind: "match",
          instr: { en: "Match the beginnings with the endings.", ru: "Соедините начала предложений с окончаниями.", uz: "Gaplarning boshini oxiri bilan moslang." },
          pairs: [
            { en: "My uncle, who is a chef,", m: { en: "cooks the best plov in the family.", ru: "cooks the best plov in the family.", uz: "cooks the best plov in the family." } },
            { en: "The Registan, which is in Samarkand,", m: { en: "is visited by thousands of tourists.", ru: "is visited by thousands of tourists.", uz: "is visited by thousands of tourists." } },
            { en: "I lost my keys again,", m: { en: "which was really annoying.", ru: "which was really annoying.", uz: "which was really annoying." } },
            { en: "We got married in August,", m: { en: "when it was very hot.", ru: "when it was very hot.", uz: "when it was very hot." } },
            { en: "My neighbour, whose dog barks all night,", m: { en: "never says sorry.", ru: "never says sorry.", uz: "never says sorry." } },
          ],
          hint: { en: "Look at the relative word: who → a person, which → a thing or a whole idea, when → a time.", ru: "Смотрите на относительное слово: who → человек, which → предмет или вся мысль, when → время.", uz: "Nisbiy so‘zga qarang: who → odam, which → narsa yoki butun fikr, when → vaqt." },
          why: { en: "Each ending completes the sentence: the uncle cooks, the Registan is visited, losing keys was annoying, August was hot, the neighbour never says sorry.", ru: "Каждое окончание завершает предложение: дядя готовит, Регистан посещают, потерять ключи — досадно, в августе было жарко, сосед никогда не извиняется.", uz: "Har bir oxir gapni tugatadi: amaki ovqat pishiradi, Registonga tashrif buyuriladi, kalitni yo‘qotish asabni buzdi, avgust issiq edi, qo‘shni hech qachon kechirim so‘ramaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["My father, who works in a bank, is fifty.", "Tashkent, that is the capital, has a big metro.", "Our new flat, which we moved into in May, has a balcony.", "Our new teacher, I like a lot, is from London.", "It snowed in April, which is very unusual here."], answer: [0, 2, 4],
          hint: { en: "Check for that after a comma and for a missing pronoun.", ru: "Проверьте, нет ли that после запятой и пропущенного местоимения.", uz: "Verguldan keyin that yoki tushib qolgan olmosh bor-yo‘qligini tekshiring." },
          why: { en: "1, 3 and 5 are correct. 2 uses that after a comma (→ which). 4 has no pronoun (→ who I like a lot).", ru: "Верны 1, 3 и 5. Во 2 that после запятой (→ which). В 4 нет местоимения (→ who I like a lot).", uz: "1, 3 va 5 to‘g‘ri. 2 da verguldan keyin that (→ which). 4 da olmosh yo‘q (→ who I like a lot)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e9", kind: "mc", instr: CHOOSE,
          prompt: "\"My sister who lives in Samarkand is a doctor.\" (no commas) What does this tell us?",
          options: ["I have more than one sister.", "I have only one sister.", "All my sisters are doctors."], answer: 0,
          wrong: { 1: { en: "With only one sister we would use commas: My sister, who lives in Samarkand, …", ru: "Если сестра одна, нужны запятые: My sister, who lives in Samarkand, …", uz: "Opa-singil bitta bo‘lsa, vergul kerak: My sister, who lives in Samarkand, …" } },
          hint: { en: "No commas = which one?", ru: "Без запятых = какая именно?", uz: "Vergulsiz = aynan qaysi biri?" },
          why: { en: "A defining clause (no commas) tells us WHICH sister, so there must be other sisters.", ru: "Определительное придаточное (без запятых) уточняет, КАКАЯ сестра, — значит, есть и другие.", uz: "Aniqlovchi ergash gap (vergulsiz) QAYSI opa ekanini bildiradi, demak, boshqa opa-singillar ham bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e10", kind: "order", instr: ORDER,
          words: ["My", "father,", "who", "is", "a", "pilot,", "travels", "a", "lot."],
          tr: { ru: "Мой папа, лётчик, много путешествует.", uz: "Uchuvchi bo‘lgan otam ko‘p sayohat qiladi." },
          hint: { en: "Noun, + who + extra info, + main verb.", ru: "Существительное, + who + доп. информация, + главный глагол.", uz: "Ot, + who + qo‘shimcha ma’lumot, + asosiy fe’l." },
          why: { en: "The extra information (who is a pilot) sits between two commas, right after My father.", ru: "Дополнительная информация (who is a pilot) стоит между двумя запятыми сразу после My father.", uz: "Qo‘shimcha ma’lumot (who is a pilot) ikki vergul orasida, My father dan darhol keyin turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e11", kind: "order", instr: ORDER,
          words: ["We", "missed", "the", "last", "bus,", "which", "meant", "we", "had", "to", "walk."],
          tr: { ru: "Мы опоздали на последний автобус, из-за чего нам пришлось идти пешком.", uz: "Oxirgi avtobusga ulgurmadik, shu sababli piyoda yurishga to‘g‘ri keldi." },
          hint: { en: "First what happened, then , which meant…", ru: "Сначала что произошло, потом , which meant…", uz: "Avval nima bo‘lgani, keyin , which meant…" },
          why: { en: "which refers to the whole idea 'we missed the last bus'.", ru: "which относится ко всей мысли «мы опоздали на последний автобус».", uz: "which «oxirgi avtobusga ulgurmadik» degan butun fikrga tegishli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e12", kind: "fix", instr: FIX,
          sentence: "My sister, that works in a bank, is getting married.", at: 2, answer: ["who"],
          hint: { en: "What can't come after a comma?", ru: "Что не может стоять после запятой?", uz: "Verguldan keyin nima kela olmaydi?" },
          why: { en: "Never that in a non-defining clause. For a person use who.", ru: "В неопределительном придаточном никогда не используется that. Для человека — who.", uz: "Qo‘shimcha ma’lumot beruvchi ergash gapda hech qachon that ishlatilmaydi. Odam uchun who." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e13", kind: "fix", instr: FIX,
          sentence: "Aziz missed the bus, what made him late for work.", at: 4, answer: ["which"],
          hint: { en: "The word refers to the whole first part.", ru: "Слово относится ко всей первой части.", uz: "So‘z butun birinchi qismga tegishli." },
          why: { en: "To refer to a whole idea, use which: …, which made him late.", ru: "Чтобы сослаться на всю мысль, используйте which: …, which made him late.", uz: "Butun fikrga ishora qilish uchun which ishlating: …, which made him late." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e14", kind: "fix", instr: FIX,
          sentence: "Our teacher, who son is in my class, lives near us.", at: 2, answer: ["whose"],
          hint: { en: "Her son → ?", ru: "Her son → ?", uz: "Her son → ?" },
          why: { en: "Possession: whose son.", ru: "Принадлежность: whose son.", uz: "Egalik: whose son." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e15", kind: "fix", instr: FIX,
          sentence: "Samarkand, that is over two thousand years old, is a wonderful city.", at: 1, answer: ["which"],
          hint: { en: "A city + commas.", ru: "Город + запятые.", uz: "Shahar + vergullar." },
          why: { en: "Non-defining clause about a thing or place → which, never that.", ru: "Неопределительное придаточное о предмете или месте → which, никогда не that.", uz: "Narsa yoki joy haqidagi qo‘shimcha ergash gap → which, hech qachon that emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e16", kind: "mc", instr: CHOOSE,
          prompt: "Read 'Meet my family' again. Which clause has NO commas, and why?",
          options: ["a company that builds bridges — it tells us which company", "who is fifteen — Sardor is not important", "where my father grew up — Namangan is a small town"], answer: 0,
          hint: { en: "Find that in the text.", ru: "Найдите в тексте that.", uz: "Matndan that ni toping." },
          why: { en: "a company that builds bridges is defining: it tells us which kind of company. All the others give extra information about a name or a known person.", ru: "a company that builds bridges — определительное: оно уточняет, какая компания. Все остальные дают доп. информацию об имени или известном человеке.", uz: "a company that builds bridges — aniqlovchi: u qanday kompaniya ekanini bildiradi. Qolganlari ism yoki ma’lum odam haqida qo‘shimcha ma’lumot beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e17", kind: "listen", instr: LISTEN,
          say: "My cousin, who's a nurse, is moving to Moscow, which is a big surprise for all of us.",
          prompt: "What is the surprise?",
          options: ["The cousin is moving to Moscow.", "The cousin is a nurse.", "Moscow is very big."], answer: 0,
          wrong: { 1: { en: "who's a nurse is just extra information about the cousin.", ru: "who's a nurse — просто дополнительная информация о двоюродной сестре.", uz: "who's a nurse — amakivachcha haqida shunchaki qo‘shimcha ma’lumot." } },
          hint: { en: "which refers to the idea before it.", ru: "which относится к мысли перед ним.", uz: "which undan oldingi fikrga tegishli." },
          why: { en: "which = the fact that the cousin is moving to Moscow.", ru: "which = то, что она переезжает в Москву.", uz: "which = amakivachchaning Moskvaga ko‘chib ketayotgani." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rel-nondef-e18", kind: "dict", instr: DICT,
          say: "My brother, who lives in London, is a chef.",
          answer: ["My brother, who lives in London, is a chef."],
          hint: { en: "Listen for the pauses: they are the commas.", ru: "Слушайте паузы: это запятые.", uz: "To‘xtalishlarga quloq soling: ular vergullar." },
          why: { en: "who lives in London is extra information, so it has commas around it.", ru: "who lives in London — дополнительная информация, поэтому выделяется запятыми.", uz: "who lives in London — qo‘shimcha ma’lumot, shuning uchun vergullar bilan ajratiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pause at each comma and say the extra information a little lower and faster, like a side comment.",
          ru: "Послушайте и повторите. Делайте паузу на каждой запятой и произносите дополнительную информацию чуть ниже и быстрее, как замечание в сторону.",
          uz: "Tinglang va takrorlang. Har bir vergulda to‘xtang va qo‘shimcha ma’lumotni biroz pastroq va tezroq, xuddi yon izohdek ayting.",
        },
        lines: [
          { voice: "f", text: "My mother, who is a teacher, speaks three languages.", tr: { ru: "Моя мама, учитель, говорит на трёх языках.", uz: "O‘qituvchi bo‘lgan onam uchta tilda gapiradi." } },
          { voice: "m", text: "Samarkand, which is very old, is famous for its blue domes.", tr: { ru: "Самарканд, очень древний город, знаменит голубыми куполами.", uz: "Juda qadimiy Samarqand moviy gumbazlari bilan mashhur." } },
          { voice: "f2", text: "I'm staying with Timur, whose flat is near the metro.", tr: { ru: "Я живу у Тимура, чья квартира рядом с метро.", uz: "Men Temurnikida turibman, uning kvartirasi metro yaqinida." } },
          { voice: "m2", text: "It rained all weekend, which was a pity.", tr: { ru: "Все выходные шёл дождь, и это было жаль.", uz: "Dam olish kunlari davomida yomg‘ir yog‘di, bu afsuslanarli bo‘ldi." } },
          { voice: "f", text: "Aziz passed his test, which surprised everyone.", tr: { ru: "Азиз сдал экзамен, что всех удивило.", uz: "Aziz imtihondan o‘tdi, bu hammani hayron qoldirdi." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write a paragraph (at least 110 words) like 'Meet my family' about your family or your friends. Use at least five non-defining relative clauses with who, which, whose, where and when, and at least one which that comments on a whole idea (…, which was great).",
          ru: "Напишите абзац (не меньше 110 слов), похожий на «Meet my family», о своей семье или друзьях. Используйте не меньше пяти неопределительных придаточных с who, which, whose, where и when и хотя бы одно which, которое комментирует всю мысль (…, which was great).",
          uz: "«Meet my family» kabi oilangiz yoki do‘stlaringiz haqida xatboshi yozing (kamida 110 so‘z). who, which, whose, where va when bilan kamida beshta qo‘shimcha ma’lumot beruvchi ergash gap va butun fikrga izoh beruvchi kamida bitta which ishlating (…, which was great).",
        },
        tips: [
          { en: "Put commas on both sides of the extra information.", ru: "Ставьте запятые с обеих сторон дополнительной информации.", uz: "Qo‘shimcha ma’lumotning ikki tomoniga vergul qo‘ying." },
          { en: "No that after a comma, and don't leave out the pronoun.", ru: "Никакого that после запятой, и не опускайте местоимение.", uz: "Verguldan keyin that yo‘q, olmoshni ham tushirmang." },
          { en: "Use , which… to add your opinion: …, which I loved.", ru: "Используйте , which…, чтобы добавить мнение: …, which I loved.", uz: "Fikringizni qo‘shish uchun , which… ishlating: …, which I loved." },
        ],
        model: "I have a small but noisy family. My father, who is a taxi driver, knows every street in Tashkent. My mother, whose plov is the best in the world, works as a nurse at a children's hospital. My older sister Malika, who got married last year, now lives in Samarkand, where her husband has a small hotel. We visit them every spring, when the weather is perfect. Last time we stayed for a whole week, which was wonderful. My little brother, who is only seven, spent every day in the hotel garden with their cat, which follows him everywhere. I hope we can go again this year, when my sister's baby is born.",
        modelTr: {
          ru: "У меня небольшая, но шумная семья. Мой папа, таксист, знает каждую улицу в Ташкенте. Мама, чей плов лучший в мире, работает медсестрой в детской больнице. Моя старшая сестра Малика, которая вышла замуж в прошлом году, теперь живёт в Самарканде, где у её мужа небольшая гостиница. Мы навещаем их каждую весну, когда погода идеальная. В прошлый раз мы гостили целую неделю, и это было чудесно. Мой младший брат, которому всего семь, целыми днями играл в саду гостиницы с их котом, который ходит за ним повсюду. Надеюсь, в этом году мы поедем снова, когда у сестры родится малыш.",
          uz: "Mening oilam kichik, lekin shovqinli. Taksi haydovchisi bo‘lgan otam Toshkentdagi har bir ko‘chani biladi. Palovi dunyodagi eng mazali bo‘lgan onam bolalar kasalxonasida hamshira bo‘lib ishlaydi. O‘tgan yili turmushga chiqqan opam Malika endi Samarqandda yashaydi, u yerda erining kichik mehmonxonasi bor. Biz ularnikiga har bahorda, havo ajoyib bo‘lganda boramiz. O‘tgan safar butun bir hafta qoldik, bu ajoyib bo‘ldi. Atigi yetti yoshli ukam har kuni mehmonxona bog‘ida ularning mushugi bilan o‘ynadi, mushuk esa uning orqasidan hamma joyga ergashib yuradi. Umid qilamanki, bu yil opamning farzandi tug‘ilganda yana boramiz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-rel-nondef-q1", kind: "mc", instr: CHOOSE,
        prompt: "Tashkent, ___ has a population of over two million, is the biggest city in Central Asia.",
        options: ["which", "that", "who", "where"], answer: 0,
        hint: { en: "A city + commas + a verb next.", ru: "Город + запятые + дальше глагол.", uz: "Shahar + vergullar + keyin fe’l." },
        why: { en: "Non-defining, about a thing/place, subject of has → which.", ru: "Неопределительное, о месте, подлежащее для has → which.", uz: "Qo‘shimcha ma’lumot, joy haqida, has ning egasi → which." },
      },
      {
        id: "b1-rel-nondef-q2", kind: "fill",
        instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
        prompt: "The train was two hours late, ___ meant we missed the wedding dinner.",
        answer: ["which"],
        tr: { ru: "Поезд опоздал на два часа, из-за чего мы пропустили свадебный ужин.", uz: "Poyezd ikki soat kechikdi, shu sababli to‘y ziyofatiga ulgurmadik." },
        hint: { en: "It refers to the whole first part.", ru: "Относится ко всей первой части.", uz: "Butun birinchi qismga tegishli." },
        why: { en: "which = the fact that the train was late.", ru: "which = то, что поезд опоздал.", uz: "which = poyezdning kechikkani." },
      },
      {
        id: "b1-rel-nondef-q3", kind: "fix", instr: FIX,
        sentence: "My grandfather, that is ninety, still drives his car.", at: 2, answer: ["who"],
        hint: { en: "A person + commas.", ru: "Человек + запятые.", uz: "Odam + vergullar." },
        why: { en: "Never that after a comma: My grandfather, who is ninety, …", ru: "После запятой никогда that: My grandfather, who is ninety, …", uz: "Verguldan keyin hech qachon that emas: My grandfather, who is ninety, …" },
      },
      {
        id: "b1-rel-nondef-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence means that the speaker has ONLY ONE uncle?",
        options: ["My uncle, who lives in Bukhara, is a guide.", "My uncle who lives in Bukhara is a guide.", "The uncle who lives in Bukhara is a guide."], answer: 0,
        hint: { en: "Commas = extra information.", ru: "Запятые = дополнительная информация.", uz: "Vergullar = qo‘shimcha ma’lumot." },
        why: { en: "With commas, who lives in Bukhara is just extra information: there is only one uncle.", ru: "С запятыми who lives in Bukhara — просто дополнительная информация: дядя один.", uz: "Vergul bilan who lives in Bukhara shunchaki qo‘shimcha ma’lumot: amaki bitta." },
      },
      {
        id: "b1-rel-nondef-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["Olga, whose son is a doctor, lives in Moscow.", "My phone, I bought in May, is already broken.", "We went to Chimgan, where we went skiing.", "He won the prize, what made his parents proud."], answer: [0, 2],
        hint: { en: "Look for a missing pronoun and for what.", ru: "Ищите пропущенное местоимение и what.", uz: "Tushib qolgan olmosh va what ni qidiring." },
        why: { en: "1 and 3 are correct. 2 needs which (which I bought in May). 4 needs which, not what.", ru: "Верны 1 и 3. Во 2 нужно which (which I bought in May). В 4 нужно which, а не what.", uz: "1 va 3 to‘g‘ri. 2 da which kerak (which I bought in May). 4 da what emas, which kerak." },
      },
    ],
  },
  {
    id: "b1-places-words", level: "b1", unit: "b1-u9", title: "Housing and homes",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about different types of homes, renting and moving house, and describe a flat and a neighbourhood with words like spacious, cosy, view and facilities — and explain what a mahalla is in English.",
      ru: "Вы научитесь говорить о разных типах жилья, аренде и переезде, описывать квартиру и район с помощью слов spacious, cosy, view, facilities — и объяснять по-английски, что такое махалля.",
      uz: "Siz uy-joy turlari, ijara va ko‘chib o‘tish haqida gapirishni, kvartira va mahallani spacious, cosy, view, facilities kabi so‘zlar bilan tasvirlashni hamda mahalla nima ekanini ingliz tilida tushuntirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Types of homes and where they are", ru: "Типы жилья и где они находятся", uz: "Uy-joy turlari va ular qayerda joylashgan" },
        body: {
          en: "In British English a flat is a home on one floor of a bigger building; Americans say apartment. A building with many flats is a block of flats. A detached house stands alone; a terraced house is one of a row of houses joined together. Many Uzbek families live in a house with a courtyard (hovli). The centre of a city is the city centre; the quieter areas outside it where people live are the suburbs. Your neighbourhood is the area around your home. In Uzbekistan, the neighbourhood is often a mahalla — a traditional community where neighbours know and help each other. In English you can simply say mahalla and explain it.",
          ru: "В британском английском flat — это квартира на одном этаже большого здания; американцы говорят apartment. Здание с множеством квартир — block of flats (многоквартирный дом). Detached house — отдельно стоящий дом; terraced house — один из ряда домов, соединённых стенами. Многие узбекские семьи живут в доме с двором (hovli) — по-английски a house with a courtyard. Центр города — city centre; более тихие жилые районы за его пределами — suburbs (пригород, окраина). Обратите внимание: «спальный район» по-английски — the suburbs или a residential area. Neighbourhood — район вокруг вашего дома. В Узбекистане это часто махалля — традиционное сообщество, где соседи знают друг друга и помогают друг другу. По-английски можно просто сказать mahalla и объяснить.",
          uz: "Britaniya ingliz tilida flat — katta binoning bir qavatidagi uy (kvartira); amerikaliklar apartment deyishadi. Ko‘p kvartirali bino — block of flats (ko‘p qavatli uy). Detached house — alohida turgan uy; terraced house — devorlari bir-biriga tutashgan qator uylardan biri. Ko‘p o‘zbek oilalari hovlili uyda yashaydi — inglizcha a house with a courtyard. Shahar markazi — city centre; undan tashqaridagi tinchroq turar-joy hududlari — suburbs (shahar chekkasi). Neighbourhood — uyingiz atrofidagi hudud. O‘zbekistonda bu ko‘pincha mahalla — qo‘shnilar bir-birini taniydigan va bir-biriga yordam beradigan an’anaviy jamoa. Ingliz tilida shunchaki mahalla deb, keyin tushuntirib berishingiz mumkin.",
        },
        rules: [
          { en: "flat (UK) = apartment (US) · block of flats · on the third floor · on the ground floor", ru: "flat (брит.) = apartment (амер.) · block of flats · on the third floor (на третьем этаже) · on the ground floor (на первом этаже)", uz: "flat (Brit.) = apartment (Amer.) · block of flats · on the third floor (uchinchi qavatda) · on the ground floor (birinchi qavatda)" },
          { en: "detached house (alone) · terraced house (in a row) · a house with a courtyard", ru: "detached house (отдельный) · terraced house (в ряду) · a house with a courtyard (дом с двором)", uz: "detached house (alohida) · terraced house (qatorda) · a house with a courtyard (hovli uy)" },
          { en: "in the city centre · in the suburbs · in a quiet neighbourhood · in our mahalla", ru: "in the city centre · in the suburbs · in a quiet neighbourhood · in our mahalla", uz: "in the city centre · in the suburbs · in a quiet neighbourhood · in our mahalla" },
        ],
        pattern: "I live in a flat / a house · on the … floor · in the suburbs / in the city centre",
      },
      {
        t: "explain",
        head: { en: "Renting, moving and describing a home", ru: "Аренда, переезд и описание жилья", uz: "Ijara, ko‘chish va uyni tasvirlash" },
        body: {
          en: "If you rent a flat, you pay rent every month to the landlord (a woman can be a landlady), and you are the tenant. Students often share a flat; the people you share with are your flatmates. When you go to live in a new home, you move house (not move the house), move in, and later move out. To describe a home, use spacious (with a lot of space), cosy (small, warm and comfortable), a view of the river, and facilities (useful things like a gym, a lift or a car park — usually plural). Strategy: learn these words in chunks: pay the rent, move house, share a flat with, a view of.",
          ru: "Если вы снимаете (rent) квартиру, вы каждый месяц платите rent (арендную плату) хозяину — landlord (женщина — landlady), а вы — tenant (жилец, арендатор). Студенты часто снимают квартиру вместе (share a flat); соседи по квартире — flatmates. Когда вы переезжаете в новое жильё, говорите move house (а не move the house), move in (въехать) и позже move out (съехать). Для описания жилья: spacious (просторный), cosy (маленький, тёплый и уютный), a view of the river (вид на реку), facilities (удобства и инфраструктура: спортзал, лифт, парковка — обычно во множественном числе). Стратегия: учите слова сочетаниями: pay the rent, move house, share a flat with, a view of.",
          uz: "Agar kvartirani ijaraga olsangiz (rent), har oy uy egasiga — landlord (ayol bo‘lsa — landlady) ijara haqi (rent) to‘laysiz, siz esa ijarachi — tenant bo‘lasiz. Talabalar ko‘pincha kvartirani birga ijaraga olishadi (share a flat); birga yashaydiganlaringiz — flatmates. Yangi uyga ko‘chganda move house (move the house emas), move in (ko‘chib kirmoq), keyinroq move out (ko‘chib chiqmoq) deysiz. Uyni tasvirlash uchun: spacious (keng), cosy (kichik, iliq va shinam), a view of the river (daryo manzarasi), facilities (qulayliklar: sport zali, lift, avtoturargoh — odatda ko‘plikda). Strategiya: bu so‘zlarni birikmalar bilan o‘rganing: pay the rent, move house, share a flat with, a view of.",
        },
        rules: [
          { en: "rent a flat (verb) · pay the rent (noun) · The rent is $300 a month.", ru: "rent a flat (глагол) · pay the rent (существительное) · The rent is $300 a month.", uz: "rent a flat (fe’l) · pay the rent (ot) · The rent is $300 a month." },
          { en: "landlord / landlady (owns it) ↔ tenant (rents it) · share a flat with two friends", ru: "landlord / landlady (владеет) ↔ tenant (снимает) · share a flat with two friends", uz: "landlord / landlady (egasi) ↔ tenant (ijarachi) · share a flat with two friends" },
          { en: "move house · move in · move out — not move the house", ru: "move house · move in · move out — не move the house", uz: "move house · move in · move out — move the house emas" },
          { en: "spacious · cosy · a view of the mountains (not to) · good facilities", ru: "spacious · cosy · a view of the mountains (не to) · good facilities", uz: "spacious · cosy · a view of the mountains (to emas) · good facilities" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "We live in a flat on the ninth floor of a big block of flats.", tr: { ru: "Мы живём в квартире на девятом этаже большого многоквартирного дома.", uz: "Biz katta ko‘p qavatli uyning to‘qqizinchi qavatidagi kvartirada yashaymiz." }, hl: "block of flats" },
          { en: "My grandparents have a detached house with a big garden.", tr: { ru: "У бабушки с дедушкой отдельный дом с большим садом.", uz: "Bobom va buvimning katta bog‘li alohida uyi bor." }, hl: "detached house" },
          { en: "In London many people live in terraced houses.", tr: { ru: "В Лондоне многие живут в домах рядовой застройки.", uz: "Londonda ko‘p odamlar qator uylarda yashaydi." }, hl: "terraced houses" },
          {
            en: "We moved to the suburbs because the city centre was too noisy.", tr: { ru: "Мы переехали на окраину, потому что в центре было слишком шумно.", uz: "Shahar markazi juda shovqinli bo‘lgani uchun chekkaga ko‘chdik." }, hl: "the suburbs",
            note: { en: "the suburbs is usually plural, with the.", ru: "the suburbs обычно во множественном числе и с the.", uz: "the suburbs odatda ko‘plikda va the bilan." },
          },
          { en: "Everyone in our mahalla helped when my sister got married.", tr: { ru: "Вся наша махалля помогала, когда сестра выходила замуж.", uz: "Opam turmushga chiqqanda butun mahallamiz yordam berdi." }, hl: "mahalla" },
          { en: "I share a flat with two other students.", tr: { ru: "Я снимаю квартиру вместе с двумя другими студентами.", uz: "Men kvartirani yana ikki talaba bilan birga ijaraga olganman." }, hl: "share a flat" },
          { en: "The rent is quite high, but the landlord is very helpful.", tr: { ru: "Аренда довольно дорогая, но хозяин очень отзывчивый.", uz: "Ijara haqi ancha baland, lekin uy egasi juda yordamkash." }, hl: "landlord" },
          {
            en: "We're moving house next month.", tr: { ru: "В следующем месяце мы переезжаем.", uz: "Keyingi oy ko‘chib o‘tyapmiz." }, hl: "moving house",
            note: { en: "No article: move house, not move the house.", ru: "Без артикля: move house, а не move the house.", uz: "Artiklsiz: move house, move the house emas." },
          },
          { en: "The living room is small but very cosy.", tr: { ru: "Гостиная маленькая, но очень уютная.", uz: "Mehmonxona kichik, lekin juda shinam." }, hl: "cosy" },
          { en: "Our new flat is spacious and has a wonderful view of the mountains.", tr: { ru: "Наша новая квартира просторная, и из неё прекрасный вид на горы.", uz: "Yangi kvartiramiz keng va undan tog‘larning ajoyib manzarasi ko‘rinadi." }, hl: "a wonderful view of the mountains" },
          { en: "The building has good facilities: a lift, a gym and a car park.", tr: { ru: "В доме хорошая инфраструктура: лифт, спортзал и парковка.", uz: "Binoda yaxshi qulayliklar bor: lift, sport zali va avtoturargoh." }, hl: "facilities" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "flat", ipa: "/flæt/", pos: "noun", def: { en: "a home on one floor of a bigger building (US: apartment)", ru: "жильё на одном этаже большого здания (амер. apartment); квартира", uz: "katta binoning bir qavatidagi uy (Amer. apartment)" }, tr: { ru: "квартира", uz: "kvartira" }, ex: "Their flat has three bedrooms and a balcony.", exTr: { ru: "В их квартире три спальни и балкон.", uz: "Ularning kvartirasida uchta yotoqxona va balkon bor." } },
          { w: "block of flats", ipa: "/ˌblɒk əv ˈflæts/", pos: "noun", def: { en: "a tall building with many flats in it", ru: "высокое здание с множеством квартир; многоквартирный дом", uz: "ko‘p kvartirali baland bino" }, tr: { ru: "многоквартирный дом", uz: "ko‘p qavatli uy" }, ex: "There's a new block of flats next to the park.", exTr: { ru: "Рядом с парком новый многоквартирный дом.", uz: "Bog‘ yonida yangi ko‘p qavatli uy bor." } },
          { w: "detached house", ipa: "/dɪˌtætʃt ˈhaʊs/", pos: "noun", def: { en: "a house that stands alone and is not joined to another house", ru: "дом, который стоит отдельно и не соединён с другими домами", uz: "boshqa uyga tutashmagan, alohida turgan uy" }, tr: { ru: "отдельный дом", uz: "alohida uy" }, ex: "They sold their flat and bought a detached house.", exTr: { ru: "Они продали квартиру и купили отдельный дом.", uz: "Ular kvartirasini sotib, alohida uy sotib olishdi." } },
          { w: "terraced house", ipa: "/ˌter.əst ˈhaʊs/", pos: "noun", def: { en: "one of a row of houses that are joined together", ru: "один из ряда домов, соединённых стенами; дом рядовой застройки", uz: "devorlari tutash qator uylardan biri" }, tr: { ru: "дом в ряду", uz: "qator uy" }, ex: "Anna grew up in a small terraced house in Manchester.", exTr: { ru: "Анна выросла в маленьком доме рядовой застройки в Манчестере.", uz: "Anna Manchesterdagi kichik qator uyda o‘sgan." } },
          { w: "suburb", ipa: "/ˈsʌb.ɜːb/", pos: "noun", def: { en: "an area where people live outside the centre of a city", ru: "жилой район за пределами центра города; пригород", uz: "shahar markazidan tashqaridagi turar-joy hududi" }, tr: { ru: "пригород, окраина", uz: "shahar chekkasi" }, ex: "It takes forty minutes to get to work from our suburb.", exTr: { ru: "От нашего района до работы сорок минут.", uz: "Bizning chekkadan ishga borish qirq daqiqa oladi." } },
          { w: "neighbourhood", ipa: "/ˈneɪ.bə.hʊd/", pos: "noun", def: { en: "the area of a town around your home, and the people who live there", ru: "часть города вокруг вашего дома и люди, которые там живут; район", uz: "uyingiz atrofidagi shahar qismi va u yerda yashovchilar" }, tr: { ru: "район, округа", uz: "mahalla, atrof" }, ex: "It's a friendly neighbourhood with lots of small shops.", exTr: { ru: "Это дружелюбный район с множеством маленьких магазинов.", uz: "Bu ko‘plab kichik do‘konlari bor samimiy mahalla." } },
          { w: "rent", ipa: "/rent/", pos: "verb / noun", def: { en: "to pay money to live in someone's home (verb); the money you pay every month (noun)", ru: "платить за проживание в чужом жилье (глагол); деньги, которые платите каждый месяц (существительное); снимать / арендная плата", uz: "birovning uyida yashash uchun pul to‘lamoq (fe’l); har oy to‘lanadigan pul (ot)" }, tr: { ru: "снимать; аренда", uz: "ijaraga olmoq; ijara haqi" }, ex: "We rent a flat near the university, and the rent is not too high.", exTr: { ru: "Мы снимаем квартиру рядом с университетом, и аренда не слишком дорогая.", uz: "Universitet yaqinida kvartira ijaraga olganmiz, ijara haqi uncha baland emas." } },
          { w: "landlord", ipa: "/ˈlænd.lɔːd/", pos: "noun", def: { en: "a person who owns a home and lets other people live there for money", ru: "человек, который владеет жильём и сдаёт его за деньги; хозяин, арендодатель", uz: "uyga egalik qiladigan va uni pulga boshqalarga ijaraga beradigan odam" }, tr: { ru: "хозяин (жилья)", uz: "uy egasi" }, ex: "Our landlord repaired the heating very quickly.", exTr: { ru: "Наш хозяин очень быстро починил отопление.", uz: "Uy egamiz isitish tizimini juda tez tuzatdi." } },
          { w: "tenant", ipa: "/ˈten.ənt/", pos: "noun", def: { en: "a person who pays rent to live in a home", ru: "человек, который платит за проживание; жилец, арендатор", uz: "uyda yashash uchun ijara haqi to‘laydigan odam" }, tr: { ru: "жилец", uz: "ijarachi" }, ex: "The new tenants are a young couple from Samarkand.", exTr: { ru: "Новые жильцы — молодая пара из Самарканда.", uz: "Yangi ijarachilar — samarqandlik yosh juftlik." } },
          { w: "move house", ipa: "/ˌmuːv ˈhaʊs/", pos: "phrase", def: { en: "to leave your home and go to live in a different one", ru: "уехать из своего жилья и поселиться в другом; переезжать", uz: "uyingizni tark etib, boshqa uyga ko‘chib o‘tmoq" }, tr: { ru: "переезжать", uz: "ko‘chib o‘tmoq" }, ex: "We've moved house three times in five years.", exTr: { ru: "За пять лет мы переезжали три раза.", uz: "Besh yilda uch marta ko‘chib o‘tdik." } },
          { w: "share a flat", ipa: "/ˌʃeər ə ˈflæt/", pos: "phrase", def: { en: "to live in a flat with other people and pay the rent together", ru: "жить в квартире с другими людьми и платить вместе; снимать квартиру вместе", uz: "kvartirada boshqalar bilan yashab, ijara haqini birga to‘lamoq" }, tr: { ru: "жить вместе в квартире", uz: "kvartirada birga yashamoq" }, ex: "Madina shares a flat with her friend from university.", exTr: { ru: "Мадина снимает квартиру вместе с подругой по университету.", uz: "Madina universitetdagi dugonasi bilan bitta kvartirada yashaydi." } },
          { w: "spacious", ipa: "/ˈspeɪ.ʃəs/", pos: "adjective", def: { en: "big, with a lot of space inside", ru: "большой, с большим количеством места; просторный", uz: "katta, ichida joy ko‘p" }, tr: { ru: "просторный", uz: "keng" }, ex: "The kitchen is spacious enough for a big family table.", exTr: { ru: "Кухня достаточно просторная для большого семейного стола.", uz: "Oshxona katta oilaviy stol sig‘adigan darajada keng." } },
          { w: "cosy", ipa: "/ˈkəʊ.zi/", pos: "adjective", def: { en: "small, warm and comfortable in a pleasant way (US: cozy)", ru: "небольшой, тёплый и приятно удобный; уютный (амер. cozy)", uz: "kichik, iliq va yoqimli darajada qulay (Amer. cozy)" }, tr: { ru: "уютный", uz: "shinam" }, ex: "We found a cosy little café near the station.", exTr: { ru: "Мы нашли уютное маленькое кафе рядом со станцией.", uz: "Vokzal yaqinida shinam kichkina kafe topdik." } },
          { w: "view", ipa: "/vjuː/", pos: "noun", def: { en: "what you can see from a place, for example from a window", ru: "то, что видно из какого-то места, например из окна; вид", uz: "biror joydan, masalan, derazadan ko‘rinadigan manzara" }, tr: { ru: "вид", uz: "manzara" }, ex: "From the balcony there's a great view of the old city.", exTr: { ru: "С балкона открывается отличный вид на старый город.", uz: "Balkondan eski shaharning ajoyib manzarasi ko‘rinadi." } },
          { w: "facilities", ipa: "/fəˈsɪl.ə.tiz/", pos: "noun (plural)", def: { en: "buildings, services or equipment for a special use, for example a gym, a pool or a lift", ru: "здания, услуги или оборудование для определённых целей (спортзал, бассейн, лифт); удобства, инфраструктура", uz: "maxsus maqsad uchun binolar, xizmatlar yoki jihozlar (sport zali, basseyn, lift); qulayliklar" }, tr: { ru: "удобства, инфраструктура", uz: "qulayliklar" }, ex: "The neighbourhood has excellent facilities for children.", exTr: { ru: "В районе отличная инфраструктура для детей.", uz: "Mahallada bolalar uchun a’lo qulayliklar bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mrs Usmonova", voice: "f", text: "Come in, come in. This is the flat. As you can see, the living room is quite spacious.", tr: { ru: "Проходите, проходите. Вот квартира. Как видите, гостиная довольно просторная.", uz: "Kiring, kiring. Mana kvartira. Ko‘rib turganingizdek, mehmonxona ancha keng." } },
          { who: "Timur", voice: "m", text: "Oh, it's lovely. And what a view! Is that the TV tower?", tr: { ru: "О, прекрасно. И какой вид! Это телебашня?", uz: "Voy, zo‘r ekan. Manzarasini qarang! Anavi teleminorami?" } },
          { who: "Mrs Usmonova", voice: "f", text: "Yes, you can see it from the balcony too. The bedroom is small, but it's very cosy.", tr: { ru: "Да, её видно и с балкона. Спальня маленькая, но очень уютная.", uz: "Ha, balkondan ham ko‘rinadi. Yotoqxona kichik, lekin juda shinam." } },
          { who: "Timur", voice: "m", text: "How much is the rent, if you don't mind me asking?", tr: { ru: "Сколько стоит аренда, если не секрет?", uz: "Ijara haqi qancha, so‘rasam maylimi?" } },
          { who: "Mrs Usmonova", voice: "f", text: "Four hundred dollars a month, and the tenant pays for electricity and gas.", tr: { ru: "Четыреста долларов в месяц, и жилец платит за электричество и газ.", uz: "Oyiga to‘rt yuz dollar, elektr va gaz uchun ijarachi to‘laydi." } },
          { who: "Timur", voice: "m", text: "I see. I'm going to share it with my friend Aziz, so that's fine. What facilities are there in the building?", tr: { ru: "Понятно. Я буду снимать её вместе с другом Азизом, так что это нормально. Какая инфраструктура есть в доме?", uz: "Tushunarli. Men uni do‘stim Aziz bilan birga ijaraga olmoqchiman, shuning uchun bu ma’qul. Binoda qanday qulayliklar bor?" } },
          { who: "Mrs Usmonova", voice: "f", text: "There's a lift, a car park and a small playground. And the neighbourhood is great — it's an old mahalla, so everybody knows everybody.", tr: { ru: "Есть лифт, парковка и маленькая детская площадка. И район отличный — это старая махалля, так что все друг друга знают.", uz: "Lift, avtoturargoh va kichik bolalar maydonchasi bor. Mahalla ham zo‘r — bu eski mahalla, shuning uchun hamma bir-birini taniydi." } },
          { who: "Timur", voice: "m", text: "That sounds perfect. When could we move in?", tr: { ru: "Звучит идеально. Когда мы могли бы въехать?", uz: "Juda zo‘r. Qachon ko‘chib kirsak bo‘ladi?" } },
          { who: "Mrs Usmonova", voice: "f", text: "The last tenants are moving out on Friday, so you can move in next Monday.", tr: { ru: "Прежние жильцы съезжают в пятницу, так что вы можете въехать в следующий понедельник.", uz: "Oldingi ijarachilar juma kuni ko‘chib chiqishadi, shuning uchun keyingi dushanba ko‘chib kirsangiz bo‘ladi." } },
        ],
      },
      {
        t: "reading",
        title: "What is a mahalla?",
        text: "If you ask someone in Uzbekistan where they live, they may tell you the name of their mahalla before the name of their street. A mahalla is a traditional neighbourhood community. It can be a group of old houses with courtyards in the centre of a city, or several modern blocks of flats in the suburbs. Neighbours in a mahalla usually know each other well. They help each other with weddings, celebrations and difficult times, and older people are given a lot of respect. Each mahalla has a committee, and many have a teahouse or a place where people meet. For many people, the mahalla feels like a big family.",
        tr: {
          ru: "Если спросить человека в Узбекистане, где он живёт, он может назвать свою махаллю раньше, чем улицу. Махалля — это традиционное соседское сообщество. Это может быть группа старых домов с дворами в центре города или несколько современных многоэтажек на окраине. Соседи в махалле обычно хорошо знают друг друга. Они помогают друг другу со свадьбами, праздниками и в трудные времена, а к старшим относятся с большим уважением. В каждой махалле есть комитет, а во многих — чайхана или место, где люди встречаются. Для многих махалля — как большая семья.",
          uz: "O‘zbekistonda kimdandir qayerda yashashini so‘rasangiz, u ko‘chasidan oldin mahallasining nomini aytishi mumkin. Mahalla — an’anaviy qo‘shnichilik jamoasi. Bu shahar markazidagi eski hovli uylar guruhi yoki shahar chekkasidagi bir nechta zamonaviy ko‘p qavatli uylar bo‘lishi mumkin. Mahalladagi qo‘shnilar odatda bir-birini yaxshi taniydi. Ular to‘ylar, bayramlar va qiyin kunlarda bir-biriga yordam beradi, keksalar esa katta hurmatga sazovor. Har bir mahallaning qo‘mitasi bor, ko‘plarida choyxona yoki odamlar uchrashadigan joy bor. Ko‘pchilik uchun mahalla katta oiladek.",
        },
        note: {
          en: "This is a useful model for explaining something from your culture in English: name it, say what it is (A mahalla is a…), then give two or three examples.",
          ru: "Это полезный образец того, как объяснить по-английски что-то из своей культуры: назовите, скажите, что это (A mahalla is a…), и приведите два-три примера.",
          uz: "Bu o‘z madaniyatingizdagi biror narsani ingliz tilida tushuntirish uchun foydali namuna: uni nomlang, nima ekanini ayting (A mahalla is a…), keyin ikki-uchta misol keltiring.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "We moved our house last year.", right: "We moved house last year.",
            why: { en: "move house is a fixed phrase with no article or possessive. (move the house = carry the building!)", ru: "move house — устойчивое выражение без артикля и притяжательного местоимения. (move the house = перенести здание!)", uz: "move house — artikl va egalik olmoshisiz turg‘un ibora. (move the house = binoni ko‘chirmoq!)" },
          },
          {
            wrong: "I live on the fifth stage.", right: "I live on the fifth floor.",
            why: { en: "A level of a building is a floor. Russian «этаж» and Uzbek «qavat» are floor, not stage.", ru: "Этаж здания — floor. Не stage.", uz: "Binoning qavati — floor. stage emas." },
          },
          {
            wrong: "Our flat is in a sleeping district.", right: "Our flat is in the suburbs.",
            why: { en: "«спальный район» doesn't translate word for word. Say the suburbs or a residential area.", ru: "«Спальный район» нельзя переводить дословно. Говорите the suburbs или a residential area.", uz: "«Uyqu tumani» so‘zma-so‘z tarjima qilinmaydi. the suburbs yoki a residential area deng." },
          },
          {
            wrong: "We have a beautiful view to the mountains.", right: "We have a beautiful view of the mountains.",
            why: { en: "a view of something, not to. («вид на» → view of)", ru: "a view of something, а не to. («вид на» → view of)", uz: "a view of something, to emas." },
          },
          {
            wrong: "I'm looking for a flat to hire.", right: "I'm looking for a flat to rent.",
            why: { en: "We rent a home. In British English we hire things for a short time, like a car or a dress.", ru: "Жильё — rent. В британском английском hire — взять что-то ненадолго, например машину или платье.", uz: "Uy-joy — rent. Britaniya ingliz tilida hire — biror narsani qisqa muddatga olish, masalan, mashina yoki ko‘ylak." },
          },
          {
            wrong: "The building has a good facility.", right: "The building has good facilities.",
            why: { en: "We usually use facilities in the plural.", ru: "Слово facilities обычно используется во множественном числе.", uz: "facilities so‘zi odatda ko‘plikda ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e1", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "detached house", m: { en: "a house that stands alone", ru: "отдельно стоящий дом", uz: "alohida turgan uy" } },
            { en: "terraced house", m: { en: "one house in a row of joined houses", ru: "один дом в ряду соединённых домов", uz: "tutash uylar qatoridagi bitta uy" } },
            { en: "block of flats", m: { en: "a tall building with many homes", ru: "высокое здание со многими квартирами", uz: "ko‘p xonadonli baland bino" } },
            { en: "suburbs", m: { en: "areas where people live outside the city centre", ru: "жилые районы за пределами центра города", uz: "shahar markazidan tashqaridagi turar-joy hududlari" } },
            { en: "mahalla", m: { en: "a traditional neighbourhood community in Uzbekistan", ru: "традиционное соседское сообщество в Узбекистане", uz: "O‘zbekistondagi an’anaviy qo‘shnichilik jamoasi" } },
          ],
          hint: { en: "Think about the pictures: alone, in a row, tall.", ru: "Представьте картинки: отдельно, в ряд, высокий.", uz: "Rasmlarni tasavvur qiling: alohida, qatorda, baland." },
          why: { en: "detached = alone, terraced = in a row, block of flats = many homes, suburbs = outside the centre, mahalla = traditional community.", ru: "detached = отдельный, terraced = в ряду, block of flats = много квартир, suburbs = за пределами центра, mahalla = традиционное сообщество.", uz: "detached = alohida, terraced = qatorda, block of flats = ko‘p xonadon, suburbs = markazdan tashqarida, mahalla = an’anaviy jamoa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e2", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "landlord", m: { en: "the owner who lets you live in his home", ru: "хозяин, который сдаёт вам жильё", uz: "sizga uyini ijaraga beradigan egasi" } },
            { en: "tenant", m: { en: "the person who pays to live there", ru: "человек, который платит за проживание", uz: "u yerda yashash uchun pul to‘laydigan odam" } },
            { en: "rent", m: { en: "the money you pay every month", ru: "деньги, которые платят каждый месяц", uz: "har oy to‘lanadigan pul" } },
            { en: "spacious", m: { en: "with a lot of room inside", ru: "с большим количеством места", uz: "ichida joy ko‘p" } },
            { en: "cosy", m: { en: "small, warm and comfortable", ru: "маленький, тёплый и удобный", uz: "kichik, iliq va qulay" } },
          ],
          hint: { en: "landlord ↔ tenant are opposites.", ru: "landlord ↔ tenant — противоположности.", uz: "landlord ↔ tenant — qarama-qarshi." },
          why: { en: "The landlord owns the home, the tenant pays the rent. Spacious = big inside; cosy = small and comfortable.", ru: "Landlord владеет жильём, tenant платит rent. Spacious = просторный; cosy = маленький и уютный.", uz: "Landlord uyga egalik qiladi, tenant rent to‘laydi. Spacious = keng; cosy = kichik va shinam." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "The person who pays money every month to live in a flat is the ___.",
          options: ["tenant", "landlord", "neighbour", "owner"], answer: 0,
          wrong: {
            1: { en: "The landlord gets the money; he doesn't pay it.", ru: "Landlord получает деньги, а не платит.", uz: "Landlord pulni oladi, to‘lamaydi." },
            3: { en: "The owner has the flat and doesn't pay rent.", ru: "Owner владеет квартирой и не платит аренду.", uz: "Owner kvartiraga ega va ijara to‘lamaydi." },
          },
          hint: { en: "Who pays the rent?", ru: "Кто платит аренду?", uz: "Ijara haqini kim to‘laydi?" },
          why: { en: "A tenant pays rent to a landlord.", ru: "Tenant платит rent хозяину (landlord).", uz: "Tenant landlord ga rent to‘laydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "We're going to ___ house next month — our new flat is much closer to my work.",
          answer: ["move"],
          tr: { ru: "В следующем месяце мы переезжаем — наша новая квартира гораздо ближе к моей работе.", uz: "Keyingi oy ko‘chib o‘tmoqchimiz — yangi kvartiramiz ishimga ancha yaqin." },
          hint: { en: "___ house = go to live in a new home.", ru: "___ house = переехать в новое жильё.", uz: "___ house = yangi uyga ko‘chmoq." },
          why: { en: "move house = change your home.", ru: "move house = переезжать.", uz: "move house = ko‘chib o‘tmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Madina ___ a flat with two friends from university, so the rent is cheap.",
          answer: ["shares"],
          tr: { ru: "Мадина снимает квартиру с двумя подругами по университету, поэтому аренда дешёвая.", uz: "Madina universitetdagi ikki dugonasi bilan bitta kvartirada yashaydi, shuning uchun ijara arzon." },
          hint: { en: "Present simple, she → -s.", ru: "Present Simple, she → -s.", uz: "Present Simple, she → -s." },
          why: { en: "share a flat with = live together and pay together: Madina shares a flat.", ru: "share a flat with = жить вместе и платить вместе: Madina shares a flat.", uz: "share a flat with = birga yashash va birga to‘lash: Madina shares a flat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e6", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "\"How much is the ___?\" \"Four hundred dollars a month.\"",
          answer: ["rent"],
          tr: { ru: "«Сколько стоит аренда?» — «Четыреста долларов в месяц».", uz: "«Ijara haqi qancha?» — «Oyiga to‘rt yuz dollar»." },
          hint: { en: "The money you pay every month for a flat.", ru: "Деньги, которые платят за квартиру каждый месяц.", uz: "Kvartira uchun har oy to‘lanadigan pul." },
          why: { en: "rent (noun) = the money a tenant pays.", ru: "rent (существительное) = деньги, которые платит жилец.", uz: "rent (ot) = ijarachi to‘laydigan pul." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e7", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Our living room is small but very ___, with soft lights and a thick carpet.",
          answer: ["cosy", "cozy"],
          tr: { ru: "Наша гостиная маленькая, но очень уютная, с мягким светом и толстым ковром.", uz: "Mehmonxonamiz kichik, lekin yumshoq chiroqlar va qalin gilam bilan juda shinam." },
          hint: { en: "Small + warm + comfortable.", ru: "Маленький + тёплый + удобный.", uz: "Kichik + iliq + qulay." },
          why: { en: "cosy = small, warm and comfortable (US spelling: cozy).", ru: "cosy = маленький, тёплый и удобный (амер. написание cozy).", uz: "cosy = kichik, iliq va qulay (Amer. yozilishi cozy)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e8", kind: "multi",
          instr: { en: "Which of these are facilities? Choose all.", ru: "Что из этого — facilities? Выберите все.", uz: "Bulardan qaysilari facilities? Hammasini tanlang." },
          prompt: "The building has great facilities, for example…",
          options: ["a gym", "a swimming pool", "a car park", "a landlord", "a tenant"], answer: [0, 1, 2],
          hint: { en: "Facilities are places and equipment, not people.", ru: "Facilities — это места и оборудование, а не люди.", uz: "Facilities — joylar va jihozlar, odamlar emas." },
          why: { en: "A gym, a pool and a car park are facilities. A landlord and a tenant are people.", ru: "Спортзал, бассейн и парковка — это facilities. Landlord и tenant — люди.", uz: "Sport zali, basseyn va avtoturargoh — facilities. Landlord va tenant — odamlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e9", kind: "mc", instr: CHOOSE,
          prompt: "From our balcony we have a beautiful ___ of the river.",
          options: ["view", "look", "sight", "show"], answer: 0,
          hint: { en: "What you can see from a window: a ___ of…", ru: "То, что видно из окна: a ___ of…", uz: "Derazadan ko‘rinadigan narsa: a ___ of…" },
          why: { en: "a view of the river is the normal collocation.", ru: "a view of the river — стандартное сочетание.", uz: "a view of the river — odatiy birikma." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e10", kind: "order", instr: ORDER,
          words: ["We", "moved", "to", "the", "suburbs", "three", "years", "ago."],
          tr: { ru: "Мы переехали на окраину три года назад.", uz: "Biz uch yil oldin shahar chekkasiga ko‘chdik." },
          hint: { en: "Subject + moved + to the suburbs + time.", ru: "Подлежащее + moved + to the suburbs + время.", uz: "Ega + moved + to the suburbs + vaqt." },
          why: { en: "move to + place; the time phrase three years ago comes at the end.", ru: "move to + место; three years ago стоит в конце.", uz: "move to + joy; three years ago oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e11", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "have", "you", "lived", "in", "this", "neighbourhood?"],
          tr: { ru: "Как долго вы живёте в этом районе?", uz: "Bu mahallada qancha vaqtdan beri yashaysiz?" },
          hint: { en: "How long + have you + past participle…?", ru: "How long + have you + 3-я форма…?", uz: "How long + have you + 3-shakl…?" },
          why: { en: "How long have you lived in…? = present perfect for a situation that started in the past and continues.", ru: "How long have you lived in…? — Present Perfect для ситуации, которая началась в прошлом и продолжается.", uz: "How long have you lived in…? — o‘tmishda boshlanib, davom etayotgan holat uchun Present Perfect." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e12", kind: "fix", instr: FIX,
          sentence: "The tenant owns the flat and gets the rent every month.", at: 1, answer: ["landlord", "landlady", "owner"],
          hint: { en: "Who owns the flat?", ru: "Кто владеет квартирой?", uz: "Kvartira kimga tegishli?" },
          why: { en: "The landlord (or landlady) owns the flat and gets the rent. The tenant pays it.", ru: "Квартирой владеет и получает аренду landlord (или landlady). Tenant её платит.", uz: "Kvartiraga landlord (yoki landlady) egalik qiladi va ijara haqini oladi. Tenant uni to‘laydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e13", kind: "fix", instr: FIX,
          sentence: "Our flat is on the seventh stage of a big block.", at: 6, answer: ["floor"],
          hint: { en: "A level of a building is a…", ru: "Этаж здания — это…", uz: "Binoning qavati — bu…" },
          why: { en: "on the seventh floor. Not stage.", ru: "on the seventh floor. Не stage.", uz: "on the seventh floor. stage emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e14", kind: "fix", instr: FIX,
          sentence: "The hotel has excellent facility, including a pool and a gym.", at: 4, answer: ["facilities"],
          hint: { en: "A pool AND a gym…", ru: "Бассейн И спортзал…", uz: "Basseyn VA sport zali…" },
          why: { en: "facilities is usually plural: excellent facilities.", ru: "facilities обычно во множественном числе: excellent facilities.", uz: "facilities odatda ko‘plikda: excellent facilities." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e15", kind: "listen", instr: LISTEN,
          say: "We live in a terraced house in the suburbs. It isn't very spacious, but it's cosy, and the neighbours are lovely.",
          prompt: "What is true about the house?",
          options: ["It's small but comfortable.", "It's a big detached house.", "It's in the city centre."], answer: 0,
          wrong: { 1: { en: "It's terraced, not detached, and it isn't very spacious.", ru: "Он terraced, а не detached, и не очень просторный.", uz: "U terraced, detached emas, va uncha keng emas." } },
          hint: { en: "Listen for spacious and cosy.", ru: "Слушайте spacious и cosy.", uz: "spacious va cosy ga quloq soling." },
          why: { en: "It isn't very spacious (small), but it's cosy (comfortable).", ru: "It isn't very spacious (маленький), but it's cosy (уютный).", uz: "It isn't very spacious (kichik), but it's cosy (shinam)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e16", kind: "listen", instr: LISTEN,
          say: "In our mahalla, when someone has a wedding, the neighbours bring chairs and tables and help to cook the plov.",
          prompt: "What do the neighbours do?",
          options: ["They help with the wedding.", "They complain about the noise.", "They sell chairs and tables."], answer: 0,
          hint: { en: "Listen for help.", ru: "Слушайте help.", uz: "help so‘ziga quloq soling." },
          why: { en: "The neighbours bring chairs and tables and help to cook — they help with the wedding.", ru: "Соседи приносят стулья и столы и помогают готовить — они помогают со свадьбой.", uz: "Qo‘shnilar stul va stollar olib kelib, ovqat pishirishga yordam berishadi — to‘yga yordamlashishadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-places-words-e17", kind: "dict", instr: DICT,
          say: "We're looking for a flat to rent near the metro.",
          answer: ["We're looking for a flat to rent near the metro.", "We are looking for a flat to rent near the metro."],
          hint: { en: "a flat to rent = a flat that we can rent.", ru: "a flat to rent = квартира, которую можно снять.", uz: "a flat to rent = ijaraga olish mumkin bo‘lgan kvartira." },
          why: { en: "rent (not hire) is used for homes.", ru: "Для жилья используется rent (не hire).", uz: "Uy-joy uchun rent ishlatiladi (hire emas)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Timur and you want to rent a flat. Read Timur's lines aloud. Then do it again and ask your own questions about the rent, the view and the facilities.",
          ru: "Ролевая игра: вы — Тимур и хотите снять квартиру. Прочитайте вслух реплики Тимура. Затем повторите и задайте свои вопросы об аренде, виде и инфраструктуре.",
          uz: "Rolli o‘yin: siz Temursiz va kvartira ijaraga olmoqchisiz. Temurning gaplarini ovoz chiqarib o‘qing. Keyin yana takrorlang va ijara haqi, manzara va qulayliklar haqida o‘z savollaringizni bering.",
        },
        lines: [
          { who: "Mrs Usmonova", voice: "f", text: "Hello! Are you the person who called about the flat?", tr: { ru: "Здравствуйте! Это вы звонили насчёт квартиры?", uz: "Assalomu alaykum! Kvartira haqida qo‘ng‘iroq qilgan siz edingizmi?" } },
          { who: "Timur", voice: "m", text: "Yes, that's me. Is it a spacious flat?", tr: { ru: "Да, это я. Квартира просторная?", uz: "Ha, men edim. Kvartira kengmi?" } },
          { who: "Mrs Usmonova", voice: "f", text: "Quite spacious, and it has a lovely view of the park.", tr: { ru: "Довольно просторная, и из неё прекрасный вид на парк.", uz: "Ancha keng, undan bog‘ning chiroyli manzarasi ko‘rinadi." } },
          { who: "Timur", voice: "m", text: "Great. How much is the rent, and what facilities are there?", tr: { ru: "Отлично. Сколько стоит аренда и какая есть инфраструктура?", uz: "Zo‘r. Ijara haqi qancha va qanday qulayliklar bor?" } },
          { who: "Mrs Usmonova", voice: "f", text: "Three hundred and fifty a month. There's a lift and a car park.", tr: { ru: "Триста пятьдесят в месяц. Есть лифт и парковка.", uz: "Oyiga uch yuz ellik. Lift va avtoturargoh bor." } },
          { who: "Timur", voice: "m", text: "Perfect. I'm sharing with a friend. Can we move in next week?", tr: { ru: "Идеально. Я буду жить с другом. Можно нам въехать на следующей неделе?", uz: "Juda yaxshi. Men do‘stim bilan birga yashayman. Keyingi hafta ko‘chib kirsak bo‘ladimi?" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Describe your home and your neighbourhood (at least 100 words). What type of home is it? Which floor? Is it spacious or cosy? Is there a view? What facilities are there nearby? What are your neighbours or your mahalla like?",
          ru: "Опишите своё жильё и свой район (не меньше 100 слов). Какой это тип жилья? Какой этаж? Оно просторное или уютное? Есть ли вид из окна? Какая инфраструктура рядом? Какие у вас соседи или махалля?",
          uz: "Uyingiz va mahallangizni tasvirlang (kamida 100 so‘z). Bu qanday turdagi uy? Nechanchi qavatda? Keng yoki shinammi? Derazadan manzara ko‘rinadimi? Yaqin atrofda qanday qulayliklar bor? Qo‘shnilaringiz yoki mahallangiz qanday?",
        },
        tips: [
          { en: "Use chunks: on the … floor, a view of…, in the suburbs, share a flat with…", ru: "Используйте сочетания: on the … floor, a view of…, in the suburbs, share a flat with…", uz: "Birikmalardan foydalaning: on the … floor, a view of…, in the suburbs, share a flat with…" },
          { en: "Add a relative clause or two: a park where children play, neighbours who help us.", ru: "Добавьте одно-два придаточных: a park where children play, neighbours who help us.", uz: "Bir-ikkita nisbiy ergash gap qo‘shing: a park where children play, neighbours who help us." },
          { en: "End with your opinion: What I like most about my home is…", ru: "Закончите своим мнением: What I like most about my home is…", uz: "O‘z fikringiz bilan yakunlang: What I like most about my home is…" },
        ],
        model: "I live with my family in a flat on the sixth floor of a block of flats in Yunusabad, which is in the north of Tashkent. The flat isn't very spacious, but it's cosy, and from the balcony we have a nice view of the mountains on clear days. Our neighbourhood has good facilities: there's a supermarket, a gym and a big park where children play in the evenings. We have lived here for ten years, so we know most of our neighbours. It's an old mahalla, and people always help each other. What I like most about my home is the friendly atmosphere.",
        modelTr: {
          ru: "Я живу с семьёй в квартире на шестом этаже многоквартирного дома в Юнусабаде, это на севере Ташкента. Квартира не очень просторная, но уютная, а с балкона в ясные дни открывается красивый вид на горы. В нашем районе хорошая инфраструктура: есть супермаркет, спортзал и большой парк, где по вечерам играют дети. Мы живём здесь десять лет, поэтому знаем большинство соседей. Это старая махалля, и люди всегда помогают друг другу. Больше всего в моём доме мне нравится дружеская атмосфера.",
          uz: "Men oilam bilan Toshkentning shimolidagi Yunusobodda, ko‘p qavatli uyning oltinchi qavatidagi kvartirada yashayman. Kvartira uncha keng emas, lekin shinam, ochiq kunlarda balkondan tog‘larning chiroyli manzarasi ko‘rinadi. Mahallamizda yaxshi qulayliklar bor: supermarket, sport zali va kechqurunlari bolalar o‘ynaydigan katta bog‘. Biz bu yerda o‘n yildan beri yashaymiz, shuning uchun qo‘shnilarning ko‘pchiligini taniymiz. Bu eski mahalla, odamlar doim bir-biriga yordam beradi. Uyimda menga eng yoqadigan narsa — samimiy muhit.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-places-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "A house that is joined to the houses on both sides, in a row, is a ___ house.",
        options: ["terraced", "detached", "spacious", "cosy"], answer: 0,
        hint: { en: "In a row.", ru: "В ряду.", uz: "Qatorda." },
        why: { en: "terraced = one of a row of joined houses. detached = alone.", ru: "terraced = один из ряда соединённых домов. detached = отдельный.", uz: "terraced = tutash qator uylardan biri. detached = alohida." },
      },
      {
        id: "b1-places-words-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "The ___ repaired the broken window the same day — he really looks after his tenants.",
        answer: ["landlord", "owner"],
        tr: { ru: "Хозяин починил разбитое окно в тот же день — он действительно заботится о своих жильцах.", uz: "Uy egasi singan derazani o‘sha kuniyoq tuzatdi — u ijarachilariga chindan ham g‘amxo‘rlik qiladi." },
        hint: { en: "The man who owns the flat.", ru: "Мужчина, которому принадлежит квартира.", uz: "Kvartira egasi bo‘lgan erkak." },
        why: { en: "The landlord owns the flat and looks after it.", ru: "Landlord владеет квартирой и следит за ней.", uz: "Landlord kvartiraga egalik qiladi va unga qaraydi." },
      },
      {
        id: "b1-places-words-q3", kind: "fix", instr: FIX,
        sentence: "We have a wonderful view to the old city.", at: 5, answer: ["of"],
        hint: { en: "a view ___ something", ru: "a view ___ something", uz: "a view ___ something" },
        why: { en: "a view of the old city.", ru: "a view of the old city.", uz: "a view of the old city." },
      },
      {
        id: "b1-places-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["We moved house in May.", "We moved our house in May.", "We moved the house in May.", "We moved home house in May."], answer: 0,
        hint: { en: "A fixed phrase with no article.", ru: "Устойчивое выражение без артикля.", uz: "Artiklsiz turg‘un ibora." },
        why: { en: "move house — no article, no possessive.", ru: "move house — без артикля и притяжательного местоимения.", uz: "move house — artikl va egalik olmoshisiz." },
      },
      {
        id: "b1-places-words-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which words can describe a nice home?",
        options: ["spacious", "cosy", "tenant", "suburb"], answer: [0, 1],
        hint: { en: "Look for adjectives.", ru: "Ищите прилагательные.", uz: "Sifatlarni qidiring." },
        why: { en: "spacious and cosy are adjectives that describe a home. tenant and suburb are nouns.", ru: "spacious и cosy — прилагательные для описания жилья. tenant и suburb — существительные.", uz: "spacious va cosy — uyni tasvirlaydigan sifatlar. tenant va suburb — otlar." },
      },
    ],
  },
  {
    id: "b1-town-write", level: "b1", unit: "b1-u9", title: "Writing: my home town",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a clear 150-word description of your home town in five short paragraphs (location, history, what to see, what life is like, a recommendation), joining ideas with relative clauses and useful phrases like be famous for and be worth visiting.",
      ru: "Вы научитесь писать понятное описание родного города примерно на 150 слов из пяти коротких абзацев (расположение, история, что посмотреть, какая там жизнь, рекомендация), соединяя мысли с помощью относительных придаточных и полезных выражений be famous for и be worth visiting.",
      uz: "Siz ona shahringizni besh qisqa xatboshida (joylashuvi, tarixi, nimani ko‘rish mumkin, hayot qanday, tavsiya) taxminan 150 so‘zda aniq tasvirlashni, fikrlarni nisbiy ergash gaplar hamda be famous for va be worth visiting kabi foydali iboralar bilan bog‘lashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A five-paragraph plan", ru: "План из пяти абзацев", uz: "Besh xatbosilik reja" },
        body: {
          en: "A good description of a place answers the questions a visitor would ask, in a logical order. Give each question its own short paragraph and start it with a topic sentence. Use the present simple for facts (It lies on a river), the past simple or the passive for history (It was founded in…), and the present perfect for changes (It has grown a lot). Finish with a recommendation that speaks to the reader.",
          ru: "Хорошее описание места отвечает на вопросы, которые задал бы гость, в логичном порядке. Каждому вопросу отведите короткий абзац и начните его с тематического предложения. Используйте Present Simple для фактов (It lies on a river), Past Simple или пассив для истории (It was founded in…) и Present Perfect для изменений (It has grown a lot). Закончите рекомендацией, обращённой к читателю.",
          uz: "Joyning yaxshi tavsifi mehmon beradigan savollarga mantiqiy tartibda javob beradi. Har bir savolga alohida qisqa xatboshi ajrating va uni mavzu gapi bilan boshlang. Faktlar uchun Present Simple (It lies on a river), tarix uchun Past Simple yoki majhul nisbat (It was founded in…), o‘zgarishlar uchun Present Perfect (It has grown a lot) ishlating. O‘quvchiga murojaat qiluvchi tavsiya bilan yakunlang.",
        },
        rules: [
          { en: "1 Location: X is a small town in the east of Uzbekistan, about 50 km from…", ru: "1 Расположение: X is a small town in the east of Uzbekistan, about 50 km from…", uz: "1 Joylashuv: X is a small town in the east of Uzbekistan, about 50 km from…" },
          { en: "2 History: It has a long history. · It was founded more than … years ago.", ru: "2 История: It has a long history. · It was founded more than … years ago.", uz: "2 Tarix: It has a long history. · It was founded more than … years ago." },
          { en: "3 What to see: The most interesting place is… · Don't miss… · There is a market where…", ru: "3 Что посмотреть: The most interesting place is… · Don't miss… · There is a market where…", uz: "3 Nimani ko‘rish kerak: The most interesting place is… · Don't miss… · There is a market where…" },
          { en: "4 Life: Life here is quiet / lively. · People are very welcoming.", ru: "4 Жизнь: Life here is quiet / lively. · People are very welcoming.", uz: "4 Hayot: Life here is quiet / lively. · People are very welcoming." },
          { en: "5 Recommendation: If you ever visit…, make sure you… · It is definitely worth visiting.", ru: "5 Рекомендация: If you ever visit…, make sure you… · It is definitely worth visiting.", uz: "5 Tavsiya: If you ever visit…, make sure you… · It is definitely worth visiting." },
        ],
        pattern: "Location → History → What to see → Life → Recommendation",
      },
      {
        t: "explain",
        head: { en: "Join short sentences with relative clauses", ru: "Соединяйте короткие предложения относительными придаточными", uz: "Qisqa gaplarni nisbiy ergash gaplar bilan bog‘lang" },
        body: {
          en: "Many short sentences in a row sound like a list. Relative clauses help you join them and sound more natural. Add extra facts about names with commas and which / who / where: Margilan, which is famous for silk, is… Say which place you mean without commas: the market where my mother buys fruit. Use whose for possession: families whose grandparents were weavers. Remember: never that after a comma.",
          ru: "Много коротких предложений подряд звучат как список. Относительные придаточные помогают их соединить и звучать естественнее. Дополнительные факты об именах добавляйте с запятыми и which / who / where: Margilan, which is famous for silk, is… Уточняйте, какое место имеете в виду, без запятых: the market where my mother buys fruit. Для принадлежности — whose: families whose grandparents were weavers. Помните: никакого that после запятой.",
          uz: "Ketma-ket ko‘p qisqa gaplar ro‘yxatga o‘xshab qoladi. Nisbiy ergash gaplar ularni bog‘lashga va tabiiyroq yozishga yordam beradi. Nomlar haqida qo‘shimcha faktlarni vergul va which / who / where bilan qo‘shing: Margilan, which is famous for silk, is… Qaysi joyni nazarda tutayotganingizni vergulsiz aniqlang: the market where my mother buys fruit. Egalik uchun whose: families whose grandparents were weavers. Esda tuting: verguldan keyin hech qachon that emas.",
        },
        rules: [
          { en: "Termez is a city. It is very hot in summer. → Termez, which is very hot in summer, is…", ru: "Termez is a city. It is very hot in summer. → Termez, which is very hot in summer, is…", uz: "Termez is a city. It is very hot in summer. → Termez, which is very hot in summer, is…" },
          { en: "There is a park. Families relax there. → There is a park where families relax.", ru: "There is a park. Families relax there. → There is a park where families relax.", uz: "There is a park. Families relax there. → There is a park where families relax." },
          { en: "Useful phrases: be famous for · be worth visiting · make sure you… · it lies on / near…", ru: "Полезные выражения: be famous for · be worth visiting · make sure you… · it lies on / near…", uz: "Foydali iboralar: be famous for · be worth visiting · make sure you… · it lies on / near…" },
        ],
      },
      {
        t: "explain",
        head: { en: "Plan, write, check", ru: "Планируйте, пишите, проверяйте", uz: "Rejalang, yozing, tekshiring" },
        body: {
          en: "Spend two or three minutes on a plan: write one or two key words for each paragraph. Then write. Finally, check your text with this list: five paragraphs? a topic sentence in each? at least three relative clauses? commas around extra information? different adjectives (lively, peaceful, historic, crowded) instead of very nice and very beautiful? A description is not a history book: choose two or three interesting facts, not twenty.",
          ru: "Потратьте две-три минуты на план: запишите одно-два ключевых слова для каждого абзаца. Потом пишите. В конце проверьте текст по списку: пять абзацев? тематическое предложение в каждом? не меньше трёх относительных придаточных? запятые вокруг дополнительной информации? разные прилагательные (lively, peaceful, historic, crowded) вместо very nice и very beautiful? Описание — это не учебник истории: выберите два-три интересных факта, а не двадцать.",
          uz: "Rejaga ikki-uch daqiqa ajrating: har bir xatboshi uchun bir-ikkita kalit so‘z yozing. Keyin yozing. Oxirida matningizni ushbu ro‘yxat bo‘yicha tekshiring: beshta xatboshimi? har birida mavzu gapi bormi? kamida uchta nisbiy ergash gap bormi? qo‘shimcha ma’lumot atrofida vergul bormi? very nice va very beautiful o‘rniga turli sifatlar (lively, peaceful, historic, crowded) bormi? Tavsif tarix kitobi emas: yigirmata emas, ikki-uchta qiziq faktni tanlang.",
        },
        rules: [
          { en: "Plan: key words for each paragraph (2–3 minutes).", ru: "План: ключевые слова для каждого абзаца (2–3 минуты).", uz: "Reja: har bir xatboshi uchun kalit so‘zlar (2–3 daqiqa)." },
          { en: "Variety: lively, peaceful, historic, crowded, green, modern, welcoming.", ru: "Разнообразие: lively, peaceful, historic, crowded, green, modern, welcoming.", uz: "Xilma-xillik: lively, peaceful, historic, crowded, green, modern, welcoming." },
          { en: "Check: paragraphs, topic sentences, relative clauses, commas, spelling of names.", ru: "Проверка: абзацы, тематические предложения, придаточные, запятые, написание названий.", uz: "Tekshiruv: xatboshilar, mavzu gaplari, nisbiy ergash gaplar, vergullar, nomlarning yozilishi." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Termez is a hot, sunny city on the Amu Darya river, in the far south of Uzbekistan.", tr: { ru: "Термез — жаркий солнечный город на реке Амударье, на самом юге Узбекистана.", uz: "Termiz — O‘zbekistonning eng janubida, Amudaryo bo‘yidagi issiq, quyoshli shahar." }, hl: "in the far south of Uzbekistan" },
          { en: "My town is about fifty kilometres from Tashkent.", tr: { ru: "Мой город примерно в пятидесяти километрах от Ташкента.", uz: "Mening shahrim Toshkentdan taxminan ellik kilometr uzoqlikda." }, hl: "about fifty kilometres from" },
          { en: "It was founded more than a thousand years ago.", tr: { ru: "Он был основан более тысячи лет назад.", uz: "U ming yildan ko‘proq vaqt oldin barpo etilgan." }, hl: "was founded" },
          { en: "The town has grown a lot in the last twenty years.", tr: { ru: "За последние двадцать лет город очень вырос.", uz: "So‘nggi yigirma yilda shahar ancha o‘sdi." }, hl: "has grown" },
          {
            en: "Margilan, which is famous for silk, is one of the oldest towns in the valley.", tr: { ru: "Маргилан, который славится шёлком, — один из старейших городов долины.", uz: "Ipagi bilan mashhur Marg‘ilon vodiyning eng qadimiy shaharlaridan biri." }, hl: ", which is famous for silk,",
            note: { en: "Extra information about a name → commas and which.", ru: "Дополнительная информация об имени → запятые и which.", uz: "Nom haqida qo‘shimcha ma’lumot → vergullar va which." },
          },
          { en: "The most interesting place is the old bazaar, where you can buy spices and dried fruit.", tr: { ru: "Самое интересное место — старый базар, где можно купить специи и сухофрукты.", uz: "Eng qiziq joy — eski bozor, u yerda ziravorlar va quruq mevalar sotib olish mumkin." }, hl: ", where you can buy spices and dried fruit" },
          { en: "Don't miss the view from the hill at sunset.", tr: { ru: "Не пропустите вид с холма на закате.", uz: "Quyosh botayotganda tepalikdan ko‘rinadigan manzarani o‘tkazib yubormang." }, hl: "Don't miss" },
          { en: "Life here is slow and peaceful, and people are very welcoming.", tr: { ru: "Жизнь здесь неторопливая и спокойная, а люди очень гостеприимные.", uz: "Bu yerda hayot sokin va osuda, odamlar esa juda mehmondo‘st." }, hl: "Life here is slow and peaceful" },
          {
            en: "If you are interested in history, the town is definitely worth visiting.", tr: { ru: "Если вы интересуетесь историей, город определённо стоит посетить.", uz: "Agar tarixga qiziqsangiz, shaharga albatta borishga arziydi." }, hl: "worth visiting",
            note: { en: "be worth + -ing: worth visiting, not worth to visit.", ru: "be worth + -ing: worth visiting, а не worth to visit.", uz: "be worth + -ing: worth visiting, worth to visit emas." },
          },
          { en: "If you ever come here, make sure you try the local bread.", tr: { ru: "Если когда-нибудь приедете сюда, обязательно попробуйте местный хлеб.", uz: "Agar qachondir bu yerga kelsangiz, mahalliy nonni albatta tatib ko‘ring." }, hl: "make sure you try" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "be located", ipa: "/bi ləʊˈkeɪ.tɪd/", pos: "phrase", def: { en: "to be in a particular place", ru: "находиться в определённом месте; располагаться", uz: "ma’lum bir joyda bo‘lmoq; joylashmoq" }, tr: { ru: "располагаться", uz: "joylashgan bo‘lmoq" }, ex: "Our town is located at the foot of the mountains.", exTr: { ru: "Наш город расположен у подножия гор.", uz: "Shahrimiz tog‘ etagida joylashgan." } },
          { w: "found", ipa: "/faʊnd/", pos: "verb", def: { en: "to start a town, a company or an organisation (found – founded – founded)", ru: "основать город, компанию или организацию (found – founded – founded)", uz: "shahar, kompaniya yoki tashkilotga asos solmoq (found – founded – founded)" }, tr: { ru: "основывать", uz: "asos solmoq" }, ex: "The city was founded more than two thousand years ago.", exTr: { ru: "Город был основан более двух тысяч лет назад.", uz: "Shahar ikki ming yildan ko‘proq vaqt oldin barpo etilgan." } },
          { w: "historic", ipa: "/hɪˈstɒr.ɪk/", pos: "adjective", def: { en: "old and important in history", ru: "старинный и важный для истории; исторический", uz: "eski va tarix uchun muhim; tarixiy" }, tr: { ru: "исторический", uz: "tarixiy" }, ex: "The historic centre is full of old mosques and madrasas.", exTr: { ru: "Исторический центр полон старых мечетей и медресе.", uz: "Tarixiy markaz eski masjid va madrasalarga to‘la." } },
          { w: "lively", ipa: "/ˈlaɪv.li/", pos: "adjective", def: { en: "full of people, activity and energy", ru: "полный людей, движения и энергии; оживлённый", uz: "odam, harakat va g‘ayratga to‘la; gavjum, jonli" }, tr: { ru: "оживлённый", uz: "jonli, gavjum" }, ex: "The main street is very lively in the evenings.", exTr: { ru: "Главная улица по вечерам очень оживлённая.", uz: "Bosh ko‘cha kechqurunlari juda gavjum bo‘ladi." } },
          { w: "peaceful", ipa: "/ˈpiːs.fəl/", pos: "adjective", def: { en: "quiet and calm", ru: "тихий и спокойный; мирный", uz: "sokin va xotirjam; osuda" }, tr: { ru: "спокойный", uz: "osuda" }, ex: "Our village is peaceful, especially early in the morning.", exTr: { ru: "Наше село спокойное, особенно рано утром.", uz: "Qishlog‘imiz osuda, ayniqsa erta tongda." } },
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей; многолюдный", uz: "odamga to‘la; tirband" }, tr: { ru: "многолюдный", uz: "odam gavjum" }, ex: "The bazaar is always crowded on Sundays.", exTr: { ru: "По воскресеньям на базаре всегда многолюдно.", uz: "Yakshanba kunlari bozor doim odamga to‘la bo‘ladi." } },
          { w: "sights", ipa: "/saɪts/", pos: "noun (plural)", def: { en: "interesting places that tourists visit", ru: "интересные места, которые посещают туристы; достопримечательности", uz: "sayyohlar boradigan qiziqarli joylar; diqqatga sazovor joylar" }, tr: { ru: "достопримечательности", uz: "diqqatga sazovor joylar" }, ex: "We saw all the main sights in two days.", exTr: { ru: "Мы посмотрели все главные достопримечательности за два дня.", uz: "Ikki kunda barcha asosiy diqqatga sazovor joylarni ko‘rdik." } },
          { w: "be worth visiting", ipa: "/bi ˈwɜːθ ˈvɪz.ɪ.tɪŋ/", pos: "phrase", def: { en: "to be good or interesting enough to go and see", ru: "быть достаточно интересным, чтобы туда съездить; стоить посещения", uz: "borib ko‘rishga arziydigan darajada yaxshi yoki qiziqarli bo‘lmoq" }, tr: { ru: "стоит посетить", uz: "borishga arziydi" }, ex: "The museum is small, but it's worth visiting.", exTr: { ru: "Музей маленький, но его стоит посетить.", uz: "Muzey kichik, lekin unga borishga arziydi." } },
          { w: "local", ipa: "/ˈləʊ.kəl/", pos: "adjective", def: { en: "from or of the area where you are", ru: "из того места, где вы находитесь; местный", uz: "siz turgan hududga tegishli; mahalliy" }, tr: { ru: "местный", uz: "mahalliy" }, ex: "Local people are very friendly to tourists.", exTr: { ru: "Местные жители очень дружелюбны к туристам.", uz: "Mahalliy aholi sayyohlarga juda samimiy." } },
          { w: "craft", ipa: "/krɑːft/", pos: "noun", def: { en: "a skill of making things by hand, for example pottery or weaving", ru: "умение делать вещи руками, например гончарное дело или ткачество; ремесло", uz: "qo‘lda narsa yasash mahorati, masalan, kulolchilik yoki to‘quvchilik; hunarmandchilik" }, tr: { ru: "ремесло", uz: "hunar" }, ex: "The town is famous for its traditional crafts.", exTr: { ru: "Город славится традиционными ремёслами.", uz: "Shahar an’anaviy hunarmandchiligi bilan mashhur." } },
          { w: "atmosphere", ipa: "/ˈæt.mə.sfɪə/", pos: "noun", def: { en: "the feeling that a place gives you", ru: "ощущение, которое создаёт место; атмосфера", uz: "joy sizga beradigan his; muhit" }, tr: { ru: "атмосфера", uz: "muhit" }, ex: "I love the friendly atmosphere of the old streets.", exTr: { ru: "Я люблю дружескую атмосферу старых улиц.", uz: "Eski ko‘chalarning samimiy muhitini yaxshi ko‘raman." } },
          { w: "welcoming", ipa: "/ˈwel.kə.mɪŋ/", pos: "adjective", def: { en: "friendly to visitors and guests", ru: "дружелюбный к гостям; гостеприимный", uz: "mehmonlarga samimiy; mehmondo‘st" }, tr: { ru: "гостеприимный", uz: "mehmondo‘st" }, ex: "People in the Fergana Valley are famous for being welcoming.", exTr: { ru: "Жители Ферганской долины славятся гостеприимством.", uz: "Farg‘ona vodiysi aholisi mehmondo‘stligi bilan mashhur." } },
        ],
      },
      {
        t: "reading",
        title: "Margilan: the town of silk",
        text: "I come from Margilan, a small town in the Fergana Valley, in the east of Uzbekistan. It is not far from the city of Fergana, and you can get there easily by train or by car from Tashkent.\n\nMargilan has a very long history. It is one of the oldest towns in the valley, and in 2007 it celebrated its two-thousandth birthday. For centuries, merchants who travelled along the Silk Road stopped here to buy and sell goods.\n\nToday the town is still famous for silk. The most interesting place to visit is the Yodgorlik silk factory, where you can watch the whole process, from silkworm cocoons to bright, colourful atlas fabric. Just outside the town there is Kumtepa, a huge traditional market where you can find almost anything.\n\nLife in Margilan is quiet and peaceful. Many families, whose grandparents were also weavers, still make silk at home, and people are very welcoming to guests.\n\nIf you are interested in crafts, Margilan is definitely worth visiting. Make sure you buy a piece of atlas, which makes a perfect souvenir!",
        tr: {
          ru: "Я из Маргилана — небольшого города в Ферганской долине, на востоке Узбекистана. Он недалеко от города Фергана, и туда легко добраться из Ташкента на поезде или на машине.\n\nУ Маргилана очень долгая история. Это один из старейших городов долины, и в 2007 году он отметил своё двухтысячелетие. Веками купцы, которые путешествовали по Шёлковому пути, останавливались здесь, чтобы покупать и продавать товары.\n\nСегодня город по-прежнему славится шёлком. Самое интересное место — шёлковая фабрика «Ёдгорлик», где можно увидеть весь процесс: от коконов шелкопряда до яркой разноцветной ткани атлас. Сразу за городом находится Кумтепа — огромный традиционный рынок, где можно найти почти всё.\n\nЖизнь в Маргилане тихая и спокойная. Многие семьи, чьи бабушки и дедушки тоже были ткачами, до сих пор делают шёлк дома, а люди очень гостеприимны.\n\nЕсли вы интересуетесь ремёслами, Маргилан определённо стоит посетить. Обязательно купите отрез атласа — это идеальный сувенир!",
          uz: "Men Marg‘ilondanman — O‘zbekistonning sharqidagi Farg‘ona vodiysidagi kichik shahardan. U Farg‘ona shahridan uzoq emas, Toshkentdan u yerga poyezd yoki mashinada oson borish mumkin.\n\nMarg‘ilonning tarixi juda uzoq. U vodiyning eng qadimiy shaharlaridan biri, 2007-yilda u o‘zining ikki ming yilligini nishonlagan. Asrlar davomida Ipak yo‘li bo‘ylab sayohat qilgan savdogarlar mol sotish va sotib olish uchun shu yerda to‘xtashgan.\n\nBugun ham shahar ipagi bilan mashhur. Borishga eng qiziq joy — «Yodgorlik» ipak fabrikasi, u yerda pilladan tortib yorqin, rang-barang atlas matosigacha bo‘lgan butun jarayonni ko‘rishingiz mumkin. Shahar tashqarisida Qumtepa — deyarli hamma narsani topish mumkin bo‘lgan ulkan an’anaviy bozor bor.\n\nMarg‘ilonda hayot sokin va osuda. Bobo-buvilari ham to‘quvchi bo‘lgan ko‘plab oilalar hanuz uyda ipak to‘qiydi, odamlar esa mehmonlarga juda mehmondo‘st.\n\nAgar hunarmandchilikka qiziqsangiz, Marg‘ilonga albatta borishga arziydi. Bir parcha atlas sotib olishni unutmang — u ajoyib esdalik sovg‘a bo‘ladi!",
        },
        note: {
          en: "Look at the plan: 1 location, 2 history, 3 what to see, 4 life, 5 recommendation. Find five relative clauses (who, where, where, whose, which).",
          ru: "Посмотрите на план: 1 расположение, 2 история, 3 что посмотреть, 4 жизнь, 5 рекомендация. Найдите пять относительных придаточных (who, where, where, whose, which).",
          uz: "Rejaga qarang: 1 joylashuv, 2 tarix, 3 nimani ko‘rish kerak, 4 hayot, 5 tavsiya. Beshta nisbiy ergash gapni toping (who, where, where, whose, which).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My town locates in the east of the country.", right: "My town is located in the east of the country.",
            why: { en: "Use the passive be located (or simply My town is in the east…). Russian «располагается» is not locates.", ru: "Используйте пассив be located (или просто My town is in the east…). «Располагается» — не locates.", uz: "Majhul nisbatdagi be located ni ishlating (yoki shunchaki My town is in the east…). locates emas." },
          },
          {
            wrong: "Margilan is famous with its silk.", right: "Margilan is famous for its silk.",
            why: { en: "famous for, not with. («славится чем» → famous for)", ru: "famous for, а не with. («славится чем» → famous for)", uz: "famous for, with emas. («… bilan mashhur» → famous for)" },
          },
          {
            wrong: "There are a lot of sightseeings in the centre.", right: "There are a lot of sights in the centre.",
            why: { en: "sightseeing is an activity (go sightseeing) and has no plural. The places are sights.", ru: "sightseeing — это занятие (go sightseeing), у него нет множественного числа. Сами места — sights.", uz: "sightseeing — mashg‘ulot (go sightseeing), uning ko‘pligi yo‘q. Joylarning o‘zi — sights." },
          },
          {
            wrong: "The old town is worth to visit.", right: "The old town is worth visiting.",
            why: { en: "be worth + -ing.", ru: "be worth + -ing.", uz: "be worth + -ing." },
          },
          {
            wrong: "Khiva, that is near Urgench, is very old.", right: "Khiva, which is near Urgench, is very old.",
            why: { en: "Never that after a comma. Use which for places and things.", ru: "После запятой никогда that. Для мест и предметов — which.", uz: "Verguldan keyin hech qachon that emas. Joylar va narsalar uchun which." },
          },
          {
            wrong: "If you will visit my town, you will love it.", right: "If you visit my town, you will love it.",
            why: { en: "No will after if in the first conditional: If you visit…, you'll…", ru: "В первом условном после if will не ставится: If you visit…, you'll…", uz: "Birinchi shart gapda if dan keyin will ishlatilmaydi: If you visit…, you'll…" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e1", kind: "match",
          instr: { en: "Match each paragraph with a typical sentence.", ru: "Соедините каждый абзац с типичным предложением.", uz: "Har bir xatboshini odatiy gap bilan moslang." },
          pairs: [
            { en: "1 Location", m: { en: "It is about fifty kilometres from Tashkent.", ru: "It is about fifty kilometres from Tashkent.", uz: "It is about fifty kilometres from Tashkent." } },
            { en: "2 History", m: { en: "It was founded more than a thousand years ago.", ru: "It was founded more than a thousand years ago.", uz: "It was founded more than a thousand years ago." } },
            { en: "3 What to see", m: { en: "Don't miss the old mosque in the main square.", ru: "Don't miss the old mosque in the main square.", uz: "Don't miss the old mosque in the main square." } },
            { en: "4 Life", m: { en: "Life here is slow and peaceful.", ru: "Life here is slow and peaceful.", uz: "Life here is slow and peaceful." } },
            { en: "5 Recommendation", m: { en: "If you ever come here, make sure you try the bread.", ru: "If you ever come here, make sure you try the bread.", uz: "If you ever come here, make sure you try the bread." } },
          ],
          hint: { en: "Look for key words: kilometres, founded, don't miss, life, make sure.", ru: "Ищите ключевые слова: kilometres, founded, don't miss, life, make sure.", uz: "Kalit so‘zlarni qidiring: kilometres, founded, don't miss, life, make sure." },
          why: { en: "Each paragraph answers one question a visitor asks: where? how old? what to see? what's it like? should I go?", ru: "Каждый абзац отвечает на один вопрос гостя: где? насколько старый? что посмотреть? какая там жизнь? стоит ли ехать?", uz: "Har bir xatboshi mehmonning bitta savoliga javob beradi: qayerda? qanchalik qadimiy? nimani ko‘rish kerak? hayot qanday? borishga arziydimi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e2", kind: "mc",
          instr: { en: "Read 'Margilan: the town of silk' and choose the answer.", ru: "Прочитайте «Margilan: the town of silk» и выберите ответ.", uz: "«Margilan: the town of silk» matnini o‘qing va javobni tanlang." },
          prompt: "What can visitors see at the Yodgorlik factory?",
          options: ["How silk is made, from cocoons to fabric", "Old cars and machines", "A market where you can buy anything"], answer: 0,
          wrong: { 2: { en: "That is Kumtepa, a market outside the town.", ru: "Это Кумтепа, рынок за городом.", uz: "Bu Qumtepa — shahar tashqarisidagi bozor." } },
          hint: { en: "Paragraph 3.", ru: "Абзац 3.", uz: "3-xatboshi." },
          why: { en: "…the Yodgorlik silk factory, where you can watch the whole process, from silkworm cocoons to … atlas fabric.", ru: "…the Yodgorlik silk factory, where you can watch the whole process, from silkworm cocoons to … atlas fabric.", uz: "…the Yodgorlik silk factory, where you can watch the whole process, from silkworm cocoons to … atlas fabric." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e3", kind: "mc",
          instr: { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." },
          prompt: "Why did merchants stop in Margilan in the past?",
          options: ["To buy and sell goods on the Silk Road", "To learn how to weave", "To celebrate the town's birthday"], answer: 0,
          hint: { en: "Paragraph 2.", ru: "Абзац 2.", uz: "2-xatboshi." },
          why: { en: "…merchants who travelled along the Silk Road stopped here to buy and sell goods.", ru: "…merchants who travelled along the Silk Road stopped here to buy and sell goods.", uz: "…merchants who travelled along the Silk Road stopped here to buy and sell goods." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e4", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which of these phrases from the model text are relative clauses?",
          options: ["merchants who travelled along the Silk Road", "where you can watch the whole process", "whose grandparents were also weavers", "if you are interested in crafts", "make sure you buy a piece of atlas"], answer: [0, 1, 2],
          hint: { en: "Look for who, where, whose, which after a noun.", ru: "Ищите who, where, whose, which после существительного.", uz: "Otdan keyingi who, where, whose, which ni qidiring." },
          why: { en: "The first three start with who, where and whose and describe a noun. if… is a condition, and make sure… is an instruction.", ru: "Первые три начинаются с who, where и whose и описывают существительное. if… — условие, make sure… — совет.", uz: "Dastlabki uchtasi who, where va whose bilan boshlanib, otni tasvirlaydi. if… — shart, make sure… — maslahat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Rishtan is famous ___ its blue and green pottery.",
          answer: ["for"],
          tr: { ru: "Риштан славится сине-зелёной керамикой.", uz: "Rishton ko‘k va yashil sopol buyumlari bilan mashhur." },
          hint: { en: "famous ___ something", ru: "famous ___ something", uz: "famous ___ something" },
          why: { en: "be famous for something.", ru: "be famous for something.", uz: "be famous for something." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e6", kind: "fill", instr: FILL_VERB,
          prompt: "The old fortress is definitely worth ___ (visit).",
          answer: ["visiting"],
          tr: { ru: "Старую крепость определённо стоит посетить.", uz: "Eski qal’aga albatta borishga arziydi." },
          hint: { en: "worth + -ing", ru: "worth + -ing", uz: "worth + -ing" },
          why: { en: "be worth + -ing: worth visiting.", ru: "be worth + -ing: worth visiting.", uz: "be worth + -ing: worth visiting." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e7", kind: "fill",
          instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
          prompt: "In the centre there is a big park ___ families relax in the evenings.",
          answer: ["where"],
          tr: { ru: "В центре есть большой парк, где по вечерам отдыхают семьи.", uz: "Markazda oilalar kechqurunlari dam oladigan katta bog‘ bor." },
          hint: { en: "Families relax THERE.", ru: "Семьи отдыхают ТАМ.", uz: "Oilalar U YERDA dam oladi." },
          why: { en: "where = in the park: a big park where families relax.", ru: "where = в парке: a big park where families relax.", uz: "where = bog‘da: a big park where families relax." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e8", kind: "fill", instr: FILL_VERB,
          prompt: "The city ___ (found) more than two thousand years ago.",
          answer: ["was founded"],
          tr: { ru: "Город был основан более двух тысяч лет назад.", uz: "Shahar ikki ming yildan ko‘proq vaqt oldin barpo etilgan." },
          hint: { en: "Passive, past: was + past participle.", ru: "Пассив, прошедшее время: was + 3-я форма.", uz: "Majhul nisbat, o‘tgan zamon: was + 3-shakl." },
          why: { en: "Someone founded the city, so we use the passive: it was founded.", ru: "Город кто-то основал, поэтому используем пассив: it was founded.", uz: "Shaharni kimdir barpo etgan, shuning uchun majhul nisbat: it was founded." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e9", kind: "order", instr: ORDER,
          words: ["My", "town,", "which", "lies", "near", "the", "mountains,", "has", "a", "lot", "of", "parks."],
          tr: { ru: "В моём городе, который находится недалеко от гор, много парков.", uz: "Tog‘lar yaqinida joylashgan shaharchamda bog‘lar ko‘p." },
          hint: { en: "Name, + which + extra fact, + main verb.", ru: "Название, + which + доп. факт, + главный глагол.", uz: "Nom, + which + qo‘shimcha fakt, + asosiy fe’l." },
          why: { en: "The extra information (which lies near the mountains) goes between commas after My town.", ru: "Дополнительная информация (which lies near the mountains) стоит в запятых после My town.", uz: "Qo‘shimcha ma’lumot (which lies near the mountains) My town dan keyin vergullar ichida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e10", kind: "order", instr: ORDER,
          words: ["Make", "sure", "you", "try", "the", "local", "bread."],
          tr: { ru: "Обязательно попробуйте местный хлеб.", uz: "Mahalliy nonni albatta tatib ko‘ring." },
          hint: { en: "Make sure + you + verb…", ru: "Make sure + you + глагол…", uz: "Make sure + you + fe’l…" },
          why: { en: "Make sure you… is a friendly way to recommend something.", ru: "Make sure you… — дружеский способ что-то порекомендовать.", uz: "Make sure you… — biror narsani tavsiya qilishning do‘stona usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e11", kind: "fix", instr: FIX,
          sentence: "My town is famous with its carpets.", at: 4, answer: ["for"],
          hint: { en: "famous + preposition", ru: "famous + предлог", uz: "famous + predlog" },
          why: { en: "be famous for something.", ru: "be famous for something.", uz: "be famous for something." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e12", kind: "fix", instr: FIX,
          sentence: "Khiva, that is near Urgench, is a very old city.", at: 1, answer: ["which"],
          hint: { en: "A place + commas.", ru: "Место + запятые.", uz: "Joy + vergullar." },
          why: { en: "Never that after a comma: Khiva, which is near Urgench, …", ru: "После запятой никогда that: Khiva, which is near Urgench, …", uz: "Verguldan keyin hech qachon that emas: Khiva, which is near Urgench, …" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e13", kind: "fix", instr: FIX,
          sentence: "The old town is really worth visit in spring.", at: 6, answer: ["visiting"],
          hint: { en: "worth + ?", ru: "worth + ?", uz: "worth + ?" },
          why: { en: "be worth + -ing: worth visiting.", ru: "be worth + -ing: worth visiting.", uz: "be worth + -ing: worth visiting." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e14", kind: "fix", instr: FIX,
          sentence: "There are many interesting sightseeings in the city centre.", at: 4, answer: ["sights"],
          hint: { en: "The places, not the activity.", ru: "Места, а не занятие.", uz: "Joylar, mashg‘ulot emas." },
          why: { en: "sights = interesting places; sightseeing = the activity, with no plural.", ru: "sights = интересные места; sightseeing = занятие, без множественного числа.", uz: "sights = qiziq joylar; sightseeing = mashg‘ulot, ko‘pligi yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e15", kind: "mc", instr: CHOOSE,
          prompt: "Which is the best first sentence for a description of a town?",
          options: ["My home town is Termez, a hot, sunny city on the Amu Darya river.", "In this text I am going to write about my town.", "Town. Very nice. Many people."], answer: 0,
          wrong: { 1: { en: "This tells the reader nothing about the town. Start with real information.", ru: "Это ничего не говорит о городе. Начните с настоящей информации.", uz: "Bu shahar haqida hech narsa demaydi. Haqiqiy ma’lumotdan boshlang." } },
          hint: { en: "A good first sentence gives the name and the location.", ru: "Хорошее первое предложение называет город и место.", uz: "Yaxshi birinchi gap nom va joylashuvni aytadi." },
          why: { en: "The first option names the town and says where it is — a perfect topic sentence for paragraph 1.", ru: "Первый вариант называет город и говорит, где он, — идеальное тематическое предложение для первого абзаца.", uz: "Birinchi variant shaharni nomlaydi va qayerdaligini aytadi — 1-xatboshi uchun ideal mavzu gapi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e16", kind: "mc", instr: CHOOSE,
          prompt: "Which adjective is best? \"The bazaar is always ___ on Sundays — there are people everywhere.\"",
          options: ["crowded", "peaceful", "historic", "spacious"], answer: 0,
          hint: { en: "People everywhere.", ru: "Люди повсюду.", uz: "Hamma yoqda odam." },
          why: { en: "crowded = full of people.", ru: "crowded = полный людей.", uz: "crowded = odamga to‘la." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-town-write-e17", kind: "dict", instr: DICT,
          say: "If you are interested in history, my town is worth visiting.",
          answer: ["If you are interested in history, my town is worth visiting.", "If you're interested in history, my town is worth visiting."],
          hint: { en: "interested in + worth visiting.", ru: "interested in + worth visiting.", uz: "interested in + worth visiting." },
          why: { en: "A typical recommendation sentence for the last paragraph.", ru: "Типичное предложение-рекомендация для последнего абзаца.", uz: "Oxirgi xatboshi uchun odatiy tavsiya gapi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful sentences. Then say one sentence about your own town for each.",
          ru: "Послушайте и повторите полезные предложения. Затем скажите по одному предложению о своём городе для каждого.",
          uz: "Ushbu foydali gaplarni tinglang va takrorlang. Keyin har biriga mos ravishda o‘z shahringiz haqida bittadan gap ayting.",
        },
        lines: [
          { voice: "f", text: "I come from Margilan, a small town in the Fergana Valley.", tr: { ru: "Я из Маргилана, небольшого города в Ферганской долине.", uz: "Men Farg‘ona vodiysidagi kichik shahar — Marg‘ilondanman." } },
          { voice: "m", text: "It is one of the oldest towns in the valley.", tr: { ru: "Это один из старейших городов долины.", uz: "U vodiyning eng qadimiy shaharlaridan biri." } },
          { voice: "f2", text: "The most interesting place is the silk factory, where you can watch the weavers.", tr: { ru: "Самое интересное место — шёлковая фабрика, где можно посмотреть на ткачей.", uz: "Eng qiziq joy — ipak fabrikasi, u yerda to‘quvchilarni tomosha qilish mumkin." } },
          { voice: "m2", text: "Life here is quiet and peaceful.", tr: { ru: "Жизнь здесь тихая и спокойная.", uz: "Bu yerda hayot sokin va osuda." } },
          { voice: "f", text: "If you ever visit, make sure you buy some silk.", tr: { ru: "Если когда-нибудь приедете, обязательно купите шёлк.", uz: "Agar qachondir kelsangiz, albatta ipak sotib oling." } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "Write a description of your home town (or a town you know well) for an international student website. Write at least 150 words in five paragraphs: location, history, what to see, what life is like, and a recommendation. Use at least three relative clauses.",
          ru: "Напишите описание родного города (или города, который хорошо знаете) для международного студенческого сайта. Напишите не меньше 150 слов в пяти абзацах: расположение, история, что посмотреть, какая там жизнь и рекомендация. Используйте не меньше трёх относительных придаточных.",
          uz: "Xalqaro talabalar sayti uchun ona shahringiz (yoki yaxshi biladigan shahringiz) tavsifini yozing. Besh xatboshida kamida 150 so‘z yozing: joylashuv, tarix, nimani ko‘rish kerak, hayot qanday va tavsiya. Kamida uchta nisbiy ergash gap ishlating.",
        },
        tips: [
          { en: "Choose two or three interesting facts for the history paragraph, not a long list of dates.", ru: "Для абзаца об истории выберите два-три интересных факта, а не длинный список дат.", uz: "Tarix xatboshisi uchun uzun sanalar ro‘yxati emas, ikki-uchta qiziq faktni tanlang." },
          { en: "Join sentences: …, which is famous for… · a market where… · people whose…", ru: "Соединяйте предложения: …, which is famous for… · a market where… · people whose…", uz: "Gaplarni bog‘lang: …, which is famous for… · a market where… · people whose…" },
          { en: "Finish by talking to the reader: If you ever visit…, make sure you…", ru: "Закончите обращением к читателю: If you ever visit…, make sure you…", uz: "O‘quvchiga murojaat bilan yakunlang: If you ever visit…, make sure you…" },
        ],
        model: "My home town is Samarkand, which is about three hundred kilometres south-west of Tashkent. The fast Afrosiyob train takes only about two hours, so it is easy to get there.\n\nSamarkand is more than two and a half thousand years old. In the fourteenth century Amir Timur made it the capital of his empire, and many of the beautiful buildings that you can see today come from that time.\n\nThe most famous sight is the Registan, a huge square with three madrasas whose blue tiles shine in the sun. Don't miss the Gur-e-Amir mausoleum, where Timur is buried, or Siyob Bazaar, where you can buy the famous Samarkand bread.\n\nLife in Samarkand is calmer than in Tashkent, and people are very welcoming. In the evenings, families walk in the parks and old streets.\n\nIf you are interested in history and architecture, Samarkand is definitely worth visiting. Make sure you come in spring or autumn, when the weather is perfect!",
        modelTr: {
          ru: "Мой родной город — Самарканд, который находится примерно в трёхстах километрах к юго-западу от Ташкента. Скоростной поезд «Афросиаб» идёт всего около двух часов, так что добраться туда легко.\n\nСамарканду больше двух с половиной тысяч лет. В XIV веке Амир Темур сделал его столицей своей империи, и многие красивые здания, которые можно увидеть сегодня, относятся к тому времени.\n\nСамая известная достопримечательность — Регистан, огромная площадь с тремя медресе, чьи голубые изразцы сияют на солнце. Не пропустите мавзолей Гур-Эмир, где похоронен Темур, и Сиабский базар, где можно купить знаменитый самаркандский хлеб.\n\nЖизнь в Самарканде спокойнее, чем в Ташкенте, а люди очень гостеприимны. По вечерам семьи гуляют в парках и по старым улицам.\n\nЕсли вы интересуетесь историей и архитектурой, Самарканд определённо стоит посетить. Обязательно приезжайте весной или осенью, когда погода идеальная!",
          uz: "Mening ona shahrim — Toshkentdan taxminan uch yuz kilometr janubi-g‘arbda joylashgan Samarqand. Tezyurar «Afrosiyob» poyezdi atigi ikki soatcha yuradi, shuning uchun u yerga borish oson.\n\nSamarqand ikki yarim ming yildan ham qadimiyroq. XIV asrda Amir Temur uni o‘z saltanatining poytaxtiga aylantirgan, bugun ko‘rish mumkin bo‘lgan ko‘plab chiroyli binolar o‘sha davrga tegishli.\n\nEng mashhur diqqatga sazovor joy — Registon, moviy koshinlari quyoshda yarqiraydigan uchta madrasali ulkan maydon. Temur dafn etilgan Go‘ri Amir maqbarasini va mashhur Samarqand nonini sotib olish mumkin bo‘lgan Siyob bozorini o‘tkazib yubormang.\n\nSamarqandda hayot Toshkentga qaraganda sokinroq, odamlar esa juda mehmondo‘st. Kechqurunlari oilalar bog‘larda va eski ko‘chalarda sayr qilishadi.\n\nAgar tarix va me’morchilikka qiziqsangiz, Samarqandga albatta borishga arziydi. Bahorda yoki kuzda, havo ajoyib bo‘lganda kelishni unutmang!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-town-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which paragraph usually comes LAST in a description of a town?",
        options: ["A recommendation to the reader", "The location", "The history"], answer: 0,
        hint: { en: "Finish by talking to the reader.", ru: "Закончите обращением к читателю.", uz: "O‘quvchiga murojaat bilan yakunlang." },
        why: { en: "The plan is location → history → what to see → life → recommendation.", ru: "План: расположение → история → что посмотреть → жизнь → рекомендация.", uz: "Reja: joylashuv → tarix → nimani ko‘rish kerak → hayot → tavsiya." },
      },
      {
        id: "b1-town-write-q2", kind: "fill",
        instr: { en: "Write one relative word.", ru: "Впишите одно относительное слово.", uz: "Bitta nisbiy so‘z yozing." },
        prompt: "Bukhara, ___ is full of old madrasas, is a wonderful place to walk around.",
        answer: ["which"],
        tr: { ru: "Бухара, полная старинных медресе, — чудесное место для прогулок.", uz: "Qadimiy madrasalarga to‘la Buxoro sayr qilish uchun ajoyib joy." },
        hint: { en: "A place + commas + a verb next.", ru: "Место + запятые + дальше глагол.", uz: "Joy + vergullar + keyin fe’l." },
        why: { en: "Extra information about a place → which (never that after a comma).", ru: "Доп. информация о месте → which (никогда that после запятой).", uz: "Joy haqida qo‘shimcha ma’lumot → which (verguldan keyin hech qachon that emas)." },
      },
      {
        id: "b1-town-write-q3", kind: "fix", instr: FIX,
        sentence: "Namangan is famous with its flowers and gardens.", at: 3, answer: ["for"],
        hint: { en: "famous + ?", ru: "famous + ?", uz: "famous + ?" },
        why: { en: "be famous for something.", ru: "be famous for something.", uz: "be famous for something." },
      },
      {
        id: "b1-town-write-q4", kind: "order", instr: ORDER,
        words: ["I", "definitely", "recommend", "visiting", "the", "old", "bazaar."],
        tr: { ru: "Я определённо советую посетить старый базар.", uz: "Eski bozorga borishni albatta tavsiya qilaman." },
        hint: { en: "I + adverb + recommend + -ing…", ru: "I + наречие + recommend + -ing…", uz: "I + ravish + recommend + -ing…" },
        why: { en: "definitely goes before the main verb, and recommend is followed by -ing: I definitely recommend visiting…", ru: "definitely ставится перед основным глаголом, а после recommend идёт -ing: I definitely recommend visiting…", uz: "definitely asosiy fe’ldan oldin keladi, recommend dan keyin esa -ing: I definitely recommend visiting…" },
      },
      {
        id: "b1-town-write-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence joins the ideas best? (There is a market. You can buy fresh fruit there.)",
        options: ["There is a market where you can buy fresh fruit.", "There is a market, that you can buy fresh fruit.", "There is a market which you can buy fresh fruit there."], answer: 0,
        hint: { en: "A place + where.", ru: "Место + where.", uz: "Joy + where." },
        why: { en: "where replaces there: a market where you can buy fresh fruit. No that after a comma and no extra there.", ru: "where заменяет there: a market where you can buy fresh fruit. Никакого that после запятой и лишнего there.", uz: "where there o‘rnini egallaydi: a market where you can buy fresh fruit. Verguldan keyin that yo‘q va ortiqcha there yo‘q." },
      },
    ],
  },
  {
    id: "b1-describe-read", level: "b1", unit: "b1-u9", title: "Reading: a place profile",
    mins: 20, skills: ["reading", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to read a 300-word travel-guide profile of a place, understand its main idea and details, follow relative clauses back to the nouns they describe, and guess new words from context.",
      ru: "Вы научитесь читать профиль места из путеводителя (около 300 слов), понимать главную мысль и детали, находить, к какому существительному относится придаточное, и догадываться о значении новых слов по контексту.",
      uz: "Siz sayohat qo‘llanmasidagi joy haqidagi 300 so‘zlik matnni o‘qishni, uning asosiy g‘oyasi va tafsilotlarini tushunishni, nisbiy ergash gap qaysi otga tegishli ekanini topishni va yangi so‘zlar ma’nosini kontekstdan taxmin qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What is in a place profile?", ru: "Из чего состоит профиль места?", uz: "Joy haqidagi matn nimalardan iborat?" },
        body: {
          en: "A place profile in a travel guide or on a travel website usually follows the same plan. It starts with a hook that makes you want to go (Imagine walking through…). Then it says where the place is, gives a little history, describes the highlights (the most interesting things to see) and ends with practical tips: when to go, how to get there, where to stay. Knowing this plan helps you find information quickly.",
          ru: "Профиль места в путеводителе или на туристическом сайте обычно строится по одному плану. Он начинается с «крючка», который вызывает желание поехать (Imagine walking through…). Затем говорится, где находится место, даётся немного истории, описываются главные достопримечательности (highlights) и в конце — практические советы: когда ехать, как добраться, где остановиться. Зная этот план, легче быстро находить информацию.",
          uz: "Sayohat qo‘llanmasi yoki sayohat saytidagi joy haqidagi matn odatda bir xil rejaga amal qiladi. U borish istagini uyg‘otadigan «ilmoq» bilan boshlanadi (Imagine walking through…). Keyin joy qayerdaligi aytiladi, biroz tarix beriladi, eng qiziq joylar (highlights) tasvirlanadi va oxirida amaliy maslahatlar keladi: qachon borish, qanday yetib borish, qayerda to‘xtash. Bu rejani bilish ma’lumotni tez topishga yordam beradi.",
        },
        rules: [
          { en: "Hook → Location → History → Highlights → Practical tips", ru: "Крючок → Расположение → История → Главное → Практические советы", uz: "Ilmoq → Joylashuv → Tarix → Eng qiziq joylar → Amaliy maslahatlar" },
          { en: "Skim first (1 minute): read the first sentence of each paragraph to get the main idea.", ru: "Сначала просмотрите (1 минута): прочитайте первое предложение каждого абзаца, чтобы понять главную мысль.", uz: "Avval ko‘z yugurtiring (1 daqiqa): asosiy g‘oyani tushunish uchun har bir xatboshining birinchi gapini o‘qing." },
          { en: "Then scan for details: names, numbers, dates, times.", ru: "Затем ищите детали: названия, числа, даты, время.", uz: "Keyin tafsilotlarni qidiring: nomlar, raqamlar, sanalar, vaqt." },
        ],
        pattern: "skim for the main idea → scan for details → read the key part carefully",
      },
      {
        t: "explain",
        head: { en: "Reading tip: follow the relative clause back", ru: "Совет: находите, к чему относится придаточное", uz: "Maslahat: ergash gap nimaga tegishli ekanini toping" },
        body: {
          en: "Travel texts are full of relative clauses, so sentences are long. When you see who, which, whose, where or when, ask: which noun does it describe? Usually it is the noun just before it: the Juma Mosque, whose roof rests on wooden columns (whose roof = the mosque's roof). But , which can also describe the whole idea before it. If a sentence is too long, cut the relative clause out and read the main sentence first.",
          ru: "В туристических текстах много относительных придаточных, поэтому предложения длинные. Увидев who, which, whose, where или when, спросите себя: какое существительное оно описывает? Обычно это существительное прямо перед ним: the Juma Mosque, whose roof rests on wooden columns (whose roof = крыша мечети). Но , which может описывать и всю мысль перед ним. Если предложение слишком длинное, мысленно уберите придаточное и сначала прочитайте главное предложение.",
          uz: "Sayohat matnlarida nisbiy ergash gaplar ko‘p, shuning uchun gaplar uzun bo‘ladi. who, which, whose, where yoki when ni ko‘rsangiz, o‘zingizdan so‘rang: u qaysi otni tasvirlayapti? Odatda bu undan oldingi ot: the Juma Mosque, whose roof rests on wooden columns (whose roof = masjidning tomi). Lekin , which undan oldingi butun fikrni ham tasvirlashi mumkin. Agar gap juda uzun bo‘lsa, ergash gapni xayolan olib tashlang va avval asosiy gapni o‘qing.",
        },
        rules: [
          { en: "whose roof → the Juma Mosque's roof", ru: "whose roof → крыша мечети Джума", uz: "whose roof → Juma masjidining tomi" },
          { en: "in the evening, when the tour groups have gone → when = in the evening", ru: "in the evening, when the tour groups have gone → when = вечером", uz: "in the evening, when the tour groups have gone → when = kechqurun" },
          { en: "Guess new words: look at the words around them and at the type of word (noun? adjective?).", ru: "Догадывайтесь о новых словах: смотрите на слова вокруг и на часть речи (существительное? прилагательное?).", uz: "Yangi so‘zlarni taxmin qiling: atrofidagi so‘zlarga va so‘z turkumiga qarang (ot? sifat?)." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Imagine walking through a city where almost every street looks like a film set.", tr: { ru: "Представьте, что вы идёте по городу, где почти каждая улица похожа на декорации к фильму.", uz: "Deyarli har bir ko‘chasi kino dekoratsiyasiga o‘xshaydigan shahar bo‘ylab sayr qilayotganingizni tasavvur qiling." }, hl: "Imagine walking through" },
          { en: "Khiva is about thirty-five kilometres from Urgench.", tr: { ru: "Хива находится примерно в тридцати пяти километрах от Ургенча.", uz: "Xiva Urganchdan taxminan o‘ttiz besh kilometr uzoqlikda." }, hl: "about thirty-five kilometres from" },
          { en: "The old town is surrounded by thick clay walls.", tr: { ru: "Старый город окружён толстыми глиняными стенами.", uz: "Eski shahar qalin loy devorlar bilan o‘ralgan." }, hl: "surrounded by" },
          {
            en: "The whole town feels like an open-air museum.", tr: { ru: "Весь город похож на музей под открытым небом.", uz: "Butun shahar ochiq osmon ostidagi muzeyga o‘xshaydi." }, hl: "an open-air museum",
            note: { en: "open-air museum = музей под открытым небом / ochiq osmon ostidagi muzey.", ru: "open-air museum = музей под открытым небом.", uz: "open-air museum = ochiq osmon ostidagi muzey." },
          },
          { en: "Families still live in the old houses.", tr: { ru: "В старых домах до сих пор живут семьи.", uz: "Eski uylarda hanuz oilalar yashaydi." }, hl: "still live" },
          { en: "Khiva was an important stop for caravans that crossed the desert.", tr: { ru: "Хива была важной остановкой для караванов, которые пересекали пустыню.", uz: "Xiva cho‘lni kesib o‘tgan karvonlar uchun muhim bekat edi." }, hl: "caravans that crossed the desert" },
          { en: "Kalta Minor was planned as one of the tallest minarets in Central Asia, but it was never finished.", tr: { ru: "Кальта-Минор задумывался как один из самых высоких минаретов Центральной Азии, но так и не был достроен.", uz: "Kalta Minor Markaziy Osiyodagi eng baland minoralardan biri sifatida rejalashtirilgan, lekin hech qachon qurib bitkazilmagan." }, hl: "was never finished" },
          {
            en: "The Juma Mosque, whose roof rests on wooden columns, is very unusual.", tr: { ru: "Мечеть Джума, крыша которой опирается на деревянные колонны, очень необычна.", uz: "Tomi yog‘och ustunlarga tayangan Juma masjidi juda g‘ayrioddiy." }, hl: "whose roof",
            note: { en: "whose roof = the mosque's roof.", ru: "whose roof = крыша мечети.", uz: "whose roof = masjidning tomi." },
          },
          { en: "Walk on the walls at sunset, when the clay turns golden.", tr: { ru: "Пройдитесь по стенам на закате, когда глина становится золотой.", uz: "Quyosh botayotganda, loy oltinrang tusga kirganda devorlar ustida sayr qiling." }, hl: ", when the clay turns golden" },
          { en: "The best time to visit is spring or autumn.", tr: { ru: "Лучшее время для поездки — весна или осень.", uz: "Borish uchun eng yaxshi vaqt — bahor yoki kuz." }, hl: "The best time to visit" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "surrounded by", ipa: "/səˈraʊn.dɪd baɪ/", pos: "phrase", def: { en: "with something all around it", ru: "с чем-то со всех сторон; окружённый", uz: "har tomondan biror narsa bilan o‘ralgan" }, tr: { ru: "окружённый", uz: "o‘ralgan" }, ex: "The village is surrounded by mountains.", exTr: { ru: "Деревня окружена горами.", uz: "Qishloq tog‘lar bilan o‘ralgan." } },
          { w: "inner", ipa: "/ˈɪn.ə/", pos: "adjective", def: { en: "inside, near the centre", ru: "внутренний, ближе к центру", uz: "ichki, markazga yaqin" }, tr: { ru: "внутренний", uz: "ichki" }, ex: "Itchan Kala is the inner town of Khiva.", exTr: { ru: "Ичан-Кала — внутренний город Хивы.", uz: "Ichan qal’a — Xivaning ichki shahri." } },
          { w: "open-air museum", ipa: "/ˌəʊ.pən ˈeə mjuːˈziː.əm/", pos: "noun", def: { en: "a place outside where old buildings and objects can be seen", ru: "место под открытым небом, где можно увидеть старинные здания и предметы", uz: "eski binolar va buyumlarni ko‘rish mumkin bo‘lgan ochiq joy" }, tr: { ru: "музей под открытым небом", uz: "ochiq osmon ostidagi muzey" }, ex: "The old part of Bukhara is like an open-air museum.", exTr: { ru: "Старая часть Бухары похожа на музей под открытым небом.", uz: "Buxoroning eski qismi ochiq osmon ostidagi muzeyga o‘xshaydi." } },
          { w: "caravan", ipa: "/ˈkær.ə.væn/", pos: "noun", def: { en: "a group of people with camels or horses travelling together, especially across a desert", ru: "группа людей с верблюдами или лошадьми, которые путешествуют вместе, особенно через пустыню; караван", uz: "tuya yoki otlar bilan birga, ayniqsa cho‘l bo‘ylab sayohat qiladigan odamlar guruhi" }, tr: { ru: "караван", uz: "karvon" }, ex: "Caravans carried silk and spices from China to Europe.", exTr: { ru: "Караваны везли шёлк и специи из Китая в Европу.", uz: "Karvonlar Xitoydan Yevropaga ipak va ziravorlar olib borgan." } },
          { w: "minaret", ipa: "/ˌmɪn.əˈret/", pos: "noun", def: { en: "a tall, thin tower that is part of a mosque", ru: "высокая тонкая башня при мечети; минарет", uz: "masjidga tegishli baland, ingichka minora" }, tr: { ru: "минарет", uz: "minora" }, ex: "You can climb the minaret for a view of the old town.", exTr: { ru: "Можно подняться на минарет, чтобы увидеть старый город.", uz: "Eski shaharni ko‘rish uchun minoraga chiqish mumkin." } },
          { w: "tile", ipa: "/taɪl/", pos: "noun", def: { en: "a flat square piece of baked clay used to cover walls, floors or roofs", ru: "плоский квадратный кусок обожжённой глины для стен, пола или крыши; изразец, плитка", uz: "devor, pol yoki tomni qoplash uchun pishirilgan loydan yasalgan yassi to‘rtburchak bo‘lak; koshin" }, tr: { ru: "изразец, плитка", uz: "koshin" }, ex: "The domes are covered in blue tiles.", exTr: { ru: "Купола покрыты голубыми изразцами.", uz: "Gumbazlar moviy koshinlar bilan qoplangan." } },
          { w: "carved", ipa: "/kɑːvd/", pos: "adjective", def: { en: "with patterns cut into wood or stone", ru: "с узорами, вырезанными в дереве или камне; резной", uz: "yog‘och yoki toshga o‘yib ishlangan naqshli; o‘ymakor" }, tr: { ru: "резной", uz: "o‘ymakor" }, ex: "My grandfather's house has a beautiful carved door.", exTr: { ru: "В доме дедушки красивая резная дверь.", uz: "Bobomning uyida chiroyli o‘ymakor eshik bor." } },
          { w: "column", ipa: "/ˈkɒl.əm/", pos: "noun", def: { en: "a tall post of wood or stone that holds up a roof", ru: "высокая опора из дерева или камня, которая держит крышу; колонна", uz: "tomni ushlab turadigan yog‘och yoki toshdan yasalgan baland ustun" }, tr: { ru: "колонна", uz: "ustun" }, ex: "The roof of the old mosque rests on wooden columns.", exTr: { ru: "Крыша старой мечети опирается на деревянные колонны.", uz: "Eski masjidning tomi yog‘och ustunlarga tayangan." } },
          { w: "World Heritage Site", ipa: "/ˌwɜːld ˈher.ɪ.tɪdʒ saɪt/", pos: "noun", def: { en: "a place that UNESCO protects because it is very important for the whole world", ru: "место, которое охраняет ЮНЕСКО, потому что оно очень важно для всего мира; объект всемирного наследия", uz: "butun dunyo uchun juda muhim bo‘lgani sababli YuNESKO himoya qiladigan joy; jahon merosi obyekti" }, tr: { ru: "объект всемирного наследия", uz: "jahon merosi obyekti" }, ex: "The old centre of Samarkand is also a World Heritage Site.", exTr: { ru: "Старый центр Самарканда тоже является объектом всемирного наследия.", uz: "Samarqandning eski markazi ham jahon merosi obyekti hisoblanadi." } },
          { w: "narrow", ipa: "/ˈnær.əʊ/", pos: "adjective", def: { en: "not wide; with a small distance from one side to the other", ru: "не широкий; узкий", uz: "keng emas; tor" }, tr: { ru: "узкий", uz: "tor" }, ex: "Cars can't go into the narrow streets of the old town.", exTr: { ru: "Машины не могут заезжать на узкие улочки старого города.", uz: "Mashinalar eski shaharning tor ko‘chalariga kira olmaydi." } },
          { w: "extremely", ipa: "/ɪkˈstriːm.li/", pos: "adverb", def: { en: "very, very; much more than usual", ru: "очень-очень; гораздо больше обычного; чрезвычайно", uz: "juda-juda; odatdagidan ancha ko‘p; nihoyatda" }, tr: { ru: "чрезвычайно", uz: "nihoyatda" }, ex: "It can be extremely hot in the desert in July.", exTr: { ru: "В июле в пустыне бывает чрезвычайно жарко.", uz: "Iyulda cho‘lda nihoyatda issiq bo‘lishi mumkin." } },
          { w: "magical", ipa: "/ˈmædʒ.ɪ.kəl/", pos: "adjective", def: { en: "very beautiful and special, like magic", ru: "очень красивый и особенный, как будто волшебный; волшебный", uz: "juda chiroyli va o‘ziga xos, xuddi sehrli; sehrli" }, tr: { ru: "волшебный", uz: "sehrli" }, ex: "The old city looks magical at night.", exTr: { ru: "Ночью старый город выглядит волшебно.", uz: "Kechasi eski shahar sehrli ko‘rinadi." } },
        ],
      },
      {
        t: "reading",
        title: "Khiva: a city behind walls",
        text: "Imagine walking through a city where almost every street looks like a scene from a film about the Silk Road. That is Khiva, a small city in the Khorezm region of western Uzbekistan, about thirty-five kilometres from Urgench.\n\nThe heart of Khiva is Itchan Kala, the old inner town, which is surrounded by thick clay walls. In 1990 it became the first place in Uzbekistan to be added to the UNESCO World Heritage List. Inside the walls there are dozens of mosques, madrasas, minarets and palaces, so the whole town feels like an open-air museum. However, it is not only a museum: families still live in the old houses, and children play in the narrow streets.\n\nFor centuries Khiva was an important stop for caravans that crossed the desert, and for a long time it was the capital of the Khanate of Khiva. Many of the buildings that visitors see today were built in the eighteenth and nineteenth centuries.\n\nThe most famous landmark is Kalta Minor, a short, wide minaret covered in blue and green tiles. It was planned as one of the tallest minarets in Central Asia, but it was never finished. Not far away is the Juma Mosque, whose roof rests on more than two hundred carved wooden columns. For the best view of the city, climb the Islam Khoja minaret, which is the tallest in Khiva, or walk on the walls at sunset, when the clay turns golden.\n\nThe best time to visit is spring or autumn, because summers here are extremely hot. You can fly to Urgench or take a train from Tashkent. Try to stay at least one night inside the walls: in the evening, when the tour groups have gone, Khiva becomes quiet and magical.",
        tr: {
          ru: "Представьте, что вы идёте по городу, где почти каждая улица похожа на кадр из фильма о Шёлковом пути. Это Хива — небольшой город в Хорезмской области на западе Узбекистана, примерно в тридцати пяти километрах от Ургенча.\n\nСердце Хивы — Ичан-Кала, старый внутренний город, окружённый толстыми глиняными стенами. В 1990 году он стал первым местом в Узбекистане, включённым в список всемирного наследия ЮНЕСКО. Внутри стен — десятки мечетей, медресе, минаретов и дворцов, так что весь город похож на музей под открытым небом. Однако это не только музей: в старых домах до сих пор живут семьи, а на узких улочках играют дети.\n\nВеками Хива была важной остановкой для караванов, которые пересекали пустыню, а долгое время — столицей Хивинского ханства. Многие здания, которые видят сегодня туристы, построены в XVIII и XIX веках.\n\nСамая известная достопримечательность — Кальта-Минор, короткий широкий минарет, покрытый сине-зелёными изразцами. Его задумывали как один из самых высоких минаретов Центральной Азии, но так и не достроили. Неподалёку находится мечеть Джума, крыша которой опирается на более чем двести резных деревянных колонн. Чтобы увидеть город сверху, поднимитесь на минарет Ислам-Ходжа, самый высокий в Хиве, или пройдитесь по стенам на закате, когда глина становится золотой.\n\nЛучшее время для поездки — весна или осень, потому что лето здесь чрезвычайно жаркое. Можно прилететь в Ургенч или приехать на поезде из Ташкента. Постарайтесь провести хотя бы одну ночь внутри стен: вечером, когда уходят туристические группы, Хива становится тихой и волшебной.",
          uz: "Deyarli har bir ko‘chasi Ipak yo‘li haqidagi filmdan olingan sahnaga o‘xshaydigan shahar bo‘ylab sayr qilayotganingizni tasavvur qiling. Bu — Xiva, O‘zbekistonning g‘arbidagi Xorazm viloyatida, Urganchdan taxminan o‘ttiz besh kilometr uzoqlikdagi kichik shahar.\n\nXivaning yuragi — qalin loy devorlar bilan o‘ralgan eski ichki shahar Ichan qal’a. 1990-yilda u O‘zbekistonda YuNESKO Jahon merosi ro‘yxatiga kiritilgan birinchi joy bo‘ldi. Devorlar ichida o‘nlab masjid, madrasa, minora va saroylar bor, shuning uchun butun shahar ochiq osmon ostidagi muzeyga o‘xshaydi. Biroq bu faqat muzey emas: eski uylarda hanuz oilalar yashaydi, tor ko‘chalarda bolalar o‘ynaydi.\n\nAsrlar davomida Xiva cho‘lni kesib o‘tgan karvonlar uchun muhim bekat bo‘lgan, uzoq vaqt Xiva xonligining poytaxti bo‘lgan. Bugun sayyohlar ko‘radigan binolarning ko‘pchiligi XVIII va XIX asrlarda qurilgan.\n\nEng mashhur obida — ko‘k va yashil koshinlar bilan qoplangan past, keng minora Kalta Minor. U Markaziy Osiyodagi eng baland minoralardan biri sifatida rejalashtirilgan, lekin hech qachon qurib bitkazilmagan. Yaqin atrofda tomi ikki yuzdan ortiq o‘ymakor yog‘och ustunlarga tayangan Juma masjidi joylashgan. Shaharni yuqoridan ko‘rish uchun Xivadagi eng baland Islomxo‘ja minorasiga chiqing yoki quyosh botayotganda, loy oltinrang tusga kirganda devorlar ustida sayr qiling.\n\nBorish uchun eng yaxshi vaqt — bahor yoki kuz, chunki bu yerda yoz nihoyatda issiq bo‘ladi. Urganchga samolyotda uchib borish yoki Toshkentdan poyezdda kelish mumkin. Devorlar ichida kamida bir kecha qolishga harakat qiling: kechqurun, sayyohlar guruhlari ketgach, Xiva sokin va sehrli bo‘lib qoladi.",
        },
        note: {
          en: "Skim first: read only the first sentence of each paragraph. Can you name the five parts (hook and location, history and today, history, highlights, tips)?",
          ru: "Сначала просмотрите: прочитайте только первое предложение каждого абзаца. Сможете назвать пять частей (крючок и расположение, старый город сегодня, история, достопримечательности, советы)?",
          uz: "Avval ko‘z yugurtiring: har bir xatboshining faqat birinchi gapini o‘qing. Besh qismni ayta olasizmi (ilmoq va joylashuv, eski shahar bugun, tarix, eng qiziq joylar, maslahatlar)?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Khiva is a museum under the open sky.", right: "Khiva is an open-air museum.",
            why: { en: "The English phrase is open-air museum. Don't translate «под открытым небом» word for word.", ru: "По-английски говорят open-air museum. Не переводите «под открытым небом» дословно.", uz: "Inglizcha ibora — open-air museum. «Ochiq osmon ostida»ni so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "It was built in 19 century.", right: "It was built in the nineteenth century.",
            why: { en: "Say in the + ordinal number + century: in the 19th (nineteenth) century.", ru: "Говорите in the + порядковое числительное + century: in the 19th (nineteenth) century.", uz: "in the + tartib son + century deng: in the 19th (nineteenth) century." },
          },
          {
            wrong: "Khiva is in west of Uzbekistan.", right: "Khiva is in the west of Uzbekistan.",
            why: { en: "in the north / south / east / west of + country — don't forget the.", ru: "in the north / south / east / west of + страна — не забывайте the.", uz: "in the north / south / east / west of + mamlakat — the ni unutmang." },
          },
          {
            wrong: "The minaret, which it was never finished, is very short.", right: "The minaret, which was never finished, is very short.",
            why: { en: "which is already the subject. Don't add it.", ru: "which уже подлежащее. Не добавляйте it.", uz: "which allaqachon ega. it qo‘shmang." },
          },
          {
            wrong: "Khiva is very interesting city.", right: "Khiva is a very interesting city.",
            why: { en: "A singular countable noun needs a / an, even with an adjective before it.", ru: "Перед исчисляемым существительным в единственном числе нужен a / an, даже если есть прилагательное.", uz: "Birlikdagi sanaladigan ot oldidan, sifat bo‘lsa ham, a / an kerak." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e1", kind: "mc",
          instr: { en: "Skim the text and choose the answer.", ru: "Просмотрите текст и выберите ответ.", uz: "Matnga ko‘z yugurtiring va javobni tanlang." },
          prompt: "What is the main purpose of the text?",
          options: ["To describe Khiva and give visitors useful information", "To tell the full history of the Khanate of Khiva", "To compare Khiva with Bukhara and Samarkand"], answer: 0,
          wrong: { 1: { en: "There is only a little history; most of the text is about what to see and practical tips.", ru: "Истории совсем немного; большая часть текста — о том, что посмотреть, и практические советы.", uz: "Tarix juda oz; matnning ko‘p qismi nimani ko‘rish va amaliy maslahatlar haqida." } },
          hint: { en: "Think about the plan: hook, location, history, highlights, tips.", ru: "Вспомните план: крючок, расположение, история, достопримечательности, советы.", uz: "Rejani eslang: ilmoq, joylashuv, tarix, eng qiziq joylar, maslahatlar." },
          why: { en: "It is a place profile: it makes you want to go and tells you what to see and how to visit.", ru: "Это профиль места: он вызывает желание поехать и рассказывает, что посмотреть и как съездить.", uz: "Bu joy haqidagi matn: u borish istagini uyg‘otadi va nimani ko‘rish hamda qanday borishni aytadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e2", kind: "mc",
          instr: { en: "Read the text and choose the answer.", ru: "Прочитайте текст и выберите ответ.", uz: "Matnni o‘qing va javobni tanlang." },
          prompt: "Where is Khiva?",
          options: ["In western Uzbekistan, not far from Urgench", "In the Fergana Valley, in the east", "In the mountains near Tashkent"], answer: 0,
          hint: { en: "Paragraph 1.", ru: "Абзац 1.", uz: "1-xatboshi." },
          why: { en: "…a small city in the Khorezm region of western Uzbekistan, about thirty-five kilometres from Urgench.", ru: "…a small city in the Khorezm region of western Uzbekistan, about thirty-five kilometres from Urgench.", uz: "…a small city in the Khorezm region of western Uzbekistan, about thirty-five kilometres from Urgench." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e3", kind: "mc",
          instr: { en: "Read the text and choose the answer.", ru: "Прочитайте текст и выберите ответ.", uz: "Matnni o‘qing va javobni tanlang." },
          prompt: "Why does the writer say that Itchan Kala is 'not only a museum'?",
          options: ["Because people still live there", "Because the museum is closed", "Because it has a big modern shopping centre"], answer: 0,
          hint: { en: "Read the sentence after However.", ru: "Прочитайте предложение после However.", uz: "However dan keyingi gapni o‘qing." },
          why: { en: "…families still live in the old houses, and children play in the narrow streets.", ru: "…families still live in the old houses, and children play in the narrow streets.", uz: "…families still live in the old houses, and children play in the narrow streets." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e4", kind: "mc",
          instr: { en: "Read the text and choose the answer.", ru: "Прочитайте текст и выберите ответ.", uz: "Matnni o‘qing va javobni tanlang." },
          prompt: "What is special about Kalta Minor?",
          options: ["It was never finished.", "It is the tallest minaret in Khiva.", "Its roof rests on wooden columns."], answer: 0,
          wrong: {
            1: { en: "The tallest is the Islam Khoja minaret.", ru: "Самый высокий — минарет Ислам-Ходжа.", uz: "Eng balandi — Islomxo‘ja minorasi." },
            2: { en: "That is the Juma Mosque.", ru: "Это мечеть Джума.", uz: "Bu Juma masjidi." },
          },
          hint: { en: "Paragraph 4, the first two sentences.", ru: "Абзац 4, первые два предложения.", uz: "4-xatboshi, dastlabki ikki gap." },
          why: { en: "It was planned as one of the tallest minarets in Central Asia, but it was never finished.", ru: "It was planned as one of the tallest minarets in Central Asia, but it was never finished.", uz: "It was planned as one of the tallest minarets in Central Asia, but it was never finished." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are TRUE according to the text?",
          options: ["People still live inside Itchan Kala.", "Itchan Kala was the first UNESCO site in Uzbekistan.", "The Juma Mosque has fewer than a hundred columns.", "Summer is the best time to visit Khiva.", "You can get to Khiva by train from Tashkent."], answer: [0, 1, 4],
          hint: { en: "Scan for numbers and seasons.", ru: "Ищите числа и времена года.", uz: "Raqamlar va fasllarni qidiring." },
          why: { en: "1, 2 and 5 are true. The mosque has more than two hundred columns, and summers are extremely hot — spring or autumn is best.", ru: "Верны 1, 2 и 5. В мечети больше двухсот колонн, а лето чрезвычайно жаркое — лучше весна или осень.", uz: "1, 2 va 5 to‘g‘ri. Masjidda ikki yuzdan ortiq ustun bor, yoz esa nihoyatda issiq — bahor yoki kuz yaxshiroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e6", kind: "mc", instr: CHOOSE,
          prompt: "\"…the Juma Mosque, whose roof rests on more than two hundred carved wooden columns.\" Whose roof is it?",
          options: ["The Juma Mosque's roof", "Kalta Minor's roof", "The city walls' roof"], answer: 0,
          hint: { en: "Look at the noun just before whose.", ru: "Посмотрите на существительное прямо перед whose.", uz: "whose dan oldingi otga qarang." },
          why: { en: "whose refers back to the noun before it: the Juma Mosque.", ru: "whose относится к существительному перед ним: the Juma Mosque.", uz: "whose undan oldingi otga tegishli: the Juma Mosque." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e7", kind: "mc", instr: CHOOSE,
          prompt: "\"…walk on the walls at sunset, when the clay turns golden.\" What does when refer to?",
          options: ["at sunset", "the walls", "the clay"], answer: 0,
          hint: { en: "when is used for times.", ru: "when используется для времени.", uz: "when vaqt uchun ishlatiladi." },
          why: { en: "when describes a time: at sunset. The clay turns golden at that time.", ru: "when описывает время: at sunset. Именно тогда глина становится золотой.", uz: "when vaqtni tasvirlaydi: at sunset. Aynan o‘sha paytda loy oltinrang tusga kiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e8", kind: "match",
          instr: { en: "Match the words from the text with their meanings.", ru: "Соедините слова из текста с их значениями.", uz: "Matndagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "minaret", m: { en: "a tall, thin tower of a mosque", ru: "высокая тонкая башня мечети", uz: "masjidning baland, ingichka minorasi" } },
            { en: "caravan", m: { en: "a group of travellers with camels", ru: "группа путешественников с верблюдами", uz: "tuyali sayohatchilar guruhi" } },
            { en: "tile", m: { en: "a flat piece of baked clay on a wall", ru: "плоский кусок обожжённой глины на стене", uz: "devordagi pishirilgan loydan yassi bo‘lak" } },
            { en: "carved", m: { en: "with patterns cut into wood", ru: "с узорами, вырезанными в дереве", uz: "yog‘ochga o‘yilgan naqshli" } },
            { en: "narrow", m: { en: "not wide", ru: "не широкий", uz: "keng emas" } },
          ],
          hint: { en: "Find each word in the text and look at the words around it.", ru: "Найдите каждое слово в тексте и посмотрите на слова вокруг.", uz: "Har bir so‘zni matndan toping va atrofidagi so‘zlarga qarang." },
          why: { en: "The context helps: caravans that crossed the desert, minaret covered in tiles, carved wooden columns, narrow streets.", ru: "Помогает контекст: caravans that crossed the desert, minaret covered in tiles, carved wooden columns, narrow streets.", uz: "Kontekst yordam beradi: caravans that crossed the desert, minaret covered in tiles, carved wooden columns, narrow streets." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e9", kind: "fill",
          instr: { en: "Complete with a word from the text.", ru: "Дополните словом из текста.", uz: "Matndagi so‘z bilan to‘ldiring." },
          prompt: "Itchan Kala is ___ by thick clay walls.",
          answer: ["surrounded"],
          tr: { ru: "Ичан-Кала окружена толстыми глиняными стенами.", uz: "Ichan qal’a qalin loy devorlar bilan o‘ralgan." },
          hint: { en: "___ by = with something all around it.", ru: "___ by = с чем-то со всех сторон.", uz: "___ by = har tomondan biror narsa bilan." },
          why: { en: "be surrounded by = have something all around.", ru: "be surrounded by = быть окружённым.", uz: "be surrounded by = o‘ralgan bo‘lmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e10", kind: "fill",
          instr: { en: "Complete with a word from the text.", ru: "Дополните словом из текста.", uz: "Matndagi so‘z bilan to‘ldiring." },
          prompt: "Kalta Minor is covered in blue and green ___.",
          answer: ["tiles"],
          tr: { ru: "Кальта-Минор покрыт сине-зелёными изразцами.", uz: "Kalta Minor ko‘k va yashil koshinlar bilan qoplangan." },
          hint: { en: "Plural noun: flat pieces of baked clay.", ru: "Существительное во мн. числе: плоские куски обожжённой глины.", uz: "Ko‘plikdagi ot: pishirilgan loydan yassi bo‘laklar." },
          why: { en: "covered in tiles — the blue and green tiles are what makes Kalta Minor famous.", ru: "covered in tiles — именно сине-зелёные изразцы делают Кальта-Минор знаменитым.", uz: "covered in tiles — Kalta Minorni aynan ko‘k-yashil koshinlar mashhur qilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e11", kind: "fill",
          instr: { en: "Complete with a word from the text.", ru: "Дополните словом из текста.", uz: "Matndagi so‘z bilan to‘ldiring." },
          prompt: "In 1990 Itchan Kala became a World Heritage ___.",
          answer: ["Site"],
          tr: { ru: "В 1990 году Ичан-Кала стала объектом всемирного наследия.", uz: "1990-yilda Ichan qal’a jahon merosi obyektiga aylandi." },
          hint: { en: "World Heritage ___ = a place on the UNESCO list.", ru: "World Heritage ___ = место из списка ЮНЕСКО.", uz: "World Heritage ___ = YuNESKO ro‘yxatidagi joy." },
          why: { en: "World Heritage Site = a place protected by UNESCO. The text says it was added to the World Heritage List.", ru: "World Heritage Site = место под охраной ЮНЕСКО. В тексте: it was added to the World Heritage List.", uz: "World Heritage Site = YuNESKO himoyasidagi joy. Matnda: it was added to the World Heritage List." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e12", kind: "order", instr: ORDER_Q,
          words: ["When", "was", "Itchan", "Kala", "added", "to", "the", "list?"],
          tr: { ru: "Когда Ичан-Калу включили в список?", uz: "Ichan qal’a ro‘yxatga qachon kiritilgan?" },
          hint: { en: "When + was + subject + past participle…?", ru: "When + was + подлежащее + 3-я форма…?", uz: "When + was + ega + 3-shakl…?" },
          why: { en: "A passive question: When was Itchan Kala added to the list? (In 1990.)", ru: "Вопрос в пассиве: When was Itchan Kala added to the list? (В 1990 году.)", uz: "Majhul nisbatdagi savol: When was Itchan Kala added to the list? (1990-yilda.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e13", kind: "order", instr: ORDER,
          words: ["Families", "still", "live", "in", "the", "old", "houses."],
          tr: { ru: "В старых домах до сих пор живут семьи.", uz: "Eski uylarda hanuz oilalar yashaydi." },
          hint: { en: "still goes before the main verb.", ru: "still ставится перед основным глаголом.", uz: "still asosiy fe’ldan oldin keladi." },
          why: { en: "Subject + still + verb: Families still live in the old houses.", ru: "Подлежащее + still + глагол: Families still live in the old houses.", uz: "Ega + still + fe’l: Families still live in the old houses." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e14", kind: "fix", instr: FIX,
          sentence: "The Juma Mosque, who roof rests on wooden columns, is very old.", at: 3, answer: ["whose"],
          hint: { en: "Its roof → ?", ru: "Its roof → ?", uz: "Its roof → ?" },
          why: { en: "Possession needs whose — also for things: the mosque, whose roof…", ru: "Для принадлежности нужно whose — и для предметов тоже: the mosque, whose roof…", uz: "Egalik uchun whose kerak — narsalar uchun ham: the mosque, whose roof…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e15", kind: "fix", instr: FIX,
          sentence: "Khiva is a city which almost every street looks like a film set.", at: 4, answer: ["where"],
          hint: { en: "Every street IN the city…", ru: "Каждая улица В городе…", uz: "Shahar ICHIDAGI har bir ko‘cha…" },
          why: { en: "almost every street already has a subject, so we need where (= in which): a city where almost every street…", ru: "У almost every street уже есть подлежащее, поэтому нужно where (= in which): a city where almost every street…", uz: "almost every street da ega bor, shuning uchun where (= in which) kerak: a city where almost every street…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e16", kind: "fix", instr: FIX,
          sentence: "Many of the buildings were built in the nineteen century.", at: 8, answer: ["nineteenth", "19th"],
          hint: { en: "We use an ordinal number with century.", ru: "С century используется порядковое числительное.", uz: "century bilan tartib son ishlatiladi." },
          why: { en: "in the nineteenth (19th) century.", ru: "in the nineteenth (19th) century.", uz: "in the nineteenth (19th) century." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e17", kind: "listen", instr: LISTEN,
          say: "If you only have one day in Khiva, climb the Islam Khoja minaret in the morning, when it's still cool, and walk on the walls at sunset.",
          prompt: "When does the guide suggest walking on the walls?",
          options: ["At sunset", "In the morning", "At midday"], answer: 0,
          wrong: { 1: { en: "The morning is for climbing the minaret.", ru: "Утро — для подъёма на минарет.", uz: "Ertalab — minoraga chiqish uchun." } },
          hint: { en: "Listen to the end.", ru: "Слушайте конец.", uz: "Oxiriga quloq soling." },
          why: { en: "…and walk on the walls at sunset.", ru: "…and walk on the walls at sunset.", uz: "…and walk on the walls at sunset." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-describe-read-e18", kind: "dict", instr: DICT,
          say: "Khiva is a city surrounded by clay walls.",
          answer: ["Khiva is a city surrounded by clay walls."],
          hint: { en: "Eight words.", ru: "Восемь слов.", uz: "Sakkiz so‘z." },
          why: { en: "surrounded by = with something all around it.", ru: "surrounded by = окружённый чем-то.", uz: "surrounded by = biror narsa bilan o‘ralgan." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are a guide in Khiva. Read the Guide's lines aloud and answer the tourist. Then try again and add your own information from the text.",
          ru: "Ролевая игра: вы гид в Хиве. Прочитайте вслух реплики гида и отвечайте туристке. Затем попробуйте снова и добавьте свою информацию из текста.",
          uz: "Rolli o‘yin: siz Xivadagi gidsiz. Gidning gaplarini ovoz chiqarib o‘qing va sayyohga javob bering. Keyin yana urinib ko‘ring va matndan o‘z ma’lumotingizni qo‘shing.",
        },
        lines: [
          { who: "Tourist", voice: "f2", text: "Hello! What's the most famous place in Khiva?", tr: { ru: "Здравствуйте! Какое место в Хиве самое известное?", uz: "Salom! Xivadagi eng mashhur joy qaysi?" } },
          { who: "Guide", voice: "m", text: "Probably Kalta Minor, the short minaret which is covered in blue and green tiles.", tr: { ru: "Наверное, Кальта-Минор — короткий минарет, покрытый сине-зелёными изразцами.", uz: "Ehtimol, Kalta Minor — ko‘k va yashil koshinlar bilan qoplangan past minora." } },
          { who: "Tourist", voice: "f2", text: "Why is it so short?", tr: { ru: "Почему он такой короткий?", uz: "Nega u bunchalik past?" } },
          { who: "Guide", voice: "m", text: "Because it was never finished. It was planned to be very tall.", tr: { ru: "Потому что его так и не достроили. Его задумывали очень высоким.", uz: "Chunki u hech qachon qurib bitkazilmagan. Uni juda baland qilish rejalashtirilgan edi." } },
          { who: "Tourist", voice: "f2", text: "Where can I get the best view of the city?", tr: { ru: "Откуда лучше всего видно город?", uz: "Shahar eng yaxshi qayerdan ko‘rinadi?" } },
          { who: "Guide", voice: "m", text: "Climb the Islam Khoja minaret, or walk on the walls at sunset, when the clay turns golden.", tr: { ru: "Поднимитесь на минарет Ислам-Ходжа или пройдитесь по стенам на закате, когда глина становится золотой.", uz: "Islomxo‘ja minorasiga chiqing yoki quyosh botayotganda, loy oltinrang tusga kirganda devorlar ustida sayr qiling." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a short place profile (at least 120 words) for a travel website about a place you know: a city, a village, a park or a mountain area. Follow the plan: a hook, location, a little history or background, two or three highlights, and practical tips (when to go, how to get there). Use at least three relative clauses.",
          ru: "Напишите короткий профиль места (не меньше 120 слов) для туристического сайта о месте, которое вы знаете: город, село, парк или горы. Следуйте плану: крючок, расположение, немного истории, две-три достопримечательности и практические советы (когда ехать, как добраться). Используйте не меньше трёх относительных придаточных.",
          uz: "Sayohat sayti uchun o‘zingiz biladigan joy — shahar, qishloq, bog‘ yoki tog‘li hudud haqida qisqa matn yozing (kamida 120 so‘z). Rejaga amal qiling: ilmoq, joylashuv, biroz tarix, ikki-uchta eng qiziq joy va amaliy maslahatlar (qachon borish, qanday yetib borish). Kamida uchta nisbiy ergash gap ishlating.",
        },
        tips: [
          { en: "Start with a hook: Imagine… / Have you ever…?", ru: "Начните с крючка: Imagine… / Have you ever…?", uz: "Ilmoq bilan boshlang: Imagine… / Have you ever…?" },
          { en: "Use relative clauses to add details: a lake where…, the peak, which is…", ru: "Добавляйте детали с помощью придаточных: a lake where…, the peak, which is…", uz: "Tafsilotlarni ergash gaplar bilan qo‘shing: a lake where…, the peak, which is…" },
          { en: "Finish with practical tips: The best time to visit is… · You can get there by…", ru: "Закончите практическими советами: The best time to visit is… · You can get there by…", uz: "Amaliy maslahatlar bilan yakunlang: The best time to visit is… · You can get there by…" },
        ],
        model: "Imagine breathing fresh mountain air only two hours from a busy capital city. That is Chimgan, a mountain area about eighty kilometres north-east of Tashkent.\n\nChimgan has been a popular place for holidays for many years. In winter it is full of skiers, and in summer families come to walk, ride horses and have picnics.\n\nThe highest peak, Big Chimgan, which is over three thousand metres high, is a serious climb for experienced walkers. If you prefer something easier, there are short paths where you can see beautiful flowers in spring. Not far away is the Charvak reservoir, whose blue water is perfect for swimming on hot days.\n\nThe best time to visit is late spring or early autumn, when it is warm but not too hot. You can get there by taxi or by car. Take warm clothes, because evenings in the mountains can be cold!",
        modelTr: {
          ru: "Представьте, что дышите свежим горным воздухом всего в двух часах от шумной столицы. Это Чимган — горный район примерно в восьмидесяти километрах к северо-востоку от Ташкента.\n\nЧимган уже много лет популярное место отдыха. Зимой здесь полно лыжников, а летом приезжают семьи, чтобы гулять, кататься на лошадях и устраивать пикники.\n\nСамая высокая вершина — Большой Чимган высотой более трёх тысяч метров — серьёзное восхождение для опытных туристов. Если вы предпочитаете что-то полегче, есть короткие тропы, где весной можно увидеть красивые цветы. Неподалёку — Чарвакское водохранилище, чья голубая вода идеально подходит для купания в жаркие дни.\n\nЛучшее время для поездки — конец весны или начало осени, когда тепло, но не слишком жарко. Добраться можно на такси или на машине. Возьмите тёплую одежду, потому что вечера в горах бывают холодными!",
          uz: "Gavjum poytaxtdan atigi ikki soatlik masofada toza tog‘ havosidan nafas olayotganingizni tasavvur qiling. Bu — Toshkentdan taxminan sakson kilometr shimoli-sharqda joylashgan tog‘li hudud Chimyon.\n\nChimyon ko‘p yillardan beri mashhur dam olish maskani. Qishda bu yer chang‘ichilarga to‘la bo‘ladi, yozda esa oilalar sayr qilish, ot minish va piknik qilish uchun kelishadi.\n\nBalandligi uch ming metrdan oshadigan eng baland cho‘qqi — Katta Chimyon tajribali sayyohlar uchun jiddiy yuksaklik. Agar osonrog‘ini afzal ko‘rsangiz, bahorda chiroyli gullarni ko‘rish mumkin bo‘lgan qisqa so‘qmoqlar bor. Yaqin atrofda moviy suvi issiq kunlarda cho‘milish uchun ayni muddao bo‘lgan Chorvoq suv ombori joylashgan.\n\nBorish uchun eng yaxshi vaqt — bahor oxiri yoki kuz boshi, havo iliq, lekin juda issiq bo‘lmagan payt. U yerga taksi yoki mashinada borish mumkin. Issiq kiyim oling, chunki tog‘da kechqurunlari sovuq bo‘lishi mumkin!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-describe-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "Why is spring or autumn the best time to visit Khiva?",
        options: ["Because summers are extremely hot", "Because the walls are closed in summer", "Because there are no trains in summer"], answer: 0,
        hint: { en: "Last paragraph.", ru: "Последний абзац.", uz: "Oxirgi xatboshi." },
        why: { en: "The best time to visit is spring or autumn, because summers here are extremely hot.", ru: "The best time to visit is spring or autumn, because summers here are extremely hot.", uz: "The best time to visit is spring or autumn, because summers here are extremely hot." },
      },
      {
        id: "b1-describe-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "\"…the Islam Khoja minaret, which is the tallest in Khiva…\" What does which refer to?",
        options: ["the Islam Khoja minaret", "the city", "the best view"], answer: 0,
        hint: { en: "The noun just before the comma.", ru: "Существительное прямо перед запятой.", uz: "Verguldan oldingi ot." },
        why: { en: "which gives extra information about the Islam Khoja minaret: it is the tallest.", ru: "which даёт доп. информацию о минарете Ислам-Ходжа: он самый высокий.", uz: "which Islomxo‘ja minorasi haqida qo‘shimcha ma’lumot beradi: u eng baland." },
      },
      {
        id: "b1-describe-read-q3", kind: "fill",
        instr: { en: "Complete with a word from the text.", ru: "Дополните словом из текста.", uz: "Matndagi so‘z bilan to‘ldiring." },
        prompt: "Children play in the ___ streets of the old town.",
        answer: ["narrow"],
        tr: { ru: "Дети играют на узких улочках старого города.", uz: "Bolalar eski shaharning tor ko‘chalarida o‘ynashadi." },
        hint: { en: "The opposite of wide.", ru: "Противоположность wide.", uz: "wide ning teskarisi." },
        why: { en: "narrow = not wide. The text says children play in the narrow streets.", ru: "narrow = узкий. В тексте: children play in the narrow streets.", uz: "narrow = tor. Matnda: children play in the narrow streets." },
      },
      {
        id: "b1-describe-read-q4", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which of these can you find inside the walls of Itchan Kala, according to the text?",
        options: ["mosques and madrasas", "houses where families live", "a big airport", "Kalta Minor"], answer: [0, 1, 3],
        hint: { en: "The airport is in another city.", ru: "Аэропорт — в другом городе.", uz: "Aeroport boshqa shaharda." },
        why: { en: "Mosques, madrasas, houses and Kalta Minor are inside the walls. You fly to Urgench, not to Itchan Kala.", ru: "Мечети, медресе, жилые дома и Кальта-Минор — внутри стен. Прилетают в Ургенч, а не в Ичан-Калу.", uz: "Masjid, madrasa, uylar va Kalta Minor devorlar ichida. Samolyotda Urganchga uchiladi, Ichan qal’aga emas." },
      },
      {
        id: "b1-describe-read-q5", kind: "fix", instr: FIX,
        sentence: "Khiva is a very interesting city, that I'd love to visit again.", at: 6, answer: ["which"],
        hint: { en: "A place + comma.", ru: "Место + запятая.", uz: "Joy + vergul." },
        why: { en: "Never that after a comma: …, which I'd love to visit again.", ru: "После запятой никогда that: …, which I'd love to visit again.", uz: "Verguldan keyin hech qachon that emas: …, which I'd love to visit again." },
      },
    ],
  },
];
