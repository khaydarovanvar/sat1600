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
  /* @@NEXT@@ */
];
