/* English Academy · unit a1-u2 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-have", level: "a1", unit: "a1-u2", title: "have got",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to say what you and other people have got, make negatives with haven't got and hasn't got, and ask Have you got…? with short answers.",
      ru: "Вы сможете рассказать, что есть у вас и у других людей, строить отрицания с haven't got и hasn't got, задавать вопросы Have you got…? и давать краткие ответы.",
      uz: "Siz o‘zingizda va boshqalarda nima borligini ayta olasiz, haven't got va hasn't got bilan inkor gap tuza olasiz, Have you got…? deb so‘rab, qisqa javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "I have got · she has got", ru: "I have got · she has got", uz: "I have got · she has got" },
        body: {
          en: "We use have got to talk about things we own, our family and our body: I have got a bike, she has got two sisters, he has got blue eyes. With I, you, we and they use have got; with he, she and it use has got. In speech we shorten it: I've got, she's got. The negative is haven't got / hasn't got. Important: the English sentence starts with the PERSON. Russian «У меня есть брат» and Uzbek «Mening akam bor» both become I have got a brother — there is no “at me” or “in me” in English.",
          ru: "have got используется, когда мы говорим о том, что у нас есть: вещи, родственники, внешность. I have got a bike — у меня есть велосипед, she has got two sisters — у неё две сестры, he has got blue eyes — у него голубые глаза. С I, you, we, they — have got; с he, she, it — has got. В речи сокращаем: I've got, she's got. Отрицание: haven't got / hasn't got. Главное: английское предложение начинается с ЧЕЛОВЕКА. «У меня есть брат» — это I have got a brother, а не «At me is a brother».",
          uz: "have got bizda nima borligini aytish uchun ishlatiladi: buyumlar, qarindoshlar, tashqi ko‘rinish. I have got a bike — mening velosipedim bor, she has got two sisters — uning ikkita singlisi bor, he has got blue eyes — uning ko‘zlari ko‘k. I, you, we, they bilan — have got; he, she, it bilan — has got. Og‘zaki nutqda qisqartiramiz: I've got, she's got. Inkor shakli: haven't got / hasn't got. Eng muhimi: inglizcha gap ODAM bilan boshlanadi. «Menda mashina bor» — I have got a car, «In me is a car» emas.",
        },
        rules: [
          { en: "+ I / you / we / they have got ('ve got) · he / she / it has got ('s got)", ru: "+ I / you / we / they have got ('ve got) · he / she / it has got ('s got)", uz: "+ I / you / we / they have got ('ve got) · he / she / it has got ('s got)" },
          { en: "− I haven't got a car. · She hasn't got a car. (not = haven't / hasn't)", ru: "− I haven't got a car. · She hasn't got a car. (not → haven't / hasn't)", uz: "− I haven't got a car. · She hasn't got a car. (not → haven't / hasn't)" },
          { en: "Start with the owner: I have got a brother. (NOT At me is a brother.)", ru: "«У меня есть…» = I have got… Начинаем с владельца, а не с «у меня».", uz: "«Menda … bor» = I have got… Gapni egasi bilan boshlang: I have got a brother." },
          { en: "Not for actions: I have breakfast at seven. (NOT I have got breakfast.)", ru: "Не для действий: I have breakfast at seven — я завтракаю в семь (НЕ I have got breakfast).", uz: "Harakatlar uchun emas: I have breakfast at seven — men yettida nonushta qilaman (I have got breakfast — XATO)." },
        ],
        pattern: "I / you / we / they + have got · he / she / it + has got · negative: haven't / hasn't got",
      },
      {
        t: "explain",
        head: { en: "Have you got…? — Yes, I have.", ru: "Have you got…? — Yes, I have.", uz: "Have you got…? — Yes, I have." },
        body: {
          en: "To make a question, put have or has before the subject and keep got after it: Have you got a pen? Has she got a car? Short answers use only have or has, without got: Yes, I have. / No, she hasn't. Americans (and many British people too) say I have a car and Do you have a car? — Yes, I do. Both styles are correct, but don't mix them: NOT Do you have got…? Be careful with 's: she's got = she has got, but she's tall = she is tall. If you see got, 's means has.",
          ru: "Чтобы задать вопрос, поставьте have или has перед подлежащим, а got оставьте после него: Have you got a pen? Has she got a car? В кратком ответе — только have или has, без got: Yes, I have. / No, she hasn't. Американцы (и многие британцы) говорят I have a car и Do you have a car? — Yes, I do. Оба варианта правильные, но не смешивайте их: НЕ Do you have got…? Осторожно с 's: she's got = she has got, но she's tall = she is tall. Если после 's стоит got, значит это has.",
          uz: "Savol tuzish uchun have yoki has ni egadan oldin qo‘ying, got esa egadan keyin qoladi: Have you got a pen? Has she got a car? Qisqa javobda faqat have yoki has bo‘ladi, got bo‘lmaydi: Yes, I have. / No, she hasn't. Amerikaliklar (va ko‘p britaniyaliklar ham) I have a car va Do you have a car? — Yes, I do deyishadi. Ikkala usul ham to‘g‘ri, lekin aralashtirmang: Do you have got…? — XATO. 's ga e’tibor bering: she's got = she has got, lekin she's tall = she is tall. 's dan keyin got kelsa, bu has.",
        },
        rules: [
          { en: "? Have + I / you / we / they + got…? · Has + he / she / it + got…?", ru: "? Have + I / you / we / they + got…? · Has + he / she / it + got…?", uz: "? Have + I / you / we / they + got…? · Has + he / she / it + got…?" },
          { en: "Short answers: Yes, I have. / No, I haven't. · Yes, he has. / No, he hasn't. (no got!)", ru: "Краткие ответы: Yes, I have. / No, I haven't. · Yes, he has. / No, he hasn't. (без got!)", uz: "Qisqa javoblar: Yes, I have. / No, I haven't. · Yes, he has. / No, he hasn't. (got siz!)" },
          { en: "American style: Do you have a car? — Yes, I do. · He doesn't have a car.", ru: "Американский вариант: Do you have a car? — Yes, I do. · He doesn't have a car.", uz: "Amerikacha usul: Do you have a car? — Yes, I do. · He doesn't have a car." },
          { en: "Don't mix: Do you have…? OR Have you got…? (NOT Do you have got…?)", ru: "Не смешивайте: Do you have…? ИЛИ Have you got…? (НЕ Do you have got…?)", uz: "Aralashtirmang: Do you have…? YOKI Have you got…? (Do you have got…? — XATO)" },
        ],
        pattern: "Have / Has + subject + got + …? → Yes, … have / has. · No, … haven't / hasn't.",
      },
      {
        t: "examples",
        items: [
          { en: "I've got two brothers and a sister.", tr: { ru: "У меня два брата и сестра.", uz: "Mening ikkita akam va bitta singlim bor." }, hl: "I've got" },
          { en: "My grandmother has got a big garden.", tr: { ru: "У моей бабушки большой сад.", uz: "Buvimning katta bog‘i bor." }, hl: "has got" },
          { en: "We haven't got a car.", tr: { ru: "У нас нет машины.", uz: "Bizning mashinamiz yo‘q." }, hl: "haven't got" },
          {
            en: "Aziz hasn't got a laptop, but he's got a phone.", tr: { ru: "У Азиза нет ноутбука, но есть телефон.", uz: "Azizning noutbuki yo‘q, lekin telefoni bor." }, hl: "hasn't got",
            note: { en: "he's got = he has got.", ru: "he's got = he has got.", uz: "he's got = he has got." },
          },
          { en: "Have you got a pet? — Yes, I have. A cat.", tr: { ru: "У тебя есть домашнее животное? — Да. Кошка.", uz: "Sening uy hayvoning bormi? — Ha, bor. Mushuk." }, hl: "Have you got" },
          {
            en: "Has your father got a beard? — No, he hasn't.", tr: { ru: "У твоего папы есть борода? — Нет.", uz: "Dadangning soqoli bormi? — Yo‘q." }, hl: "No, he hasn't",
            note: { en: "The short answer has no got.", ru: "В кратком ответе нет got.", uz: "Qisqa javobda got bo‘lmaydi." },
          },
          { en: "They've got a new flat in Tashkent.", tr: { ru: "У них новая квартира в Ташкенте.", uz: "Ularning Toshkentda yangi kvartirasi bor." }, hl: "They've got" },
          {
            en: "I've got a cold today.", tr: { ru: "Я сегодня простужен.", uz: "Bugun men shamollab qolganman." }, hl: "I've got a cold",
            note: { en: "We also use have got for illnesses: a cold, a headache.", ru: "have got используется и для болезней: a cold — простуда, a headache — головная боль.", uz: "have got kasalliklar uchun ham ishlatiladi: a cold — shamollash, a headache — bosh og‘rig‘i." },
          },
          { en: "Do you have a pen? — Yes, I do.", tr: { ru: "У тебя есть ручка? — Да.", uz: "Ruchkang bormi? — Ha, bor." }, hl: "Do you have" },
          { en: "Olga has got green eyes.", tr: { ru: "У Ольги зелёные глаза.", uz: "Olganing ko‘zlari yashil." }, hl: "has got" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "brother", ipa: "/ˈbrʌð.ə/", pos: "noun", def: { en: "a boy or man with the same parents as you", ru: "мальчик или мужчина с теми же родителями, что и у вас", uz: "siz bilan bir ota-onadan bo‘lgan o‘g‘il bola yoki erkak" }, tr: { ru: "брат", uz: "aka / uka" }, ex: "I've got one brother.", exTr: { ru: "У меня один брат.", uz: "Mening bitta akam bor." } },
          { w: "sister", ipa: "/ˈsɪs.tə/", pos: "noun", def: { en: "a girl or woman with the same parents as you", ru: "девочка или женщина с теми же родителями, что и у вас", uz: "siz bilan bir ota-onadan bo‘lgan qiz bola yoki ayol" }, tr: { ru: "сестра", uz: "opa / singil" }, ex: "Has your sister got a bike?", exTr: { ru: "У твоей сестры есть велосипед?", uz: "Singlingning velosipedi bormi?" } },
          { w: "pet", ipa: "/pet/", pos: "noun", def: { en: "an animal that lives with you at home", ru: "животное, которое живёт с вами дома", uz: "siz bilan uyda yashaydigan hayvon" }, tr: { ru: "домашнее животное", uz: "uy hayvoni" }, ex: "We haven't got a pet.", exTr: { ru: "У нас нет домашнего животного.", uz: "Bizning uy hayvonimiz yo‘q." } },
          { w: "bike", ipa: "/baɪk/", pos: "noun", def: { en: "a bicycle: you ride it with your legs", ru: "велосипед: на нём едут, крутя педали", uz: "velosiped: uni oyoq bilan haydaysiz" }, tr: { ru: "велосипед", uz: "velosiped" }, ex: "My brother has got a red bike.", exTr: { ru: "У моего брата красный велосипед.", uz: "Akamning qizil velosipedi bor." } },
          { w: "car", ipa: "/kɑː/", pos: "noun", def: { en: "a vehicle with four wheels for a few people", ru: "машина с четырьмя колёсами для нескольких человек", uz: "bir necha kishi uchun to‘rt g‘ildirakli transport" }, tr: { ru: "машина", uz: "mashina" }, ex: "Has your uncle got a car?", exTr: { ru: "У твоего дяди есть машина?", uz: "Amakingning mashinasi bormi?" } },
          { w: "flat", ipa: "/flæt/", pos: "noun", def: { en: "a home on one floor of a big building", ru: "жильё на одном этаже большого дома", uz: "katta binoning bir qavatidagi uy-joy" }, tr: { ru: "квартира", uz: "kvartira" }, ex: "They've got a small flat.", exTr: { ru: "У них маленькая квартира.", uz: "Ularning kichkina kvartirasi bor." } },
          { w: "garden", ipa: "/ˈɡɑː.dən/", pos: "noun", def: { en: "land next to a house with flowers or trees", ru: "земля у дома с цветами или деревьями", uz: "uy yonidagi gul yoki daraxtli yer" }, tr: { ru: "сад", uz: "bog‘" }, ex: "My grandparents have got a garden.", exTr: { ru: "У бабушки и дедушки есть сад.", uz: "Buvim va bobomning bog‘i bor." } },
          { w: "laptop", ipa: "/ˈlæp.tɒp/", pos: "noun", def: { en: "a small computer you can carry", ru: "небольшой компьютер, который можно носить с собой", uz: "o‘zingiz bilan olib yuradigan kichik kompyuter" }, tr: { ru: "ноутбук", uz: "noutbuk" }, ex: "I haven't got a laptop.", exTr: { ru: "У меня нет ноутбука.", uz: "Mening noutbukim yo‘q." } },
          { w: "cold", ipa: "/kəʊld/", pos: "noun", def: { en: "a small illness: your nose runs and you cough", ru: "лёгкая болезнь: насморк и кашель", uz: "yengil kasallik: burun oqadi, yo‘tal bo‘ladi" }, tr: { ru: "простуда", uz: "shamollash" }, ex: "She's got a cold.", exTr: { ru: "Она простужена.", uz: "U shamollagan." } },
          { w: "headache", ipa: "/ˈhed.eɪk/", pos: "noun", def: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" }, tr: { ru: "головная боль", uz: "bosh og‘rig‘i" }, ex: "I've got a headache.", exTr: { ru: "У меня болит голова.", uz: "Boshim og‘riyapti." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Have you got any brothers or sisters, Madina?", tr: { ru: "Мадина, у тебя есть братья или сёстры?", uz: "Madina, aka-uka yoki opa-singillaring bormi?" } },
          { who: "Madina", voice: "f", text: "Yes, I have. I've got an older brother and a little sister.", tr: { ru: "Да. У меня есть старший брат и младшая сестра.", uz: "Ha, bor. Mening akam va singlim bor." } },
          { who: "Tom", voice: "m", text: "Lucky you! I haven't got any brothers or sisters.", tr: { ru: "Повезло тебе! А у меня нет ни братьев, ни сестёр.", uz: "Omading bor ekan! Mening aka-ukam ham, opa-singlim ham yo‘q." } },
          { who: "Madina", voice: "f", text: "Have you got a pet?", tr: { ru: "А домашнее животное у тебя есть?", uz: "Uy hayvoning bormi?" } },
          { who: "Tom", voice: "m", text: "Yes, I've got a dog. His name is Max. Has your family got a pet?", tr: { ru: "Да, у меня собака. Его зовут Макс. А у вашей семьи есть животное?", uz: "Ha, itim bor. Uning ismi Maks. Oilangizda uy hayvoni bormi?" } },
          { who: "Madina", voice: "f", text: "No, we haven't. But my grandparents have got two cats in Samarkand.", tr: { ru: "Нет. Но у бабушки с дедушкой в Самарканде две кошки.", uz: "Yo‘q. Lekin Samarqanddagi buvim va bobomning ikkita mushugi bor." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "At me is a sister.", right: "I have got a sister.",
            why: { en: "This is a word-for-word copy of «у меня есть» / «menda bor». In English the owner is the subject: I have got…", ru: "Это дословный перевод «у меня есть». В английском владелец — подлежащее: I have got…", uz: "Bu «menda bor» ning so‘zma-so‘z tarjimasi. Inglizchada egasi gapning egasi bo‘ladi: I have got…" },
          },
          {
            wrong: "She have got a new phone.", right: "She has got a new phone.",
            why: { en: "With he, she and it use has got.", ru: "С he, she и it нужно has got.", uz: "he, she va it bilan has got ishlatiladi." },
          },
          {
            wrong: "I have got not a car.", right: "I haven't got a car.",
            why: { en: "not goes after have: haven't got / have not got.", ru: "not ставится после have: haven't got / have not got.", uz: "not have dan keyin keladi: haven't got / have not got." },
          },
          {
            wrong: "Do you have got a pen?", right: "Have you got a pen? / Do you have a pen?",
            why: { en: "Choose one style. With got, have goes first; with do, there is no got.", ru: "Выберите один вариант. С got вопрос начинается с have; с do слово got не нужно.", uz: "Bitta usulni tanlang. got bilan savol have dan boshlanadi; do bilan got kerak emas." },
          },
          {
            wrong: "Have you got a cat? — Yes, I have got.", right: "Yes, I have.",
            why: { en: "Short answers stop after have / has. No got.", ru: "Краткий ответ заканчивается на have / has. Без got.", uz: "Qisqa javob have / has bilan tugaydi. got kerak emas." },
          },
          {
            wrong: "I have got breakfast at seven.", right: "I have breakfast at seven.",
            why: { en: "have got is only for things you own (and family, illnesses). For actions like eating, use have without got.", ru: "have got — только для того, что у вас есть (вещи, семья, болезни). Для действий (есть, пить) — have без got.", uz: "have got faqat sizda bor narsalar uchun (buyum, oila, kasallik). Harakatlar uchun (ovqatlanish) got siz have ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-have-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ a new phone.",
          options: ["have got", "has got", "is got"], answer: 1,
          wrong: {
            0: { en: "have got is for I, you, we and they.", ru: "have got — для I, you, we и they.", uz: "have got — I, you, we va they uchun." },
            2: { en: "We don't use is with got here.", ru: "is с got здесь не используется.", uz: "Bu yerda got bilan is ishlatilmaydi." },
          },
          hint: { en: "she → has", ru: "she → has", uz: "she → has" },
          why: { en: "With she the form is has got: She has got a new phone.", ru: "С she используется has got: She has got a new phone.", uz: "she bilan has got ishlatiladi: She has got a new phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e2", kind: "fill",
          instr: { en: "Write have got or has got.", ru: "Впишите have got или has got.", uz: "have got yoki has got ni yozing." },
          prompt: "My parents ___ a big house in Bukhara.",
          answer: ["have got"],
          tr: { ru: "У моих родителей большой дом в Бухаре.", uz: "Ota-onamning Buxoroda katta uyi bor." },
          hint: { en: "My parents = they.", ru: "My parents = they.", uz: "My parents = they." },
          why: { en: "My parents is plural (they), so: have got.", ru: "My parents — множественное число (they), поэтому have got.", uz: "My parents — ko‘plik (they), shuning uchun have got." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e3", kind: "fill",
          instr: { en: "Write the negative: haven't got or hasn't got.", ru: "Впишите отрицание: haven't got или hasn't got.", uz: "Inkor shaklini yozing: haven't got yoki hasn't got." },
          prompt: "Tom ___ a car. He goes to work by bus.",
          answer: ["hasn't got", "has not got", "doesn't have", "does not have"],
          tr: { ru: "У Тома нет машины. Он ездит на работу на автобусе.", uz: "Tomning mashinasi yo‘q. U ishga avtobusda boradi." },
          hint: { en: "Tom = he.", ru: "Tom = he.", uz: "Tom = he." },
          why: { en: "Tom is he, so the negative is hasn't got (has not got).", ru: "Tom — это he, поэтому отрицание hasn't got (has not got).", uz: "Tom — bu he, shuning uchun inkor shakli hasn't got (has not got)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e4", kind: "match",
          instr: { en: "Match each question with its short answer.", ru: "Соедините вопрос с кратким ответом.", uz: "Har bir savolni qisqa javobi bilan moslang." },
          pairs: [
            { en: "Have you got a pen?", m: { en: "Yes, I have.", ru: "Yes, I have.", uz: "Yes, I have." } },
            { en: "Has Tom got a cat?", m: { en: "No, he hasn't.", ru: "No, he hasn't.", uz: "No, he hasn't." } },
            { en: "Have your friends got bikes?", m: { en: "Yes, they have.", ru: "Yes, they have.", uz: "Yes, they have." } },
            { en: "Has Madina got a sister?", m: { en: "Yes, she has.", ru: "Yes, she has.", uz: "Yes, she has." } },
          ],
          hint: { en: "The person in the answer is the same as in the question.", ru: "Лицо в ответе то же, что в вопросе.", uz: "Javobdagi shaxs savoldagi bilan bir xil." },
          why: { en: "you → I have · Tom → he hasn't · your friends → they have · Madina → she has.", ru: "you → I have · Tom → he hasn't · your friends → they have · Madina → she has.", uz: "you → I have · Tom → he hasn't · your friends → they have · Madina → she has." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e5", kind: "mc", instr: CHOOSE,
          prompt: "Has your sister got a bike? — Yes, ___.",
          options: ["she has", "she has got", "she is"], answer: 0,
          wrong: {
            1: { en: "Short answers don't have got.", ru: "В кратком ответе нет got.", uz: "Qisqa javobda got bo‘lmaydi." },
            2: { en: "The question uses has, so the answer uses has.", ru: "В вопросе has — значит, и в ответе has.", uz: "Savolda has bor — javobda ham has." },
          },
          hint: { en: "Repeat has, and stop.", ru: "Повторите has — и всё.", uz: "has ni takrorlang — bo‘ldi." },
          why: { en: "Short answer: Yes, she has. We don't add got.", ru: "Краткий ответ: Yes, she has. got не добавляем.", uz: "Qisqa javob: Yes, she has. got qo‘shilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e6", kind: "order", instr: ORDER,
          words: ["My", "grandparents", "have", "got", "a", "big", "garden"], extra: ["has"],
          tr: { ru: "У моих бабушки и дедушки большой сад.", uz: "Buvim va bobomning katta bog‘i bor." },
          hint: { en: "grandparents = they. One word is extra.", ru: "grandparents = they. Одно слово лишнее.", uz: "grandparents = they. Bitta so‘z ortiqcha." },
          why: { en: "My grandparents have got a big garden. has is extra — grandparents is plural.", ru: "My grandparents have got a big garden. has лишнее — grandparents во множественном числе.", uz: "My grandparents have got a big garden. has ortiqcha — grandparents ko‘plikda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e7", kind: "fix", instr: FIX,
          sentence: "He have got two sisters.", at: 1, answer: ["has"],
          hint: { en: "he → ?", ru: "he → ?", uz: "he → ?" },
          why: { en: "With he we use has: He has got two sisters.", ru: "С he используется has: He has got two sisters.", uz: "he bilan has ishlatiladi: He has got two sisters." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e8", kind: "mc",
          instr: { en: "Choose the correct English sentence.", ru: "Выберите правильное английское предложение.", uz: "To‘g‘ri inglizcha gapni tanlang." },
          prompt: "У меня есть сестра. / Mening singlim bor.",
          options: ["At me is a sister.", "I have got a sister.", "Me has got a sister.", "I am have a sister."], answer: 1,
          wrong: {
            0: { en: "This copies the Russian word order. English starts with I.", ru: "Это копия русского порядка слов. По-английски начинаем с I.", uz: "Bu ruscha so‘z tartibining nusxasi. Inglizchada gap I bilan boshlanadi." },
            2: { en: "The subject form is I, and with I we use have.", ru: "Подлежащее — I, а с I используется have.", uz: "Ega — I, I bilan esa have ishlatiladi." },
            3: { en: "Don't put am before have.", ru: "Не ставьте am перед have.", uz: "have dan oldin am qo‘yilmaydi." },
          },
          hint: { en: "Owner + have got + thing.", ru: "Владелец + have got + предмет.", uz: "Egasi + have got + narsa." },
          why: { en: "In English the owner is the subject: I have got a sister.", ru: "В английском владелец — подлежащее: I have got a sister.", uz: "Inglizchada egasi gapning egasi bo‘ladi: I have got a sister." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e9", kind: "fill",
          instr: { en: "Write one word to start the question.", ru: "Впишите одно слово в начало вопроса.", uz: "Savol boshiga bitta so‘z yozing." },
          prompt: "___ your parents got a garden?",
          answer: ["Have"],
          tr: { ru: "У твоих родителей есть сад?", uz: "Ota-onangning bog‘i bormi?" },
          hint: { en: "your parents = they.", ru: "your parents = they.", uz: "your parents = they." },
          why: { en: "Questions start with have or has. parents = they → Have your parents got a garden?", ru: "Вопрос начинается с have или has. parents = they → Have your parents got a garden?", uz: "Savol have yoki has bilan boshlanadi. parents = they → Have your parents got a garden?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e10", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "brothers", "has", "Aziz", "got"],
          tr: { ru: "Сколько братьев у Азиза?", uz: "Azizning nechta akasi bor?" },
          hint: { en: "How many + noun + has + person + got?", ru: "How many + существительное + has + кто + got?", uz: "How many + ot + has + kim + got?" },
          why: { en: "How many brothers has Aziz got? — has comes before the person, got comes after.", ru: "How many brothers has Aziz got? — has стоит перед подлежащим, got — после.", uz: "How many brothers has Aziz got? — has egadan oldin, got esa keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e11", kind: "fix", instr: FIX,
          sentence: "Has they got a big flat?", at: 0, answer: ["Have"],
          hint: { en: "they → have or has?", ru: "they → have или has?", uz: "they → have yoki has?" },
          why: { en: "With they the question starts with Have: Have they got a big flat?", ru: "С they вопрос начинается с Have: Have they got a big flat?", uz: "they bilan savol Have dan boshlanadi: Have they got a big flat?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e12", kind: "mc", instr: CHOOSE,
          prompt: "Do you have a car? — Yes, I ___.",
          options: ["have", "do", "have got"], answer: 1,
          wrong: {
            0: { en: "The question starts with Do, so the answer uses do.", ru: "Вопрос начинается с Do — значит, ответ с do.", uz: "Savol Do bilan boshlangan — javobda ham do." },
            2: { en: "No got in short answers — and this question has no got.", ru: "В кратком ответе нет got — и в этом вопросе его тоже нет.", uz: "Qisqa javobda got yo‘q — bu savolda ham got yo‘q." },
          },
          hint: { en: "Answer with the same helping word as the question.", ru: "Ответьте тем же вспомогательным глаголом, что в вопросе.", uz: "Savoldagi yordamchi fe’l bilan javob bering." },
          why: { en: "American style: Do you have…? — Yes, I do. / No, I don't.", ru: "Американский вариант: Do you have…? — Yes, I do. / No, I don't.", uz: "Amerikacha usul: Do you have…? — Yes, I do. / No, I don't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["We've got a new teacher.", "She's got long hair.", "He haven't got a bike.", "Do you have a pen?", "Do you have got a pen?"], answer: [0, 1, 3],
          hint: { en: "Check he/she → has, and don't mix do with got.", ru: "Проверьте: he/she → has, и не смешивайте do с got.", uz: "Tekshiring: he/she → has, do va got aralashmasin." },
          why: {
            en: "We've got and She's got are correct; Do you have…? is correct American style. He haven't got → hasn't got. Do you have got…? mixes two styles.",
            ru: "We've got и She's got — верно; Do you have…? — правильный американский вариант. He haven't got → нужно hasn't got. Do you have got…? смешивает два варианта.",
            uz: "We've got va She's got — to‘g‘ri; Do you have…? — to‘g‘ri amerikacha usul. He haven't got → hasn't got bo‘lishi kerak. Do you have got…? ikki usulni aralashtirgan.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e14", kind: "listen", instr: LISTEN,
          say: "Hi, I'm Timur. I've got two brothers, but I haven't got a sister. We've got a dog called Rex.",
          prompt: "What has Timur got?",
          options: ["Two sisters and a dog", "Two brothers and a dog", "Two brothers and a cat"], answer: 1,
          wrong: {
            0: { en: "He says: I haven't got a sister.", ru: "Он говорит: I haven't got a sister — сестры у него нет.", uz: "U: I haven't got a sister deydi — singlisi yo‘q." },
            2: { en: "Listen again: a dog called Rex.", ru: "Послушайте ещё раз: a dog called Rex — собака.", uz: "Yana tinglang: a dog called Rex — it." },
          },
          hint: { en: "Listen for I've got and haven't got.", ru: "Слушайте I've got и haven't got.", uz: "I've got va haven't got ga quloq soling." },
          why: { en: "Timur has got two brothers and a dog, Rex. He hasn't got a sister.", ru: "У Тимура два брата и собака Рекс. Сестры у него нет.", uz: "Temurning ikkita akasi va Reks degan iti bor. Singlisi yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e15", kind: "listen", instr: LISTEN,
          say: "Has your grandfather got a car? — No, he hasn't. But he's got a bike, and he rides it every day.",
          prompt: "What has the grandfather got?",
          options: ["A car", "A bike", "A car and a bike"], answer: 1,
          wrong: {
            0: { en: "The answer to the car question is No, he hasn't.", ru: "На вопрос о машине ответ — No, he hasn't.", uz: "Mashina haqidagi savolga javob — No, he hasn't." },
            2: { en: "He hasn't got a car.", ru: "Машины у него нет.", uz: "Uning mashinasi yo‘q." },
          },
          hint: { en: "he's got = he has got.", ru: "he's got = he has got.", uz: "he's got = he has got." },
          why: { en: "No car (No, he hasn't), but he's got a bike.", ru: "Машины нет (No, he hasn't), но есть велосипед (he's got a bike).", uz: "Mashinasi yo‘q (No, he hasn't), lekin velosipedi bor (he's got a bike)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-have-e16", kind: "dict", instr: DICT,
          say: "She's got a little brother.",
          answer: ["She's got a little brother.", "She has got a little brother."],
          hint: { en: "Five words. 's = has.", ru: "Пять слов. 's = has.", uz: "Besh so‘z. 's = has." },
          why: { en: "She's got = She has got: She's got a little brother.", ru: "She's got = She has got: She's got a little brother — у неё есть младший брат.", uz: "She's got = She has got: She's got a little brother — uning ukasi bor." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say it again so it is true about you and your family.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите его так, чтобы это была правда о вас и вашей семье.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin uni o‘zingiz va oilangiz haqida to‘g‘ri bo‘ladigan qilib qayta ayting.",
        },
        lines: [
          { voice: "f", text: "I've got one brother and two sisters.", tr: { ru: "У меня один брат и две сестры.", uz: "Mening bitta akam va ikkita singlim bor." } },
          { voice: "m", text: "My father has got a white car.", tr: { ru: "У моего папы белая машина.", uz: "Dadamning oq mashinasi bor." } },
          { voice: "f2", text: "We haven't got a pet.", tr: { ru: "У нас нет домашнего животного.", uz: "Bizning uy hayvonimiz yo‘q." } },
          { voice: "m2", text: "Have you got a laptop? — Yes, I have.", tr: { ru: "У тебя есть ноутбук? — Да.", uz: "Noutbuking bormi? — Ha, bor." } },
          { voice: "f", text: "Has your friend got a bike? — No, she hasn't.", tr: { ru: "У твоей подруги есть велосипед? — Нет.", uz: "Dugonangning velosipedi bormi? — Yo‘q." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your family and the things you have got. Use have got, has got and haven't got / hasn't got at least once each.",
          ru: "Напишите о своей семье и о том, что у вас есть. Используйте have got, has got и haven't got / hasn't got хотя бы по одному разу.",
          uz: "Oilangiz va sizda bor narsalar haqida yozing. have got, has got va haven't got / hasn't got ni kamida bir martadan ishlating.",
        },
        tips: [
          { en: "he / she → has got; I / we / they → have got.", ru: "he / she → has got; I / we / they → have got.", uz: "he / she → has got; I / we / they → have got." },
          { en: "Start with the person: My sister has got…", ru: "Начинайте с человека: My sister has got…", uz: "Gapni odam bilan boshlang: My sister has got…" },
          { en: "Use but to join: I've got a brother, but I haven't got a sister.", ru: "Соединяйте с помощью but: I've got a brother, but I haven't got a sister.", uz: "but bilan bog‘lang: I've got a brother, but I haven't got a sister." },
        ],
        model: "I've got a big family. I've got two brothers, but I haven't got a sister. My father has got a car, and my mother has got a small garden. We haven't got a dog, but we've got a cat. My grandparents have got a house in Bukhara.",
        modelTr: {
          ru: "У меня большая семья. У меня два брата, но нет сестры. У папы есть машина, а у мамы — небольшой сад. Собаки у нас нет, но есть кошка. У бабушки и дедушки есть дом в Бухаре.",
          uz: "Mening oilam katta. Ikkita akam bor, lekin opam yo‘q. Dadamning mashinasi, oyimning esa kichkina bog‘i bor. Bizning itimiz yo‘q, lekin mushugimiz bor. Buvim va bobomning Buxoroda uyi bor.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-have-q1", kind: "mc", instr: CHOOSE,
        prompt: "My brother ___ a new bike.",
        options: ["have got", "has got", "haves got"], answer: 1,
        hint: { en: "My brother = he.", ru: "My brother = he.", uz: "My brother = he." },
        why: { en: "he → has got: My brother has got a new bike.", ru: "he → has got: My brother has got a new bike.", uz: "he → has got: My brother has got a new bike." },
      },
      {
        id: "a1-have-q2", kind: "fill",
        instr: { en: "Write the negative of have got.", ru: "Впишите отрицательную форму have got.", uz: "have got ning inkor shaklini yozing." },
        prompt: "We ___ a car, so we take the bus.",
        answer: ["haven't got", "have not got", "don't have", "do not have"],
        tr: { ru: "У нас нет машины, поэтому мы ездим на автобусе.", uz: "Bizning mashinamiz yo‘q, shuning uchun avtobusda yuramiz." },
        hint: { en: "we → have → ?", ru: "we → have → ?", uz: "we → have → ?" },
        why: { en: "we + not: We haven't got a car.", ru: "we + not: We haven't got a car.", uz: "we + not: We haven't got a car." },
      },
      {
        id: "a1-have-q3", kind: "mc", instr: CHOOSE,
        prompt: "Have your parents got a garden? — Yes, ___.",
        options: ["they have", "they have got", "they has"], answer: 0,
        hint: { en: "Short answer, no got.", ru: "Краткий ответ, без got.", uz: "Qisqa javob, got siz." },
        why: { en: "Yes, they have. Short answers don't repeat got.", ru: "Yes, they have. В кратком ответе got не повторяется.", uz: "Yes, they have. Qisqa javobda got takrorlanmaydi." },
      },
      {
        id: "a1-have-q4", kind: "order", instr: ORDER_Q,
        words: ["How", "many", "cousins", "have", "you", "got"],
        tr: { ru: "Сколько у тебя двоюродных братьев и сестёр?", uz: "Nechta amakivachcha-xolavachchang bor?" },
        hint: { en: "How many + noun + have + you + got?", ru: "How many + существительное + have + you + got?", uz: "How many + ot + have + you + got?" },
        why: { en: "How many cousins have you got? — have before you, got after it.", ru: "How many cousins have you got? — have перед you, got после.", uz: "How many cousins have you got? — have you dan oldin, got keyin." },
      },
      {
        id: "a1-have-q5", kind: "fix", instr: FIX,
        sentence: "My uncle haven't got children.", at: 2, answer: ["hasn't"],
        hint: { en: "My uncle = he.", ru: "My uncle = he.", uz: "My uncle = he." },
        why: { en: "he → hasn't got: My uncle hasn't got children.", ru: "he → hasn't got: My uncle hasn't got children.", uz: "he → hasn't got: My uncle hasn't got children." },
      },
    ],
  },
  {
    id: "a1-poss", level: "a1", unit: "a1-u2", title: "Possessive 's and my, your, our",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say who things belong to with 's and s' (Anna's bag, my parents' house), use my, your, his, her, its, our, their, and ask Whose…?",
      ru: "Вы сможете говорить, кому что принадлежит, с помощью 's и s' (Anna's bag, my parents' house), использовать my, your, his, her, its, our, their и спрашивать Whose…?",
      uz: "Siz 's va s' yordamida narsa kimga tegishli ekanini ayta olasiz (Anna's bag, my parents' house), my, your, his, her, its, our, their ni ishlata olasiz va Whose…? deb so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Anna's bag · my parents' house", ru: "Anna's bag · my parents' house", uz: "Anna's bag · my parents' house" },
        body: {
          en: "To say who owns something, add 's to the owner: Anna's bag, my brother's room. If a plural noun already ends in -s, add only the apostrophe: my parents' house (two parents), the girls' room. Plurals without -s take 's: the children's toys, men's shoes. To ask about the owner, use Whose…?: Whose bag is this? — It's Anna's. Good news for Uzbek speakers: the order is the same as in Annaning sumkasi — owner first, thing second. Russian puts the owner second (сумка Анны), so don't say “the bag of Anna”.",
          ru: "Чтобы сказать, кому что принадлежит, добавьте 's к владельцу: Anna's bag — сумка Анны, my brother's room — комната моего брата. Если существительное во множественном числе уже оканчивается на -s, добавляем только апостроф: my parents' house — дом моих родителей (двух!), the girls' room — комната девочек. Множественное число без -s получает 's: the children's toys — игрушки детей. Чтобы спросить о владельце, используйте Whose…?: Whose bag is this? — It's Anna's. Внимание: в английском владелец стоит ПЕРВЫМ, а в русском — вторым (сумка Анны). Не говорите «the bag of Anna».",
          uz: "Narsa kimga tegishli ekanini aytish uchun egasiga 's qo‘shing: Anna's bag — Annaning sumkasi, my brother's room — akamning xonasi. Agar ko‘plikdagi ot allaqachon -s bilan tugasa, faqat apostrof qo‘shiladi: my parents' house — ota-onamning uyi, the girls' room — qizlarning xonasi. -s siz ko‘plik shakllari 's oladi: the children's toys — bolalarning o‘yinchoqlari. Egasini so‘rash uchun Whose…? ishlatiladi: Whose bag is this? — It's Anna's. Yaxshi xabar: tartib o‘zbek tilidagidek — Annaning sumkasi = Anna's bag, avval egasi, keyin narsa.",
        },
        rules: [
          { en: "one owner: Anna → Anna's bag · my brother → my brother's room", ru: "один владелец: Anna → Anna's bag · my brother → my brother's room", uz: "bitta egasi: Anna → Anna's bag · my brother → my brother's room" },
          { en: "plural with -s: my parents → my parents' house · the girls → the girls' room", ru: "множественное с -s: my parents → my parents' house · the girls → the girls' room", uz: "-s li ko‘plik: my parents → my parents' house · the girls → the girls' room" },
          { en: "plural without -s: children → the children's toys · men → men's shoes", ru: "множественное без -s: children → the children's toys · men → men's shoes", uz: "-s siz ko‘plik: children → the children's toys · men → men's shoes" },
          { en: "Whose + noun + is this? — It's Timur's.", ru: "Whose (чей) + существительное + is this? — It's Timur's.", uz: "Whose (kimning) + ot + is this? — It's Timur's." },
        ],
        pattern: "owner + 's + thing (Anna's bag) · owners ending in -s + ' + thing (my parents' house)",
      },
      {
        t: "explain",
        head: { en: "my, your, his, her, its, our, their", ru: "my, your, his, her, its, our, their", uz: "my, your, his, her, its, our, their" },
        body: {
          en: "Possessive adjectives come before a noun and never change: my brother, my sisters, my house. Choose them by the OWNER, not by the thing: Aziz and his sister, Madina and her brother. Uzbek uning doesn't show if the owner is a man or a woman, so always think: his (man, boy) or her (woman, girl)? Russian свой has no English word: use my, your, his, her, our or their to match the subject — She loves her mother. We visit our grandmother.",
          ru: "Притяжательные местоимения стоят перед существительным и никогда не меняются: my brother, my sisters, my house — не важно, мужской род, женский или множественное число. Выбирайте их по ВЛАДЕЛЬЦУ, а не по предмету: Aziz and his sister (его сестра), Madina and her brother (её брат). Русского «свой» в английском нет: используйте my, your, his, her, our, their по подлежащему — She loves her mother (она любит свою маму), We visit our grandmother (мы навещаем свою бабушку).",
          uz: "Egalik olmoshlari otdan oldin keladi va hech qachon o‘zgarmaydi: my brother, my sisters, my house. Ularni narsaga qarab emas, EGASIGA qarab tanlang: Aziz and his sister, Madina and her brother. O‘zbekcha «uning» egasi erkakmi yoki ayolmi ekanini ko‘rsatmaydi, shuning uchun doim o‘ylang: his (erkak, o‘g‘il bola) yoki her (ayol, qiz bola)? «O‘z» so‘zi uchun alohida inglizcha so‘z yo‘q: egaga qarab my, your, his, her, our yoki their ishlatiladi — She loves her mother (u o‘z onasini yaxshi ko‘radi).",
        },
        rules: [
          { en: "I → my · you → your · he → his · she → her · it → its · we → our · they → their", ru: "I → my · you → your · he → his · she → her · it → its · we → our · they → their", uz: "I → my · you → your · he → his · she → her · it → its · we → our · they → their" },
          { en: "his = the owner is a man or boy · her = the owner is a woman or girl", ru: "his — владелец мужчина или мальчик (его) · her — владелец женщина или девочка (её)", uz: "his — egasi erkak yoki o‘g‘il bola · her — egasi ayol yoki qiz bola" },
          { en: "One form for one and many: my friend, my friends (NOT mys friends).", ru: "Одна форма для единственного и множественного числа: my friend, my friends.", uz: "Birlik va ko‘plik uchun bitta shakl: my friend, my friends." },
          { en: "свой / o‘z → match the subject: Aziz takes his bag. We love our city.", ru: "«свой» → по подлежащему: Aziz takes his bag. We love our city.", uz: "«o‘z» → egaga qarab: Aziz takes his bag. We love our city." },
        ],
        pattern: "my · your · his · her · its · our · their + noun",
      },
      {
        t: "explain",
        head: { en: "'s = is or possessive? its or it's?", ru: "'s — это is или принадлежность? its или it's?", uz: "'s — is mi yoki egalik? its mi yoki it's?" },
        body: {
          en: "'s can mean two different things. Anna's here = Anna is here. Anna's bag = the bag that belongs to Anna. If a noun comes right after 's, it is usually possessive. Some short words look the same but are different: its (no apostrophe) is possessive — The dog wants its dinner; it's = it is — It's cold. In the same way whose is possessive and who's = who is; their is possessive and they're = they are.",
          ru: "'s может означать две разные вещи. Anna's here = Anna is here (Анна здесь). Anna's bag — сумка Анны (принадлежность). Если сразу после 's стоит существительное, обычно это принадлежность. Есть похожие слова, которые легко перепутать: its (без апострофа) — притяжательное «его/её» для животных и предметов: The dog wants its dinner; it's = it is: It's cold. Так же whose — «чей», а who's = who is; their — «их», а they're = they are.",
          uz: "'s ikki xil ma’noni bildirishi mumkin. Anna's here = Anna is here (Anna shu yerda). Anna's bag — Annaning sumkasi (egalik). Agar 's dan keyin darhol ot kelsa, odatda bu egalik. Ba’zi qisqa so‘zlar o‘xshash, lekin har xil: its (apostrofsiz) — hayvon yoki narsa uchun egalik: The dog wants its dinner; it's = it is: It's cold. Xuddi shunday whose — «kimning», who's = who is; their — «ularning», they're = they are.",
        },
        rules: [
          { en: "its = possessive (its tail) · it's = it is (it's late)", ru: "its — притяжательное (its tail — его хвост) · it's = it is (it's late)", uz: "its — egalik (its tail — uning dumi) · it's = it is (it's late)" },
          { en: "whose = possessive (Whose pen?) · who's = who is (Who's that?)", ru: "whose — «чей» (Whose pen?) · who's = who is (Who's that?)", uz: "whose — «kimning» (Whose pen?) · who's = who is (Who's that?)" },
          { en: "their = possessive (their car) · they're = they are (they're here)", ru: "their — «их» (their car) · they're = they are (they're here)", uz: "their — «ularning» (their car) · they're = they are (they're here)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "This is Anna's bag.", tr: { ru: "Это сумка Анны.", uz: "Bu Annaning sumkasi." }, hl: "Anna's" },
          { en: "My brother's name is Jasur.", tr: { ru: "Моего брата зовут Жасур.", uz: "Akamning ismi Jasur." }, hl: "brother's" },
          {
            en: "We live in my parents' house.", tr: { ru: "Мы живём в доме моих родителей.", uz: "Biz ota-onamning uyida yashaymiz." }, hl: "parents'",
            note: { en: "Two parents → the apostrophe goes after the s.", ru: "Двое родителей → апостроф ставится после s.", uz: "Ikki kishi (ota-ona) → apostrof s dan keyin qo‘yiladi." },
          },
          { en: "The children's room is very small.", tr: { ru: "Детская комната очень маленькая.", uz: "Bolalarning xonasi juda kichkina." }, hl: "children's" },
          { en: "Whose phone is this? — It's Timur's.", tr: { ru: "Чей это телефон? — Тимура.", uz: "Bu kimning telefoni? — Temurniki." }, hl: "Whose" },
          { en: "Aziz loves his little sister.", tr: { ru: "Азиз любит свою младшую сестру.", uz: "Aziz singlisini yaxshi ko‘radi." }, hl: "his" },
          { en: "Madina is at home with her grandmother.", tr: { ru: "Мадина дома со своей бабушкой.", uz: "Madina buvisi bilan uyda." }, hl: "her" },
          { en: "Our teacher is from London.", tr: { ru: "Наш учитель из Лондона.", uz: "Bizning o‘qituvchimiz Londondan." }, hl: "Our" },
          {
            en: "The cat is in its basket.", tr: { ru: "Кошка в своей корзинке.", uz: "Mushuk o‘z savatida." }, hl: "its",
            note: { en: "its = possessive, no apostrophe.", ru: "its — притяжательное, без апострофа.", uz: "its — egalik, apostrofsiz." },
          },
          {
            en: "Anna's at school today.", tr: { ru: "Анна сегодня в школе.", uz: "Anna bugun maktabda." }, hl: "Anna's",
            note: { en: "Here 's = is: Anna is at school.", ru: "Здесь 's = is: Anna is at school.", uz: "Bu yerda 's = is: Anna is at school." },
          },
          { en: "Their flat is in Samarkand.", tr: { ru: "Их квартира в Самарканде.", uz: "Ularning kvartirasi Samarqandda." }, hl: "Their" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "whose", ipa: "/huːz/", pos: "question word", def: { en: "used to ask who owns something", ru: "используется, чтобы спросить, кому что принадлежит", uz: "narsa kimga tegishli ekanini so‘rash uchun ishlatiladi" }, tr: { ru: "чей", uz: "kimning" }, ex: "Whose keys are these?", exTr: { ru: "Чьи это ключи?", uz: "Bu kimning kalitlari?" } },
          { w: "key", ipa: "/kiː/", pos: "noun", def: { en: "a small metal thing that opens a door", ru: "маленький металлический предмет, которым открывают дверь", uz: "eshikni ochadigan kichik temir buyum" }, tr: { ru: "ключ", uz: "kalit" }, ex: "These are my father's keys.", exTr: { ru: "Это ключи моего папы.", uz: "Bular dadamning kalitlari." } },
          { w: "bag", ipa: "/bæɡ/", pos: "noun", def: { en: "you carry things in it", ru: "в ней носят вещи", uz: "unda narsalarni olib yuriladi" }, tr: { ru: "сумка", uz: "sumka" }, ex: "Is this your bag?", exTr: { ru: "Это твоя сумка?", uz: "Bu sening sumkangmi?" } },
          { w: "room", ipa: "/ruːm/", pos: "noun", def: { en: "one part of a house, with walls and a door", ru: "часть дома со стенами и дверью", uz: "uyning devorlari va eshigi bor bir qismi" }, tr: { ru: "комната", uz: "xona" }, ex: "My sister's room is big.", exTr: { ru: "Комната моей сестры большая.", uz: "Singlimning xonasi katta." } },
          { w: "toy", ipa: "/tɔɪ/", pos: "noun", def: { en: "a thing children play with", ru: "вещь, с которой играют дети", uz: "bolalar o‘ynaydigan narsa" }, tr: { ru: "игрушка", uz: "o‘yinchoq" }, ex: "The children's toys are on the floor.", exTr: { ru: "Детские игрушки на полу.", uz: "Bolalarning o‘yinchoqlari polda." } },
          { w: "umbrella", ipa: "/ʌmˈbrel.ə/", pos: "noun", def: { en: "you hold it over your head when it rains", ru: "его держат над головой, когда идёт дождь", uz: "yomg‘ir yog‘ganda boshingiz ustida ushlab turasiz" }, tr: { ru: "зонт", uz: "soyabon" }, ex: "Whose umbrella is this?", exTr: { ru: "Чей это зонт?", uz: "Bu kimning soyaboni?" } },
          { w: "wallet", ipa: "/ˈwɒl.ɪt/", pos: "noun", def: { en: "a small flat case for money and cards", ru: "маленький плоский футляр для денег и карт", uz: "pul va kartalar uchun kichik yassi hamyon" }, tr: { ru: "кошелёк, бумажник", uz: "hamyon" }, ex: "This is Tom's wallet.", exTr: { ru: "Это кошелёк Тома.", uz: "Bu Tomning hamyoni." } },
          { w: "jacket", ipa: "/ˈdʒæk.ɪt/", pos: "noun", def: { en: "a short coat", ru: "короткое пальто, куртка", uz: "kalta palto, kurtka" }, tr: { ru: "куртка", uz: "kurtka" }, ex: "Her jacket is blue.", exTr: { ru: "Её куртка синяя.", uz: "Uning kurtkasi ko‘k." } },
          { w: "neighbour", ipa: "/ˈneɪ.bə/", pos: "noun", def: { en: "a person who lives next to you", ru: "человек, который живёт рядом с вами", uz: "yoningizda yashaydigan odam" }, tr: { ru: "сосед", uz: "qo‘shni" }, ex: "Our neighbour's dog is very big.", exTr: { ru: "Собака нашего соседа очень большая.", uz: "Qo‘shnimizning iti juda katta." } },
          { w: "belong to", ipa: "/bɪˈlɒŋ tuː/", pos: "phrase", def: { en: "to be someone's", ru: "принадлежать кому-то", uz: "kimgadir tegishli bo‘lmoq" }, tr: { ru: "принадлежать", uz: "tegishli bo‘lmoq" }, ex: "This bike belongs to my cousin.", exTr: { ru: "Этот велосипед принадлежит моему двоюродному брату.", uz: "Bu velosiped amakivachchamga tegishli." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Whose umbrella is this? It's on my desk.", tr: { ru: "Чей это зонт? Он на моём столе.", uz: "Bu kimning soyaboni? U mening stolimda turibdi." } },
          { who: "Jasur", voice: "m", text: "It isn't my umbrella. I think it's Dilnoza's.", tr: { ru: "Это не мой зонт. Думаю, это Дильнозы.", uz: "Bu mening soyabonim emas. Menimcha, Dilnozaniki." } },
          { who: "Dilnoza", voice: "f2", text: "Yes, it's my umbrella. Thank you! And are these your keys, Jasur?", tr: { ru: "Да, это мой зонт. Спасибо! А это твои ключи, Жасур?", uz: "Ha, bu mening soyabonim. Rahmat! Jasur, bular sening kalitlaringmi?" } },
          { who: "Jasur", voice: "m", text: "Oh, my keys! Thanks. And whose jackets are those?", tr: { ru: "О, мои ключи! Спасибо. А чьи это куртки?", uz: "Voy, kalitlarim! Rahmat. Anavi kurtkalar kimniki?" } },
          { who: "Sara", voice: "f", text: "They're the twins' jackets. Their mother is outside.", tr: { ru: "Это куртки близнецов. Их мама на улице.", uz: "Ular egizaklarning kurtkalari. Ularning onasi tashqarida." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "This is the house of my parents.", right: "This is my parents' house.",
            why: { en: "For people, English uses 's or s' before the thing, not “the … of …”.", ru: "Для людей в английском используется 's / s' перед предметом, а не «the … of …», как в русском «дом моих родителей».", uz: "Odamlar uchun inglizchada narsadan oldin 's / s' ishlatiladi, “the … of …” emas. O‘zbekchadagidek: ota-onamning uyi." },
          },
          {
            wrong: "Madina loves his brother.", right: "Madina loves her brother.",
            why: { en: "Madina is a girl, so her. Uzbek uning is the same for men and women, but English is not.", ru: "Мадина — девушка, значит her. Выбирайте по владельцу, а не по предмету (brother).", uz: "Madina — qiz, demak her. O‘zbekcha «uning» erkak va ayol uchun bir xil, inglizchada esa yo‘q." },
          },
          {
            wrong: "Aziz visits my grandmother every Sunday.", right: "Aziz visits his grandmother every Sunday.",
            why: { en: "Russian свой / Uzbek o‘z: in English match the subject. Aziz → his.", ru: "«Свой» переводится по подлежащему: Aziz → his. My означало бы «мою бабушку».", uz: "«O‘z» egaga qarab tarjima qilinadi: Aziz → his. My esa «mening buvim» degani." },
          },
          {
            wrong: "The dog is eating it's food.", right: "The dog is eating its food.",
            why: { en: "it's = it is. The possessive its has no apostrophe.", ru: "it's = it is. Притяжательное its пишется без апострофа.", uz: "it's = it is. Egalik ma’nosidagi its apostrofsiz yoziladi." },
          },
          {
            wrong: "Who's bag is this?", right: "Whose bag is this?",
            why: { en: "who's = who is. To ask about the owner, use whose.", ru: "who's = who is. Чтобы спросить «чей», используйте whose.", uz: "who's = who is. «Kimning» deb so‘rash uchun whose ishlatiladi." },
          },
          {
            wrong: "This is Tom bag.", right: "This is Tom's bag.",
            why: { en: "Don't forget 's after the owner.", ru: "Не забывайте 's после владельца.", uz: "Egasidan keyin 's ni unutmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e1", kind: "mc", instr: CHOOSE,
          prompt: "The bag belongs to Anna. This is ___ bag.",
          options: ["Anna", "Anna's", "Annas'"], answer: 1,
          wrong: {
            0: { en: "We need 's to show the owner.", ru: "Нужно 's, чтобы показать владельца.", uz: "Egasini ko‘rsatish uchun 's kerak." },
            2: { en: "s' is for plural owners like parents'. Anna is one person.", ru: "s' — для множественного числа (parents'). Анна — один человек.", uz: "s' — ko‘plik uchun (parents'). Anna — bitta odam." },
          },
          hint: { en: "One owner → 's", ru: "Один владелец → 's", uz: "Bitta egasi → 's" },
          why: { en: "One owner: Anna + 's → Anna's bag.", ru: "Один владелец: Anna + 's → Anna's bag.", uz: "Bitta egasi: Anna + 's → Anna's bag." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e2", kind: "match",
          instr: { en: "Match the pronoun with its possessive form.", ru: "Соедините местоимение с притяжательной формой.", uz: "Olmoshni egalik shakli bilan moslang." },
          pairs: [
            { en: "I", m: { en: "my", ru: "my (мой)", uz: "my (mening)" } },
            { en: "he", m: { en: "his", ru: "his (его)", uz: "his (uning — erkak)" } },
            { en: "she", m: { en: "her", ru: "her (её)", uz: "her (uning — ayol)" } },
            { en: "it", m: { en: "its", ru: "its (его/её — о предмете)", uz: "its (uning — narsa, hayvon)" } },
            { en: "we", m: { en: "our", ru: "our (наш)", uz: "our (bizning)" } },
            { en: "they", m: { en: "their", ru: "their (их)", uz: "their (ularning)" } },
          ],
          hint: { en: "he → his, she → her…", ru: "he → his, she → her…", uz: "he → his, she → her…" },
          why: { en: "I → my · he → his · she → her · it → its · we → our · they → their.", ru: "I → my · he → his · she → her · it → its · we → our · they → their.", uz: "I → my · he → his · she → her · it → its · we → our · they → their." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e3", kind: "fill",
          instr: { en: "Write my, your, his, her, its, our or their.", ru: "Впишите my, your, his, her, its, our или their.", uz: "my, your, his, her, its, our yoki their ni yozing." },
          prompt: "Timur has got a new car. ___ car is red.",
          answer: ["His"],
          tr: { ru: "У Тимура новая машина. Его машина красная.", uz: "Temurning yangi mashinasi bor. Uning mashinasi qizil." },
          hint: { en: "Timur is a man.", ru: "Тимур — мужчина.", uz: "Temur — erkak." },
          why: { en: "The owner is Timur (he), so: His car.", ru: "Владелец — Тимур (he), поэтому His car.", uz: "Egasi — Temur (he), shuning uchun His car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e4", kind: "fill",
          instr: { en: "Write my, your, his, her, its, our or their.", ru: "Впишите my, your, his, her, its, our или their.", uz: "my, your, his, her, its, our yoki their ni yozing." },
          prompt: "Madina and her brother live in Bukhara. ___ house is near the old city.",
          answer: ["Their"],
          tr: { ru: "Мадина и её брат живут в Бухаре. Их дом рядом со старым городом.", uz: "Madina va uning akasi Buxoroda yashaydi. Ularning uyi eski shahar yonida." },
          hint: { en: "Two people = they.", ru: "Два человека = they.", uz: "Ikki kishi = they." },
          why: { en: "Madina and her brother = they → Their house.", ru: "Madina and her brother = they → Their house.", uz: "Madina and her brother = they → Their house." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e5", kind: "mc", instr: CHOOSE,
          prompt: "My mother and father live in Tashkent. This is my ___ house.",
          options: ["parent's", "parents'", "parents"], answer: 1,
          wrong: {
            0: { en: "parent's = one parent. Here there are two.", ru: "parent's — один родитель. Здесь их двое.", uz: "parent's — bitta ota yoki ona. Bu yerda ikkalasi." },
            2: { en: "We need an apostrophe to show the owners.", ru: "Нужен апостроф, чтобы показать владельцев.", uz: "Egalarini ko‘rsatish uchun apostrof kerak." },
          },
          hint: { en: "Two owners, the word ends in -s.", ru: "Два владельца, слово оканчивается на -s.", uz: "Ikki egasi, so‘z -s bilan tugaydi." },
          why: { en: "parents already ends in -s, so we add only ': my parents' house.", ru: "parents уже оканчивается на -s, поэтому добавляем только ': my parents' house.", uz: "parents allaqachon -s bilan tugaydi, shuning uchun faqat ' qo‘shiladi: my parents' house." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e6", kind: "fill",
          instr: { en: "Write the possessive form of children.", ru: "Напишите притяжательную форму слова children.", uz: "children so‘zining egalik shaklini yozing." },
          prompt: "The ___ toys are on the floor.",
          answer: ["children's"],
          tr: { ru: "Игрушки детей на полу.", uz: "Bolalarning o‘yinchoqlari polda." },
          hint: { en: "children has no -s at the end.", ru: "children не оканчивается на -s.", uz: "children -s bilan tugamaydi." },
          why: { en: "A plural without -s takes 's: the children's toys.", ru: "Множественное число без -s получает 's: the children's toys.", uz: "-s siz ko‘plik 's oladi: the children's toys." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e7", kind: "mc", instr: CHOOSE,
          prompt: "___ coat is this? — It's Olga's.",
          options: ["Who's", "Whose", "Who"], answer: 1,
          wrong: {
            0: { en: "Who's = Who is. “Who is coat is this?” doesn't work.", ru: "Who's = Who is. «Who is coat is this?» не имеет смысла.", uz: "Who's = Who is. “Who is coat is this?” ma’nosiz." },
            2: { en: "Who asks about a person, not an owner.", ru: "Who спрашивает о человеке, а не о владельце.", uz: "Who odam haqida so‘raydi, egasi haqida emas." },
          },
          hint: { en: "The answer is an owner: Olga's.", ru: "В ответе — владелец: Olga's.", uz: "Javobda egasi bor: Olga's." },
          why: { en: "To ask about the owner: Whose coat is this?", ru: "Чтобы спросить о владельце: Whose coat is this? — Чьё это пальто?", uz: "Egasini so‘rash uchun: Whose coat is this? — Bu kimning paltosi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e8", kind: "fix", instr: FIX,
          sentence: "The cat is eating it's food.", at: 4, answer: ["its"],
          hint: { en: "it's = it is. Does “it is food” work here?", ru: "it's = it is. Подходит ли здесь «it is food»?", uz: "it's = it is. Bu yerda “it is food” mos keladimi?" },
          why: { en: "The possessive is its, without an apostrophe: The cat is eating its food.", ru: "Притяжательное — its, без апострофа: The cat is eating its food.", uz: "Egalik shakli — its, apostrofsiz: The cat is eating its food." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e9", kind: "fix", instr: FIX,
          sentence: "Dilnoza is talking to his mother.", at: 4, answer: ["her"],
          hint: { en: "Dilnoza is a girl's name.", ru: "Дильноза — женское имя.", uz: "Dilnoza — qiz ismi." },
          why: { en: "The owner is Dilnoza (she), so her mother.", ru: "Владелец — Дильноза (she), поэтому her mother.", uz: "Egasi — Dilnoza (she), shuning uchun her mother." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "In which sentences does 's mean is?",
          options: ["Anna's at school.", "Anna's bag is red.", "He's my brother.", "My brother's name is Ali.", "It's very cold today."], answer: [0, 2, 4],
          hint: { en: "Put is in place of 's. Does the sentence still work?", ru: "Подставьте is вместо 's. Предложение имеет смысл?", uz: "'s o‘rniga is qo‘ying. Gap ma’noli bo‘ladimi?" },
          why: {
            en: "Anna is at school, He is my brother, It is very cold — 's = is. Anna's bag and my brother's name are possessive.",
            ru: "Anna is at school, He is my brother, It is very cold — здесь 's = is. Anna's bag и my brother's name — принадлежность.",
            uz: "Anna is at school, He is my brother, It is very cold — bu yerda 's = is. Anna's bag va my brother's name — egalik.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e11", kind: "mc", instr: CHOOSE,
          prompt: "We love ___ English teacher.",
          options: ["us", "our", "we"], answer: 1,
          wrong: {
            0: { en: "us is an object pronoun, not a possessive.", ru: "us — объектное местоимение, а не притяжательное.", uz: "us — to‘ldiruvchi olmoshi, egalik emas." },
            2: { en: "we is the subject form.", ru: "we — форма подлежащего.", uz: "we — ega shakli." },
          },
          hint: { en: "we → ?", ru: "we → ?", uz: "we → ?" },
          why: { en: "Before a noun, we → our: our English teacher.", ru: "Перед существительным we → our: our English teacher.", uz: "Ot oldidan we → our: our English teacher." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e12", kind: "order", instr: ORDER,
          words: ["My", "brother's", "friends", "live", "in", "Samarkand"], extra: ["of"],
          tr: { ru: "Друзья моего брата живут в Самарканде.", uz: "Akamning do‘stlari Samarqandda yashaydi." },
          hint: { en: "Owner + 's + thing. One word is extra.", ru: "Владелец + 's + предмет. Одно слово лишнее.", uz: "Egasi + 's + narsa. Bitta so‘z ortiqcha." },
          why: { en: "My brother's friends live in Samarkand. We don't need of.", ru: "My brother's friends live in Samarkand. of не нужно.", uz: "My brother's friends live in Samarkand. of kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e13", kind: "fix", instr: FIX,
          sentence: "This is Tom bag.", at: 2, answer: ["Tom's"],
          hint: { en: "Show that Tom is the owner.", ru: "Покажите, что Том — владелец.", uz: "Tom egasi ekanini ko‘rsating." },
          why: { en: "Owner + 's: This is Tom's bag.", ru: "Владелец + 's: This is Tom's bag.", uz: "Egasi + 's: This is Tom's bag." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e14", kind: "listen", instr: LISTEN,
          say: "Whose bike is this? — It's my cousin's. Her name is Sara.",
          prompt: "Whose bike is it?",
          options: ["The speaker's", "The speaker's cousin's", "Sara's brother's"], answer: 1,
          wrong: {
            0: { en: "The speaker says: It's my cousin's.", ru: "Говорящий отвечает: It's my cousin's — двоюродной сестры.", uz: "So‘zlovchi: It's my cousin's — amakivachchasiniki deydi." },
            2: { en: "Sara is the cousin. There is no brother.", ru: "Сара — это и есть двоюродная сестра. Брата нет.", uz: "Sara — o‘sha amakivachcha. Aka haqida gap yo‘q." },
          },
          hint: { en: "Listen for 's after cousin.", ru: "Слушайте 's после cousin.", uz: "cousin dan keyingi 's ga quloq soling." },
          why: { en: "It's my cousin's (bike). The cousin's name is Sara.", ru: "It's my cousin's — велосипед двоюродной сестры. Её зовут Сара.", uz: "It's my cousin's — velosiped amakivachchasiniki. Uning ismi Sara." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e15", kind: "listen", instr: LISTEN,
          say: "Our teacher's name is Mr Karimov. His wife is a doctor, and their son is in my class.",
          prompt: "Who is a doctor?",
          options: ["The teacher", "The teacher's wife", "The teacher's son"], answer: 1,
          wrong: {
            0: { en: "Mr Karimov is the teacher. Listen for His wife…", ru: "Господин Каримов — учитель. Слушайте His wife…", uz: "Karimov — o‘qituvchi. His wife… ga quloq soling." },
            2: { en: "The son is in the speaker's class — he is a student.", ru: "Сын учится в классе говорящего — он ученик.", uz: "O‘g‘li so‘zlovchining sinfida o‘qiydi — u o‘quvchi." },
          },
          hint: { en: "His = Mr Karimov's.", ru: "His = Mr Karimov's.", uz: "His = Mr Karimov's." },
          why: { en: "His wife is a doctor — his = the teacher's.", ru: "His wife is a doctor — his = учителя, то есть жена учителя — врач.", uz: "His wife is a doctor — his = o‘qituvchining, ya’ni o‘qituvchining xotini shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-poss-e16", kind: "dict", instr: DICT,
          say: "Whose keys are these?",
          answer: ["Whose keys are these?"],
          hint: { en: "Four words. Not who's!", ru: "Четыре слова. Не who's!", uz: "To‘rt so‘z. who's emas!" },
          why: { en: "Whose keys are these? — whose asks about the owner.", ru: "Whose keys are these? — whose спрашивает о владельце: «Чьи это ключи?»", uz: "Whose keys are these? — whose egasini so‘raydi: «Bu kimning kalitlari?»" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud: say who the things belong to. Play A's line, answer, then listen to B.",
          ru: "Прочитайте вслух реплики B: скажите, чьи это вещи. Включите реплику A, ответьте, затем послушайте B.",
          uz: "B ning gaplarini ovoz chiqarib o‘qing: narsalar kimniki ekanini ayting. A ning gapini ijro eting, javob bering, so‘ng B ni tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "Whose phone is this?", tr: { ru: "Чей это телефон?", uz: "Bu kimning telefoni?" } },
          { who: "B", voice: "f", text: "It's my sister's. Her phone is always on the table.", tr: { ru: "Моей сестры. Её телефон всегда на столе.", uz: "Singlimniki. Uning telefoni doim stol ustida turadi." } },
          { who: "A", voice: "m", text: "And whose keys are these?", tr: { ru: "А чьи это ключи?", uz: "Bu kalitlar-chi, kimniki?" } },
          { who: "B", voice: "f", text: "They're my parents' keys. Our flat has got two doors.", tr: { ru: "Это ключи моих родителей. В нашей квартире две двери.", uz: "Bular ota-onamning kalitlari. Kvartiramizning ikkita eshigi bor." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about 3 or 4 people in your family and one thing that belongs to each person. Use 's or s' and my, his, her, our or their.",
          ru: "Напишите о 3–4 членах вашей семьи и о вещи, которая принадлежит каждому из них. Используйте 's или s' и my, his, her, our или their.",
          uz: "Oilangizdagi 3–4 kishi va har biriga tegishli bitta narsa haqida yozing. 's yoki s' hamda my, his, her, our yoki their ni ishlating.",
        },
        tips: [
          { en: "Owner first: my father's car, my sisters' room.", ru: "Сначала владелец: my father's car, my sisters' room.", uz: "Avval egasi: my father's car, my sisters' room." },
          { en: "his for men and boys, her for women and girls.", ru: "his — для мужчин и мальчиков, her — для женщин и девочек.", uz: "his — erkak va o‘g‘il bolalar uchun, her — ayol va qiz bolalar uchun." },
        ],
        model: "This is my family. My father's name is Rustam. His car is white and very old. My mother's name is Zarina. Her garden is beautiful. My brothers' room is small, but their computer is new. We have got a cat. Its name is Mosh.",
        modelTr: {
          ru: "Это моя семья. Моего папу зовут Рустам. Его машина белая и очень старая. Мою маму зовут Зарина. Её сад очень красивый. Комната моих братьев маленькая, но их компьютер новый. У нас есть кошка. Её зовут Мош.",
          uz: "Bu mening oilam. Dadamning ismi Rustam. Uning mashinasi oq va juda eski. Oyimning ismi Zarina. Uning bog‘i chiroyli. Akalarimning xonasi kichkina, lekin ularning kompyuteri yangi. Bizning mushugimiz bor. Uning ismi Mosh.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-poss-q1", kind: "mc", instr: CHOOSE,
        prompt: "This is my cousin. ___ name is Lola.",
        options: ["His", "Her", "Its"], answer: 1,
        hint: { en: "Lola is a girl's name.", ru: "Лола — женское имя.", uz: "Lola — qiz ismi." },
        why: { en: "Lola is a girl, so: Her name is Lola.", ru: "Лола — девушка, поэтому Her name is Lola.", uz: "Lola — qiz, shuning uchun Her name is Lola." },
      },
      {
        id: "a1-poss-q2", kind: "fill",
        instr: { en: "Write the possessive form of sons.", ru: "Напишите притяжательную форму слова sons.", uz: "sons so‘zining egalik shaklini yozing." },
        prompt: "I have got two sons. These are my ___ bikes.",
        answer: ["sons'"],
        tr: { ru: "У меня два сына. Это велосипеды моих сыновей.", uz: "Mening ikkita o‘g‘lim bor. Bular o‘g‘illarimning velosipedlari." },
        hint: { en: "Plural ending in -s → add only '.", ru: "Множественное на -s → добавьте только '.", uz: "-s li ko‘plik → faqat ' qo‘shing." },
        why: { en: "sons ends in -s, so: my sons' bikes.", ru: "sons оканчивается на -s, поэтому my sons' bikes.", uz: "sons -s bilan tugaydi, shuning uchun my sons' bikes." },
      },
      {
        id: "a1-poss-q3", kind: "mc", instr: CHOOSE,
        prompt: "The cat is drinking ___ milk.",
        options: ["it's", "its", "it"], answer: 1,
        hint: { en: "Possessive, no apostrophe.", ru: "Притяжательное, без апострофа.", uz: "Egalik, apostrofsiz." },
        why: { en: "its = possessive. it's = it is.", ru: "its — притяжательное. it's = it is.", uz: "its — egalik. it's = it is." },
      },
      {
        id: "a1-poss-q4", kind: "fix", instr: FIX,
        sentence: "Aziz and Olga visit there grandmother on Sundays.", at: 4, answer: ["their"],
        hint: { en: "there = a place. We need a possessive.", ru: "there — «там». Нужно притяжательное.", uz: "there — «u yerda». Egalik so‘zi kerak." },
        why: { en: "Aziz and Olga = they → their grandmother.", ru: "Aziz and Olga = they → their grandmother.", uz: "Aziz and Olga = they → their grandmother." },
      },
      {
        id: "a1-poss-q5", kind: "mc", instr: CHOOSE,
        prompt: "___ that man? — He's my uncle.",
        options: ["Whose", "Who's", "Whos"], answer: 1,
        hint: { en: "We need Who + is.", ru: "Нужно Who + is.", uz: "Who + is kerak." },
        why: { en: "Who's that man? = Who is that man? Whose asks about an owner.", ru: "Who's that man? = Who is that man? Whose спрашивает о владельце.", uz: "Who's that man? = Who is that man? Whose esa egasini so‘raydi." },
      },
    ],
  },
  {
    id: "a1-family-words", level: "a1", unit: "a1-u2", title: "Family and relationships",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name the people in your family, talk about older and younger brothers and sisters, cousins, uncles and aunts, and say if someone is married or single.",
      ru: "Вы сможете называть членов своей семьи, говорить о старших и младших братьях и сёстрах, двоюродных братьях и сёстрах, дядях и тётях и сказать, женат человек или нет.",
      uz: "Siz oila a’zolaringizni nomlay olasiz, aka-uka va opa-singillar, amakivachchalar, amaki va xolalar haqida gapira olasiz hamda kimdir uylangan yoki turmush qurmaganini ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Family words come in pairs", ru: "Слова о семье идут парами", uz: "Oila so‘zlari juft-juft bo‘ladi" },
        body: {
          en: "Most family words come in pairs: one for a man, one for a woman — father and mother, son and daughter, uncle and aunt. Some words name both together: parents (mother + father), grandparents, children (sons + daughters). Relatives means all the people in your family. Remember: the plural of child is children, and cousin is the same word for a man and a woman.",
          ru: "Большинство слов о семье идут парами: одно для мужчины, другое для женщины — father и mother, son и daughter, uncle и aunt. Некоторые слова называют обоих сразу: parents — родители (mother + father), grandparents — бабушка и дедушка, children — дети (сыновья + дочери). Relatives — все ваши родственники. Запомните: множественное число от child — children, а cousin — одно слово и для мужчины, и для женщины.",
          uz: "Oila so‘zlarining ko‘pchiligi juft bo‘ladi: biri erkak uchun, biri ayol uchun — father va mother, son va daughter, uncle va aunt. Ba’zi so‘zlar ikkalasini birga bildiradi: parents — ota-ona, grandparents — buvi va bobo, children — farzandlar (o‘g‘il + qiz). Relatives — barcha qarindoshlaringiz. Esda tuting: child ning ko‘pligi — children, cousin esa erkak uchun ham, ayol uchun ham bitta so‘z.",
        },
        rules: [
          { en: "father / mother → parents · grandfather / grandmother → grandparents", ru: "father / mother → parents (родители) · grandfather / grandmother → grandparents", uz: "father / mother → parents (ota-ona) · grandfather / grandmother → grandparents" },
          { en: "son / daughter → children (one child) · husband / wife", ru: "son / daughter → children (один ребёнок — child) · husband / wife (муж / жена)", uz: "son / daughter → children (bitta farzand — child) · husband / wife (er / xotin)" },
          { en: "uncle / aunt · nephew / niece · cousin = a man OR a woman", ru: "uncle / aunt (дядя / тётя) · nephew / niece (племянник / племянница) · cousin — и он, и она", uz: "uncle / aunt · nephew / niece (jiyan) · cousin — erkak ham, ayol ham" },
          { en: "relatives = all the people in your family", ru: "relatives — все родственники", uz: "relatives — barcha qarindoshlar" },
        ],
        pattern: "man / woman: father / mother · son / daughter · husband / wife · uncle / aunt · nephew / niece",
      },
      {
        t: "explain",
        head: { en: "Older brother, cousin: how English says it", ru: "Старший брат, двоюродная сестра: как это по-английски", uz: "Aka, uka, amakivachcha: inglizcha qanday aytiladi" },
        body: {
          en: "Uzbek has different words for older and younger brothers and sisters (aka, uka, opa, singil). English has only brother and sister, so add older or younger (in speech also big or little): my older brother, my younger sister. Uzbek amaki and tog‘a are both uncle; amma and xola are both aunt. Russian двоюродный брат / двоюродная сестра is one short word: cousin. Your brother's or sister's son is your nephew; their daughter is your niece.",
          ru: "В английском нет отдельных слов для «старшего» и «младшего» брата или сестры, поэтому добавляем older или younger (в разговоре также big или little): my older brother — мой старший брат, my younger sister — моя младшая сестра. Дядя — uncle, тётя — aunt, с какой бы стороны они ни были. Двоюродный брат и двоюродная сестра — одно короткое слово cousin. Сын вашего брата или сестры — nephew (племянник), дочь — niece (племянница).",
          uz: "O‘zbek tilida aka, uka, opa, singil — har xil so‘zlar. Ingliz tilida faqat brother va sister bor, shuning uchun older (katta) yoki younger (kichik) qo‘shiladi (og‘zaki nutqda big yoki little ham): my older brother — akam, my younger brother — ukam, my older sister — opam, my younger sister — singlim. Amaki va tog‘a — ikkalasi ham uncle; amma va xola — ikkalasi ham aunt. Amakivachcha, xolavachcha, tog‘avachcha, ammavachcha — hammasi bitta so‘z: cousin. Aka-uka yoki opa-singlingizning o‘g‘li — nephew, qizi — niece (ikkalasi ham jiyan).",
        },
        rules: [
          { en: "aka → older brother · uka → younger brother", ru: "старший брат → older brother · младший брат → younger brother", uz: "aka → older brother · uka → younger brother" },
          { en: "opa → older sister · singil → younger sister", ru: "старшая сестра → older sister · младшая сестра → younger sister", uz: "opa → older sister · singil → younger sister" },
          { en: "amaki, tog‘a → uncle · amma, xola → aunt", ru: "дядя (по любой линии) → uncle · тётя → aunt", uz: "amaki, tog‘a → uncle · amma, xola → aunt" },
          { en: "двоюродный брат / сестра, amakivachcha, xolavachcha → cousin", ru: "двоюродный брат / двоюродная сестра → cousin", uz: "amakivachcha, xolavachcha, tog‘avachcha, ammavachcha → cousin" },
        ],
      },
      {
        t: "explain",
        head: { en: "Married, single, twins, only child", ru: "Married, single, twins, only child", uz: "Married, single, twins, only child" },
        body: {
          en: "Married means a person has a husband or a wife; single means not married. We say married TO someone, not with: Lola is married to a doctor. Twins are two children born on the same day to the same mother. An only child has no brothers or sisters.",
          ru: "Married — женат или замужем; single — не женат, не замужем. Говорим married TO кому-то, а не with: Lola is married to a doctor — Лола замужем за врачом. Twins — близнецы (двойняшки). An only child — единственный ребёнок в семье, без братьев и сестёр.",
          uz: "Married — uylangan yoki turmushga chiqqan; single — turmush qurmagan. married TO deyiladi, with emas: Lola is married to a doctor — Lola shifokorga turmushga chiqqan. Twins — egizaklar. An only child — oiladagi yolg‘iz farzand, aka-ukasi yoki opa-singlisi yo‘q.",
        },
        rules: [
          { en: "He is married. · She is single.", ru: "He is married — он женат. · She is single — она не замужем.", uz: "He is married — u uylangan. · She is single — u turmush qurmagan." },
          { en: "married to (NOT married with): Aziz is married to Lola.", ru: "married to (НЕ married with): Aziz is married to Lola.", uz: "married to (married with — XATO): Aziz is married to Lola." },
          { en: "I'm an only child. · Ali and Vali are twins.", ru: "I'm an only child — я единственный ребёнок. · Ali and Vali are twins — близнецы.", uz: "I'm an only child — men yolg‘iz farzandman. · Ali and Vali are twins — egizaklar." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "My parents live in Namangan.", tr: { ru: "Мои родители живут в Намангане.", uz: "Ota-onam Namanganda yashaydi." }, hl: "parents" },
          { en: "I've got an older brother and a younger sister.", tr: { ru: "У меня есть старший брат и младшая сестра.", uz: "Mening akam va singlim bor." }, hl: "older brother" },
          {
            en: "My uncle has got three children.", tr: { ru: "У моего дяди трое детей.", uz: "Amakimning uchta farzandi bor." }, hl: "children",
            note: { en: "one child, two children — not childs.", ru: "one child, two children — не childs.", uz: "one child, two children — childs emas." },
          },
          {
            en: "Bobur is my cousin.", tr: { ru: "Бобур — мой двоюродный брат.", uz: "Bobur — mening xolavachcham." }, hl: "cousin",
            note: { en: "cousin = двоюродный брат or сестра; amakivachcha, xolavachcha…", ru: "cousin — двоюродный брат или двоюродная сестра.", uz: "cousin — amakivachcha, xolavachcha, tog‘avachcha yoki ammavachcha." },
          },
          { en: "My aunt is a nurse in Moscow.", tr: { ru: "Моя тётя — медсестра в Москве.", uz: "Xolam Moskvada hamshira." }, hl: "aunt" },
          { en: "Jasur is married to Nodira.", tr: { ru: "Жасур женат на Нодире.", uz: "Jasur Nodiraga uylangan." }, hl: "married to" },
          { en: "Her husband is a taxi driver.", tr: { ru: "Её муж — таксист.", uz: "Uning eri taksi haydovchisi." }, hl: "husband" },
          { en: "My sister's son is my nephew.", tr: { ru: "Сын моей сестры — мой племянник.", uz: "Opamning o‘g‘li — mening jiyanim." }, hl: "nephew" },
          { en: "Anna and Maria are twins.", tr: { ru: "Анна и Мария — близнецы.", uz: "Anna va Mariya egizaklar." }, hl: "twins" },
          { en: "Tom is an only child.", tr: { ru: "Том — единственный ребёнок в семье.", uz: "Tom oiladagi yolg‘iz farzand." }, hl: "an only child" },
          { en: "All our relatives come for Navruz.", tr: { ru: "На Навруз приезжают все наши родственники.", uz: "Navro‘zga barcha qarindoshlarimiz keladi." }, hl: "relatives" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "parents", ipa: "/ˈpeə.rənts/", pos: "noun", def: { en: "your mother and father", ru: "ваши мама и папа", uz: "onangiz va otangiz" }, tr: { ru: "родители", uz: "ota-ona" }, ex: "My parents are teachers.", exTr: { ru: "Мои родители — учителя.", uz: "Ota-onam o‘qituvchi." } },
          { w: "grandparents", ipa: "/ˈɡræn.peə.rənts/", pos: "noun", def: { en: "the parents of your mother or father", ru: "родители вашей мамы или папы", uz: "onangiz yoki otangizning ota-onasi" }, tr: { ru: "бабушка и дедушка", uz: "buvi va bobo" }, ex: "My grandparents live in a village.", exTr: { ru: "Мои бабушка и дедушка живут в деревне.", uz: "Buvim va bobom qishloqda yashaydi." } },
          { w: "husband", ipa: "/ˈhʌz.bənd/", pos: "noun", def: { en: "the man a woman is married to", ru: "мужчина, за которым замужем женщина", uz: "ayol turmushga chiqqan erkak" }, tr: { ru: "муж", uz: "er" }, ex: "Her husband is from Andijan.", exTr: { ru: "Её муж из Андижана.", uz: "Uning eri Andijondan." } },
          { w: "wife", ipa: "/waɪf/", pos: "noun", def: { en: "the woman a man is married to", ru: "женщина, на которой женат мужчина", uz: "erkak uylangan ayol" }, tr: { ru: "жена", uz: "xotin, rafiqa" }, ex: "His wife is a doctor.", exTr: { ru: "Его жена — врач.", uz: "Uning rafiqasi shifokor." } },
          { w: "son", ipa: "/sʌn/", pos: "noun", def: { en: "a boy or man who is your child", ru: "мальчик или мужчина — ваш ребёнок", uz: "farzandingiz bo‘lgan o‘g‘il bola yoki erkak" }, tr: { ru: "сын", uz: "o‘g‘il" }, ex: "They've got one son.", exTr: { ru: "У них один сын.", uz: "Ularning bitta o‘g‘li bor." } },
          { w: "daughter", ipa: "/ˈdɔː.tə/", pos: "noun", def: { en: "a girl or woman who is your child", ru: "девочка или женщина — ваш ребёнок", uz: "farzandingiz bo‘lgan qiz bola yoki ayol" }, tr: { ru: "дочь", uz: "qiz" }, ex: "Their daughter is five.", exTr: { ru: "Их дочери пять лет.", uz: "Ularning qizi besh yoshda." } },
          { w: "uncle", ipa: "/ˈʌŋ.kəl/", pos: "noun", def: { en: "the brother of your mother or father", ru: "брат вашей мамы или папы", uz: "onangiz yoki otangizning akasi yoki ukasi" }, tr: { ru: "дядя", uz: "amaki, tog‘a" }, ex: "My uncle has got a shop.", exTr: { ru: "У моего дяди есть магазин.", uz: "Tog‘amning do‘koni bor." } },
          { w: "aunt", ipa: "/ɑːnt/", pos: "noun", def: { en: "the sister of your mother or father", ru: "сестра вашей мамы или папы", uz: "onangiz yoki otangizning opasi yoki singlisi" }, tr: { ru: "тётя", uz: "amma, xola" }, ex: "My aunt makes great plov.", exTr: { ru: "Моя тётя готовит отличный плов.", uz: "Xolam zo‘r palov pishiradi." } },
          { w: "cousin", ipa: "/ˈkʌz.ən/", pos: "noun", def: { en: "the child of your uncle or aunt", ru: "ребёнок вашего дяди или тёти", uz: "amaki, tog‘a, amma yoki xolangizning farzandi" }, tr: { ru: "двоюродный брат / сестра", uz: "amakivachcha, xolavachcha" }, ex: "I've got ten cousins.", exTr: { ru: "У меня десять двоюродных братьев и сестёр.", uz: "Mening o‘nta amakivachcha-xolavachcham bor." } },
          { w: "nephew", ipa: "/ˈnef.juː/", pos: "noun", def: { en: "the son of your brother or sister", ru: "сын вашего брата или сестры", uz: "aka-uka yoki opa-singlingizning o‘g‘li" }, tr: { ru: "племянник", uz: "jiyan (o‘g‘il)" }, ex: "My nephew is two years old.", exTr: { ru: "Моему племяннику два года.", uz: "Jiyanim ikki yoshda." } },
          { w: "niece", ipa: "/niːs/", pos: "noun", def: { en: "the daughter of your brother or sister", ru: "дочь вашего брата или сестры", uz: "aka-uka yoki opa-singlingizning qizi" }, tr: { ru: "племянница", uz: "jiyan (qiz)" }, ex: "My niece loves cartoons.", exTr: { ru: "Моя племянница обожает мультфильмы.", uz: "Jiyanim multfilmlarni yaxshi ko‘radi." } },
          { w: "relatives", ipa: "/ˈrel.ə.tɪvz/", pos: "noun", def: { en: "all the people in your family", ru: "все люди в вашей семье", uz: "oilangizdagi barcha odamlar" }, tr: { ru: "родственники", uz: "qarindoshlar" }, ex: "We've got a lot of relatives in Fergana.", exTr: { ru: "У нас много родственников в Фергане.", uz: "Farg‘onada qarindoshlarimiz ko‘p." } },
          { w: "twins", ipa: "/twɪnz/", pos: "noun", def: { en: "two children born on the same day to the same mother", ru: "двое детей, рождённых в один день у одной мамы", uz: "bir onadan bir kunda tug‘ilgan ikki bola" }, tr: { ru: "близнецы", uz: "egizaklar" }, ex: "The twins have got the same jacket.", exTr: { ru: "У близнецов одинаковые куртки.", uz: "Egizaklarning kurtkasi bir xil." } },
          { w: "married", ipa: "/ˈmær.id/", pos: "adjective", def: { en: "having a husband or wife (opposite: single)", ru: "имеющий мужа или жену (противоположное — single)", uz: "eri yoki xotini bor (teskarisi — single)" }, tr: { ru: "женат / замужем", uz: "uylangan / turmushga chiqqan" }, ex: "My brother is married.", exTr: { ru: "Мой брат женат.", uz: "Akam uylangan." } },
          { w: "only child", ipa: "/ˌəʊn.li ˈtʃaɪld/", pos: "phrase", def: { en: "a child with no brothers or sisters", ru: "ребёнок без братьев и сестёр", uz: "aka-ukasi va opa-singlisi yo‘q bola" }, tr: { ru: "единственный ребёнок", uz: "yolg‘iz farzand" }, ex: "Is your friend an only child?", exTr: { ru: "Твой друг — единственный ребёнок в семье?", uz: "Do‘sting oiladagi yolg‘iz farzandmi?" } },
        ],
      },
      {
        t: "reading",
        title: "My big family",
        text: "My name is Dilnoza and I'm from Samarkand. I've got a big family. My parents are teachers. I've got an older brother, Jasur, and a younger sister, Malika.\nJasur is twenty-six and he is married. His wife's name is Nodira. They've got a son and a daughter, and they are twins! So I am an aunt: I've got a nephew and a niece.\nMy mother has got two sisters, my aunts Zarina and Gulnora. Aunt Zarina is single, but Aunt Gulnora is married to a doctor from Tashkent. Their son Bobur is my favourite cousin.\nMy grandparents live with us. On Fridays all our relatives come to our house for plov. It's very noisy, but I love it!",
        tr: {
          ru: "Меня зовут Дильноза, я из Самарканда. У меня большая семья. Мои родители — учителя. У меня есть старший брат Жасур и младшая сестра Малика.\nЖасуру двадцать шесть лет, он женат. Его жену зовут Нодира. У них сын и дочь, и они близнецы! Значит, я тётя: у меня есть племянник и племянница.\nУ мамы две сестры — мои тёти Зарина и Гульнора. Тётя Зарина не замужем, а тётя Гульнора замужем за врачом из Ташкента. Их сын Бобур — мой любимый двоюродный брат.\nБабушка и дедушка живут с нами. По пятницам все наши родственники приходят к нам на плов. Очень шумно, но мне это нравится!",
          uz: "Mening ismim Dilnoza, men Samarqanddanman. Oilam katta. Ota-onam o‘qituvchi. Mening akam Jasur va singlim Malika bor.\nJasur yigirma olti yoshda, u uylangan. Uning rafiqasining ismi Nodira. Ularning o‘g‘li va qizi bor, ular egizak! Demak, men ammaman: mening ikkita jiyanim bor.\nOyimning ikkita singlisi bor — xolalarim Zarina va Gulnora. Zarina xola turmush qurmagan, Gulnora xola esa Toshkentlik shifokorga turmushga chiqqan. Ularning o‘g‘li Bobur — mening eng yaxshi ko‘rgan xolavachcham.\nBuvim va bobom biz bilan yashaydi. Juma kunlari barcha qarindoshlarimiz palovga bizning uyga keladi. Juda shovqinli bo‘ladi, lekin menga yoqadi!",
        },
        note: {
          en: "Notice: English says aunt for both amma and xola, and cousin for Bobur.",
          ru: "Обратите внимание: Бобур — cousin, хотя по-русски «двоюродный брат» — это два слова.",
          uz: "E’tibor bering: inglizchada amma ham, xola ham — aunt, Bobur esa — cousin.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have got two childs.", right: "I have got two children.",
            why: { en: "child → children. It is an irregular plural.", ru: "child → children. Это неправильное множественное число.", uz: "child → children. Bu noqonuniy ko‘plik shakli." },
          },
          {
            wrong: "Lola is married with a doctor.", right: "Lola is married to a doctor.",
            why: { en: "In English: married to someone.", ru: "По-английски: married to кому-то, не with.", uz: "Inglizchada: married to kimgadir, with emas." },
          },
          {
            wrong: "Bobur is my brother. (He is my aunt's son.)", right: "Bobur is my cousin.",
            why: { en: "In Russian and Uzbek people often call a cousin “brother” or “aka”. In English brother means the same parents; your aunt's or uncle's son is your cousin.", ru: "По-русски двоюродного брата часто называют просто «брат». По-английски brother — только родной брат; сын тёти или дяди — cousin.", uz: "O‘zbekchada amakivachchani ko‘pincha «akam» deyishadi. Inglizchada brother — faqat tug‘ishgan aka-uka; xola yoki amakining o‘g‘li — cousin." },
          },
          {
            wrong: "Sardor is my small brother.", right: "Sardor is my younger brother. / my little brother",
            why: { en: "For uka (младший брат) say younger or little brother, not small brother.", ru: "«Младший брат» — younger brother или little brother, но не small brother.", uz: "«Uka» — younger brother yoki little brother, small brother emas." },
          },
          {
            wrong: "My aunt's daughter is my niece.", right: "My aunt's daughter is my cousin.",
            why: { en: "niece = your brother's or sister's daughter. Your aunt's child is your cousin.", ru: "niece — дочь вашего брата или сестры. Ребёнок тёти — cousin.", uz: "niece — aka-uka yoki opa-singlingizning qizi. Xolangiz yoki ammangizning farzandi — cousin." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e1", kind: "match",
          instr: { en: "Match the man with the woman.", ru: "Соедините мужское слово с женским.", uz: "Erkakni bildiruvchi so‘zni ayolni bildiruvchi so‘z bilan moslang." },
          pairs: [
            { en: "father", m: { en: "mother", ru: "mother (мать)", uz: "mother (ona)" } },
            { en: "son", m: { en: "daughter", ru: "daughter (дочь)", uz: "daughter (qiz)" } },
            { en: "husband", m: { en: "wife", ru: "wife (жена)", uz: "wife (xotin)" } },
            { en: "uncle", m: { en: "aunt", ru: "aunt (тётя)", uz: "aunt (amma, xola)" } },
            { en: "nephew", m: { en: "niece", ru: "niece (племянница)", uz: "niece (jiyan qiz)" } },
            { en: "grandfather", m: { en: "grandmother", ru: "grandmother (бабушка)", uz: "grandmother (buvi)" } },
          ],
          hint: { en: "Each man has a woman pair.", ru: "У каждого мужского слова есть женская пара.", uz: "Har bir erkak so‘zining ayol jufti bor." },
          why: { en: "father–mother, son–daughter, husband–wife, uncle–aunt, nephew–niece, grandfather–grandmother.", ru: "father–mother, son–daughter, husband–wife, uncle–aunt, nephew–niece, grandfather–grandmother.", uz: "father–mother, son–daughter, husband–wife, uncle–aunt, nephew–niece, grandfather–grandmother." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "My mother's brother is my ___.",
          options: ["cousin", "uncle", "nephew"], answer: 1,
          wrong: {
            0: { en: "A cousin is your uncle's or aunt's child.", ru: "cousin — ребёнок дяди или тёти.", uz: "cousin — amaki yoki xolaning farzandi." },
            2: { en: "A nephew is your brother's or sister's son.", ru: "nephew — сын брата или сестры.", uz: "nephew — aka-uka yoki opa-singilning o‘g‘li." },
          },
          hint: { en: "Tog‘a in Uzbek.", ru: "Брат мамы — это…", uz: "Onamning akasi — tog‘a." },
          why: { en: "Your mother's or father's brother is your uncle.", ru: "Брат мамы или папы — uncle (дядя).", uz: "Ona yoki otaning aka-ukasi — uncle (tog‘a, amaki)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "My aunt's daughter is my ___.",
          options: ["sister", "niece", "cousin"], answer: 2,
          wrong: {
            0: { en: "Your sister has the same parents as you.", ru: "У сестры те же родители, что и у вас.", uz: "Singlingizning ota-onasi siznikiga o‘xshash." },
            1: { en: "A niece is your brother's or sister's daughter.", ru: "niece — дочь брата или сестры.", uz: "niece — aka-uka yoki opa-singilning qizi." },
          },
          hint: { en: "двоюродная сестра / xolavachcha", ru: "двоюродная сестра", uz: "xolavachcha yoki ammavachcha" },
          why: { en: "The child of your aunt or uncle is your cousin — for boys and girls.", ru: "Ребёнок тёти или дяди — cousin, и для мальчиков, и для девочек.", uz: "Xola, amma, amaki yoki tog‘aning farzandi — cousin, o‘g‘il bo‘lsa ham, qiz bo‘lsa ham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e4", kind: "fill",
          instr: { en: "Write the family word.", ru: "Напишите слово, обозначающее родственника.", uz: "Qarindoshni bildiruvchi so‘zni yozing." },
          prompt: "My father's father is my ___.",
          answer: ["grandfather", "grandpa", "granddad", "grandad"],
          tr: { ru: "Отец моего папы — мой дедушка.", uz: "Otamning otasi — mening bobom." },
          hint: { en: "grand + …", ru: "grand + …", uz: "grand + …" },
          why: { en: "Your father's or mother's father is your grandfather.", ru: "Отец папы или мамы — grandfather (дедушка).", uz: "Ota yoki onaning otasi — grandfather (bobo)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e5", kind: "mc", instr: CHOOSE,
          prompt: "Jasur is 25. I am 18. Jasur is my ___ brother.",
          options: ["younger", "older", "little"], answer: 1,
          wrong: {
            0: { en: "Jasur is 25 — he was born before you.", ru: "Жасуру 25 — он родился раньше вас.", uz: "Jasur 25 yoshda — u sizdan oldin tug‘ilgan." },
            2: { en: "little brother = younger brother (uka).", ru: "little brother — младший брат.", uz: "little brother — uka." },
          },
          hint: { en: "He is aka, not uka.", ru: "Он старше вас.", uz: "U aka, uka emas." },
          why: { en: "Jasur is older than you: my older brother.", ru: "Жасур старше вас: my older brother — мой старший брат.", uz: "Jasur sizdan katta: my older brother — akam." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e6", kind: "fill",
          instr: { en: "Write the family word.", ru: "Напишите слово, обозначающее родственника.", uz: "Qarindoshni bildiruvchi so‘zni yozing." },
          prompt: "My sister's son is my ___.",
          answer: ["nephew"],
          tr: { ru: "Сын моей сестры — мой племянник.", uz: "Opamning o‘g‘li — mening jiyanim." },
          hint: { en: "A boy: n…", ru: "Мальчик: n…", uz: "O‘g‘il bola: n…" },
          why: { en: "Your brother's or sister's son is your nephew; a daughter is your niece.", ru: "Сын брата или сестры — nephew; дочь — niece.", uz: "Aka-uka yoki opa-singilning o‘g‘li — nephew; qizi — niece." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e7", kind: "fix", instr: FIX,
          sentence: "Lola is married with a doctor.", at: 3, answer: ["to"],
          hint: { en: "Which preposition goes with married?", ru: "Какой предлог идёт с married?", uz: "married bilan qaysi predlog keladi?" },
          why: { en: "We say married to someone: Lola is married to a doctor.", ru: "Говорим married to: Lola is married to a doctor.", uz: "married to deyiladi: Lola is married to a doctor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e8", kind: "fix", instr: FIX,
          sentence: "My uncle has got two childs.", at: 5, answer: ["children"],
          hint: { en: "Irregular plural.", ru: "Неправильное множественное число.", uz: "Noqonuniy ko‘plik." },
          why: { en: "child → children: My uncle has got two children.", ru: "child → children: My uncle has got two children.", uz: "child → children: My uncle has got two children." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which words are only for women?",
          options: ["aunt", "nephew", "niece", "cousin", "wife"], answer: [0, 2, 4],
          hint: { en: "cousin is for both.", ru: "cousin — для обоих.", uz: "cousin — ikkalasi uchun." },
          why: { en: "aunt, niece and wife are women. nephew is a man; cousin can be a man or a woman.", ru: "aunt, niece и wife — женщины. nephew — мужчина; cousin — и мужчина, и женщина.", uz: "aunt, niece va wife — ayollar. nephew — erkak; cousin — erkak ham, ayol ham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e10", kind: "order", instr: ORDER,
          words: ["My", "uncle", "has", "got", "three", "children"], extra: ["have"],
          tr: { ru: "У моего дяди трое детей.", uz: "Amakimning uchta farzandi bor." },
          hint: { en: "My uncle = he. One word is extra.", ru: "My uncle = he. Одно слово лишнее.", uz: "My uncle = he. Bitta so‘z ortiqcha." },
          why: { en: "My uncle has got three children. have is extra — uncle is he.", ru: "My uncle has got three children. have лишнее — uncle = he.", uz: "My uncle has got three children. have ortiqcha — uncle = he." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e11", kind: "mc",
          instr: { en: "Read “My big family” and choose the answer.", ru: "Прочитайте текст «My big family» и выберите ответ.", uz: "“My big family” matnini o‘qing va javobni tanlang." },
          prompt: "Who is Nodira?",
          options: ["Dilnoza's sister", "Jasur's wife", "Dilnoza's aunt"], answer: 1,
          hint: { en: "Find the sentence with Nodira.", ru: "Найдите предложение с именем Нодира.", uz: "Nodira ismi bor gapni toping." },
          why: { en: "His wife's name is Nodira — his = Jasur's.", ru: "His wife's name is Nodira — his = Жасура, то есть Нодира — жена Жасура.", uz: "His wife's name is Nodira — his = Jasurning, ya’ni Nodira — Jasurning rafiqasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e12", kind: "mc",
          instr: { en: "Read “My big family” and choose the answer.", ru: "Прочитайте текст «My big family» и выберите ответ.", uz: "“My big family” matnini o‘qing va javobni tanlang." },
          prompt: "Bobur is Dilnoza's ___.",
          options: ["brother", "nephew", "cousin"], answer: 2,
          hint: { en: "Bobur's mother is Dilnoza's aunt.", ru: "Мама Бобура — тётя Дильнозы.", uz: "Boburning onasi — Dilnozaning xolasi." },
          why: { en: "Bobur is Aunt Gulnora's son, so he is Dilnoza's cousin.", ru: "Бобур — сын тёти Гульноры, значит он cousin Дильнозы.", uz: "Bobur — Gulnora xolaning o‘g‘li, demak u Dilnozaning cousin i (xolavachchasi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e13", kind: "multi",
          instr: { en: "Read “My big family” and choose all the true sentences.", ru: "Прочитайте «My big family» и выберите все верные предложения.", uz: "“My big family” ni o‘qing va barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["Dilnoza has got a younger sister.", "Jasur is single.", "Aunt Zarina is married.", "Dilnoza's grandparents live with her family.", "Jasur's children are twins."], answer: [0, 3, 4],
          hint: { en: "Check Jasur and Aunt Zarina again.", ru: "Перечитайте, что сказано о Жасуре и тёте Зарине.", uz: "Jasur va Zarina xola haqidagi gaplarni qayta o‘qing." },
          why: { en: "Jasur is married, and Aunt Zarina is single. The other three sentences are true.", ru: "Жасур женат, а тётя Зарина не замужем. Остальные три предложения верны.", uz: "Jasur uylangan, Zarina xola esa turmush qurmagan. Qolgan uchta gap to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e14", kind: "fill",
          instr: { en: "Complete the sentence about the text.", ru: "Дополните предложение по тексту.", uz: "Matn asosida gapni to‘ldiring." },
          prompt: "Jasur's son is Dilnoza's nephew, and his daughter is her ___.",
          answer: ["niece"],
          tr: { ru: "Сын Жасура — племянник Дильнозы, а его дочь — её племянница.", uz: "Jasurning o‘g‘li — Dilnozaning jiyani, qizi ham uning jiyani." },
          hint: { en: "nephew → ? (for a girl)", ru: "nephew → ? (для девочки)", uz: "nephew → ? (qiz uchun)" },
          why: { en: "A brother's daughter is your niece.", ru: "Дочь брата — niece (племянница).", uz: "Akaning qizi — niece (jiyan qiz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e15", kind: "listen", instr: LISTEN,
          say: "This is my cousin Kamila. Her mother is my aunt. Kamila hasn't got any brothers or sisters.",
          prompt: "What is true about Kamila?",
          options: ["She's an only child.", "She's got a twin sister.", "She's the speaker's sister."], answer: 0,
          wrong: {
            1: { en: "She hasn't got any brothers or sisters.", ru: "У неё нет ни братьев, ни сестёр.", uz: "Uning aka-ukasi ham, opa-singlisi ham yo‘q." },
            2: { en: "Kamila is the speaker's cousin.", ru: "Камила — двоюродная сестра говорящего.", uz: "Kamila — so‘zlovchining xolavachchasi (cousin)." },
          },
          hint: { en: "No brothers or sisters = ?", ru: "Нет братьев и сестёр = ?", uz: "Aka-uka va opa-singil yo‘q = ?" },
          why: { en: "No brothers or sisters means she is an only child.", ru: "Нет братьев и сестёр — значит, она единственный ребёнок (an only child).", uz: "Aka-uka va opa-singlisi yo‘q — demak, u yolg‘iz farzand (an only child)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-family-words-e16", kind: "dict", instr: DICT,
          say: "My aunt is married to a doctor.",
          answer: ["My aunt is married to a doctor."],
          hint: { en: "Seven words. married + to.", ru: "Семь слов. married + to.", uz: "Yetti so‘z. married + to." },
          why: { en: "My aunt is married to a doctor. — remember married to.", ru: "My aunt is married to a doctor — моя тётя замужем за врачом. Запомните: married to.", uz: "My aunt is married to a doctor — xolam shifokorga turmushga chiqqan. Esda tuting: married to." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say the sentences again about your own family.",
          ru: "Послушайте и повторите. Затем скажите эти предложения о своей семье.",
          uz: "Tinglang va takrorlang. Keyin bu gaplarni o‘z oilangiz haqida ayting.",
        },
        lines: [
          { voice: "f", text: "I've got an older brother and two younger sisters.", tr: { ru: "У меня есть старший брат и две младшие сестры.", uz: "Mening akam va ikkita singlim bor." } },
          { voice: "m", text: "My uncle is married to a teacher.", tr: { ru: "Мой дядя женат на учительнице.", uz: "Amakim o‘qituvchiga uylangan." } },
          { voice: "f2", text: "My cousins live in Moscow.", tr: { ru: "Мои двоюродные братья и сёстры живут в Москве.", uz: "Amakivachchalarim Moskvada yashaydi." } },
          { voice: "m2", text: "My niece and nephew are twins.", tr: { ru: "Мои племянница и племянник — близнецы.", uz: "Jiyanlarim egizak." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your family: your parents, older or younger brothers and sisters, and one uncle, aunt or cousin. Who is married?",
          ru: "Напишите о своей семье: родители, старшие или младшие братья и сёстры, а также один дядя, тётя или двоюродный брат/сестра. Кто из них женат или замужем?",
          uz: "Oilangiz haqida yozing: ota-onangiz, aka-uka va opa-singillaringiz hamda bitta amaki, xola yoki amakivachchangiz. Kim uylangan yoki turmushga chiqqan?",
        },
        tips: [
          { en: "aka = older brother, singil = younger sister.", ru: "старший брат = older brother, младшая сестра = younger sister.", uz: "aka = older brother, singil = younger sister." },
          { en: "married to, not married with.", ru: "married to, а не married with.", uz: "married to, married with emas." },
          { en: "cousin is one word for двоюродный брат and сестра.", ru: "cousin — одно слово для двоюродного брата и сестры.", uz: "cousin — amakivachcha, xolavachcha uchun bitta so‘z." },
        ],
        model: "There are five people in my family. My parents are doctors. I've got an older sister, Aziza, and a younger brother, Sardor. Aziza is married to a teacher, and they've got a little son, so I've got a nephew. My aunt Lola lives in Moscow. Her daughter Nigora is my favourite cousin.",
        modelTr: {
          ru: "В моей семье пять человек. Мои родители — врачи. У меня есть старшая сестра Азиза и младший брат Сардор. Азиза замужем за учителем, у них маленький сын, так что у меня есть племянник. Моя тётя Лола живёт в Москве. Её дочь Нигора — моя любимая двоюродная сестра.",
          uz: "Oilamizda besh kishi bor. Ota-onam shifokor. Mening opam Aziza va ukam Sardor bor. Aziza o‘qituvchiga turmushga chiqqan, ularning kichkina o‘g‘li bor, demak mening jiyanim bor. Xolam Lola Moskvada yashaydi. Uning qizi Nigora — eng yaxshi ko‘rgan xolavachcham.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-family-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Your father's sister is your ___.",
        options: ["aunt", "niece", "cousin"], answer: 0,
        hint: { en: "amma in Uzbek.", ru: "Сестра папы — это…", uz: "Otaning opa-singlisi — amma." },
        why: { en: "The sister of your mother or father is your aunt.", ru: "Сестра мамы или папы — aunt (тётя).", uz: "Ona yoki otaning opa-singlisi — aunt (amma, xola)." },
      },
      {
        id: "a1-family-words-q2", kind: "mc", instr: CHOOSE,
        prompt: "Ali and Vali have the same mother and the same birthday. They are ___.",
        options: ["twins", "cousins", "uncles"], answer: 0,
        hint: { en: "Born on the same day.", ru: "Родились в один день.", uz: "Bir kunda tug‘ilgan." },
        why: { en: "Two children of one mother born on the same day are twins.", ru: "Двое детей одной мамы, рождённые в один день, — twins (близнецы).", uz: "Bir onadan bir kunda tug‘ilgan ikki bola — twins (egizaklar)." },
      },
      {
        id: "a1-family-words-q3", kind: "fill",
        instr: { en: "Write the family word.", ru: "Напишите слово, обозначающее родственника.", uz: "Qarindoshni bildiruvchi so‘zni yozing." },
        prompt: "My uncle's children are my ___.",
        answer: ["cousins"],
        tr: { ru: "Дети моего дяди — мои двоюродные братья и сёстры.", uz: "Amakimning farzandlari — mening amakivachchalarim." },
        hint: { en: "Plural: more than one.", ru: "Множественное число.", uz: "Ko‘plik shakli." },
        why: { en: "The children of your uncle or aunt are your cousins.", ru: "Дети дяди или тёти — cousins.", uz: "Amaki yoki xolaning farzandlari — cousins." },
      },
      {
        id: "a1-family-words-q4", kind: "fix", instr: FIX,
        sentence: "My aunt's son is my nephew.", at: 5, answer: ["cousin"],
        hint: { en: "nephew = your brother's or sister's son.", ru: "nephew — сын брата или сестры.", uz: "nephew — aka-uka yoki opa-singilning o‘g‘li." },
        why: { en: "Your aunt's son is your cousin.", ru: "Сын тёти — cousin (двоюродный брат).", uz: "Xola yoki ammaning o‘g‘li — cousin." },
      },
      {
        id: "a1-family-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "I haven't got any brothers or sisters. I'm ___.",
        options: ["an only child", "single", "a twin"], answer: 0,
        hint: { en: "single is about marriage.", ru: "single — это о браке.", uz: "single — turmush haqida." },
        why: { en: "No brothers or sisters = an only child. single means not married.", ru: "Нет братьев и сестёр = an only child. single — «не женат / не замужем».", uz: "Aka-uka, opa-singil yo‘q = an only child. single — «turmush qurmagan»." },
      },
    ],
  },
  {
    id: "a1-describe", level: "a1", unit: "a1-u2", title: "Describing people",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to describe how people look and what they are like, and understand the difference between What does he look like? and What is he like?",
      ru: "Вы сможете описать внешность и характер человека и поймёте разницу между What does he look like? и What is he like?",
      uz: "Siz odamlarning tashqi ko‘rinishi va fe’l-atvorini tasvirlay olasiz hamda What does he look like? va What is he like? savollarining farqini tushunasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "He is tall. She has got curly hair.", ru: "He is tall. She has got curly hair.", uz: "He is tall. She has got curly hair." },
        body: {
          en: "Use be + adjective for height, age and body: He is tall. She is young. My uncle is slim. Use have got for hair, eyes and a beard: She has got curly hair and blue eyes. He has got a beard. For glasses say He wears glasses or He has got glasses. Adjectives never change in English: blue eyes, tall women — no -s on the adjective. Hair is one thing (uncountable): long hair, NOT long hairs.",
          ru: "Для роста, возраста и фигуры используйте be + прилагательное: He is tall — он высокий. She is young. My uncle is slim — мой дядя стройный. Для волос, глаз и бороды — have got: She has got curly hair and blue eyes — у неё кудрявые волосы и голубые глаза. He has got a beard. Про очки: He wears glasses или He has got glasses. Прилагательные в английском не изменяются: blue eyes, tall women — без -s. Hair — неисчисляемое существительное: long hair, а НЕ long hairs (хотя по-русски «волосы» во множественном числе).",
          uz: "Bo‘y, yosh va gavda uchun be + sifat ishlatiladi: He is tall — u baland bo‘yli. She is young. My uncle is slim — amakim ozg‘in. Soch, ko‘z va soqol uchun have got: She has got curly hair and blue eyes — uning sochi jingalak, ko‘zlari ko‘k. He has got a beard. Ko‘zoynak uchun: He wears glasses yoki He has got glasses. Inglizchada sifatlar o‘zgarmaydi: blue eyes, tall women — sifatga -s qo‘shilmaydi. Hair — sanalmaydigan ot, xuddi o‘zbekcha «soch» kabi: long hair, long hairs emas.",
        },
        rules: [
          { en: "be + tall / short · young / old · slim", ru: "be + tall / short (высокий / низкий) · young / old · slim (стройный)", uz: "be + tall / short (baland / past bo‘yli) · young / old · slim (ozg‘in)" },
          { en: "have got + long / short hair · curly / straight hair · blue / brown eyes · a beard", ru: "have got + long / short hair · curly / straight hair (кудрявые / прямые) · blue / brown eyes · a beard", uz: "have got + long / short hair · curly / straight hair (jingalak / tekis) · blue / brown eyes · a beard" },
          { en: "glasses: She wears glasses. / She's got glasses.", ru: "очки: She wears glasses. / She's got glasses.", uz: "ko‘zoynak: She wears glasses. / She's got glasses." },
          { en: "No -s on adjectives, no -s on hair: blue eyes, long hair.", ru: "Без -s у прилагательных и у hair: blue eyes, long hair.", uz: "Sifatlarga va hair ga -s qo‘shilmaydi: blue eyes, long hair." },
        ],
        pattern: "person + be + adjective · person + have / has got + adjective + noun",
      },
      {
        t: "explain",
        head: { en: "What does he look like? or What is he like?", ru: "What does he look like? или What is he like?", uz: "What does he look like? yoki What is he like?" },
        body: {
          en: "These two questions look similar but ask different things. What does he look like? asks about appearance: He's tall with short dark hair. What is he like? asks about character: He's kind and funny. How is he? asks about health: He's fine, thanks. In What is he like?, like is not the verb “to like”, so don't answer He likes football.",
          ru: "Эти вопросы похожи, но спрашивают о разном. What does he look like? — как он выглядит? (внешность): He's tall with short dark hair. What is he like? — какой он? (характер): He's kind and funny. How is he? — как он? (здоровье, дела): He's fine, thanks. В вопросе What is he like? слово like — не глагол «нравиться», поэтому не отвечайте He likes football.",
          uz: "Bu savollar o‘xshash, lekin har xil narsani so‘raydi. What does he look like? — u qanday ko‘rinishda? (tashqi ko‘rinish): He's tall with short dark hair. What is he like? — u qanday odam? (fe’l-atvor): He's kind and funny. How is he? — u qalay? (sog‘lig‘i, ahvoli): He's fine, thanks. What is he like? savolidagi like — «yoqtirmoq» fe’li emas, shuning uchun He likes football deb javob bermang.",
        },
        rules: [
          { en: "What does she look like? → She's slim. She's got long hair. (appearance)", ru: "What does she look like? → She's slim. She's got long hair. (внешность)", uz: "What does she look like? → She's slim. She's got long hair. (tashqi ko‘rinish)" },
          { en: "What is she like? → She's friendly and kind. (character)", ru: "What is she like? → She's friendly and kind. (характер)", uz: "What is she like? → She's friendly and kind. (fe’l-atvor)" },
          { en: "How is she? → She's fine. (health)", ru: "How is she? → She's fine. (самочувствие)", uz: "How is she? → She's fine. (ahvoli)" },
        ],
        pattern: "look like = appearance · be like = character · How is…? = health",
      },
      {
        t: "explain",
        head: { en: "Two adjectives: long black hair", ru: "Два прилагательных: long black hair", uz: "Ikki sifat: long black hair" },
        body: {
          en: "With two adjectives before a noun, use this order: size or length → shape or style → colour. So: long black hair, short curly hair, big brown eyes. Opinion words (nice, beautiful) go first: beautiful long hair. We usually don't put and between two adjectives before a noun: long black hair.",
          ru: "Если перед существительным два прилагательных, порядок такой: размер или длина → форма или вид → цвет. Поэтому: long black hair, short curly hair, big brown eyes. Слова-оценки (nice, beautiful) идут первыми: beautiful long hair. Обычно между двумя прилагательными перед существительным and не ставится: long black hair.",
          uz: "Ot oldida ikkita sifat bo‘lsa, tartib shunday: o‘lcham yoki uzunlik → shakl yoki ko‘rinish → rang. Shuning uchun: long black hair, short curly hair, big brown eyes. Baho bildiruvchi so‘zlar (nice, beautiful) birinchi keladi: beautiful long hair. Odatda ot oldidagi ikki sifat orasiga and qo‘yilmaydi: long black hair.",
        },
        rules: [
          { en: "size / length → shape / style → colour + noun", ru: "размер / длина → форма / вид → цвет + существительное", uz: "o‘lcham / uzunlik → shakl / ko‘rinish → rang + ot" },
          { en: "long straight hair · short dark hair · big blue eyes", ru: "long straight hair · short dark hair · big blue eyes", uz: "long straight hair · short dark hair · big blue eyes" },
        ],
        pattern: "long → curly → black + hair",
      },
      {
        t: "examples",
        items: [
          { en: "My brother is tall and slim.", tr: { ru: "Мой брат высокий и стройный.", uz: "Akam baland bo‘yli va ozg‘in." }, hl: "tall and slim" },
          { en: "Madina has got long straight hair.", tr: { ru: "У Мадины длинные прямые волосы.", uz: "Madinaning sochi uzun va tekis." }, hl: "long straight hair" },
          {
            en: "Olga has got big blue eyes.", tr: { ru: "У Ольги большие голубые глаза.", uz: "Olganing ko‘zlari katta va ko‘k." }, hl: "big blue eyes",
            note: { en: "Size first, then colour.", ru: "Сначала размер, потом цвет.", uz: "Avval o‘lcham, keyin rang." },
          },
          { en: "My grandfather has got a white beard.", tr: { ru: "У моего дедушки белая борода.", uz: "Bobomning oq soqoli bor." }, hl: "a white beard" },
          { en: "Our teacher wears glasses.", tr: { ru: "Наш учитель носит очки.", uz: "O‘qituvchimiz ko‘zoynak taqadi." }, hl: "wears glasses" },
          { en: "Timur is short with curly hair.", tr: { ru: "Тимур невысокий, с кудрявыми волосами.", uz: "Temur past bo‘yli, sochi jingalak." }, hl: "short with curly hair" },
          {
            en: "What does your sister look like? — She's tall with dark hair.", tr: { ru: "Как выглядит твоя сестра? — Она высокая, с тёмными волосами.", uz: "Opang qanday ko‘rinishda? — U baland bo‘yli, sochi qora." }, hl: "look like",
            note: { en: "look like = appearance.", ru: "look like — о внешности.", uz: "look like — tashqi ko‘rinish haqida." },
          },
          {
            en: "What is your sister like? — She's kind and funny.", tr: { ru: "Какая твоя сестра? — Она добрая и весёлая.", uz: "Opang qanday odam? — U mehribon va quvnoq." }, hl: "What is your sister like",
            note: { en: "be like = character.", ru: "be like — о характере.", uz: "be like — fe’l-atvor haqida." },
          },
          { en: "My cousin is very friendly.", tr: { ru: "Мой двоюродный брат очень дружелюбный.", uz: "Amakivachcham juda xushmuomala." }, hl: "friendly" },
          { en: "Sara is a bit shy, but she's very kind.", tr: { ru: "Сара немного стеснительная, но очень добрая.", uz: "Sara biroz uyatchan, lekin juda mehribon." }, hl: "shy" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "tall", ipa: "/tɔːl/", pos: "adjective", def: { en: "high, bigger than most people from head to feet", ru: "высокий ростом", uz: "bo‘yi baland" }, tr: { ru: "высокий", uz: "baland bo‘yli" }, ex: "My father is very tall.", exTr: { ru: "Мой папа очень высокий.", uz: "Dadam juda baland bo‘yli." } },
          { w: "short", ipa: "/ʃɔːt/", pos: "adjective", def: { en: "not tall; also not long (short hair)", ru: "невысокий; также короткий (short hair)", uz: "past bo‘yli; shuningdek kalta (short hair)" }, tr: { ru: "низкий; короткий", uz: "past; kalta" }, ex: "She is short and she has got short hair.", exTr: { ru: "Она невысокая, у неё короткие волосы.", uz: "U past bo‘yli va sochi kalta." } },
          { w: "young", ipa: "/jʌŋ/", pos: "adjective", def: { en: "not old; in the early part of life", ru: "не старый, молодой", uz: "qari emas, yosh" }, tr: { ru: "молодой", uz: "yosh" }, ex: "Our aunt is young.", exTr: { ru: "Наша тётя молодая.", uz: "Xolamiz yosh." } },
          { w: "old", ipa: "/əʊld/", pos: "adjective", def: { en: "having lived a long time", ru: "проживший много лет", uz: "ko‘p yil yashagan" }, tr: { ru: "старый, пожилой", uz: "keksa, qari" }, ex: "My grandmother is old but very active.", exTr: { ru: "Моя бабушка пожилая, но очень активная.", uz: "Buvim keksa, lekin juda harakatchan." } },
          { w: "slim", ipa: "/slɪm/", pos: "adjective", def: { en: "thin in a nice way", ru: "худой в хорошем смысле, стройный", uz: "yaxshi ma’noda ozg‘in, qomatli" }, tr: { ru: "стройный", uz: "qomatli, ozg‘in" }, ex: "Dilnoza is tall and slim.", exTr: { ru: "Дильноза высокая и стройная.", uz: "Dilnoza baland bo‘yli va qomatli." } },
          { w: "curly", ipa: "/ˈkɜː.li/", pos: "adjective", def: { en: "(hair) with a lot of small circles", ru: "(о волосах) вьющиеся, в завитках", uz: "(soch) jingalak" }, tr: { ru: "кудрявый", uz: "jingalak" }, ex: "The baby has got curly hair.", exTr: { ru: "У малыша кудрявые волосы.", uz: "Chaqaloqning sochi jingalak." } },
          { w: "straight", ipa: "/streɪt/", pos: "adjective", def: { en: "(hair) not curly", ru: "(о волосах) не вьющиеся, прямые", uz: "(soch) jingalak emas, tekis" }, tr: { ru: "прямой", uz: "tekis, to‘g‘ri" }, ex: "Anna has got long straight hair.", exTr: { ru: "У Анны длинные прямые волосы.", uz: "Annaning sochi uzun va tekis." } },
          { w: "dark", ipa: "/dɑːk/", pos: "adjective", def: { en: "(hair) black or dark brown", ru: "(о волосах) чёрные или тёмно-каштановые", uz: "(soch) qora yoki to‘q jigarrang" }, tr: { ru: "тёмный", uz: "qora, to‘q" }, ex: "He has got short dark hair.", exTr: { ru: "У него короткие тёмные волосы.", uz: "Uning sochi kalta va qora." } },
          { w: "fair", ipa: "/feə/", pos: "adjective", def: { en: "(hair) light, yellow", ru: "(о волосах) светлые", uz: "(soch) och rangli, sariq" }, tr: { ru: "светлый", uz: "sariq, och" }, ex: "Tom has got fair hair.", exTr: { ru: "У Тома светлые волосы.", uz: "Tomning sochi sariq." } },
          { w: "beard", ipa: "/bɪəd/", pos: "noun", def: { en: "hair on a man's face, under the mouth", ru: "волосы на лице мужчины, на подбородке", uz: "erkakning yuzidagi, iyagidagi soch" }, tr: { ru: "борода", uz: "soqol" }, ex: "My uncle has got a black beard.", exTr: { ru: "У моего дяди чёрная борода.", uz: "Amakimning qora soqoli bor." } },
          { w: "glasses", ipa: "/ˈɡlɑː.sɪz/", pos: "noun", def: { en: "two pieces of glass you wear to see better", ru: "то, что носят на глазах, чтобы лучше видеть", uz: "yaxshiroq ko‘rish uchun taqiladigan narsa" }, tr: { ru: "очки", uz: "ko‘zoynak" }, ex: "My grandmother wears glasses.", exTr: { ru: "Моя бабушка носит очки.", uz: "Buvim ko‘zoynak taqadi." } },
          { w: "friendly", ipa: "/ˈfrend.li/", pos: "adjective", def: { en: "nice to other people, easy to talk to", ru: "приятный в общении, легко заводит друзей", uz: "boshqalarga yoqimli, gaplashish oson" }, tr: { ru: "дружелюбный", uz: "xushmuomala, do‘stona" }, ex: "Our neighbours are very friendly.", exTr: { ru: "Наши соседи очень дружелюбные.", uz: "Qo‘shnilarimiz juda xushmuomala." } },
          { w: "kind", ipa: "/kaɪnd/", pos: "adjective", def: { en: "good to other people, likes to help", ru: "хорошо относится к людям, любит помогать", uz: "boshqalarga yaxshilik qiladi, yordam berishni yoqtiradi" }, tr: { ru: "добрый", uz: "mehribon" }, ex: "My aunt is very kind.", exTr: { ru: "Моя тётя очень добрая.", uz: "Xolam juda mehribon." } },
          { w: "funny", ipa: "/ˈfʌn.i/", pos: "adjective", def: { en: "makes people laugh", ru: "смешит людей", uz: "odamlarni kuldiradi" }, tr: { ru: "смешной, весёлый", uz: "kulgili, quvnoq" }, ex: "My little brother is really funny.", exTr: { ru: "Мой младший брат очень смешной.", uz: "Ukam juda kulgili." } },
          { w: "shy", ipa: "/ʃaɪ/", pos: "adjective", def: { en: "quiet and a bit afraid to talk to new people", ru: "тихий, стесняется новых людей", uz: "jim, yangi odamlar bilan gaplashishga tortinadi" }, tr: { ru: "застенчивый", uz: "uyatchan" }, ex: "Kamila is shy at first.", exTr: { ru: "Сначала Камила стесняется.", uz: "Kamila avvaliga tortinadi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Your cousin arrives today, right? What does he look like?", tr: { ru: "Твой двоюродный брат сегодня приезжает, да? Как он выглядит?", uz: "Amakivachchang bugun keladi, shundaymi? U qanday ko‘rinishda?" } },
          { who: "Timur", voice: "m", text: "He's tall and slim. He's got short dark hair, and he wears glasses.", tr: { ru: "Он высокий и стройный. У него короткие тёмные волосы, и он носит очки.", uz: "U baland bo‘yli va qomatli. Sochi kalta va qora, ko‘zoynak taqadi." } },
          { who: "Olga", voice: "f", text: "Has he got a beard?", tr: { ru: "У него есть борода?", uz: "Soqoli bormi?" } },
          { who: "Timur", voice: "m", text: "No, he hasn't. He's only nineteen!", tr: { ru: "Нет. Ему всего девятнадцать!", uz: "Yo‘q. U endi o‘n to‘qqiz yoshda!" } },
          { who: "Olga", voice: "f", text: "And what's he like?", tr: { ru: "А какой он по характеру?", uz: "Fe’l-atvori qanday?" } },
          { who: "Timur", voice: "m", text: "He's really friendly and funny. You'll like him.", tr: { ru: "Он очень дружелюбный и весёлый. Он тебе понравится.", uz: "U juda xushmuomala va quvnoq. Senga yoqadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She has got long black hairs.", right: "She has got long black hair.",
            why: { en: "hair on your head is uncountable: no -s. (Russian волосы is plural, but English hair is not.)", ru: "hair (волосы на голове) — неисчисляемое, без -s, хотя по-русски «волосы» во множественном числе.", uz: "hair (boshdagi soch) — sanalmaydigan ot, -s qo‘shilmaydi. O‘zbekcha «soch» kabi." },
          },
          {
            wrong: "He has got blues eyes.", right: "He has got blue eyes.",
            why: { en: "Adjectives never take -s in English.", ru: "Прилагательные в английском не получают -s.", uz: "Inglizchada sifatlar -s olmaydi." },
          },
          {
            wrong: "My father is a beard.", right: "My father has got a beard.",
            why: { en: "Hair, eyes and beards go with have got, not be.", ru: "Волосы, глаза, борода — с have got, а не с be. «У папы борода» = My father has got a beard.", uz: "Soch, ko‘z, soqol — be bilan emas, have got bilan. «Dadamning soqoli bor» = My father has got a beard." },
          },
          {
            wrong: "What is he look like?", right: "What does he look like?",
            why: { en: "look is a normal verb, so the question needs does.", ru: "look — обычный глагол, поэтому в вопросе нужно does.", uz: "look — oddiy fe’l, shuning uchun savolda does kerak." },
          },
          {
            wrong: "What is she like? — She likes music.", right: "What is she like? — She's kind and funny.",
            why: { en: "What is she like? asks about character, not about things she likes.", ru: "What is she like? — вопрос о характере, а не о том, что ей нравится.", uz: "What is she like? — fe’l-atvor haqida savol, u nimani yoqtirishi haqida emas." },
          },
          {
            wrong: "She has got black long hair.", right: "She has got long black hair.",
            why: { en: "Length comes before colour: long black hair.", ru: "Длина идёт перед цветом: long black hair.", uz: "Uzunlik rangdan oldin keladi: long black hair." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e1", kind: "mc", instr: CHOOSE,
          prompt: "What does she look like?",
          options: ["She's kind.", "She's tall with long hair.", "She likes tea."], answer: 1,
          wrong: {
            0: { en: "kind is character. This question asks about appearance.", ru: "kind — это характер. А вопрос о внешности.", uz: "kind — fe’l-atvor. Savol esa tashqi ko‘rinish haqida." },
            2: { en: "The question is not about what she likes.", ru: "Вопрос не о том, что ей нравится.", uz: "Savol u nimani yoqtirishi haqida emas." },
          },
          hint: { en: "look like = how she looks.", ru: "look like — как она выглядит.", uz: "look like — qanday ko‘rinishda." },
          why: { en: "What does she look like? asks about appearance: She's tall with long hair.", ru: "What does she look like? — о внешности: She's tall with long hair.", uz: "What does she look like? — tashqi ko‘rinish haqida: She's tall with long hair." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e2", kind: "mc", instr: CHOOSE,
          prompt: "What is your teacher like?",
          options: ["He's friendly and funny.", "He's got a beard.", "He likes books."], answer: 0,
          wrong: {
            1: { en: "A beard is appearance. be like asks about character.", ru: "Борода — это внешность. be like спрашивает о характере.", uz: "Soqol — tashqi ko‘rinish. be like fe’l-atvor haqida so‘raydi." },
            2: { en: "like here is not the verb “to like”.", ru: "like здесь — не глагол «нравиться».", uz: "Bu yerda like — «yoqtirmoq» fe’li emas." },
          },
          hint: { en: "be like = character.", ru: "be like — характер.", uz: "be like — fe’l-atvor." },
          why: { en: "What is he like? = What kind of person is he? → He's friendly and funny.", ru: "What is he like? = Какой он человек? → He's friendly and funny.", uz: "What is he like? = U qanday odam? → He's friendly and funny." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e3", kind: "match",
          instr: { en: "Match the opposites.", ru: "Соедините антонимы.", uz: "Qarama-qarshi ma’noli so‘zlarni moslang." },
          pairs: [
            { en: "tall", m: { en: "short", ru: "short (низкий)", uz: "short (past bo‘yli)" } },
            { en: "young", m: { en: "old", ru: "old (старый)", uz: "old (keksa)" } },
            { en: "curly", m: { en: "straight", ru: "straight (прямые)", uz: "straight (tekis)" } },
            { en: "dark", m: { en: "fair", ru: "fair (светлые)", uz: "fair (sariq)" } },
            { en: "friendly", m: { en: "unfriendly", ru: "unfriendly (недружелюбный)", uz: "unfriendly (do‘stona emas)" } },
          ],
          hint: { en: "Think of hair for curly and dark.", ru: "Для curly и dark подумайте о волосах.", uz: "curly va dark uchun soch haqida o‘ylang." },
          why: { en: "tall ↔ short · young ↔ old · curly ↔ straight · dark ↔ fair · friendly ↔ unfriendly.", ru: "tall ↔ short · young ↔ old · curly ↔ straight · dark ↔ fair · friendly ↔ unfriendly.", uz: "tall ↔ short · young ↔ old · curly ↔ straight · dark ↔ fair · friendly ↔ unfriendly." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e4", kind: "fill",
          instr: { en: "Write is or has got.", ru: "Впишите is или has got.", uz: "is yoki has got ni yozing." },
          prompt: "My grandfather ___ a white beard.",
          answer: ["has got", "has"],
          tr: { ru: "У моего дедушки белая борода.", uz: "Bobomning oq soqoli bor." },
          hint: { en: "A beard is something you have.", ru: "Борода — это то, что «есть у» человека.", uz: "Soqol — odamda «bor» narsa." },
          why: { en: "Beards, hair and eyes go with have got: My grandfather has got a white beard.", ru: "Борода, волосы, глаза — с have got: My grandfather has got a white beard.", uz: "Soqol, soch, ko‘z — have got bilan: My grandfather has got a white beard." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e5", kind: "fill",
          instr: { en: "Write is or has got.", ru: "Впишите is или has got.", uz: "is yoki has got ni yozing." },
          prompt: "Olga ___ tall and slim.",
          answer: ["is"],
          tr: { ru: "Ольга высокая и стройная.", uz: "Olga baland bo‘yli va qomatli." },
          hint: { en: "tall and slim are adjectives with no noun after them.", ru: "tall и slim — прилагательные, после них нет существительного.", uz: "tall va slim — sifatlar, ulardan keyin ot yo‘q." },
          why: { en: "Height and body: be + adjective → Olga is tall and slim.", ru: "Рост и фигура: be + прилагательное → Olga is tall and slim.", uz: "Bo‘y va gavda: be + sifat → Olga is tall and slim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e6", kind: "order", instr: ORDER,
          words: ["She", "has", "got", "long", "curly", "hair"], extra: ["hairs"],
          tr: { ru: "У неё длинные кудрявые волосы.", uz: "Uning sochi uzun va jingalak." },
          hint: { en: "Length → style → hair. One word is extra.", ru: "Длина → вид → hair. Одно слово лишнее.", uz: "Uzunlik → ko‘rinish → hair. Bitta so‘z ortiqcha." },
          why: { en: "She has got long curly hair. hairs is wrong — hair has no -s.", ru: "She has got long curly hair. hairs — ошибка: hair без -s.", uz: "She has got long curly hair. hairs — xato: hair -s olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e7", kind: "mc", instr: CHOOSE,
          prompt: "He has got ___ eyes.",
          options: ["blue big", "big blue", "bigs blue"], answer: 1,
          wrong: {
            0: { en: "Colour comes last, just before the noun.", ru: "Цвет идёт последним, прямо перед существительным.", uz: "Rang oxirida, otdan darhol oldin keladi." },
            2: { en: "Adjectives never take -s.", ru: "Прилагательные не получают -s.", uz: "Sifatlar -s olmaydi." },
          },
          hint: { en: "Size → colour.", ru: "Размер → цвет.", uz: "O‘lcham → rang." },
          why: { en: "Size before colour: big blue eyes.", ru: "Размер перед цветом: big blue eyes.", uz: "O‘lcham rangdan oldin: big blue eyes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e8", kind: "fix", instr: FIX,
          sentence: "She has got blues eyes.", at: 3, answer: ["blue"],
          hint: { en: "Check the adjective.", ru: "Проверьте прилагательное.", uz: "Sifatni tekshiring." },
          why: { en: "Adjectives don't change for plural: blue eyes.", ru: "Прилагательные не изменяются по числам: blue eyes.", uz: "Sifatlar ko‘plikda o‘zgarmaydi: blue eyes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e9", kind: "fix", instr: FIX,
          sentence: "My father is got a beard.", at: 2, answer: ["has"],
          hint: { en: "has got, not is got.", ru: "has got, а не is got.", uz: "is got emas, has got." },
          why: { en: "A beard is something he has: My father has got a beard.", ru: "Борода «есть у» папы: My father has got a beard.", uz: "Soqol dadamda «bor»: My father has got a beard." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["She has got long black hair.", "He wears glasses.", "My brother is tall and slim.", "She has got black long hair.", "He has got a long hair."], answer: [0, 1, 2],
          hint: { en: "Check the adjective order and the word hair.", ru: "Проверьте порядок прилагательных и слово hair.", uz: "Sifatlar tartibi va hair so‘zini tekshiring." },
          why: {
            en: "The first three are correct. black long hair → long black hair (length before colour). a long hair = one single hair; say long hair.",
            ru: "Первые три верны. black long hair → long black hair (длина перед цветом). a long hair — это «один длинный волос»; нужно long hair.",
            uz: "Dastlabki uchtasi to‘g‘ri. black long hair → long black hair (uzunlik rangdan oldin). a long hair — «bitta uzun tuk»; long hair deyish kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e11", kind: "fill",
          instr: { en: "Write one word to complete the question.", ru: "Впишите одно слово, чтобы закончить вопрос.", uz: "Savolni to‘ldirish uchun bitta so‘z yozing." },
          prompt: "What ___ your sister look like?",
          answer: ["does"],
          tr: { ru: "Как выглядит твоя сестра?", uz: "Opang qanday ko‘rinishda?" },
          hint: { en: "look is a normal verb; your sister = she.", ru: "look — обычный глагол; your sister = she.", uz: "look — oddiy fe’l; your sister = she." },
          why: { en: "What does she look like? — does for he/she.", ru: "What does she look like? — does для he/she.", uz: "What does she look like? — he/she uchun does." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e12", kind: "mc", instr: CHOOSE,
          prompt: "How is your grandmother?",
          options: ["She's fine, thanks.", "She's old and kind.", "She's got grey hair."], answer: 0,
          wrong: {
            1: { en: "That answers What is she like?", ru: "Это ответ на What is she like?", uz: "Bu What is she like? ga javob." },
            2: { en: "That answers What does she look like?", ru: "Это ответ на What does she look like?", uz: "Bu What does she look like? ga javob." },
          },
          hint: { en: "How is…? = health.", ru: "How is…? — о самочувствии.", uz: "How is…? — ahvoli haqida." },
          why: { en: "How is she? asks about health: She's fine, thanks.", ru: "How is she? — о самочувствии: She's fine, thanks.", uz: "How is she? — ahvoli haqida: She's fine, thanks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e13", kind: "listen", instr: LISTEN,
          say: "My friend Sara is short and she's got curly red hair. She's very funny.",
          prompt: "What does Sara look like?",
          options: ["Tall with straight red hair", "Short with curly red hair", "Short with straight black hair"], answer: 1,
          wrong: {
            0: { en: "She is short, and her hair is curly.", ru: "Она невысокая, а волосы кудрявые.", uz: "U past bo‘yli, sochi jingalak." },
            2: { en: "Her hair is curly and red.", ru: "Волосы у неё кудрявые и рыжие.", uz: "Uning sochi jingalak va malla." },
          },
          hint: { en: "Listen for short and curly.", ru: "Слушайте short и curly.", uz: "short va curly ga quloq soling." },
          why: { en: "Sara is short and she's got curly red hair.", ru: "Сара невысокая, у неё кудрявые рыжие волосы.", uz: "Sara past bo‘yli, sochi jingalak va malla." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e14", kind: "listen", instr: LISTEN,
          say: "What's your brother like? — Oh, he's quiet and a bit shy, but he's very kind.",
          prompt: "What is the brother like?",
          options: ["Friendly and funny", "Shy and kind", "Tall and slim"], answer: 1,
          wrong: {
            0: { en: "He is quiet and shy — not funny.", ru: "Он тихий и стеснительный — не весёлый.", uz: "U jim va uyatchan — quvnoq emas." },
            2: { en: "That is appearance. The question is about character.", ru: "Это внешность, а вопрос о характере.", uz: "Bu tashqi ko‘rinish, savol esa fe’l-atvor haqida." },
          },
          hint: { en: "Character words: shy, kind, quiet…", ru: "Слова о характере: shy, kind, quiet…", uz: "Fe’l-atvor so‘zlari: shy, kind, quiet…" },
          why: { en: "He's quiet and a bit shy, but very kind.", ru: "Он тихий, немного стеснительный, но очень добрый.", uz: "U jim, biroz uyatchan, lekin juda mehribon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e15", kind: "dict", instr: DICT,
          say: "He's tall and he's got short dark hair.",
          answer: ["He's tall and he's got short dark hair.", "He is tall and he has got short dark hair.", "He is tall and he's got short dark hair.", "He's tall and he has got short dark hair."],
          hint: { en: "He's tall = he is; he's got = he has got.", ru: "He's tall = he is; he's got = he has got.", uz: "He's tall = he is; he's got = he has got." },
          why: { en: "He's tall (is) and he's got (has got) short dark hair — length before colour.", ru: "He's tall (is) and he's got (has got) short dark hair — длина перед цветом.", uz: "He's tall (is) and he's got (has got) short dark hair — uzunlik rangdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-describe-e16", kind: "order", instr: ORDER_Q,
          words: ["What", "does", "your", "brother", "look", "like"],
          tr: { ru: "Как выглядит твой брат?", uz: "Akang qanday ko‘rinishda?" },
          hint: { en: "What + does + person + look like?", ru: "What + does + кто + look like?", uz: "What + does + kim + look like?" },
          why: { en: "What does your brother look like? — does before the person, look like at the end.", ru: "What does your brother look like? — does перед подлежащим, look like в конце.", uz: "What does your brother look like? — does egadan oldin, look like oxirida." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud: describe your best friend. Play A's question, answer about your real friend, then listen to B.",
          ru: "Прочитайте вслух реплики B: опишите своего лучшего друга. Включите вопрос A, ответьте о своём настоящем друге, затем послушайте B.",
          uz: "B ning gaplarini ovoz chiqarib o‘qing: eng yaqin do‘stingizni tasvirlang. A ning savolini ijro eting, haqiqiy do‘stingiz haqida javob bering, so‘ng B ni tinglang.",
        },
        lines: [
          { who: "A", voice: "m", text: "What does your best friend look like?", tr: { ru: "Как выглядит твой лучший друг?", uz: "Eng yaqin do‘sting qanday ko‘rinishda?" } },
          { who: "B", voice: "f", text: "She's short and slim. She's got long straight hair and brown eyes.", tr: { ru: "Она невысокая и стройная. У неё длинные прямые волосы и карие глаза.", uz: "U past bo‘yli va qomatli. Sochi uzun va tekis, ko‘zlari jigarrang." } },
          { who: "A", voice: "m", text: "And what is she like?", tr: { ru: "А какая она по характеру?", uz: "Fe’l-atvori qanday?" } },
          { who: "B", voice: "f", text: "She's very kind and a bit shy.", tr: { ru: "Она очень добрая и немного стеснительная.", uz: "U juda mehribon va biroz uyatchan." } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Describe a person in your family or a friend. What does he or she look like? What is he or she like?",
          ru: "Опишите члена вашей семьи или друга. Как он или она выглядит? Какой у него или неё характер?",
          uz: "Oilangizdagi bir kishini yoki do‘stingizni tasvirlang. U qanday ko‘rinishda? U qanday odam?",
        },
        tips: [
          { en: "be for height and age: He is tall. have got for hair and eyes: He has got brown eyes.", ru: "be — для роста и возраста: He is tall. have got — для волос и глаз: He has got brown eyes.", uz: "Bo‘y va yosh uchun be: He is tall. Soch va ko‘z uchun have got: He has got brown eyes." },
          { en: "Length → colour: short black hair.", ru: "Длина → цвет: short black hair.", uz: "Uzunlik → rang: short black hair." },
          { en: "Finish with character: kind, funny, friendly, shy.", ru: "Закончите характером: kind, funny, friendly, shy.", uz: "Fe’l-atvor bilan yakunlang: kind, funny, friendly, shy." },
        ],
        model: "My grandfather's name is Karim. He is quite old, but he is tall and strong. He has got short white hair and a white beard, and he wears glasses. He is very kind and funny. He always tells us interesting stories.",
        modelTr: {
          ru: "Моего дедушку зовут Карим. Он довольно пожилой, но высокий и сильный. У него короткие белые волосы и белая борода, и он носит очки. Он очень добрый и весёлый. Он всегда рассказывает нам интересные истории.",
          uz: "Bobomning ismi Karim. U ancha keksa, lekin baland bo‘yli va baquvvat. Sochi kalta va oq, soqoli ham oq, ko‘zoynak taqadi. U juda mehribon va quvnoq. U bizga doim qiziqarli hikoyalar aytib beradi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-describe-q1", kind: "mc", instr: CHOOSE,
        prompt: "What is your brother like?",
        options: ["He's kind and funny.", "He's got short hair.", "He likes football."], answer: 0,
        hint: { en: "be like = character.", ru: "be like — характер.", uz: "be like — fe’l-atvor." },
        why: { en: "What is he like? asks about character: He's kind and funny.", ru: "What is he like? — о характере: He's kind and funny.", uz: "What is he like? — fe’l-atvor haqida: He's kind and funny." },
      },
      {
        id: "a1-describe-q2", kind: "mc", instr: CHOOSE,
        prompt: "She ___ green eyes.",
        options: ["is", "has got", "have got"], answer: 1,
        hint: { en: "Eyes → have got; she → has.", ru: "Глаза → have got; she → has.", uz: "Ko‘z → have got; she → has." },
        why: { en: "She has got green eyes.", ru: "She has got green eyes — у неё зелёные глаза.", uz: "She has got green eyes — uning ko‘zlari yashil." },
      },
      {
        id: "a1-describe-q3", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "My uncle can't read without his ___.",
        answer: ["glasses"],
        tr: { ru: "Мой дядя не может читать без очков.", uz: "Amakim ko‘zoynaksiz o‘qiy olmaydi." },
        hint: { en: "You wear them on your eyes.", ru: "Их носят на глазах.", uz: "Ularni ko‘zga taqishadi." },
        why: { en: "glasses help you see better — always with -es: glasses.", ru: "glasses — очки, всегда во множественном числе.", uz: "glasses — ko‘zoynak, doim ko‘plik shaklida." },
      },
      {
        id: "a1-describe-q4", kind: "fix", instr: FIX,
        sentence: "What is your mother look like?", at: 1, answer: ["does"],
        hint: { en: "look is a normal verb.", ru: "look — обычный глагол.", uz: "look — oddiy fe’l." },
        why: { en: "What does your mother look like?", ru: "What does your mother look like? — Как выглядит твоя мама?", uz: "What does your mother look like? — Onang qanday ko‘rinishda?" },
      },
      {
        id: "a1-describe-q5", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["He has got short dark hair.", "He has got dark short hair.", "He has got short dark hairs."], answer: 0,
        hint: { en: "Length before colour; hair has no -s.", ru: "Длина перед цветом; hair без -s.", uz: "Uzunlik rangdan oldin; hair -s siz." },
        why: { en: "short (length) → dark (colour) → hair: He has got short dark hair.", ru: "short (длина) → dark (цвет) → hair: He has got short dark hair.", uz: "short (uzunlik) → dark (rang) → hair: He has got short dark hair." },
      },
    ],
  },
  {
    id: "a1-obj-pron", level: "a1", unit: "a1-u2", title: "Object pronouns: me, him, them",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to use me, you, him, her, it, us and them after verbs and prepositions (Help me! Come with us.), and stop saying Help I or with she.",
      ru: "Вы научитесь использовать me, you, him, her, it, us и them после глаголов и предлогов (Help me! Come with us.) и перестанете говорить Help I или with she.",
      uz: "Siz me, you, him, her, it, us va them ni fe’l va predloglardan keyin ishlatishni o‘rganasiz (Help me! Come with us.) va Help I yoki with she demaydigan bo‘lasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Subject or object?", ru: "Подлежащее или дополнение?", uz: "Ega yoki to‘ldiruvchi?" },
        body: {
          en: "English has two sets of personal pronouns. Subject pronouns (I, you, he, she, it, we, they) come BEFORE the verb — they do the action: I like Anna. Object pronouns (me, you, him, her, it, us, them) come AFTER the verb — the action goes to them: Anna likes me. You and it are the same in both sets. Them is for people AND things: I've got two cats. I love them.",
          ru: "В английском два набора личных местоимений. Местоимения-подлежащие (I, you, he, she, it, we, they) стоят ПЕРЕД глаголом — они выполняют действие: I like Anna. Объектные местоимения (me, you, him, her, it, us, them) стоят ПОСЛЕ глагола — действие направлено на них: Anna likes me — Анна любит меня. You и it в обоих наборах одинаковые. Them — и о людях, и о предметах: I've got two cats. I love them — я их люблю.",
          uz: "Ingliz tilida kishilik olmoshlarining ikki to‘plami bor. Ega olmoshlari (I, you, he, she, it, we, they) fe’ldan OLDIN keladi — ular ish-harakatni bajaradi: I like Anna. To‘ldiruvchi olmoshlari (me, you, him, her, it, us, them) fe’ldan KEYIN keladi — harakat ularga qaratiladi: Anna likes me — Anna meni yaxshi ko‘radi. You va it ikkala to‘plamda bir xil. Them — odamlar uchun ham, narsalar uchun ham: I've got two cats. I love them — ularni yaxshi ko‘raman.",
        },
        rules: [
          { en: "I → me · you → you · he → him · she → her · it → it · we → us · they → them", ru: "I → me · you → you · he → him · she → her · it → it · we → us · they → them", uz: "I → me · you → you · he → him · she → her · it → it · we → us · they → them" },
          { en: "Before the verb: She helps us. · After the verb: We help her.", ru: "Перед глаголом: She helps us. · После глагола: We help her.", uz: "Fe’ldan oldin: She helps us. · Fe’ldan keyin: We help her." },
          { en: "them = people and things: Where are my keys? I can't find them.", ru: "them — о людях и о вещах: Where are my keys? I can't find them.", uz: "them — odamlar va narsalar uchun: Where are my keys? I can't find them." },
        ],
        pattern: "subject + verb + object: I call him. → He calls me.",
      },
      {
        t: "explain",
        head: { en: "After prepositions: with me, for her", ru: "После предлогов: with me, for her", uz: "Predloglardan keyin: with me, for her" },
        body: {
          en: "After prepositions (with, for, to, about, at, from) always use object pronouns: Come with me. This is for her. Look at them. Russian and Uzbek change the pronoun with case endings: мне, меня, мной; menga, meni, men bilan. English has just ONE object form for all of these: me. So помоги мне / menga yordam ber is Help me — not Help I and not Help to me. Some verbs need a preposition before the object: listen to me, look at him, wait for us.",
          ru: "После предлогов (with, for, to, about, at, from) всегда используются объектные местоимения: Come with me — пойдём со мной. This is for her — это для неё. Look at them — посмотри на них. В русском местоимение меняется по падежам: мне, меня, мной. В английском для всех этих форм ОДНО слово: me. Поэтому «помоги мне» — Help me, а не Help I и не Help to me. Некоторым глаголам нужен предлог: listen to me — слушай меня, look at him — посмотри на него, wait for us — подожди нас.",
          uz: "Predloglardan keyin (with, for, to, about, at, from) doim to‘ldiruvchi olmoshlari ishlatiladi: Come with me — men bilan yur. This is for her — bu uning uchun. Look at them — ularga qara. O‘zbek tilida olmosh kelishik bilan o‘zgaradi: menga, meni, men bilan. Ingliz tilida bularning hammasi uchun BITTA so‘z bor: me. Shuning uchun «menga yordam ber» — Help me, Help I ham emas, Help to me ham emas. Ba’zi fe’llarga predlog kerak: listen to me — meni tingla, look at him — unga qara, wait for us — bizni kut.",
        },
        rules: [
          { en: "with me · for you · to him · about her · at us · from them", ru: "with me · for you · to him · about her · at us · from them", uz: "with me · for you · to him · about her · at us · from them" },
          { en: "помоги мне / menga yordam ber → Help me. (NOT Help I, NOT Help to me)", ru: "помоги мне → Help me. (НЕ Help I и НЕ Help to me)", uz: "menga yordam ber → Help me. (Help I ham, Help to me ham XATO)" },
          { en: "позвони ему / unga qo‘ng‘iroq qil → Call him. (no to)", ru: "позвони ему → Call him. (без to)", uz: "unga qo‘ng‘iroq qil → Call him. (to siz)" },
          { en: "But: listen to me · look at him · wait for us", ru: "Но: listen to me · look at him · wait for us", uz: "Lekin: listen to me · look at him · wait for us" },
        ],
        pattern: "verb / preposition + me · you · him · her · it · us · them",
      },
      {
        t: "explain",
        head: { en: "It's me! · her and his", ru: "It's me! · her и his", uz: "It's me! · her va his" },
        body: {
          en: "In short answers and after It's, use the object pronoun: Who's there? — It's me! Who wants tea? — Me! Be careful with her: it has two jobs — object (I know her) and possessive (her bag). Him is only an object (call him); the possessive is his (his phone).",
          ru: "В кратких ответах и после It's используется объектное местоимение: Who's there? — It's me! — Кто там? — Это я! Who wants tea? — Me! — Кто хочет чаю? — Я! Осторожно с her: у него две роли — дополнение (I know her — я знаю её) и притяжательное (her bag — её сумка). Him — только дополнение (call him); «его» как принадлежность — his (his phone).",
          uz: "Qisqa javoblarda va It's dan keyin to‘ldiruvchi olmoshi ishlatiladi: Who's there? — It's me! — Kim u? — Menman! Who wants tea? — Me! — Kim choy ichadi? — Men! her ga e’tibor bering: uning ikki vazifasi bor — to‘ldiruvchi (I know her — men uni taniyman) va egalik (her bag — uning sumkasi). Him — faqat to‘ldiruvchi (call him); egalik shakli — his (his phone).",
        },
        rules: [
          { en: "Who's there? — It's me. · Who wants tea? — Me!", ru: "Who's there? — It's me. · Who wants tea? — Me!", uz: "Who's there? — It's me. · Who wants tea? — Me!" },
          { en: "her = object (I see her) AND possessive (her book)", ru: "her — дополнение (I see her) И притяжательное (her book)", uz: "her — to‘ldiruvchi (I see her) VA egalik (her book)" },
          { en: "him = object (call him) · his = possessive (his phone)", ru: "him — дополнение (call him) · his — притяжательное (his phone)", uz: "him — to‘ldiruvchi (call him) · his — egalik (his phone)" },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Can you help me, please?", tr: { ru: "Помоги мне, пожалуйста.", uz: "Menga yordam bera olasanmi, iltimos?" }, hl: "help me",
            note: { en: "мне / menga = me. No to.", ru: "мне = me. Без to.", uz: "menga = me. to kerak emas." },
          },
          { en: "I love my grandmother and I visit her every week.", tr: { ru: "Я люблю бабушку и навещаю её каждую неделю.", uz: "Men buvimni yaxshi ko‘raman va har hafta uni ko‘rgani boraman." }, hl: "her" },
          { en: "Aziz is my friend. I play football with him.", tr: { ru: "Азиз — мой друг. Я играю с ним в футбол.", uz: "Aziz — mening do‘stim. Men u bilan futbol o‘ynayman." }, hl: "with him" },
          { en: "Come to the park with us!", tr: { ru: "Пойдём с нами в парк!", uz: "Biz bilan parkka yur!" }, hl: "with us" },
          { en: "These flowers are for you.", tr: { ru: "Эти цветы для тебя.", uz: "Bu gullar sen uchun." }, hl: "for you" },
          {
            en: "Where are my glasses? I can't find them.", tr: { ru: "Где мои очки? Я не могу их найти.", uz: "Ko‘zoynagim qayerda? Uni topa olmayapman." }, hl: "them",
            note: { en: "them is for things too.", ru: "them — и для предметов.", uz: "them — narsalar uchun ham." },
          },
          { en: "Please call me after school.", tr: { ru: "Позвони мне, пожалуйста, после школы.", uz: "Iltimos, maktabdan keyin menga qo‘ng‘iroq qil." }, hl: "call me" },
          { en: "Listen to me, please.", tr: { ru: "Послушай меня, пожалуйста.", uz: "Iltimos, meni tingla." }, hl: "Listen to me" },
          { en: "Our teacher often talks to us about London.", tr: { ru: "Наш учитель часто рассказывает нам о Лондоне.", uz: "O‘qituvchimiz bizga Londondan tez-tez gapirib beradi." }, hl: "to us" },
          {
            en: "Who's there? — It's me, Dilnoza!", tr: { ru: "Кто там? — Это я, Дильноза!", uz: "Kim u? — Menman, Dilnoza!" }, hl: "It's me",
            note: { en: "After It's, say me, not I.", ru: "После It's говорим me, а не I.", uz: "It's dan keyin I emas, me deyiladi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "help", ipa: "/help/", pos: "verb", def: { en: "to do something to make work easier for someone", ru: "делать что-то, чтобы кому-то было легче", uz: "kimgadir ishini osonlashtirish uchun biror narsa qilmoq" }, tr: { ru: "помогать", uz: "yordam bermoq" }, ex: "My brother helps me with maths.", exTr: { ru: "Брат помогает мне с математикой.", uz: "Akam menga matematikadan yordam beradi." } },
          { w: "call", ipa: "/kɔːl/", pos: "verb", def: { en: "to phone someone", ru: "звонить кому-то по телефону", uz: "kimgadir telefon qilmoq" }, tr: { ru: "звонить", uz: "qo‘ng‘iroq qilmoq" }, ex: "I call my mother every evening.", exTr: { ru: "Я звоню маме каждый вечер.", uz: "Men har kuni kechqurun oyimga qo‘ng‘iroq qilaman." } },
          { w: "visit", ipa: "/ˈvɪz.ɪt/", pos: "verb", def: { en: "to go and see a person or a place", ru: "приходить к кому-то в гости, посещать место", uz: "kimnidir yoki biror joyni borib ko‘rmoq" }, tr: { ru: "навещать, посещать", uz: "ko‘rgani bormoq" }, ex: "We visit them on Sundays.", exTr: { ru: "Мы навещаем их по воскресеньям.", uz: "Biz yakshanba kunlari ularnikiga boramiz." } },
          { w: "know", ipa: "/nəʊ/", pos: "verb", def: { en: "to have met someone before; to have information", ru: "быть знакомым с кем-то; иметь информацию", uz: "kimnidir tanimoq; biror narsani bilmoq" }, tr: { ru: "знать", uz: "bilmoq, tanimoq" }, ex: "Do you know her?", exTr: { ru: "Ты её знаешь?", uz: "Sen uni taniysanmi?" } },
          { w: "tell", ipa: "/tel/", pos: "verb", def: { en: "to give information to someone", ru: "сообщать что-то кому-то", uz: "kimgadir ma’lumot bermoq" }, tr: { ru: "рассказывать, сказать", uz: "aytmoq, aytib bermoq" }, ex: "Tell me your phone number.", exTr: { ru: "Скажи мне свой номер телефона.", uz: "Menga telefon raqamingni ayt." } },
          { w: "ask", ipa: "/ɑːsk/", pos: "verb", def: { en: "to say a question to someone", ru: "задать кому-то вопрос", uz: "kimgadir savol bermoq" }, tr: { ru: "спрашивать", uz: "so‘ramoq" }, ex: "Ask him about the homework.", exTr: { ru: "Спроси его о домашнем задании.", uz: "Undan uy vazifasi haqida so‘ra." } },
          { w: "wait for", ipa: "/ˈweɪt fɔː/", pos: "phrase", def: { en: "to stay until someone comes", ru: "оставаться на месте, пока кто-то не придёт", uz: "kimdir kelguncha turmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "Wait for me!", exTr: { ru: "Подожди меня!", uz: "Meni kut!" } },
          { w: "listen to", ipa: "/ˈlɪs.ən tuː/", pos: "phrase", def: { en: "to give attention to sounds or to a person speaking", ru: "внимательно слушать звуки или человека", uz: "tovushlar yoki gapirayotgan odamga quloq solmoq" }, tr: { ru: "слушать", uz: "tinglamoq" }, ex: "The children listen to her.", exTr: { ru: "Дети её слушают.", uz: "Bolalar uni tinglaydi." } },
          { w: "look at", ipa: "/ˈlʊk æt/", pos: "phrase", def: { en: "to turn your eyes to someone or something", ru: "направить взгляд на кого-то или что-то", uz: "kimgadir yoki biror narsaga ko‘z tashlamoq" }, tr: { ru: "смотреть на", uz: "qaramoq" }, ex: "Look at them! They're twins.", exTr: { ru: "Посмотри на них! Они близнецы.", uz: "Ularga qara! Ular egizak." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to feel sad because someone is far away", ru: "грустить, потому что кто-то далеко", uz: "kimdir uzoqda bo‘lgani uchun xafa bo‘lmoq" }, tr: { ru: "скучать", uz: "sog‘inmoq" }, ex: "I miss my cousins in Moscow.", exTr: { ru: "Я скучаю по своим двоюродным братьям и сёстрам в Москве.", uz: "Moskvadagi xolavachchalarimni sog‘inaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Lola", voice: "f", text: "Hi, Aziz! We're going to the cinema on Saturday. Come with us!", tr: { ru: "Привет, Азиз! Мы в субботу идём в кино. Пойдём с нами!", uz: "Salom, Aziz! Shanba kuni kinoga boramiz. Biz bilan yur!" } },
          { who: "Aziz", voice: "m", text: "With you and who?", tr: { ru: "С тобой и с кем?", uz: "Sen bilan yana kim bilan?" } },
          { who: "Lola", voice: "f", text: "With me and my cousins, Sara and Tom. You know them.", tr: { ru: "Со мной и моими двоюродными — Сарой и Томом. Ты их знаешь.", uz: "Men va xolavachchalarim — Sara va Tom bilan. Sen ularni taniysan." } },
          { who: "Aziz", voice: "m", text: "Oh yes, I like them! But my grandmother is at home. I always help her on Saturdays.", tr: { ru: "А, да, они мне нравятся! Но бабушка дома. По субботам я всегда ей помогаю.", uz: "Ha, ular menga yoqadi! Lekin buvim uyda. Shanba kunlari men doim unga yordam beraman." } },
          { who: "Lola", voice: "f", text: "No problem. Call me on Sunday, then.", tr: { ru: "Ничего страшного. Тогда позвони мне в воскресенье.", uz: "Hechqisi yo‘q. Unda yakshanba kuni menga qo‘ng‘iroq qil." } },
          { who: "Aziz", voice: "m", text: "OK. Say hello to them from me!", tr: { ru: "Хорошо. Передай им привет от меня!", uz: "Xo‘p. Ularga mendan salom ayt!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Help I, please!", right: "Help me, please!",
            why: { en: "After a verb use the object form: me. I is only for the subject.", ru: "После глагола нужна объектная форма me. I — только подлежащее.", uz: "Fe’ldan keyin to‘ldiruvchi shakli kerak: me. I — faqat ega." },
          },
          {
            wrong: "Come with we.", right: "Come with us.",
            why: { en: "After prepositions (with, for, to…) use object pronouns: us.", ru: "После предлогов (with, for, to…) — объектные местоимения: us.", uz: "Predloglardan keyin (with, for, to…) to‘ldiruvchi olmoshi: us." },
          },
          {
            wrong: "Call to him tomorrow.", right: "Call him tomorrow.",
            why: { en: "Russian позвони ему / Uzbek unga qo‘ng‘iroq qil have a case ending, but English call needs no to.", ru: "«Позвони ему» — дательный падеж, но английскому call предлог to не нужен.", uz: "«Unga qo‘ng‘iroq qil» da -ga qo‘shimchasi bor, lekin inglizcha call ga to kerak emas." },
          },
          {
            wrong: "I love she.", right: "I love her.",
            why: { en: "she is the subject form. After the verb use her.", ru: "she — форма подлежащего. После глагола — her.", uz: "she — ega shakli. Fe’ldan keyin her ishlatiladi." },
          },
          {
            wrong: "I know him sister.", right: "I know his sister.",
            why: { en: "Before a noun we need the possessive his, not him.", ru: "Перед существительным нужно притяжательное his, а не him.", uz: "Ot oldidan egalik shakli his kerak, him emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e1", kind: "mc", instr: CHOOSE,
          prompt: "Anna is my friend. I like ___ very much.",
          options: ["she", "her", "him"], answer: 1,
          wrong: {
            0: { en: "she goes before the verb. After like, use her.", ru: "she стоит перед глаголом. После like — her.", uz: "she fe’ldan oldin keladi. like dan keyin — her." },
            2: { en: "him is for a man or boy. Anna is a girl.", ru: "him — о мужчине или мальчике. Анна — девушка.", uz: "him — erkak yoki o‘g‘il bola uchun. Anna — qiz." },
          },
          hint: { en: "After the verb, for a woman.", ru: "После глагола, о женщине.", uz: "Fe’ldan keyin, ayol haqida." },
          why: { en: "she → her after a verb: I like her.", ru: "she → her после глагола: I like her.", uz: "Fe’ldan keyin she → her: I like her." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e2", kind: "match",
          instr: { en: "Match the subject pronoun with the object pronoun.", ru: "Соедините местоимение-подлежащее с объектным местоимением.", uz: "Ega olmoshini to‘ldiruvchi olmoshi bilan moslang." },
          pairs: [
            { en: "I", m: { en: "me", ru: "me (меня, мне)", uz: "me (meni, menga)" } },
            { en: "he", m: { en: "him", ru: "him (его, ему)", uz: "him (uni, unga — erkak)" } },
            { en: "she", m: { en: "her", ru: "her (её, ей)", uz: "her (uni, unga — ayol)" } },
            { en: "we", m: { en: "us", ru: "us (нас, нам)", uz: "us (bizni, bizga)" } },
            { en: "they", m: { en: "them", ru: "them (их, им)", uz: "them (ularni, ularga)" } },
          ],
          hint: { en: "I → me, we → us…", ru: "I → me, we → us…", uz: "I → me, we → us…" },
          why: { en: "I → me · he → him · she → her · we → us · they → them (you and it don't change).", ru: "I → me · he → him · she → her · we → us · they → them (you и it не меняются).", uz: "I → me · he → him · she → her · we → us · they → them (you va it o‘zgarmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e3", kind: "fill",
          instr: { en: "Write an object pronoun.", ru: "Впишите объектное местоимение.", uz: "To‘ldiruvchi olmoshini yozing." },
          prompt: "Where are my keys? I can't find ___.",
          answer: ["them"],
          tr: { ru: "Где мои ключи? Я не могу их найти.", uz: "Kalitlarim qayerda? Ularni topa olmayapman." },
          hint: { en: "keys = more than one thing.", ru: "keys — несколько предметов.", uz: "keys — bir nechta narsa." },
          why: { en: "keys = they → them. Them is for things too.", ru: "keys = they → them. Them — и для предметов.", uz: "keys = they → them. Them — narsalar uchun ham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e4", kind: "fill",
          instr: { en: "Write an object pronoun.", ru: "Впишите объектное местоимение.", uz: "To‘ldiruvchi olmoshini yozing." },
          prompt: "My grandfather is very old, so I often help ___.",
          answer: ["him"],
          tr: { ru: "Мой дедушка очень старенький, поэтому я часто ему помогаю.", uz: "Bobom juda keksa, shuning uchun men unga tez-tez yordam beraman." },
          hint: { en: "grandfather = he.", ru: "grandfather = he.", uz: "grandfather = he." },
          why: { en: "he → him after a verb: I help him.", ru: "he → him после глагола: I help him.", uz: "Fe’ldan keyin he → him: I help him." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e5", kind: "mc", instr: CHOOSE,
          prompt: "Olga and I are going to the park. Come with ___!",
          options: ["we", "us", "our"], answer: 1,
          wrong: {
            0: { en: "we is a subject. After with, use the object form.", ru: "we — подлежащее. После with — объектная форма.", uz: "we — ega. with dan keyin to‘ldiruvchi shakli kerak." },
            2: { en: "our needs a noun after it: our park.", ru: "После our нужно существительное: our park.", uz: "our dan keyin ot kerak: our park." },
          },
          hint: { en: "Olga and I = we → ?", ru: "Olga and I = we → ?", uz: "Olga and I = we → ?" },
          why: { en: "with + object pronoun: Come with us!", ru: "with + объектное местоимение: Come with us! — Пойдём с нами!", uz: "with + to‘ldiruvchi olmoshi: Come with us! — Biz bilan yur!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e6", kind: "fix", instr: FIX,
          sentence: "Help I, please!", at: 1, answer: ["me"],
          hint: { en: "помоги мне / menga yordam ber", ru: "помоги мне", uz: "menga yordam ber" },
          why: { en: "After a verb use me: Help me, please!", ru: "После глагола — me: Help me, please!", uz: "Fe’ldan keyin me: Help me, please!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e7", kind: "fix", instr: FIX,
          sentence: "This present is for she.", at: 4, answer: ["her"],
          hint: { en: "for is a preposition.", ru: "for — предлог.", uz: "for — predlog." },
          why: { en: "After a preposition use the object form: for her.", ru: "После предлога — объектная форма: for her — для неё.", uz: "Predlogdan keyin to‘ldiruvchi shakli: for her — uning uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e8", kind: "fix", instr: FIX,
          sentence: "I know him sister very well.", at: 2, answer: ["his"],
          hint: { en: "A noun comes next: sister.", ru: "Дальше идёт существительное sister.", uz: "Keyin ot keladi: sister." },
          why: { en: "Before a noun use the possessive: his sister. him is only an object.", ru: "Перед существительным — притяжательное his: his sister. him — только дополнение.", uz: "Ot oldidan egalik shakli: his sister. him — faqat to‘ldiruvchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e9", kind: "order", instr: ORDER,
          words: ["Our", "teacher", "gives", "us", "a", "lot", "of", "homework"], extra: ["we"],
          tr: { ru: "Наш учитель задаёт нам много домашних заданий.", uz: "O‘qituvchimiz bizga ko‘p uy vazifasi beradi." },
          hint: { en: "gives + who + what. One word is extra.", ru: "gives + кому + что. Одно слово лишнее.", uz: "gives + kimga + nima. Bitta so‘z ortiqcha." },
          why: { en: "Our teacher gives us a lot of homework. After the verb: us, not we.", ru: "Our teacher gives us a lot of homework. После глагола — us, а не we.", uz: "Our teacher gives us a lot of homework. Fe’ldan keyin we emas, us." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e10", kind: "order", instr: ORDER_Q,
          words: ["Do", "you", "know", "them"], extra: ["they"],
          tr: { ru: "Ты их знаешь?", uz: "Sen ularni taniysanmi?" },
          hint: { en: "Do + you + verb + object? One word is extra.", ru: "Do + you + глагол + дополнение? Одно слово лишнее.", uz: "Do + you + fe’l + to‘ldiruvchi? Bitta so‘z ortiqcha." },
          why: { en: "Do you know them? — after the verb know, use them.", ru: "Do you know them? — после глагола know нужно them.", uz: "Do you know them? — know fe’lidan keyin them kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["Come with me.", "I love she.", "Tell him the answer.", "Help I!", "This cake is for them."], answer: [0, 2, 4],
          hint: { en: "After a verb or preposition → object pronoun.", ru: "После глагола или предлога → объектное местоимение.", uz: "Fe’l yoki predlogdan keyin → to‘ldiruvchi olmoshi." },
          why: { en: "with me, tell him, for them are correct. I love she → her; Help I → me.", ru: "with me, tell him, for them — верно. I love she → her; Help I → me.", uz: "with me, tell him, for them — to‘g‘ri. I love she → her; Help I → me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e12", kind: "mc", instr: CHOOSE,
          prompt: "Knock, knock! Who's there? — It's ___!",
          options: ["I", "me", "my"], answer: 1,
          wrong: {
            0: { en: "In everyday English we say It's me, not It's I.", ru: "В обычной речи говорят It's me, а не It's I.", uz: "Kundalik nutqda It's I emas, It's me deyiladi." },
            2: { en: "my needs a noun after it.", ru: "После my нужно существительное.", uz: "my dan keyin ot kerak." },
          },
          hint: { en: "Это я! / Menman!", ru: "Это я!", uz: "Menman!" },
          why: { en: "After It's, use the object form: It's me!", ru: "После It's — объектная форма: It's me! — Это я!", uz: "It's dan keyin to‘ldiruvchi shakli: It's me! — Menman!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e13", kind: "mc", instr: CHOOSE,
          prompt: "Please listen ___ me. This is important.",
          options: ["to", "at", "for"], answer: 0,
          wrong: {
            1: { en: "at goes with look: look at me.", ru: "at — с look: look at me.", uz: "at — look bilan: look at me." },
            2: { en: "for goes with wait: wait for me.", ru: "for — с wait: wait for me.", uz: "for — wait bilan: wait for me." },
          },
          hint: { en: "listen + ? + me", ru: "listen + ? + me", uz: "listen + ? + me" },
          why: { en: "listen to someone: Please listen to me.", ru: "listen to кого-то: Please listen to me — послушай меня.", uz: "listen to kimnidir: Please listen to me — iltimos, meni tingla." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e14", kind: "listen", instr: LISTEN,
          say: "My cousins live in Moscow. I miss them a lot, so I call them every weekend.",
          prompt: "How often does the speaker call the cousins?",
          options: ["Every day", "Every weekend", "Once a month"], answer: 1,
          wrong: {
            0: { en: "Listen for every… at the end.", ru: "Слушайте every… в конце.", uz: "Oxiridagi every… ga quloq soling." },
            2: { en: "The speaker calls them more often than that.", ru: "Говорящий звонит им чаще.", uz: "So‘zlovchi ularga bundan ko‘proq qo‘ng‘iroq qiladi." },
          },
          hint: { en: "I call them every…", ru: "I call them every…", uz: "I call them every…" },
          why: { en: "I call them every weekend. them = my cousins.", ru: "I call them every weekend — звоню им каждые выходные. them = мои двоюродные братья и сёстры.", uz: "I call them every weekend — ularga har dam olish kunida qo‘ng‘iroq qilaman. them = xolavachchalarim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e15", kind: "listen", instr: LISTEN,
          say: "This is my friend Dilnoza. I sit next to her in class, and she helps me with English.",
          prompt: "Who helps the speaker with English?",
          options: ["The teacher", "Dilnoza", "The speaker's sister"], answer: 1,
          wrong: {
            0: { en: "There is no teacher in the text.", ru: "Учитель в тексте не упоминается.", uz: "Matnda o‘qituvchi haqida gap yo‘q." },
            2: { en: "Dilnoza is a friend, not a sister.", ru: "Дильноза — подруга, а не сестра.", uz: "Dilnoza — dugona, opa-singil emas." },
          },
          hint: { en: "she helps me — who is she?", ru: "she helps me — кто это she?", uz: "she helps me — she kim?" },
          why: { en: "she = Dilnoza; me = the speaker. Dilnoza helps the speaker.", ru: "she = Дильноза; me = говорящий. Дильноза помогает говорящему.", uz: "she = Dilnoza; me = so‘zlovchi. Dilnoza so‘zlovchiga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-obj-pron-e16", kind: "dict", instr: DICT,
          say: "Please call me after school.",
          answer: ["Please call me after school.", "Please, call me after school."],
          hint: { en: "Five words. call + me (no to).", ru: "Пять слов. call + me (без to).", uz: "Besh so‘z. call + me (to siz)." },
          why: { en: "Please call me after school. — call needs no to: call me.", ru: "Please call me after school. — после call не нужно to: call me.", uz: "Please call me after school. — call dan keyin to kerak emas: call me." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice the object pronouns after the verbs and prepositions.",
          ru: "Послушайте и повторите. Обратите внимание на объектные местоимения после глаголов и предлогов.",
          uz: "Tinglang va takrorlang. Fe’l va predloglardan keyingi to‘ldiruvchi olmoshlariga e’tibor bering.",
        },
        lines: [
          { voice: "f", text: "Can you help me, please?", tr: { ru: "Можешь мне помочь, пожалуйста?", uz: "Menga yordam bera olasanmi, iltimos?" } },
          { voice: "m", text: "I visit my grandparents and help them at the weekend.", tr: { ru: "По выходным я навещаю бабушку с дедушкой и помогаю им.", uz: "Dam olish kunlari buvim va bobomni ko‘rgani borib, ularga yordam beraman." } },
          { voice: "f2", text: "Come to the cinema with us!", tr: { ru: "Пойдём с нами в кино!", uz: "Biz bilan kinoga yur!" } },
          { voice: "m2", text: "This present is for her.", tr: { ru: "Этот подарок для неё.", uz: "Bu sovg‘a uning uchun." } },
          { voice: "f", text: "Who's there? — It's me!", tr: { ru: "Кто там? — Это я!", uz: "Kim u? — Menman!" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about two or three people you spend time with. What do you do with them? How do they help you? Use me, him, her, us or them.",
          ru: "Напишите о двух-трёх людях, с которыми вы проводите время. Что вы делаете вместе? Как они вам помогают? Используйте me, him, her, us или them.",
          uz: "Vaqtingizni birga o‘tkazadigan ikki-uch kishi haqida yozing. Ular bilan nima qilasiz? Ular sizga qanday yordam beradi? me, him, her, us yoki them ni ishlating.",
        },
        tips: [
          { en: "After a verb: I help her. After a preposition: with him.", ru: "После глагола: I help her. После предлога: with him.", uz: "Fe’ldan keyin: I help her. Predlogdan keyin: with him." },
          { en: "call / help / tell + person — no to: call him.", ru: "call / help / tell + человек — без to: call him.", uz: "call / help / tell + odam — to siz: call him." },
        ],
        model: "My best friend is Timur. I see him every day at school, and we walk home together. Our teacher often helps us with maths. I've also got two little cousins. I love them, and on Sundays I play football with them in the park.",
        modelTr: {
          ru: "Мой лучший друг — Тимур. Я вижу его каждый день в школе, и мы вместе идём домой. Наш учитель часто помогает нам с математикой. Ещё у меня есть два маленьких двоюродных брата. Я их люблю и по воскресеньям играю с ними в футбол в парке.",
          uz: "Eng yaqin do‘stim — Temur. Men uni har kuni maktabda ko‘raman va biz uyga birga qaytamiz. O‘qituvchimiz bizga matematikadan tez-tez yordam beradi. Mening ikkita kichkina amakivachcham ham bor. Men ularni yaxshi ko‘raman va yakshanba kunlari ular bilan parkda futbol o‘ynayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-obj-pron-q1", kind: "mc", instr: CHOOSE,
        prompt: "We've got a new English teacher. I like ___ very much.",
        options: ["he", "him", "his"], answer: 1,
        hint: { en: "After the verb like.", ru: "После глагола like.", uz: "like fe’lidan keyin." },
        why: { en: "he → him after a verb: I like him.", ru: "he → him после глагола: I like him.", uz: "Fe’ldan keyin he → him: I like him." },
      },
      {
        id: "a1-obj-pron-q2", kind: "fill",
        instr: { en: "Write an object pronoun.", ru: "Впишите объектное местоимение.", uz: "To‘ldiruvchi olmoshini yozing." },
        prompt: "My brother and I are hungry. Can you cook dinner for ___?",
        answer: ["us"],
        tr: { ru: "Мы с братом голодные. Можешь приготовить нам ужин?", uz: "Akam ikkalamiz ochmiz. Bizga kechki ovqat pishirib bera olasanmi?" },
        hint: { en: "My brother and I = we → ?", ru: "My brother and I = we → ?", uz: "My brother and I = we → ?" },
        why: { en: "After for: we → us.", ru: "После for: we → us.", uz: "for dan keyin: we → us." },
      },
      {
        id: "a1-obj-pron-q3", kind: "fix", instr: FIX,
        sentence: "My parents love we very much.", at: 3, answer: ["us"],
        hint: { en: "After the verb love.", ru: "После глагола love.", uz: "love fe’lidan keyin." },
        why: { en: "After a verb: we → us. My parents love us very much.", ru: "После глагола: we → us. My parents love us very much.", uz: "Fe’ldan keyin: we → us. My parents love us very much." },
      },
      {
        id: "a1-obj-pron-q4", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["Help me, please!", "Help I, please!", "Help to me, please!"], answer: 0,
        hint: { en: "помоги мне / menga yordam ber", ru: "помоги мне", uz: "menga yordam ber" },
        why: { en: "help + object pronoun, no to: Help me, please!", ru: "help + объектное местоимение, без to: Help me, please!", uz: "help + to‘ldiruvchi olmoshi, to siz: Help me, please!" },
      },
      {
        id: "a1-obj-pron-q5", kind: "order", instr: ORDER,
        words: ["Our", "grandmother", "tells", "us", "stories"], extra: ["we"],
        tr: { ru: "Бабушка рассказывает нам истории.", uz: "Buvimiz bizga ertak aytib beradi." },
        hint: { en: "tells + who + what. One word is extra.", ru: "tells + кому + что. Одно слово лишнее.", uz: "tells + kimga + nima. Bitta so‘z ortiqcha." },
        why: { en: "Our grandmother tells us stories. After the verb: us.", ru: "Our grandmother tells us stories. После глагола — us.", uz: "Our grandmother tells us stories. Fe’ldan keyin — us." },
      },
    ],
  },
];
