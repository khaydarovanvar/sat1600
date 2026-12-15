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
          words: ["It's", "opposite", "the", "post", "office"], extra: ["to"],
          tr: { ru: "Это напротив почты.", uz: "U pochta ro‘parasida." },
          hint: { en: "opposite + the + place. One word is extra.", ru: "opposite + the + место. Одно слово лишнее.", uz: "opposite + the + joy. Bitta so‘z ortiqcha." },
          why: { en: "It's opposite the post office. No to after opposite.", ru: "It's opposite the post office. После opposite не нужно to.", uz: "It's opposite the post office. opposite dan keyin to kerak emas." },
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
  /* @@APPEND@@ */
];
