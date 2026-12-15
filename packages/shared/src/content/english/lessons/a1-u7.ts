/* English Academy · unit a1-u7 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-town", level: "a1", unit: "a1-u7", title: "Places in town",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name 13 places in town, say what people do there, and say where they are with There's a … near / next to / opposite …",
      ru: "Вы сможете назвать 13 мест в городе, сказать, что там делают, и объяснить, где они находятся, с помощью There's a … near / next to / opposite …",
      uz: "Siz shahardagi 13 ta joyni nomlay olasiz, u yerda nima qilinishini va ular qayerda joylashganini There's a … near / next to / opposite … yordamida ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Places in town and what we do there", ru: "Места в городе и что мы там делаем", uz: "Shahardagi joylar va u yerda nima qilamiz" },
        body: {
          en: "Learn each place together with what you do there: it is easier to remember. A place is a noun, so it needs a or the: a bank, the station. Use a when you talk about one place for the first time, and the when we both know which place: There's a bank in our street. The bank opens at nine.",
          ru: "Учите каждое место вместе с тем, что там делают, — так легче запомнить. Место — это существительное, поэтому перед ним нужен артикль a или the: a bank, the station. A — когда говорим о месте впервые, the — когда оба знаем, о каком месте речь: There's a bank in our street (на нашей улице есть банк). The bank opens at nine (этот банк открывается в девять).",
          uz: "Har bir joyni u yerda nima qilinishi bilan birga o‘rganing — shunda oson eslab qolasiz. Joy nomi — bu ot, shuning uchun undan oldin a yoki the artikli kerak: a bank, the station. Joy haqida birinchi marta gapirganda a, qaysi joy ekanini ikkalamiz ham bilganda the ishlatiladi: There's a bank in our street (ko‘chamizda bank bor). The bank opens at nine (o‘sha bank soat to‘qqizda ochiladi).",
        },
        rules: [
          { en: "bank — money · post office — letters and parcels · pharmacy — medicine · hospital — doctors and sick people", ru: "bank — деньги · post office — письма и посылки · pharmacy — лекарства · hospital — врачи и больные", uz: "bank — pul · post office — xat va posilkalar · pharmacy — dori · hospital — shifokorlar va bemorlar" },
          { en: "library — books · museum — old and famous things · cinema — films · mosque — people pray · park — trees and walks", ru: "library — книги · museum — старинные и известные вещи · cinema — фильмы · mosque — молятся · park — деревья и прогулки", uz: "library — kitoblar · museum — qadimiy va mashhur narsalar · cinema — filmlar · mosque — namoz o‘qiladi · park — daraxtlar va sayr" },
          { en: "station — trains · bus stop — you wait for a bus · square — a big open place in the centre · shopping centre — a big building with many shops", ru: "station — поезда · bus stop — здесь ждут автобус · square — большая открытая площадь в центре · shopping centre — большое здание со множеством магазинов", uz: "station — poyezdlar · bus stop — avtobus kutiladigan joy · square — markazdagi katta ochiq maydon · shopping centre — ko‘p do‘konli katta bino" },
          { en: "Two-word places keep both words: post office, bus stop, shopping centre.", ru: "Названия из двух слов не сокращаются: post office, bus stop, shopping centre.", uz: "Ikki so‘zli joy nomlari qisqartirilmaydi: post office, bus stop, shopping centre." },
        ],
      },
      {
        t: "explain",
        head: { en: "There's a … near my house", ru: "There's a … near my house", uz: "There's a … near my house" },
        body: {
          en: "To say what is in a place, use there is (there's) for one thing and there are for two or more. To say where it is, use near (not far), next to (right beside), opposite (on the other side of the street) and in + street name. To ask, put is before there: Is there a pharmacy near here? Short answers: Yes, there is. / No, there isn't. Do NOT use there's with the: we say The bank is next to the park, not There's the bank next to the park.",
          ru: "Чтобы сказать, что где-то есть, используйте there is (there's) для одного предмета и there are — для двух и больше. Чтобы сказать, где это, используйте near (рядом, недалеко), next to (вплотную рядом), opposite (напротив, через улицу) и in + название улицы. В вопросе is ставится перед there: Is there a pharmacy near here? Краткие ответы: Yes, there is. / No, there isn't. НЕ используйте there's с the: говорим The bank is next to the park, а не There's the bank next to the park.",
          uz: "Biror joyda nima borligini aytish uchun bitta narsaga there is (there's), ikki va undan ko‘p narsaga there are ishlatiladi. Qayerdaligini aytish uchun: near (yaqinida), next to (yonida), opposite (ro‘parasida, ko‘chaning narigi tomonida) va in + ko‘cha nomi. So‘roq gapda is there dan oldin keladi: Is there a pharmacy near here? Qisqa javoblar: Yes, there is. / No, there isn't. there's ni the bilan ISHLATMANG: The bank is next to the park deyiladi, There's the bank next to the park emas.",
        },
        rules: [
          { en: "+ There's a cinema near my house. · There are two banks in our street.", ru: "+ There's a cinema near my house. · There are two banks in our street.", uz: "+ There's a cinema near my house. · There are two banks in our street." },
          { en: "? Is there a library near here? — Yes, there is. / No, there isn't.", ru: "? Is there a library near here? — Yes, there is. / No, there isn't.", uz: "? Is there a library near here? — Yes, there is. / No, there isn't." },
          { en: "Where's the station? — It's in Navoi Street, opposite the park.", ru: "Where's the station? — It's in Navoi Street, opposite the park. (Где вокзал? — На улице Навои, напротив парка.)", uz: "Where's the station? — It's in Navoi Street, opposite the park. (Vokzal qayerda? — Navoiy ko‘chasida, park ro‘parasida.)" },
          { en: "Short answer: Yes, there is. (NOT Yes, there's.)", ru: "Краткий ответ: Yes, there is. (НЕ Yes, there's.)", uz: "Qisqa javob: Yes, there is. (Yes, there's — XATO.)" },
        ],
        pattern: "There's a + place + near / next to / opposite + the + place",
      },
      {
        t: "examples",
        items: [
          { en: "There's a bank near my house.", tr: { ru: "Рядом с моим домом есть банк.", uz: "Uyim yaqinida bank bor." }, hl: "There's a bank" },
          { en: "The pharmacy is next to the hospital.", tr: { ru: "Аптека рядом с больницей.", uz: "Dorixona kasalxonaning yonida." }, hl: "next to" },
          {
            en: "The post office is opposite the park.", tr: { ru: "Почта напротив парка.", uz: "Pochta park ro‘parasida." }, hl: "opposite",
            note: { en: "opposite + place, with no to or of.", ru: "opposite + место, без to и of.", uz: "opposite + joy, to yoki of qo‘shilmaydi." },
          },
          { en: "Is there a library near here? — Yes, there is.", tr: { ru: "Здесь поблизости есть библиотека? — Да, есть.", uz: "Bu yerga yaqin kutubxona bormi? — Ha, bor." }, hl: "Is there" },
          { en: "There are two cinemas in the shopping centre.", tr: { ru: "В торговом центре два кинотеатра.", uz: "Savdo markazida ikkita kinoteatr bor." }, hl: "There are" },
          { en: "We wait for the bus at the bus stop.", tr: { ru: "Мы ждём автобус на остановке.", uz: "Biz avtobusni bekatda kutamiz." }, hl: "at the bus stop" },
          {
            en: "My father goes to the mosque on Fridays.", tr: { ru: "Мой папа ходит в мечеть по пятницам.", uz: "Dadam juma kunlari masjidga boradi." }, hl: "to the mosque",
          },
          { en: "The museum is in the main square.", tr: { ru: "Музей находится на главной площади.", uz: "Muzey markaziy maydonda joylashgan." }, hl: "in the main square" },
          {
            en: "I buy medicine at the pharmacy.", tr: { ru: "Я покупаю лекарства в аптеке.", uz: "Men dorini dorixonadan sotib olaman." }, hl: "pharmacy",
            note: { en: "Russian аптека and Uzbek dorixona = pharmacy (British English also says chemist's).", ru: "Аптека = pharmacy (в британском английском ещё chemist's).", uz: "Dorixona = pharmacy (Britaniya inglizchasida chemist's ham deyiladi)." },
          },
          { en: "Where's the station? — It's in Navoi Street.", tr: { ru: "Где вокзал? — На улице Навои.", uz: "Vokzal qayerda? — Navoiy ko‘chasida." }, hl: "Where's the station" },
          {
            en: "There isn't a cinema in my village.", tr: { ru: "В моей деревне нет кинотеатра.", uz: "Qishlog‘imda kinoteatr yo‘q." }, hl: "There isn't",
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "bank", ipa: "/bæŋk/", pos: "noun", def: { en: "a place where people keep or change money", ru: "место, где хранят или меняют деньги", uz: "pul saqlanadigan yoki almashtiriladigan joy" }, tr: { ru: "банк", uz: "bank" }, ex: "The bank opens at nine o'clock.", exTr: { ru: "Банк открывается в девять часов.", uz: "Bank soat to‘qqizda ochiladi." } },
          { w: "post office", ipa: "/ˈpəʊst ˌɒf.ɪs/", pos: "noun", def: { en: "a place where you send letters and parcels", ru: "место, откуда отправляют письма и посылки", uz: "xat va posilkalar jo‘natiladigan joy" }, tr: { ru: "почта", uz: "pochta" }, ex: "I send a parcel at the post office.", exTr: { ru: "Я отправляю посылку на почте.", uz: "Men pochtadan posilka jo‘nataman." } },
          { w: "hospital", ipa: "/ˈhɒs.pɪ.təl/", pos: "noun", def: { en: "a big building where doctors help sick people", ru: "большое здание, где врачи лечат больных", uz: "shifokorlar bemorlarni davolaydigan katta bino" }, tr: { ru: "больница", uz: "kasalxona" }, ex: "My aunt is a nurse at the hospital.", exTr: { ru: "Моя тётя — медсестра в больнице.", uz: "Xolam kasalxonada hamshira bo‘lib ishlaydi." } },
          { w: "library", ipa: "/ˈlaɪ.brər.i/", pos: "noun", def: { en: "a place where you read or borrow books", ru: "место, где читают или берут книги на время", uz: "kitob o‘qiladigan yoki vaqtincha olinadigan joy" }, tr: { ru: "библиотека", uz: "kutubxona" }, ex: "I study at the library after school.", exTr: { ru: "После школы я занимаюсь в библиотеке.", uz: "Maktabdan keyin kutubxonada dars qilaman." } },
          { w: "museum", ipa: "/mjuːˈziː.əm/", pos: "noun", def: { en: "a building with old, famous or interesting things to look at", ru: "здание со старинными, известными или интересными вещами", uz: "qadimiy, mashhur yoki qiziq narsalar ko‘rsatiladigan bino" }, tr: { ru: "музей", uz: "muzey" }, ex: "The history museum is in the centre.", exTr: { ru: "Исторический музей в центре.", uz: "Tarix muzeyi markazda." } },
          { w: "park", ipa: "/pɑːk/", pos: "noun", def: { en: "a big green place with trees where people walk and play", ru: "большое зелёное место с деревьями для прогулок и игр", uz: "odamlar sayr qiladigan va o‘ynaydigan daraxtli yashil joy" }, tr: { ru: "парк", uz: "bog‘, park" }, ex: "Children play football in the park.", exTr: { ru: "Дети играют в футбол в парке.", uz: "Bolalar parkda futbol o‘ynashadi." } },
          { w: "station", ipa: "/ˈsteɪ.ʃən/", pos: "noun", def: { en: "a place where trains or metro trains stop", ru: "место, где останавливаются поезда или метро", uz: "poyezd yoki metro to‘xtaydigan joy" }, tr: { ru: "вокзал, станция", uz: "vokzal, bekat" }, ex: "The station is ten minutes from my house.", exTr: { ru: "Вокзал в десяти минутах от моего дома.", uz: "Vokzal uyimdan o‘n daqiqalik masofada." } },
          { w: "bus stop", ipa: "/ˈbʌs ˌstɒp/", pos: "noun", def: { en: "the place in the street where you wait for a bus", ru: "место на улице, где ждут автобус", uz: "ko‘chada avtobus kutiladigan joy" }, tr: { ru: "автобусная остановка", uz: "avtobus bekati" }, ex: "The bus stop is opposite the bank.", exTr: { ru: "Остановка напротив банка.", uz: "Avtobus bekati bank ro‘parasida." } },
          { w: "square", ipa: "/skweə/", pos: "noun", def: { en: "a big open place in a town, often in the centre", ru: "большое открытое место в городе, часто в центре", uz: "shahardagi katta ochiq joy, ko‘pincha markazda" }, tr: { ru: "площадь", uz: "maydon" }, ex: "There's a big fountain in the square.", exTr: { ru: "На площади большой фонтан.", uz: "Maydonda katta favvora bor." } },
          { w: "mosque", ipa: "/mɒsk/", pos: "noun", def: { en: "a building where Muslims pray", ru: "здание, где молятся мусульмане", uz: "musulmonlar namoz o‘qiydigan bino" }, tr: { ru: "мечеть", uz: "masjid" }, ex: "The old mosque is next to the market.", exTr: { ru: "Старая мечеть рядом с рынком.", uz: "Eski masjid bozor yonida." } },
          { w: "cinema", ipa: "/ˈsɪn.ə.mə/", pos: "noun", def: { en: "a place where you watch films on a big screen", ru: "место, где смотрят фильмы на большом экране", uz: "katta ekranda film ko‘riladigan joy" }, tr: { ru: "кинотеатр", uz: "kinoteatr" }, ex: "Let's go to the cinema on Saturday.", exTr: { ru: "Пойдём в кино в субботу.", uz: "Shanba kuni kinoga boraylik." } },
          { w: "pharmacy", ipa: "/ˈfɑː.mə.si/", pos: "noun", def: { en: "a shop where you buy medicine", ru: "магазин, где покупают лекарства", uz: "dori sotiladigan do‘kon" }, tr: { ru: "аптека", uz: "dorixona" }, ex: "Is there a pharmacy near here?", exTr: { ru: "Здесь поблизости есть аптека?", uz: "Bu yerga yaqin dorixona bormi?" } },
          { w: "shopping centre", ipa: "/ˈʃɒp.ɪŋ ˌsen.tə/", pos: "noun", def: { en: "a big building with many shops, cafés and often a cinema", ru: "большое здание со множеством магазинов, кафе и часто кинотеатром", uz: "ko‘p do‘kon, kafe va ko‘pincha kinoteatri bor katta bino" }, tr: { ru: "торговый центр", uz: "savdo markazi" }, ex: "We buy clothes at the shopping centre.", exTr: { ru: "Мы покупаем одежду в торговом центре.", uz: "Biz kiyimni savdo markazidan olamiz." } },
        ],
      },
      {
        t: "reading",
        title: "My part of town",
        text: "Hi, I'm Madina. I live in Chilanzar, a big part of Tashkent. My street is quiet, but there are a lot of places near my flat. There's a small pharmacy on the corner, and next to it there's a bank. Opposite my building there's a park with old trees. In the evening, people walk there and children play football. The bus stop is near the park, and the metro station is five minutes on foot. My favourite place is the library. It's next to the post office, and it's open every day, but not on Monday. On Fridays my father goes to the mosque in our square. At the weekend we sometimes go to the cinema in the new shopping centre. I really like my part of town!",
        tr: {
          ru: "Привет, я Мадина. Я живу в Чиланзаре — большом районе Ташкента. Моя улица тихая, но рядом с моей квартирой много мест. На углу есть маленькая аптека, а рядом с ней — банк. Напротив моего дома есть парк со старыми деревьями. Вечером там гуляют люди и дети играют в футбол. Автобусная остановка рядом с парком, а до станции метро пять минут пешком. Моё любимое место — библиотека. Она рядом с почтой и открыта каждый день, кроме понедельника. По пятницам мой папа ходит в мечеть на нашей площади. В выходные мы иногда ходим в кино в новом торговом центре. Мне очень нравится мой район!",
          uz: "Salom, men Madinaman. Men Toshkentning katta tumanlaridan biri — Chilonzorda yashayman. Ko‘cham tinch, lekin xonadonim yaqinida juda ko‘p joylar bor. Burchakda kichkina dorixona, uning yonida esa bank bor. Binomiz ro‘parasida keksa daraxtli park bor. Kechqurun u yerda odamlar sayr qilishadi, bolalar futbol o‘ynashadi. Avtobus bekati park yaqinida, metro bekatigacha esa piyoda besh daqiqa. Eng sevimli joyim — kutubxona. U pochta yonida va har kuni ochiq, faqat dushanba kuni emas. Juma kunlari dadam maydonimizdagi masjidga boradi. Dam olish kunlari ba’zan yangi savdo markazidagi kinoteatrga boramiz. Men tumanimni juda yaxshi ko‘raman!",
        },
        note: {
          en: "Look at the little words that show WHERE: on the corner, next to it, opposite my building, near the park.",
          ru: "Обратите внимание на маленькие слова, которые показывают, ГДЕ: on the corner (на углу), next to it (рядом с ним), opposite my building (напротив моего дома), near the park (возле парка).",
          uz: "QAYERDA ekanini ko‘rsatadigan kichik so‘zlarga e’tibor bering: on the corner (burchakda), next to it (uning yonida), opposite my building (binomiz ro‘parasida), near the park (park yaqinida).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I buy bread in the magazine.", right: "I buy bread in the shop.",
            why: { en: "False friend! English magazine = a journal you read (журнал). A place where you buy things is a shop.", ru: "Ложный друг переводчика! Magazine по-английски — это журнал. Магазин — shop.", uz: "Aldamchi so‘z! Inglizcha magazine — jurnal. Do‘kon (magazin) — shop." },
          },
          {
            wrong: "There is bank near my house.", right: "There's a bank near my house.",
            why: { en: "A place is a countable noun, so it needs a: a bank, a park. Russian and Uzbek have no articles, so this is easy to forget.", ru: "Место — исчисляемое существительное, ему нужен артикль a: a bank, a park. В русском артиклей нет, поэтому его легко забыть.", uz: "Joy nomi — sanaladigan ot, unga a artikli kerak: a bank, a park. O‘zbek tilida artikl yo‘q, shuning uchun uni unutish oson." },
          },
          {
            wrong: "Is there a pharmacy near here? — Yes, there's.", right: "Is there a pharmacy near here? — Yes, there is.",
            why: { en: "Never end a short answer with a short form. Say Yes, there is.", ru: "Краткий ответ не заканчивается сокращённой формой. Говорите Yes, there is.", uz: "Qisqa javob qisqartirilgan shakl bilan tugamaydi. Yes, there is deng." },
          },
          {
            wrong: "The library is next of the post office.", right: "The library is next to the post office.",
            why: { en: "The phrase is next to. Russian «рядом с» and Uzbek “yonida” don't help here — learn next to as one block.", ru: "Правильно next to. Русское «рядом с» здесь не помогает — запомните next to целиком.", uz: "To‘g‘ri shakli — next to. O‘zbekcha “yonida” bu yerda yordam bermaydi — next to ni bir butun ibora sifatida yodlang." },
          },
          {
            wrong: "The museum is opposite of the park.", right: "The museum is opposite the park.",
            why: { en: "opposite needs no of or to after it: opposite the park.", ru: "После opposite не нужно ни of, ни to: opposite the park.", uz: "opposite dan keyin of ham, to ham kerak emas: opposite the park." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-town-e1", kind: "mc", instr: CHOOSE,
          prompt: "You have a headache. Where can you buy medicine?",
          options: ["at the library", "at the pharmacy", "at the post office"], answer: 1,
          wrong: {
            0: { en: "A library has books, not medicine.", ru: "В библиотеке книги, а не лекарства.", uz: "Kutubxonada dori emas, kitoblar bor." },
            2: { en: "At the post office you send letters and parcels.", ru: "На почте отправляют письма и посылки.", uz: "Pochtada xat va posilka jo‘natiladi." },
          },
          hint: { en: "Russian аптека, Uzbek dorixona.", ru: "Русское «аптека».", uz: "O‘zbekcha “dorixona”." },
          why: { en: "You buy medicine at the pharmacy.", ru: "Лекарства покупают в аптеке — pharmacy.", uz: "Dori dorixonada — pharmacy da sotib olinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e2", kind: "match",
          instr: { en: "Match each place with what people do there.", ru: "Соедините место с тем, что там делают.", uz: "Har bir joyni u yerda nima qilinishi bilan moslang." },
          pairs: [
            { en: "bank", m: { en: "keep or change money", ru: "хранят или меняют деньги", uz: "pul saqlanadi yoki almashtiriladi" } },
            { en: "library", m: { en: "borrow books", ru: "берут книги", uz: "kitob olinadi" } },
            { en: "cinema", m: { en: "watch films", ru: "смотрят фильмы", uz: "film ko‘riladi" } },
            { en: "hospital", m: { en: "doctors help sick people", ru: "врачи лечат больных", uz: "shifokorlar bemorlarni davolaydi" } },
            { en: "mosque", m: { en: "people pray", ru: "молятся", uz: "namoz o‘qiladi" } },
            { en: "station", m: { en: "catch a train", ru: "садятся на поезд", uz: "poyezdga chiqiladi" } },
          ],
          hint: { en: "Think of one thing you do in each place.", ru: "Вспомните одно действие для каждого места.", uz: "Har bir joyda qilinadigan bitta ishni eslang." },
          why: { en: "bank — money · library — books · cinema — films · hospital — doctors · mosque — prayer · station — trains.", ru: "bank — деньги · library — книги · cinema — фильмы · hospital — врачи · mosque — молитва · station — поезда.", uz: "bank — pul · library — kitoblar · cinema — filmlar · hospital — shifokorlar · mosque — namoz · station — poyezdlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e3", kind: "mc", instr: CHOOSE,
          prompt: "I want to send a parcel to my sister in Moscow. I go to the ___.",
          options: ["post office", "museum", "square"], answer: 0,
          hint: { en: "Letters and parcels.", ru: "Письма и посылки.", uz: "Xatlar va posilkalar." },
          why: { en: "You send letters and parcels at the post office.", ru: "Письма и посылки отправляют на почте — post office.", uz: "Xat va posilkalar pochtadan — post office dan jo‘natiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e4", kind: "fill",
          instr: { en: "Write the place (two words).", ru: "Напишите название места (два слова).", uz: "Joy nomini yozing (ikki so‘z)." },
          prompt: "Every morning I wait for the number 5 bus at the ___.",
          answer: ["bus stop", "bus station"],
          tr: { ru: "Каждое утро я жду автобус номер 5 на остановке.", uz: "Har kuni ertalab 5-avtobusni bekatda kutaman." },
          hint: { en: "bus + a word that means the place where it stops.", ru: "bus + слово, которое значит «место, где он останавливается».", uz: "bus + u to‘xtaydigan joyni bildiruvchi so‘z." },
          why: { en: "You wait for a bus at the bus stop.", ru: "Автобус ждут на остановке — bus stop.", uz: "Avtobus bekatda — bus stop da kutiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e5", kind: "fill",
          instr: { en: "Complete the short answer with one word.", ru: "Дополните краткий ответ одним словом.", uz: "Qisqa javobni bitta so‘z bilan to‘ldiring." },
          prompt: "Is there a bank near here? — Yes, there ___. It's next to the cinema.",
          answer: ["is"],
          tr: { ru: "Здесь поблизости есть банк? — Да, есть. Он рядом с кинотеатром.", uz: "Bu yerga yaqin bank bormi? — Ha, bor. U kinoteatr yonida." },
          hint: { en: "The question starts with Is there…", ru: "Вопрос начинается с Is there…", uz: "Savol Is there… bilan boshlanadi." },
          why: { en: "Short answer: Yes, there is. We don't use the short form there's at the end.", ru: "Краткий ответ: Yes, there is. Сокращение there's в конце не используется.", uz: "Qisqa javob: Yes, there is. Oxirida there's qisqartmasi ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e6", kind: "fix", instr: FIX,
          sentence: "I buy bread at the magazine next to my house.", at: 5, answer: ["shop", "supermarket"],
          hint: { en: "One word is a false friend.", ru: "Одно слово — ложный друг переводчика.", uz: "Bitta so‘z — aldamchi so‘z." },
          why: { en: "magazine = журнал / jurnal. A place where you buy bread is a shop.", ru: "magazine = журнал. Место, где покупают хлеб, — shop (магазин).", uz: "magazine = jurnal. Non sotib olinadigan joy — shop (do‘kon)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e7", kind: "order", instr: ORDER_Q,
          words: ["Where's", "the", "nearest", "pharmacy"], extra: ["it"],
          tr: { ru: "Где ближайшая аптека?", uz: "Eng yaqin dorixona qayerda?" },
          hint: { en: "Start with the question word. One word is extra.", ru: "Начните с вопросительного слова. Одно слово лишнее.", uz: "So‘roq so‘zidan boshlang. Bitta so‘z ortiqcha." },
          why: { en: "Where's (= Where is) + the nearest + place: Where's the nearest pharmacy?", ru: "Where's (= Where is) + the nearest + место: Where's the nearest pharmacy? (Где ближайшая аптека?)", uz: "Where's (= Where is) + the nearest + joy: Where's the nearest pharmacy? (Eng yaqin dorixona qayerda?)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["There's a bank near my house.", "There is bank near my house.", "There are two parks in our town.", "There's two cinema in the centre."], answer: [0, 2],
          hint: { en: "One place → There's a … · two or more → There are …s", ru: "Одно место → There's a … · два и больше → There are …s", uz: "Bitta joy → There's a … · ikki va undan ko‘p → There are …s" },
          why: {
            en: "There's a bank — one place needs a. There are two parks — plural needs are and -s. “There is bank” has no a; “There's two cinema” needs are and cinemas.",
            ru: "There's a bank — с одним местом нужен a. There are two parks — множественное число: are и -s. В «There is bank» нет a; в «There's two cinema» нужно are и cinemas.",
            uz: "There's a bank — bitta joy bilan a kerak. There are two parks — ko‘plik: are va -s. “There is bank” da a yo‘q; “There's two cinema” da are va cinemas kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e9", kind: "listen", instr: LISTEN,
          say: "My flat is opposite the library, and there's a bus stop next to it.",
          prompt: "What is opposite the flat?",
          options: ["the library", "the bus stop", "the bank"], answer: 0,
          wrong: { 1: { en: "The bus stop is next to the library, not opposite the flat.", ru: "Остановка рядом с библиотекой, а не напротив квартиры.", uz: "Bekat kutubxona yonida, xonadon ro‘parasida emas." } },
          hint: { en: "Listen for the word opposite.", ru: "Слушайте слово opposite.", uz: "opposite so‘ziga quloq soling." },
          why: { en: "“My flat is opposite the library” — the library is on the other side of the street.", ru: "«My flat is opposite the library» — библиотека через улицу, напротив.", uz: "“My flat is opposite the library” — kutubxona ko‘chaning narigi tomonida, ro‘parada." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e10", kind: "mc", instr: CHOOSE,
          prompt: "You feel very ill and you need a doctor. Where do you go?",
          options: ["to the museum", "to the hospital", "to the square"], answer: 1,
          hint: { en: "Doctors work there.", ru: "Там работают врачи.", uz: "U yerda shifokorlar ishlaydi." },
          why: { en: "Doctors help sick people at the hospital.", ru: "Врачи помогают больным в больнице — hospital.", uz: "Shifokorlar bemorlarga kasalxonada — hospital da yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e11", kind: "fill",
          instr: { en: "Write the missing place.", ru: "Впишите пропущенное место.", uz: "Tushirib qoldirilgan joy nomini yozing." },
          prompt: "I love old things and history, so I often go to the ___.",
          answer: ["museum", "history museum"],
          tr: { ru: "Я люблю старинные вещи и историю, поэтому часто хожу в музей.", uz: "Men qadimiy narsalar va tarixni yaxshi ko‘raman, shuning uchun muzeyga tez-tez boraman." },
          hint: { en: "A building with old and famous things.", ru: "Здание со старинными и известными вещами.", uz: "Qadimiy va mashhur narsalar bor bino." },
          why: { en: "Old and interesting things are in a museum.", ru: "Старинные и интересные вещи — в музее, museum.", uz: "Qadimiy va qiziq narsalar muzeyda — museum da bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e12", kind: "mc",
          instr: { en: "Read the text “My part of town” again and answer.", ru: "Перечитайте текст «My part of town» и ответьте.", uz: "“My part of town” matnini qayta o‘qing va javob bering." },
          prompt: "What is opposite Madina's building?",
          options: ["a park", "a bank", "a pharmacy"], answer: 0,
          wrong: { 1: { en: "The bank is next to the pharmacy, on the corner.", ru: "Банк рядом с аптекой, на углу.", uz: "Bank burchakdagi dorixona yonida." } },
          hint: { en: "Find the word opposite in the text.", ru: "Найдите в тексте слово opposite.", uz: "Matndan opposite so‘zini toping." },
          why: { en: "“Opposite my building there's a park with old trees.”", ru: "«Opposite my building there's a park with old trees» — напротив дома парк.", uz: "“Opposite my building there's a park with old trees” — bino ro‘parasida park bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e13", kind: "mc",
          instr: { en: "Read the text “My part of town” again and answer.", ru: "Перечитайте текст «My part of town» и ответьте.", uz: "“My part of town” matnini qayta o‘qing va javob bering." },
          prompt: "When is the library closed?",
          options: ["on Friday", "on Monday", "at the weekend"], answer: 1,
          hint: { en: "It's open every day, but not on one day.", ru: "Она открыта каждый день, кроме одного.", uz: "U har kuni ochiq, faqat bitta kundan tashqari." },
          why: { en: "“It's open every day, but not on Monday.” So it is closed on Monday.", ru: "«It's open every day, but not on Monday» — значит, в понедельник закрыта.", uz: "“It's open every day, but not on Monday” — demak, dushanba kuni yopiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e14", kind: "fix", instr: FIX,
          sentence: "The cinema is next of the shopping centre.", at: 4, answer: ["to"],
          hint: { en: "next + ?", ru: "next + ?", uz: "next + ?" },
          why: { en: "The phrase is next to: The cinema is next to the shopping centre.", ru: "Правильное сочетание — next to: The cinema is next to the shopping centre.", uz: "To‘g‘ri birikma — next to: The cinema is next to the shopping centre." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e15", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "library", "open"], extra: ["do"],
          tr: { ru: "Во сколько открывается библиотека?", uz: "Kutubxona soat nechada ochiladi?" },
          hint: { en: "What time + does + the library + verb? One word is extra.", ru: "What time + does + the library + глагол? Одно слово лишнее.", uz: "What time + does + the library + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "the library = it, so we use does, not do: What time does the library open?", ru: "the library = it, поэтому нужно does, а не do: What time does the library open?", uz: "the library = it, shuning uchun do emas, does ishlatiladi: What time does the library open?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e16", kind: "listen", instr: LISTEN,
          say: "Excuse me, is there a pharmacy near here? — Yes, there's one in Navoi Street, next to the bank.",
          prompt: "Where is the pharmacy?",
          options: ["in Navoi Street, next to the bank", "in Navoi Street, opposite the bank", "next to the post office"], answer: 0,
          wrong: { 1: { en: "Listen again: the man says next to, not opposite.", ru: "Послушайте ещё раз: он говорит next to, а не opposite.", uz: "Yana tinglang: u opposite emas, next to deydi." } },
          hint: { en: "Two pieces of information: the street and the place next to it.", ru: "Две детали: улица и то, что рядом.", uz: "Ikki ma’lumot: ko‘cha va yonidagi joy." },
          why: { en: "“There's one in Navoi Street, next to the bank.”", ru: "«There's one in Navoi Street, next to the bank» — на улице Навои, рядом с банком.", uz: "“There's one in Navoi Street, next to the bank” — Navoiy ko‘chasida, bank yonida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-e17", kind: "dict", instr: DICT,
          say: "There's a big park in the centre of our town.",
          answer: ["There's a big park in the centre of our town.", "There is a big park in the centre of our town.", "There's a big park in the center of our town.", "There is a big park in the center of our town."],
          hint: { en: "Start with There's a… Ten words.", ru: "Начните с There's a… Десять слов.", uz: "There's a… bilan boshlang. O‘nta so‘z." },
          why: { en: "There's a big park in the centre of our town. — There's a + place + where.", ru: "There's a big park in the centre of our town. — There's a + место + где.", uz: "There's a big park in the centre of our town. — There's a + joy + qayerda." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say two true sentences about places near your home.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите два правдивых предложения о местах рядом с вашим домом.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin uyingiz yaqinidagi joylar haqida ikkita rost gap ayting.",
        },
        lines: [
          { voice: "f", text: "There's a pharmacy near my house.", tr: { ru: "Рядом с моим домом есть аптека.", uz: "Uyim yaqinida dorixona bor." } },
          { voice: "m", text: "The bank is next to the post office.", tr: { ru: "Банк рядом с почтой.", uz: "Bank pochta yonida." } },
          { voice: "f2", text: "The bus stop is opposite the park.", tr: { ru: "Остановка напротив парка.", uz: "Avtobus bekati park ro‘parasida." } },
          { voice: "m2", text: "Is there a library near here? — Yes, there is.", tr: { ru: "Здесь поблизости есть библиотека? — Да, есть.", uz: "Bu yerga yaqin kutubxona bormi? — Ha, bor." } },
          { voice: "f", text: "There are two cinemas in the shopping centre.", tr: { ru: "В торговом центре два кинотеатра.", uz: "Savdo markazida ikkita kinoteatr bor." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your part of town. Name at least five places and say where they are. Use there's a / there are, near, next to and opposite.",
          ru: "Напишите о своём районе. Назовите не меньше пяти мест и скажите, где они находятся. Используйте there's a / there are, near, next to и opposite.",
          uz: "O‘z mahallangiz yoki tumaningiz haqida yozing. Kamida beshta joyni nomlang va qayerdaligini ayting. there's a / there are, near, next to va opposite dan foydalaning.",
        },
        tips: [
          { en: "One place: There's a … · two or more: There are …", ru: "Одно место: There's a … · два и больше: There are …", uz: "Bitta joy: There's a … · ikki va undan ko‘p: There are …" },
          { en: "next to and opposite: no of after them.", ru: "next to и opposite: после них не нужно of.", uz: "next to va opposite: ulardan keyin of kerak emas." },
          { en: "Finish with your favourite place and why you like it.", ru: "Закончите своим любимым местом и тем, почему оно вам нравится.", uz: "Oxirida sevimli joyingiz va nega uni yoqtirishingizni yozing." },
        ],
        model: "I live in Yunusabad in Tashkent. There's a big park near my house. Opposite the park there's a mosque. There are two banks in my street, and there's a pharmacy next to the bus stop. The metro station is ten minutes on foot. My favourite place is the library because it's quiet.",
        modelTr: {
          ru: "Я живу в Юнусабаде в Ташкенте. Рядом с моим домом есть большой парк. Напротив парка есть мечеть. На моей улице два банка, а рядом с остановкой — аптека. До станции метро десять минут пешком. Моё любимое место — библиотека, потому что там тихо.",
          uz: "Men Toshkentning Yunusobod tumanida yashayman. Uyim yaqinida katta park bor. Park ro‘parasida masjid bor. Ko‘chamda ikkita bank, avtobus bekati yonida esa dorixona bor. Metro bekatigacha piyoda o‘n daqiqa. Eng sevimli joyim — kutubxona, chunki u yer tinch.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-town-q1", kind: "mc", instr: CHOOSE,
        prompt: "Where can you borrow books?",
        options: ["at the bank", "at the library", "at the cinema"], answer: 1,
        hint: { en: "Russian библиотека, Uzbek kutubxona.", ru: "Русское «библиотека».", uz: "O‘zbekcha “kutubxona”." },
        why: { en: "You borrow books at the library.", ru: "Книги берут в библиотеке — library.", uz: "Kitob kutubxonadan — library dan olinadi." },
      },
      {
        id: "a1-town-q2", kind: "fill",
        instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are ni yozing." },
        prompt: "There ___ two banks and a post office in our street.",
        answer: ["are"],
        tr: { ru: "На нашей улице два банка и почта.", uz: "Ko‘chamizda ikkita bank va pochta bor." },
        hint: { en: "Look at the first noun after the gap: two banks.", ru: "Посмотрите на первое существительное после пропуска: two banks.", uz: "Bo‘sh joydan keyingi birinchi otga qarang: two banks." },
        why: { en: "two banks is plural, so: There are two banks…", ru: "two banks — множественное число, поэтому There are two banks…", uz: "two banks — ko‘plik, shuning uchun There are two banks…" },
      },
      {
        id: "a1-town-q3", kind: "fix", instr: FIX,
        sentence: "I borrow books from the museum.", at: 5, answer: ["library"],
        hint: { en: "Where do books live?", ru: "Где «живут» книги?", uz: "Kitoblar qayerda “yashaydi”?" },
        why: { en: "You borrow books from the library. A museum has old things to look at.", ru: "Книги берут в библиотеке — library. В музее старинные вещи только смотрят.", uz: "Kitob kutubxonadan — library dan olinadi. Muzeyda qadimiy narsalarni faqat tomosha qilishadi." },
      },
      {
        id: "a1-town-q4", kind: "mc", instr: CHOOSE,
        prompt: "The post office is ___ the park.",
        options: ["opposite of", "opposite", "next"], answer: 1,
        wrong: {
          0: { en: "No of after opposite.", ru: "После opposite не нужно of.", uz: "opposite dan keyin of kerak emas." },
          2: { en: "next needs to: next to.", ru: "next требует to: next to.", uz: "next dan keyin to kerak: next to." },
        },
        hint: { en: "One word, nothing after it.", ru: "Одно слово, после него ничего.", uz: "Bitta so‘z, undan keyin hech narsa yo‘q." },
        why: { en: "opposite + place: The post office is opposite the park.", ru: "opposite + место: The post office is opposite the park.", uz: "opposite + joy: The post office is opposite the park." },
      },
      {
        id: "a1-town-q5", kind: "listen", instr: LISTEN,
        say: "The cinema is in the new shopping centre, next to a big café.",
        prompt: "Where is the cinema?",
        options: ["in the new shopping centre", "in the main square", "next to the station"], answer: 0,
        hint: { en: "Listen for the word in.", ru: "Слушайте слово in.", uz: "in so‘ziga quloq soling." },
        why: { en: "“The cinema is in the new shopping centre.”", ru: "«The cinema is in the new shopping centre» — в новом торговом центре.", uz: "“The cinema is in the new shopping centre” — yangi savdo markazida." },
      },
    ],
  },
  {
    id: "a1-directions", level: "a1", unit: "a1-u7", title: "Asking for and giving directions",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to stop someone politely, ask the way to a place, understand simple directions and give directions yourself.",
      ru: "Вы сможете вежливо обратиться к прохожему, спросить дорогу, понять простые указания и сами объяснить, как пройти.",
      uz: "Siz o‘tkinchiga xushmuomalalik bilan murojaat qila olasiz, biror joyga yo‘lni so‘ray olasiz, oddiy yo‘l ko‘rsatmalarini tushunasiz va o‘zingiz ham yo‘l ko‘rsata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Asking the way", ru: "Как спросить дорогу", uz: "Yo‘lni qanday so‘rash kerak" },
        body: {
          en: "Always start with Excuse me — it is the polite way to stop a person in the street. Then ask your question: How do I get to the station? / Where's the post office? / Is there a pharmacy near here? You can also ask Is it far? At the end, say Thank you (very much). If you don't understand, don't just say What? — say Sorry, can you say that again, please?",
          ru: "Всегда начинайте с Excuse me — так вежливо обращаются к незнакомому человеку на улице. Затем задайте вопрос: How do I get to the station? (Как пройти к вокзалу?) / Where's the post office? (Где почта?) / Is there a pharmacy near here? (Здесь есть аптека поблизости?). Можно спросить Is it far? (Это далеко?). В конце скажите Thank you (very much). Если не поняли, не говорите просто What? — скажите Sorry, can you say that again, please? (Извините, повторите, пожалуйста.)",
          uz: "Har doim Excuse me bilan boshlang — ko‘chada notanish odamga shunday xushmuomalalik bilan murojaat qilinadi. Keyin savolingizni bering: How do I get to the station? (Vokzalga qanday borsam bo‘ladi?) / Where's the post office? (Pochta qayerda?) / Is there a pharmacy near here? (Bu yerga yaqin dorixona bormi?). Is it far? (Uzoqmi?) deb ham so‘rash mumkin. Oxirida Thank you (very much) deng. Tushunmasangiz, shunchaki What? demang — Sorry, can you say that again, please? (Kechirasiz, yana bir marta aytib bera olasizmi?) deng.",
        },
        rules: [
          { en: "Excuse me, how do I get to the + place?", ru: "Excuse me, how do I get to the + место? (Как пройти / доехать до…?)", uz: "Excuse me, how do I get to the + joy? (…ga qanday borsam bo‘ladi?)" },
          { en: "Excuse me, where's the + place? · Is there a + place + near here?", ru: "Excuse me, where's the + место? · Is there a + место + near here?", uz: "Excuse me, where's the + joy? · Is there a + joy + near here?" },
          { en: "Is it far? — No, it's five minutes on foot. / Yes, take a bus.", ru: "Is it far? — No, it's five minutes on foot (пять минут пешком). / Yes, take a bus (садитесь на автобус).", uz: "Is it far? — No, it's five minutes on foot (piyoda besh daqiqa). / Yes, take a bus (avtobusga chiqing)." },
          { en: "Don't say How I get…? — the question needs do: How do I get…?", ru: "Не говорите How I get…? — в вопросе нужно do: How do I get…?", uz: "How I get…? demang — savolda do kerak: How do I get…?" },
        ],
        pattern: "Excuse me, how do I get to the …? → … → Thank you very much!",
      },
      {
        t: "explain",
        head: { en: "Giving directions — and a strategy", ru: "Как объяснить дорогу — и полезная стратегия", uz: "Yo‘l ko‘rsatish — va foydali usul" },
        body: {
          en: "Directions use the imperative — just the verb: Go straight on (don't turn). Turn left / Turn right. Take the first / second street on the left. Go past the bank (walk by it and don't stop). Cross the road. Then say where the place is: It's on your left / right. It's opposite the park, next to the bank, between the café and the shop, on the corner. Strategy: when you get directions, repeat them back: So, the second street on the left, then right? The other person can then correct you.",
          ru: "В указаниях используется повелительное наклонение — просто глагол: Go straight on (идите прямо, не поворачивая). Turn left / Turn right (поверните налево / направо). Take the first / second street on the left (сверните на первую / вторую улицу налево). Go past the bank (пройдите мимо банка). Cross the road (перейдите дорогу). Затем скажите, где место: It's on your left / right (оно будет слева / справа от вас). It's opposite the park (напротив парка), next to the bank (рядом с банком), between the café and the shop (между кафе и магазином), on the corner (на углу). Стратегия: когда вам объясняют дорогу, повторите вслух: So, the second street on the left, then right? Так собеседник сможет вас поправить.",
          uz: "Yo‘l ko‘rsatishda buyruq mayli ishlatiladi — faqat fe’lning o‘zi: Go straight on (to‘g‘riga yuring, burilmang). Turn left / Turn right (chapga / o‘ngga buriling). Take the first / second street on the left (chapdagi birinchi / ikkinchi ko‘chaga buriling). Go past the bank (bankning yonidan o‘tib keting). Cross the road (yo‘ldan o‘ting). Keyin joy qayerdaligini ayting: It's on your left / right (chap / o‘ng tomoningizda). It's opposite the park (park ro‘parasida), next to the bank (bank yonida), between the café and the shop (kafe bilan do‘kon o‘rtasida), on the corner (burchakda). Usul: sizga yo‘l tushuntirishganda, uni ovoz chiqarib takrorlang: So, the second street on the left, then right? Shunda suhbatdoshingiz sizni to‘g‘rilab qo‘yishi mumkin.",
        },
        rules: [
          { en: "Go straight on. · Turn left / right. · Take the second street on the right.", ru: "Go straight on. · Turn left / right. · Take the second street on the right.", uz: "Go straight on. · Turn left / right. · Take the second street on the right." },
          { en: "first, second, third — NOT one, two, three: the second street.", ru: "first, second, third — НЕ one, two, three: the second street (вторая улица).", uz: "first, second, third — one, two, three EMAS: the second street (ikkinchi ko‘cha)." },
          { en: "turn left AT the traffic lights / AT the corner · it's ON your left", ru: "turn left AT the traffic lights / AT the corner (на светофоре / на углу) · it's ON your left (слева от вас)", uz: "turn left AT the traffic lights / AT the corner (svetoforda / burchakda) · it's ON your left (chap tomoningizda)" },
          { en: "Turn left — NOT turn to left, NOT turn on the left.", ru: "Turn left — НЕ turn to left и НЕ turn on the left.", uz: "Turn left — turn to left EMAS, turn on the left EMAS." },
        ],
        pattern: "Go straight on → Turn left/right at the … → Take the 1st/2nd street on the … → It's on your left/right",
      },
      {
        t: "examples",
        items: [
          { en: "Excuse me, how do I get to the station?", tr: { ru: "Извините, как пройти к вокзалу?", uz: "Kechirasiz, vokzalga qanday borsam bo‘ladi?" }, hl: "how do I get to" },
          { en: "Go straight on for about two hundred metres.", tr: { ru: "Идите прямо около двухсот метров.", uz: "Taxminan ikki yuz metr to‘g‘riga yuring." }, hl: "Go straight on" },
          {
            en: "Turn left at the traffic lights.", tr: { ru: "На светофоре поверните налево.", uz: "Svetoforda chapga buriling." }, hl: "Turn left at",
            note: { en: "at + the place where you turn: at the corner, at the bank.", ru: "at + место, где поворачиваете: at the corner, at the bank.", uz: "at + buriladigan joy: at the corner, at the bank." },
          },
          { en: "Take the second street on the right.", tr: { ru: "Сверните на вторую улицу направо.", uz: "O‘ngdagi ikkinchi ko‘chaga buriling." }, hl: "the second street on the right" },
          { en: "Go past the mosque and cross the road.", tr: { ru: "Пройдите мимо мечети и перейдите дорогу.", uz: "Masjid yonidan o‘tib, yo‘ldan o‘ting." }, hl: "Go past" },
          { en: "The bank is on your left.", tr: { ru: "Банк будет слева от вас.", uz: "Bank chap tomoningizda bo‘ladi." }, hl: "on your left" },
          { en: "The café is between the bank and the pharmacy.", tr: { ru: "Кафе находится между банком и аптекой.", uz: "Kafe bank bilan dorixona o‘rtasida." }, hl: "between" },
          { en: "The pharmacy is on the corner, opposite the school.", tr: { ru: "Аптека на углу, напротив школы.", uz: "Dorixona burchakda, maktab ro‘parasida." }, hl: "on the corner" },
          { en: "Is it far? — No, it's about five minutes on foot.", tr: { ru: "Это далеко? — Нет, примерно пять минут пешком.", uz: "Uzoqmi? — Yo‘q, piyoda taxminan besh daqiqa." }, hl: "Is it far?" },
          {
            en: "Sorry, can you say that again, please?", tr: { ru: "Извините, повторите, пожалуйста.", uz: "Kechirasiz, yana bir marta aytib bera olasizmi?" }, hl: "say that again",
            note: { en: "Much more polite than What?", ru: "Гораздо вежливее, чем What?", uz: "What? dan ancha xushmuomalaroq." },
          },
          {
            en: "So, the second street on the left, then right?", tr: { ru: "Значит, вторая улица налево, а потом направо?", uz: "Demak, chapdagi ikkinchi ko‘cha, keyin o‘ngga?" }, hl: "So,",
            note: { en: "Repeat the directions to check them.", ru: "Повторите указания, чтобы проверить себя.", uz: "Tekshirish uchun ko‘rsatmalarni takrorlang." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "straight on", ipa: "/ˌstreɪt ˈɒn/", pos: "adverb", def: { en: "forward, without turning", ru: "вперёд, не поворачивая", uz: "oldinga, burilmasdan" }, tr: { ru: "прямо", uz: "to‘g‘riga" }, ex: "Go straight on to the square.", exTr: { ru: "Идите прямо до площади.", uz: "Maydongacha to‘g‘riga yuring." } },
          { w: "turn", ipa: "/tɜːn/", pos: "verb", def: { en: "to change direction, to go left or right", ru: "менять направление, идти налево или направо", uz: "yo‘nalishni o‘zgartirish, chapga yoki o‘ngga yurish" }, tr: { ru: "поворачивать", uz: "burilmoq" }, ex: "Turn right after the bridge.", exTr: { ru: "После моста поверните направо.", uz: "Ko‘prikdan keyin o‘ngga buriling." } },
          { w: "left", ipa: "/left/", pos: "adverb", def: { en: "the side where most people's heart is (←)", ru: "сторона, где у человека сердце (←)", uz: "odam yuragi joylashgan tomon (←)" }, tr: { ru: "налево, слева", uz: "chapga, chapda" }, ex: "The museum is on your left.", exTr: { ru: "Музей будет слева от вас.", uz: "Muzey chap tomoningizda." } },
          { w: "right", ipa: "/raɪt/", pos: "adverb", def: { en: "the opposite side to left (→)", ru: "сторона, противоположная левой (→)", uz: "chapning teskari tomoni (→)" }, tr: { ru: "направо, справа", uz: "o‘ngga, o‘ngda" }, ex: "Take the first street on the right.", exTr: { ru: "Сверните на первую улицу направо.", uz: "O‘ngdagi birinchi ko‘chaga buriling." } },
          { w: "corner", ipa: "/ˈkɔː.nə/", pos: "noun", def: { en: "the place where two streets meet", ru: "место, где встречаются две улицы", uz: "ikki ko‘cha kesishgan joy" }, tr: { ru: "угол", uz: "burchak" }, ex: "There's a café on the corner.", exTr: { ru: "На углу есть кафе.", uz: "Burchakda kafe bor." } },
          { w: "opposite", ipa: "/ˈɒp.ə.zɪt/", pos: "preposition", def: { en: "on the other side, facing something", ru: "на другой стороне, лицом к чему-то", uz: "narigi tomonda, biror narsaga qarama-qarshi" }, tr: { ru: "напротив", uz: "ro‘parasida" }, ex: "The hotel is opposite the station.", exTr: { ru: "Гостиница напротив вокзала.", uz: "Mehmonxona vokzal ro‘parasida." } },
          { w: "next to", ipa: "/ˈnekst tə/", pos: "preposition", def: { en: "very near, at the side of something", ru: "совсем рядом, сбоку от чего-то", uz: "juda yaqin, biror narsaning yonida" }, tr: { ru: "рядом с", uz: "yonida" }, ex: "The bank is next to the cinema.", exTr: { ru: "Банк рядом с кинотеатром.", uz: "Bank kinoteatr yonida." } },
          { w: "between", ipa: "/bɪˈtwiːn/", pos: "preposition", def: { en: "in the middle of two things", ru: "посередине между двумя предметами", uz: "ikki narsaning o‘rtasida" }, tr: { ru: "между", uz: "o‘rtasida" }, ex: "The shop is between the bank and the park.", exTr: { ru: "Магазин между банком и парком.", uz: "Do‘kon bank bilan park o‘rtasida." } },
          { w: "go past", ipa: "/ˌɡəʊ ˈpɑːst/", pos: "phrase", def: { en: "to walk by a place and not stop", ru: "пройти мимо места, не останавливаясь", uz: "biror joyning yonidan to‘xtamasdan o‘tib ketmoq" }, tr: { ru: "пройти мимо", uz: "yonidan o‘tmoq" }, ex: "Go past the park and turn left.", exTr: { ru: "Пройдите мимо парка и поверните налево.", uz: "Park yonidan o‘tib, chapga buriling." } },
          { w: "traffic lights", ipa: "/ˈtræf.ɪk ˌlaɪts/", pos: "noun", def: { en: "red, yellow and green lights that tell cars and people when to stop and go", ru: "красный, жёлтый и зелёный свет, который говорит машинам и людям, когда стоять и идти", uz: "mashina va odamlarga qachon to‘xtash va yurishni bildiradigan qizil, sariq va yashil chiroqlar" }, tr: { ru: "светофор", uz: "svetofor" }, ex: "Turn right at the traffic lights.", exTr: { ru: "На светофоре поверните направо.", uz: "Svetoforda o‘ngga buriling." } },
          { w: "crossroads", ipa: "/ˈkrɒs.rəʊdz/", pos: "noun", def: { en: "a place where two roads cross each other", ru: "место, где пересекаются две дороги", uz: "ikki yo‘l kesishadigan joy" }, tr: { ru: "перекрёсток", uz: "chorraha" }, ex: "Go straight on at the crossroads.", exTr: { ru: "На перекрёстке идите прямо.", uz: "Chorrahada to‘g‘riga yuring." } },
          { w: "cross", ipa: "/krɒs/", pos: "verb", def: { en: "to go from one side of a road to the other", ru: "перейти с одной стороны дороги на другую", uz: "yo‘lning bir tomonidan ikkinchi tomoniga o‘tmoq" }, tr: { ru: "переходить", uz: "kesib o‘tmoq" }, ex: "Cross the road at the traffic lights.", exTr: { ru: "Переходите дорогу на светофоре.", uz: "Yo‘ldan svetoforda o‘ting." } },
          { w: "far", ipa: "/fɑː/", pos: "adjective", def: { en: "a long way from here", ru: "на большом расстоянии отсюда", uz: "bu yerdan uzoq masofada" }, tr: { ru: "далеко", uz: "uzoq" }, ex: "Is the museum far from here?", exTr: { ru: "Музей далеко отсюда?", uz: "Muzey bu yerdan uzoqmi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Excuse me, how do I get to the Registan?", tr: { ru: "Извините, как пройти к Регистану?", uz: "Kechirasiz, Registonga qanday borsam bo‘ladi?" } },
          { who: "Aziz", voice: "m", text: "Go straight on along this street to the traffic lights.", tr: { ru: "Идите прямо по этой улице до светофора.", uz: "Shu ko‘cha bo‘ylab svetoforgacha to‘g‘riga yuring." } },
          { who: "Sara", voice: "f", text: "To the traffic lights. OK.", tr: { ru: "До светофора. Хорошо.", uz: "Svetoforgacha. Xo‘p." } },
          { who: "Aziz", voice: "m", text: "Then turn left and take the second street on the right. The Registan is on your left, opposite a big park.", tr: { ru: "Потом поверните налево и сверните на вторую улицу направо. Регистан будет слева, напротив большого парка.", uz: "Keyin chapga buriling va o‘ngdagi ikkinchi ko‘chaga kiring. Registon chap tomoningizda, katta park ro‘parasida." } },
          { who: "Sara", voice: "f", text: "So, left at the traffic lights, then the second street on the right?", tr: { ru: "Значит, на светофоре налево, потом вторая улица направо?", uz: "Demak, svetoforda chapga, keyin o‘ngdagi ikkinchi ko‘cha?" } },
          { who: "Aziz", voice: "m", text: "Yes, that's right.", tr: { ru: "Да, всё верно.", uz: "Ha, to‘g‘ri." } },
          { who: "Sara", voice: "f", text: "Is it far?", tr: { ru: "Это далеко?", uz: "Uzoqmi?" } },
          { who: "Aziz", voice: "m", text: "No, it's about ten minutes on foot.", tr: { ru: "Нет, примерно десять минут пешком.", uz: "Yo‘q, piyoda taxminan o‘n daqiqa." } },
          { who: "Sara", voice: "f", text: "Thank you very much!", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
          { who: "Aziz", voice: "m", text: "You're welcome. Enjoy Samarkand!", tr: { ru: "Пожалуйста. Приятного отдыха в Самарканде!", uz: "Arzimaydi. Samarqanddan zavqlaning!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Turn to left at the bank.", right: "Turn left at the bank.",
            why: { en: "No to after turn: turn left, turn right. Russian «поверните налево» has no to either!", ru: "После turn не нужно to: turn left, turn right.", uz: "turn dan keyin to kerak emas: turn left, turn right." },
          },
          {
            wrong: "Excuse me, where is bank?", right: "Excuse me, where's the bank?",
            why: { en: "Use the: we both mean one bank in this area. Russian and Uzbek have no articles, so don't forget it.", ru: "Нужен артикль the: имеется в виду конкретный банк поблизости. В русском артиклей нет — не забывайте его.", uz: "the kerak: shu atrofdagi aniq bank nazarda tutilyapti. O‘zbek tilida artikl yo‘q — uni unutmang." },
          },
          {
            wrong: "How I get to the station?", right: "How do I get to the station?",
            why: { en: "A question with a normal verb needs do: How do I get…? In Russian and Uzbek word order alone makes a question, but not in English.", ru: "В вопросе с обычным глаголом нужен do: How do I get…? В русском вопрос делает интонация, в английском — do.", uz: "Oddiy fe’lli so‘roq gapda do kerak: How do I get…? O‘zbek tilida -mi yoki ohang yetarli, ingliz tilida esa do kerak." },
          },
          {
            wrong: "Take the two street on the right.", right: "Take the second street on the right.",
            why: { en: "For order, use first, second, third — not one, two, three.", ru: "Для порядка используйте first, second, third (первый, второй, третий), а не one, two, three.", uz: "Tartibni bildirish uchun first, second, third (birinchi, ikkinchi, uchinchi) ishlatiladi, one, two, three emas." },
          },
          {
            wrong: "It's in your left.", right: "It's on your left.",
            why: { en: "Sides take on: on your left, on the right.", ru: "Со сторонами используется on: on your left, on the right.", uz: "Tomonlar bilan on ishlatiladi: on your left, on the right." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e1", kind: "match",
          instr: { en: "Match the direction with its meaning.", ru: "Соедините указание с его значением.", uz: "Ko‘rsatmani uning ma’nosi bilan moslang." },
          pairs: [
            { en: "Turn left.", m: { en: "←", ru: "← налево", uz: "← chapga" } },
            { en: "Turn right.", m: { en: "→", ru: "→ направо", uz: "→ o‘ngga" } },
            { en: "Go straight on.", m: { en: "↑ don't turn", ru: "↑ прямо, не поворачивая", uz: "↑ burilmasdan to‘g‘riga" } },
            { en: "Go past the bank.", m: { en: "walk by the bank and don't stop", ru: "пройдите мимо банка, не останавливаясь", uz: "bank yonidan to‘xtamasdan o‘ting" } },
            { en: "Cross the road.", m: { en: "go to the other side of the road", ru: "перейдите на другую сторону дороги", uz: "yo‘lning narigi tomoniga o‘ting" } },
          ],
          hint: { en: "left ← · right →", ru: "left ← · right →", uz: "left ← · right →" },
          why: { en: "left ←, right →, straight on ↑, go past = don't stop, cross = to the other side.", ru: "left ←, right →, straight on ↑, go past — мимо, cross — на другую сторону.", uz: "left ←, right →, straight on ↑, go past — yonidan o‘tish, cross — narigi tomonga o‘tish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e2", kind: "mc", instr: CHOOSE,
          prompt: "You want to stop a person in the street. ___, how do I get to the station?",
          options: ["Excuse me", "Excuse", "Sorry me"], answer: 0,
          wrong: {
            1: { en: "We always say the full phrase: Excuse me.", ru: "Всегда говорим полностью: Excuse me.", uz: "Har doim to‘liq aytiladi: Excuse me." },
            2: { en: "Sorry me isn't English. Use Excuse me.", ru: "Sorry me — так не говорят. Используйте Excuse me.", uz: "Sorry me — bunday deyilmaydi. Excuse me ishlating." },
          },
          hint: { en: "Two words, polite.", ru: "Два слова, вежливо.", uz: "Ikki so‘z, xushmuomala." },
          why: { en: "Excuse me is the polite way to start talking to a stranger.", ru: "Excuse me — вежливый способ обратиться к незнакомому человеку.", uz: "Excuse me — notanish odamga xushmuomalalik bilan murojaat qilish usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e3", kind: "fill",
          instr: { en: "Look at the arrow and write left or right.", ru: "Посмотрите на стрелку и напишите left или right.", uz: "Strelkaga qarang va left yoki right deb yozing." },
          prompt: "(→) Turn ___ at the traffic lights.",
          answer: ["right"],
          tr: { ru: "На светофоре поверните направо.", uz: "Svetoforda o‘ngga buriling." },
          hint: { en: "→ points to the right side.", ru: "→ указывает направо.", uz: "→ o‘ng tomonni ko‘rsatadi." },
          why: { en: "→ = right: Turn right at the traffic lights.", ru: "→ = right: Turn right at the traffic lights.", uz: "→ = right: Turn right at the traffic lights." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e4", kind: "fill",
          instr: { en: "Write the number as an order word (first, second…).", ru: "Напишите порядковое числительное (first, second…).", uz: "Tartib son yozing (first, second…)." },
          prompt: "(2) Take the ___ street on the left.",
          answer: ["second", "2nd"],
          tr: { ru: "Сверните на вторую улицу налево.", uz: "Chapdagi ikkinchi ko‘chaga buriling." },
          hint: { en: "1 = first, 2 = ?", ru: "1 = first, 2 = ?", uz: "1 = first, 2 = ?" },
          why: { en: "Order words: first, second, third. Take the second street on the left.", ru: "Порядковые: first, second, third. Take the second street on the left.", uz: "Tartib sonlar: first, second, third. Take the second street on the left." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e5", kind: "mc", instr: CHOOSE,
          prompt: "The café is ___ the bank and the pharmacy. (bank — café — pharmacy)",
          options: ["between", "opposite", "next"], answer: 0,
          wrong: {
            1: { en: "opposite = on the other side of the street; here the café is in the middle.", ru: "opposite = напротив, через улицу; здесь кафе посередине.", uz: "opposite = ro‘parasida; bu yerda kafe o‘rtada." },
            2: { en: "next needs to, and here there are two places.", ru: "next требует to, к тому же здесь два места.", uz: "next dan keyin to kerak, buning ustiga bu yerda ikkita joy bor." },
          },
          hint: { en: "Two places with the café in the middle.", ru: "Два места, кафе посередине.", uz: "Ikki joy, kafe o‘rtada." },
          why: { en: "between A and B = in the middle of two places.", ru: "between A and B — между двумя местами.", uz: "between A and B — ikki joy o‘rtasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e6", kind: "order", instr: ORDER_Q,
          words: ["How", "do", "I", "get", "to", "the", "museum"], extra: ["go"],
          tr: { ru: "Как пройти к музею?", uz: "Muzeyga qanday borsam bo‘ladi?" },
          hint: { en: "How + do + I + get to…? One word is extra.", ru: "How + do + I + get to…? Одно слово лишнее.", uz: "How + do + I + get to…? Bitta so‘z ortiqcha." },
          why: { en: "The question needs do: How do I get to the museum? The word go is extra.", ru: "В вопросе нужно do: How do I get to the museum? Слово go лишнее.", uz: "Savolda do kerak: How do I get to the museum? go so‘zi ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e7", kind: "fix", instr: FIX,
          sentence: "Go straight on and turn left in the traffic lights.", at: 6, answer: ["at"],
          hint: { en: "Which little word goes with the place where you turn?", ru: "Какой предлог ставится с местом, где поворачиваешь?", uz: "Buriladigan joy bilan qaysi predlog ishlatiladi?" },
          why: { en: "We turn at a place: turn left at the traffic lights.", ru: "Поворачивают at + место: turn left at the traffic lights.", uz: "at + joy da buriladi: turn left at the traffic lights." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e8", kind: "fix", instr: FIX,
          sentence: "Take the two street on the right.", at: 2, answer: ["second", "2nd"],
          hint: { en: "We need an order word.", ru: "Нужно порядковое числительное.", uz: "Tartib son kerak." },
          why: { en: "the second street — order words (first, second) show which street.", ru: "the second street — порядковое числительное показывает, какая по счёту улица.", uz: "the second street — tartib son nechanchi ko‘cha ekanini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e9", kind: "multi",
          instr: { en: "Choose all the good answers.", ru: "Выберите все подходящие ответы.", uz: "Barcha mos javoblarni tanlang." },
          prompt: "A tourist asks: “Is it far?” Which answers are correct?",
          options: ["No, it's five minutes on foot.", "Yes, it's about two kilometres. Take a bus.", "Turn left far.", "It's on your far."], answer: [0, 1],
          hint: { en: "The answer says how far or how long.", ru: "Ответ говорит, как далеко или сколько идти.", uz: "Javob qancha uzoq yoki qancha vaqt ekanini aytadi." },
          why: {
            en: "The first two answer the question about distance. “Turn left far” and “on your far” are not English.",
            ru: "Первые два ответа отвечают на вопрос о расстоянии. «Turn left far» и «on your far» — так не говорят.",
            uz: "Birinchi ikkitasi masofa haqidagi savolga javob beradi. “Turn left far” va “on your far” — bunday deyilmaydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e10", kind: "listen", instr: LISTEN,
          say: "Go straight on, then take the first street on the right. The pharmacy is on your left.",
          prompt: "Where is the pharmacy?",
          options: ["first street on the right, on your left", "first street on the left, on your right", "second street on the right, on your left"], answer: 0,
          wrong: {
            1: { en: "Careful: the street is on the right, the pharmacy is on the left.", ru: "Внимательно: улица направо, а аптека слева.", uz: "Diqqat: ko‘cha o‘ngda, dorixona esa chapda." },
            2: { en: "Listen for first, not second.", ru: "Он говорит first, а не second.", uz: "U second emas, first deydi." },
          },
          hint: { en: "Make quick notes: ↑, 1st →, then the side.", ru: "Делайте быстрые пометки: ↑, 1-я →, потом сторона.", uz: "Tez belgi qo‘ying: ↑, 1-chi →, keyin tomon." },
          why: { en: "Straight on, the first street on the right, and the pharmacy is on your left.", ru: "Прямо, первая улица направо, аптека слева.", uz: "To‘g‘riga, o‘ngdagi birinchi ko‘cha, dorixona chap tomonda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e11", kind: "listen", instr: LISTEN,
          say: "Go past the mosque and turn left. The library is next to the bank.",
          prompt: "What is next to the library?",
          options: ["the bank", "the mosque", "the park"], answer: 0,
          wrong: { 1: { en: "You go past the mosque — it isn't next to the library.", ru: "Мимо мечети вы проходите — она не рядом с библиотекой.", uz: "Masjid yonidan o‘tib ketasiz — u kutubxona yonida emas." } },
          hint: { en: "Listen for next to.", ru: "Слушайте next to.", uz: "next to ga quloq soling." },
          why: { en: "“The library is next to the bank.”", ru: "«The library is next to the bank» — библиотека рядом с банком.", uz: "“The library is next to the bank” — kutubxona bank yonida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e12", kind: "mc",
          instr: { en: "Read the dialogue in Samarkand again and answer.", ru: "Перечитайте диалог в Самарканде и ответьте.", uz: "Samarqanddagi dialogni qayta o‘qing va javob bering." },
          prompt: "Where is the Registan?",
          options: ["on the left, opposite a big park", "on the right, next to a big park", "at the traffic lights"], answer: 0,
          hint: { en: "Find Aziz's long sentence.", ru: "Найдите длинную реплику Азиза.", uz: "Azizning uzun gapini toping." },
          why: { en: "“The Registan is on your left, opposite a big park.”", ru: "«The Registan is on your left, opposite a big park» — слева, напротив большого парка.", uz: "“The Registan is on your left, opposite a big park” — chap tomonda, katta park ro‘parasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e13", kind: "dict", instr: DICT,
          say: "Excuse me, how do I get to the bus station?",
          answer: ["Excuse me, how do I get to the bus station?", "Excuse me how do I get to the bus station"],
          hint: { en: "Excuse me + How do I get to…?", ru: "Excuse me + How do I get to…?", uz: "Excuse me + How do I get to…?" },
          why: { en: "Excuse me, how do I get to the bus station? — polite start + question with do.", ru: "Excuse me, how do I get to the bus station? — вежливое начало + вопрос с do.", uz: "Excuse me, how do I get to the bus station? — xushmuomala boshlanish + do bilan savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e14", kind: "order", instr: ORDER,
          words: ["It's", "opposite", "the", "post", "office"], extra: ["of"],
          tr: { ru: "Это напротив почты.", uz: "U pochta ro‘parasida." },
          hint: { en: "opposite + the + place. One word is extra.", ru: "opposite + the + место. Одно слово лишнее.", uz: "opposite + the + joy. Bitta so‘z ortiqcha." },
          why: { en: "It's opposite the post office. No of after opposite.", ru: "It's opposite the post office. После opposite не нужно of.", uz: "It's opposite the post office. opposite dan keyin of kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-directions-e15", kind: "mc", instr: CHOOSE,
          prompt: "A man gives you directions very fast. You don't understand. What do you say?",
          options: ["Sorry, can you say that again, please?", "What you say?", "Say again me."], answer: 0,
          wrong: {
            1: { en: "This is not correct English and it sounds rude.", ru: "Это неправильно и звучит грубо.", uz: "Bu noto‘g‘ri va qo‘pol eshitiladi." },
            2: { en: "Not correct English. Use can you…, please?", ru: "Так не говорят. Используйте can you…, please?", uz: "Bunday deyilmaydi. can you…, please? ishlating." },
          },
          hint: { en: "Polite: Sorry + can you + please.", ru: "Вежливо: Sorry + can you + please.", uz: "Xushmuomala: Sorry + can you + please." },
          why: { en: "Sorry, can you say that again, please? is a polite way to ask someone to repeat.", ru: "Sorry, can you say that again, please? — вежливая просьба повторить.", uz: "Sorry, can you say that again, please? — takrorlashni so‘rashning xushmuomala usuli." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are the tourist (Anna). Read Anna's lines aloud and listen to Timur. Then try again: ask the way to a place in your town.",
          ru: "Ролевая игра. Вы — туристка Анна. Читайте реплики Анны вслух и слушайте Тимура. Затем попробуйте ещё раз: спросите дорогу к месту в вашем городе.",
          uz: "Rolli o‘yin. Siz — sayyoh Annasiz. Annaning gaplarini ovoz chiqarib o‘qing va Temurni tinglang. Keyin yana urinib ko‘ring: o‘z shahringizdagi biror joyga yo‘l so‘rang.",
        },
        lines: [
          { who: "Anna", voice: "f2", text: "Excuse me, is there a pharmacy near here?", tr: { ru: "Извините, здесь поблизости есть аптека?", uz: "Kechirasiz, bu yerga yaqin dorixona bormi?" } },
          { who: "Timur", voice: "m2", text: "Yes, there is. Go straight on and turn right at the crossroads.", tr: { ru: "Да, есть. Идите прямо и на перекрёстке поверните направо.", uz: "Ha, bor. To‘g‘riga yuring va chorrahada o‘ngga buriling." } },
          { who: "Anna", voice: "f2", text: "Sorry, can you say that again, please?", tr: { ru: "Извините, повторите, пожалуйста.", uz: "Kechirasiz, yana bir marta aytib bera olasizmi?" } },
          { who: "Timur", voice: "m2", text: "Go straight on, then turn right. The pharmacy is between the bank and the café.", tr: { ru: "Идите прямо, потом направо. Аптека между банком и кафе.", uz: "To‘g‘riga yuring, keyin o‘ngga buriling. Dorixona bank bilan kafe o‘rtasida." } },
          { who: "Anna", voice: "f2", text: "So, straight on and right at the crossroads. Thank you very much!", tr: { ru: "Значит, прямо и на перекрёстке направо. Большое спасибо!", uz: "Demak, to‘g‘riga va chorrahada o‘ngga. Katta rahmat!" } },
          { who: "Timur", voice: "m2", text: "You're welcome!", tr: { ru: "Пожалуйста!", uz: "Arzimaydi!" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "A friend is at your school or your home and wants to go to a café, park or shop near you. Write the directions. Use go straight on, turn left/right, take the … street and it's on your left/right.",
          ru: "Друг находится у вашей школы или дома и хочет дойти до кафе, парка или магазина рядом. Напишите, как пройти. Используйте go straight on, turn left/right, take the … street и it's on your left/right.",
          uz: "Do‘stingiz maktabingiz yoki uyingiz oldida va yaqindagi kafe, park yoki do‘konga bormoqchi. Yo‘lni yozib bering. go straight on, turn left/right, take the … street va it's on your left/right dan foydalaning.",
        },
        tips: [
          { en: "Give the steps in order: first…, then…", ru: "Давайте шаги по порядку: first…, then…", uz: "Qadamlarni tartib bilan yozing: first…, then…" },
          { en: "Name a place you can see on the way: Go past the mosque.", ru: "Назовите ориентир по дороге: Go past the mosque.", uz: "Yo‘ldagi mo‘ljalni ayting: Go past the mosque." },
          { en: "Finish with where it is and how long it takes.", ru: "Закончите тем, где это место и сколько идти.", uz: "Oxirida joy qayerda va qancha yurish kerakligini yozing." },
        ],
        model: "From my school, go straight on to the traffic lights. Then turn left and go past the big mosque. Take the second street on the right. The café is on your left, next to a small pharmacy. It's about ten minutes on foot. See you there!",
        modelTr: {
          ru: "От моей школы идите прямо до светофора. Потом поверните налево и пройдите мимо большой мечети. Сверните на вторую улицу направо. Кафе будет слева, рядом с маленькой аптекой. Это примерно десять минут пешком. Увидимся там!",
          uz: "Maktabimdan svetoforgacha to‘g‘riga yuring. Keyin chapga buriling va katta masjid yonidan o‘ting. O‘ngdagi ikkinchi ko‘chaga kiring. Kafe chap tomoningizda, kichkina dorixona yonida. Piyoda taxminan o‘n daqiqa. U yerda ko‘rishamiz!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-directions-q1", kind: "mc", instr: CHOOSE,
        prompt: "The hotel is opposite the station. This means…",
        options: ["the hotel is on the other side of the street from the station", "the hotel is inside the station", "the hotel is far from the station"], answer: 0,
        hint: { en: "opposite = facing, across the street.", ru: "opposite — напротив, через улицу.", uz: "opposite — ro‘parasida, ko‘chaning narigi tomonida." },
        why: { en: "opposite = on the other side, facing it.", ru: "opposite — на другой стороне, напротив.", uz: "opposite — narigi tomonda, ro‘parasida." },
      },
      {
        id: "a1-directions-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Don't turn. Go ___ on to the square.",
        answer: ["straight"],
        tr: { ru: "Не поворачивайте. Идите прямо до площади.", uz: "Burilmang. Maydongacha to‘g‘riga yuring." },
        hint: { en: "go ___ on = ↑", ru: "go ___ on = ↑", uz: "go ___ on = ↑" },
        why: { en: "Go straight on = walk forward and don't turn.", ru: "Go straight on — идите прямо, не поворачивая.", uz: "Go straight on — burilmasdan to‘g‘riga yuring." },
      },
      {
        id: "a1-directions-q3", kind: "fix", instr: FIX,
        sentence: "It's in your left, next to the bank.", at: 1, answer: ["on"],
        hint: { en: "Which preposition goes with left and right?", ru: "Какой предлог ставится с left и right?", uz: "left va right bilan qaysi predlog ishlatiladi?" },
        why: { en: "on your left / on your right.", ru: "on your left / on your right — слева / справа от вас.", uz: "on your left / on your right — chap / o‘ng tomoningizda." },
      },
      {
        id: "a1-directions-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "do", "I", "get", "to", "the", "library"],
        tr: { ru: "Как пройти к библиотеке?", uz: "Kutubxonaga qanday borsam bo‘ladi?" },
        hint: { en: "How + do + I + get to + place?", ru: "How + do + I + get to + место?", uz: "How + do + I + get to + joy?" },
        why: { en: "How do I get to the library? — the question needs do.", ru: "How do I get to the library? — в вопросе нужен do.", uz: "How do I get to the library? — savolda do kerak." },
      },
      {
        id: "a1-directions-q5", kind: "listen", instr: LISTEN,
        say: "Take the third street on the left. The museum is on your right.",
        prompt: "Which street do you take?",
        options: ["the third street on the left", "the third street on the right", "the first street on the left"], answer: 0,
        wrong: { 1: { en: "The museum is on the right, but the street is on the left.", ru: "Музей справа, но улица — налево.", uz: "Muzey o‘ngda, lekin ko‘cha chapda." } },
        hint: { en: "The street comes first, the museum second.", ru: "Сначала улица, потом музей.", uz: "Avval ko‘cha, keyin muzey." },
        why: { en: "“Take the third street on the left.” Then the museum is on your right.", ru: "«Take the third street on the left» — третья улица налево; музей будет справа.", uz: "“Take the third street on the left” — chapdagi uchinchi ko‘cha; muzey o‘ng tomonda bo‘ladi." },
      },
    ],
  },
  {
    id: "a1-transport", level: "a1", unit: "a1-u7", title: "Transport",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name kinds of transport, say how you travel (by bus, on foot), and use get on / get off, catch, miss, ticket and platform.",
      ru: "Вы сможете называть виды транспорта, говорить, как вы добираетесь (by bus, on foot), и использовать get on / get off, catch, miss, ticket и platform.",
      uz: "Siz transport turlarini nomlay olasiz, qanday borishingizni ayta olasiz (by bus, on foot) hamda get on / get off, catch, miss, ticket va platform so‘zlarini ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "by bus, by metro — but on foot", ru: "by bus, by metro — но on foot", uz: "by bus, by metro — lekin on foot" },
        body: {
          en: "To say how you travel, use by + transport with no a or the: by bus, by metro, by taxi, by train, by plane, by bike, by car. There is one important exception: when you walk, say on foot (or just I walk). To ask, say How do you get to school / work? You can also use take: I take the bus. We take a taxi. Do NOT say with bus (Russian «на автобусе», Uzbek “avtobusda” make this mistake easy) and do NOT say by foot.",
          ru: "Чтобы сказать, на чём вы едете, используйте by + транспорт без артикля: by bus, by metro, by taxi, by train, by plane, by bike, by car. Важное исключение: если вы идёте пешком — on foot (или просто I walk). Вопрос: How do you get to school / work? (Как ты добираешься до школы / работы?) Можно также использовать take: I take the bus (я езжу на автобусе), We take a taxi (мы берём такси). НЕ говорите with bus (русское «на автобусе» подталкивает к ошибке) и НЕ говорите by foot.",
          uz: "Qanday transportda borishingizni aytish uchun artiklsiz by + transport ishlatiladi: by bus, by metro, by taxi, by train, by plane, by bike, by car. Muhim istisno: piyoda yursangiz — on foot (yoki shunchaki I walk). Savol: How do you get to school / work? (Maktabga / ishga qanday borasan?) take fe’lini ham ishlatish mumkin: I take the bus (avtobusda boraman), We take a taxi (taksi olamiz). with bus DEMANG (o‘zbekcha “avtobus bilan” xatoga undaydi) va by foot ham DEMANG.",
        },
        rules: [
          { en: "by + bus / metro / taxi / train / plane / bike / car — no a, no the.", ru: "by + bus / metro / taxi / train / plane / bike / car — без a и the.", uz: "by + bus / metro / taxi / train / plane / bike / car — a ham, the ham yo‘q." },
          { en: "Walking: on foot. I go to school on foot. = I walk to school.", ru: "Пешком: on foot. I go to school on foot. = I walk to school.", uz: "Piyoda: on foot. I go to school on foot. = I walk to school." },
          { en: "How do you get to work? — I go by metro. / I take the metro.", ru: "How do you get to work? — I go by metro. / I take the metro.", uz: "How do you get to work? — I go by metro. / I take the metro." },
          { en: "NOT with bus, NOT by the bus, NOT by foot.", ru: "НЕ with bus, НЕ by the bus, НЕ by foot.", uz: "with bus EMAS, by the bus EMAS, by foot EMAS." },
        ],
        pattern: "go / travel + by + transport · BUT on foot",
      },
      {
        t: "explain",
        head: { en: "get on, get off, catch, miss", ru: "get on, get off, catch, miss", uz: "get on, get off, catch, miss" },
        body: {
          en: "You get on a bus, train, metro train or plane, and you get off when you arrive. (For a taxi or car, say get in and get out of.) catch = be on time for it: I catch the 8:10 bus. miss = be too late for it: Run, or we'll miss the train! Before a train journey you buy a ticket, and the train leaves from a platform: Platform 2. In Tashkent many people go to work by metro. It is fast, cheap and famous for its beautiful stations.",
          ru: "В автобус, поезд, метро или самолёт садятся — get on, а выходят, когда приехали, — get off. (В такси или машину — get in, из них — get out of.) catch — успеть на транспорт: I catch the 8:10 bus (я успеваю на автобус в 8:10). miss — опоздать на него: Run, or we'll miss the train! (Бегом, а то опоздаем на поезд!) Перед поездкой покупают билет — ticket, а поезд отправляется с платформы — platform: Platform 2. В Ташкенте многие ездят на работу на метро. Оно быстрое, недорогое и знаменито своими красивыми станциями.",
          uz: "Avtobus, poyezd, metro yoki samolyotga chiqiladi — get on, yetib kelganda tushiladi — get off. (Taksi yoki mashinaga — get in, ulardan — get out of.) catch — transportga ulgurmoq: I catch the 8:10 bus (8:10 dagi avtobusga ulguraman). miss — kechikib qolmoq: Run, or we'll miss the train! (Yugur, bo‘lmasa poyezddan qolib ketamiz!) Safardan oldin chipta — ticket olinadi, poyezd esa platformadan — platform dan jo‘naydi: Platform 2. Toshkentda ko‘pchilik ishga metroda boradi. U tez, arzon va chiroyli bekatlari bilan mashhur.",
        },
        rules: [
          { en: "get on ↔ get off (bus, train, metro, plane, bike)", ru: "get on ↔ get off — сесть ↔ выйти (автобус, поезд, метро, самолёт, велосипед)", uz: "get on ↔ get off — chiqmoq ↔ tushmoq (avtobus, poyezd, metro, samolyot, velosiped)" },
          { en: "catch the bus = you are on time · miss the bus = you are late, the bus goes without you", ru: "catch the bus — успеть на автобус · miss the bus — опоздать, автобус уехал без вас", uz: "catch the bus — avtobusga ulgurmoq · miss the bus — kechikmoq, avtobus sizsiz ketdi" },
          { en: "a ticket to Samarkand · The train leaves from platform 3.", ru: "a ticket to Samarkand — билет до Самарканда · The train leaves from platform 3. — Поезд отправляется с третьей платформы.", uz: "a ticket to Samarkand — Samarqandga chipta · The train leaves from platform 3. — Poyezd 3-platformadan jo‘naydi." },
          { en: "Don't say lose the bus. Say miss the bus.", ru: "Не говорите lose the bus. Правильно: miss the bus.", uz: "lose the bus demang. To‘g‘risi: miss the bus." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I go to school by bus.", tr: { ru: "Я езжу в школу на автобусе.", uz: "Men maktabga avtobusda boraman." }, hl: "by bus" },
          {
            en: "My grandfather goes to the market on foot.", tr: { ru: "Мой дедушка ходит на рынок пешком.", uz: "Bobom bozorga piyoda boradi." }, hl: "on foot",
            note: { en: "on foot — not by foot!", ru: "on foot — не by foot!", uz: "on foot — by foot emas!" },
          },
          { en: "How do you get to work? — By metro.", tr: { ru: "Как ты добираешься до работы? — На метро.", uz: "Ishga qanday borasan? — Metroda." }, hl: "How do you get to work?" },
          { en: "We take a taxi to the airport.", tr: { ru: "Мы едем в аэропорт на такси.", uz: "Biz aeroportga taksida boramiz." }, hl: "take a taxi" },
          { en: "Olga flies to Moscow by plane.", tr: { ru: "Ольга летит в Москву на самолёте.", uz: "Olga Moskvaga samolyotda uchadi." }, hl: "by plane" },
          { en: "Get on the metro at Chilanzar.", tr: { ru: "Садитесь в метро на станции Чиланзар.", uz: "Metroga Chilonzor bekatida chiqing." }, hl: "Get on" },
          { en: "Get off the bus at the third stop.", tr: { ru: "Выходите из автобуса на третьей остановке.", uz: "Avtobusdan uchinchi bekatda tushing." }, hl: "Get off" },
          { en: "I always catch the 7:30 train.", tr: { ru: "Я всегда успеваю на поезд в 7:30.", uz: "Men doim 7:30 dagi poyezdga ulguraman." }, hl: "catch" },
          {
            en: "Hurry up! Don't miss the bus!", tr: { ru: "Поторопись! Не опоздай на автобус!", uz: "Shoshil! Avtobusdan qolib ketma!" }, hl: "miss",
            note: { en: "miss = be late and the bus goes without you.", ru: "miss — опоздать, и автобус уедет без вас.", uz: "miss — kechikish, avtobus sizsiz ketib qoladi." },
          },
          { en: "Two tickets to Bukhara, please.", tr: { ru: "Два билета до Бухары, пожалуйста.", uz: "Buxoroga ikkita chipta, iltimos." }, hl: "tickets" },
          { en: "The train to Samarkand leaves from platform 2.", tr: { ru: "Поезд до Самарканда отправляется со второй платформы.", uz: "Samarqandga poyezd 2-platformadan jo‘naydi." }, hl: "platform 2" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "bus", ipa: "/bʌs/", pos: "noun", def: { en: "a big vehicle that takes many people along the streets", ru: "большая машина, которая возит много людей по улицам", uz: "ko‘chalar bo‘ylab ko‘p odam tashiydigan katta mashina" }, tr: { ru: "автобус", uz: "avtobus" }, ex: "The number 11 bus goes to the centre.", exTr: { ru: "Автобус номер 11 идёт в центр.", uz: "11-avtobus markazga boradi." } },
          { w: "metro", ipa: "/ˈmet.rəʊ/", pos: "noun", def: { en: "trains that go under the city", ru: "поезда, которые ходят под городом", uz: "shahar ostida yuradigan poyezdlar" }, tr: { ru: "метро", uz: "metro" }, ex: "The metro is fast and cheap.", exTr: { ru: "Метро быстрое и недорогое.", uz: "Metro tez va arzon." } },
          { w: "taxi", ipa: "/ˈtæk.si/", pos: "noun", def: { en: "a car with a driver that you pay to take you somewhere", ru: "машина с водителем, которому вы платите за поездку", uz: "pul to‘lab biror joyga boriladigan haydovchili mashina" }, tr: { ru: "такси", uz: "taksi" }, ex: "Let's take a taxi. It's late.", exTr: { ru: "Давай возьмём такси. Уже поздно.", uz: "Taksi olaylik. Kech bo‘ldi." } },
          { w: "train", ipa: "/treɪn/", pos: "noun", def: { en: "long carriages that travel on a railway between cities", ru: "длинные вагоны, которые ездят по железной дороге между городами", uz: "shaharlar orasida temir yo‘lda yuradigan uzun vagonlar" }, tr: { ru: "поезд", uz: "poyezd" }, ex: "The fast train to Samarkand takes two hours.", exTr: { ru: "Скоростной поезд до Самарканда идёт два часа.", uz: "Samarqandga tezyurar poyezd ikki soat yuradi." } },
          { w: "plane", ipa: "/pleɪn/", pos: "noun", def: { en: "a vehicle that flies in the sky", ru: "транспорт, который летает по небу", uz: "osmonda uchadigan transport" }, tr: { ru: "самолёт", uz: "samolyot" }, ex: "We go to London by plane.", exTr: { ru: "Мы летим в Лондон на самолёте.", uz: "Biz Londonga samolyotda boramiz." } },
          { w: "bike", ipa: "/baɪk/", pos: "noun", def: { en: "a bicycle: two wheels and you move it with your legs", ru: "велосипед: два колеса, едет, когда крутишь педали", uz: "velosiped: ikki g‘ildirakli, oyoq bilan haydaladi" }, tr: { ru: "велосипед", uz: "velosiped" }, ex: "My brother goes to school by bike.", exTr: { ru: "Мой брат ездит в школу на велосипеде.", uz: "Ukam maktabga velosipedda boradi." } },
          { w: "on foot", ipa: "/ɒn ˈfʊt/", pos: "phrase", def: { en: "walking, not using transport", ru: "пешком, без транспорта", uz: "piyoda, transportsiz" }, tr: { ru: "пешком", uz: "piyoda" }, ex: "The park is near, so we go on foot.", exTr: { ru: "Парк рядом, поэтому мы идём пешком.", uz: "Park yaqin, shuning uchun piyoda boramiz." } },
          { w: "ticket", ipa: "/ˈtɪk.ɪt/", pos: "noun", def: { en: "a small paper or code that shows you paid to travel", ru: "бумажка или код, который показывает, что вы оплатили проезд", uz: "yo‘l haqi to‘langanini ko‘rsatadigan qog‘oz yoki kod" }, tr: { ru: "билет", uz: "chipta" }, ex: "I buy my train ticket online.", exTr: { ru: "Я покупаю билет на поезд онлайн.", uz: "Poyezd chiptasini internet orqali olaman." } },
          { w: "platform", ipa: "/ˈplæt.fɔːm/", pos: "noun", def: { en: "the place in a station where you get on a train", ru: "место на вокзале или станции, где садятся в поезд", uz: "vokzal yoki bekatda poyezdga chiqiladigan joy" }, tr: { ru: "платформа", uz: "platforma" }, ex: "Wait on platform 4, please.", exTr: { ru: "Ждите на четвёртой платформе, пожалуйста.", uz: "Iltimos, 4-platformada kuting." } },
          { w: "get on", ipa: "/ˌɡet ˈɒn/", pos: "phrasal verb", def: { en: "to go into a bus, train or plane", ru: "сесть в автобус, поезд или самолёт", uz: "avtobus, poyezd yoki samolyotga chiqmoq" }, tr: { ru: "садиться (в транспорт)", uz: "chiqmoq (transportga)" }, ex: "Get on the bus at the front door.", exTr: { ru: "Садитесь в автобус через переднюю дверь.", uz: "Avtobusga oldingi eshikdan chiqing." } },
          { w: "get off", ipa: "/ˌɡet ˈɒf/", pos: "phrasal verb", def: { en: "to leave a bus, train or plane", ru: "выйти из автобуса, поезда или самолёта", uz: "avtobus, poyezd yoki samolyotdan tushmoq" }, tr: { ru: "выходить (из транспорта)", uz: "tushmoq (transportdan)" }, ex: "We get off at the next station.", exTr: { ru: "Мы выходим на следующей станции.", uz: "Biz keyingi bekatda tushamiz." } },
          { w: "catch", ipa: "/kætʃ/", pos: "verb", def: { en: "to be on time for a bus or train and get on it", ru: "успеть на автобус или поезд и сесть в него", uz: "avtobus yoki poyezdga ulgurib chiqmoq" }, tr: { ru: "успеть (на транспорт)", uz: "ulgurmoq" }, ex: "I catch the first bus at six.", exTr: { ru: "Я успеваю на первый автобус в шесть.", uz: "Men soat oltidagi birinchi avtobusga ulguraman." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to be too late for a bus or train", ru: "опоздать на автобус или поезд", uz: "avtobus yoki poyezdga kechikib qolmoq" }, tr: { ru: "опоздать (на транспорт)", uz: "qolib ketmoq" }, ex: "Leave now or you'll miss the train.", exTr: { ru: "Выходи сейчас, а то опоздаешь на поезд.", uz: "Hozir chiq, bo‘lmasa poyezddan qolib ketasan." } },
          { w: "driver", ipa: "/ˈdraɪ.və/", pos: "noun", def: { en: "a person who drives a bus, taxi or car", ru: "человек, который ведёт автобус, такси или машину", uz: "avtobus, taksi yoki mashina haydaydigan odam" }, tr: { ru: "водитель", uz: "haydovchi" }, ex: "The taxi driver knows the city very well.", exTr: { ru: "Таксист очень хорошо знает город.", uz: "Taksi haydovchisi shaharni juda yaxshi biladi." } },
          { w: "passenger", ipa: "/ˈpæs.ɪn.dʒə/", pos: "noun", def: { en: "a person who travels in a bus, train, plane or taxi, not the driver", ru: "человек, который едет в транспорте, но не водитель", uz: "transportda ketayotgan odam, haydovchi emas" }, tr: { ru: "пассажир", uz: "yo‘lovchi" }, ex: "There are fifty passengers on the bus.", exTr: { ru: "В автобусе пятьдесят пассажиров.", uz: "Avtobusda ellikta yo‘lovchi bor." } },
        ],
      },
      {
        t: "reading",
        title: "The Tashkent metro",
        text: "My name is Aziz and I live in Tashkent. I go to work by metro every day. The metro is fast and cheap, and it's also very beautiful. Every station is different. Some stations have big lamps and colourful walls, and some look like a palace. Tourists often take photos there. The Tashkent metro is the first metro in Central Asia. It opened in 1977, and today there are four lines. I buy my ticket with my phone, or I pay with a card. I get on the train at Chilanzar and I get off at Mustaqillik Maydoni. The journey is about twenty minutes. In the morning the trains are very busy, and sometimes there are no free seats. But the metro is never late, so I never miss the start of work!",
        tr: {
          ru: "Меня зовут Азиз, я живу в Ташкенте. Каждый день я езжу на работу на метро. Метро быстрое и недорогое, а ещё очень красивое. Все станции разные. На некоторых — большие люстры и разноцветные стены, а некоторые похожи на дворец. Туристы часто там фотографируют. Ташкентское метро — первое метро в Средней Азии. Оно открылось в 1977 году, и сегодня в нём четыре линии. Я покупаю билет в телефоне или плачу картой. Я сажусь в поезд на станции Чиланзар и выхожу на станции Мустакиллик Майдони. Поездка занимает около двадцати минут. Утром в поездах очень много людей, и иногда нет свободных мест. Но метро никогда не опаздывает, поэтому я никогда не опаздываю к началу работы!",
          uz: "Mening ismim Aziz, Toshkentda yashayman. Har kuni ishga metroda boraman. Metro tez va arzon, buning ustiga juda chiroyli. Har bir bekat boshqacha. Ba’zi bekatlarda katta qandillar va rang-barang devorlar bor, ba’zilari esa saroyga o‘xshaydi. Sayyohlar u yerda tez-tez suratga tushishadi. Toshkent metrosi — Markaziy Osiyodagi birinchi metro. U 1977-yilda ochilgan, bugun esa unda to‘rtta liniya bor. Chiptani telefonim orqali olaman yoki karta bilan to‘layman. Poyezdga Chilonzor bekatida chiqaman va Mustaqillik maydoni bekatida tushaman. Yo‘l taxminan yigirma daqiqa davom etadi. Ertalab poyezdlarda odam juda ko‘p, ba’zan bo‘sh joy bo‘lmaydi. Lekin metro hech qachon kechikmaydi, shuning uchun men ish boshlanishiga hech qachon kechikmayman!",
        },
        note: {
          en: "Find the transport words: by metro, ticket, get on, get off, miss.",
          ru: "Найдите в тексте слова о транспорте: by metro, ticket, get on, get off, miss.",
          uz: "Matndan transport so‘zlarini toping: by metro, ticket, get on, get off, miss.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I go to school with bus.", right: "I go to school by bus.",
            why: { en: "Transport takes by: by bus, by metro. Uzbek “avtobus bilan” makes with tempting — but it's wrong.", ru: "С транспортом используется by: by bus, by metro. Предлог with здесь неверен.", uz: "Transport bilan by ishlatiladi: by bus, by metro. O‘zbekcha “avtobus bilan” with ni ishlatishga undaydi — lekin bu xato." },
          },
          {
            wrong: "I go to work by foot.", right: "I go to work on foot.",
            why: { en: "Walking is the exception: on foot.", ru: "Пешком — исключение: on foot.", uz: "Piyoda — istisno: on foot." },
          },
          {
            wrong: "We go to Samarkand by the train.", right: "We go to Samarkand by train.",
            why: { en: "No the after by: by train, by plane.", ru: "После by артикль не нужен: by train, by plane.", uz: "by dan keyin artikl kerak emas: by train, by plane." },
          },
          {
            wrong: "I always lose the bus.", right: "I always miss the bus.",
            why: { en: "When you are too late for transport, the verb is miss, not lose. (lose = can't find something.)", ru: "Опоздать на транспорт — miss, а не lose (lose — потерять вещь).", uz: "Transportga kechikib qolish — miss, lose emas (lose — biror narsani yo‘qotish)." },
          },
          {
            wrong: "Get down from the bus at the market.", right: "Get off the bus at the market.",
            why: { en: "Leave a bus, train or metro = get off. Don't translate «слезать» or “tushmoq” word for word.", ru: "Выйти из автобуса, поезда, метро — get off. Не переводите «сойти» дословно.", uz: "Avtobus, poyezd, metrodan tushish — get off. “Tushmoq” ni so‘zma-so‘z tarjima qilmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e1", kind: "match",
          instr: { en: "Match the transport with its description.", ru: "Соедините вид транспорта с его описанием.", uz: "Transport turini uning tavsifi bilan moslang." },
          pairs: [
            { en: "plane", m: { en: "it flies in the sky", ru: "летает по небу", uz: "osmonda uchadi" } },
            { en: "metro", m: { en: "trains under the city", ru: "поезда под городом", uz: "shahar ostidagi poyezdlar" } },
            { en: "bike", m: { en: "two wheels, you use your legs", ru: "два колеса, крутишь педали", uz: "ikki g‘ildirak, oyoq bilan haydaladi" } },
            { en: "taxi", m: { en: "a car with a driver you pay", ru: "машина с водителем, которому платишь", uz: "pul to‘lanadigan haydovchili mashina" } },
            { en: "train", m: { en: "it goes on a railway between cities", ru: "ходит по железной дороге между городами", uz: "shaharlar orasida temir yo‘lda yuradi" } },
          ],
          hint: { en: "Think: sky, under the city, two wheels, pay the driver, railway.", ru: "Подумайте: небо, под городом, два колеса, платишь водителю, железная дорога.", uz: "O‘ylang: osmon, shahar osti, ikki g‘ildirak, haydovchiga to‘lov, temir yo‘l." },
          why: { en: "plane — sky · metro — under the city · bike — two wheels · taxi — pay the driver · train — railway.", ru: "plane — небо · metro — под городом · bike — два колеса · taxi — платишь водителю · train — железная дорога.", uz: "plane — osmon · metro — shahar osti · bike — ikki g‘ildirak · taxi — haydovchiga to‘lov · train — temir yo‘l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e2", kind: "mc", instr: CHOOSE,
          prompt: "I go to school ___ bus.",
          options: ["by", "with", "on the"], answer: 0,
          wrong: {
            1: { en: "Not with — transport takes by.", ru: "Не with — с транспортом используется by.", uz: "with emas — transport bilan by ishlatiladi." },
            2: { en: "We say by bus — no article.", ru: "Говорим by bus — без артикля.", uz: "by bus deyiladi — artiklsiz." },
          },
          hint: { en: "by + transport.", ru: "by + транспорт.", uz: "by + transport." },
          why: { en: "I go to school by bus. by + transport, no a or the.", ru: "I go to school by bus. by + транспорт, без артикля.", uz: "I go to school by bus. by + transport, artiklsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e3", kind: "mc", instr: CHOOSE,
          prompt: "I live very near my school, so I go ___.",
          options: ["by foot", "on foot", "with foot"], answer: 1,
          wrong: {
            0: { en: "by is for transport. Walking is the exception: on foot.", ru: "by — для транспорта. Пешком — исключение: on foot.", uz: "by — transport uchun. Piyoda — istisno: on foot." },
          },
          hint: { en: "The exception!", ru: "Исключение!", uz: "Istisno!" },
          why: { en: "Walking = on foot: I go on foot.", ru: "Пешком = on foot: I go on foot.", uz: "Piyoda = on foot: I go on foot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e4", kind: "fill",
          instr: { en: "Write the verb that means “be on time for”.", ru: "Напишите глагол со значением «успеть на».", uz: "“Ulgurmoq” ma’nosidagi fe’lni yozing." },
          prompt: "Hurry up! We need to ___ the 8:15 train.",
          answer: ["catch", "get", "take"],
          tr: { ru: "Поторопись! Нам нужно успеть на поезд в 8:15.", uz: "Shoshil! 8:15 dagi poyezdga ulgurishimiz kerak." },
          hint: { en: "The opposite of miss.", ru: "Противоположность miss.", uz: "miss ning teskarisi." },
          why: { en: "catch the train = be on time and get on it.", ru: "catch the train — успеть на поезд.", uz: "catch the train — poyezdga ulgurmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e5", kind: "fill",
          instr: { en: "Write the verb that means “be too late for”.", ru: "Напишите глагол со значением «опоздать на».", uz: "“Kechikib qolmoq” ma’nosidagi fe’lni yozing." },
          prompt: "Run! Don't ___ the bus! The next one is in forty minutes.",
          answer: ["miss"],
          tr: { ru: "Бегом! Не опоздай на автобус! Следующий через сорок минут.", uz: "Yugur! Avtobusdan qolib ketma! Keyingisi qirq daqiqadan keyin." },
          hint: { en: "The opposite of catch.", ru: "Противоположность catch.", uz: "catch ning teskarisi." },
          why: { en: "miss the bus = be late, and the bus goes without you.", ru: "miss the bus — опоздать на автобус, он уедет без вас.", uz: "miss the bus — avtobusdan qolib ketmoq, u sizsiz ketadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "The train to Samarkand leaves from ___ 2.",
          answer: ["platform"],
          tr: { ru: "Поезд до Самарканда отправляется со второй платформы.", uz: "Samarqandga poyezd 2-platformadan jo‘naydi." },
          hint: { en: "The place in a station where you wait for a train.", ru: "Место на вокзале, где ждут поезд.", uz: "Vokzalda poyezd kutiladigan joy." },
          why: { en: "Trains leave from a platform: platform 2.", ru: "Поезда отправляются с платформы: platform 2.", uz: "Poyezdlar platformadan jo‘naydi: platform 2." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e7", kind: "fix", instr: FIX,
          sentence: "We get out the bus at the next stop.", at: 2, answer: ["off"],
          hint: { en: "get on ↔ get ___", ru: "get on ↔ get ___", uz: "get on ↔ get ___" },
          why: { en: "You get off a bus, train or metro: We get off the bus at the next stop.", ru: "Из автобуса, поезда, метро выходят — get off: We get off the bus at the next stop.", uz: "Avtobus, poyezd, metrodan tushiladi — get off: We get off the bus at the next stop." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e8", kind: "fix", instr: FIX,
          sentence: "My father goes to work with car.", at: 5, answer: ["by"],
          hint: { en: "Which preposition goes with transport?", ru: "Какой предлог используется с транспортом?", uz: "Transport bilan qaysi predlog ishlatiladi?" },
          why: { en: "by + transport: My father goes to work by car.", ru: "by + транспорт: My father goes to work by car.", uz: "by + transport: My father goes to work by car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "do", "you", "get", "to", "school"], extra: ["by"],
          tr: { ru: "Как ты добираешься до школы?", uz: "Maktabga qanday borasan?" },
          hint: { en: "How + do + you + get to…? One word is extra.", ru: "How + do + you + get to…? Одно слово лишнее.", uz: "How + do + you + get to…? Bitta so‘z ortiqcha." },
          why: { en: "How do you get to school? — the answer has by: By bus.", ru: "How do you get to school? — by будет в ответе: By bus.", uz: "How do you get to school? — by javobda keladi: By bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I go to work by metro.", "She goes to school on foot.", "We go there by the taxi.", "He goes to university by foot."], answer: [0, 1],
          hint: { en: "by + transport (no the) · walking = on foot.", ru: "by + транспорт (без the) · пешком = on foot.", uz: "by + transport (the siz) · piyoda = on foot." },
          why: {
            en: "by metro and on foot are correct. “by the taxi” has an extra the; “by foot” should be on foot.",
            ru: "by metro и on foot — верно. В «by the taxi» лишний the; вместо «by foot» нужно on foot.",
            uz: "by metro va on foot — to‘g‘ri. “by the taxi” da the ortiqcha; “by foot” o‘rniga on foot kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e11", kind: "mc",
          instr: { en: "Read “The Tashkent metro” again and answer.", ru: "Перечитайте текст «The Tashkent metro» и ответьте.", uz: "“The Tashkent metro” matnini qayta o‘qing va javob bering." },
          prompt: "Why do tourists take photos in the metro?",
          options: ["The stations are beautiful.", "The trains are new.", "The tickets are cheap."], answer: 0,
          hint: { en: "Look at the sentences about lamps and walls.", ru: "Посмотрите на предложения о люстрах и стенах.", uz: "Qandil va devorlar haqidagi gaplarga qarang." },
          why: { en: "The stations have big lamps and colourful walls, and some look like a palace.", ru: "На станциях большие люстры и разноцветные стены, некоторые похожи на дворец.", uz: "Bekatlarda katta qandillar va rang-barang devorlar bor, ba’zilari saroyga o‘xshaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e12", kind: "mc",
          instr: { en: "Read “The Tashkent metro” again and answer.", ru: "Перечитайте текст «The Tashkent metro» и ответьте.", uz: "“The Tashkent metro” matnini qayta o‘qing va javob bering." },
          prompt: "Where does Aziz get off the train?",
          options: ["at Chilanzar", "at Mustaqillik Maydoni", "at the airport"], answer: 1,
          wrong: { 0: { en: "He gets ON at Chilanzar.", ru: "На Чиланзаре он садится — gets ON.", uz: "Chilonzorda u chiqadi — gets ON." } },
          hint: { en: "get on = start, get off = finish.", ru: "get on — начало поездки, get off — конец.", uz: "get on — safar boshi, get off — oxiri." },
          why: { en: "“I get on the train at Chilanzar and I get off at Mustaqillik Maydoni.”", ru: "«I get on the train at Chilanzar and I get off at Mustaqillik Maydoni» — выходит на Мустакиллик Майдони.", uz: "“I get on the train at Chilanzar and I get off at Mustaqillik Maydoni” — Mustaqillik maydonida tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e13", kind: "listen", instr: LISTEN,
          say: "The train to Bukhara leaves at ten fifteen from platform three.",
          prompt: "Which platform does the train leave from?",
          options: ["platform 3", "platform 2", "platform 13"], answer: 0,
          wrong: { 2: { en: "You heard three, not thirteen.", ru: "Прозвучало three, а не thirteen.", uz: "three eshitildi, thirteen emas." } },
          hint: { en: "Listen for the number after platform.", ru: "Слушайте число после platform.", uz: "platform dan keyingi songa quloq soling." },
          why: { en: "“…from platform three.” Ten fifteen is the time.", ru: "«…from platform three» — третья платформа. Ten fifteen — это время.", uz: "“…from platform three” — uchinchi platforma. Ten fifteen — bu vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e14", kind: "listen", instr: LISTEN,
          say: "Excuse me, which bus goes to the airport? — The number sixty-seven. The bus stop is opposite the hotel.",
          prompt: "Which bus goes to the airport?",
          options: ["number 67", "number 76", "number 17"], answer: 0,
          hint: { en: "sixty-seven = 6 + 7.", ru: "sixty-seven = 6 и 7.", uz: "sixty-seven = 6 va 7." },
          why: { en: "“The number sixty-seven” = 67.", ru: "«The number sixty-seven» — автобус 67.", uz: "“The number sixty-seven” — 67-avtobus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e15", kind: "dict", instr: DICT,
          say: "I usually go to work by metro.",
          answer: ["I usually go to work by metro."],
          hint: { en: "Seven words. by + transport.", ru: "Семь слов. by + транспорт.", uz: "Yettita so‘z. by + transport." },
          why: { en: "I usually go to work by metro. — usually before the verb, by metro with no the.", ru: "I usually go to work by metro. — usually перед глаголом, by metro без the.", uz: "I usually go to work by metro. — usually fe’ldan oldin, by metro the siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-transport-e16", kind: "mc", instr: CHOOSE,
          prompt: "You are at the station. Before you get on the train, you buy a ___.",
          options: ["platform", "ticket", "driver"], answer: 1,
          hint: { en: "It shows you paid.", ru: "Он показывает, что вы заплатили.", uz: "U to‘lov qilganingizni ko‘rsatadi." },
          why: { en: "You buy a ticket. The platform is where you wait.", ru: "Покупают билет — ticket. На платформе — platform — ждут поезд.", uz: "Chipta — ticket olinadi. Platformada — platform da poyezd kutiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then answer the question: How do you get to school or work?",
          ru: "Послушайте и повторите. Затем ответьте на вопрос: How do you get to school or work?",
          uz: "Tinglang va takrorlang. Keyin savolga javob bering: How do you get to school or work?",
        },
        lines: [
          { voice: "m", text: "How do you get to work? — I go by metro.", tr: { ru: "Как ты добираешься до работы? — На метро.", uz: "Ishga qanday borasan? — Metroda." } },
          { voice: "f", text: "I live near my school, so I go on foot.", tr: { ru: "Я живу рядом со школой, поэтому хожу пешком.", uz: "Maktabim yaqinida yashayman, shuning uchun piyoda boraman." } },
          { voice: "m2", text: "Two tickets to Samarkand, please.", tr: { ru: "Два билета до Самарканда, пожалуйста.", uz: "Samarqandga ikkita chipta, iltimos." } },
          { voice: "f2", text: "Get off the bus at the third stop.", tr: { ru: "Выходите из автобуса на третьей остановке.", uz: "Avtobusdan uchinchi bekatda tushing." } },
          { voice: "m", text: "Hurry up, or we'll miss the train!", tr: { ru: "Поторопись, а то опоздаем на поезд!", uz: "Shoshil, bo‘lmasa poyezddan qolib ketamiz!" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about how you and your family travel. How do you get to school or work? How does someone in your family travel? Do you like the metro, buses or taxis?",
          ru: "Напишите, как вы и ваша семья передвигаетесь. Как вы добираетесь до школы или работы? Как ездит кто-то из вашей семьи? Вам нравится метро, автобусы или такси?",
          uz: "Siz va oilangiz qanday yurishingiz haqida yozing. Maktab yoki ishga qanday borasiz? Oilangizdagi kimdir qanday yuradi? Sizga metro, avtobus yoki taksi yoqadimi?",
        },
        tips: [
          { en: "by + transport, but on foot.", ru: "by + транспорт, но on foot.", uz: "by + transport, lekin on foot." },
          { en: "Use get on / get off and catch / miss at least once.", ru: "Хотя бы раз используйте get on / get off и catch / miss.", uz: "Kamida bir marta get on / get off va catch / miss ishlating." },
          { en: "he / she + verb-s: My sister goes…", ru: "he / she + глагол с -s: My sister goes…", uz: "he / she + fe’l -s bilan: My sister goes…" },
        ],
        model: "I usually go to school by bus. I catch the bus at half past seven and I get off near the park. My mother goes to work by metro because it's fast. My father has a car, but he goes to the market on foot. I like the metro, but I don't like taxis.",
        modelTr: {
          ru: "Я обычно езжу в школу на автобусе. Я успеваю на автобус в половине восьмого и выхожу возле парка. Мама ездит на работу на метро, потому что оно быстрое. У папы есть машина, но на рынок он ходит пешком. Мне нравится метро, но не нравятся такси.",
          uz: "Men odatda maktabga avtobusda boraman. Yetti yarimda avtobusga ulguraman va park yonida tushaman. Onam ishga metroda boradi, chunki u tez. Dadamning mashinasi bor, lekin u bozorga piyoda boradi. Menga metro yoqadi, lekin taksi yoqmaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-transport-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I go to work by bike.", "I go to work with bike.", "I go to work by the bike."], answer: 0,
        hint: { en: "by + transport, no article.", ru: "by + транспорт, без артикля.", uz: "by + transport, artiklsiz." },
        why: { en: "by bike — by + transport, no a or the.", ru: "by bike — by + транспорт, без a и the.", uz: "by bike — by + transport, a ham, the ham yo‘q." },
      },
      {
        id: "a1-transport-q2", kind: "fill",
        instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
        prompt: "Hurry! The train leaves in two minutes. Don't ___ it!",
        answer: ["miss"],
        tr: { ru: "Быстрее! Поезд отправляется через две минуты. Не опоздай на него!", uz: "Tezroq! Poyezd ikki daqiqadan keyin jo‘naydi. Undan qolib ketma!" },
        hint: { en: "be too late for", ru: "опоздать на", uz: "kechikib qolmoq" },
        why: { en: "miss the train = be too late for it.", ru: "miss the train — опоздать на поезд.", uz: "miss the train — poyezddan qolib ketmoq." },
      },
      {
        id: "a1-transport-q3", kind: "fix", instr: FIX,
        sentence: "I go to the university by foot.", at: 5, answer: ["on"],
        hint: { en: "Walking is the exception.", ru: "Пешком — исключение.", uz: "Piyoda — istisno." },
        why: { en: "on foot, not by foot.", ru: "on foot, а не by foot.", uz: "on foot, by foot emas." },
      },
      {
        id: "a1-transport-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "do", "I", "get", "off"], extra: ["does"],
        tr: { ru: "Где мне выходить?", uz: "Qayerda tushishim kerak?" },
        hint: { en: "Where + do + I + get off? One word is extra.", ru: "Where + do + I + get off? Одно слово лишнее.", uz: "Where + do + I + get off? Bitta so‘z ortiqcha." },
        why: { en: "Where do I get off? — get off = leave the bus or train.", ru: "Where do I get off? — get off = выйти из автобуса или поезда.", uz: "Where do I get off? — get off = avtobus yoki poyezddan tushish." },
      },
      {
        id: "a1-transport-q5", kind: "listen", instr: LISTEN,
        say: "The next train to Samarkand leaves at nine o'clock from platform four.",
        prompt: "What time does the train leave?",
        options: ["at nine o'clock", "at four o'clock", "at five o'clock"], answer: 0,
        wrong: { 1: { en: "Four is the platform, not the time.", ru: "Четыре — это платформа, а не время.", uz: "To‘rt — bu platforma, vaqt emas." } },
        hint: { en: "Listen for at + time.", ru: "Слушайте at + время.", uz: "at + vaqt ga quloq soling." },
        why: { en: "“…leaves at nine o'clock from platform four.”", ru: "«…leaves at nine o'clock from platform four» — в девять, с четвёртой платформы.", uz: "“…leaves at nine o'clock from platform four” — soat to‘qqizda, 4-platformadan." },
      },
    ],
  },
  {
    id: "a1-imper", level: "a1", unit: "a1-u7", title: "Instructions and imperatives",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to give and understand instructions (Open… / Don't…), make suggestions with Let's…, and read signs and simple recipes.",
      ru: "Вы сможете давать и понимать указания (Open… / Don't…), предлагать что-то с помощью Let's…, а также читать вывески и простые рецепты.",
      uz: "Siz ko‘rsatmalar bera olasiz va tushuna olasiz (Open… / Don't…), Let's… bilan taklif qila olasiz hamda yozuvlar va oddiy retseptlarni o‘qiy olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Open the door. Don't run.", ru: "Open the door. Don't run.", uz: "Open the door. Don't run." },
        body: {
          en: "An imperative tells someone what to do. It is the easiest form in English: just the verb, with no subject (no you) and no -s: Open the window. Sit down. Turn left. For the negative, put Don't (= do not) before the verb: Don't run. Don't touch. With adjectives, use be: Be careful! Don't be late! Add please at the start or at the end to sound polite: Please sit down. / Sit down, please. Always and never can start the sentence: Always wash your hands. Never open the door to strangers. Never is already negative, so we don't add don't.",
          ru: "Повелительное наклонение говорит человеку, что делать. Это самая простая форма в английском: только глагол, без подлежащего (без you) и без -s: Open the window (Откройте окно). Sit down (Садитесь). Turn left (Поверните налево). Для отрицания ставим Don't (= do not) перед глаголом: Don't run (Не бегайте). Don't touch (Не трогайте). С прилагательными нужен be: Be careful! (Будь осторожен!) Don't be late! (Не опаздывай!) Чтобы звучать вежливо, добавьте please в начале или в конце: Please sit down. / Sit down, please. Always и never могут стоять в начале: Always wash your hands (Всегда мойте руки). Never open the door to strangers (Никогда не открывайте дверь незнакомым). Never уже отрицание, поэтому don't не добавляем.",
          uz: "Buyruq mayli kimgadir nima qilish kerakligini aytadi. Bu ingliz tilidagi eng oson shakl: faqat fe’l, egasiz (you siz) va -s siz: Open the window (Derazani oching). Sit down (O‘tiring). Turn left (Chapga buriling). Inkor uchun fe’ldan oldin Don't (= do not) qo‘yiladi: Don't run (Yugurmang). Don't touch (Tegmang). Sifatlar bilan be ishlatiladi: Be careful! (Ehtiyot bo‘l!) Don't be late! (Kechikma!) Xushmuomala bo‘lish uchun please ni boshida yoki oxirida qo‘shing: Please sit down. / Sit down, please. Always va never gap boshida kela oladi: Always wash your hands (Qo‘lingizni doim yuving). Never open the door to strangers (Notanishlarga hech qachon eshikni ochmang). Never o‘zi inkor, shuning uchun don't qo‘shilmaydi.",
        },
        rules: [
          { en: "+ verb: Close the door. · Be quiet.", ru: "+ глагол: Close the door. · Be quiet.", uz: "+ fe’l: Close the door. · Be quiet." },
          { en: "− Don't + verb: Don't close the door. · Don't be late.", ru: "− Don't + глагол: Don't close the door. · Don't be late.", uz: "− Don't + fe’l: Don't close the door. · Don't be late." },
          { en: "Polite: Please + verb… / verb…, please.", ru: "Вежливо: Please + глагол… / глагол…, please.", uz: "Xushmuomala: Please + fe’l… / fe’l…, please." },
          { en: "Always + verb · Never + verb (NOT Never don't…).", ru: "Always + глагол · Never + глагол (НЕ Never don't…).", uz: "Always + fe’l · Never + fe’l (Never don't… — XATO)." },
          { en: "Don't add you, to or -s: NOT You open…, Don't to run, Opens the door.", ru: "Не добавляйте you, to или -s: НЕ You open…, Don't to run, Opens the door.", uz: "you, to yoki -s qo‘shmang: You open…, Don't to run, Opens the door — XATO." },
        ],
        pattern: "Verb … ! · Don't + verb … ! · Please + verb … · Never + verb …",
      },
      {
        t: "explain",
        head: { en: "Let's… and where we see imperatives", ru: "Let's… и где мы встречаем повелительное наклонение", uz: "Let's… va buyruq mayli qayerda uchraydi" },
        body: {
          en: "Use Let's + verb to suggest doing something together (you and me): Let's go to the park. Let's take the metro. Let's = let us, but we almost always say Let's. Answer with Good idea! or OK! Imperatives are everywhere in town: on signs (Push, Pull, Keep quiet, Don't walk on the grass), in recipes (Boil the water. Add salt. Mix.), in directions (Turn right) and in announcements (Please stand away from the doors). Be careful: to an adult you don't know, a bare imperative can sound rude. Add please, or ask Can you…, please?",
          ru: "Let's + глагол — предложение сделать что-то вместе (ты и я): Let's go to the park (Пойдём в парк). Let's take the metro (Давай поедем на метро). Let's = let us, но почти всегда говорят Let's. Ответ: Good idea! (Хорошая идея!) или OK! Повелительное наклонение повсюду в городе: на вывесках (Push — «От себя», Pull — «К себе», Keep quiet — «Соблюдайте тишину», Don't walk on the grass — «По газонам не ходить»), в рецептах (Boil the water. Add salt. Mix.), в указаниях дороги (Turn right) и в объявлениях (Please stand away from the doors). Осторожно: незнакомому взрослому голый императив может показаться грубым. Добавьте please или спросите Can you…, please?",
          uz: "Let's + fe’l — biror ishni birga (sen va men) qilishni taklif qilish: Let's go to the park (Parkka boraylik). Let's take the metro (Metroda boraylik). Let's = let us, lekin deyarli doim Let's deyiladi. Javob: Good idea! (Yaxshi fikr!) yoki OK! Shaharda buyruq mayli hamma joyda: yozuvlarda (Push — «Itaring», Pull — «Torting», Keep quiet — «Jim bo‘ling», Don't walk on the grass — «Maysaga kirmang»), retseptlarda (Boil the water. Add salt. Mix.), yo‘l ko‘rsatishda (Turn right) va e’lonlarda (Please stand away from the doors). Ehtiyot bo‘ling: notanish kattalarga faqat buyruq shakli qo‘pol eshitilishi mumkin. please qo‘shing yoki Can you…, please? deb so‘rang.",
        },
        rules: [
          { en: "Let's + verb: Let's go! Let's have lunch. (NOT Let's to go, NOT Let's going.)", ru: "Let's + глагол: Let's go! Let's have lunch. (НЕ Let's to go, НЕ Let's going.)", uz: "Let's + fe’l: Let's go! Let's have lunch. (Let's to go, Let's going — XATO.)" },
          { en: "Signs: Push · Pull · Keep quiet · Don't touch · Wait here", ru: "Вывески: Push · Pull · Keep quiet · Don't touch · Wait here", uz: "Yozuvlar: Push · Pull · Keep quiet · Don't touch · Wait here" },
          { en: "Recipes: Boil… · Cut… · Add… · Mix… · Pour…", ru: "Рецепты: Boil… (вскипятите) · Cut… (нарежьте) · Add… (добавьте) · Mix… (перемешайте) · Pour… (налейте)", uz: "Retseptlar: Boil… (qaynating) · Cut… (to‘g‘rang) · Add… (qo‘shing) · Mix… (aralashtiring) · Pour… (quying)" },
        ],
        pattern: "Let's + verb … → Good idea! / OK!",
      },
      {
        t: "examples",
        items: [
          { en: "Open your books at page ten.", tr: { ru: "Откройте учебники на странице десять.", uz: "Kitoblaringizni o‘ninchi betdan oching." }, hl: "Open" },
          { en: "Please sit down.", tr: { ru: "Садитесь, пожалуйста.", uz: "Iltimos, o‘tiring." }, hl: "Please sit down" },
          { en: "Don't run in the corridor!", tr: { ru: "Не бегайте по коридору!", uz: "Yo‘lakda yugurmang!" }, hl: "Don't run" },
          {
            en: "Be careful! The floor is wet.", tr: { ru: "Осторожно! Пол мокрый.", uz: "Ehtiyot bo‘ling! Pol ho‘l." }, hl: "Be careful",
            note: { en: "With adjectives (careful, quiet, late) use be / don't be.", ru: "С прилагательными (careful, quiet, late) нужен be / don't be.", uz: "Sifatlar (careful, quiet, late) bilan be / don't be ishlatiladi." },
          },
          { en: "Don't be late for the train.", tr: { ru: "Не опоздай на поезд.", uz: "Poyezdga kechikma." }, hl: "Don't be late" },
          { en: "Always wear a helmet on your bike.", tr: { ru: "Всегда надевай шлем на велосипеде.", uz: "Velosipedda doim dubulg‘a kiy." }, hl: "Always wear" },
          {
            en: "Never cross the road on a red light.", tr: { ru: "Никогда не переходи дорогу на красный свет.", uz: "Hech qachon qizil chiroqda yo‘ldan o‘tma." }, hl: "Never cross",
            note: { en: "Never + verb. No don't!", ru: "Never + глагол. Без don't!", uz: "Never + fe’l. don't siz!" },
          },
          { en: "Let's take the metro. It's faster.", tr: { ru: "Давай поедем на метро. Так быстрее.", uz: "Metroda boraylik. Tezroq." }, hl: "Let's take" },
          { en: "Let's meet at the bus stop at six. — Good idea!", tr: { ru: "Давай встретимся на остановке в шесть. — Хорошая идея!", uz: "Soat oltida bekatda uchrashaylik. — Yaxshi fikr!" }, hl: "Let's meet" },
          { en: "Cut the carrots and add them to the rice.", tr: { ru: "Нарежьте морковь и добавьте её в рис.", uz: "Sabzini to‘g‘rang va guruchga qo‘shing." }, hl: "Cut" },
          { en: "Push the door to open it.", tr: { ru: "Толкните дверь, чтобы открыть её.", uz: "Eshikni ochish uchun uni itaring." }, hl: "Push" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "push", ipa: "/pʊʃ/", pos: "verb", def: { en: "to move something away from you with your hands", ru: "двигать что-то от себя руками", uz: "biror narsani qo‘l bilan o‘zingizdan nariga surmoq" }, tr: { ru: "толкать, «от себя»", uz: "itarmoq" }, ex: "Push the door, don't pull it.", exTr: { ru: "Толкайте дверь, не тяните её.", uz: "Eshikni itaring, tortmang." } },
          { w: "pull", ipa: "/pʊl/", pos: "verb", def: { en: "to move something towards you", ru: "тянуть что-то к себе", uz: "biror narsani o‘zingizga tortmoq" }, tr: { ru: "тянуть, «к себе»", uz: "tortmoq" }, ex: "Pull the door to open it.", exTr: { ru: "Потяните дверь, чтобы открыть.", uz: "Ochish uchun eshikni torting." } },
          { w: "wait", ipa: "/weɪt/", pos: "verb", def: { en: "to stay in a place until something happens", ru: "оставаться на месте, пока что-то не произойдёт", uz: "biror narsa bo‘lguncha bir joyda turmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "Please wait here.", exTr: { ru: "Пожалуйста, подождите здесь.", uz: "Iltimos, shu yerda kuting." } },
          { w: "touch", ipa: "/tʌtʃ/", pos: "verb", def: { en: "to put your hand on something", ru: "положить руку на что-то, дотронуться", uz: "biror narsaga qo‘l tekkizmoq" }, tr: { ru: "трогать", uz: "tegmoq" }, ex: "Don't touch the paintings.", exTr: { ru: "Не трогайте картины.", uz: "Rasmlarga tegmang." } },
          { w: "careful", ipa: "/ˈkeə.fəl/", pos: "adjective", def: { en: "thinking about danger and trying not to make mistakes", ru: "думающий об опасности, внимательный", uz: "xavf haqida o‘ylaydigan, e’tiborli" }, tr: { ru: "осторожный", uz: "ehtiyotkor" }, ex: "Be careful with that knife!", exTr: { ru: "Осторожно с этим ножом!", uz: "O‘sha pichoq bilan ehtiyot bo‘l!" } },
          { w: "quiet", ipa: "/ˈkwaɪ.ət/", pos: "adjective", def: { en: "making very little or no noise", ru: "тихий, почти без шума", uz: "deyarli shovqinsiz, jim" }, tr: { ru: "тихий", uz: "jim, tinch" }, ex: "Be quiet, please. The baby is sleeping.", exTr: { ru: "Тише, пожалуйста. Малыш спит.", uz: "Iltimos, jim bo‘ling. Chaqaloq uxlayapti." } },
          { w: "boil", ipa: "/bɔɪl/", pos: "verb", def: { en: "to make water very hot, until it bubbles", ru: "нагревать воду, пока она не закипит", uz: "suvni qaynaguncha isitmoq" }, tr: { ru: "кипятить, варить", uz: "qaynatmoq" }, ex: "Boil the water for the tea.", exTr: { ru: "Вскипятите воду для чая.", uz: "Choy uchun suv qaynating." } },
          { w: "pour", ipa: "/pɔː/", pos: "verb", def: { en: "to make a liquid go from one thing into another", ru: "переливать жидкость из одного в другое", uz: "suyuqlikni bir idishdan boshqasiga quymoq" }, tr: { ru: "наливать", uz: "quymoq" }, ex: "Pour the tea into the cup.", exTr: { ru: "Налейте чай в чашку.", uz: "Choyni piyolaga quying." } },
          { w: "add", ipa: "/æd/", pos: "verb", def: { en: "to put one thing with another", ru: "положить одно к другому, добавить", uz: "bir narsani boshqasiga qo‘shmoq" }, tr: { ru: "добавлять", uz: "qo‘shmoq" }, ex: "Add some salt to the soup.", exTr: { ru: "Добавьте немного соли в суп.", uz: "Sho‘rvaga ozgina tuz qo‘shing." } },
          { w: "mix", ipa: "/mɪks/", pos: "verb", def: { en: "to put things together and move them around with a spoon", ru: "соединить продукты и перемешать ложкой", uz: "narsalarni birga qo‘yib, qoshiq bilan aralashtirmoq" }, tr: { ru: "смешивать, перемешивать", uz: "aralashtirmoq" }, ex: "Mix the eggs and the milk.", exTr: { ru: "Смешайте яйца и молоко.", uz: "Tuxum bilan sutni aralashtiring." } },
          { w: "cut", ipa: "/kʌt/", pos: "verb", def: { en: "to make something into pieces with a knife", ru: "разделить на куски ножом", uz: "pichoq bilan bo‘laklarga bo‘lmoq" }, tr: { ru: "резать", uz: "kesmoq, to‘g‘ramoq" }, ex: "Cut the onions into small pieces.", exTr: { ru: "Нарежьте лук мелкими кусочками.", uz: "Piyozni mayda qilib to‘g‘rang." } },
          { w: "let's", ipa: "/lets/", pos: "phrase", def: { en: "let us: used to suggest doing something together", ru: "давай(те): предложение сделать что-то вместе", uz: "keling, …-aylik: birga biror ish qilishni taklif qilish" }, tr: { ru: "давай(те)", uz: "keling, …-aylik" }, ex: "Let's go home. It's late.", exTr: { ru: "Пойдём домой. Уже поздно.", uz: "Uyga ketaylik. Kech bo‘ldi." } },
        ],
      },
      {
        t: "reading",
        title: "Green tea, the Uzbek way",
        text: "Do you want to make green tea like an Uzbek grandmother? It's easy. First, boil some fresh water. Then put two small spoons of green tea in a teapot. Pour the hot water into the teapot, but don't fill it to the top. Close the lid and wait for three or four minutes. Now pour some tea into a bowl, called a piyola, and pour it back into the teapot. Do this three times. In Uzbek this is called qaytarish, and it makes the tea strong. Don't add sugar. Eat sweets or dried fruit with your tea. And remember: always pour only a little tea for your guest — half a bowl is polite. Your guest can ask for more. Enjoy your tea!",
        tr: {
          ru: "Хотите заварить зелёный чай, как узбекская бабушка? Это просто. Сначала вскипятите свежую воду. Потом положите две маленькие ложки зелёного чая в чайник. Налейте горячую воду в чайник, но не до самого верха. Закройте крышку и подождите три-четыре минуты. Теперь налейте немного чая в пиалу и вылейте обратно в чайник. Сделайте так три раза. По-узбекски это называется «кайтариш», и от этого чай становится крепким. Не добавляйте сахар. Ешьте с чаем сладости или сухофрукты. И помните: гостю всегда наливайте немного чая — полпиалы считается вежливым. Гость может попросить ещё. Приятного чаепития!",
          uz: "O‘zbek buvisidek ko‘k choy damlamoqchimisiz? Bu oson. Avval toza suv qaynating. Keyin choynakka ikki kichik qoshiq ko‘k choy soling. Issiq suvni choynakka quying, lekin to‘ldirib yubormang. Qopqog‘ini yoping va uch-to‘rt daqiqa kuting. Endi piyolaga ozgina choy quying va uni qaytadan choynakka quying. Buni uch marta qiling. Buni o‘zbekchada qaytarish deyiladi, u choyni quyuq qiladi. Shakar qo‘shmang. Choy bilan shirinlik yoki quruq meva yeng. Va esda tuting: mehmonga doim ozgina choy quying — yarim piyola quyish odobdan. Mehmon yana so‘rashi mumkin. Choyingiz yoqimli bo‘lsin!",
        },
        note: {
          en: "Find all the imperatives: boil, put, pour, don't fill, close, wait, do, don't add, eat, remember, enjoy.",
          ru: "Найдите все глаголы в повелительном наклонении: boil, put, pour, don't fill, close, wait, do, don't add, eat, remember, enjoy.",
          uz: "Buyruq maylidagi barcha fe’llarni toping: boil, put, pour, don't fill, close, wait, do, don't add, eat, remember, enjoy.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Not touch the paintings!", right: "Don't touch the paintings!",
            why: { en: "The negative imperative is Don't + verb, not Not + verb (Russian «Не трогайте» / Uzbek “Tegmang” have no do).", ru: "Отрицательная форма — Don't + глагол, а не Not + глагол. В русском «Не трогайте» нет do, а в английском он нужен.", uz: "Inkor buyruq — Don't + fe’l, Not + fe’l emas. O‘zbekcha “Tegmang” da do yo‘q, inglizchada esa kerak." },
          },
          {
            wrong: "Don't to run in the library.", right: "Don't run in the library.",
            why: { en: "No to after Don't: Don't + verb.", ru: "После Don't не нужна частица to: Don't + глагол.", uz: "Don't dan keyin to kerak emas: Don't + fe’l." },
          },
          {
            wrong: "Never don't cross on a red light.", right: "Never cross on a red light.",
            why: { en: "Never is already negative. One negative is enough in English (Russian «никогда не» uses two!).", ru: "Never — уже отрицание. В английском достаточно одного (в русском «никогда не» их два!).", uz: "Never — o‘zi inkor. Ingliz tilida bitta inkor yetarli (o‘zbekcha “hech qachon o‘tma” da ikkita!)." },
          },
          {
            wrong: "Don't late!", right: "Don't be late!",
            why: { en: "late is an adjective, not a verb, so it needs be: Don't be late! Be careful!", ru: "late — прилагательное, а не глагол, поэтому нужно be: Don't be late! Be careful!", uz: "late — sifat, fe’l emas, shuning uchun be kerak: Don't be late! Be careful!" },
          },
          {
            wrong: "Let's to go to the park!", right: "Let's go to the park!",
            why: { en: "Let's + verb, with no to.", ru: "Let's + глагол, без to.", uz: "Let's + fe’l, to siz." },
          },
          {
            wrong: "Please, opens the window.", right: "Please open the window.",
            why: { en: "The imperative never takes -s. It is always the base verb.", ru: "Повелительное наклонение никогда не получает -s. Это всегда начальная форма глагола.", uz: "Buyruq mayli hech qachon -s olmaydi. Bu doim fe’lning asosiy shakli." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ the door, please. It's cold.",
          options: ["Close", "Closes", "To close"], answer: 0,
          wrong: {
            1: { en: "The imperative has no -s.", ru: "В повелительном наклонении нет -s.", uz: "Buyruq maylida -s yo‘q." },
            2: { en: "No to — just the verb.", ru: "Без to — только глагол.", uz: "to siz — faqat fe’l." },
          },
          hint: { en: "Just the verb.", ru: "Только глагол.", uz: "Faqat fe’l." },
          why: { en: "Imperative = base verb: Close the door, please.", ru: "Повелительное наклонение = начальная форма: Close the door, please.", uz: "Buyruq mayli = asosiy shakl: Close the door, please." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e2", kind: "mc", instr: CHOOSE,
          prompt: "In the museum: “___ touch the paintings!”",
          options: ["No", "Not", "Don't"], answer: 2,
          wrong: {
            0: { en: "No + noun is for signs (No smoking). Before a verb use Don't.", ru: "No + существительное — для табличек (No smoking). Перед глаголом — Don't.", uz: "No + ot — yozuvlar uchun (No smoking). Fe’ldan oldin — Don't." },
            1: { en: "Not alone can't start an instruction. Use Don't.", ru: "Одно Not не начинает указание. Нужно Don't.", uz: "Yolg‘iz Not ko‘rsatmani boshlay olmaydi. Don't kerak." },
          },
          hint: { en: "Negative imperative = ? + verb", ru: "Отрицательный императив = ? + глагол", uz: "Inkor buyruq = ? + fe’l" },
          why: { en: "Don't + verb: Don't touch the paintings!", ru: "Don't + глагол: Don't touch the paintings!", uz: "Don't + fe’l: Don't touch the paintings!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e3", kind: "fill",
          instr: { en: "Write the negative word.", ru: "Впишите отрицание.", uz: "Inkor so‘zni yozing." },
          prompt: "___ run in the library! People are reading.",
          answer: ["Don't", "Do not", "Never"],
          tr: { ru: "Не бегайте в библиотеке! Люди читают.", uz: "Kutubxonada yugurmang! Odamlar kitob o‘qiyapti." },
          hint: { en: "Do + not = ?", ru: "Do + not = ?", uz: "Do + not = ?" },
          why: { en: "Don't run — a negative instruction.", ru: "Don't run — запрет, отрицательное указание.", uz: "Don't run — taqiq, inkor ko‘rsatma." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e4", kind: "fill",
          instr: { en: "Write the word for a suggestion (you and me).", ru: "Впишите слово для предложения (ты и я).", uz: "Taklif uchun so‘z yozing (sen va men)." },
          prompt: "It's a nice day. ___ go to the park!",
          answer: ["Let's", "Let us"],
          tr: { ru: "Хороший день. Пойдём в парк!", uz: "Bugun havo yaxshi. Parkka boraylik!" },
          hint: { en: "let + us", ru: "let + us", uz: "let + us" },
          why: { en: "Let's + verb = a suggestion for us both: Let's go to the park!", ru: "Let's + глагол — предложение для нас обоих: Let's go to the park!", uz: "Let's + fe’l — ikkalamiz uchun taklif: Let's go to the park!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e5", kind: "match",
          instr: { en: "Match each sign with its meaning.", ru: "Соедините табличку с её значением.", uz: "Har bir yozuvni ma’nosi bilan moslang." },
          pairs: [
            { en: "PUSH", m: { en: "move the door away from you", ru: "толкайте дверь от себя", uz: "eshikni o‘zingizdan nariga itaring" } },
            { en: "PULL", m: { en: "move the door towards you", ru: "тяните дверь к себе", uz: "eshikni o‘zingizga torting" } },
            { en: "KEEP QUIET", m: { en: "don't make noise", ru: "не шумите", uz: "shovqin qilmang" } },
            { en: "DON'T WALK ON THE GRASS", m: { en: "stay on the path", ru: "ходите только по дорожке", uz: "faqat yo‘lakdan yuring" } },
            { en: "WAIT HERE", m: { en: "stop and stay until it's your turn", ru: "остановитесь и ждите своей очереди", uz: "to‘xtang va navbatingiz kelguncha turing" } },
          ],
          hint: { en: "push → away · pull → towards you", ru: "push → от себя · pull → к себе", uz: "push → nariga · pull → o‘zingizga" },
          why: { en: "Signs use imperatives: push, pull, keep quiet, don't walk, wait.", ru: "На табличках используется повелительное наклонение: push, pull, keep quiet, don't walk, wait.", uz: "Yozuvlarda buyruq mayli ishlatiladi: push, pull, keep quiet, don't walk, wait." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e6", kind: "order", instr: ORDER,
          words: ["Don't", "touch", "the", "hot", "pan"], extra: ["not"],
          tr: { ru: "Не трогай горячую сковородку.", uz: "Issiq tovaga tegma." },
          hint: { en: "Don't + verb + object. One word is extra.", ru: "Don't + глагол + предмет. Одно слово лишнее.", uz: "Don't + fe’l + narsa. Bitta so‘z ortiqcha." },
          why: { en: "Don't touch the hot pan. — Don't already contains not.", ru: "Don't touch the hot pan. — not уже есть внутри Don't.", uz: "Don't touch the hot pan. — not allaqachon Don't ichida bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e7", kind: "order", instr: ORDER,
          words: ["Let's", "take", "a", "taxi"], extra: ["to"],
          tr: { ru: "Давай возьмём такси.", uz: "Taksi olaylik." },
          hint: { en: "Let's + verb. One word is extra.", ru: "Let's + глагол. Одно слово лишнее.", uz: "Let's + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "Let's take a taxi. — no to after Let's.", ru: "Let's take a taxi. — после Let's не нужно to.", uz: "Let's take a taxi. — Let's dan keyin to kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e8", kind: "fix", instr: FIX,
          sentence: "Not touch the hot pan!", at: 0, answer: ["Don't", "Never"],
          hint: { en: "How does a negative instruction start?", ru: "С чего начинается запрет?", uz: "Taqiq nimadan boshlanadi?" },
          why: { en: "Don't touch the hot pan! (Never touch… is also correct.)", ru: "Don't touch the hot pan! (Never touch… тоже верно.)", uz: "Don't touch the hot pan! (Never touch… ham to‘g‘ri.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e9", kind: "fix", instr: FIX,
          sentence: "Please sits down and open your books.", at: 1, answer: ["sit"],
          hint: { en: "Imperatives never have -s.", ru: "У императива никогда нет -s.", uz: "Buyruq maylida hech qachon -s bo‘lmaydi." },
          why: { en: "Please sit down — base verb, like open.", ru: "Please sit down — начальная форма, как и open.", uz: "Please sit down — asosiy shakl, open kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e10", kind: "fix", instr: FIX,
          sentence: "Let's goes to the cinema tonight.", at: 1, answer: ["go"],
          hint: { en: "Let's + base verb.", ru: "Let's + начальная форма глагола.", uz: "Let's + fe’lning asosiy shakli." },
          why: { en: "Let's go — after Let's, the verb has no -s.", ru: "Let's go — после Let's глагол без -s.", uz: "Let's go — Let's dan keyin fe’l -s siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which instructions are correct?",
          options: ["Always wash your hands before dinner.", "Don't be sad.", "Don't late for school.", "Never to swim here alone."], answer: [0, 1],
          hint: { en: "Adjectives need be. No to after Never.", ru: "С прилагательными нужен be. После Never нет to.", uz: "Sifatlarga be kerak. Never dan keyin to yo‘q." },
          why: {
            en: "Always wash… and Don't be sad are correct. “Don't late” needs be: Don't be late. “Never to swim” — no to: Never swim here alone.",
            ru: "Always wash… и Don't be sad — верно. В «Don't late» нужен be: Don't be late. В «Never to swim» лишнее to: Never swim here alone.",
            uz: "Always wash… va Don't be sad — to‘g‘ri. “Don't late” da be kerak: Don't be late. “Never to swim” da to ortiqcha: Never swim here alone.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e12", kind: "mc",
          instr: { en: "Read “Green tea, the Uzbek way” again and answer.", ru: "Перечитайте текст «Green tea, the Uzbek way» и ответьте.", uz: "“Green tea, the Uzbek way” matnini qayta o‘qing va javob bering." },
          prompt: "How many times do you pour the tea into the bowl and back?",
          options: ["two times", "three times", "four times"], answer: 1,
          wrong: { 2: { en: "Four is the number of minutes you wait (three or four).", ru: "Четыре — это минуты ожидания (три-четыре).", uz: "To‘rt — kutish daqiqalari (uch-to‘rt)." } },
          hint: { en: "Find “Do this … times.”", ru: "Найдите «Do this … times».", uz: "“Do this … times” ni toping." },
          why: { en: "“Do this three times.” It is called qaytarish.", ru: "«Do this three times» — три раза. Это называется «кайтариш».", uz: "“Do this three times” — uch marta. Bu qaytarish deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e13", kind: "mc",
          instr: { en: "Read “Green tea, the Uzbek way” again and answer.", ru: "Перечитайте текст «Green tea, the Uzbek way» и ответьте.", uz: "“Green tea, the Uzbek way” matnini qayta o‘qing va javob bering." },
          prompt: "Which instruction is in the text?",
          options: ["Don't add sugar.", "Fill the teapot to the top.", "Pour a full bowl for your guest."], answer: 0,
          wrong: {
            1: { en: "The text says: don't fill it to the top.", ru: "В тексте: don't fill it to the top — не до верха.", uz: "Matnda: don't fill it to the top — to‘ldirmang." },
            2: { en: "The text says half a bowl is polite.", ru: "В тексте: вежливо наливать полпиалы.", uz: "Matnda: yarim piyola quyish odobdan." },
          },
          hint: { en: "Look for the negative instructions.", ru: "Ищите отрицательные указания.", uz: "Inkor ko‘rsatmalarni qidiring." },
          why: { en: "“Don't add sugar. Eat sweets or dried fruit with your tea.”", ru: "«Don't add sugar» — сахар не добавляют, едят сладости.", uz: "“Don't add sugar” — shakar qo‘shilmaydi, shirinlik yeyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e14", kind: "listen", instr: LISTEN,
          say: "Please don't use your phone in the cinema, and always keep your ticket.",
          prompt: "What should you always do?",
          options: ["keep your ticket", "use your phone", "buy a new ticket"], answer: 0,
          wrong: { 1: { en: "He says don't use your phone.", ru: "Он говорит don't use your phone — не пользуйтесь.", uz: "U don't use your phone deydi — ishlatmang." } },
          hint: { en: "Listen for always.", ru: "Слушайте always.", uz: "always ga quloq soling." },
          why: { en: "“…and always keep your ticket.”", ru: "«…and always keep your ticket» — всегда сохраняйте билет.", uz: "“…and always keep your ticket” — chiptangizni doim saqlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e15", kind: "dict", instr: DICT,
          say: "Turn off the light and close the door, please.",
          answer: ["Turn off the light and close the door, please.", "Turn off the light and close the door please"],
          hint: { en: "Two instructions joined by and, then please.", ru: "Два указания через and, потом please.", uz: "and bilan ulangan ikki ko‘rsatma, keyin please." },
          why: { en: "Turn off the light and close the door, please. — two imperatives.", ru: "Turn off the light and close the door, please. — два глагола в повелительном наклонении.", uz: "Turn off the light and close the door, please. — buyruq maylidagi ikki fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-imper-e16", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a suggestion for you AND your friend?",
          options: ["Let's go to the park.", "Go to the park.", "Don't go to the park."], answer: 0,
          hint: { en: "let + us = you and me.", ru: "let + us = ты и я.", uz: "let + us = sen va men." },
          why: { en: "Let's… = we do it together. Go… and Don't go… are instructions for another person.", ru: "Let's… — делаем вместе. Go… и Don't go… — указания другому человеку.", uz: "Let's… — birga qilamiz. Go… va Don't go… — boshqa odamga ko‘rsatma." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "You are a guide in a museum. Listen and repeat the instructions. Then give two of your own instructions for your school or home.",
          ru: "Вы — экскурсовод в музее. Послушайте и повторите указания. Затем придумайте два своих указания для школы или дома.",
          uz: "Siz muzeyda gidsiz. Ko‘rsatmalarni tinglang va takrorlang. Keyin maktabingiz yoki uyingiz uchun o‘zingiz ikkita ko‘rsatma o‘ylab toping.",
        },
        lines: [
          { voice: "m2", text: "Welcome! Please stay together.", tr: { ru: "Добро пожаловать! Пожалуйста, держитесь вместе.", uz: "Xush kelibsiz! Iltimos, birga yuring." } },
          { voice: "m2", text: "Don't touch the paintings.", tr: { ru: "Не трогайте картины.", uz: "Rasmlarga tegmang." } },
          { voice: "f", text: "Be quiet in this room, please.", tr: { ru: "В этом зале, пожалуйста, тише.", uz: "Iltimos, bu xonada jim bo‘ling." } },
          { voice: "m2", text: "Never take photos with a flash.", tr: { ru: "Никогда не фотографируйте со вспышкой.", uz: "Hech qachon chaqnoq bilan suratga olmang." } },
          { voice: "f", text: "Let's go to the next room.", tr: { ru: "Пойдёмте в следующий зал.", uz: "Keyingi xonaga o‘taylik." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write instructions for something you know how to do: a simple recipe, or rules for your classroom or a park. Use at least two positive imperatives, two with Don't, and one with Always or Never.",
          ru: "Напишите инструкцию для того, что вы умеете делать: простой рецепт или правила для класса или парка. Используйте не меньше двух утвердительных императивов, двух с Don't и одного с Always или Never.",
          uz: "O‘zingiz qila oladigan biror ish uchun ko‘rsatma yozing: oddiy retsept yoki sinf yoki park qoidalari. Kamida ikkita bo‘lishli buyruq, ikkita Don't bilan va bittasini Always yoki Never bilan ishlating.",
        },
        tips: [
          { en: "Start each step with the verb: Cut… Add… Mix…", ru: "Начинайте каждый шаг с глагола: Cut… Add… Mix…", uz: "Har bir qadamni fe’l bilan boshlang: Cut… Add… Mix…" },
          { en: "Use first, then, after that to show the order.", ru: "Используйте first, then, after that, чтобы показать порядок.", uz: "Tartibni ko‘rsatish uchun first, then, after that dan foydalaning." },
          { en: "Don't + verb; with adjectives: Don't be…", ru: "Don't + глагол; с прилагательными: Don't be…", uz: "Don't + fe’l; sifatlar bilan: Don't be…" },
        ],
        model: "How to make a fruit salad. First, wash two apples, a banana and some grapes. Always wash your hands too! Then cut the fruit into small pieces. Be careful with the knife. Don't use old bananas. Put everything in a big bowl and add some honey. Mix it, but don't mix too much. Enjoy!",
        modelTr: {
          ru: "Как приготовить фруктовый салат. Сначала помойте два яблока, банан и немного винограда. И всегда мойте руки! Потом нарежьте фрукты маленькими кусочками. Осторожно с ножом. Не берите старые бананы. Положите всё в большую миску и добавьте немного мёда. Перемешайте, но не слишком сильно. Приятного аппетита!",
          uz: "Meva salatini qanday tayyorlash kerak. Avval ikkita olma, bitta banan va ozgina uzumni yuving. Qo‘lingizni ham doim yuving! Keyin mevalarni mayda bo‘laklarga to‘g‘rang. Pichoq bilan ehtiyot bo‘ling. Eski bananni ishlatmang. Hammasini katta idishga soling va ozgina asal qo‘shing. Aralashtiring, lekin juda ko‘p aralashtirmang. Yoqimli ishtaha!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-imper-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ careful! The road is very busy.",
        options: ["Be", "Are", "Is"], answer: 0,
        hint: { en: "careful is an adjective → imperative of be.", ru: "careful — прилагательное → императив от be.", uz: "careful — sifat → be ning buyruq shakli." },
        why: { en: "Be careful! — the imperative of to be is be.", ru: "Be careful! — повелительная форма to be — это be.", uz: "Be careful! — to be ning buyruq shakli — be." },
      },
      {
        id: "a1-imper-q2", kind: "fill",
        instr: { en: "Write the negative word.", ru: "Впишите отрицание.", uz: "Inkor so‘zni yozing." },
        prompt: "___ forget your passport! You need it at the airport.",
        answer: ["Don't", "Do not", "Never"],
        tr: { ru: "Не забудь паспорт! Он нужен в аэропорту.", uz: "Pasportingni unutma! U aeroportda kerak." },
        hint: { en: "Negative imperative.", ru: "Отрицательный императив.", uz: "Inkor buyruq." },
        why: { en: "Don't forget your passport! — Don't + verb.", ru: "Don't forget your passport! — Don't + глагол.", uz: "Don't forget your passport! — Don't + fe’l." },
      },
      {
        id: "a1-imper-q3", kind: "fix", instr: FIX,
        sentence: "Don't runs near the pool.", at: 1, answer: ["run"],
        hint: { en: "Don't + base verb.", ru: "Don't + начальная форма.", uz: "Don't + asosiy shakl." },
        why: { en: "Don't run near the pool. No -s after Don't.", ru: "Don't run near the pool. После Don't глагол без -s.", uz: "Don't run near the pool. Don't dan keyin fe’l -s siz." },
      },
      {
        id: "a1-imper-q4", kind: "order", instr: ORDER,
        words: ["Let's", "watch", "a", "film"], extra: ["to"],
        tr: { ru: "Давай посмотрим фильм.", uz: "Film ko‘raylik." },
        hint: { en: "Let's + verb. One word is extra.", ru: "Let's + глагол. Одно слово лишнее.", uz: "Let's + fe’l. Bitta so‘z ortiqcha." },
        why: { en: "Let's watch a film. — no to after Let's.", ru: "Let's watch a film. — после Let's нет to.", uz: "Let's watch a film. — Let's dan keyin to yo‘q." },
      },
      {
        id: "a1-imper-q5", kind: "listen", instr: LISTEN,
        say: "Cut the onions, add some salt, and don't forget the carrots.",
        prompt: "What should you not forget?",
        options: ["the carrots", "the onions", "the salt"], answer: 0,
        hint: { en: "Listen for don't forget.", ru: "Слушайте don't forget.", uz: "don't forget ga quloq soling." },
        why: { en: "“…and don't forget the carrots.”", ru: "«…and don't forget the carrots» — не забудьте морковь.", uz: "“…and don't forget the carrots” — sabzini unutmang." },
      },
    ],
  },
  {
    id: "a1-town-listen", level: "a1", unit: "a1-u7", title: "Listening: around town",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to follow simple directions, understand a short metro announcement and the main points of a short city tour.",
      ru: "Вы сможете следить за простыми указаниями, как пройти, понимать короткое объявление в метро и главное в короткой экскурсии по городу.",
      uz: "Siz oddiy yo‘l ko‘rsatmalarini kuzata olasiz, metrodagi qisqa e’lonni va qisqa shahar ekskursiyasining asosiy fikrlarini tushuna olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to follow directions you hear", ru: "Как понимать указания на слух", uz: "Eshitilgan yo‘l ko‘rsatmalarini qanday kuzatish kerak" },
        body: {
          en: "You don't need to understand every word. Listen for four kinds of key words: 1) verbs: go, turn, take, cross, go past; 2) sides: left, right, straight on; 3) numbers and order words: first, second, third; 4) places you can see: the bank, the traffic lights, the park. Make quick notes with arrows: ↑ 2nd ← bank. Order words like first, then and after that tell you a new step is coming. At the end, repeat the directions to check: So, left at the bank?",
          ru: "Не нужно понимать каждое слово. Слушайте четыре вида ключевых слов: 1) глаголы: go, turn, take, cross, go past; 2) стороны: left, right, straight on; 3) числа и порядковые: first, second, third; 4) ориентиры: the bank, the traffic lights, the park. Делайте быстрые пометки стрелками: ↑ 2-я ← банк. Слова first, then, after that (сначала, потом, после этого) подсказывают, что начинается новый шаг. В конце повторите указания, чтобы проверить: So, left at the bank?",
          uz: "Har bir so‘zni tushunish shart emas. To‘rt xil kalit so‘zga quloq soling: 1) fe’llar: go, turn, take, cross, go past; 2) tomonlar: left, right, straight on; 3) sonlar va tartib sonlar: first, second, third; 4) mo‘ljallar: the bank, the traffic lights, the park. Strelkalar bilan tez belgi qo‘ying: ↑ 2-chi ← bank. first, then, after that (avval, keyin, shundan so‘ng) so‘zlari yangi qadam boshlanayotganini bildiradi. Oxirida tekshirish uchun takrorlang: So, left at the bank?",
        },
        rules: [
          { en: "Before you listen: read the question and guess the key words.", ru: "До прослушивания: прочитайте вопрос и предположите ключевые слова.", uz: "Tinglashdan oldin: savolni o‘qing va kalit so‘zlarni taxmin qiling." },
          { en: "While you listen: write arrows and numbers, not full sentences.", ru: "Во время прослушивания: пишите стрелки и цифры, а не целые предложения.", uz: "Tinglash paytida: to‘liq gaplar emas, strelka va raqamlar yozing." },
          { en: "Be careful with left/right and the side: the street is on the left, but the shop can be on your right.", ru: "Следите за left/right и стороной: улица может быть налево, а магазин — справа от вас.", uz: "left/right va tomonga e’tibor bering: ko‘cha chapda, do‘kon esa o‘ng tomoningizda bo‘lishi mumkin." },
          { en: "Didn't catch it? Say: Sorry, can you say that again, please?", ru: "Не расслышали? Скажите: Sorry, can you say that again, please?", uz: "Eshitmay qoldingizmi? Ayting: Sorry, can you say that again, please?" },
        ],
        pattern: "verb + side + number + place → ↑ 2nd ← bank",
      },
      {
        t: "explain",
        head: { en: "Announcements and tours", ru: "Объявления и экскурсии", uz: "E’lonlar va ekskursiyalar" },
        body: {
          en: "Metro and station announcements use the same short phrases every time: The next station is…, Change here for… (go to another line), Please stand away from the doors, Don't leave your bags. A tour guide often says Welcome to…, On your left / right is…, Let's walk to…, Please stay together. Listen carefully to numbers: fifteen (15) and fifty (50) sound similar. In -teen numbers the stress is at the END (fif-TEEN), in -ty numbers it is at the START (FIF-ty).",
          ru: "Объявления в метро и на вокзале всегда используют одни и те же короткие фразы: The next station is… (Следующая станция…), Change here for… (Здесь пересадка на…), Please stand away from the doors (Отойдите от дверей), Don't leave your bags (Не оставляйте сумки). Экскурсовод часто говорит Welcome to… (Добро пожаловать в…), On your left / right is… (Слева / справа от вас…), Let's walk to… (Пройдём к…), Please stay together (Держитесь вместе). Внимательно слушайте числа: fifteen (15) и fifty (50) звучат похоже. В числах на -teen ударение в КОНЦЕ (fif-TEEN), в числах на -ty — в НАЧАЛЕ (FIF-ty).",
          uz: "Metro va vokzal e’lonlarida har doim bir xil qisqa iboralar ishlatiladi: The next station is… (Keyingi bekat…), Change here for… (Bu yerda …ga o‘tish mumkin), Please stand away from the doors (Eshiklardan uzoqroq turing), Don't leave your bags (Sumkalaringizni qoldirmang). Gid ko‘pincha shunday deydi: Welcome to… (…ga xush kelibsiz), On your left / right is… (Chap / o‘ng tomoningizda…), Let's walk to… (…ga boraylik), Please stay together (Birga yuring). Sonlarni diqqat bilan tinglang: fifteen (15) va fifty (50) o‘xshash eshitiladi. -teen bilan tugaydigan sonlarda urg‘u OXIRIDA (fif-TEEN), -ty bilan tugaydiganlarda — BOSHIDA (FIF-ty).",
        },
        rules: [
          { en: "The next station is Paxtakor. · Change here for Alisher Navoiy.", ru: "The next station is Paxtakor. · Change here for Alisher Navoiy. (Пересадка на станцию Алишер Навои.)", uz: "The next station is Paxtakor. · Change here for Alisher Navoiy. (Alisher Navoiy bekatiga o‘tish.)" },
          { en: "Welcome to Bukhara! · On your left is… · Let's walk to… · Please stay together.", ru: "Welcome to Bukhara! · On your left is… · Let's walk to… · Please stay together.", uz: "Welcome to Bukhara! · On your left is… · Let's walk to… · Please stay together." },
          { en: "13 thir-TEEN / 30 THIR-ty · 15 fif-TEEN / 50 FIF-ty", ru: "13 thir-TEEN / 30 THIR-ty · 15 fif-TEEN / 50 FIF-ty — ударение решает!", uz: "13 thir-TEEN / 30 THIR-ty · 15 fif-TEEN / 50 FIF-ty — urg‘u hal qiladi!" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Go straight on to the traffic lights, then turn right.", tr: { ru: "Идите прямо до светофора, потом поверните направо.", uz: "Svetoforgacha to‘g‘riga yuring, keyin o‘ngga buriling." }, hl: "then" },
          { en: "Take the second street on the left.", tr: { ru: "Сверните на вторую улицу налево.", uz: "Chapdagi ikkinchi ko‘chaga buriling." }, hl: "second" },
          { en: "The post office is on your right, next to a pharmacy.", tr: { ru: "Почта будет справа, рядом с аптекой.", uz: "Pochta o‘ng tomoningizda, dorixona yonida." }, hl: "on your right" },
          {
            en: "Attention, please. The next station is Paxtakor.", tr: { ru: "Внимание. Следующая станция — Пахтакор.", uz: "Diqqat. Keyingi bekat — Paxtakor." }, hl: "The next station is",
            note: { en: "Station names are often said slowly — listen for them.", ru: "Названия станций обычно произносят медленно — ловите их.", uz: "Bekat nomlari odatda sekin aytiladi — ularga quloq soling." },
          },
          { en: "Change here for Alisher Navoiy station.", tr: { ru: "Здесь пересадка на станцию Алишер Навои.", uz: "Bu yerda Alisher Navoiy bekatiga o‘tish mumkin." }, hl: "Change here for" },
          { en: "Please stand away from the doors.", tr: { ru: "Пожалуйста, отойдите от дверей.", uz: "Iltimos, eshiklardan uzoqroq turing." }, hl: "stand away from the doors" },
          { en: "Welcome to Bukhara! My name is Timur and I'm your guide.", tr: { ru: "Добро пожаловать в Бухару! Меня зовут Тимур, я ваш гид.", uz: "Buxoroga xush kelibsiz! Mening ismim Temur, men sizning gidingizman." }, hl: "Welcome to" },
          { en: "On your left is a very old madrasah.", tr: { ru: "Слева от вас — очень старое медресе.", uz: "Chap tomoningizda juda qadimiy madrasa." }, hl: "On your left is" },
          { en: "Please stay together and don't forget your water.", tr: { ru: "Пожалуйста, держитесь вместе и не забудьте воду.", uz: "Iltimos, birga yuring va suvingizni unutmang." }, hl: "stay together" },
          {
            en: "The bus comes in fifteen minutes, not fifty!", tr: { ru: "Автобус придёт через пятнадцать минут, а не через пятьдесят!", uz: "Avtobus ellik emas, o‘n besh daqiqadan keyin keladi!" }, hl: "fifteen",
            note: { en: "fif-TEEN (stress at the end) vs FIF-ty (stress at the start).", ru: "fif-TEEN (ударение в конце) и FIF-ty (ударение в начале).", uz: "fif-TEEN (urg‘u oxirida) va FIF-ty (urg‘u boshida)." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "announcement", ipa: "/əˈnaʊns.mənt/", pos: "noun", def: { en: "important information that someone says to many people, e.g. in a station", ru: "важная информация, которую сообщают многим людям, например на вокзале", uz: "ko‘p odamga aytiladigan muhim xabar, masalan, vokzalda" }, tr: { ru: "объявление", uz: "e’lon" }, ex: "Listen to the announcement on the train.", exTr: { ru: "Послушай объявление в поезде.", uz: "Poyezddagi e’lonni tingla." } },
          { w: "attention", ipa: "/əˈten.ʃən/", pos: "noun", def: { en: "listening or looking carefully; announcements start with Attention, please", ru: "внимание; объявления начинаются с Attention, please", uz: "diqqat; e’lonlar Attention, please bilan boshlanadi" }, tr: { ru: "внимание", uz: "diqqat" }, ex: "Attention, please. The train is late.", exTr: { ru: "Внимание. Поезд опаздывает.", uz: "Diqqat. Poyezd kechikmoqda." } },
          { w: "next", ipa: "/nekst/", pos: "adjective", def: { en: "coming right after this one", ru: "идущий сразу после этого", uz: "shundan keyin keladigan" }, tr: { ru: "следующий", uz: "keyingi" }, ex: "We get off at the next station.", exTr: { ru: "Мы выходим на следующей станции.", uz: "Biz keyingi bekatda tushamiz." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "verb", def: { en: "to leave one train or line and get on another one", ru: "перейти с одного поезда или линии на другую", uz: "bir poyezd yoki liniyadan boshqasiga o‘tmoq" }, tr: { ru: "делать пересадку", uz: "o‘tmoq (boshqa liniyaga)" }, ex: "Change at Paxtakor for Alisher Navoiy.", exTr: { ru: "На Пахтакоре сделайте пересадку на Алишер Навои.", uz: "Paxtakorda Alisher Navoiyga o‘ting." } },
          { w: "line", ipa: "/laɪn/", pos: "noun", def: { en: "one route of the metro, often with its own colour", ru: "один маршрут метро, часто со своим цветом", uz: "metroning bitta yo‘nalishi, ko‘pincha o‘z rangi bilan" }, tr: { ru: "линия (метро)", uz: "liniya (metro)" }, ex: "The Tashkent metro has four lines.", exTr: { ru: "В ташкентском метро четыре линии.", uz: "Toshkent metrosida to‘rtta liniya bor." } },
          { w: "guide", ipa: "/ɡaɪd/", pos: "noun", def: { en: "a person who shows tourists a place and tells them about it", ru: "человек, который показывает туристам место и рассказывает о нём", uz: "sayyohlarga joyni ko‘rsatib, u haqida gapirib beradigan odam" }, tr: { ru: "гид, экскурсовод", uz: "gid" }, ex: "Our guide speaks English and Russian.", exTr: { ru: "Наш гид говорит по-английски и по-русски.", uz: "Gidimiz ingliz va rus tillarida gapiradi." } },
          { w: "tour", ipa: "/tʊə/", pos: "noun", def: { en: "a visit to a place where a guide shows you the interesting things", ru: "посещение места, где гид показывает интересное", uz: "gid qiziq narsalarni ko‘rsatadigan sayohat" }, tr: { ru: "экскурсия", uz: "ekskursiya" }, ex: "The tour of the old city takes two hours.", exTr: { ru: "Экскурсия по старому городу длится два часа.", uz: "Eski shahar bo‘ylab ekskursiya ikki soat davom etadi." } },
          { w: "together", ipa: "/təˈɡeð.ə/", pos: "adverb", def: { en: "with each other, as a group", ru: "вместе, группой", uz: "birga, guruh bo‘lib" }, tr: { ru: "вместе", uz: "birga" }, ex: "Please stay together in the market.", exTr: { ru: "На рынке, пожалуйста, держитесь вместе.", uz: "Iltimos, bozorda birga yuring." } },
          { w: "middle", ipa: "/ˈmɪd.əl/", pos: "noun", def: { en: "the centre of something", ru: "центр чего-либо", uz: "biror narsaning markazi" }, tr: { ru: "середина", uz: "o‘rta" }, ex: "There's a fountain in the middle of the square.", exTr: { ru: "Посреди площади фонтан.", uz: "Maydonning o‘rtasida favvora bor." } },
          { w: "pool", ipa: "/puːl/", pos: "noun", def: { en: "an area of water, made by people or natural", ru: "водоём, сделанный людьми или природный", uz: "odamlar yasagan yoki tabiiy suv havzasi" }, tr: { ru: "водоём, бассейн", uz: "hovuz" }, ex: "Old trees grow around the pool.", exTr: { ru: "Вокруг водоёма растут старые деревья.", uz: "Hovuz atrofida keksa daraxtlar o‘sadi." } },
          { w: "minaret", ipa: "/ˌmɪn.əˈret/", pos: "noun", def: { en: "a tall thin tower, usually next to a mosque", ru: "высокая узкая башня, обычно рядом с мечетью", uz: "odatda masjid yonidagi baland ingichka minora" }, tr: { ru: "минарет", uz: "minora" }, ex: "You can see the minaret from the square.", exTr: { ru: "С площади виден минарет.", uz: "Maydondan minora ko‘rinadi." } },
        ],
      },
      {
        t: "listen",
        title: "Around town: three recordings",
        intro: {
          en: "Listen to three recordings: 1) Sara asks Aziz the way to the post office; 2) an announcement on the Tashkent metro; 3) a guide starts a tour in Bukhara. Don't read the text first. Listen, make notes with arrows and numbers, then do the tasks.",
          ru: "Послушайте три записи: 1) Сара спрашивает у Азиза дорогу на почту; 2) объявление в ташкентском метро; 3) гид начинает экскурсию по Бухаре. Не читайте текст заранее. Слушайте, делайте пометки стрелками и цифрами, потом выполняйте задания.",
          uz: "Uchta yozuvni tinglang: 1) Sara Azizdan pochtaga yo‘l so‘raydi; 2) Toshkent metrosidagi e’lon; 3) gid Buxoroda ekskursiyani boshlaydi. Matnni oldindan o‘qimang. Tinglang, strelka va raqamlar bilan belgi qo‘ying, keyin topshiriqlarni bajaring.",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Excuse me, how do I get to the post office?", tr: { ru: "Извините, как пройти на почту?", uz: "Kechirasiz, pochtaga qanday borsam bo‘ladi?" } },
          { who: "Aziz", voice: "m", text: "The post office? Go straight on to the traffic lights. Then turn right.", tr: { ru: "На почту? Идите прямо до светофора. Потом поверните направо.", uz: "Pochtagami? Svetoforgacha to‘g‘riga yuring. Keyin o‘ngga buriling." } },
          { who: "Sara", voice: "f", text: "Right at the traffic lights. OK.", tr: { ru: "На светофоре направо. Хорошо.", uz: "Svetoforda o‘ngga. Xo‘p." } },
          { who: "Aziz", voice: "m", text: "Then take the second street on the left. The post office is on your right, next to a big pharmacy.", tr: { ru: "Потом сверните на вторую улицу налево. Почта будет справа, рядом с большой аптекой.", uz: "Keyin chapdagi ikkinchi ko‘chaga kiring. Pochta o‘ng tomoningizda, katta dorixona yonida." } },
          { who: "Sara", voice: "f", text: "Is it far?", tr: { ru: "Это далеко?", uz: "Uzoqmi?" } },
          { who: "Aziz", voice: "m", text: "No, it's about seven minutes on foot.", tr: { ru: "Нет, примерно семь минут пешком.", uz: "Yo‘q, piyoda taxminan yetti daqiqa." } },
          { who: "Sara", voice: "f", text: "Thank you very much!", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
          { who: "Metro", voice: "f2", text: "Attention, please. The next station is Paxtakor. Change here for Alisher Navoiy station. Please stand away from the doors, and don't leave your bags on the train. Thank you.", tr: { ru: "Внимание. Следующая станция — Пахтакор. Здесь пересадка на станцию Алишер Навои. Пожалуйста, отойдите от дверей и не оставляйте сумки в поезде. Спасибо.", uz: "Diqqat. Keyingi bekat — Paxtakor. Bu yerda Alisher Navoiy bekatiga o‘tish mumkin. Iltimos, eshiklardan uzoqroq turing va sumkalaringizni poyezdda qoldirmang. Rahmat." } },
          { who: "Timur", voice: "m2", text: "Good morning, everyone, and welcome to Bukhara! My name is Timur and I'm your guide today. We are now in Lyabi-Hauz. It's an old square with a pool in the middle.", tr: { ru: "Доброе утро всем, и добро пожаловать в Бухару! Меня зовут Тимур, сегодня я ваш гид. Сейчас мы на Ляби-Хаузе. Это старая площадь с водоёмом посередине.", uz: "Hammaga xayrli tong va Buxoroga xush kelibsiz! Mening ismim Temur, bugun men sizning gidingizman. Hozir biz Labi hovuzdamiz. Bu o‘rtasida hovuzi bor qadimiy maydon." } },
          { who: "Timur", voice: "m2", text: "On your left is a very old madrasah, a school. Now let's walk to the Kalon Minaret. It's about ten minutes on foot.", tr: { ru: "Слева от вас — очень старое медресе, то есть школа. А теперь пойдём к минарету Калян. Это примерно десять минут пешком.", uz: "Chap tomoningizda juda qadimiy madrasa, ya’ni maktab. Endi Minorai Kalonga boraylik. Piyoda taxminan o‘n daqiqa." } },
          { who: "Timur", voice: "m2", text: "Please stay together, and don't forget your water. It's very hot today!", tr: { ru: "Пожалуйста, держитесь вместе и не забудьте воду. Сегодня очень жарко!", uz: "Iltimos, birga yuring va suvingizni unutmang. Bugun juda issiq!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The next station Paxtakor.", right: "The next station is Paxtakor.",
            why: { en: "English needs the verb is. Russian «Следующая станция — Пахтакор» and Uzbek “Keyingi bekat — Paxtakor” have no verb, but English does.", ru: "В английском нужен глагол is. В русском «Следующая станция — Пахтакор» глагола нет, а в английском обязательно.", uz: "Ingliz tilida is fe’li kerak. O‘zbekcha “Keyingi bekat — Paxtakor” da fe’l yo‘q, inglizchada esa majburiy." },
          },
          {
            wrong: "The bus comes in fifty minutes. (You heard fif-TEEN.)", right: "The bus comes in fifteen minutes.",
            why: { en: "Stress at the end = -teen (15). Stress at the start = -ty (50).", ru: "Ударение в конце — это -teen (15). Ударение в начале — -ty (50).", uz: "Urg‘u oxirida — -teen (15). Urg‘u boshida — -ty (50)." },
          },
          {
            wrong: "Sorry, repeat.", right: "Sorry, can you say that again, please?",
            why: { en: "A bare “repeat” sounds rude. Ask politely with can you… please?", ru: "Просто «repeat» звучит грубо. Попросите вежливо: can you… please?", uz: "Shunchaki “repeat” qo‘pol eshitiladi. Xushmuomalalik bilan so‘rang: can you… please?" },
          },
          {
            wrong: "Change in Paxtakor.", right: "Change at Paxtakor.",
            why: { en: "With stations and stops, use at: at Paxtakor, at the next stop.", ru: "Со станциями и остановками используется at: at Paxtakor, at the next stop.", uz: "Bekat va to‘xtash joylari bilan at ishlatiladi: at Paxtakor, at the next stop." },
          },
          {
            wrong: "Please stay together and not forget your water.", right: "Please stay together and don't forget your water.",
            why: { en: "A negative instruction needs don't: don't forget.", ru: "В отрицательном указании нужно don't: don't forget.", uz: "Inkor ko‘rsatmada don't kerak: don't forget." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e1", kind: "listen", instr: LISTEN,
          say: "The post office? Go straight on to the traffic lights. Then turn right.",
          prompt: "What does Sara do at the traffic lights?",
          options: ["She turns right.", "She turns left.", "She goes straight on."], answer: 0,
          wrong: { 2: { en: "She goes straight on TO the traffic lights, then she turns.", ru: "Прямо она идёт ДО светофора, а там поворачивает.", uz: "U svetoforGACHA to‘g‘riga yuradi, keyin buriladi." } },
          hint: { en: "Listen for the word after Then.", ru: "Слушайте, что идёт после Then.", uz: "Then dan keyingi so‘zga quloq soling." },
          why: { en: "“Go straight on to the traffic lights. Then turn right.”", ru: "«Go straight on to the traffic lights. Then turn right» — на светофоре направо.", uz: "“Go straight on to the traffic lights. Then turn right” — svetoforda o‘ngga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e2", kind: "listen", instr: LISTEN,
          say: "Then take the second street on the left. The post office is on your right, next to a big pharmacy.",
          prompt: "Which street does Sara take?",
          options: ["the second street on the left", "the second street on the right", "the first street on the left"], answer: 0,
          wrong: { 1: { en: "The post office is on the right, but the street is on the left.", ru: "Почта справа, но улица — налево.", uz: "Pochta o‘ngda, lekin ko‘cha chapda." } },
          hint: { en: "Two sides in one sentence! Which one is the street?", ru: "Две стороны в одной фразе! Какая относится к улице?", uz: "Bitta gapda ikki tomon! Qaysi biri ko‘chaga tegishli?" },
          why: { en: "“Take the second street on the left.” The right side is for the post office.", ru: "«Take the second street on the left» — вторая налево. Справа — это о почте.", uz: "“Take the second street on the left” — chapdagi ikkinchi. O‘ng tomon — pochta haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e3", kind: "listen", instr: LISTEN,
          say: "Then take the second street on the left. The post office is on your right, next to a big pharmacy.",
          prompt: "What is next to the post office?",
          options: ["a big pharmacy", "a big bank", "a big park"], answer: 0,
          hint: { en: "Listen for next to a big…", ru: "Слушайте next to a big…", uz: "next to a big… ga quloq soling." },
          why: { en: "“…next to a big pharmacy.”", ru: "«…next to a big pharmacy» — рядом с большой аптекой.", uz: "“…next to a big pharmacy” — katta dorixona yonida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e4", kind: "listen", instr: LISTEN,
          say: "No, it's about seven minutes on foot.",
          prompt: "How far is the post office?",
          options: ["7 minutes on foot", "17 minutes on foot", "7 minutes by bus"], answer: 0,
          wrong: {
            1: { en: "seven, not seventeen (seven-TEEN).", ru: "seven, а не seventeen (seven-TEEN).", uz: "seven, seventeen (seven-TEEN) emas." },
            2: { en: "on foot = walking, not by bus.", ru: "on foot — пешком, а не на автобусе.", uz: "on foot — piyoda, avtobusda emas." },
          },
          hint: { en: "A number and how she travels.", ru: "Число и способ передвижения.", uz: "Son va qanday borish." },
          why: { en: "“About seven minutes on foot.”", ru: "«About seven minutes on foot» — около семи минут пешком.", uz: "“About seven minutes on foot” — piyoda taxminan yetti daqiqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e5", kind: "fill",
          instr: { en: "Complete Sara's notes with one word.", ru: "Дополните записи Сары одним словом.", uz: "Saraning yozuvlarini bitta so‘z bilan to‘ldiring." },
          prompt: "↑ to traffic lights → right → 2nd street on the ___ → post office on my right",
          answer: ["left"],
          tr: { ru: "↑ до светофора → направо → вторая улица налево → почта справа", uz: "↑ svetoforgacha → o‘ngga → chapdagi 2-ko‘cha → pochta o‘ngimda" },
          hint: { en: "Which side is the second street on?", ru: "С какой стороны вторая улица?", uz: "Ikkinchi ko‘cha qaysi tomonda?" },
          why: { en: "Aziz says: take the second street on the left.", ru: "Азиз говорит: take the second street on the left.", uz: "Aziz aytadi: take the second street on the left." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e6", kind: "listen", instr: LISTEN,
          say: "Attention, please. The next station is Paxtakor. Change here for Alisher Navoiy station.",
          prompt: "Where can passengers change to another line?",
          options: ["at Paxtakor", "at Alisher Navoiy", "at Chilanzar"], answer: 0,
          wrong: { 1: { en: "Alisher Navoiy is where you go AFTER you change. You change here, at Paxtakor.", ru: "На Алишер Навои вы попадёте ПОСЛЕ пересадки. Пересаживаются здесь — на Пахтакоре.", uz: "Alisher Navoiyga o‘tgandan KEYIN borasiz. O‘tish shu yerda — Paxtakorda." } },
          hint: { en: "Change HERE = at the next station.", ru: "Change HERE — здесь, на следующей станции.", uz: "Change HERE — shu yerda, keyingi bekatda." },
          why: { en: "The next station is Paxtakor, and “change here” means change at Paxtakor.", ru: "Следующая станция — Пахтакор, и «change here» значит пересадка на Пахтакоре.", uz: "Keyingi bekat — Paxtakor, “change here” esa Paxtakorda o‘tish degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e7", kind: "listen", instr: LISTEN,
          say: "Please stand away from the doors, and don't leave your bags on the train.",
          prompt: "What must passengers NOT do?",
          options: ["leave their bags on the train", "stand away from the doors", "get off at Paxtakor"], answer: 0,
          wrong: { 1: { en: "That is a positive instruction: they must stand away.", ru: "Это утвердительное указание: отойти от дверей нужно.", uz: "Bu bo‘lishli ko‘rsatma: eshikdan uzoqroq turish kerak." } },
          hint: { en: "Listen for don't.", ru: "Слушайте don't.", uz: "don't ga quloq soling." },
          why: { en: "“…don't leave your bags on the train.”", ru: "«…don't leave your bags on the train» — не оставляйте сумки.", uz: "“…don't leave your bags on the train” — sumkalarni qoldirmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e8", kind: "dict", instr: DICT,
          say: "The next station is Paxtakor.",
          answer: ["The next station is Paxtakor.", "The next station's Paxtakor."],
          hint: { en: "Five words. Don't forget is.", ru: "Пять слов. Не забудьте is.", uz: "Beshta so‘z. is ni unutmang." },
          why: { en: "The next station is Paxtakor. — the standard metro announcement.", ru: "The next station is Paxtakor. — стандартное объявление в метро.", uz: "The next station is Paxtakor. — metrodagi odatiy e’lon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e9", kind: "listen", instr: LISTEN,
          say: "We are now in Lyabi-Hauz. It's an old square with a pool in the middle.",
          prompt: "What is in the middle of the square?",
          options: ["a pool", "a minaret", "a café"], answer: 0,
          hint: { en: "Listen for in the middle.", ru: "Слушайте in the middle.", uz: "in the middle ga quloq soling." },
          why: { en: "“An old square with a pool in the middle.”", ru: "«An old square with a pool in the middle» — водоём посередине.", uz: "“An old square with a pool in the middle” — o‘rtasida hovuz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e10", kind: "listen", instr: LISTEN,
          say: "On your left is a very old madrasah, a school. Now let's walk to the Kalon Minaret. It's about ten minutes on foot.",
          prompt: "How does the group get to the minaret?",
          options: ["on foot", "by bus", "by taxi"], answer: 0,
          hint: { en: "Listen for let's walk and on foot.", ru: "Слушайте let's walk и on foot.", uz: "let's walk va on foot ga quloq soling." },
          why: { en: "“Let's walk to the Kalon Minaret. It's about ten minutes on foot.”", ru: "«Let's walk… It's about ten minutes on foot» — пешком, около десяти минут.", uz: "“Let's walk… It's about ten minutes on foot” — piyoda, taxminan o‘n daqiqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e11", kind: "listen", instr: LISTEN,
          say: "On your left is a very old madrasah, a school. Now let's walk to the Kalon Minaret.",
          prompt: "What is on the group's left?",
          options: ["an old madrasah", "the Kalon Minaret", "a pool"], answer: 0,
          wrong: { 1: { en: "They are going to walk to the minaret — it is not on their left now.", ru: "К минарету они только пойдут — сейчас он не слева.", uz: "Minoraga endi boradilar — hozir u chap tomonda emas." } },
          hint: { en: "On your left is…", ru: "On your left is…", uz: "On your left is…" },
          why: { en: "“On your left is a very old madrasah, a school.”", ru: "«On your left is a very old madrasah» — слева старое медресе.", uz: "“On your left is a very old madrasah” — chapda qadimiy madrasa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e12", kind: "listen", instr: LISTEN,
          say: "Please stay together, and don't forget your water. It's very hot today!",
          prompt: "Why does the guide talk about water?",
          options: ["It's very hot.", "The pool is dirty.", "The café is closed."], answer: 0,
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "“It's very hot today!” — so take water.", ru: "«It's very hot today!» — сегодня жарко, поэтому нужна вода.", uz: "“It's very hot today!” — bugun issiq, shuning uchun suv kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e13", kind: "dict", instr: DICT,
          say: "Go straight on to the traffic lights.",
          answer: ["Go straight on to the traffic lights."],
          hint: { en: "Seven words. An instruction.", ru: "Семь слов. Это указание.", uz: "Yettita so‘z. Bu ko‘rsatma." },
          why: { en: "Go straight on to the traffic lights. — go straight on + to + place.", ru: "Go straight on to the traffic lights. — go straight on + to + место.", uz: "Go straight on to the traffic lights. — go straight on + to + joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e14", kind: "dict", instr: DICT,
          say: "Please stay together and don't forget your water.",
          answer: ["Please stay together and don't forget your water.", "Please stay together and do not forget your water.", "Please stay together, and don't forget your water.", "Please stay together, and do not forget your water."],
          hint: { en: "Two instructions: one positive, one with don't.", ru: "Два указания: одно утвердительное, одно с don't.", uz: "Ikki ko‘rsatma: biri bo‘lishli, biri don't bilan." },
          why: { en: "Please stay together and don't forget your water.", ru: "Please stay together and don't forget your water. — держитесь вместе и не забудьте воду.", uz: "Please stay together and don't forget your water. — birga yuring va suvingizni unutmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e15", kind: "match",
          instr: { en: "Who says it? Match the sentence with the speaker.", ru: "Кто это говорит? Соедините фразу с говорящим.", uz: "Buni kim aytadi? Gapni so‘zlovchi bilan moslang." },
          pairs: [
            { en: "The next station is Paxtakor.", m: { en: "a metro announcement", ru: "объявление в метро", uz: "metrodagi e’lon" } },
            { en: "Turn right at the traffic lights.", m: { en: "a person giving directions", ru: "человек, который объясняет дорогу", uz: "yo‘l ko‘rsatayotgan odam" } },
            { en: "Welcome to Bukhara!", m: { en: "a tour guide", ru: "экскурсовод", uz: "gid" } },
            { en: "Excuse me, is it far?", m: { en: "a person asking the way", ru: "человек, который спрашивает дорогу", uz: "yo‘l so‘rayotgan odam" } },
          ],
          hint: { en: "Think of where you hear each sentence.", ru: "Подумайте, где звучит каждая фраза.", uz: "Har bir gap qayerda eshitilishini o‘ylang." },
          why: { en: "Announcements name stations; guides welcome you; people asking the way start with Excuse me.", ru: "Объявления называют станции; гид приветствует; тот, кто спрашивает дорогу, начинает с Excuse me.", uz: "E’lonlar bekatlarni aytadi; gid xush kelibsiz deydi; yo‘l so‘rovchi Excuse me bilan boshlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e16", kind: "listen", instr: LISTEN,
          say: "The bus to the airport comes in fifteen minutes.",
          prompt: "When does the bus come?",
          options: ["in 15 minutes", "in 50 minutes", "in 5 minutes"], answer: 0,
          wrong: { 1: { en: "fifty has the stress at the start (FIF-ty). You heard fif-TEEN.", ru: "У fifty ударение в начале (FIF-ty). Прозвучало fif-TEEN.", uz: "fifty da urg‘u boshida (FIF-ty). Eshitilgani — fif-TEEN." } },
          hint: { en: "Where is the stress: at the start or at the end?", ru: "Где ударение: в начале или в конце?", uz: "Urg‘u qayerda: boshidami yoki oxiridami?" },
          why: { en: "fif-TEEN = 15. The stress is at the end.", ru: "fif-TEEN = 15. Ударение в конце.", uz: "fif-TEEN = 15. Urg‘u oxirida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-town-listen-e17", kind: "order", instr: ORDER_Q,
          words: ["How", "far", "is", "the", "station"], extra: ["does"],
          tr: { ru: "Как далеко вокзал?", uz: "Vokzal qanchalik uzoqda?" },
          hint: { en: "How far + is + place? One word is extra.", ru: "How far + is + место? Одно слово лишнее.", uz: "How far + is + joy? Bitta so‘z ortiqcha." },
          why: { en: "How far is the station? — with be, we don't need does.", ru: "How far is the station? — с глаголом be вспомогательный does не нужен.", uz: "How far is the station? — be bilan does kerak emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat like an announcer and a guide: slowly and clearly. Pay attention to the stress in fifteen.",
          ru: "Послушайте и повторите, как диктор и гид: медленно и чётко. Обратите внимание на ударение в fifteen.",
          uz: "Diktor va gid kabi sekin va aniq tinglang va takrorlang. fifteen so‘zidagi urg‘uga e’tibor bering.",
        },
        lines: [
          { voice: "f2", text: "Attention, please. The next station is Paxtakor.", tr: { ru: "Внимание. Следующая станция — Пахтакор.", uz: "Diqqat. Keyingi bekat — Paxtakor." } },
          { voice: "f2", text: "Please stand away from the doors.", tr: { ru: "Пожалуйста, отойдите от дверей.", uz: "Iltimos, eshiklardan uzoqroq turing." } },
          { voice: "m2", text: "Welcome to Bukhara! On your left is a very old madrasah.", tr: { ru: "Добро пожаловать в Бухару! Слева от вас — очень старое медресе.", uz: "Buxoroga xush kelibsiz! Chap tomoningizda juda qadimiy madrasa." } },
          { voice: "m2", text: "Let's walk to the minaret. Please stay together.", tr: { ru: "Пойдём к минарету. Пожалуйста, держитесь вместе.", uz: "Minoraga boraylik. Iltimos, birga yuring." } },
          { voice: "m", text: "The bus comes in fifteen minutes.", tr: { ru: "Автобус придёт через пятнадцать минут.", uz: "Avtobus o‘n besh daqiqadan keyin keladi." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "A friend is coming to visit you by metro. Write a short message: which station to get off at, and how to walk from the station to your home (or to a café near you).",
          ru: "Друг едет к вам в гости на метро. Напишите короткое сообщение: на какой станции выйти и как дойти от станции до вашего дома (или до кафе рядом с вами).",
          uz: "Do‘stingiz sizga metroda mehmonga kelyapti. Qisqa xabar yozing: qaysi bekatda tushish kerak va bekatdan uyingizgacha (yoki yaqindagi kafegacha) qanday piyoda borish mumkin.",
        },
        tips: [
          { en: "Get off at + station name.", ru: "Get off at + название станции.", uz: "Get off at + bekat nomi." },
          { en: "Give the steps in order with then.", ru: "Давайте шаги по порядку с помощью then.", uz: "Qadamlarni then bilan tartib bo‘yicha yozing." },
          { en: "Say how long it takes: It's five minutes on foot.", ru: "Скажите, сколько идти: It's five minutes on foot.", uz: "Qancha vaqt ketishini ayting: It's five minutes on foot." },
        ],
        model: "Hi Tom! Take the metro and get off at Paxtakor. Go out of the station and turn left. Go straight on to the traffic lights, then take the first street on the right. My building is on your left, opposite a big pharmacy. It's five minutes on foot. Call me if you get lost!",
        modelTr: {
          ru: "Привет, Том! Садись на метро и выходи на станции Пахтакор. Выйди со станции и поверни налево. Иди прямо до светофора, потом сверни на первую улицу направо. Мой дом будет слева, напротив большой аптеки. Это пять минут пешком. Позвони мне, если заблудишься!",
          uz: "Salom, Tom! Metroga chiq va Paxtakor bekatida tush. Bekatdan chiqib, chapga buril. Svetoforgacha to‘g‘riga yur, keyin o‘ngdagi birinchi ko‘chaga kir. Mening binom chap tomoningda, katta dorixona ro‘parasida. Piyoda besh daqiqa. Adashib qolsang, menga qo‘ng‘iroq qil!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-town-listen-q1", kind: "listen", instr: LISTEN,
        say: "Go past the bank and take the first street on the right. The library is on your left.",
        prompt: "Which street do you take?",
        options: ["the first street on the right", "the first street on the left", "the second street on the right"], answer: 0,
        wrong: { 1: { en: "The library is on the left, but the street is on the right.", ru: "Библиотека слева, но улица — направо.", uz: "Kutubxona chapda, lekin ko‘cha o‘ngda." } },
        hint: { en: "Separate the street and the building.", ru: "Разделите улицу и здание.", uz: "Ko‘cha va binoni ajrating." },
        why: { en: "“Take the first street on the right.” The library is on your left after that.", ru: "«Take the first street on the right» — первая направо; библиотека потом слева.", uz: "“Take the first street on the right” — o‘ngdagi birinchi; keyin kutubxona chap tomonda." },
      },
      {
        id: "a1-town-listen-q2", kind: "listen", instr: LISTEN,
        say: "Attention, please. The next station is Kosmonavtlar.",
        prompt: "What is the next station?",
        options: ["Kosmonavtlar", "Paxtakor", "Chilanzar"], answer: 0,
        hint: { en: "Listen after The next station is…", ru: "Слушайте после The next station is…", uz: "The next station is… dan keyin quloq soling." },
        why: { en: "“The next station is Kosmonavtlar.”", ru: "«The next station is Kosmonavtlar» — следующая станция Космонавтлар.", uz: "“The next station is Kosmonavtlar” — keyingi bekat Kosmonavtlar." },
      },
      {
        id: "a1-town-listen-q3", kind: "listen", instr: LISTEN,
        say: "The tour starts at half past nine, in front of the museum.",
        prompt: "Where does the tour start?",
        options: ["in front of the museum", "in the museum café", "at the metro station"], answer: 0,
        hint: { en: "Listen for in front of…", ru: "Слушайте in front of…", uz: "in front of… ga quloq soling." },
        why: { en: "“…in front of the museum.”", ru: "«…in front of the museum» — перед музеем.", uz: "“…in front of the museum” — muzey oldida." },
      },
      {
        id: "a1-town-listen-q4", kind: "dict", instr: DICT,
        say: "Change here for the airport.",
        answer: ["Change here for the airport."],
        hint: { en: "Five words, an announcement.", ru: "Пять слов, объявление.", uz: "Beshta so‘z, e’lon." },
        why: { en: "Change here for the airport. — change = go to another line or train.", ru: "Change here for the airport. — change = пересадка на другую линию или поезд.", uz: "Change here for the airport. — change = boshqa liniya yoki poyezdga o‘tish." },
      },
      {
        id: "a1-town-listen-q5", kind: "mc", instr: CHOOSE,
        prompt: "You hear directions, but they are very fast. What is the best thing to do?",
        options: ["Say: Sorry, can you say that again, please?", "Say: Repeat!", "Say nothing and walk."], answer: 0,
        wrong: {
          1: { en: "This sounds rude. Ask politely.", ru: "Это звучит грубо. Попросите вежливо.", uz: "Bu qo‘pol eshitiladi. Xushmuomalalik bilan so‘rang." },
          2: { en: "You can get lost! Ask again politely.", ru: "Можно заблудиться! Вежливо переспросите.", uz: "Adashib qolishingiz mumkin! Xushmuomalalik bilan qayta so‘rang." },
        },
        hint: { en: "Be polite and ask again.", ru: "Будьте вежливы и переспросите.", uz: "Xushmuomala bo‘ling va qayta so‘rang." },
        why: { en: "Sorry, can you say that again, please? — polite and useful.", ru: "Sorry, can you say that again, please? — вежливо и полезно.", uz: "Sorry, can you say that again, please? — xushmuomala va foydali." },
      },
    ],
  },
];
