/* English Academy · unit a1-u4 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-there", level: "a1", unit: "a1-u4", title: "There is / there are",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to say what is in a place (a kitchen, a fridge, a town) with there is and there are, make negatives and ask Is there…? and Are there…?",
      ru: "Вы сможете рассказать, что где находится (на кухне, в холодильнике, в городе), с помощью there is и there are, строить отрицания и задавать вопросы Is there…? и Are there…?",
      uz: "Siz there is va there are yordamida biror joyda (oshxonada, muzlatgichda, shaharda) nima borligini ayta olasiz, inkor gap tuza olasiz va Is there…? hamda Are there…? savollarini bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "There is or there are?", ru: "There is или there are?", uz: "There is mi yoki there are mi?" },
        body: {
          en: "We use there is / there are to say that something exists in a place. Use there is with ONE thing (a/an + noun) and with things we cannot count, like milk or rice. Use there are with two or more things. In speaking, there is becomes there's. The place usually comes at the end: There is milk in the fridge.",
          ru: "There is / there are говорят, что что-то есть (находится) в каком-то месте. There is — с ОДНИМ предметом (a/an + существительное) и с тем, что нельзя посчитать, например milk или rice. There are — с двумя и больше предметами. В разговоре there is сокращается до there's. Место обычно ставится в конце: There is milk in the fridge. — В холодильнике есть молоко.",
          uz: "There is / there are biror joyda nimadir borligini bildiradi. There is BITTA narsa bilan (a/an + ot) va sanab bo‘lmaydigan narsalar bilan, masalan milk yoki rice bilan ishlatiladi. There are ikki va undan ko‘p narsa bilan ishlatiladi. Og‘zaki nutqda there is → there's bo‘ladi. Joy odatda oxirida keladi: There is milk in the fridge. — Muzlatgichda sut bor.",
        },
        rules: [
          { en: "There is + a/an + singular noun: There is a cup on the table.", ru: "There is + a/an + существительное в единственном числе: There is a cup on the table.", uz: "There is + a/an + birlikdagi ot: There is a cup on the table." },
          { en: "There is + uncountable noun (milk, rice, water, bread): There is rice in the bowl.", ru: "There is + неисчисляемое существительное (milk, rice, water, bread): There is rice in the bowl.", uz: "There is + sanalmaydigan ot (milk, rice, water, bread): There is rice in the bowl." },
          { en: "There are + plural noun: There are two plates on the shelf.", ru: "There are + существительное во множественном числе: There are two plates on the shelf.", uz: "There are + ko‘plikdagi ot: There are two plates on the shelf." },
        ],
        pattern: "There is (There's) + a/an + noun · There is + milk/rice · There are + nouns (-s)",
      },
      {
        t: "explain",
        head: { en: "Negatives, questions and short answers", ru: "Отрицания, вопросы и краткие ответы", uz: "Inkor gaplar, savollar va qisqa javoblar" },
        body: {
          en: "For the negative, add not: there isn't, there aren't. With plurals and uncountable nouns we usually add any: There aren't any eggs. There isn't any milk. For a question, put is / are before there: Is there a fridge? Are there any cups? Short answers: Yes, there is. / No, there isn't. Yes, there are. / No, there aren't. In a short Yes answer, do not use the contraction: Yes, there is (NOT Yes, there's).",
          ru: "Отрицание: добавляем not — there isn't, there aren't. С множественным числом и неисчисляемыми обычно добавляем any: There aren't any eggs. — Яиц нет. There isn't any milk. — Молока нет. Вопрос: ставим is / are перед there: Is there a fridge? Are there any cups? Краткие ответы: Yes, there is. / No, there isn't. Yes, there are. / No, there aren't. В кратком ответе «да» сокращение не используется: Yes, there is (НЕ Yes, there's).",
          uz: "Inkor: not qo‘shiladi — there isn't, there aren't. Ko‘plik va sanalmaydigan otlar bilan odatda any qo‘shiladi: There aren't any eggs. — Tuxum yo‘q. There isn't any milk. — Sut yo‘q. So‘roq gap: is / are there dan oldinga chiqadi: Is there a fridge? Are there any cups? Qisqa javoblar: Yes, there is. / No, there isn't. Yes, there are. / No, there aren't. “Ha” qisqa javobida qisqartma ishlatilmaydi: Yes, there is (Yes, there's — XATO).",
        },
        rules: [
          { en: "− There isn't a microwave. · There aren't any bananas.", ru: "− There isn't a microwave. · There aren't any bananas.", uz: "− There isn't a microwave. · There aren't any bananas." },
          { en: "? Is there a café near here? — Yes, there is. / No, there isn't.", ru: "? Is there a café near here? — Yes, there is. / No, there isn't.", uz: "? Is there a café near here? — Yes, there is. / No, there isn't." },
          { en: "? Are there any eggs? — Yes, there are. / No, there aren't.", ru: "? Are there any eggs? — Yes, there are. / No, there aren't.", uz: "? Are there any eggs? — Yes, there are. / No, there aren't." },
        ],
        pattern: "+ There is / are … · − There isn't / aren't … · ? Is / Are there …?",
      },
      {
        t: "explain",
        head: { en: "“есть” and “bor” are NOT “has”", ru: "«Есть» — это не has", uz: "“Bor” — bu has emas" },
        body: {
          en: "In Russian (В холодильнике есть молоко) and Uzbek (Muzlatgichda sut bor) the sentence starts with the place. English starts with There is / There are, and the place goes at the end. Do not translate есть / bor as has: “It has a park near my house” is wrong — say There is a park near my house. Use have / have got only for what a person owns: I have got a brother. Use there is / are for what is in a place.",
          ru: "По-русски предложение начинается с места: «В холодильнике есть молоко». По-английски начинаем с There is / There are, а место ставим в конец: There is milk in the fridge. Не переводите «есть» как has: «It has a park near my house» — ошибка, правильно There is a park near my house. Have / have got — только для того, что принадлежит человеку: I have got a brother. There is / are — для того, что находится в каком-то месте.",
          uz: "O‘zbek tilida gap joydan boshlanadi: “Muzlatgichda sut bor”. Ingliz tilida esa gap There is / There are bilan boshlanadi, joy esa oxiriga o‘tadi: There is milk in the fridge. “Bor” so‘zini has deb tarjima qilmang: “It has a park near my house” — xato, to‘g‘risi There is a park near my house. Have / have got faqat odamga tegishli narsa uchun: I have got a brother. There is / are esa biror joyda bor narsa uchun.",
        },
        rules: [
          { en: "Place at the end: There are two cafés in our street.", ru: "Место в конце: There are two cafés in our street.", uz: "Joy oxirida: There are two cafés in our street." },
          { en: "NOT “It has…” / “In the fridge is…” → There is…", ru: "НЕ «It has…» / «In the fridge is…» → There is…", uz: "“It has…” / “In the fridge is…” EMAS → There is…" },
          { en: "Owner + have got: Anna has got a big fridge. Place + there is: There is a big fridge in Anna's kitchen.", ru: "Владелец + have got: Anna has got a big fridge. Место + there is: There is a big fridge in Anna's kitchen.", uz: "Egasi + have got: Anna has got a big fridge. Joy + there is: There is a big fridge in Anna's kitchen." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "There is a bottle of water on the table.", tr: { ru: "На столе бутылка воды.", uz: "Stol ustida bir shisha suv bor." }, hl: "There is" },
          { en: "There's an apple in my bag.", tr: { ru: "У меня в сумке есть яблоко.", uz: "Sumkamda bitta olma bor." }, hl: "There's" },
          {
            en: "There is milk in the fridge.", tr: { ru: "В холодильнике есть молоко.", uz: "Muzlatgichda sut bor." }, hl: "There is milk",
            note: { en: "milk cannot be counted, so we use is, not are.", ru: "milk нельзя посчитать, поэтому is, а не are.", uz: "milk ni sanab bo‘lmaydi, shuning uchun are emas, is ishlatiladi." },
          },
          { en: "There are three eggs in the box.", tr: { ru: "В коробке три яйца.", uz: "Qutida uchta tuxum bor." }, hl: "There are" },
          {
            en: "There are two cafés near my school.", tr: { ru: "Рядом с моей школой два кафе.", uz: "Maktabim yaqinida ikkita kafe bor." }, hl: "There are two cafés",
            note: { en: "Russian and Uzbek start with the place; English starts with There are and puts the place at the end.", ru: "По-русски начинаем с места («Рядом со школой…»), по-английски — с There are, а место в конце.", uz: "O‘zbekchada gap joydan boshlanadi (“Maktabim yaqinida…”), inglizchada esa There are bilan, joy oxirida." },
          },
          { en: "There isn't a microwave in our kitchen.", tr: { ru: "На нашей кухне нет микроволновки.", uz: "Oshxonamizda mikroto‘lqinli pech yo‘q." }, hl: "There isn't" },
          { en: "There aren't any bananas today.", tr: { ru: "Сегодня бананов нет.", uz: "Bugun banan yo‘q." }, hl: "There aren't any" },
          { en: "Is there a market near your house? — Yes, there is.", tr: { ru: "Рядом с твоим домом есть рынок? — Да, есть.", uz: "Uyingiz yaqinida bozor bormi? — Ha, bor." }, hl: "Is there" },
          {
            en: "Are there any chairs in the kitchen? — No, there aren't.", tr: { ru: "На кухне есть стулья? — Нет.", uz: "Oshxonada stul bormi? — Yo‘q." }, hl: "Are there",
            note: { en: "Short answers repeat there + is/are. Not “No, there isn't” for plurals.", ru: "В кратком ответе повторяем there + is/are. С множественным числом — aren't, а не isn't.", uz: "Qisqa javobda there + is/are takrorlanadi. Ko‘plikda isn't emas, aren't." },
          },
          { en: "There is a big market in Samarkand.", tr: { ru: "В Самарканде есть большой рынок.", uz: "Samarqandda katta bozor bor." }, hl: "There is a big market" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "fridge", ipa: "/frɪdʒ/", pos: "noun", def: { en: "a cold box in the kitchen that keeps food fresh", ru: "холодный шкаф на кухне, где продукты остаются свежими", uz: "oshxonadagi ovqatni yangi saqlaydigan sovuq shkaf" }, tr: { ru: "холодильник", uz: "muzlatgich" }, ex: "There is some juice in the fridge.", exTr: { ru: "В холодильнике есть сок.", uz: "Muzlatgichda sharbat bor." } },
          { w: "kitchen", ipa: "/ˈkɪtʃ.ɪn/", pos: "noun", def: { en: "the room where you cook", ru: "комната, где готовят еду", uz: "ovqat pishiriladigan xona" }, tr: { ru: "кухня", uz: "oshxona" }, ex: "There are four chairs in our kitchen.", exTr: { ru: "На нашей кухне четыре стула.", uz: "Oshxonamizda to‘rtta stul bor." } },
          { w: "cupboard", ipa: "/ˈkʌb.əd/", pos: "noun", def: { en: "furniture with doors for plates, cups and food. The p is silent!", ru: "мебель с дверцами для тарелок, чашек и продуктов. Буква p не читается!", uz: "tarelka, chashka va oziq-ovqat uchun eshikli mebel. p harfi o‘qilmaydi!" }, tr: { ru: "шкаф (кухонный)", uz: "shkaf (oshxona javoni)" }, ex: "The cups are in the cupboard.", exTr: { ru: "Чашки в шкафу.", uz: "Chashkalar shkafda." } },
          { w: "shelf", ipa: "/ʃelf/", pos: "noun", def: { en: "a flat board on a wall or in a cupboard; you put things on it", ru: "плоская доска на стене или в шкафу, на неё ставят вещи", uz: "devordagi yoki shkafdagi yassi taxta, ustiga narsa qo‘yiladi" }, tr: { ru: "полка", uz: "tokcha, javon" }, ex: "There are three jars on the shelf.", exTr: { ru: "На полке три банки.", uz: "Tokchada uchta banka bor." } },
          { w: "plate", ipa: "/pleɪt/", pos: "noun", def: { en: "a flat round dish for food", ru: "плоская круглая посуда для еды", uz: "ovqat uchun yassi dumaloq idish" }, tr: { ru: "тарелка", uz: "tarelka" }, ex: "There is bread on my plate.", exTr: { ru: "У меня на тарелке хлеб.", uz: "Tarelkamda non bor." } },
          { w: "bowl", ipa: "/bəʊl/", pos: "noun", def: { en: "a deep round dish for soup, rice or fruit", ru: "глубокая круглая посуда для супа, риса или фруктов", uz: "sho‘rva, guruch yoki meva uchun chuqur dumaloq idish" }, tr: { ru: "миска", uz: "kosa" }, ex: "There are five apples in the bowl.", exTr: { ru: "В миске пять яблок.", uz: "Kosada beshta olma bor." } },
          { w: "cup", ipa: "/kʌp/", pos: "noun", def: { en: "a small container with a handle for hot drinks", ru: "небольшая посуда с ручкой для горячих напитков", uz: "issiq ichimliklar uchun dastali kichik idish" }, tr: { ru: "чашка", uz: "chashka" }, ex: "Is there a clean cup?", exTr: { ru: "Есть чистая чашка?", uz: "Toza chashka bormi?" } },
          { w: "glass", ipa: "/ɡlɑːs/", pos: "noun", def: { en: "a container made of glass for cold drinks", ru: "стеклянная посуда для холодных напитков", uz: "sovuq ichimliklar uchun shisha idish" }, tr: { ru: "стакан", uz: "stakan" }, ex: "There are six glasses in the cupboard.", exTr: { ru: "В шкафу шесть стаканов.", uz: "Shkafda oltita stakan bor." } },
          { w: "bottle", ipa: "/ˈbɒt.əl/", pos: "noun", def: { en: "a tall container for water, juice or milk", ru: "высокая ёмкость для воды, сока или молока", uz: "suv, sharbat yoki sut uchun baland idish" }, tr: { ru: "бутылка", uz: "shisha, butilka" }, ex: "There's a bottle of milk on the table.", exTr: { ru: "На столе бутылка молока.", uz: "Stolda bir shisha sut bor." } },
          { w: "market", ipa: "/ˈmɑː.kɪt/", pos: "noun", def: { en: "a place where people sell fruit, vegetables, meat and other things", ru: "место, где продают фрукты, овощи, мясо и другое", uz: "meva, sabzavot, go‘sht va boshqa narsalar sotiladigan joy" }, tr: { ru: "рынок", uz: "bozor" }, ex: "Is there a market in your town?", exTr: { ru: "В твоём городе есть рынок?", uz: "Shahringizda bozor bormi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, is there any milk in the fridge?", tr: { ru: "Тимур, в холодильнике есть молоко?", uz: "Timur, muzlatgichda sut bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, there is. There's a big bottle.", tr: { ru: "Да, есть. Большая бутылка.", uz: "Ha, bor. Katta bir shisha." } },
          { who: "Madina", voice: "f", text: "Good. Are there any eggs?", tr: { ru: "Хорошо. А яйца есть?", uz: "Yaxshi. Tuxum-chi, bormi?" } },
          { who: "Timur", voice: "m", text: "No, there aren't. But there are some tomatoes and there's some cheese.", tr: { ru: "Нет. Но есть помидоры и немного сыра.", uz: "Yo‘q. Lekin pomidor va ozgina pishloq bor." } },
          { who: "Madina", voice: "f", text: "Is there any bread?", tr: { ru: "А хлеб есть?", uz: "Non bormi?" } },
          { who: "Timur", voice: "m", text: "Yes, there's bread on the table. Let's have breakfast!", tr: { ru: "Да, хлеб на столе. Давай завтракать!", uz: "Ha, non stol ustida. Qani, nonushta qilamiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "In the fridge is milk.", right: "There is milk in the fridge.",
            why: { en: "English needs There is at the start. The place goes at the end.", ru: "По-английски нужно начать с There is, а место поставить в конец — не копируйте порядок русского «В холодильнике есть молоко».", uz: "Ingliz tilida gap There is bilan boshlanadi, joy oxiriga o‘tadi — “Muzlatgichda sut bor” tartibini ko‘chirmang." },
          },
          {
            wrong: "It has a park near my house.", right: "There is a park near my house.",
            why: { en: "есть / bor about a place = there is, not has. has is for an owner: She has got a car.", ru: "«Есть» о месте = there is, а не has. has — для владельца: She has got a car.", uz: "Joy haqidagi “bor” = there is, has emas. has — egasi uchun: She has got a car." },
          },
          {
            wrong: "There is two cups on the table.", right: "There are two cups on the table.",
            why: { en: "Two cups is plural, so use there are.", ru: "Two cups — множественное число, поэтому there are.", uz: "Two cups — ko‘plik, shuning uchun there are." },
          },
          {
            wrong: "There are milk in the bottle.", right: "There is milk in the bottle.",
            why: { en: "milk is uncountable: it takes is, like one thing.", ru: "milk — неисчисляемое, с ним is, как с одним предметом.", uz: "milk — sanalmaydigan ot, u bitta narsa kabi is bilan keladi." },
          },
          {
            wrong: "Is there a bank here? — Yes, there's.", right: "Is there a bank here? — Yes, there is.",
            why: { en: "Never shorten a short Yes answer: Yes, there is. (No, there isn't is fine.)", ru: "Краткий ответ «да» не сокращают: Yes, there is. (No, there isn't — можно.)", uz: "“Ha” qisqa javobi qisqartirilmaydi: Yes, there is. (No, there isn't — mumkin.)" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-there-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ a bottle of water on the table.",
          options: ["There is", "There are", "It has"], answer: 0,
          wrong: {
            1: { en: "a bottle is ONE thing — use there is.", ru: "a bottle — ОДИН предмет, нужно there is.", uz: "a bottle — BITTA narsa, there is kerak." },
            2: { en: "For a place, English says there is, not it has.", ru: "О месте говорят there is, а не it has.", uz: "Joy haqida there is deyiladi, it has emas." },
          },
          hint: { en: "a bottle = one thing.", ru: "a bottle = один предмет.", uz: "a bottle = bitta narsa." },
          why: { en: "One thing (a + noun) → There is a bottle of water on the table.", ru: "Один предмет (a + существительное) → There is a bottle of water on the table.", uz: "Bitta narsa (a + ot) → There is a bottle of water on the table." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e2", kind: "mc", instr: CHOOSE,
          prompt: "___ five apples in the bowl.",
          options: ["There is", "There are", "There have"], answer: 1,
          wrong: {
            0: { en: "five apples is plural — use are.", ru: "five apples — множественное число, нужно are.", uz: "five apples — ko‘plik, are kerak." },
            2: { en: "There have is not English. Use there is / there are.", ru: "There have — так не говорят. Только there is / there are.", uz: "There have deb aytilmaydi. Faqat there is / there are." },
          },
          hint: { en: "How many apples? One or more?", ru: "Сколько яблок — одно или больше?", uz: "Nechta olma — bitta yoki ko‘pmi?" },
          why: { en: "Plural noun → There are five apples in the bowl.", ru: "Множественное число → There are five apples in the bowl.", uz: "Ko‘plikdagi ot → There are five apples in the bowl." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e3", kind: "fill",
          instr: { en: "Write is or are.", ru: "Впишите is или are.", uz: "is yoki are yozing." },
          prompt: "There ___ rice in the big bowl.",
          answer: ["is"],
          tr: { ru: "В большой миске есть рис.", uz: "Katta kosada guruch bor." },
          hint: { en: "Can you count rice?", ru: "Можно ли посчитать рис?", uz: "Guruchni sanab bo‘ladimi?" },
          why: { en: "rice is uncountable, so it takes is: There is rice in the big bowl.", ru: "rice — неисчисляемое, поэтому is: There is rice in the big bowl.", uz: "rice — sanalmaydigan ot, shuning uchun is: There is rice in the big bowl." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e4", kind: "fill",
          instr: { en: "Write the negative form: isn't or aren't.", ru: "Напишите отрицательную форму: isn't или aren't.", uz: "Inkor shaklini yozing: isn't yoki aren't." },
          prompt: "There ___ any eggs in the fridge. Let's buy some.",
          answer: ["aren't", "are not"],
          tr: { ru: "В холодильнике нет яиц. Давай купим.", uz: "Muzlatgichda tuxum yo‘q. Keling, sotib olamiz." },
          hint: { en: "eggs is plural.", ru: "eggs — множественное число.", uz: "eggs — ko‘plik." },
          why: { en: "Plural + negative → there aren't (are not) any eggs.", ru: "Множественное число + отрицание → there aren't (are not) any eggs.", uz: "Ko‘plik + inkor → there aren't (are not) any eggs." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e5", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "___ there any bananas in the bowl? — Yes, there are.",
          answer: ["Are"],
          tr: { ru: "В миске есть бананы? — Да, есть.", uz: "Kosada banan bormi? — Ha, bor." },
          hint: { en: "Look at the answer: Yes, there are.", ru: "Посмотрите на ответ: Yes, there are.", uz: "Javobga qarang: Yes, there are." },
          why: { en: "bananas is plural, so the question starts with Are: Are there any bananas…?", ru: "bananas — множественное число, вопрос начинается с Are: Are there any bananas…?", uz: "bananas — ko‘plik, savol Are bilan boshlanadi: Are there any bananas…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e6", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "fridge", m: { en: "keeps food cold", ru: "хранит еду холодной", uz: "ovqatni sovuq saqlaydi" } },
            { en: "cupboard", m: { en: "furniture with doors for plates and cups", ru: "мебель с дверцами для тарелок и чашек", uz: "tarelka va chashkalar uchun eshikli mebel" } },
            { en: "bowl", m: { en: "a deep dish for soup", ru: "глубокая посуда для супа", uz: "sho‘rva uchun chuqur idish" } },
            { en: "glass", m: { en: "you drink cold water from it", ru: "из него пьют холодную воду", uz: "undan sovuq suv ichiladi" } },
            { en: "market", m: { en: "a place where people sell fruit and meat", ru: "место, где продают фрукты и мясо", uz: "meva va go‘sht sotiladigan joy" } },
          ],
          hint: { en: "Think of your own kitchen and your town.", ru: "Представьте свою кухню и свой город.", uz: "O‘z oshxonangiz va shahringizni tasavvur qiling." },
          why: { en: "fridge — cold; cupboard — doors; bowl — soup; glass — cold drinks; market — selling food.", ru: "fridge — холод; cupboard — дверцы; bowl — суп; glass — холодные напитки; market — продают еду.", uz: "fridge — sovuq; cupboard — eshiklar; bowl — sho‘rva; glass — sovuq ichimlik; market — ovqat sotiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e7", kind: "order", instr: ORDER_Q,
          words: ["Is", "there", "a", "market", "near", "your", "house?"],
          tr: { ru: "Рядом с твоим домом есть рынок?", uz: "Uyingiz yaqinida bozor bormi?" },
          hint: { en: "Is + there + a + thing + place?", ru: "Is + there + a + предмет + место?", uz: "Is + there + a + narsa + joy?" },
          why: { en: "In a question, is comes before there: Is there a market near your house?", ru: "В вопросе is стоит перед there: Is there a market near your house?", uz: "So‘roq gapda is there dan oldin keladi: Is there a market near your house?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e8", kind: "order", instr: ORDER_Q,
          words: ["Are", "there", "any", "glasses", "on", "the", "table?"], extra: ["is"],
          tr: { ru: "На столе есть стаканы?", uz: "Stolda stakan bormi?" },
          hint: { en: "glasses is plural. One word is extra.", ru: "glasses — множественное число. Одно слово лишнее.", uz: "glasses — ko‘plik. Bitta so‘z ortiqcha." },
          why: { en: "Plural → Are there any glasses on the table? “is” is extra.", ru: "Множественное число → Are there any glasses on the table? is — лишнее.", uz: "Ko‘plik → Are there any glasses on the table? is — ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e9", kind: "fix", instr: FIX,
          sentence: "There is three bananas on the plate.", at: 1, answer: ["are"],
          hint: { en: "three bananas — one or many?", ru: "three bananas — один или много?", uz: "three bananas — bitta yoki ko‘p?" },
          why: { en: "Three bananas is plural: There are three bananas on the plate.", ru: "Три банана — множественное число: There are three bananas on the plate.", uz: "Uchta banan — ko‘plik: There are three bananas on the plate." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e10", kind: "fix", instr: FIX,
          sentence: "In our town there has a big market.", at: 4, answer: ["is"],
          hint: { en: "“bor” / “есть” about a place is not has.", ru: "«Есть» о месте — это не has.", uz: "Joy haqidagi “bor” — bu has emas." },
          why: { en: "There + is: In our town there is a big market. There has is never correct.", ru: "There + is: In our town there is a big market. There has — всегда ошибка.", uz: "There + is: In our town there is a big market. There has — har doim xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e11", kind: "mc",
          instr: { en: "Choose the correct short answer.", ru: "Выберите правильный краткий ответ.", uz: "To‘g‘ri qisqa javobni tanlang." },
          prompt: "Is there a café near here?",
          options: ["Yes, there's.", "Yes, there is.", "Yes, it is."], answer: 1,
          wrong: {
            0: { en: "A short Yes answer is never shortened.", ru: "Краткий ответ «да» не сокращают.", uz: "“Ha” qisqa javobi qisqartirilmaydi." },
            2: { en: "The question has there, so the answer has there too.", ru: "В вопросе there — значит, и в ответе there.", uz: "Savolda there bor — javobda ham there bo‘ladi." },
          },
          hint: { en: "Repeat there + is.", ru: "Повторите there + is.", uz: "there + is ni takrorlang." },
          why: { en: "Is there…? — Yes, there is. / No, there isn't.", ru: "Is there…? — Yes, there is. / No, there isn't.", uz: "Is there…? — Yes, there is. / No, there isn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["There is some bread on the table.", "There are a big cake in the kitchen.", "Are there any tomatoes?", "Is there two cups on the shelf?", "There's an orange in my bag."],
          answer: [0, 2, 4],
          hint: { en: "Check: one thing / uncountable → is; plural → are.", ru: "Проверьте: один предмет / неисчисляемое → is; множественное → are.", uz: "Tekshiring: bitta narsa / sanalmaydigan → is; ko‘plik → are." },
          why: { en: "bread (uncountable) → is; tomatoes (plural) → are; an orange (one) → is. “a big cake” needs is, and “two cups” needs Are there.", ru: "bread (неисчисляемое) → is; tomatoes (мн. ч.) → are; an orange (один) → is. С a big cake нужно is, а с two cups — Are there.", uz: "bread (sanalmaydigan) → is; tomatoes (ko‘plik) → are; an orange (bitta) → is. a big cake bilan is, two cups bilan Are there kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e13", kind: "listen", instr: LISTEN,
          say: "In our kitchen there is a big table and there are four chairs, but there isn't a microwave.",
          prompt: "How many chairs are there in the kitchen?",
          options: ["Two", "Three", "Four"], answer: 2,
          hint: { en: "Listen for “there are … chairs”.", ru: "Слушайте «there are … chairs».", uz: "“there are … chairs” ga quloq soling." },
          why: { en: "She says: there are four chairs.", ru: "Говорится: there are four chairs — четыре стула.", uz: "Aytiladi: there are four chairs — to‘rtta stul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e14", kind: "listen", instr: LISTEN,
          say: "Mum, there isn't any bread, but there are six eggs and there's a lot of milk.",
          prompt: "What is NOT in the house?",
          options: ["bread", "eggs", "milk"], answer: 0,
          wrong: {
            1: { en: "There ARE six eggs.", ru: "Яйца ЕСТЬ — шесть штук.", uz: "Tuxum BOR — oltita." },
            2: { en: "There's a lot of milk.", ru: "Молока много: there's a lot of milk.", uz: "Sut ko‘p: there's a lot of milk." },
          },
          hint: { en: "Listen for isn't.", ru: "Слушайте isn't.", uz: "isn't so‘ziga quloq soling." },
          why: { en: "There isn't any bread — the bread is missing.", ru: "There isn't any bread — хлеба нет.", uz: "There isn't any bread — non yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-there-e15", kind: "dict", instr: DICT,
          say: "There are two cups on the shelf.",
          answer: ["There are two cups on the shelf.", "There are 2 cups on the shelf."],
          hint: { en: "Seven words. Plural → are.", ru: "Семь слов. Множественное число → are.", uz: "Yetti so‘z. Ko‘plik → are." },
          why: { en: "There are two cups on the shelf. — two cups is plural, so there are.", ru: "There are two cups on the shelf. — two cups во множественном числе, поэтому there are.", uz: "There are two cups on the shelf. — two cups ko‘plikda, shuning uchun there are." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say two true sentences about your kitchen.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите два правдивых предложения о своей кухне.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin oshxonangiz haqida ikkita rost gap ayting.",
        },
        lines: [
          { voice: "f", text: "There is a big fridge in my kitchen.", tr: { ru: "На моей кухне большой холодильник.", uz: "Oshxonamda katta muzlatgich bor." } },
          { voice: "m", text: "There are three cups on the shelf.", tr: { ru: "На полке три чашки.", uz: "Tokchada uchta chashka bor." } },
          { voice: "f2", text: "There isn't any bread today.", tr: { ru: "Сегодня хлеба нет.", uz: "Bugun non yo‘q." } },
          { voice: "m2", text: "Is there a market near your house?", tr: { ru: "Рядом с твоим домом есть рынок?", uz: "Uyingiz yaqinida bozor bormi?" } },
          { voice: "f", text: "Yes, there is. There's a big market.", tr: { ru: "Да, есть. Там большой рынок.", uz: "Ha, bor. Katta bozor bor." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Describe your kitchen in 5–6 sentences. Use there is, there are, there isn't and there aren't. What is in the fridge today?",
          ru: "Опишите свою кухню в 5–6 предложениях. Используйте there is, there are, there isn't и there aren't. Что сегодня в холодильнике?",
          uz: "Oshxonangizni 5–6 ta gapda tasvirlang. there is, there are, there isn't va there aren't dan foydalaning. Bugun muzlatgichda nima bor?",
        },
        tips: [
          { en: "One thing or milk/rice → there is; plural → there are.", ru: "Один предмет или milk/rice → there is; множественное → there are.", uz: "Bitta narsa yoki milk/rice → there is; ko‘plik → there are." },
          { en: "Put the place at the end: …in the fridge.", ru: "Место ставьте в конец: …in the fridge.", uz: "Joyni oxiriga qo‘ying: …in the fridge." },
          { en: "Negative with plurals: There aren't any…", ru: "Отрицание с множественным числом: There aren't any…", uz: "Ko‘plik bilan inkor: There aren't any…" },
        ],
        model: "There is a small kitchen in our flat. There is a big fridge and there are six chairs. In the fridge there is milk, cheese and some eggs. There aren't any bananas today. There isn't a microwave, but there is a new oven.",
        modelTr: {
          ru: "В нашей квартире маленькая кухня. Там большой холодильник и шесть стульев. В холодильнике есть молоко, сыр и несколько яиц. Сегодня бананов нет. Микроволновки нет, но есть новая духовка.",
          uz: "Kvartiramizda kichkina oshxona bor. Unda katta muzlatgich va oltita stul bor. Muzlatgichda sut, pishloq va bir nechta tuxum bor. Bugun banan yo‘q. Mikroto‘lqinli pech yo‘q, lekin yangi duxovka bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-there-q1", kind: "mc", instr: CHOOSE,
        prompt: "There ___ some water in the bottle.",
        options: ["is", "are"], answer: 0,
        hint: { en: "Can you count water?", ru: "Можно ли посчитать воду?", uz: "Suvni sanab bo‘ladimi?" },
        why: { en: "water is uncountable → There is some water in the bottle.", ru: "water — неисчисляемое → There is some water in the bottle.", uz: "water — sanalmaydigan → There is some water in the bottle." },
      },
      {
        id: "a1-there-q2", kind: "fill",
        instr: { en: "Write the negative form: isn't or aren't.", ru: "Напишите отрицательную форму: isn't или aren't.", uz: "Inkor shaklini yozing: isn't yoki aren't." },
        prompt: "There ___ a fridge in the classroom.",
        answer: ["isn't", "is not"],
        tr: { ru: "В классе нет холодильника.", uz: "Sinfda muzlatgich yo‘q." },
        hint: { en: "a fridge = one thing.", ru: "a fridge = один предмет.", uz: "a fridge = bitta narsa." },
        why: { en: "One thing + negative → There isn't (is not) a fridge.", ru: "Один предмет + отрицание → There isn't (is not) a fridge.", uz: "Bitta narsa + inkor → There isn't (is not) a fridge." },
      },
      {
        id: "a1-there-q3", kind: "mc", instr: CHOOSE,
        prompt: "Are there any cups in the cupboard? — No, there ___.",
        options: ["isn't", "aren't", "don't"], answer: 1,
        wrong: {
          0: { en: "cups is plural → aren't.", ru: "cups — множественное число → aren't.", uz: "cups — ko‘plik → aren't." },
          2: { en: "No do/don't with there is / there are.", ru: "С there is / there are не используют do/don't.", uz: "there is / there are bilan do/don't ishlatilmaydi." },
        },
        hint: { en: "The question starts with Are.", ru: "Вопрос начинается с Are.", uz: "Savol Are bilan boshlanadi." },
        why: { en: "Are there…? — No, there aren't.", ru: "Are there…? — No, there aren't.", uz: "Are there…? — No, there aren't." },
      },
      {
        id: "a1-there-q4", kind: "order", instr: ORDER_Q,
        words: ["Is", "there", "a", "fridge", "in", "the", "kitchen?"],
        tr: { ru: "На кухне есть холодильник?", uz: "Oshxonada muzlatgich bormi?" },
        hint: { en: "Is + there + a + thing + place?", ru: "Is + there + a + предмет + место?", uz: "Is + there + a + narsa + joy?" },
        why: { en: "Is there a fridge in the kitchen? — is comes before there in a question.", ru: "Is there a fridge in the kitchen? — в вопросе is стоит перед there.", uz: "Is there a fridge in the kitchen? — so‘roq gapda is there dan oldin." },
      },
      {
        id: "a1-there-q5", kind: "fix", instr: FIX,
        sentence: "There are a bottle of juice in the fridge.", at: 1, answer: ["is"],
        hint: { en: "a bottle = one thing.", ru: "a bottle = один предмет.", uz: "a bottle = bitta narsa." },
        why: { en: "a bottle is singular: There is a bottle of juice in the fridge.", ru: "a bottle — единственное число: There is a bottle of juice in the fridge.", uz: "a bottle — birlik: There is a bottle of juice in the fridge." },
      },
    ],
  },
  {
    id: "a1-count", level: "a1", unit: "a1-u4", title: "Countable and uncountable nouns",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to tell countable nouns (an egg, two eggs) from uncountable ones (rice, water, money, advice) and count food with a bottle of, a cup of, a piece of.",
      ru: "Вы научитесь отличать исчисляемые существительные (an egg, two eggs) от неисчисляемых (rice, water, money, advice) и считать продукты с помощью a bottle of, a cup of, a piece of.",
      uz: "Siz sanaladigan otlarni (an egg, two eggs) sanalmaydigan otlardan (rice, water, money, advice) ajrata olasiz va ovqatni a bottle of, a cup of, a piece of yordamida sanay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Can you count it?", ru: "Можно ли это посчитать?", uz: "Buni sanab bo‘ladimi?" },
        body: {
          en: "Countable nouns are things you can count: one apple, two apples; an egg, six eggs. They take a/an in the singular and -s in the plural. Uncountable nouns are things you cannot count one by one: rice, water, milk, sugar, bread, meat, cheese, tea, money, information, advice. They have NO a/an, NO -s, and the verb is singular: The rice is hot.",
          ru: "Исчисляемые существительные можно посчитать: one apple, two apples; an egg, six eggs. В единственном числе у них a/an, во множественном — окончание -s. Неисчисляемые нельзя посчитать по одному: rice, water, milk, sugar, bread, meat, cheese, tea, money, information, advice. У них НЕТ a/an, НЕТ -s, а глагол в единственном числе: The rice is hot. — Рис горячий.",
          uz: "Sanaladigan otlarni sanash mumkin: one apple, two apples; an egg, six eggs. Birlikda a/an, ko‘plikda -s oladi. Sanalmaydigan otlarni bittalab sanab bo‘lmaydi: rice, water, milk, sugar, bread, meat, cheese, tea, money, information, advice. Ularda a/an ham, -s ham YO‘Q, fe’l esa birlikda bo‘ladi: The rice is hot. — Guruch issiq.",
        },
        rules: [
          { en: "Countable: an egg · two eggs · a tomato · three tomatoes.", ru: "Исчисляемые: an egg · two eggs · a tomato · three tomatoes.", uz: "Sanaladigan: an egg · two eggs · a tomato · three tomatoes." },
          { en: "Uncountable: rice, bread, water — NOT a rice, a bread, breads, waters.", ru: "Неисчисляемые: rice, bread, water — НЕ a rice, a bread, breads, waters.", uz: "Sanalmaydigan: rice, bread, water — a rice, a bread, breads, waters EMAS." },
          { en: "Careful! money, information and advice are uncountable in English, but деньги, советы and maslahatlar are plural. Say: The money is here. She gives good advice.", ru: "Внимание! money, information, advice в английском неисчисляемые, хотя «деньги» и «советы» по-русски во множественном числе. Говорим: The money is here. She gives good advice.", uz: "Diqqat! money, information va advice ingliz tilida sanalmaydi, garchi “maslahatlar” ko‘plikda bo‘lsa ham. To‘g‘risi: The money is here. She gives good advice." },
        ],
        pattern: "a/an + countable · countable + -s · uncountable: no a/an, no -s, + is",
      },
      {
        t: "explain",
        head: { en: "A bottle of water, a piece of bread", ru: "A bottle of water, a piece of bread", uz: "A bottle of water, a piece of bread" },
        body: {
          en: "To count uncountable things, use a container or a unit + of: a bottle of water, a glass of juice, a cup of tea, a bowl of soup, a piece of cake, a loaf of bread, a kilo of rice. For more than one, put -s on the container, not on the food: two cups of tea, three kilos of rice. A piece of works for advice too: a piece of advice.",
          ru: "Чтобы посчитать неисчисляемое, используем ёмкость или меру + of: a bottle of water (бутылка воды), a glass of juice (стакан сока), a cup of tea (чашка чая), a bowl of soup (тарелка супа), a piece of cake (кусок торта), a loaf of bread (буханка хлеба), a kilo of rice (килограмм риса). Если больше одного, -s добавляем к ёмкости, а не к продукту: two cups of tea, three kilos of rice. A piece of подходит и для совета: a piece of advice — один совет.",
          uz: "Sanalmaydigan narsani sanash uchun idish yoki o‘lchov + of ishlatiladi: a bottle of water (bir shisha suv), a glass of juice (bir stakan sharbat), a cup of tea (bir chashka choy), a bowl of soup (bir kosa sho‘rva), a piece of cake (bir bo‘lak tort), a loaf of bread (bitta non), a kilo of rice (bir kilo guruch). Birdan ko‘p bo‘lsa, -s ovqatga emas, idishga qo‘shiladi: two cups of tea, three kilos of rice. A piece of maslahat uchun ham ishlatiladi: a piece of advice — bitta maslahat.",
        },
        rules: [
          { en: "a bottle of water · a glass of milk · a cup of tea · a bowl of soup", ru: "a bottle of water · a glass of milk · a cup of tea · a bowl of soup", uz: "a bottle of water · a glass of milk · a cup of tea · a bowl of soup" },
          { en: "a piece of bread / cake / cheese / advice · a loaf of bread · a kilo of meat", ru: "a piece of bread / cake / cheese / advice · a loaf of bread · a kilo of meat", uz: "a piece of bread / cake / cheese / advice · a loaf of bread · a kilo of meat" },
          { en: "Plural: two cups of tea — NOT two cup of teas.", ru: "Множественное число: two cups of tea — НЕ two cup of teas.", uz: "Ko‘plik: two cups of tea — two cup of teas EMAS." },
        ],
        pattern: "a / two + container(-s) + of + uncountable noun",
      },
      {
        t: "examples",
        items: [
          { en: "I eat an apple every day.", tr: { ru: "Я каждый день съедаю яблоко.", uz: "Men har kuni bitta olma yeyman." }, hl: "an apple" },
          { en: "There are three tomatoes in the bag.", tr: { ru: "В пакете три помидора.", uz: "Paketda uchta pomidor bor." }, hl: "three tomatoes" },
          { en: "We usually eat rice with meat.", tr: { ru: "Мы обычно едим рис с мясом.", uz: "Biz odatda guruchni go‘sht bilan yeymiz." }, hl: "rice" },
          {
            en: "My mother buys bread every morning.", tr: { ru: "Мама каждое утро покупает хлеб.", uz: "Onam har kuni ertalab non sotib oladi." }, hl: "bread",
            note: { en: "bread is uncountable: no a, no -s. One whole bread = a loaf of bread.", ru: "bread — неисчисляемое: без a и без -s. Одна буханка = a loaf of bread.", uz: "bread — sanalmaydigan: a ham, -s ham yo‘q. Bitta butun non = a loaf of bread." },
          },
          {
            en: "The money is on the table.", tr: { ru: "Деньги на столе.", uz: "Pul stol ustida." }, hl: "money is",
            note: { en: "деньги is plural in Russian, but money is singular: is, not are.", ru: "«Деньги» по-русски во множественном числе, а money — в единственном: is, а не are.", uz: "money birlikda: are emas, is ishlatiladi." },
          },
          { en: "Thank you for the information.", tr: { ru: "Спасибо за информацию.", uz: "Ma’lumot uchun rahmat." }, hl: "information" },
          {
            en: "My grandmother gives me good advice.", tr: { ru: "Бабушка даёт мне хорошие советы.", uz: "Buvim menga yaxshi maslahatlar beradi." }, hl: "advice",
            note: { en: "No -s on advice. One = a piece of advice.", ru: "У advice нет -s. Один совет = a piece of advice.", uz: "advice -s olmaydi. Bitta maslahat = a piece of advice." },
          },
          { en: "I drink a glass of water in the morning.", tr: { ru: "Утром я выпиваю стакан воды.", uz: "Ertalab bir stakan suv ichaman." }, hl: "a glass of water" },
          { en: "She has a piece of cake after lunch.", tr: { ru: "После обеда она съедает кусочек торта.", uz: "U tushlikdan keyin bir bo‘lak tort yeydi." }, hl: "a piece of cake" },
          {
            en: "He drinks two cups of tea in the morning.", tr: { ru: "Утром он выпивает две чашки чая.", uz: "U ertalab ikki chashka choy ichadi." }, hl: "two cups of tea",
            note: { en: "The -s goes on cups, not on tea.", ru: "-s добавляется к cups, а не к tea.", uz: "-s tea ga emas, cups ga qo‘shiladi." },
          },
          { en: "Can you buy a kilo of sugar?", tr: { ru: "Можешь купить килограмм сахара?", uz: "Bir kilo shakar olib kela olasanmi?" }, hl: "a kilo of sugar" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "rice", ipa: "/raɪs/", pos: "noun (uncountable)", def: { en: "small white grains; we cook plov with it", ru: "мелкие белые зёрна, из них готовят плов", uz: "mayda oq donlar, undan palov pishiriladi" }, tr: { ru: "рис", uz: "guruch" }, ex: "There is a lot of rice in the plov.", exTr: { ru: "В плове много риса.", uz: "Palovda guruch ko‘p." } },
          { w: "bread", ipa: "/bred/", pos: "noun (uncountable)", def: { en: "food made from flour and baked; we eat it every day", ru: "еда из муки, которую пекут; её едят каждый день", uz: "undan yopiladigan ovqat; uni har kuni yeymiz" }, tr: { ru: "хлеб", uz: "non" }, ex: "This bread is still warm.", exTr: { ru: "Этот хлеб ещё тёплый.", uz: "Bu non hali iliq." } },
          { w: "meat", ipa: "/miːt/", pos: "noun (uncountable)", def: { en: "food from animals, for example beef or lamb", ru: "еда из животных, например говядина или баранина", uz: "hayvondan olinadigan ovqat, masalan mol yoki qo‘y go‘shti" }, tr: { ru: "мясо", uz: "go‘sht" }, ex: "We need a kilo of meat for the soup.", exTr: { ru: "Для супа нам нужен килограмм мяса.", uz: "Sho‘rva uchun bir kilo go‘sht kerak." } },
          { w: "cheese", ipa: "/tʃiːz/", pos: "noun (uncountable)", def: { en: "a yellow or white food made from milk", ru: "жёлтый или белый продукт из молока", uz: "sutdan tayyorlanadigan sariq yoki oq mahsulot" }, tr: { ru: "сыр", uz: "pishloq" }, ex: "Can I have a piece of cheese?", exTr: { ru: "Можно мне кусочек сыра?", uz: "Menga bir bo‘lak pishloq bera olasizmi?" } },
          { w: "sugar", ipa: "/ˈʃʊɡ.ə/", pos: "noun (uncountable)", def: { en: "something sweet you put in tea or cakes", ru: "сладкое вещество, его кладут в чай или торты", uz: "choy yoki tortga solinadigan shirin narsa" }, tr: { ru: "сахар", uz: "shakar" }, ex: "I don't take sugar in my tea.", exTr: { ru: "Я не кладу сахар в чай.", uz: "Men choyga shakar solmayman." } },
          { w: "juice", ipa: "/dʒuːs/", pos: "noun (uncountable)", def: { en: "a drink made from fruit", ru: "напиток из фруктов", uz: "mevadan tayyorlangan ichimlik" }, tr: { ru: "сок", uz: "sharbat" }, ex: "She drinks a glass of apple juice.", exTr: { ru: "Она выпивает стакан яблочного сока.", uz: "U bir stakan olma sharbati ichadi." } },
          { w: "money", ipa: "/ˈmʌn.i/", pos: "noun (uncountable)", def: { en: "what you pay with: coins and notes. It takes is, not are.", ru: "то, чем платят: монеты и купюры. С ним is, а не are.", uz: "to‘lov uchun ishlatiladigan narsa: tanga va qog‘oz pul. are emas, is bilan keladi." }, tr: { ru: "деньги", uz: "pul" }, ex: "The money is in my bag.", exTr: { ru: "Деньги у меня в сумке.", uz: "Pul sumkamda." } },
          { w: "information", ipa: "/ˌɪn.fəˈmeɪ.ʃən/", pos: "noun (uncountable)", def: { en: "facts about something; no -s and no an", ru: "сведения о чём-то; без -s и без an", uz: "biror narsa haqidagi dalillar; -s va an olmaydi" }, tr: { ru: "информация", uz: "ma’lumot" }, ex: "The information is on the website.", exTr: { ru: "Информация есть на сайте.", uz: "Ma’lumot saytda bor." } },
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun (uncountable)", def: { en: "words that tell someone what is good to do; one = a piece of advice", ru: "слова о том, что лучше сделать; один совет = a piece of advice", uz: "nima qilish yaxshi ekanini aytadigan so‘zlar; bittasi = a piece of advice" }, tr: { ru: "совет, советы", uz: "maslahat" }, ex: "Thank you for your advice.", exTr: { ru: "Спасибо за совет.", uz: "Maslahatingiz uchun rahmat." } },
          { w: "piece", ipa: "/piːs/", pos: "noun", def: { en: "one part of something: a piece of cake, a piece of bread", ru: "часть чего-то: a piece of cake, a piece of bread", uz: "biror narsaning bir qismi: a piece of cake, a piece of bread" }, tr: { ru: "кусок", uz: "bo‘lak" }, ex: "Have a piece of cake!", exTr: { ru: "Возьми кусочек торта!", uz: "Bir bo‘lak tort oling!" } },
          { w: "loaf", ipa: "/ləʊf/", pos: "noun", def: { en: "one whole bread; plural: loaves", ru: "целый хлеб, буханка; мн. ч. loaves", uz: "bitta butun non; ko‘pligi: loaves" }, tr: { ru: "буханка", uz: "bitta non" }, ex: "Please buy a loaf of bread.", exTr: { ru: "Купи, пожалуйста, буханку хлеба.", uz: "Iltimos, bitta non olib keling." } },
          { w: "kilo", ipa: "/ˈkiː.ləʊ/", pos: "noun", def: { en: "1,000 grams: a kilo of rice, two kilos of apples", ru: "1000 граммов: a kilo of rice, two kilos of apples", uz: "1000 gramm: a kilo of rice, two kilos of apples" }, tr: { ru: "килограмм", uz: "kilogramm" }, ex: "Two kilos of carrots, please.", exTr: { ru: "Два килограмма моркови, пожалуйста.", uz: "Ikki kilo sabzi, iltimos." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Grandma", voice: "f2", text: "Aziz, I want to cook plov today. Is there any rice?", tr: { ru: "Азиз, я хочу сегодня приготовить плов. Рис есть?", uz: "Aziz, bugun palov qilmoqchiman. Guruch bormi?" } },
          { who: "Aziz", voice: "m", text: "Yes, there's a kilo of rice in the cupboard.", tr: { ru: "Да, в шкафу килограмм риса.", uz: "Ha, shkafda bir kilo guruch bor." } },
          { who: "Grandma", voice: "f2", text: "Good. Are there any carrots?", tr: { ru: "Хорошо. А морковь есть?", uz: "Yaxshi. Sabzi bormi?" } },
          { who: "Aziz", voice: "m", text: "Only two carrots. And there isn't any meat.", tr: { ru: "Только две морковки. И мяса нет.", uz: "Faqat ikkita sabzi. Go‘sht esa yo‘q." } },
          { who: "Grandma", voice: "f2", text: "Then please go to the market. Buy two kilos of carrots, a kilo of meat and a loaf of bread.", tr: { ru: "Тогда сходи, пожалуйста, на рынок. Купи два килограмма моркови, килограмм мяса и буханку хлеба.", uz: "Unda bozorga borib kel. Ikki kilo sabzi, bir kilo go‘sht va bitta non ol." } },
          { who: "Aziz", voice: "m", text: "OK. Where is the money?", tr: { ru: "Хорошо. Где деньги?", uz: "Xo‘p. Pul qayerda?" } },
          { who: "Grandma", voice: "f2", text: "The money is on the table. And a piece of advice: buy the bread from Aunt Lola. Her bread is the best!", tr: { ru: "Деньги на столе. И один совет: хлеб покупай у тёти Лолы. У неё самый лучший хлеб!", uz: "Pul stol ustida. Va bitta maslahat: nonni Lola xoladan ol. Uning noni eng zo‘ri!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I buy a bread every day.", right: "I buy bread every day.",
            why: { en: "bread is uncountable: no a. For one whole bread, say a loaf of bread.", ru: "bread — неисчисляемое: без a. Если речь об одной буханке — a loaf of bread.", uz: "bread — sanalmaydigan: a qo‘yilmaydi. Bitta butun non haqida — a loaf of bread." },
          },
          {
            wrong: "The money are in my bag.", right: "The money is in my bag.",
            why: { en: "money is singular in English, so it takes is.", ru: "«Деньги» по-русски во множественном числе, но money — в единственном, поэтому is.", uz: "money ingliz tilida birlikda, shuning uchun is bilan keladi." },
          },
          {
            wrong: "She gives me good advices.", right: "She gives me good advice.",
            why: { en: "advice never takes -s. One = a piece of advice.", ru: "advice никогда не получает -s (хотя «советы» — мн. ч.). Один совет = a piece of advice.", uz: "advice hech qachon -s olmaydi (“maslahatlar” ko‘plikda bo‘lsa ham). Bitta = a piece of advice." },
          },
          {
            wrong: "I need an information about the train.", right: "I need some information about the train.",
            why: { en: "information is uncountable: no an, no -s. Use some or the.", ru: "information — неисчисляемое: без an и без -s. Используйте some или the.", uz: "information — sanalmaydigan: an va -s yo‘q. some yoki the ishlating." },
          },
          {
            wrong: "He drinks two cup of teas.", right: "He drinks two cups of tea.",
            why: { en: "The container takes -s (cups); the uncountable food does not (tea).", ru: "-s получает ёмкость (cups), а неисчисляемый продукт (tea) — нет.", uz: "-s ni idish oladi (cups), sanalmaydigan ovqat (tea) esa olmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-count-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which word is uncountable?",
          options: ["apple", "egg", "rice", "tomato"], answer: 2,
          hint: { en: "Which one can you NOT count one by one?", ru: "Что НЕЛЬЗЯ посчитать по одному?", uz: "Qaysi birini bittalab sanab BO‘LMAYDI?" },
          why: { en: "You can say two apples, three eggs, four tomatoes — but not two rices. rice is uncountable.", ru: "Можно сказать two apples, three eggs, four tomatoes, но не two rices. rice — неисчисляемое.", uz: "two apples, three eggs, four tomatoes deyish mumkin, lekin two rices emas. rice — sanalmaydigan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e2", kind: "multi",
          instr: { en: "Choose all the uncountable nouns.", ru: "Выберите все неисчисляемые существительные.", uz: "Barcha sanalmaydigan otlarni tanlang." },
          prompt: "Which nouns are uncountable?",
          options: ["water", "banana", "money", "advice", "cup", "bread"], answer: [0, 2, 3, 5],
          hint: { en: "Can you say two …s? If not, it is uncountable.", ru: "Можно ли сказать two …s? Если нет — неисчисляемое.", uz: "two …s deyish mumkinmi? Yo‘q bo‘lsa — sanalmaydigan." },
          why: { en: "water, money, advice and bread are uncountable. two bananas and two cups are fine, so banana and cup are countable.", ru: "water, money, advice и bread — неисчисляемые. two bananas и two cups — можно, значит, banana и cup исчисляемые.", uz: "water, money, advice va bread — sanalmaydigan. two bananas va two cups deyish mumkin, demak banana va cup sanaladigan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e3", kind: "mc", instr: CHOOSE,
          prompt: "I have ___ orange in my bag.",
          options: ["a", "an", "(no word)"], answer: 1,
          wrong: {
            0: { en: "orange starts with a vowel sound — use an.", ru: "orange начинается с гласного звука — нужно an.", uz: "orange unli tovush bilan boshlanadi — an kerak." },
            2: { en: "orange is countable: one orange needs an.", ru: "orange — исчисляемое: перед одним апельсином нужно an.", uz: "orange — sanaladigan: bitta apelsin oldidan an kerak." },
          },
          hint: { en: "Countable + vowel sound.", ru: "Исчисляемое + гласный звук.", uz: "Sanaladigan + unli tovush." },
          why: { en: "orange is countable and starts with a vowel sound: an orange.", ru: "orange — исчисляемое и начинается с гласного: an orange.", uz: "orange — sanaladigan va unli bilan boshlanadi: an orange." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e4", kind: "mc", instr: CHOOSE,
          prompt: "Let's buy ___ for the tea.",
          options: ["a milk", "milk", "milks"], answer: 1,
          wrong: {
            0: { en: "milk is uncountable: no a.", ru: "milk — неисчисляемое: без a.", uz: "milk — sanalmaydigan: a qo‘yilmaydi." },
            2: { en: "Uncountable nouns have no -s.", ru: "У неисчисляемых нет -s.", uz: "Sanalmaydigan otlar -s olmaydi." },
          },
          hint: { en: "Can you count milk?", ru: "Можно ли посчитать молоко?", uz: "Sutni sanab bo‘ladimi?" },
          why: { en: "milk is uncountable — no a/an and no -s: Let's buy milk.", ru: "milk — неисчисляемое: без a/an и без -s: Let's buy milk.", uz: "milk — sanalmaydigan: a/an ham, -s ham yo‘q: Let's buy milk." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e5", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините выражение с его значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "a loaf of bread", m: { en: "one whole bread", ru: "буханка хлеба", uz: "bitta butun non" } },
            { en: "a piece of advice", m: { en: "one helpful idea from a person", ru: "один совет", uz: "bitta maslahat" } },
            { en: "a bottle of water", m: { en: "water in a plastic or glass container", ru: "бутылка воды", uz: "bir shisha suv" } },
            { en: "a kilo of rice", m: { en: "1,000 grams of rice", ru: "килограмм риса", uz: "bir kilo guruch" } },
            { en: "a cup of tea", m: { en: "a hot drink in a cup", ru: "чашка чая", uz: "bir chashka choy" } },
          ],
          hint: { en: "Look at the container: loaf, piece, bottle, kilo, cup.", ru: "Смотрите на ёмкость: loaf, piece, bottle, kilo, cup.", uz: "Idishga qarang: loaf, piece, bottle, kilo, cup." },
          why: { en: "loaf = a whole bread; a piece of advice = one advice; bottle, kilo and cup tell us how much.", ru: "loaf — целый хлеб; a piece of advice — один совет; bottle, kilo и cup показывают количество.", uz: "loaf — butun non; a piece of advice — bitta maslahat; bottle, kilo va cup miqdorni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "She eats a ___ of cake after dinner.",
          answer: ["piece", "slice"],
          tr: { ru: "После ужина она съедает кусок торта.", uz: "U kechki ovqatdan keyin bir bo‘lak tort yeydi." },
          hint: { en: "One part of the cake.", ru: "Одна часть торта.", uz: "Tortning bir qismi." },
          why: { en: "a piece of cake = one part of a cake.", ru: "a piece of cake — кусок торта.", uz: "a piece of cake — bir bo‘lak tort." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e7", kind: "fill",
          instr: { en: "Write the container in the plural.", ru: "Напишите ёмкость во множественном числе.", uz: "Idish nomini ko‘plikda yozing." },
          prompt: "He drinks three ___ of tea every day.",
          answer: ["cups", "glasses", "mugs"],
          tr: { ru: "Он выпивает три чашки чая каждый день.", uz: "U har kuni uch chashka choy ichadi." },
          hint: { en: "The -s goes on the container, not on tea.", ru: "-s добавляется к ёмкости, а не к tea.", uz: "-s tea ga emas, idishga qo‘shiladi." },
          why: { en: "three cups of tea — the container is plural, tea stays the same.", ru: "three cups of tea — ёмкость во множественном числе, tea не меняется.", uz: "three cups of tea — idish ko‘plikda, tea o‘zgarmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e8", kind: "fix", instr: FIX,
          sentence: "My father gives me good advices.", at: 5, answer: ["advice"],
          hint: { en: "Which noun never takes -s?", ru: "Какое существительное никогда не получает -s?", uz: "Qaysi ot hech qachon -s olmaydi?" },
          why: { en: "advice is uncountable: My father gives me good advice.", ru: "advice — неисчисляемое: My father gives me good advice.", uz: "advice — sanalmaydigan: My father gives me good advice." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e9", kind: "fix", instr: FIX,
          sentence: "The money are on the table.", at: 2, answer: ["is"],
          hint: { en: "Is money singular or plural in English?", ru: "money в английском — единственное или множественное число?", uz: "money ingliz tilida birlikmi yoki ko‘plikmi?" },
          why: { en: "money is uncountable and takes is: The money is on the table.", ru: "money — неисчисляемое, с ним is: The money is on the table.", uz: "money — sanalmaydigan, is bilan keladi: The money is on the table." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e10", kind: "fix", instr: FIX,
          sentence: "I need an information about the bus.", at: 2, answer: ["some", "the"],
          hint: { en: "information is uncountable.", ru: "information — неисчисляемое.", uz: "information — sanalmaydigan." },
          why: { en: "No an with uncountable nouns: I need some information about the bus.", ru: "С неисчисляемыми an не ставится: I need some information about the bus.", uz: "Sanalmaydigan ot bilan an qo‘yilmaydi: I need some information about the bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e11", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["I eat a rice every day.", "I eat rices every day.", "I eat rice every day."], answer: 2,
          wrong: {
            0: { en: "rice is uncountable: no a.", ru: "rice — неисчисляемое: без a.", uz: "rice — sanalmaydigan: a yo‘q." },
            1: { en: "rice has no plural -s.", ru: "У rice нет множественного -s.", uz: "rice ko‘plik -s olmaydi." },
          },
          hint: { en: "No a/an, no -s.", ru: "Без a/an и без -s.", uz: "a/an ham, -s ham yo‘q." },
          why: { en: "Uncountable nouns stand alone: I eat rice every day.", ru: "Неисчисляемое существительное — без a и -s: I eat rice every day.", uz: "Sanalmaydigan ot a va -s siz keladi: I eat rice every day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e12", kind: "order", instr: ORDER_Q,
          words: ["Is", "there", "a", "bottle", "of", "water", "in", "the", "fridge?"],
          tr: { ru: "В холодильнике есть бутылка воды?", uz: "Muzlatgichda bir shisha suv bormi?" },
          hint: { en: "Is there + a bottle of water + place?", ru: "Is there + a bottle of water + место?", uz: "Is there + a bottle of water + joy?" },
          why: { en: "Is there a bottle of water in the fridge? — container + of + water.", ru: "Is there a bottle of water in the fridge? — ёмкость + of + water.", uz: "Is there a bottle of water in the fridge? — idish + of + water." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e13", kind: "order", instr: ORDER,
          words: ["We", "need", "two", "kilos", "of", "rice"], extra: ["rices"],
          tr: { ru: "Нам нужно два килограмма риса.", uz: "Bizga ikki kilo guruch kerak." },
          hint: { en: "-s on the container, not on rice. One word is extra.", ru: "-s у ёмкости, не у rice. Одно слово лишнее.", uz: "-s idishda, rice da emas. Bitta so‘z ortiqcha." },
          why: { en: "We need two kilos of rice. “rices” is wrong — rice has no plural.", ru: "We need two kilos of rice. rices — ошибка, у rice нет множественного числа.", uz: "We need two kilos of rice. rices — xato, rice ko‘plik shakliga ega emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e14", kind: "listen", instr: LISTEN,
          say: "For breakfast I usually have a cup of tea and a piece of bread with cheese.",
          prompt: "What does she drink?",
          options: ["a glass of milk", "a cup of tea", "a bottle of juice"], answer: 1,
          hint: { en: "Listen for a container + of.", ru: "Слушайте ёмкость + of.", uz: "Idish + of ga quloq soling." },
          why: { en: "She has a cup of tea (and a piece of bread with cheese).", ru: "Она пьёт чашку чая (и ест кусок хлеба с сыром).", uz: "U bir chashka choy ichadi (va pishloqli bir bo‘lak non yeydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e15", kind: "listen", instr: LISTEN,
          say: "Please buy two bottles of water and a kilo of sugar.",
          prompt: "What do they need?",
          options: ["two bottles of water and a kilo of sugar", "a bottle of water and two kilos of sugar", "two kilos of water and a bottle of sugar"], answer: 0,
          wrong: {
            1: { en: "Listen again: TWO bottles, ONE kilo.", ru: "Послушайте ещё раз: ДВЕ бутылки, ОДИН килограмм.", uz: "Yana tinglang: IKKI shisha, BIR kilo." },
            2: { en: "Water comes in bottles, sugar in kilos.", ru: "Воду продают в бутылках, сахар — килограммами.", uz: "Suv shishada, shakar kiloda sotiladi." },
          },
          hint: { en: "Count the bottles.", ru: "Посчитайте бутылки.", uz: "Shishalarni sanang." },
          why: { en: "two bottles of water and a kilo of sugar.", ru: "Две бутылки воды и килограмм сахара.", uz: "Ikki shisha suv va bir kilo shakar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-count-e16", kind: "dict", instr: DICT,
          say: "I drink a glass of milk every evening.",
          answer: ["I drink a glass of milk every evening."],
          hint: { en: "Eight words: a glass of …", ru: "Восемь слов: a glass of …", uz: "Sakkiz so‘z: a glass of …" },
          why: { en: "I drink a glass of milk every evening. — milk is uncountable, so we use a glass of.", ru: "I drink a glass of milk every evening. — milk неисчисляемое, поэтому a glass of.", uz: "I drink a glass of milk every evening. — milk sanalmaydi, shuning uchun a glass of." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Be careful: no a and no -s with bread, money and advice.",
          ru: "Послушайте и повторите. Внимание: с bread, money и advice нет a и нет -s.",
          uz: "Tinglang va takrorlang. Diqqat: bread, money va advice bilan a ham, -s ham yo‘q.",
        },
        lines: [
          { voice: "f", text: "I have a glass of milk in the morning.", tr: { ru: "Утром я выпиваю стакан молока.", uz: "Ertalab bir stakan sut ichaman." } },
          { voice: "m", text: "Can you buy a loaf of bread?", tr: { ru: "Можешь купить буханку хлеба?", uz: "Bitta non olib kela olasanmi?" } },
          { voice: "f2", text: "The money is on the table.", tr: { ru: "Деньги на столе.", uz: "Pul stol ustida." } },
          { voice: "m2", text: "Thank you for the information.", tr: { ru: "Спасибо за информацию.", uz: "Ma’lumot uchun rahmat." } },
          { voice: "f", text: "My grandmother gives me good advice.", tr: { ru: "Бабушка даёт мне хорошие советы.", uz: "Buvim menga yaxshi maslahatlar beradi." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "What do you eat and drink on a normal day? Write 4–5 sentences. Use at least four phrases with of: a cup of, a glass of, a piece of, a bowl of, a bottle of.",
          ru: "Что вы едите и пьёте в обычный день? Напишите 4–5 предложений. Используйте минимум четыре выражения с of: a cup of, a glass of, a piece of, a bowl of, a bottle of.",
          uz: "Oddiy kunda nima yeysiz va ichasiz? 4–5 ta gap yozing. of bilan kamida to‘rtta ibora ishlating: a cup of, a glass of, a piece of, a bowl of, a bottle of.",
        },
        tips: [
          { en: "No a with rice, bread, milk: I eat rice.", ru: "Без a с rice, bread, milk: I eat rice.", uz: "rice, bread, milk bilan a yo‘q: I eat rice." },
          { en: "Two or more: two cups of tea.", ru: "Больше одного: two cups of tea.", uz: "Ikki va undan ko‘p: two cups of tea." },
        ],
        model: "In the morning I have a cup of tea and a piece of bread with cheese. At school I drink a bottle of water. For lunch I have a bowl of soup. In the evening I eat rice with meat and drink a glass of milk.",
        modelTr: {
          ru: "Утром я пью чашку чая и ем кусок хлеба с сыром. В школе я выпиваю бутылку воды. На обед у меня тарелка супа. Вечером я ем рис с мясом и выпиваю стакан молока.",
          uz: "Ertalab bir chashka choy ichaman va pishloqli bir bo‘lak non yeyman. Maktabda bir shisha suv ichaman. Tushlikka bir kosa sho‘rva ichaman. Kechqurun go‘shtli guruch yeyman va bir stakan sut ichaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-count-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which is correct?",
        options: ["two breads", "two loaves of bread", "two bread"], answer: 1,
        hint: { en: "bread is uncountable — use a container.", ru: "bread — неисчисляемое, нужна мера.", uz: "bread — sanalmaydi, o‘lchov kerak." },
        why: { en: "To count bread, use loaf: two loaves of bread.", ru: "Чтобы посчитать хлеб, используем loaf: two loaves of bread.", uz: "Nonni sanash uchun loaf ishlatiladi: two loaves of bread." },
      },
      {
        id: "a1-count-q2", kind: "fill",
        instr: { en: "Write a container.", ru: "Впишите ёмкость.", uz: "Idish nomini yozing." },
        prompt: "I drink a ___ of milk every evening.",
        answer: ["glass", "cup", "mug", "bottle"],
        tr: { ru: "Каждый вечер я выпиваю стакан молока.", uz: "Har kuni kechqurun bir stakan sut ichaman." },
        hint: { en: "What do you drink milk from?", ru: "Из чего пьют молоко?", uz: "Sut nimadan ichiladi?" },
        why: { en: "a glass of milk (or a cup / a mug of milk).", ru: "a glass of milk — стакан молока (можно и a cup / a mug).", uz: "a glass of milk — bir stakan sut (a cup / a mug ham bo‘ladi)." },
      },
      {
        id: "a1-count-q3", kind: "mc", instr: CHOOSE,
        prompt: "The money ___ in my bag.",
        options: ["is", "are"], answer: 0,
        hint: { en: "money is uncountable.", ru: "money — неисчисляемое.", uz: "money — sanalmaydigan." },
        why: { en: "Uncountable nouns take is: The money is in my bag.", ru: "С неисчисляемыми — is: The money is in my bag.", uz: "Sanalmaydigan otlar is bilan keladi: The money is in my bag." },
      },
      {
        id: "a1-count-q4", kind: "fix", instr: FIX,
        sentence: "Can you give me some advices?", at: 5, answer: ["advice"],
        hint: { en: "One noun never takes -s.", ru: "Одно существительное никогда не получает -s.", uz: "Bitta ot hech qachon -s olmaydi." },
        why: { en: "advice is uncountable: Can you give me some advice?", ru: "advice — неисчисляемое: Can you give me some advice?", uz: "advice — sanalmaydigan: Can you give me some advice?" },
      },
      {
        id: "a1-count-q5", kind: "mc", instr: CHOOSE,
        prompt: "There ___ two cups of coffee on the table.",
        options: ["is", "are"], answer: 1,
        hint: { en: "Look at cups.", ru: "Посмотрите на cups.", uz: "cups ga qarang." },
        why: { en: "two cups is plural: There are two cups of coffee.", ru: "two cups — множественное число: There are two cups of coffee.", uz: "two cups — ko‘plik: There are two cups of coffee." },
      },
    ],
  },
  {
    id: "a1-much", level: "a1", unit: "a1-u4", title: "How much / how many",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to ask about quantity with How many…? and How much…?, ask for prices, and answer with a lot of, a few and a little.",
      ru: "Вы научитесь спрашивать о количестве с помощью How many…? и How much…?, узнавать цену и отвечать с a lot of, a few и a little.",
      uz: "Siz How many…? va How much…? yordamida miqdor haqida so‘rashni, narx so‘rashni va a lot of, a few, a little bilan javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How many or how much?", ru: "How many или how much?", uz: "How many mi yoki how much mi?" },
        body: {
          en: "Use How many with plural countable nouns: How many eggs…? How many brothers…? Use How much with uncountable nouns: How much milk…? How much money…? Russian has one word for both (сколько), so be careful. Uzbek helps you: nechta is like how many, qancha is like how much. After the noun comes a normal question: How many eggs are there? How much water do you drink?",
          ru: "How many — с исчисляемыми существительными во множественном числе: How many eggs…? How many brothers…? How much — с неисчисляемыми: How much milk…? How much money…? В русском для обоих случаев одно слово — «сколько», поэтому будьте внимательны: сначала решите, можно ли это посчитать. После существительного идёт обычный вопрос: How many eggs are there? How much water do you drink?",
          uz: "How many — ko‘plikdagi sanaladigan otlar bilan: How many eggs…? How many brothers…? How much — sanalmaydigan otlar bilan: How much milk…? How much money…? O‘zbek tili yordam beradi: nechta — how many ga, qancha — how much ga o‘xshaydi. Otdan keyin oddiy so‘roq gap keladi: How many eggs are there? How much water do you drink?",
        },
        rules: [
          { en: "How many + plural noun: How many apples do you need?", ru: "How many + существительное во мн. ч.: How many apples do you need?", uz: "How many + ko‘plikdagi ot: How many apples do you need?" },
          { en: "How much + uncountable noun: How much sugar is there?", ru: "How much + неисчисляемое: How much sugar is there?", uz: "How much + sanalmaydigan ot: How much sugar is there?" },
          { en: "NOT How many money / How much apples.", ru: "НЕ How many money / How much apples.", uz: "How many money / How much apples — XATO." },
        ],
        pattern: "How many + nouns (-s) + question? · How much + uncountable noun + question?",
      },
      {
        t: "explain",
        head: { en: "Prices, a lot of, a few, a little", ru: "Цены, a lot of, a few, a little", uz: "Narxlar, a lot of, a few, a little" },
        body: {
          en: "To ask the price, use How much: How much is this cake? (one thing) How much are these apples? (plural). Answer: It's 15,000 so‘m. They're 12,000 so‘m a kilo. Do not say How much costs it? — say How much is it? or How much does it cost? To talk about quantity: a lot of = a big number or amount, with both kinds of nouns (a lot of eggs, a lot of milk). a few = a small number, with plurals (a few eggs). a little = a small amount, with uncountables (a little sugar).",
          ru: "Чтобы узнать цену, тоже используем How much: How much is this cake? (один предмет) How much are these apples? (множественное число). Ответ: It's 15,000 so‘m. They're 12,000 so‘m a kilo (за килограмм). Не говорите How much costs it? (это калька с «Сколько стоит?») — правильно How much is it? или How much does it cost? О количестве: a lot of — много, с любыми существительными (a lot of eggs, a lot of milk); a few — несколько, с исчисляемыми (a few eggs); a little — немного, с неисчисляемыми (a little sugar).",
          uz: "Narxni so‘rash uchun ham How much ishlatiladi: How much is this cake? (bitta narsa) How much are these apples? (ko‘plik). Javob: It's 15,000 so‘m. They're 12,000 so‘m a kilo (kilosi). How much costs it? demang — to‘g‘risi How much is it? yoki How much does it cost? Miqdor haqida: a lot of — ko‘p, ikkala turdagi ot bilan (a lot of eggs, a lot of milk); a few — bir nechta, sanaladigan otlar bilan (a few eggs); a little — ozgina, sanalmaydigan otlar bilan (a little sugar).",
        },
        rules: [
          { en: "Price: How much is it? / How much are they? — NOT How much costs it?", ru: "Цена: How much is it? / How much are they? — НЕ How much costs it?", uz: "Narx: How much is it? / How much are they? — How much costs it? EMAS." },
          { en: "a lot of + plural or uncountable: a lot of apples, a lot of water.", ru: "a lot of + мн. ч. или неисчисляемое: a lot of apples, a lot of water.", uz: "a lot of + ko‘plik yoki sanalmaydigan: a lot of apples, a lot of water." },
          { en: "a few + plural (a few eggs) · a little + uncountable (a little milk).", ru: "a few + мн. ч. (a few eggs) · a little + неисчисляемое (a little milk).", uz: "a few + ko‘plik (a few eggs) · a little + sanalmaydigan (a little milk)." },
        ],
        pattern: "How much is + one thing? · How much are + plural? · a few + nouns · a little + uncountable",
      },
      {
        t: "examples",
        items: [
          { en: "How many eggs are there in the fridge? — Six.", tr: { ru: "Сколько яиц в холодильнике? — Шесть.", uz: "Muzlatgichda nechta tuxum bor? — Oltita." }, hl: "How many eggs" },
          { en: "How much milk do we need? — Two bottles.", tr: { ru: "Сколько молока нам нужно? — Две бутылки.", uz: "Bizga qancha sut kerak? — Ikki shisha." }, hl: "How much milk" },
          { en: "How many sisters have you got?", tr: { ru: "Сколько у тебя сестёр?", uz: "Nechta opa-singling bor?" }, hl: "How many sisters" },
          { en: "How much water do you drink every day?", tr: { ru: "Сколько воды ты пьёшь каждый день?", uz: "Har kuni qancha suv ichasan?" }, hl: "How much water" },
          {
            en: "How much is this cake? — It's 15,000 so‘m.", tr: { ru: "Сколько стоит этот торт? — 15 000 сумов.", uz: "Bu tort qancha turadi? — 15 000 so‘m." }, hl: "How much is",
            note: { en: "How much is…? asks the price of ONE thing.", ru: "How much is…? — вопрос о цене ОДНОГО предмета.", uz: "How much is…? — BITTA narsaning narxi haqida savol." },
          },
          {
            en: "How much are the apples? — They're 12,000 so‘m a kilo.", tr: { ru: "Сколько стоят яблоки? — 12 000 сумов за килограмм.", uz: "Olma qancha turadi? — Kilosi 12 000 so‘m." }, hl: "How much are",
            note: { en: "Plural → How much are…? a kilo = for one kilo.", ru: "Множественное число → How much are…? a kilo = за килограмм.", uz: "Ko‘plik → How much are…? a kilo = kilosi." },
          },
          { en: "There are a lot of people in the café.", tr: { ru: "В кафе много людей.", uz: "Kafeda odam ko‘p." }, hl: "a lot of" },
          { en: "We have a lot of rice at home.", tr: { ru: "У нас дома много риса.", uz: "Uyimizda guruch ko‘p." }, hl: "a lot of rice" },
          { en: "There are a few apples in the bowl.", tr: { ru: "В миске несколько яблок.", uz: "Kosada bir nechta olma bor." }, hl: "a few" },
          {
            en: "I take a little sugar in my coffee.", tr: { ru: "Я кладу в кофе немного сахара.", uz: "Kofemga ozgina shakar solaman." }, hl: "a little",
            note: { en: "a little + uncountable (sugar); a few + plural (apples).", ru: "a little + неисчисляемое (sugar); a few + мн. ч. (apples).", uz: "a little + sanalmaydigan (sugar); a few + ko‘plik (apples)." },
          },
          { en: "There aren't many eggs, but there is a lot of milk.", tr: { ru: "Яиц немного, но молока много.", uz: "Tuxum ko‘p emas, lekin sut ko‘p." }, hl: "aren't many" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "price", ipa: "/praɪs/", pos: "noun", def: { en: "how much money you pay for something", ru: "сколько денег нужно заплатить за что-то", uz: "biror narsa uchun to‘lanadigan pul miqdori" }, tr: { ru: "цена", uz: "narx" }, ex: "The prices at this market are good.", exTr: { ru: "На этом рынке хорошие цены.", uz: "Bu bozorda narxlar yaxshi." } },
          { w: "cost", ipa: "/kɒst/", pos: "verb", def: { en: "to have a price", ru: "иметь цену", uz: "narxga ega bo‘lmoq" }, tr: { ru: "стоить", uz: "turmoq (narxi)" }, ex: "How much does this melon cost?", exTr: { ru: "Сколько стоит эта дыня?", uz: "Bu qovun qancha turadi?" } },
          { w: "cheap", ipa: "/tʃiːp/", pos: "adjective", def: { en: "with a low price; not expensive", ru: "с низкой ценой, недорогой", uz: "narxi past, qimmat emas" }, tr: { ru: "дешёвый", uz: "arzon" }, ex: "Fruit is cheap in summer.", exTr: { ru: "Летом фрукты дешёвые.", uz: "Yozda meva arzon." } },
          { w: "expensive", ipa: "/ɪkˈspen.sɪv/", pos: "adjective", def: { en: "with a high price", ru: "с высокой ценой", uz: "narxi baland" }, tr: { ru: "дорогой", uz: "qimmat" }, ex: "This restaurant is very expensive.", exTr: { ru: "Этот ресторан очень дорогой.", uz: "Bu restoran juda qimmat." } },
          { w: "a lot of", ipa: "/ə ˈlɒt əv/", pos: "phrase", def: { en: "many or much; with plural and uncountable nouns", ru: "много; с исчисляемыми и неисчисляемыми", uz: "ko‘p; sanaladigan va sanalmaydigan otlar bilan" }, tr: { ru: "много", uz: "ko‘p" }, ex: "There are a lot of melons at the market.", exTr: { ru: "На рынке много дынь.", uz: "Bozorda qovun ko‘p." } },
          { w: "a few", ipa: "/ə fjuː/", pos: "phrase", def: { en: "a small number; with plural nouns", ru: "небольшое количество; с исчисляемыми во мн. ч.", uz: "oz son; ko‘plikdagi otlar bilan" }, tr: { ru: "несколько", uz: "bir nechta" }, ex: "I have a few friends in Moscow.", exTr: { ru: "У меня есть несколько друзей в Москве.", uz: "Moskvada bir nechta do‘stim bor." } },
          { w: "a little", ipa: "/ə ˈlɪt.əl/", pos: "phrase", def: { en: "a small amount; with uncountable nouns", ru: "небольшое количество; с неисчисляемыми", uz: "oz miqdor; sanalmaydigan otlar bilan" }, tr: { ru: "немного", uz: "ozgina" }, ex: "Add a little salt to the soup.", exTr: { ru: "Добавь в суп немного соли.", uz: "Sho‘rvaga ozgina tuz qo‘sh." } },
          { w: "egg", ipa: "/eɡ/", pos: "noun", def: { en: "a round white or brown food from a chicken", ru: "круглый белый или коричневый продукт от курицы", uz: "tovuqdan olinadigan oq yoki jigarrang dumaloq oziq" }, tr: { ru: "яйцо", uz: "tuxum" }, ex: "How many eggs do you eat in a week?", exTr: { ru: "Сколько яиц ты съедаешь в неделю?", uz: "Haftasiga nechta tuxum yeysan?" } },
          { w: "carrot", ipa: "/ˈkær.ət/", pos: "noun", def: { en: "a long orange vegetable; it is in plov", ru: "длинный оранжевый овощ; он есть в плове", uz: "uzun to‘q sariq sabzavot; palovda bo‘ladi" }, tr: { ru: "морковь", uz: "sabzi" }, ex: "We need a lot of carrots for plov.", exTr: { ru: "Для плова нам нужно много моркови.", uz: "Palov uchun bizga ko‘p sabzi kerak." } },
          { w: "onion", ipa: "/ˈʌn.jən/", pos: "noun", def: { en: "a round vegetable with a strong smell; it can make you cry", ru: "круглый овощ с сильным запахом, от него плачут", uz: "o‘tkir hidli dumaloq sabzavot, undan ko‘zdan yosh chiqadi" }, tr: { ru: "лук", uz: "piyoz" }, ex: "There are three onions in the bag.", exTr: { ru: "В пакете три луковицы.", uz: "Paketda uchta piyoz bor." } },
          { w: "potato", ipa: "/pəˈteɪ.təʊ/", pos: "noun", def: { en: "a common vegetable that grows under the ground; plural: potatoes", ru: "распространённый овощ, растёт в земле; мн. ч. potatoes", uz: "yer ostida o‘sadigan keng tarqalgan sabzavot; ko‘pligi: potatoes" }, tr: { ru: "картофель", uz: "kartoshka" }, ex: "How much are the potatoes?", exTr: { ru: "Сколько стоит картошка?", uz: "Kartoshka qancha turadi?" } },
          { w: "salt", ipa: "/sɔːlt/", pos: "noun (uncountable)", def: { en: "small white grains that make food taste better", ru: "мелкие белые крупинки, с ними еда вкуснее", uz: "ovqatni mazali qiladigan mayda oq donachalar" }, tr: { ru: "соль", uz: "tuz" }, ex: "How much salt is there in this soup?", exTr: { ru: "Сколько соли в этом супе?", uz: "Bu sho‘rvada qancha tuz bor?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Excuse me, how much are the tomatoes?", tr: { ru: "Извините, сколько стоят помидоры?", uz: "Kechirasiz, pomidor qancha turadi?" } },
          { who: "Rustam", voice: "m", text: "Twelve thousand so‘m a kilo. They're very good today.", tr: { ru: "Двенадцать тысяч сумов за килограмм. Сегодня они очень хорошие.", uz: "Kilosi o‘n ikki ming so‘m. Bugun juda yaxshi." } },
          { who: "Olga", voice: "f", text: "Two kilos, please. And how much is this melon?", tr: { ru: "Два килограмма, пожалуйста. А сколько стоит эта дыня?", uz: "Ikki kilo, iltimos. Bu qovun-chi, qancha turadi?" } },
          { who: "Rustam", voice: "m", text: "Thirty thousand. It's big and very sweet.", tr: { ru: "Тридцать тысяч. Она большая и очень сладкая.", uz: "O‘ttiz ming. Katta va juda shirin." } },
          { who: "Olga", voice: "f", text: "OK, the melon too. And a few onions, please.", tr: { ru: "Хорошо, и дыню тоже. И несколько луковиц, пожалуйста.", uz: "Mayli, qovunni ham. Va bir nechta piyoz, iltimos." } },
          { who: "Rustam", voice: "m", text: "How many onions do you need?", tr: { ru: "Сколько луковиц вам нужно?", uz: "Sizga nechta piyoz kerak?" } },
          { who: "Olga", voice: "f", text: "Three. How much is that?", tr: { ru: "Три. Сколько с меня?", uz: "Uchta. Hammasi qancha bo‘ldi?" } },
          { who: "Rustam", voice: "m", text: "Fifty-seven thousand, please.", tr: { ru: "Пятьдесят семь тысяч, пожалуйста.", uz: "Ellik yetti ming, iltimos." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "How many money do you have?", right: "How much money do you have?",
            why: { en: "money is uncountable → How much.", ru: "money — неисчисляемое → How much. Русское «сколько» не подсказывает, какое слово выбрать.", uz: "money — sanalmaydigan → How much (qancha pul)." },
          },
          {
            wrong: "How much apples do you want?", right: "How many apples do you want?",
            why: { en: "apples is plural and countable → How many.", ru: "apples — исчисляемое во мн. ч. → How many.", uz: "apples — sanaladigan, ko‘plikda → How many (nechta olma)." },
          },
          {
            wrong: "How much costs this bread?", right: "How much is this bread?",
            why: { en: "Say How much is…? or How much does … cost? Do not copy «Сколько стоит…?».", ru: "Говорим How much is…? или How much does … cost? Не копируйте порядок слов «Сколько стоит…?».", uz: "How much is…? yoki How much does … cost? deyiladi. “Qancha turadi” tartibini ko‘chirmang." },
          },
          {
            wrong: "I have a lot of friend in Bukhara.", right: "I have a lot of friends in Bukhara.",
            why: { en: "a lot of + countable noun → plural -s: a lot of friends.", ru: "a lot of + исчисляемое → множественное число с -s: a lot of friends.", uz: "a lot of + sanaladigan ot → ko‘plik -s: a lot of friends. O‘zbekchadagi “ko‘p do‘st” dan farqli." },
          },
          {
            wrong: "There is a few milk.", right: "There is a little milk.",
            why: { en: "milk is uncountable → a little. a few is only for plurals.", ru: "milk — неисчисляемое → a little. a few — только с мн. ч.", uz: "milk — sanalmaydigan → a little. a few faqat ko‘plik bilan." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-much-e1", kind: "mc", instr: CHOOSE,
          prompt: "How ___ eggs do you need?",
          options: ["much", "many"], answer: 1,
          wrong: { 0: { en: "eggs is plural and countable → many.", ru: "eggs — исчисляемое во мн. ч. → many.", uz: "eggs — sanaladigan, ko‘plikda → many." } },
          hint: { en: "Can you count eggs?", ru: "Можно ли посчитать яйца?", uz: "Tuxumni sanab bo‘ladimi?" },
          why: { en: "Countable plural → How many eggs do you need?", ru: "Исчисляемое во мн. ч. → How many eggs do you need?", uz: "Sanaladigan ko‘plik → How many eggs do you need?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e2", kind: "mc", instr: CHOOSE,
          prompt: "How ___ juice is there in the bottle?",
          options: ["much", "many"], answer: 0,
          wrong: { 1: { en: "juice is uncountable → much.", ru: "juice — неисчисляемое → much.", uz: "juice — sanalmaydigan → much." } },
          hint: { en: "Can you count juice?", ru: "Можно ли посчитать сок?", uz: "Sharbatni sanab bo‘ladimi?" },
          why: { en: "Uncountable → How much juice is there?", ru: "Неисчисляемое → How much juice is there?", uz: "Sanalmaydigan → How much juice is there?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e3", kind: "match",
          instr: { en: "Match the question with the answer.", ru: "Соедините вопрос с ответом.", uz: "Savolni javob bilan moslang." },
          pairs: [
            { en: "How many eggs are there?", m: { en: "Six, in the box.", ru: "Шесть, в коробке.", uz: "Oltita, qutida." } },
            { en: "How much is the cake?", m: { en: "It's 20,000 so‘m.", ru: "20 000 сумов.", uz: "20 000 so‘m." } },
            { en: "How much water do you drink?", m: { en: "Two litres a day.", ru: "Два литра в день.", uz: "Kuniga ikki litr." } },
            { en: "How many sisters have you got?", m: { en: "Just one. Her name is Anna.", ru: "Только одна. Её зовут Анна.", uz: "Faqat bitta. Uning ismi Anna." } },
          ],
          hint: { en: "Price → money; water → litres; people and eggs → numbers.", ru: "Цена → деньги; вода → литры; люди и яйца → числа.", uz: "Narx → pul; suv → litr; odamlar va tuxum → son." },
          why: { en: "How much is…? asks the price; How much water…? asks the amount; How many…? asks the number.", ru: "How much is…? — о цене; How much water…? — о количестве; How many…? — о числе.", uz: "How much is…? — narx haqida; How much water…? — miqdor haqida; How many…? — son haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e4", kind: "fill",
          instr: { en: "Write much or many.", ru: "Впишите much или many.", uz: "much yoki many yozing." },
          prompt: "How ___ money have you got?",
          answer: ["much"],
          tr: { ru: "Сколько у тебя денег?", uz: "Qancha puling bor?" },
          hint: { en: "money — countable or uncountable?", ru: "money — исчисляемое или нет?", uz: "money — sanaladimi yoki yo‘qmi?" },
          why: { en: "money is uncountable → How much money…?", ru: "money — неисчисляемое → How much money…?", uz: "money — sanalmaydigan → How much money…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e5", kind: "fill",
          instr: { en: "Write much or many.", ru: "Впишите much или many.", uz: "much yoki many yozing." },
          prompt: "How ___ people are there in your family?",
          answer: ["many"],
          tr: { ru: "Сколько человек в твоей семье?", uz: "Oilangizda necha kishi bor?" },
          hint: { en: "people is the plural of person.", ru: "people — множественное число от person.", uz: "people — person ning ko‘pligi." },
          why: { en: "people is plural and countable → How many people…?", ru: "people — исчисляемое во мн. ч. → How many people…?", uz: "people — sanaladigan ko‘plik → How many people…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e6", kind: "mc", instr: CHOOSE,
          prompt: "___ are these bananas?",
          options: ["How much", "How many", "How cost"], answer: 0,
          wrong: {
            1: { en: "For prices, always use How much.", ru: "О цене всегда спрашивают How much.", uz: "Narx haqida har doim How much deb so‘raladi." },
            2: { en: "How cost is not English.", ru: "How cost — так не говорят.", uz: "How cost deb aytilmaydi." },
          },
          hint: { en: "You want to know the price.", ru: "Вы хотите узнать цену.", uz: "Siz narxni bilmoqchisiz." },
          why: { en: "Price question: How much are these bananas?", ru: "Вопрос о цене: How much are these bananas?", uz: "Narx haqida savol: How much are these bananas?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e7", kind: "multi",
          instr: { en: "Choose all the correct questions.", ru: "Выберите все правильные вопросы.", uz: "Barcha to‘g‘ri savollarni tanlang." },
          prompt: "Which questions about prices are correct?",
          options: ["How much is this bag?", "How many is this bag?", "How much are the oranges?", "How much does it cost?", "How much costs it?"],
          answer: [0, 2, 3],
          hint: { en: "How much + is / are, or How much does … cost?", ru: "How much + is / are или How much does … cost?", uz: "How much + is / are yoki How much does … cost?" },
          why: { en: "Prices: How much is…? How much are…? How much does it cost? “How many” is not for prices, and “How much costs it” has the wrong word order.", ru: "О цене: How much is…? How much are…? How much does it cost? How many для цены не подходит, а в How much costs it неправильный порядок слов.", uz: "Narx: How much is…? How much are…? How much does it cost? How many narx uchun emas, How much costs it da esa so‘z tartibi xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e8", kind: "fix", instr: FIX,
          sentence: "How many milk do we need?", at: 1, answer: ["much"],
          hint: { en: "milk is uncountable.", ru: "milk — неисчисляемое.", uz: "milk — sanalmaydigan." },
          why: { en: "How much milk do we need? — much with uncountable nouns.", ru: "How much milk do we need? — much с неисчисляемыми.", uz: "How much milk do we need? — much sanalmaydigan otlar bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e9", kind: "fix", instr: FIX,
          sentence: "I have a lot of friend in Bukhara.", at: 5, answer: ["friends"],
          hint: { en: "a lot of + countable → plural.", ru: "a lot of + исчисляемое → мн. ч.", uz: "a lot of + sanaladigan → ko‘plik." },
          why: { en: "I have a lot of friends in Bukhara. — countable nouns after a lot of take -s.", ru: "I have a lot of friends in Bukhara. — исчисляемые после a lot of получают -s.", uz: "I have a lot of friends in Bukhara. — a lot of dan keyin sanaladigan ot -s oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e10", kind: "fill",
          instr: { en: "Write few or little.", ru: "Впишите few или little.", uz: "few yoki little yozing." },
          prompt: "Can I have a ___ sugar in my tea, please?",
          answer: ["little"],
          tr: { ru: "Можно мне немного сахара в чай?", uz: "Choyimga ozgina shakar solib bera olasizmi?" },
          hint: { en: "sugar is uncountable.", ru: "sugar — неисчисляемое.", uz: "sugar — sanalmaydigan." },
          why: { en: "a little + uncountable: a little sugar.", ru: "a little + неисчисляемое: a little sugar.", uz: "a little + sanalmaydigan: a little sugar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e11", kind: "fill",
          instr: { en: "Write few or little.", ru: "Впишите few или little.", uz: "few yoki little yozing." },
          prompt: "There are only a ___ apples in the bowl. Let's buy more.",
          answer: ["few"],
          tr: { ru: "В миске всего несколько яблок. Давай купим ещё.", uz: "Kosada atigi bir nechta olma bor. Yana olaylik." },
          hint: { en: "apples is plural.", ru: "apples — множественное число.", uz: "apples — ko‘plik." },
          why: { en: "a few + plural: a few apples.", ru: "a few + мн. ч.: a few apples.", uz: "a few + ko‘plik: a few apples." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "eggs", "do", "we", "need?"], extra: ["much"],
          tr: { ru: "Сколько яиц нам нужно?", uz: "Bizga nechta tuxum kerak?" },
          hint: { en: "How many + noun + do + we + verb? One word is extra.", ru: "How many + существительное + do + we + глагол? Одно слово лишнее.", uz: "How many + ot + do + we + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "How many eggs do we need? — eggs is countable, so “much” is extra.", ru: "How many eggs do we need? — eggs исчисляемое, поэтому much лишнее.", uz: "How many eggs do we need? — eggs sanaladi, shuning uchun much ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "water", "do", "you", "drink?"], extra: ["many"],
          tr: { ru: "Сколько воды ты пьёшь?", uz: "Qancha suv ichasan?" },
          hint: { en: "water is uncountable. One word is extra.", ru: "water — неисчисляемое. Одно слово лишнее.", uz: "water — sanalmaydi. Bitta so‘z ortiqcha." },
          why: { en: "How much water do you drink? — “many” is extra.", ru: "How much water do you drink? — many лишнее.", uz: "How much water do you drink? — many ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e14", kind: "listen", instr: LISTEN,
          say: "The tomatoes are twelve thousand a kilo, and the potatoes are five thousand a kilo.",
          prompt: "How much are the potatoes?",
          options: ["5,000 a kilo", "12,000 a kilo", "15,000 a kilo"], answer: 0,
          wrong: { 1: { en: "12,000 is the price of the tomatoes.", ru: "12 000 — это цена помидоров.", uz: "12 000 — pomidorning narxi." } },
          hint: { en: "Listen for “potatoes”.", ru: "Слушайте слово potatoes.", uz: "potatoes so‘ziga quloq soling." },
          why: { en: "The potatoes are five thousand a kilo.", ru: "Картошка стоит пять тысяч за килограмм.", uz: "Kartoshkaning kilosi besh ming." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e15", kind: "listen", instr: LISTEN,
          say: "For the cake we need six eggs, a lot of flour and a little sugar.",
          prompt: "How many eggs do they need?",
          options: ["Two", "Six", "Sixteen"], answer: 1,
          hint: { en: "Listen for the number before “eggs”.", ru: "Слушайте число перед eggs.", uz: "eggs dan oldingi songa quloq soling." },
          why: { en: "They need six eggs (and a lot of flour, a little sugar).", ru: "Нужно шесть яиц (а также много муки и немного сахара).", uz: "Oltita tuxum kerak (yana ko‘p un va ozgina shakar)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-much-e16", kind: "dict", instr: DICT,
          say: "How much is this salad?",
          answer: ["How much is this salad?"],
          hint: { en: "Five words. A price question about one thing.", ru: "Пять слов. Вопрос о цене одного предмета.", uz: "Besh so‘z. Bitta narsaning narxi haqida savol." },
          why: { en: "How much is this salad? — one thing → is.", ru: "How much is this salad? — один предмет → is.", uz: "How much is this salad? — bitta narsa → is." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B, a customer at the market. Play A's line, then say B's line aloud. Then try with your own food and numbers.",
          ru: "Вы — B, покупатель на рынке. Включите реплику A, затем скажите вслух реплику B. Потом попробуйте со своими продуктами и числами.",
          uz: "Siz — B, bozordagi xaridor. A ning gapini ijro eting, so‘ng B ning gapini ovoz chiqarib ayting. Keyin o‘zingiz tanlagan mahsulot va sonlar bilan urinib ko‘ring.",
        },
        lines: [
          { who: "A", voice: "m", text: "Hello! Can I help you?", tr: { ru: "Здравствуйте! Чем могу помочь?", uz: "Assalomu alaykum! Nima kerak edi?" } },
          { who: "B", voice: "f", text: "Yes, please. How much are the apples?", tr: { ru: "Да, пожалуйста. Сколько стоят яблоки?", uz: "Ha, iltimos. Olma qancha turadi?" } },
          { who: "A", voice: "m", text: "Ten thousand so‘m a kilo.", tr: { ru: "Десять тысяч сумов за килограмм.", uz: "Kilosi o‘n ming so‘m." } },
          { who: "B", voice: "f", text: "Two kilos, please. And how much is the bread?", tr: { ru: "Два килограмма, пожалуйста. А сколько стоит хлеб?", uz: "Ikki kilo, iltimos. Non-chi, qancha turadi?" } },
          { who: "A", voice: "m", text: "Four thousand. How many loaves do you want?", tr: { ru: "Четыре тысячи. Сколько буханок вам нужно?", uz: "To‘rt ming. Nechta non kerak?" } },
          { who: "B", voice: "f", text: "Just one, thank you.", tr: { ru: "Только одну, спасибо.", uz: "Faqat bitta, rahmat." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Your family wants to cook plov for six people. Write 5 sentences: How much rice and meat do you need? How many carrots and onions? Use how much, how many, a lot of, a few and a little.",
          ru: "Ваша семья хочет приготовить плов на шесть человек. Напишите 5 предложений: сколько нужно риса и мяса? Сколько моркови и лука? Используйте how much, how many, a lot of, a few и a little.",
          uz: "Oilangiz olti kishiga palov pishirmoqchi. 5 ta gap yozing: qancha guruch va go‘sht kerak? Nechta sabzi va piyoz kerak? how much, how many, a lot of, a few va a little dan foydalaning.",
        },
        tips: [
          { en: "Countable (carrots, onions) → how many, a few.", ru: "Исчисляемые (carrots, onions) → how many, a few.", uz: "Sanaladigan (carrots, onions) → how many, a few." },
          { en: "Uncountable (rice, meat, salt, oil) → how much, a little.", ru: "Неисчисляемые (rice, meat, salt, oil) → how much, a little.", uz: "Sanalmaydigan (rice, meat, salt, oil) → how much, a little." },
          { en: "a lot of works with both.", ru: "a lot of подходит для обоих.", uz: "a lot of ikkalasi bilan ham ishlatiladi." },
        ],
        model: "We need a lot of rice for six people, about two kilos. We also need a kilo of meat and a lot of carrots. How many onions do we need? Just a few, maybe three. We need a little salt, and there isn't much oil, so let's buy a bottle.",
        modelTr: {
          ru: "Для шести человек нам нужно много риса — около двух килограммов. Ещё нужен килограмм мяса и много моркови. Сколько нам нужно лука? Всего несколько луковиц, может быть, три. Нужно немного соли, а масла мало, так что давай купим бутылку.",
          uz: "Olti kishiga ko‘p guruch kerak — taxminan ikki kilo. Yana bir kilo go‘sht va ko‘p sabzi kerak. Nechta piyoz kerak? Bir nechta, balki uchta. Ozgina tuz kerak, yog‘ esa kam, shuning uchun bir shisha sotib olaylik.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-much-q1", kind: "mc", instr: CHOOSE,
        prompt: "How ___ children are there in your class?",
        options: ["much", "many"], answer: 1,
        hint: { en: "children is the plural of child.", ru: "children — множественное число от child.", uz: "children — child ning ko‘pligi." },
        why: { en: "children is countable and plural → How many children…?", ru: "children — исчисляемое во мн. ч. → How many children…?", uz: "children — sanaladigan ko‘plik → How many children…?" },
      },
      {
        id: "a1-much-q2", kind: "mc", instr: CHOOSE,
        prompt: "How much ___ the apples?",
        options: ["is", "are"], answer: 1,
        hint: { en: "the apples — one or many?", ru: "the apples — одно или много?", uz: "the apples — bitta yoki ko‘p?" },
        why: { en: "Plural → How much are the apples?", ru: "Множественное число → How much are the apples?", uz: "Ko‘plik → How much are the apples?" },
      },
      {
        id: "a1-much-q3", kind: "fill",
        instr: { en: "Write few or little.", ru: "Впишите few или little.", uz: "few yoki little yozing." },
        prompt: "There's only a ___ juice in the bottle. Let's buy more.",
        answer: ["little"],
        tr: { ru: "В бутылке осталось совсем немного сока. Давай купим ещё.", uz: "Shishada ozgina sharbat qoldi. Yana olaylik." },
        hint: { en: "juice is uncountable.", ru: "juice — неисчисляемое.", uz: "juice — sanalmaydigan." },
        why: { en: "a little + uncountable: a little juice.", ru: "a little + неисчисляемое: a little juice.", uz: "a little + sanalmaydigan: a little juice." },
      },
      {
        id: "a1-much-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "many", "cups", "of", "tea", "do", "you", "drink?"],
        tr: { ru: "Сколько чашек чая ты выпиваешь?", uz: "Necha chashka choy ichasan?" },
        hint: { en: "We count cups, so How many cups of tea…", ru: "Считаем чашки: How many cups of tea…", uz: "Chashkalarni sanaymiz: How many cups of tea…" },
        why: { en: "How many cups of tea do you drink? — cups is countable.", ru: "How many cups of tea do you drink? — cups исчисляемое.", uz: "How many cups of tea do you drink? — cups sanaladi." },
      },
      {
        id: "a1-much-q5", kind: "fix", instr: FIX,
        sentence: "How much eggs are there in the box?", at: 1, answer: ["many"],
        hint: { en: "eggs is countable.", ru: "eggs — исчисляемое.", uz: "eggs — sanaladigan." },
        why: { en: "How many eggs are there in the box? — many with plural countable nouns.", ru: "How many eggs are there in the box? — many с исчисляемыми во мн. ч.", uz: "How many eggs are there in the box? — many ko‘plikdagi sanaladigan otlar bilan." },
      },
    ],
  },
  {
    id: "a1-food-meals", level: "a1", unit: "a1-u4", title: "Food and meals",
    mins: 15, skills: ["vocabulary", "reading", "writing"],
    goal: {
      en: "You will be able to name meals and common food, say what you have for breakfast, lunch and dinner, and talk about cooking with cook, bake, fry and boil.",
      ru: "Вы сможете называть приёмы пищи и обычные продукты, рассказывать, что едите на завтрак, обед и ужин, и говорить о готовке с помощью cook, bake, fry и boil.",
      uz: "Siz ovqatlanish vaqtlari va oddiy taomlarni nomlay olasiz, nonushta, tushlik va kechki ovqatda nima yeyishingizni ayta olasiz hamda cook, bake, fry va boil yordamida ovqat pishirish haqida gapira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Meals of the day", ru: "Приёмы пищи", uz: "Kunlik ovqatlar" },
        body: {
          en: "There are three main meals: breakfast in the morning, lunch in the middle of the day and dinner in the evening. A snack is a small food between meals, like an apple or a few nuts. Dessert is something sweet after a meal: ice cream, cake or fruit. With meals we use the verb have, with no a/an: have breakfast, have lunch, have dinner. To ask about food, say: What do you have for breakfast?",
          ru: "Три основных приёма пищи: breakfast — завтрак (утром), lunch — обед (в середине дня), dinner — ужин (вечером). Snack — перекус между едой, например яблоко или несколько орехов. Dessert — сладкое после еды: мороженое, торт или фрукты. С приёмами пищи используется глагол have, без a/an: have breakfast, have lunch, have dinner. Чтобы спросить о еде: What do you have for breakfast? — Что ты ешь на завтрак?",
          uz: "Uchta asosiy ovqat bor: breakfast — nonushta (ertalab), lunch — tushlik (kun o‘rtasida), dinner — kechki ovqat (kechqurun). Snack — ovqatlar orasidagi yengil tamaddi, masalan olma yoki bir nechta yong‘oq. Dessert — ovqatdan keyingi shirinlik: muzqaymoq, tort yoki meva. Ovqatlar bilan have fe’li a/an siz ishlatiladi: have breakfast, have lunch, have dinner. Ovqat haqida so‘rash: What do you have for breakfast? — Nonushtaga nima yeysan?",
        },
        rules: [
          { en: "have breakfast / lunch / dinner / a snack — NOT have a breakfast.", ru: "have breakfast / lunch / dinner / a snack — НЕ have a breakfast.", uz: "have breakfast / lunch / dinner / a snack — have a breakfast EMAS." },
          { en: "for + meal: What do you have for lunch? — Soup and salad.", ru: "for + приём пищи: What do you have for lunch? — Soup and salad.", uz: "for + ovqat: What do you have for lunch? — Soup and salad." },
          { en: "завтракать / nonushta qilmoq = have breakfast. NOT “I breakfast” and NOT “I do breakfast”. (You may also hear eat breakfast, but have breakfast is the usual way.)", ru: "«Завтракать» = have breakfast. НЕ «I breakfast». (Можно услышать и eat breakfast, но обычно говорят have breakfast.)", uz: "“Nonushta qilmoq” = have breakfast. “I do breakfast” EMAS. (eat breakfast ham uchraydi, lekin odatda have breakfast deyiladi.)" },
        ],
        pattern: "have + breakfast / lunch / dinner · for + breakfast / lunch / dinner",
      },
      {
        t: "explain",
        head: { en: "Food groups and cooking verbs", ru: "Группы продуктов и глаголы готовки", uz: "Oziq-ovqat guruhlari va pishirish fe’llari" },
        body: {
          en: "Learn food words in groups — it is easier to remember them. Vegetables: carrots, onions, potatoes, tomatoes. Fruit: apples, grapes, melons. Dairy: milk, cheese, yoghurt. Dishes: plov, soup, salad. Cooking verbs: cook = make hot food (cook plov); bake = in the oven (bake bread, bake a cake); fry = in a pan with hot oil (fry eggs); boil = in very hot water (boil eggs, boil water). Strategy: put each new word in a sentence about your family: My grandmother bakes bread.",
          ru: "Учите слова о еде группами — так легче запомнить. Vegetables (овощи): carrots, onions, potatoes, tomatoes. Fruit (фрукты): apples, grapes, melons. Dairy (молочные продукты): milk, cheese, yoghurt. Блюда: plov, soup, salad. Глаголы готовки: cook — готовить горячую еду (cook plov); bake — печь в духовке (bake bread, bake a cake); fry — жарить на сковороде с маслом (fry eggs); boil — варить, кипятить (boil eggs, boil water). Совет: придумайте с каждым новым словом предложение о своей семье: My grandmother bakes bread.",
          uz: "Ovqat haqidagi so‘zlarni guruhlab o‘rganing — shunda oson eslab qolasiz. Vegetables (sabzavotlar): carrots, onions, potatoes, tomatoes. Fruit (mevalar): apples, grapes, melons. Dairy (sut mahsulotlari): milk, cheese, yoghurt. Taomlar: plov, soup, salad. Pishirish fe’llari: cook — issiq ovqat tayyorlamoq (cook plov); bake — pechda yopmoq/pishirmoq (bake bread, bake a cake); fry — tovada yog‘da qovurmoq (fry eggs); boil — qaynatmoq (boil eggs, boil water). Maslahat: har bir yangi so‘z bilan oilangiz haqida gap tuzing: My grandmother bakes bread.",
        },
        rules: [
          { en: "cook plov / soup · bake bread / a cake · fry eggs / fish · boil eggs / water", ru: "cook plov / soup · bake bread / a cake · fry eggs / fish · boil eggs / water", uz: "cook plov / soup · bake bread / a cake · fry eggs / fish · boil eggs / water" },
          { en: "vegetables is countable (two carrots); fruit is usually uncountable: I eat a lot of fruit.", ru: "vegetables — исчисляемое (two carrots); fruit обычно неисчисляемое: I eat a lot of fruit.", uz: "vegetables — sanaladigan (two carrots); fruit odatda sanalmaydi: I eat a lot of fruit." },
          { en: "In English you have or eat soup — you do not drink soup.", ru: "Суп по-английски едят: have / eat soup, а не drink soup.", uz: "Ingliz tilida sho‘rva “ichilmaydi”: have / eat soup deyiladi, drink soup emas." },
        ],
        pattern: "cook (hot food) · bake (oven) · fry (pan + oil) · boil (hot water)",
      },
      {
        t: "examples",
        items: [
          {
            en: "I have breakfast at seven o'clock.", tr: { ru: "Я завтракаю в семь часов.", uz: "Men soat yettida nonushta qilaman." }, hl: "have breakfast",
            note: { en: "One Russian/Uzbek verb = have + meal in English.", ru: "Один русский глагол «завтракаю» = have breakfast.", uz: "“Nonushta qilaman” = have breakfast (do emas)." },
          },
          { en: "We usually have lunch at school.", tr: { ru: "Обычно мы обедаем в школе.", uz: "Biz odatda maktabda tushlik qilamiz." }, hl: "have lunch" },
          { en: "What do you have for dinner?", tr: { ru: "Что ты ешь на ужин?", uz: "Kechki ovqatga nima yeysan?" }, hl: "for dinner" },
          { en: "On Fridays my mother cooks plov.", tr: { ru: "По пятницам мама готовит плов.", uz: "Juma kunlari onam palov pishiradi." }, hl: "cooks plov" },
          { en: "My grandmother bakes bread in the oven.", tr: { ru: "Бабушка печёт хлеб в духовке.", uz: "Buvim pechda non yopadi." }, hl: "bakes" },
          { en: "He fries eggs for breakfast.", tr: { ru: "На завтрак он жарит яйца.", uz: "U nonushtaga tuxum qovuradi." }, hl: "fries" },
          { en: "I have a snack after school.", tr: { ru: "После школы я перекусываю.", uz: "Maktabdan keyin tamaddi qilaman." }, hl: "a snack" },
          {
            en: "For dessert we have ice cream.", tr: { ru: "На десерт у нас мороженое.", uz: "Desertga muzqaymoq yeymiz." }, hl: "For dessert",
            note: { en: "dessert /dɪˈzɜːt/ has ss. desert /ˈdez.ət/ (one s) is the Sahara!", ru: "dessert /dɪˈzɜːt/ — с двумя s. desert /ˈdez.ət/ (одна s) — это пустыня!", uz: "dessert /dɪˈzɜːt/ — ikkita s bilan. desert /ˈdez.ət/ (bitta s) — bu cho‘l!" },
          },
          { en: "Milk, cheese and yoghurt are dairy products.", tr: { ru: "Молоко, сыр и йогурт — молочные продукты.", uz: "Sut, pishloq va yogurt — sut mahsulotlari." }, hl: "dairy" },
          { en: "There are a lot of vegetables in this soup.", tr: { ru: "В этом супе много овощей.", uz: "Bu sho‘rvada sabzavot ko‘p." }, hl: "vegetables" },
          { en: "We have salad with tomatoes and cucumbers.", tr: { ru: "У нас салат с помидорами и огурцами.", uz: "Bizda pomidor va bodringli salat bor." }, hl: "salad" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "breakfast", ipa: "/ˈbrek.fəst/", pos: "noun", def: { en: "the first meal of the day, in the morning", ru: "первый приём пищи, утром", uz: "kunning birinchi ovqati, ertalab" }, tr: { ru: "завтрак", uz: "nonushta" }, ex: "I have breakfast at seven.", exTr: { ru: "Я завтракаю в семь.", uz: "Men yettida nonushta qilaman." } },
          { w: "lunch", ipa: "/lʌntʃ/", pos: "noun", def: { en: "the meal in the middle of the day", ru: "еда в середине дня", uz: "kun o‘rtasidagi ovqat" }, tr: { ru: "обед", uz: "tushlik" }, ex: "We have lunch at one o'clock.", exTr: { ru: "Мы обедаем в час.", uz: "Biz soat birda tushlik qilamiz." } },
          { w: "dinner", ipa: "/ˈdɪn.ə/", pos: "noun", def: { en: "the main meal in the evening", ru: "основная еда вечером", uz: "kechqurungi asosiy ovqat" }, tr: { ru: "ужин", uz: "kechki ovqat" }, ex: "What's for dinner tonight?", exTr: { ru: "Что сегодня на ужин?", uz: "Bugun kechki ovqatga nima?" } },
          { w: "snack", ipa: "/snæk/", pos: "noun", def: { en: "a small amount of food between meals", ru: "немного еды между основными приёмами пищи", uz: "asosiy ovqatlar orasida yeyiladigan oz ovqat" }, tr: { ru: "перекус", uz: "tamaddi, yengil ovqat" }, ex: "An apple is a good snack.", exTr: { ru: "Яблоко — хороший перекус.", uz: "Olma — yaxshi tamaddi." } },
          { w: "dessert", ipa: "/dɪˈzɜːt/", pos: "noun", def: { en: "sweet food after a meal; spelt with ss", ru: "сладкое после еды; пишется с ss", uz: "ovqatdan keyingi shirinlik; ss bilan yoziladi" }, tr: { ru: "десерт", uz: "desert, shirinlik" }, ex: "What's for dessert?", exTr: { ru: "Что на десерт?", uz: "Desertga nima bor?" } },
          { w: "plov", ipa: "/plɒv/", pos: "noun", def: { en: "a dish of rice cooked with meat, carrots and onions", ru: "блюдо из риса с мясом, морковью и луком", uz: "go‘sht, sabzi va piyoz bilan pishirilgan guruchli taom" }, tr: { ru: "плов", uz: "palov, osh" }, ex: "We cook plov for guests.", exTr: { ru: "Для гостей мы готовим плов.", uz: "Mehmonlarga palov qilamiz." } },
          { w: "soup", ipa: "/suːp/", pos: "noun", def: { en: "hot liquid food made with water, meat or vegetables; you eat it with a spoon", ru: "горячее жидкое блюдо из воды, мяса или овощей; его едят ложкой", uz: "suv, go‘sht yoki sabzavotdan tayyorlangan suyuq issiq taom; qoshiqda yeyiladi" }, tr: { ru: "суп", uz: "sho‘rva" }, ex: "I have soup for lunch.", exTr: { ru: "На обед я ем суп.", uz: "Tushlikka sho‘rva ichaman." } },
          { w: "salad", ipa: "/ˈsæl.əd/", pos: "noun", def: { en: "cold vegetables cut into pieces and mixed", ru: "нарезанные и смешанные холодные овощи", uz: "to‘g‘ralgan va aralashtirilgan sovuq sabzavotlar" }, tr: { ru: "салат", uz: "salat" }, ex: "This salad has tomatoes and onions.", exTr: { ru: "В этом салате помидоры и лук.", uz: "Bu salatda pomidor va piyoz bor." } },
          { w: "vegetables", ipa: "/ˈvedʒ.tə.bəlz/", pos: "noun", def: { en: "plants we eat, like carrots and potatoes. Say three syllables: VEJ-ta-bls", ru: "растения, которые едят, например морковь и картофель. Три слога: VEJ-ta-bls", uz: "yeyiladigan o‘simliklar, masalan sabzi va kartoshka. Uch bo‘g‘in: VEJ-ta-bls" }, tr: { ru: "овощи", uz: "sabzavotlar" }, ex: "Eat a lot of vegetables!", exTr: { ru: "Ешь побольше овощей!", uz: "Ko‘proq sabzavot yeng!" } },
          { w: "fruit", ipa: "/fruːt/", pos: "noun", def: { en: "sweet food from trees and plants, like apples and grapes", ru: "сладкие плоды деревьев и растений, например яблоки и виноград", uz: "daraxt va o‘simliklarning shirin mevasi, masalan olma va uzum" }, tr: { ru: "фрукты", uz: "meva" }, ex: "We have fruit for dessert.", exTr: { ru: "На десерт у нас фрукты.", uz: "Desertga meva yeymiz." } },
          { w: "dairy", ipa: "/ˈdeə.ri/", pos: "noun", def: { en: "milk and food made from milk: cheese, yoghurt, butter", ru: "молоко и продукты из него: сыр, йогурт, масло", uz: "sut va sutdan tayyorlangan mahsulotlar: pishloq, yogurt, sariyog‘" }, tr: { ru: "молочные продукты", uz: "sut mahsulotlari" }, ex: "Dairy is good for your teeth.", exTr: { ru: "Молочные продукты полезны для зубов.", uz: "Sut mahsulotlari tishlar uchun foydali." } },
          { w: "cook", ipa: "/kʊk/", pos: "verb", def: { en: "to make hot food", ru: "готовить горячую еду", uz: "issiq ovqat tayyorlamoq" }, tr: { ru: "готовить", uz: "pishirmoq, ovqat qilmoq" }, ex: "My father cooks on Sundays.", exTr: { ru: "Папа готовит по воскресеньям.", uz: "Dadam yakshanba kunlari ovqat qiladi." } },
          { w: "bake", ipa: "/beɪk/", pos: "verb", def: { en: "to cook bread or cakes in an oven", ru: "печь хлеб или торты в духовке", uz: "non yoki tortni pechda pishirmoq" }, tr: { ru: "печь", uz: "yopmoq, pishirmoq (pechda)" }, ex: "We bake a cake for her birthday.", exTr: { ru: "Мы печём торт на её день рождения.", uz: "Uning tug‘ilgan kuniga tort pishiramiz." } },
          { w: "fry", ipa: "/fraɪ/", pos: "verb", def: { en: "to cook in a pan with hot oil", ru: "готовить на сковороде с горячим маслом", uz: "tovada qizigan yog‘da pishirmoq" }, tr: { ru: "жарить", uz: "qovurmoq" }, ex: "She fries potatoes with onions.", exTr: { ru: "Она жарит картошку с луком.", uz: "U kartoshkani piyoz bilan qovuradi." } },
          { w: "boil", ipa: "/bɔɪl/", pos: "verb", def: { en: "to cook in very hot water; to make water very hot", ru: "варить в кипящей воде; кипятить воду", uz: "qaynoq suvda pishirmoq; suvni qaynatmoq" }, tr: { ru: "варить, кипятить", uz: "qaynatmoq" }, ex: "Boil the eggs for ten minutes.", exTr: { ru: "Вари яйца десять минут.", uz: "Tuxumni o‘n daqiqa qaynating." } },
        ],
      },
      {
        t: "reading",
        title: "Meals in Dilnoza's family",
        text: "Dilnoza lives in Tashkent with her parents, her brother and her grandmother. She has breakfast at seven o'clock. There is always tea, bread, cheese and honey on the table, and sometimes her father fries eggs. Dilnoza has lunch at school at one o'clock: usually soup and a salad. After school she has a snack — an apple or a few nuts. The family has dinner together at seven in the evening. On Fridays her grandmother cooks plov with rice, meat, carrots and onions. It is everyone's favourite dish! For dessert they usually have fruit: grapes or melon in summer. On Sundays Dilnoza and her grandmother bake a cake. Dilnoza never has a big dinner after nine o'clock.",
        tr: {
          ru: "Дилноза живёт в Ташкенте с родителями, братом и бабушкой. Она завтракает в семь часов. На столе всегда чай, хлеб, сыр и мёд, а иногда папа жарит яйца. Дилноза обедает в школе в час: обычно суп и салат. После школы она перекусывает — яблоком или несколькими орехами. Вся семья ужинает вместе в семь вечера. По пятницам бабушка готовит плов с рисом, мясом, морковью и луком. Это любимое блюдо всех! На десерт обычно фрукты: летом виноград или дыня. По воскресеньям Дилноза с бабушкой пекут торт. Дилноза никогда не ест плотный ужин после девяти часов.",
          uz: "Dilnoza Toshkentda ota-onasi, akasi va buvisi bilan yashaydi. U soat yettida nonushta qiladi. Dasturxonda doim choy, non, pishloq va asal bo‘ladi, ba’zan dadasi tuxum qovuradi. Dilnoza maktabda soat birda tushlik qiladi: odatda sho‘rva va salat. Maktabdan keyin tamaddi qiladi — olma yoki bir nechta yong‘oq. Oila kechqurun soat yettida birga kechki ovqat qiladi. Juma kunlari buvisi guruch, go‘sht, sabzi va piyoz bilan palov pishiradi. Bu hammaning sevimli taomi! Desertga odatda meva yeyishadi: yozda uzum yoki qovun. Yakshanba kunlari Dilnoza buvisi bilan tort pishiradi. Dilnoza soat to‘qqizdan keyin hech qachon ko‘p ovqat yemaydi.",
        },
        note: { en: "Find every have + meal in the text. How many can you see?", ru: "Найдите в тексте все сочетания have + приём пищи. Сколько их?", uz: "Matndan barcha have + ovqat birikmalarini toping. Nechta ekan?" },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I breakfast at seven.", right: "I have breakfast at seven.",
            why: { en: "breakfast is a noun, not a verb. Use have + breakfast.", ru: "breakfast — существительное, а не глагол, как «завтракать». Нужно have breakfast.", uz: "breakfast — ot, fe’l emas. have breakfast deyiladi." },
          },
          {
            wrong: "I do breakfast at seven.", right: "I have breakfast at seven.",
            why: { en: "Do not translate qilmoq as do: nonushta qilmoq = have breakfast.", ru: "С приёмами пищи используется have, а не do.", uz: "“qilmoq” ni do deb tarjima qilmang: nonushta qilmoq = have breakfast." },
          },
          {
            wrong: "We have a lunch at one o'clock.", right: "We have lunch at one o'clock.",
            why: { en: "No a/an before breakfast, lunch and dinner.", ru: "Перед breakfast, lunch и dinner артикль a/an не ставится.", uz: "breakfast, lunch va dinner oldidan a/an qo‘yilmaydi." },
          },
          {
            wrong: "I drink soup for lunch.", right: "I have soup for lunch.",
            why: { en: "In English you have or eat soup — you don't drink it.", ru: "Суп по-английски «едят»: have / eat soup.", uz: "O‘zbekchada sho‘rva “ichiladi”, inglizchada esa have / eat soup deyiladi." },
          },
          {
            wrong: "For desert we have ice cream.", right: "For dessert we have ice cream.",
            why: { en: "dessert (ss, /dɪˈzɜːt/) = sweet food. desert (one s, /ˈdez.ət/) = a hot, dry place.", ru: "dessert (две s, /dɪˈzɜːt/) — сладкое. desert (одна s, /ˈdez.ət/) — пустыня.", uz: "dessert (ikkita s, /dɪˈzɜːt/) — shirinlik. desert (bitta s, /ˈdez.ət/) — cho‘l." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e1", kind: "match",
          instr: { en: "Match the meal with its meaning.", ru: "Соедините приём пищи с его значением.", uz: "Ovqat nomini ma’nosi bilan moslang." },
          pairs: [
            { en: "breakfast", m: { en: "the first meal, in the morning", ru: "первая еда, утром", uz: "birinchi ovqat, ertalab" } },
            { en: "lunch", m: { en: "the meal in the middle of the day", ru: "еда в середине дня", uz: "kun o‘rtasidagi ovqat" } },
            { en: "dinner", m: { en: "the main meal in the evening", ru: "основная еда вечером", uz: "kechqurungi asosiy ovqat" } },
            { en: "snack", m: { en: "a small food between meals", ru: "небольшой перекус между едой", uz: "ovqatlar orasidagi yengil tamaddi" } },
            { en: "dessert", m: { en: "something sweet after a meal", ru: "сладкое после еды", uz: "ovqatdan keyingi shirinlik" } },
          ],
          hint: { en: "Think about the time of day.", ru: "Подумайте о времени дня.", uz: "Kunning qaysi vaqti ekanini o‘ylang." },
          why: { en: "breakfast — morning; lunch — midday; dinner — evening; snack — between meals; dessert — sweet, after a meal.", ru: "breakfast — утро; lunch — середина дня; dinner — вечер; snack — между едой; dessert — сладкое после еды.", uz: "breakfast — ertalab; lunch — kun o‘rtasi; dinner — kechqurun; snack — ovqatlar orasi; dessert — ovqatdan keyingi shirinlik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e2", kind: "match",
          instr: { en: "Match the cooking verb with its meaning.", ru: "Соедините глагол с его значением.", uz: "Pishirish fe’lini ma’nosi bilan moslang." },
          pairs: [
            { en: "bake", m: { en: "cook in the oven", ru: "готовить в духовке", uz: "pechda pishirmoq" } },
            { en: "fry", m: { en: "cook in a pan with hot oil", ru: "готовить на сковороде в масле", uz: "tovada yog‘da pishirmoq" } },
            { en: "boil", m: { en: "cook in very hot water", ru: "готовить в кипящей воде", uz: "qaynoq suvda pishirmoq" } },
            { en: "cook", m: { en: "make any hot food", ru: "готовить любую горячую еду", uz: "har qanday issiq ovqat tayyorlamoq" } },
          ],
          hint: { en: "Oven, pan, water — or any hot food.", ru: "Духовка, сковорода, вода — или любая горячая еда.", uz: "Pech, tova, suv — yoki har qanday issiq ovqat." },
          why: { en: "bake — oven; fry — pan and oil; boil — hot water; cook — the general word.", ru: "bake — духовка; fry — сковорода и масло; boil — кипящая вода; cook — общее слово.", uz: "bake — pech; fry — tova va yog‘; boil — qaynoq suv; cook — umumiy so‘z." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e3", kind: "mc", instr: CHOOSE,
          prompt: "Which is a dairy product?",
          options: ["cheese", "carrot", "rice", "apple"], answer: 0,
          hint: { en: "Dairy is made from milk.", ru: "Молочные продукты делают из молока.", uz: "Sut mahsulotlari sutdan tayyorlanadi." },
          why: { en: "Cheese is made from milk, so it is dairy. A carrot is a vegetable, an apple is fruit.", ru: "Сыр делают из молока — это молочный продукт. Морковь — овощ, яблоко — фрукт.", uz: "Pishloq sutdan tayyorlanadi — bu sut mahsuloti. Sabzi — sabzavot, olma — meva." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e4", kind: "multi",
          instr: { en: "Choose all the vegetables.", ru: "Выберите все овощи.", uz: "Barcha sabzavotlarni tanlang." },
          prompt: "Which words are vegetables?",
          options: ["carrot", "onion", "banana", "potato", "cheese", "grapes"], answer: [0, 1, 3],
          hint: { en: "Three words. Fruit and dairy are not vegetables.", ru: "Три слова. Фрукты и молочное — не овощи.", uz: "Uchta so‘z. Meva va sut mahsulotlari sabzavot emas." },
          why: { en: "carrot, onion and potato are vegetables. banana and grapes are fruit; cheese is dairy.", ru: "carrot, onion, potato — овощи. banana и grapes — фрукты, cheese — молочный продукт.", uz: "carrot, onion, potato — sabzavotlar. banana va grapes — meva, cheese — sut mahsuloti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e5", kind: "mc", instr: CHOOSE,
          prompt: "I ___ breakfast at seven o'clock.",
          options: ["do", "have", "drink"], answer: 1,
          wrong: {
            0: { en: "nonushta qilmoq is not “do breakfast”. Use have.", ru: "С приёмами пищи не используют do. Нужно have.", uz: "“Nonushta qilmoq” — do breakfast emas. have ishlatiladi." },
            2: { en: "You drink tea, but you have breakfast.", ru: "Чай пьют (drink), а завтракают — have breakfast.", uz: "Choy ichiladi (drink), nonushta esa have breakfast." },
          },
          hint: { en: "The verb for all meals.", ru: "Глагол для всех приёмов пищи.", uz: "Barcha ovqatlar uchun bitta fe’l." },
          why: { en: "have + meal: I have breakfast at seven o'clock.", ru: "have + приём пищи: I have breakfast at seven o'clock.", uz: "have + ovqat: I have breakfast at seven o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e6", kind: "fill",
          instr: { en: "Write the cooking verb with the right ending.", ru: "Напишите глагол готовки с правильным окончанием.", uz: "Pishirish fe’lini to‘g‘ri qo‘shimcha bilan yozing." },
          prompt: "My grandmother ___ bread in the oven every Saturday.",
          answer: ["bakes", "makes"],
          tr: { ru: "Бабушка каждую субботу печёт хлеб в духовке.", uz: "Buvim har shanba pechda non yopadi." },
          hint: { en: "In the oven… and she → -s.", ru: "В духовке… и she → -s.", uz: "Pechda… va she → -s." },
          why: { en: "We bake bread in an oven; with she the verb takes -s: bakes.", ru: "Хлеб пекут (bake) в духовке; с she глагол получает -s: bakes.", uz: "Non pechda yopiladi (bake); she bilan fe’l -s oladi: bakes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e7", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushirib qoldirilgan predlogni yozing." },
          prompt: "What do you usually have ___ lunch?",
          answer: ["for"],
          tr: { ru: "Что ты обычно ешь на обед?", uz: "Tushlikka odatda nima yeysan?" },
          hint: { en: "на обед / tushlikka = ___ lunch.", ru: "«на обед» = ___ lunch.", uz: "“tushlikka” = ___ lunch." },
          why: { en: "for + meal: What do you have for lunch?", ru: "for + приём пищи: What do you have for lunch?", uz: "for + ovqat: What do you have for lunch?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e8", kind: "fix", instr: FIX,
          sentence: "We drink soup for lunch every day.", at: 1, answer: ["have", "eat"],
          hint: { en: "What verb do we use with soup in English?", ru: "Какой глагол используется с супом в английском?", uz: "Inglizchada sho‘rva bilan qaysi fe’l ishlatiladi?" },
          why: { en: "In English you have or eat soup: We have soup for lunch every day.", ru: "Суп по-английски едят: We have (eat) soup for lunch every day.", uz: "Inglizchada sho‘rva “yeyiladi”: We have (eat) soup for lunch every day." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e9", kind: "fix", instr: FIX,
          sentence: "For desert we have ice cream.", at: 1, answer: ["dessert"],
          hint: { en: "Check the spelling: sweet food has ss.", ru: "Проверьте написание: сладкое пишется с ss.", uz: "Imloni tekshiring: shirinlik ss bilan yoziladi." },
          why: { en: "dessert (ss) = sweet food; desert (one s) = a hot, dry place.", ru: "dessert (ss) — сладкое; desert (одна s) — пустыня.", uz: "dessert (ss) — shirinlik; desert (bitta s) — cho‘l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "have", "for", "breakfast?"],
          tr: { ru: "Что ты ешь на завтрак?", uz: "Nonushtaga nima yeysan?" },
          hint: { en: "What + do + you + have + for + meal?", ru: "What + do + you + have + for + приём пищи?", uz: "What + do + you + have + for + ovqat?" },
          why: { en: "What do you have for breakfast? — a Present Simple question with have.", ru: "What do you have for breakfast? — вопрос в Present Simple с have.", uz: "What do you have for breakfast? — have bilan Present Simple so‘roq gapi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e11", kind: "mc",
          instr: { en: "Read the text and choose the answer.", ru: "Прочитайте текст и выберите ответ.", uz: "Matnni o‘qing va javobni tanlang." },
          prompt: "When does Dilnoza's grandmother cook plov?",
          options: ["Every day", "On Fridays", "On Sundays"], answer: 1,
          wrong: { 2: { en: "On Sundays they bake a cake.", ru: "По воскресеньям они пекут торт.", uz: "Yakshanba kunlari ular tort pishiradi." } },
          hint: { en: "Find the word plov in the text.", ru: "Найдите в тексте слово plov.", uz: "Matndan plov so‘zini toping." },
          why: { en: "On Fridays her grandmother cooks plov.", ru: "On Fridays her grandmother cooks plov — по пятницам.", uz: "On Fridays her grandmother cooks plov — juma kunlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e12", kind: "multi",
          instr: { en: "Read the text again. Choose all the true sentences.", ru: "Прочитайте текст ещё раз. Выберите все верные утверждения.", uz: "Matnni yana o‘qing. Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "What is true about Dilnoza?",
          options: ["She has breakfast at seven.", "Her father cooks plov.", "She has lunch at school.", "She has a snack after school.", "She has dinner alone."],
          answer: [0, 2, 3],
          hint: { en: "Check each sentence in the text.", ru: "Проверьте каждое утверждение по тексту.", uz: "Har bir gapni matndan tekshiring." },
          why: { en: "Her grandmother (not her father) cooks plov, and the family has dinner together. The other three sentences are true.", ru: "Плов готовит бабушка, а не папа, и ужинает семья вместе. Остальные три утверждения верны.", uz: "Palovni dadasi emas, buvisi pishiradi, kechki ovqatni esa oila birga qiladi. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e13", kind: "listen", instr: LISTEN,
          say: "For dinner we have chicken soup and a big salad, and for dessert there is ice cream.",
          prompt: "What is for dessert?",
          options: ["soup", "salad", "ice cream"], answer: 2,
          hint: { en: "Listen for “for dessert”.", ru: "Слушайте «for dessert».", uz: "“for dessert” ga quloq soling." },
          why: { en: "…and for dessert there is ice cream.", ru: "…and for dessert there is ice cream — на десерт мороженое.", uz: "…and for dessert there is ice cream — desertga muzqaymoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-food-meals-e14", kind: "dict", instr: DICT,
          say: "We have dinner at seven in the evening.",
          answer: ["We have dinner at seven in the evening.", "We have dinner at 7 in the evening."],
          hint: { en: "Eight words. have + dinner, no a.", ru: "Восемь слов. have + dinner, без a.", uz: "Sakkiz so‘z. have + dinner, a siz." },
          why: { en: "We have dinner at seven in the evening. — have + meal, at + time, in the evening.", ru: "We have dinner at seven in the evening. — have + приём пищи, at + время, in the evening.", uz: "We have dinner at seven in the evening. — have + ovqat, at + vaqt, in the evening." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say what YOU have for breakfast, lunch and dinner.",
          ru: "Послушайте и повторите. Затем расскажите, что ВЫ едите на завтрак, обед и ужин.",
          uz: "Tinglang va takrorlang. Keyin SIZ nonushta, tushlik va kechki ovqatda nima yeyishingizni ayting.",
        },
        lines: [
          { voice: "f", text: "I have breakfast at seven o'clock.", tr: { ru: "Я завтракаю в семь часов.", uz: "Men soat yettida nonushta qilaman." } },
          { voice: "m", text: "For breakfast I have tea, bread and cheese.", tr: { ru: "На завтрак у меня чай, хлеб и сыр.", uz: "Nonushtaga choy, non va pishloq yeyman." } },
          { voice: "f2", text: "My mother cooks plov on Fridays.", tr: { ru: "По пятницам мама готовит плов.", uz: "Onam juma kunlari palov pishiradi." } },
          { voice: "m2", text: "My grandmother bakes bread.", tr: { ru: "Бабушка печёт хлеб.", uz: "Buvim non yopadi." } },
          { voice: "f", text: "For dessert we have fruit.", tr: { ru: "На десерт у нас фрукты.", uz: "Desertga meva yeymiz." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your meals on a normal day: when you have breakfast, lunch and dinner, what you have, and who cooks. Use have + meal and at least two cooking verbs (cook, bake, fry, boil).",
          ru: "Напишите о своих приёмах пищи в обычный день: когда вы завтракаете, обедаете и ужинаете, что едите и кто готовит. Используйте have + приём пищи и минимум два глагола готовки (cook, bake, fry, boil).",
          uz: "Oddiy kundagi ovqatlanishingiz haqida yozing: qachon nonushta, tushlik va kechki ovqat qilasiz, nima yeysiz va kim ovqat pishiradi. have + ovqat va kamida ikkita pishirish fe’lini (cook, bake, fry, boil) ishlating.",
        },
        tips: [
          { en: "have breakfast — no a, no do.", ru: "have breakfast — без a и без do.", uz: "have breakfast — a ham, do ham yo‘q." },
          { en: "for + meal: For lunch I have…", ru: "for + приём пищи: For lunch I have…", uz: "for + ovqat: For lunch I have…" },
          { en: "he / she + verb-s: My mother cooks…", ru: "he / she + глагол с -s: My mother cooks…", uz: "he / she + fe’l -s: My mother cooks…" },
        ],
        model: "I have breakfast at half past seven. For breakfast I have tea, bread and cheese, and sometimes my mother fries eggs. I have lunch at school: soup and salad. We have dinner at seven. On Fridays my father cooks plov, and on Sundays my sister bakes a cake for dessert.",
        modelTr: {
          ru: "Я завтракаю в половине восьмого. На завтрак у меня чай, хлеб и сыр, а иногда мама жарит яйца. Обедаю я в школе: суп и салат. Ужинаем мы в семь. По пятницам папа готовит плов, а по воскресеньям сестра печёт торт на десерт.",
          uz: "Men yetti yarimda nonushta qilaman. Nonushtaga choy, non va pishloq yeyman, ba’zan onam tuxum qovuradi. Tushlikni maktabda qilaman: sho‘rva va salat. Kechki ovqatni yettida qilamiz. Juma kunlari dadam palov pishiradi, yakshanba kunlari esa singlim desertga tort pishiradi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-food-meals-q1", kind: "mc", instr: CHOOSE,
        prompt: "Ice cream or cake after dinner is ___.",
        options: ["a snack", "dessert", "lunch"], answer: 1,
        hint: { en: "Sweet, after a meal.", ru: "Сладкое после еды.", uz: "Ovqatdan keyingi shirinlik." },
        why: { en: "Sweet food after a meal is dessert.", ru: "Сладкое после еды — dessert.", uz: "Ovqatdan keyingi shirinlik — dessert." },
      },
      {
        id: "a1-food-meals-q2", kind: "mc", instr: CHOOSE,
        prompt: "You ___ eggs in a pan with hot oil.",
        options: ["bake", "fry", "boil"], answer: 1,
        hint: { en: "pan + oil", ru: "сковорода + масло", uz: "tova + yog‘" },
        why: { en: "fry = cook in a pan with hot oil. boil = in water, bake = in the oven.", ru: "fry — жарить на сковороде в масле. boil — в воде, bake — в духовке.", uz: "fry — tovada yog‘da qovurmoq. boil — suvda, bake — pechda." },
      },
      {
        id: "a1-food-meals-q3", kind: "fill",
        instr: { en: "Write the meal.", ru: "Напишите приём пищи.", uz: "Ovqat nomini yozing." },
        prompt: "I have ___ at school at one o'clock.",
        answer: ["lunch"],
        tr: { ru: "Я обедаю в школе в час.", uz: "Men maktabda soat birda tushlik qilaman." },
        hint: { en: "The meal in the middle of the day.", ru: "Еда в середине дня.", uz: "Kun o‘rtasidagi ovqat." },
        why: { en: "The midday meal is lunch: I have lunch at one o'clock.", ru: "Еда в середине дня — lunch: I have lunch at one o'clock.", uz: "Kun o‘rtasidagi ovqat — lunch: I have lunch at one o'clock." },
      },
      {
        id: "a1-food-meals-q4", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I have breakfast at seven.", "I breakfast at seven.", "We have lunch at school.", "We have a dinner at eight."],
        answer: [0, 2],
        hint: { en: "have + meal, no a.", ru: "have + приём пищи, без a.", uz: "have + ovqat, a siz." },
        why: { en: "have breakfast / have lunch are correct. “I breakfast” has no verb have, and “a dinner” has an extra a.", ru: "have breakfast / have lunch — правильно. В «I breakfast» нет глагола have, а в «a dinner» лишнее a.", uz: "have breakfast / have lunch — to‘g‘ri. “I breakfast” da have yo‘q, “a dinner” da esa a ortiqcha." },
      },
      {
        id: "a1-food-meals-q5", kind: "listen", instr: LISTEN,
        say: "I usually have a snack at four o'clock: some fruit or a yoghurt.",
        prompt: "When does he have a snack?",
        options: ["At two", "At four", "At ten"], answer: 1,
        hint: { en: "Listen for the time.", ru: "Слушайте время.", uz: "Vaqtga quloq soling." },
        why: { en: "He has a snack at four o'clock.", ru: "Он перекусывает в четыре часа.", uz: "U soat to‘rtda tamaddi qiladi." },
      },
    ],
  },
  {
    id: "a1-cafe", level: "a1", unit: "a1-u4", title: "Ordering in a café",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to order food and drinks politely in a café, answer the waiter's questions, and ask for the price and the bill.",
      ru: "Вы сможете вежливо заказать еду и напитки в кафе, ответить на вопросы официанта, узнать цену и попросить счёт.",
      uz: "Siz kafeda ovqat va ichimliklarni xushmuomalalik bilan buyurtma qila olasiz, ofitsiantning savollariga javob bera olasiz, narxni so‘rab, hisobni so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Ordering politely", ru: "Как вежливо заказать", uz: "Qanday qilib xushmuomala buyurtma qilish kerak" },
        body: {
          en: "To order, say Can I have…, please? or I'd like…, please. I'd like = I would like: it means I want, but it is softer and more polite. Do not say I like a coffee — I like means you love something in general. Do not translate «Дайте мне…» or “Menga … bering” as Give me… — in English it sounds rude. Always add please, and say thank you.",
          ru: "Чтобы заказать, говорите Can I have…, please? или I'd like…, please. I'd like = I would like — «я бы хотел(а)»: значит то же, что I want, но мягче и вежливее. Не говорите I like a coffee — I like значит «мне нравится» вообще. Не переводите «Дайте мне…» как Give me… — по-английски это звучит грубо. Всегда добавляйте please и говорите thank you.",
          uz: "Buyurtma berish uchun Can I have…, please? yoki I'd like…, please. deng. I'd like = I would like — “… istardim”: I want bilan bir xil ma’noda, lekin yumshoqroq va xushmuomalaroq. I like a coffee demang — I like umuman “yoqtiraman” degani. “Menga … bering” ni Give me… deb tarjima qilmang — inglizchada qo‘pol eshitiladi. Doim please qo‘shing va thank you deng.",
        },
        rules: [
          { en: "Can I have a cup of tea, please? · I'd like a chicken sandwich, please.", ru: "Can I have a cup of tea, please? · I'd like a chicken sandwich, please.", uz: "Can I have a cup of tea, please? · I'd like a chicken sandwich, please." },
          { en: "I'd like (= I would like) ≠ I like. I like tea = tea is my favourite drink.", ru: "I'd like (= I would like) ≠ I like. I like tea = я люблю чай вообще.", uz: "I'd like (= I would like) ≠ I like. I like tea = choyni umuman yoqtiraman." },
          { en: "NOT Give me a coffee. NOT I want a coffee (too direct).", ru: "НЕ Give me a coffee. НЕ I want a coffee (слишком прямо).", uz: "Give me a coffee — EMAS. I want a coffee — juda to‘g‘ridan-to‘g‘ri." },
        ],
        pattern: "Can I have + food / drink, please? · I'd like + food / drink, please.",
      },
      {
        t: "explain",
        head: { en: "The waiter's questions and paying", ru: "Вопросы официанта и оплата", uz: "Ofitsiantning savollari va to‘lov" },
        body: {
          en: "A café conversation usually has five steps. 1. The waiter asks: What would you like? 2. You order. 3. The waiter asks: Anything else? You answer: Yes, … or No, that's all, thank you. 4. In a fast café: Eat in or take away? Eat in = at the café; take away = you take the food with you. 5. You ask: How much is it? or Can I have the bill, please? The waiter says: That's 45,000 so‘m. You can ask: Can I pay by card? When people give you something, they say: Here you are.",
          ru: "Разговор в кафе обычно состоит из пяти шагов. 1. Официант спрашивает: What would you like? — Что будете заказывать? 2. Вы заказываете. 3. Официант: Anything else? — Что-нибудь ещё? Ответ: Yes, … или No, that's all, thank you. 4. В кафе быстрого питания: Eat in or take away? — Здесь или с собой? 5. Вы спрашиваете: How much is it? или Can I have the bill, please? — Можно счёт? Официант: That's 45,000 so‘m. Можно спросить: Can I pay by card? — Можно картой? Когда что-то дают, говорят: Here you are. — Вот, пожалуйста.",
          uz: "Kafedagi suhbat odatda besh bosqichdan iborat. 1. Ofitsiant so‘raydi: What would you like? — Nima buyurtma qilasiz? 2. Siz buyurtma berasiz. 3. Ofitsiant: Anything else? — Yana biror narsa? Javob: Yes, … yoki No, that's all, thank you. 4. Tezkor kafeda: Eat in or take away? — Shu yerda yeysizmi yoki olib ketasizmi? 5. Siz so‘raysiz: How much is it? yoki Can I have the bill, please? — Hisobni olib kelsangiz. Ofitsiant: That's 45,000 so‘m. So‘rash mumkin: Can I pay by card? — Karta bilan to‘lasam bo‘ladimi? Biror narsa berganda: Here you are. — Mana, marhamat.",
        },
        rules: [
          { en: "Anything else? → No, that's all, thank you.", ru: "Anything else? → No, that's all, thank you.", uz: "Anything else? → No, that's all, thank you." },
          { en: "Eat in or take away? → Eat in, please. / Take away, please. («с собой» / “olib ketaman” = take away)", ru: "Eat in or take away? → Eat in, please. / Take away, please. («с собой» = take away)", uz: "Eat in or take away? → Eat in, please. / Take away, please. (“olib ketaman” = take away)" },
          { en: "счёт / hisob in a café = the bill (NOT the account).", ru: "Счёт в кафе = the bill (НЕ the account).", uz: "Kafedagi hisob = the bill (the account EMAS)." },
        ],
        pattern: "order → Anything else? → Eat in or take away? → How much is it? → pay",
      },
      {
        t: "examples",
        items: [
          { en: "Can I have a cup of tea, please?", tr: { ru: "Можно мне чашку чая, пожалуйста?", uz: "Menga bir chashka choy bera olasizmi?" }, hl: "Can I have" },
          {
            en: "I'd like a chicken sandwich, please.", tr: { ru: "Я бы хотел(а) сэндвич с курицей, пожалуйста.", uz: "Tovuqli sendvich istardim, iltimos." }, hl: "I'd like",
            note: { en: "I'd = I would. Say it as one word: /aɪd/.", ru: "I'd = I would. Произносится как одно слово: /aɪd/.", uz: "I'd = I would. Bir so‘z kabi aytiladi: /aɪd/." },
          },
          { en: "What would you like?", tr: { ru: "Что будете заказывать?", uz: "Nima buyurtma qilasiz?" }, hl: "would you like" },
          { en: "Anything else? — No, that's all, thank you.", tr: { ru: "Что-нибудь ещё? — Нет, это всё, спасибо.", uz: "Yana biror narsa? — Yo‘q, shu yetarli, rahmat." }, hl: "Anything else" },
          {
            en: "Eat in or take away? — Take away, please.", tr: { ru: "Здесь или с собой? — С собой, пожалуйста.", uz: "Shu yerda yeysizmi yoki olib ketasizmi? — Olib ketaman, iltimos." }, hl: "take away",
            note: { en: "«с собой» / “olib ketaman” = take away (in the USA: to go).", ru: "«С собой» = take away (в США — to go).", uz: "“Olib ketaman” = take away (AQShda — to go)." },
          },
          { en: "Could I see the menu, please?", tr: { ru: "Можно посмотреть меню?", uz: "Menyuni ko‘rsam bo‘ladimi?" }, hl: "the menu" },
          { en: "How much is it? — It's 40,000 so‘m.", tr: { ru: "Сколько это стоит? — 40 000 сумов.", uz: "Bu qancha turadi? — 40 000 so‘m." }, hl: "How much is it" },
          {
            en: "Can I have the bill, please?", tr: { ru: "Можно счёт, пожалуйста?", uz: "Hisobni olib kelsangiz, iltimos." }, hl: "the bill",
            note: { en: "счёт / hisob = the bill. account is for a bank.", ru: "Счёт в кафе = the bill. account — это счёт в банке.", uz: "Kafedagi hisob = the bill. account — bankdagi hisob raqam." },
          },
          {
            en: "Here you are. Your coffee.", tr: { ru: "Вот, пожалуйста. Ваш кофе.", uz: "Mana, marhamat. Kofengiz." }, hl: "Here you are",
            note: { en: "Say Here you are when you give something to someone.", ru: "Here you are говорят, когда что-то кому-то дают.", uz: "Here you are biror narsani berganda aytiladi." },
          },
          { en: "Can I pay by card?", tr: { ru: "Можно оплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" }, hl: "by card" },
          { en: "A glass of water for me, please.", tr: { ru: "Мне стакан воды, пожалуйста.", uz: "Menga bir stakan suv, iltimos." }, hl: "for me" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "menu", ipa: "/ˈmen.juː/", pos: "noun", def: { en: "a list of food and drinks with prices", ru: "список блюд и напитков с ценами", uz: "narxlari bilan taom va ichimliklar ro‘yxati" }, tr: { ru: "меню", uz: "menyu" }, ex: "Can I see the menu, please?", exTr: { ru: "Можно посмотреть меню?", uz: "Menyuni ko‘rsam bo‘ladimi?" } },
          { w: "waiter", ipa: "/ˈweɪ.tə/", pos: "noun", def: { en: "a person who brings food and drinks in a café", ru: "человек, который приносит еду и напитки в кафе", uz: "kafeda ovqat va ichimlik olib keladigan odam" }, tr: { ru: "официант", uz: "ofitsiant" }, ex: "The waiter brings our tea.", exTr: { ru: "Официант приносит нам чай.", uz: "Ofitsiant choyimizni olib keladi." } },
          { w: "order", ipa: "/ˈɔː.də/", pos: "verb", def: { en: "to ask for food or drink in a café", ru: "попросить еду или напиток в кафе", uz: "kafeda ovqat yoki ichimlik so‘ramoq" }, tr: { ru: "заказывать", uz: "buyurtma bermoq" }, ex: "Are you ready to order?", exTr: { ru: "Вы готовы сделать заказ?", uz: "Buyurtma berishga tayyormisiz?" } },
          { w: "I'd like", ipa: "/aɪd laɪk/", pos: "phrase", def: { en: "a polite way to say I want", ru: "вежливый способ сказать «я хочу»", uz: "“men xohlayman” ning xushmuomala shakli" }, tr: { ru: "я бы хотел(а)", uz: "… istardim" }, ex: "I'd like a glass of juice, please.", exTr: { ru: "Я бы хотел(а) стакан сока, пожалуйста.", uz: "Bir stakan sharbat istardim, iltimos." } },
          { w: "Anything else?", ipa: "/ˈen.i.θɪŋ els/", pos: "phrase", def: { en: "the waiter's question: do you want more?", ru: "вопрос официанта: хотите ещё что-нибудь?", uz: "ofitsiantning savoli: yana biror narsa xohlaysizmi?" }, tr: { ru: "Что-нибудь ещё?", uz: "Yana biror narsa?" }, ex: "Anything else? — No, thank you.", exTr: { ru: "Что-нибудь ещё? — Нет, спасибо.", uz: "Yana biror narsa? — Yo‘q, rahmat." } },
          { w: "eat in", ipa: "/ˌiːt ˈɪn/", pos: "phrase", def: { en: "to eat your food at the café", ru: "есть в самом кафе", uz: "ovqatni kafening o‘zida yemoq" }, tr: { ru: "есть на месте", uz: "shu yerda yemoq" }, ex: "Eat in, please. We have time.", exTr: { ru: "Здесь, пожалуйста. У нас есть время.", uz: "Shu yerda, iltimos. Vaqtimiz bor." } },
          { w: "take away", ipa: "/ˌteɪk əˈweɪ/", pos: "phrase", def: { en: "to take your food with you and eat it in another place", ru: "взять еду с собой и съесть в другом месте", uz: "ovqatni o‘zi bilan olib ketib, boshqa joyda yemoq" }, tr: { ru: "с собой", uz: "olib ketmoq" }, ex: "A coffee to take away, please.", exTr: { ru: "Кофе с собой, пожалуйста.", uz: "Bitta kofe, olib ketaman." } },
          { w: "bill", ipa: "/bɪl/", pos: "noun", def: { en: "a paper that shows how much you must pay", ru: "бумага, где написано, сколько нужно заплатить", uz: "qancha to‘lash kerakligi yozilgan qog‘oz" }, tr: { ru: "счёт", uz: "hisob" }, ex: "Can I have the bill, please?", exTr: { ru: "Можно счёт, пожалуйста?", uz: "Hisobni olib kelsangiz." } },
          { w: "cash", ipa: "/kæʃ/", pos: "noun", def: { en: "money in coins and notes", ru: "деньги монетами и купюрами", uz: "tanga va qog‘oz ko‘rinishidagi pul" }, tr: { ru: "наличные", uz: "naqd pul" }, ex: "Can I pay in cash?", exTr: { ru: "Можно заплатить наличными?", uz: "Naqd pul bilan to‘lasam bo‘ladimi?" } },
          { w: "card", ipa: "/kɑːd/", pos: "noun", def: { en: "a small plastic bank card you pay with", ru: "небольшая пластиковая банковская карта для оплаты", uz: "to‘lov uchun kichik plastik bank kartasi" }, tr: { ru: "карта", uz: "karta" }, ex: "I usually pay by card.", exTr: { ru: "Я обычно плачу картой.", uz: "Men odatda karta bilan to‘layman." } },
          { w: "sandwich", ipa: "/ˈsæn.wɪdʒ/", pos: "noun", def: { en: "two pieces of bread with food between them", ru: "два куска хлеба с начинкой между ними", uz: "orasiga ovqat solingan ikki bo‘lak non" }, tr: { ru: "сэндвич, бутерброд", uz: "sendvich" }, ex: "I'd like a cheese sandwich.", exTr: { ru: "Я бы хотел(а) сэндвич с сыром.", uz: "Pishloqli sendvich istardim." } },
          { w: "Here you are", ipa: "/ˈhɪə juː ɑː/", pos: "phrase", def: { en: "what you say when you give something to someone", ru: "так говорят, когда что-то кому-то дают", uz: "biror narsani berayotganda aytiladi" }, tr: { ru: "вот, пожалуйста", uz: "mana, marhamat" }, ex: "Here you are — your tea.", exTr: { ru: "Вот, пожалуйста, ваш чай.", uz: "Mana, choyingiz." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Waiter", voice: "m", text: "Good afternoon! What would you like?", tr: { ru: "Добрый день! Что будете заказывать?", uz: "Xayrli kun! Nima buyurtma qilasiz?" } },
          { who: "Sara", voice: "f", text: "Hello. Can I have a coffee with milk, please?", tr: { ru: "Здравствуйте. Можно мне кофе с молоком, пожалуйста?", uz: "Assalomu alaykum. Menga sutli kofe bera olasizmi?" } },
          { who: "Waiter", voice: "m", text: "Of course. Anything else?", tr: { ru: "Конечно. Что-нибудь ещё?", uz: "Albatta. Yana biror narsa?" } },
          { who: "Sara", voice: "f", text: "Yes, I'd like a piece of chocolate cake.", tr: { ru: "Да, я бы хотела кусок шоколадного торта.", uz: "Ha, bir bo‘lak shokoladli tort istardim." } },
          { who: "Waiter", voice: "m", text: "Eat in or take away?", tr: { ru: "Здесь или с собой?", uz: "Shu yerda yeysizmi yoki olib ketasizmi?" } },
          { who: "Sara", voice: "f", text: "Eat in, please. How much is it?", tr: { ru: "Здесь, пожалуйста. Сколько с меня?", uz: "Shu yerda, iltimos. Qancha bo‘ladi?" } },
          { who: "Waiter", voice: "m", text: "That's forty-five thousand so‘m.", tr: { ru: "Сорок пять тысяч сумов.", uz: "Qirq besh ming so‘m." } },
          { who: "Sara", voice: "f", text: "Can I pay by card?", tr: { ru: "Можно картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Waiter", voice: "m", text: "Yes, of course. Here you are. Enjoy your cake!", tr: { ru: "Да, конечно. Вот, пожалуйста. Приятного аппетита!", uz: "Ha, albatta. Mana, marhamat. Yoqimli ishtaha!" } },
          { who: "Sara", voice: "f", text: "Thank you very much!", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Give me a coffee.", right: "Can I have a coffee, please?",
            why: { en: "Give me… sounds rude in English. Ask with Can I have…, please?", ru: "«Дайте мне…» в английском (Give me…) звучит грубо. Спрашивайте: Can I have…, please?", uz: "“Menga … bering” (Give me…) inglizchada qo‘pol eshitiladi. Can I have…, please? deb so‘rang." },
          },
          {
            wrong: "I like a tea, please.", right: "I'd like a tea, please.",
            why: { en: "I like = I love it in general. To order, say I'd like (I would like).", ru: "I like — «мне нравится» вообще. Для заказа — I'd like (I would like).", uz: "I like — umuman “yoqtiraman”. Buyurtma uchun — I'd like (I would like)." },
          },
          {
            wrong: "How much it is?", right: "How much is it?",
            why: { en: "In a question, is comes before it.", ru: "В вопросе is стоит перед it.", uz: "So‘roq gapda is it dan oldin keladi." },
          },
          {
            wrong: "Can I have the account, please?", right: "Can I have the bill, please?",
            why: { en: "In a café the paper with the price is the bill. An account is in a bank.", ru: "Счёт в кафе — the bill. account — это банковский счёт (ложный друг переводчика).", uz: "Kafedagi hisob — the bill. account — bankdagi hisob raqami." },
          },
          {
            wrong: "With me, please. (= с собой)", right: "Take away, please.",
            why: { en: "Don't translate «с собой» word for word. Say take away.", ru: "Не переводите «с собой» дословно. Говорите take away.", uz: "“Olib ketaman” ni so‘zma-so‘z tarjima qilmang. take away deng." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e1", kind: "mc",
          instr: { en: "Choose the polite way to order.", ru: "Выберите вежливый вариант заказа.", uz: "Xushmuomala buyurtma variantini tanlang." },
          prompt: "You want a tea. What do you say to the waiter?",
          options: ["Give me a tea.", "Can I have a tea, please?", "I want tea."], answer: 1,
          wrong: {
            0: { en: "Give me… sounds rude.", ru: "Give me… звучит грубо.", uz: "Give me… qo‘pol eshitiladi." },
            2: { en: "I want… is too direct. Add please and use Can I have…?", ru: "I want… — слишком прямо. Лучше Can I have…, please?", uz: "I want… — juda to‘g‘ridan-to‘g‘ri. Can I have…, please? yaxshiroq." },
          },
          hint: { en: "A question + please.", ru: "Вопрос + please.", uz: "Savol + please." },
          why: { en: "Can I have a tea, please? is polite and natural.", ru: "Can I have a tea, please? — вежливо и естественно.", uz: "Can I have a tea, please? — xushmuomala va tabiiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e2", kind: "mc", instr: CHOOSE,
          prompt: "Waiter: Anything else? — You don't want more. You say:",
          options: ["No, that's all, thank you.", "Yes, I'm fine.", "It's forty thousand."], answer: 0,
          wrong: {
            1: { en: "Yes means you want more.", ru: "Yes означает, что вы хотите ещё.", uz: "Yes — yana xohlaysiz degani." },
            2: { en: "That is a price — the waiter says it, not you.", ru: "Это цена — её говорит официант.", uz: "Bu narx — uni ofitsiant aytadi." },
          },
          hint: { en: "You want nothing more.", ru: "Вам больше ничего не нужно.", uz: "Sizga boshqa hech narsa kerak emas." },
          why: { en: "Anything else? — No, that's all, thank you.", ru: "Anything else? — No, that's all, thank you. (Нет, это всё, спасибо.)", uz: "Anything else? — No, that's all, thank you. (Yo‘q, shu yetarli, rahmat.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e3", kind: "match",
          instr: { en: "Match the question with the answer.", ru: "Соедините вопрос с ответом.", uz: "Savolni javob bilan moslang." },
          pairs: [
            { en: "What would you like?", m: { en: "A green tea, please.", ru: "Зелёный чай, пожалуйста.", uz: "Ko‘k choy, iltimos." } },
            { en: "Eat in or take away?", m: { en: "Take away, please.", ru: "С собой, пожалуйста.", uz: "Olib ketaman, iltimos." } },
            { en: "How much is it?", m: { en: "It's 30,000 so‘m.", ru: "30 000 сумов.", uz: "30 000 so‘m." } },
            { en: "Can I pay by card?", m: { en: "Sorry, cash only.", ru: "Извините, только наличными.", uz: "Kechirasiz, faqat naqd pul." } },
          ],
          hint: { en: "Order → place → price → how to pay.", ru: "Заказ → где есть → цена → как платить.", uz: "Buyurtma → qayerda yeyish → narx → qanday to‘lash." },
          why: { en: "What would you like? → your order; Eat in or take away? → the place; How much is it? → the price; Can I pay by card? → cash or card.", ru: "What would you like? → заказ; Eat in or take away? → где есть; How much is it? → цена; Can I pay by card? → карта или наличные.", uz: "What would you like? → buyurtma; Eat in or take away? → joy; How much is it? → narx; Can I pay by card? → karta yoki naqd." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "I'd ___ a glass of orange juice, please.",
          answer: ["like"],
          tr: { ru: "Я бы хотел(а) стакан апельсинового сока, пожалуйста.", uz: "Bir stakan apelsin sharbati istardim, iltimos." },
          hint: { en: "I'd ___ = I would ___.", ru: "I'd ___ = I would ___.", uz: "I'd ___ = I would ___." },
          why: { en: "I'd like = I would like, the polite way to order.", ru: "I'd like = I would like — вежливый способ заказать.", uz: "I'd like = I would like — buyurtma berishning xushmuomala usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "We want to pay now. Can I have the ___, please?",
          answer: ["bill", "check"],
          tr: { ru: "Мы хотим заплатить. Можно счёт, пожалуйста?", uz: "Hozir to‘lamoqchimiz. Hisobni olib kelsangiz." },
          hint: { en: "The paper with the price.", ru: "Бумага с суммой.", uz: "Narx yozilgan qog‘oz." },
          why: { en: "the bill (British) / the check (American) = счёт / hisob.", ru: "the bill (брит.) / the check (амер.) = счёт.", uz: "the bill (Britaniya) / the check (Amerika) = hisob." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e6", kind: "fix", instr: FIX,
          sentence: "Can I has a cup of coffee, please?", at: 2, answer: ["have"],
          hint: { en: "After Can, use the base verb.", ru: "После Can — глагол в начальной форме.", uz: "Can dan keyin fe’lning asosiy shakli keladi." },
          why: { en: "Can I have…? — after can, no -s: have, not has.", ru: "Can I have…? — после can глагол без -s: have, а не has.", uz: "Can I have…? — can dan keyin fe’l -s siz: has emas, have." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e7", kind: "fix", instr: FIX,
          sentence: "Can I have the account, please?", at: 4, answer: ["bill", "check"],
          hint: { en: "счёт / hisob in a café is not account.", ru: "Счёт в кафе — это не account.", uz: "Kafedagi hisob — account emas." },
          why: { en: "In a café: Can I have the bill, please? account is for banks.", ru: "В кафе: Can I have the bill, please? account — это счёт в банке.", uz: "Kafeda: Can I have the bill, please? account — bankdagi hisob." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e8", kind: "order", instr: ORDER_Q,
          words: ["Can", "I", "pay", "by", "card?"], extra: ["with"],
          tr: { ru: "Можно оплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" },
          hint: { en: "pay + by + card. One word is extra.", ru: "pay + by + card. Одно слово лишнее.", uz: "pay + by + card. Bitta so‘z ortiqcha." },
          why: { en: "Can I pay by card? — we say by card, so “with” is extra.", ru: "Can I pay by card? — говорят by card, with лишнее.", uz: "Can I pay by card? — by card deyiladi, with ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "are", "these", "cakes?"],
          tr: { ru: "Сколько стоят эти пирожные?", uz: "Bu keklar qancha turadi?" },
          hint: { en: "How much + are + these + plural?", ru: "How much + are + these + мн. ч.?", uz: "How much + are + these + ko‘plik?" },
          why: { en: "How much are these cakes? — price question, plural → are.", ru: "How much are these cakes? — вопрос о цене, мн. ч. → are.", uz: "How much are these cakes? — narx savoli, ko‘plik → are." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e10", kind: "order", instr: ORDER,
          words: ["I'd", "like", "two", "glasses", "of", "water"], extra: ["give"],
          tr: { ru: "Я бы хотел(а) два стакана воды.", uz: "Ikki stakan suv istardim." },
          hint: { en: "I'd like + number + glasses of + drink. One word is extra.", ru: "I'd like + число + glasses of + напиток. Одно слово лишнее.", uz: "I'd like + son + glasses of + ichimlik. Bitta so‘z ortiqcha." },
          why: { en: "I'd like two glasses of water. — polite order; “give” is extra (Give me… sounds rude).", ru: "I'd like two glasses of water. — вежливый заказ; give лишнее (Give me… звучит грубо).", uz: "I'd like two glasses of water. — xushmuomala buyurtma; give ortiqcha (Give me… qo‘pol eshitiladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e11", kind: "multi",
          instr: { en: "Choose all the polite sentences for a café.", ru: "Выберите все вежливые фразы для кафе.", uz: "Kafe uchun barcha xushmuomala gaplarni tanlang." },
          prompt: "Which sentences are correct and polite?",
          options: ["Can I have a lemonade, please?", "Give me lemonade.", "I'd like a cheese sandwich, please.", "Could I see the menu, please?", "I like a coffee, please."],
          answer: [0, 2, 3],
          hint: { en: "Look for Can I have, I'd like, Could I + please.", ru: "Ищите Can I have, I'd like, Could I + please.", uz: "Can I have, I'd like, Could I + please ni qidiring." },
          why: { en: "Can I have…, I'd like… and Could I…? are polite. Give me… is rude, and I like… does not mean you are ordering.", ru: "Can I have…, I'd like… и Could I…? — вежливо. Give me… — грубо, а I like… не значит заказ.", uz: "Can I have…, I'd like… va Could I…? — xushmuomala. Give me… — qo‘pol, I like… esa buyurtma degani emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e12", kind: "listen", instr: LISTEN,
          say: "Hello! I'd like a cup of black tea and two pieces of apple cake, please.",
          prompt: "How many pieces of cake does he want?",
          options: ["One", "Two", "Three"], answer: 1,
          hint: { en: "Listen for the number before “pieces”.", ru: "Слушайте число перед pieces.", uz: "pieces dan oldingi songa quloq soling." },
          why: { en: "He orders two pieces of apple cake.", ru: "Он заказывает два куска яблочного пирога.", uz: "U ikki bo‘lak olmali pirog buyurtma qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e13", kind: "listen", instr: LISTEN,
          say: "That's twelve pounds fifty, please. You can pay by card or in cash.",
          prompt: "How much is it?",
          options: ["£2.50", "£12.50", "£20.50"], answer: 1,
          hint: { en: "twelve, not twenty.", ru: "twelve (12), а не twenty (20).", uz: "twelve (12), twenty (20) emas." },
          why: { en: "Twelve pounds fifty = £12.50.", ru: "Twelve pounds fifty = 12,50 фунтов.", uz: "Twelve pounds fifty = 12,50 funt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e14", kind: "listen", instr: LISTEN,
          say: "Is that to eat in or take away?",
          prompt: "You want to eat your food at home. What do you answer?",
          options: ["Take away, please.", "Eat in, please.", "Here you are."], answer: 0,
          wrong: {
            1: { en: "Eat in = you eat at the café.", ru: "Eat in — значит есть в кафе.", uz: "Eat in — kafeda yeyish degani." },
            2: { en: "Here you are is for giving something.", ru: "Here you are говорят, когда что-то дают.", uz: "Here you are biror narsa berganda aytiladi." },
          },
          hint: { en: "At home = you take the food with you.", ru: "Дома = вы берёте еду с собой.", uz: "Uyda = ovqatni olib ketasiz." },
          why: { en: "To eat at home you take the food away: Take away, please.", ru: "Чтобы поесть дома, берёте с собой: Take away, please.", uz: "Uyda yeyish uchun olib ketasiz: Take away, please." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e15", kind: "mc", instr: CHOOSE,
          prompt: "The waiter gives you your coffee and says: “___”",
          options: ["Here you are.", "Here are you.", "You are here."], answer: 0,
          wrong: {
            1: { en: "The word order is fixed: Here you are.", ru: "Порядок слов фиксированный: Here you are.", uz: "So‘z tartibi o‘zgarmas: Here you are." },
            2: { en: "You are here = you are in this place. That's not for giving.", ru: "You are here = вы здесь (о месте). Это не для того, чтобы что-то дать.", uz: "You are here = siz shu yerdasiz (joy haqida). Bu berish uchun emas." },
          },
          hint: { en: "A fixed phrase for giving.", ru: "Устойчивая фраза, когда что-то дают.", uz: "Biror narsa berganda aytiladigan turg‘un ibora." },
          why: { en: "Here you are. = Вот, пожалуйста / Mana, marhamat.", ru: "Here you are. = Вот, пожалуйста.", uz: "Here you are. = Mana, marhamat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-cafe-e16", kind: "dict", instr: DICT,
          say: "Can I have the bill, please?",
          answer: ["Can I have the bill, please?", "Can I have the bill please?"],
          hint: { en: "Six words. A polite question.", ru: "Шесть слов. Вежливый вопрос.", uz: "Olti so‘z. Xushmuomala savol." },
          why: { en: "Can I have the bill, please? — the bill = счёт / hisob.", ru: "Can I have the bill, please? — the bill = счёт.", uz: "Can I have the bill, please? — the bill = hisob." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are B, the customer. Play the waiter's line (A), then say B's line aloud. Next time, order your own favourite food and drink.",
          ru: "Вы — B, посетитель. Включите реплику официанта (A), затем скажите вслух реплику B. В следующий раз закажите свою любимую еду и напиток.",
          uz: "Siz — B, mijoz. Ofitsiantning gapini (A) ijro eting, so‘ng B ning gapini ovoz chiqarib ayting. Keyingi safar o‘zingizning sevimli taom va ichimligingizni buyurtma qiling.",
        },
        lines: [
          { who: "A", voice: "m", text: "Hello! What would you like?", tr: { ru: "Здравствуйте! Что будете заказывать?", uz: "Assalomu alaykum! Nima buyurtma qilasiz?" } },
          { who: "B", voice: "f", text: "Can I have a green tea, please?", tr: { ru: "Можно мне зелёный чай, пожалуйста?", uz: "Menga ko‘k choy bera olasizmi?" } },
          { who: "A", voice: "m", text: "Of course. Anything else?", tr: { ru: "Конечно. Что-нибудь ещё?", uz: "Albatta. Yana biror narsa?" } },
          { who: "B", voice: "f", text: "Yes, I'd like a cheese sandwich.", tr: { ru: "Да, я бы хотела сэндвич с сыром.", uz: "Ha, pishloqli sendvich istardim." } },
          { who: "A", voice: "m", text: "Eat in or take away?", tr: { ru: "Здесь или с собой?", uz: "Shu yerda yeysizmi yoki olib ketasizmi?" } },
          { who: "B", voice: "f", text: "Take away, please. How much is it?", tr: { ru: "С собой, пожалуйста. Сколько с меня?", uz: "Olib ketaman, iltimos. Qancha bo‘ladi?" } },
          { who: "A", voice: "m", text: "That's thirty thousand so‘m.", tr: { ru: "Тридцать тысяч сумов.", uz: "O‘ttiz ming so‘m." } },
          { who: "B", voice: "f", text: "Here you are. Thank you!", tr: { ru: "Вот, пожалуйста. Спасибо!", uz: "Mana, marhamat. Rahmat!" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a short café dialogue (6–8 lines) between you and a waiter. Order a drink and some food, answer Anything else? and Eat in or take away?, and ask the price.",
          ru: "Напишите короткий диалог (6–8 реплик) между вами и официантом. Закажите напиток и еду, ответьте на Anything else? и Eat in or take away? и спросите цену.",
          uz: "Siz va ofitsiant o‘rtasida qisqa kafe suhbatini (6–8 qator) yozing. Ichimlik va ovqat buyurtma qiling, Anything else? va Eat in or take away? savollariga javob bering, narxni so‘rang.",
        },
        tips: [
          { en: "Order with Can I have…, please? or I'd like…", ru: "Заказывайте с Can I have…, please? или I'd like…", uz: "Can I have…, please? yoki I'd like… bilan buyurtma bering." },
          { en: "Use a cup of / a piece of / a glass of.", ru: "Используйте a cup of / a piece of / a glass of.", uz: "a cup of / a piece of / a glass of dan foydalaning." },
          { en: "End with thank you.", ru: "Закончите словами thank you.", uz: "thank you bilan yakunlang." },
        ],
        model: "Waiter: Hello! What would you like? Me: Can I have a cup of black tea, please? Waiter: Anything else? Me: Yes, I'd like a piece of apple cake. Waiter: Eat in or take away? Me: Eat in, please. How much is it? Waiter: That's twenty-five thousand so‘m. Me: Here you are. Thank you!",
        modelTr: {
          ru: "Официант: Здравствуйте! Что будете заказывать? Я: Можно мне чашку чёрного чая, пожалуйста? Официант: Что-нибудь ещё? Я: Да, я бы хотел(а) кусок яблочного пирога. Официант: Здесь или с собой? Я: Здесь, пожалуйста. Сколько с меня? Официант: Двадцать пять тысяч сумов. Я: Вот, пожалуйста. Спасибо!",
          uz: "Ofitsiant: Assalomu alaykum! Nima buyurtma qilasiz? Men: Menga bir chashka qora choy bera olasizmi? Ofitsiant: Yana biror narsa? Men: Ha, bir bo‘lak olmali pirog istardim. Ofitsiant: Shu yerda yeysizmi yoki olib ketasizmi? Men: Shu yerda, iltimos. Qancha bo‘ladi? Ofitsiant: Yigirma besh ming so‘m. Men: Mana, marhamat. Rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-cafe-q1", kind: "mc", instr: CHOOSE,
        prompt: "You want a coffee. What do you say?",
        options: ["I like a coffee, please.", "I'd like a coffee, please.", "Give me a coffee."], answer: 1,
        wrong: {
          0: { en: "I like = you love coffee in general.", ru: "I like — вы любите кофе вообще.", uz: "I like — kofeni umuman yoqtirasiz degani." },
          2: { en: "Give me… sounds rude.", ru: "Give me… звучит грубо.", uz: "Give me… qo‘pol eshitiladi." },
        },
        hint: { en: "I would like = I'd like.", ru: "I would like = I'd like.", uz: "I would like = I'd like." },
        why: { en: "I'd like a coffee, please. is the polite way to order.", ru: "I'd like a coffee, please. — вежливый заказ.", uz: "I'd like a coffee, please. — xushmuomala buyurtma." },
      },
      {
        id: "a1-cafe-q2", kind: "fill",
        instr: { en: "Complete the waiter's question.", ru: "Дополните вопрос официанта.", uz: "Ofitsiantning savolini to‘ldiring." },
        prompt: "Eat in or take ___?",
        answer: ["away"],
        tr: { ru: "Здесь или с собой?", uz: "Shu yerda yeysizmi yoki olib ketasizmi?" },
        hint: { en: "с собой / olib ketish = take ___.", ru: "«С собой» = take ___.", uz: "“Olib ketish” = take ___." },
        why: { en: "Eat in or take away? — take away = с собой / olib ketish.", ru: "Eat in or take away? — take away = с собой.", uz: "Eat in or take away? — take away = olib ketish." },
      },
      {
        id: "a1-cafe-q3", kind: "mc",
        instr: { en: "How do you ask the price?", ru: "Как спросить цену?", uz: "Narxni qanday so‘raysiz?" },
        prompt: "Choose the correct question.",
        options: ["How much is it?", "How many is it?", "How much it costs?"], answer: 0,
        hint: { en: "How much + is + it?", ru: "How much + is + it?", uz: "How much + is + it?" },
        why: { en: "How much is it? — prices use How much, and is comes before it.", ru: "How much is it? — о цене спрашивают How much, а is стоит перед it.", uz: "How much is it? — narx How much bilan so‘raladi, is esa it dan oldin." },
      },
      {
        id: "a1-cafe-q4", kind: "order", instr: ORDER_Q,
        words: ["Can", "I", "have", "a", "glass", "of", "water?"],
        tr: { ru: "Можно мне стакан воды?", uz: "Menga bir stakan suv bera olasizmi?" },
        hint: { en: "Can I have + a glass of + drink?", ru: "Can I have + a glass of + напиток?", uz: "Can I have + a glass of + ichimlik?" },
        why: { en: "Can I have a glass of water? — the polite way to ask for a drink.", ru: "Can I have a glass of water? — вежливая просьба о напитке.", uz: "Can I have a glass of water? — ichimlikni xushmuomala so‘rash." },
      },
      {
        id: "a1-cafe-q5", kind: "listen", instr: LISTEN,
        say: "Here's your tea and your sandwich. Anything else?",
        prompt: "What does the waiter want to know?",
        options: ["if you want more", "the price", "your name"], answer: 0,
        hint: { en: "Anything else?", ru: "Anything else?", uz: "Anything else?" },
        why: { en: "Anything else? = Do you want more?", ru: "Anything else? = Хотите что-нибудь ещё?", uz: "Anything else? = Yana biror narsa xohlaysizmi?" },
      },
    ],
  },
];
