/* English Academy · unit a2-u7 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-cond0", level: "a2", unit: "a2-u7", title: "Zero conditional",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about facts and things that are always true with if / when + present simple, and put the comma in the right place.",
      ru: "Вы научитесь говорить о фактах и о том, что верно всегда, с помощью if / when + Present Simple, и правильно ставить запятую.",
      uz: "Siz if / when + Present Simple yordamida faktlar va doim to‘g‘ri bo‘ladigan narsalar haqida gapirishni hamda vergulni to‘g‘ri qo‘yishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "If + present, present: always true", ru: "If + настоящее, настоящее: это верно всегда", uz: "If + hozirgi zamon, hozirgi zamon: bu doim to‘g‘ri" },
        body: {
          en: "We use the zero conditional for things that are always true: scientific facts, rules of nature, and habits. Both parts of the sentence are in the present simple. The if-part is the condition; the other part is the result. In these sentences, when means almost the same as if: If you heat ice, it melts = When you heat ice, it melts.",
          ru: "Нулевое условное (zero conditional) используется для того, что верно всегда: научных фактов, законов природы и привычек. Обе части предложения стоят в Present Simple. Часть с if — это условие, другая часть — результат. В таких предложениях when значит почти то же, что if: If you heat ice, it melts = When you heat ice, it melts (Если/когда нагреваешь лёд, он тает).",
          uz: "Nol shart gap (zero conditional) doim to‘g‘ri bo‘ladigan narsalar uchun ishlatiladi: ilmiy faktlar, tabiat qonunlari va odatlar. Gapning ikkala qismi ham Present Simple da bo‘ladi. If qismi — shart, ikkinchi qism — natija. Bunday gaplarda when deyarli if bilan bir xil ma’noni beradi: If you heat ice, it melts = When you heat ice, it melts (Muzni qizdirsangiz, u eriydi).",
        },
        rules: [
          { en: "If / When + present simple, present simple: If you heat ice, it melts.", ru: "If / When + Present Simple, Present Simple: If you heat ice, it melts.", uz: "If / When + Present Simple, Present Simple: If you heat ice, it melts." },
          { en: "Negative: If I don't sleep well, I feel tired all day.", ru: "Отрицание: If I don't sleep well, I feel tired all day.", uz: "Inkor: If I don't sleep well, I feel tired all day." },
          { en: "He / she / it needs -s in BOTH parts: If my cat is hungry, it follows me everywhere.", ru: "С he / she / it окончание -s нужно в ОБЕИХ частях: If my cat is hungry, it follows me everywhere.", uz: "He / she / it bilan -s IKKALA qismda ham kerak: If my cat is hungry, it follows me everywhere." },
          { en: "No will in the zero conditional: If you heat ice, it melts (NOT If you will heat…).", ru: "В нулевом условном нет will: If you heat ice, it melts (НЕ If you will heat…).", uz: "Nol shart gapda will yo‘q: If you heat ice, it melts (If you will heat… — XATO)." },
        ],
        pattern: "If / When + present simple, present simple",
      },
      {
        t: "explain",
        head: { en: "The comma, advice, and when NOT to use it", ru: "Запятая, советы и когда это НЕ используется", uz: "Vergul, maslahat va qachon ishlatilMAYDI" },
        body: {
          en: "You can start with either part. If the if-part comes first, put a comma after it. If the result comes first, there is no comma. You can also give advice or instructions: if + present, then an imperative (If you feel cold, close the window). Do NOT use the zero conditional for one particular situation in the future (If it rains tomorrow…): that is the first conditional, in the next lesson.",
          ru: "Начинать можно с любой части. Если часть с if стоит первой, после неё ставится запятая. Если первым идёт результат, запятая не нужна. Так же можно давать советы и инструкции: if + настоящее время, затем повелительное наклонение (If you feel cold, close the window — Если тебе холодно, закрой окно). НЕ используйте нулевое условное для одной конкретной ситуации в будущем (If it rains tomorrow… — если завтра пойдёт дождь): это первое условное, оно будет в следующем уроке.",
          uz: "Gapni istalgan qismdan boshlash mumkin. Agar if qismi birinchi kelsa, undan keyin vergul qo‘yiladi. Agar natija birinchi kelsa, vergul kerak emas. Shuningdek, maslahat va ko‘rsatma berish mumkin: if + hozirgi zamon, keyin buyruq mayli (If you feel cold, close the window — Sovqotsang, derazani yop). Kelajakdagi bitta aniq vaziyat uchun (If it rains tomorrow… — ertaga yomg‘ir yog‘sa…) nol shart gap ishlatilMAYDI: bu birinchi tur shart gap, u keyingi darsda.",
        },
        rules: [
          { en: "If first → comma: If you mix red and yellow, you get orange.", ru: "If в начале → запятая: If you mix red and yellow, you get orange.", uz: "If boshida → vergul: If you mix red and yellow, you get orange." },
          { en: "Result first → no comma: You get orange if you mix red and yellow.", ru: "Результат в начале → без запятой: You get orange if you mix red and yellow.", uz: "Natija boshida → vergulsiz: You get orange if you mix red and yellow." },
          { en: "Advice: If you are tired, go to bed early.", ru: "Совет: If you are tired, go to bed early.", uz: "Maslahat: If you are tired, go to bed early." },
          { en: "Always true → zero conditional. One future event → first conditional (If it rains tomorrow, we'll stay at home).", ru: "Верно всегда → нулевое условное. Одно событие в будущем → первое условное (If it rains tomorrow, we'll stay at home).", uz: "Doim to‘g‘ri → nol shart gap. Kelajakdagi bitta voqea → birinchi tur shart gap (If it rains tomorrow, we'll stay at home)." },
        ],
        pattern: "If …, … · … if … (no comma)",
      },
      {
        t: "examples",
        items: [
          { en: "If you heat ice, it melts.", tr: { ru: "Если нагреть лёд, он тает.", uz: "Muzni qizdirsangiz, u eriydi." }, hl: "If you heat ice" },
          {
            en: "Water boils if you heat it to 100 degrees.", tr: { ru: "Вода кипит, если нагреть её до 100 градусов.", uz: "Suvni 100 darajagacha qizdirsangiz, u qaynaydi." }, hl: "if you heat it",
            note: { en: "The result comes first, so there is no comma.", ru: "Результат стоит первым, поэтому запятой нет.", uz: "Natija birinchi kelgan, shuning uchun vergul yo‘q." },
          },
          { en: "When it rains, the streets get wet.", tr: { ru: "Когда идёт дождь, улицы становятся мокрыми.", uz: "Yomg‘ir yog‘ganda ko‘chalar ho‘l bo‘ladi." }, hl: "When it rains" },
          { en: "If you mix red and yellow, you get orange.", tr: { ru: "Если смешать красный и жёлтый, получится оранжевый.", uz: "Qizil va sariqni aralashtirsangiz, to‘q sariq rang hosil bo‘ladi." }, hl: "you get orange" },
          { en: "If I drink coffee at night, I don't sleep well.", tr: { ru: "Если я пью кофе на ночь, я плохо сплю.", uz: "Kechasi kofe ichsam, yaxshi uxlay olmayman." }, hl: "I don't sleep well" },
          { en: "Plants die if they don't get water.", tr: { ru: "Растения погибают, если не получают воды.", uz: "O‘simliklar suv olmasa, nobud bo‘ladi." }, hl: "if they don't get water" },
          {
            en: "If my grandmother feels cold, she makes hot tea.", tr: { ru: "Если бабушке холодно, она заваривает горячий чай.", uz: "Buvim sovqotsa, issiq choy damlaydi." }, hl: "feels cold, she makes",
            note: { en: "She needs -s in both parts: feels … makes.", ru: "С she -s нужно в обеих частях: feels … makes.", uz: "She bilan -s ikkala qismda ham kerak: feels … makes." },
          },
          { en: "When the sun goes down, it gets cold in the desert.", tr: { ru: "Когда садится солнце, в пустыне становится холодно.", uz: "Quyosh botganda cho‘lda sovuq bo‘ladi." }, hl: "When the sun goes down" },
          { en: "If you press this button, the machine stops.", tr: { ru: "Если нажать эту кнопку, машина останавливается.", uz: "Bu tugmani bossangiz, mashina to‘xtaydi." }, hl: "If you press this button" },
          {
            en: "If you are tired, go to bed early.", tr: { ru: "Если ты устал, ложись спать пораньше.", uz: "Charchagan bo‘lsang, erta yotib uxla." }, hl: "go to bed early",
            note: { en: "if + present, then an imperative: this gives advice.", ru: "if + настоящее время, затем повелительное наклонение: так дают совет.", uz: "if + hozirgi zamon, keyin buyruq mayli: shunday qilib maslahat beriladi." },
          },
          { en: "What happens if you put oil in water?", tr: { ru: "Что происходит, если налить масло в воду?", uz: "Suvga yog‘ quysangiz nima bo‘ladi?" }, hl: "What happens if" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "heat", ipa: "/hiːt/", pos: "verb", def: { en: "to make something hot", ru: "делать что-то горячим, нагревать", uz: "biror narsani issiq qilmoq" }, tr: { ru: "нагревать", uz: "qizdirmoq" }, ex: "Heat the milk, but don't boil it.", exTr: { ru: "Нагрей молоко, но не кипяти его.", uz: "Sutni qizdir, lekin qaynatma." } },
          { w: "melt", ipa: "/melt/", pos: "verb", def: { en: "to change from solid to liquid because of heat", ru: "превращаться из твёрдого в жидкое от тепла", uz: "issiqdan qattiq holatdan suyuq holatga o‘tmoq" }, tr: { ru: "таять", uz: "erimoq" }, ex: "Chocolate melts in your hand.", exTr: { ru: "Шоколад тает в руке.", uz: "Shokolad qo‘lda eriydi." } },
          { w: "boil", ipa: "/bɔɪl/", pos: "verb", def: { en: "when water is so hot that it makes bubbles and steam", ru: "когда вода такая горячая, что появляются пузыри и пар", uz: "suv shunchalik issiq bo‘ladiki, pufakchalar va bug‘ chiqadi" }, tr: { ru: "кипеть, кипятить", uz: "qaynamoq, qaynatmoq" }, ex: "The water is boiling. Make the tea!", exTr: { ru: "Вода кипит. Заваривай чай!", uz: "Suv qaynayapti. Choy damla!" } },
          { w: "freeze", ipa: "/friːz/", pos: "verb", def: { en: "to become ice because it is very cold", ru: "превращаться в лёд от сильного холода", uz: "qattiq sovuqdan muzga aylanmoq" }, tr: { ru: "замерзать", uz: "muzlamoq" }, ex: "In January the river sometimes freezes.", exTr: { ru: "В январе река иногда замерзает.", uz: "Yanvarda daryo ba’zan muzlaydi." } },
          { w: "mix", ipa: "/mɪks/", pos: "verb", def: { en: "to put two or more things together", ru: "соединять две или больше вещей вместе", uz: "ikki yoki undan ortiq narsani birga qo‘shmoq" }, tr: { ru: "смешивать", uz: "aralashtirmoq" }, ex: "Mix the flour and the eggs.", exTr: { ru: "Смешай муку и яйца.", uz: "Un va tuxumni aralashtir." } },
          { w: "press", ipa: "/pres/", pos: "verb", def: { en: "to push a button with your finger", ru: "нажимать пальцем на кнопку", uz: "tugmani barmoq bilan bosmoq" }, tr: { ru: "нажимать", uz: "bosmoq" }, ex: "Press the green button to start.", exTr: { ru: "Нажми зелёную кнопку, чтобы начать.", uz: "Boshlash uchun yashil tugmani bos." } },
          { w: "happen", ipa: "/ˈhæpən/", pos: "verb", def: { en: "to take place; used in What happens if…?", ru: "происходить; используется в What happens if…?", uz: "sodir bo‘lmoq; What happens if…? da ishlatiladi" }, tr: { ru: "происходить", uz: "sodir bo‘lmoq" }, ex: "What happens if you forget your password?", exTr: { ru: "Что происходит, если забыть пароль?", uz: "Parolni unutsangiz nima bo‘ladi?" } },
          { w: "fact", ipa: "/fækt/", pos: "noun", def: { en: "something that is true", ru: "то, что является правдой", uz: "haqiqat bo‘lgan narsa" }, tr: { ru: "факт", uz: "fakt, dalil" }, ex: "It's a fact: the Earth goes round the Sun.", exTr: { ru: "Это факт: Земля вращается вокруг Солнца.", uz: "Bu fakt: Yer Quyosh atrofida aylanadi." } },
          { w: "degree", ipa: "/dɪˈɡriː/", pos: "noun", def: { en: "a unit for measuring temperature (°)", ru: "единица измерения температуры (°)", uz: "haroratni o‘lchash birligi (°)" }, tr: { ru: "градус", uz: "daraja" }, ex: "It's 40 degrees in Bukhara today!", exTr: { ru: "Сегодня в Бухаре 40 градусов!", uz: "Bugun Buxoroda 40 daraja!" } },
          { w: "float", ipa: "/fləʊt/", pos: "verb", def: { en: "to stay on top of water and not go down", ru: "держаться на поверхности воды и не тонуть", uz: "suv ustida turmoq, cho‘kmaslik" }, tr: { ru: "плавать (на поверхности)", uz: "suzib turmoq" }, ex: "Wood floats on water.", exTr: { ru: "Дерево плавает на воде.", uz: "Yog‘och suv ustida suzib turadi." } },
          { w: "sink", ipa: "/sɪŋk/", pos: "verb", def: { en: "to go down under water", ru: "уходить под воду", uz: "suv ostiga tushmoq" }, tr: { ru: "тонуть", uz: "cho‘kmoq" }, ex: "A stone sinks if you throw it into a lake.", exTr: { ru: "Камень тонет, если бросить его в озеро.", uz: "Toshni ko‘lga tashlasangiz, u cho‘kadi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Ms Karimova", voice: "f", text: "Today we're talking about water. Timur, what happens if you heat water to 100 degrees?", tr: { ru: "Сегодня мы говорим о воде. Тимур, что происходит, если нагреть воду до 100 градусов?", uz: "Bugun suv haqida gaplashamiz. Temur, suvni 100 darajagacha qizdirsangiz nima bo‘ladi?" } },
          { who: "Timur", voice: "m", text: "It boils.", tr: { ru: "Она кипит.", uz: "U qaynaydi." } },
          { who: "Ms Karimova", voice: "f", text: "Right. And what happens if you put water in the freezer?", tr: { ru: "Верно. А что происходит, если поставить воду в морозилку?", uz: "To‘g‘ri. Suvni muzlatgichga qo‘ysangiz-chi?" } },
          { who: "Madina", voice: "f2", text: "It freezes. Water turns into ice at zero degrees.", tr: { ru: "Она замерзает. Вода превращается в лёд при нуле градусов.", uz: "U muzlaydi. Suv nol darajada muzga aylanadi." } },
          { who: "Ms Karimova", voice: "f", text: "Good. And if you leave the ice in the sun?", tr: { ru: "Хорошо. А если оставить лёд на солнце?", uz: "Yaxshi. Muzni quyoshda qoldirsangiz-chi?" } },
          { who: "Timur", voice: "m", text: "It melts, of course!", tr: { ru: "Он тает, конечно!", uz: "U eriydi, albatta!" } },
          { who: "Ms Karimova", voice: "f", text: "Last question. What happens if you pour oil into water?", tr: { ru: "Последний вопрос. Что происходит, если налить масло в воду?", uz: "Oxirgi savol. Suvga yog‘ quysangiz nima bo‘ladi?" } },
          { who: "Madina", voice: "f2", text: "The oil floats. It doesn't mix with water.", tr: { ru: "Масло плавает сверху. Оно не смешивается с водой.", uz: "Yog‘ suv ustida qoladi. U suv bilan aralashmaydi." } },
          { who: "Ms Karimova", voice: "f", text: "Excellent. You both know your facts!", tr: { ru: "Отлично. Вы оба знаете факты!", uz: "A’lo. Ikkalangiz ham faktlarni bilasiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "If you will heat ice, it melts.", right: "If you heat ice, it melts.",
            why: { en: "No will after if. A general fact uses the present simple in both parts.", ru: "После if не ставится will. Общий факт — Present Simple в обеих частях.", uz: "If dan keyin will qo‘yilmaydi. Umumiy fakt — ikkala qismda ham Present Simple." },
          },
          {
            wrong: "If you heat ice it melts.", right: "If you heat ice, it melts.",
            why: { en: "When the if-part comes first, put a comma after it.", ru: "Если часть с if стоит первой, после неё нужна запятая.", uz: "If qismi birinchi kelsa, undan keyin vergul kerak." },
          },
          {
            wrong: "When water boil, it turns into steam.", right: "When water boils, it turns into steam.",
            why: { en: "Water = it, so the verb needs -s, also in the if/when part.", ru: "Water = it, поэтому глаголу нужно -s — и в части с if/when тоже.", uz: "Water = it, shuning uchun fe’lga -s kerak — if/when qismida ham." },
          },
          {
            wrong: "Water boils, if you heat it.", right: "Water boils if you heat it.",
            why: { en: "When the result comes first, we don't use a comma before if.", ru: "Если результат стоит первым, запятая перед if не ставится (в отличие от русского «, если»).", uz: "Natija birinchi kelsa, if oldidan vergul qo‘yilmaydi." },
          },
          {
            wrong: "If it rains, I am take an umbrella.", right: "If it rains, I take an umbrella.",
            why: { en: "Present simple has no am/is/are before a normal verb: I take.", ru: "В Present Simple перед обычным глаголом нет am/is/are: I take.", uz: "Present Simple da oddiy fe’ldan oldin am/is/are qo‘yilmaydi: I take." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e1", kind: "mc", instr: CHOOSE,
          prompt: "If you put ice in the sun, it ___.",
          options: ["melts", "melt", "melting"], answer: 0,
          wrong: {
            1: { en: "Ice = it, so the verb needs -s.", ru: "Ice = it, поэтому глаголу нужно -s.", uz: "Ice = it, shuning uchun fe’lga -s kerak." },
            2: { en: "-ing alone is not a verb form here. Use the present simple.", ru: "Одна форма на -ing здесь не подходит. Нужен Present Simple.", uz: "Yolg‘iz -ing shakli bu yerda to‘g‘ri kelmaydi. Present Simple kerak." },
          },
          hint: { en: "A fact: present simple, it + -s.", ru: "Факт: Present Simple, it + -s.", uz: "Fakt: Present Simple, it + -s." },
          why: { en: "This is always true, so both parts are present simple: If you put ice in the sun, it melts.", ru: "Это верно всегда, поэтому обе части в Present Simple: If you put ice in the sun, it melts.", uz: "Bu doim to‘g‘ri, shuning uchun ikkala qism ham Present Simple da: If you put ice in the sun, it melts." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e2", kind: "mc", instr: CHOOSE,
          prompt: "We use the zero conditional for…",
          options: ["things that are always true", "one plan for next Saturday", "finished actions in the past"], answer: 0,
          wrong: {
            1: { en: "One future situation needs the first conditional (will).", ru: "Для одной ситуации в будущем нужно первое условное (will).", uz: "Kelajakdagi bitta vaziyat uchun birinchi tur shart gap (will) kerak." },
          },
          hint: { en: "Think of scientific facts.", ru: "Вспомните научные факты.", uz: "Ilmiy faktlarni eslang." },
          why: { en: "The zero conditional is for facts, rules of nature and habits: If you heat water, it boils.", ru: "Нулевое условное — для фактов, законов природы и привычек: If you heat water, it boils.", uz: "Nol shart gap faktlar, tabiat qonunlari va odatlar uchun: If you heat water, it boils." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e3", kind: "fill", instr: FILL_VERB,
          prompt: "If you ___ (mix) blue and yellow, you get green.",
          answer: ["mix"],
          tr: { ru: "Если смешать синий и жёлтый, получится зелёный.", uz: "Ko‘k va sariqni aralashtirsangiz, yashil rang hosil bo‘ladi." },
          hint: { en: "Subject: you. Present simple.", ru: "Подлежащее: you. Present Simple.", uz: "Ega: you. Present Simple." },
          why: { en: "With you, the present simple is the base verb: If you mix…", ru: "С you в Present Simple используется начальная форма глагола: If you mix…", uz: "You bilan Present Simple da fe’lning asosiy shakli ishlatiladi: If you mix…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e4", kind: "fill", instr: FILL_VERB,
          prompt: "Wood ___ (float) if you put it in water.",
          answer: ["floats"],
          tr: { ru: "Дерево плавает, если положить его в воду.", uz: "Yog‘ochni suvga solsangiz, u suzib turadi." },
          hint: { en: "Wood = it.", ru: "Wood = it.", uz: "Wood = it." },
          why: { en: "Wood is it, so the present simple takes -s: Wood floats.", ru: "Wood — это it, поэтому в Present Simple добавляем -s: Wood floats.", uz: "Wood — bu it, shuning uchun Present Simple da -s qo‘shiladi: Wood floats." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e5", kind: "fill", instr: FILL_VERB,
          prompt: "If my sister doesn't sleep enough, she ___ (get) angry.",
          answer: ["gets"],
          tr: { ru: "Если моя сестра не высыпается, она злится.", uz: "Singlim yetarlicha uxlamasa, jahli chiqadi." },
          hint: { en: "she → verb + -s.", ru: "she → глагол + -s.", uz: "she → fe’l + -s." },
          why: { en: "It is a habit, so present simple; with she: she gets.", ru: "Это привычка, поэтому Present Simple; с she: she gets.", uz: "Bu odat, shuning uchun Present Simple; she bilan: she gets." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e6", kind: "match",
          instr: { en: "Match the condition with the result.", ru: "Соедините условие с результатом.", uz: "Shartni natija bilan moslang." },
          pairs: [
            { en: "If you heat ice,", m: { en: "…it melts.", ru: "…он тает.", uz: "…u eriydi." } },
            { en: "If you drop a glass,", m: { en: "…it breaks.", ru: "…он разбивается.", uz: "…u sinadi." } },
            { en: "If you put a stone in water,", m: { en: "…it sinks.", ru: "…он тонет.", uz: "…u cho‘kadi." } },
            { en: "If you press the red button,", m: { en: "…the machine stops.", ru: "…машина останавливается.", uz: "…mashina to‘xtaydi." } },
          ],
          hint: { en: "Think about what always happens.", ru: "Подумайте, что происходит всегда.", uz: "Doim nima bo‘lishini o‘ylang." },
          why: { en: "These are facts: ice melts, glass breaks, stones sink, a stop button stops a machine.", ru: "Это факты: лёд тает, стекло бьётся, камни тонут, кнопка «стоп» останавливает машину.", uz: "Bular faktlar: muz eriydi, shisha sinadi, tosh cho‘kadi, «stop» tugmasi mashinani to‘xtatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e7", kind: "order", instr: ORDER,
          words: ["If", "you", "heat", "water,", "it", "boils."],
          tr: { ru: "Если нагреть воду, она кипит.", uz: "Suvni qizdirsangiz, u qaynaydi." },
          hint: { en: "Start with If. The comma comes after the condition.", ru: "Начните с If. Запятая стоит после условия.", uz: "If bilan boshlang. Vergul shartdan keyin keladi." },
          why: { en: "If + present simple, present simple: If you heat water, it boils.", ru: "If + Present Simple, Present Simple: If you heat water, it boils.", uz: "If + Present Simple, Present Simple: If you heat water, it boils." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e8", kind: "order", instr: ORDER,
          words: ["What", "happens", "if", "you", "press", "this", "button?"],
          tr: { ru: "Что происходит, если нажать эту кнопку?", uz: "Bu tugmani bossangiz nima bo‘ladi?" },
          hint: { en: "Start with What happens…", ru: "Начните с What happens…", uz: "What happens… bilan boshlang." },
          why: { en: "What happens if…? is the usual question about a general result.", ru: "What happens if…? — обычный вопрос об общем результате.", uz: "What happens if…? — umumiy natija haqidagi odatiy savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e9", kind: "fix", instr: FIX,
          sentence: "When water boil, it turns into steam.", at: 2, answer: ["boils"],
          hint: { en: "Water = it.", ru: "Water = it.", uz: "Water = it." },
          why: { en: "Water is it, so the verb in the when-part needs -s too: When water boils…", ru: "Water — это it, поэтому глаголу в части с when тоже нужно -s: When water boils…", uz: "Water — bu it, shuning uchun when qismidagi fe’lga ham -s kerak: When water boils…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e10", kind: "fix", instr: FIX,
          sentence: "If you mix red and white, you gets pink.", at: 7, answer: ["get"],
          hint: { en: "Look at the result part. Who? you.", ru: "Посмотрите на часть с результатом. Кто? you.", uz: "Natija qismiga qarang. Kim? you." },
          why: { en: "With you there is no -s: you get pink.", ru: "С you окончание -s не нужно: you get pink.", uz: "You bilan -s qo‘shilmaydi: you get pink." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["If you heat butter, it melts.", "If you will heat butter, it melts.", "Butter melts if you heat it.", "When you heat butter, it melt."], answer: [0, 2],
          hint: { en: "No will after if, and it needs -s.", ru: "После if нет will, а с it нужно -s.", uz: "If dan keyin will yo‘q, it bilan esa -s kerak." },
          why: {
            en: "1 and 3 are correct (if first + comma, or result first without a comma). 2 has will after if. 4 needs melts.",
            ru: "Верны 1 и 3 (if в начале + запятая или результат в начале без запятой). Во 2 will после if. В 4 нужно melts.",
            uz: "1 va 3 to‘g‘ri (if boshida + vergul yoki natija boshida vergulsiz). 2 da if dan keyin will bor. 4 da melts kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e12", kind: "mc",
          instr: { en: "Where does the comma go?", ru: "Где нужна запятая?", uz: "Vergul qayerga qo‘yiladi?" },
          prompt: "If I'm late my mum worries.",
          options: ["after late", "after If", "after mum"], answer: 0,
          hint: { en: "The comma goes at the end of the if-part.", ru: "Запятая стоит в конце части с if.", uz: "Vergul if qismining oxirida turadi." },
          why: { en: "The if-part is “If I'm late”, so: If I'm late, my mum worries.", ru: "Часть с if — «If I'm late», поэтому: If I'm late, my mum worries.", uz: "If qismi — “If I'm late”, shuning uchun: If I'm late, my mum worries." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e13", kind: "mc",
          instr: { en: "Choose the best ending: give advice.", ru: "Выберите лучшее окончание: дайте совет.", uz: "Eng yaxshi davomni tanlang: maslahat bering." },
          prompt: "If you feel cold, ___",
          options: ["close the window.", "closes the window.", "closing the window."], answer: 0,
          hint: { en: "Advice = imperative (the base verb).", ru: "Совет = повелительное наклонение (начальная форма глагола).", uz: "Maslahat = buyruq mayli (fe’lning asosiy shakli)." },
          why: { en: "if + present, then an imperative for advice: If you feel cold, close the window.", ru: "if + настоящее время, затем повелительное наклонение для совета: If you feel cold, close the window.", uz: "Maslahat uchun if + hozirgi zamon, keyin buyruq mayli: If you feel cold, close the window." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e14", kind: "listen", instr: LISTEN,
          say: "If my little brother eats too many sweets, he gets a stomach ache.",
          prompt: "What happens when the brother eats a lot of sweets?",
          options: ["He feels ill.", "He goes to sleep.", "He wants more sweets."], answer: 0,
          hint: { en: "Listen for the result after the comma.", ru: "Слушайте результат после запятой.", uz: "Verguldan keyingi natijaga quloq soling." },
          why: { en: "He gets a stomach ache = his stomach hurts, he feels ill.", ru: "He gets a stomach ache — у него болит живот, ему плохо.", uz: "He gets a stomach ache — uning qorni og‘riydi, o‘zini yomon his qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e15", kind: "listen", instr: LISTEN,
          say: "When it's very hot in Bukhara, people stay at home in the afternoon.",
          prompt: "What do people in Bukhara do when it's very hot?",
          options: ["They stay at home in the afternoon.", "They go to the park.", "They drink hot tea in the street."], answer: 0,
          hint: { en: "Listen for stay.", ru: "Обратите внимание на слово stay.", uz: "stay so‘ziga quloq soling." },
          why: { en: "When it's very hot, people stay at home in the afternoon — a habit, so present simple.", ru: "Когда очень жарко, люди днём остаются дома — это привычка, поэтому Present Simple.", uz: "Juda issiq bo‘lganda odamlar tushdan keyin uyda qoladi — bu odat, shuning uchun Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond0-e16", kind: "dict", instr: DICT,
          say: "If you don't water plants, they die.",
          answer: ["If you don't water plants, they die.", "If you do not water plants, they die."],
          hint: { en: "Seven words. Comma after plants.", ru: "Семь слов. Запятая после plants.", uz: "Yetti so‘z. plants dan keyin vergul." },
          why: { en: "A fact with a negative condition: If you don't water plants, they die.", ru: "Факт с отрицательным условием: If you don't water plants, they die.", uz: "Inkor shartli fakt: If you don't water plants, they die." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each fact. Say the if-part, pause a little at the comma, then say the result.",
          ru: "Послушайте и повторите каждый факт. Произнесите часть с if, сделайте небольшую паузу на запятой, затем скажите результат.",
          uz: "Har bir faktni tinglang va takrorlang. If qismini ayting, vergulda biroz to‘xtang, keyin natijani ayting.",
        },
        lines: [
          { voice: "f", text: "If you heat ice, it melts.", tr: { ru: "Если нагреть лёд, он тает.", uz: "Muzni qizdirsangiz, u eriydi." } },
          { voice: "m", text: "When it rains, the streets get wet.", tr: { ru: "Когда идёт дождь, улицы становятся мокрыми.", uz: "Yomg‘ir yog‘ganda ko‘chalar ho‘l bo‘ladi." } },
          { voice: "f2", text: "If I drink coffee at night, I don't sleep well.", tr: { ru: "Если я пью кофе на ночь, я плохо сплю.", uz: "Kechasi kofe ichsam, yaxshi uxlay olmayman." } },
          { voice: "m2", text: "Plants die if they don't get water.", tr: { ru: "Растения погибают, если не получают воды.", uz: "O‘simliklar suv olmasa, nobud bo‘ladi." } },
          { voice: "f", text: "If you are tired, go to bed early.", tr: { ru: "Если ты устал, ложись спать пораньше.", uz: "Charchagan bo‘lsang, erta yotib uxla." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write 6 sentences with if or when: two facts about nature, two about your body or health, and two about habits in your family.",
          ru: "Напишите 6 предложений с if или when: два факта о природе, два — о вашем теле или здоровье и два — о привычках в вашей семье.",
          uz: "If yoki when bilan 6 ta gap yozing: tabiat haqida ikkita fakt, tanangiz yoki sog‘lig‘ingiz haqida ikkita va oilangizdagi odatlar haqida ikkita.",
        },
        tips: [
          { en: "Present simple in both parts, and no will.", ru: "Present Simple в обеих частях и никакого will.", uz: "Ikkala qismda ham Present Simple, will yo‘q." },
          { en: "Put a comma when if or when comes first.", ru: "Ставьте запятую, если if или when стоит в начале.", uz: "If yoki when boshida kelsa, vergul qo‘ying." },
          { en: "Remember -s with he, she and it: If my dad is tired, he goes to bed early.", ru: "Не забывайте -s с he, she и it: If my dad is tired, he goes to bed early.", uz: "He, she va it bilan -s ni unutmang: If my dad is tired, he goes to bed early." },
        ],
        model: "If you heat water to 100 degrees, it boils. When the temperature is below zero, water freezes. If I drink coffee in the evening, I don't sleep well. When I don't eat breakfast, I feel hungry at school. When my father comes home late, he is very tired. If my little sister doesn't get enough sleep, she cries a lot.",
        modelTr: {
          ru: "Если нагреть воду до 100 градусов, она кипит. Когда температура ниже нуля, вода замерзает. Если я пью кофе вечером, я плохо сплю. Когда я не завтракаю, я хочу есть в школе. Когда папа приходит домой поздно, он очень устаёт. Если моя младшая сестра не высыпается, она много плачет.",
          uz: "Suvni 100 darajagacha qizdirsangiz, u qaynaydi. Harorat noldan past bo‘lganda suv muzlaydi. Kechqurun kofe ichsam, yaxshi uxlay olmayman. Nonushta qilmasam, maktabda qornim och qoladi. Dadam uyga kech kelganda juda charchagan bo‘ladi. Singlim yetarlicha uxlamasa, ko‘p yig‘laydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-cond0-q1", kind: "mc", instr: CHOOSE,
        prompt: "If you drop an egg, it ___.",
        options: ["breaks", "break", "breaking"], answer: 0,
        hint: { en: "A fact; egg = it.", ru: "Факт; egg = it.", uz: "Fakt; egg = it." },
        why: { en: "Present simple with it: If you drop an egg, it breaks.", ru: "Present Simple с it: If you drop an egg, it breaks.", uz: "It bilan Present Simple: If you drop an egg, it breaks." },
      },
      {
        id: "a2-cond0-q2", kind: "fill", instr: FILL_VERB,
        prompt: "If you put oil in water, it ___ (float).",
        answer: ["floats"],
        tr: { ru: "Если налить масло в воду, оно плавает на поверхности.", uz: "Suvga yog‘ quysangiz, u suv ustida qoladi." },
        hint: { en: "it + -s.", ru: "it + -s.", uz: "it + -s." },
        why: { en: "A fact, present simple: it floats.", ru: "Факт, Present Simple: it floats.", uz: "Fakt, Present Simple: it floats." },
      },
      {
        id: "a2-cond0-q3", kind: "fix", instr: FIX,
        sentence: "If my dog see a cat, it barks.", at: 3, answer: ["sees"],
        hint: { en: "my dog = it.", ru: "my dog = it.", uz: "my dog = it." },
        why: { en: "My dog is it, so: If my dog sees a cat, it barks.", ru: "My dog — это it, поэтому: If my dog sees a cat, it barks.", uz: "My dog — bu it, shuning uchun: If my dog sees a cat, it barks." },
      },
      {
        id: "a2-cond0-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "happens", "if", "you", "heat", "chocolate?"],
        tr: { ru: "Что происходит, если нагреть шоколад?", uz: "Shokoladni qizdirsangiz nima bo‘ladi?" },
        hint: { en: "What happens if + you + verb…?", ru: "What happens if + you + глагол…?", uz: "What happens if + you + fe’l…?" },
        why: { en: "The question about a general result: What happens if you heat chocolate?", ru: "Вопрос об общем результате: What happens if you heat chocolate?", uz: "Umumiy natija haqidagi savol: What happens if you heat chocolate?" },
      },
      {
        id: "a2-cond0-q5", kind: "mc",
        instr: { en: "Which sentence is a zero conditional (always true)?", ru: "Какое предложение — нулевое условное (верно всегда)?", uz: "Qaysi gap nol shart gap (doim to‘g‘ri)?" },
        prompt: "Choose one.",
        options: ["If you heat ice, it melts.", "If it rains tomorrow, we'll stay at home.", "I'll call you when I arrive."], answer: 0,
        hint: { en: "Present + present, a fact.", ru: "Настоящее + настоящее, факт.", uz: "Hozirgi + hozirgi, fakt." },
        why: { en: "Only the first is a general fact with present + present. The others are about one future situation.", ru: "Только первое — общий факт с настоящим + настоящим. Остальные — об одной ситуации в будущем.", uz: "Faqat birinchisi hozirgi + hozirgi zamondagi umumiy fakt. Qolganlari kelajakdagi bitta vaziyat haqida." },
      },
    ],
  },
  {
    id: "a2-cond1", level: "a2", unit: "a2-u7", title: "First conditional",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about real possibilities in the future with if + present simple, will + verb, and use unless, might and can in the result.",
      ru: "Вы научитесь говорить о реальных возможностях в будущем с помощью if + Present Simple, will + глагол, а также использовать unless, might и can в главной части.",
      uz: "Siz if + Present Simple, will + fe’l yordamida kelajakdagi real imkoniyatlar haqida gapirishni hamda natija qismida unless, might va can ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "If + present, will + verb", ru: "If + настоящее, will + глагол", uz: "If + hozirgi zamon, will + fe’l" },
        body: {
          en: "We use the first conditional for a real situation in the future that is possible, and its result. The if-part uses the present simple, even though we are talking about the future. The result uses will / won't + the base verb. You can start with either part: if first → comma; result first → no comma.",
          ru: "Первое условное (first conditional) описывает реальную, возможную ситуацию в будущем и её результат. В части с if используется Present Simple, хотя речь идёт о будущем. В главной части — will / won't + начальная форма глагола. Начинать можно с любой части: if в начале → запятая; результат в начале → без запятой.",
          uz: "Birinchi tur shart gap (first conditional) kelajakdagi real, bo‘lishi mumkin bo‘lgan vaziyat va uning natijasi haqida gapiradi. If qismida kelajak haqida gapirsak ham Present Simple ishlatiladi. Natija qismida — will / won't + fe’lning asosiy shakli. Gapni istalgan qismdan boshlash mumkin: if boshida → vergul; natija boshida → vergulsiz.",
        },
        rules: [
          { en: "If it rains, we'll stay at home. (rains = present, 'll stay = future)", ru: "If it rains, we'll stay at home. (rains — настоящее, 'll stay — будущее)", uz: "If it rains, we'll stay at home. (rains — hozirgi zamon, 'll stay — kelasi zamon)" },
          { en: "Negative: If you don't hurry, you'll miss the bus. · If it's cold, I won't go out.", ru: "Отрицание: If you don't hurry, you'll miss the bus. · If it's cold, I won't go out.", uz: "Inkor: If you don't hurry, you'll miss the bus. · If it's cold, I won't go out." },
          { en: "Question: What will you do if the shop is closed?", ru: "Вопрос: What will you do if the shop is closed?", uz: "So‘roq: What will you do if the shop is closed?" },
          { en: "will → 'll (I'll, you'll, she'll) · will not → won't", ru: "will → 'll (I'll, you'll, she'll) · will not → won't", uz: "will → 'll (I'll, you'll, she'll) · will not → won't" },
        ],
        pattern: "If + present simple, will / won't + base verb",
      },
      {
        t: "explain",
        head: { en: "The big rule: never will after if", ru: "Главное правило: после if никогда не ставится will", uz: "Asosiy qoida: if dan keyin hech qachon will qo‘yilmaydi" },
        body: {
          en: "In Russian we say «Если завтра пойдёт дождь» with a future verb, and in Uzbek «Ertaga yomg‘ir yog‘sa» has a special -sa form. In English the if-part always stays in the present simple: If it rains tomorrow (NOT If it will rain). The future idea is already in will in the other part. This is the most common mistake with conditionals, so check every if you write!",
          ru: "По-русски мы говорим «Если завтра пойдёт дождь» — с глаголом в будущем времени. В английском часть с if всегда остаётся в Present Simple: If it rains tomorrow (НЕ If it will rain). Будущее уже выражено словом will в другой части. Это самая частая ошибка в условных предложениях, поэтому проверяйте каждое if, которое пишете!",
          uz: "O‘zbek tilida «Ertaga yomg‘ir yog‘sa» deymiz — fe’lning maxsus -sa shakli bilan, rus tilida esa kelasi zamon ishlatiladi. Ingliz tilida if qismi har doim Present Simple da qoladi: If it rains tomorrow (If it will rain — XATO). Kelajak ma’nosi boshqa qismdagi will da allaqachon bor. Bu shart gaplardagi eng ko‘p uchraydigan xato, shuning uchun yozgan har bir if ingizni tekshiring!",
        },
        rules: [
          { en: "✗ If it will rain… → ✓ If it rains…", ru: "✗ If it will rain… → ✓ If it rains…", uz: "✗ If it will rain… → ✓ If it rains…" },
          { en: "The same when if is second: I'll call you if I have time (NOT if I will have).", ru: "То же, когда if стоит вторым: I'll call you if I have time (НЕ if I will have).", uz: "If ikkinchi kelganda ham xuddi shunday: I'll call you if I have time (if I will have — XATO)." },
          { en: "he / she / it → -s in the if-part: If Aziz calls, I'll tell him.", ru: "he / she / it → -s в части с if: If Aziz calls, I'll tell him.", uz: "he / she / it → if qismida -s: If Aziz calls, I'll tell him." },
        ],
        pattern: "if + present ✓ · if + will ✗",
      },
      {
        t: "explain",
        head: { en: "unless, might, can — and zero or first?", ru: "unless, might, can — и нулевое или первое?", uz: "unless, might, can — nol yoki birinchi?" },
        body: {
          en: "unless means if … not: Unless you hurry, you'll be late = If you don't hurry, you'll be late. Don't add not after unless. In the result you can also use might (maybe will), can (it is possible / allowed) or an imperative. Use the zero conditional for things that are always true; use the first conditional for one real situation in the future.",
          ru: "unless значит if … not (если не): Unless you hurry, you'll be late = If you don't hurry, you'll be late. После unless не добавляйте not. В главной части можно также использовать might (может быть, will), can (можно / возможно) или повелительное наклонение. Нулевое условное — для того, что верно всегда; первое — для одной реальной ситуации в будущем.",
          uz: "unless — if … not (agar … -masa) degani: Unless you hurry, you'll be late = If you don't hurry, you'll be late. Unless dan keyin not qo‘shmang. Natija qismida might (balki, will), can (mumkin / ruxsat bor) yoki buyruq maylini ham ishlatish mumkin. Doim to‘g‘ri narsalar uchun nol shart gap; kelajakdagi bitta real vaziyat uchun birinchi tur shart gap ishlatiladi.",
        },
        rules: [
          { en: "unless = if … not: Unless you study, you won't pass. (NOT Unless you don't study)", ru: "unless = if … not: Unless you study, you won't pass. (НЕ Unless you don't study)", uz: "unless = if … not: Unless you study, you won't pass. (Unless you don't study — XATO)" },
          { en: "might = maybe: If we leave now, we might catch the train.", ru: "might = возможно: If we leave now, we might catch the train.", uz: "might = balki: If we leave now, we might catch the train." },
          { en: "can = it is possible / allowed: If you finish early, you can go home.", ru: "can = можно: If you finish early, you can go home.", uz: "can = mumkin: If you finish early, you can go home." },
          { en: "Imperative: If you see Dilnoza, tell her to call me.", ru: "Повелительное наклонение: If you see Dilnoza, tell her to call me.", uz: "Buyruq mayli: If you see Dilnoza, tell her to call me." },
        ],
        pattern: "If …, will / won't / might / can / imperative",
      },
      {
        t: "examples",
        items: [
          { en: "If it rains, we'll stay at home.", tr: { ru: "Если пойдёт дождь, мы останемся дома.", uz: "Yomg‘ir yog‘sa, uyda qolamiz." }, hl: "If it rains" },
          { en: "If you don't hurry, you'll miss the bus.", tr: { ru: "Если ты не поторопишься, ты опоздаешь на автобус.", uz: "Shoshilmasang, avtobusga ulgurmay qolasan." }, hl: "you'll miss" },
          { en: "If I pass my exam, my parents will be very happy.", tr: { ru: "Если я сдам экзамен, мои родители будут очень рады.", uz: "Imtihondan o‘tsam, ota-onam juda xursand bo‘ladi." }, hl: "will be" },
          {
            en: "She won't come to the party if she has a lot of homework.", tr: { ru: "Она не придёт на вечеринку, если у неё будет много домашней работы.", uz: "Uy vazifasi ko‘p bo‘lsa, u ziyofatga kelmaydi." }, hl: "if she has",
            note: { en: "if she has, NOT if she will have. No comma: the result comes first.", ru: "if she has, а НЕ if she will have. Запятой нет: результат стоит первым.", uz: "if she has, if she will have emas. Vergul yo‘q: natija birinchi kelgan." },
          },
          { en: "What will you do if the shop is closed?", tr: { ru: "Что ты будешь делать, если магазин будет закрыт?", uz: "Do‘kon yopiq bo‘lsa, nima qilasan?" }, hl: "What will you do" },
          {
            en: "If Aziz calls, I'll tell him the news.", tr: { ru: "Если Азиз позвонит, я расскажу ему новость.", uz: "Aziz qo‘ng‘iroq qilsa, unga yangilikni aytaman." }, hl: "If Aziz calls",
            note: { en: "Present simple with -s, even though it is about the future.", ru: "Present Simple с -s, хотя речь о будущем.", uz: "Kelajak haqida bo‘lsa ham, -s bilan Present Simple." },
          },
          {
            en: "Unless you study, you won't pass the test.", tr: { ru: "Если ты не будешь заниматься, ты не сдашь тест.", uz: "O‘qimasang, testdan o‘tolmaysan." }, hl: "Unless you study",
            note: { en: "unless = if not, so there is no not after it.", ru: "unless = if not (если не), поэтому после него нет not.", uz: "unless = if not (agar … -masa), shuning uchun undan keyin not yo‘q." },
          },
          { en: "If we leave now, we might get there on time.", tr: { ru: "Если мы выйдем сейчас, мы, может быть, успеем вовремя.", uz: "Hozir chiqsak, balki vaqtida yetib borarmiz." }, hl: "might get" },
          { en: "If you finish early, you can go home.", tr: { ru: "Если ты закончишь рано, можешь идти домой.", uz: "Erta tugatsang, uyga ketishing mumkin." }, hl: "you can go" },
          { en: "If you see Dilnoza, tell her to call me.", tr: { ru: "Если увидишь Дильнозу, скажи ей, чтобы она мне позвонила.", uz: "Dilnozani ko‘rsang, menga qo‘ng‘iroq qilsin deb ayt." }, hl: "tell her" },
          { en: "If the weather is nice on Sunday, we're going to have a picnic.", tr: { ru: "Если в воскресенье будет хорошая погода, мы устроим пикник.", uz: "Yakshanba kuni havo yaxshi bo‘lsa, piknik qilamiz." }, hl: "we're going to have" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to be too late for a bus, train or plane", ru: "опоздать на автобус, поезд или самолёт", uz: "avtobus, poyezd yoki samolyotga kechikib qolmoq" }, tr: { ru: "опоздать (на транспорт), пропустить", uz: "ulgurmay qolmoq" }, ex: "Hurry up or we'll miss the train!", exTr: { ru: "Поторопись, а то опоздаем на поезд!", uz: "Shoshil, bo‘lmasa poyezdga ulgurmaymiz!" } },
          { w: "pass", ipa: "/pɑːs/", pos: "verb", def: { en: "to get a good enough result in an exam", ru: "получить достаточно хороший результат на экзамене, сдать", uz: "imtihonda yetarli natija olmoq" }, tr: { ru: "сдать (экзамен)", uz: "(imtihondan) o‘tmoq" }, ex: "I hope I pass my driving test.", exTr: { ru: "Надеюсь, я сдам экзамен по вождению.", uz: "Haydovchilik imtihonidan o‘taman deb umid qilaman." } },
          { w: "fail", ipa: "/feɪl/", pos: "verb", def: { en: "not to pass an exam", ru: "не сдать экзамен, провалить", uz: "imtihondan o‘ta olmaslik" }, tr: { ru: "провалить", uz: "yiqilmoq (imtihondan)" }, ex: "If you don't study, you'll fail.", exTr: { ru: "Если не будешь заниматься, провалишь экзамен.", uz: "O‘qimasang, imtihondan yiqilasan." } },
          { w: "hurry", ipa: "/ˈhʌri/", pos: "verb", def: { en: "to do something or go somewhere quickly", ru: "делать что-то или идти куда-то быстро", uz: "biror ishni tez qilmoq yoki tez bormoq" }, tr: { ru: "торопиться", uz: "shoshilmoq" }, ex: "Hurry! The film starts in five minutes.", exTr: { ru: "Быстрее! Фильм начинается через пять минут.", uz: "Shoshil! Film besh daqiqadan keyin boshlanadi." } },
          { w: "unless", ipa: "/ənˈles/", pos: "conjunction", def: { en: "if … not", ru: "если … не", uz: "agar … -masa" }, tr: { ru: "если не", uz: "agar … -masa" }, ex: "I won't go unless you come with me.", exTr: { ru: "Я не пойду, если ты не пойдёшь со мной.", uz: "Sen men bilan bormasang, men bormayman." } },
          { w: "might", ipa: "/maɪt/", pos: "modal verb", def: { en: "maybe will; used for a possibility", ru: "может быть, возможно (будет)", uz: "balki; ehtimolni bildiradi" }, tr: { ru: "может быть", uz: "balki" }, ex: "Take a jacket. It might be cold tonight.", exTr: { ru: "Возьми куртку. Вечером может быть холодно.", uz: "Kurtka ol. Kechqurun sovuq bo‘lishi mumkin." } },
          { w: "on time", ipa: "/ɒn ˈtaɪm/", pos: "phrase", def: { en: "at the right time, not late", ru: "в нужное время, не опаздывая", uz: "kerakli vaqtda, kechikmasdan" }, tr: { ru: "вовремя", uz: "o‘z vaqtida" }, ex: "The train left on time.", exTr: { ru: "Поезд отправился вовремя.", uz: "Poyezd o‘z vaqtida jo‘nadi." } },
          { w: "get lost", ipa: "/ɡet ˈlɒst/", pos: "phrase", def: { en: "not to know where you are or how to go somewhere", ru: "не знать, где ты и куда идти; заблудиться", uz: "qayerdaligingni yoki qayoqqa borishni bilmay qolmoq" }, tr: { ru: "заблудиться", uz: "adashib qolmoq" }, ex: "Take a map, or you'll get lost.", exTr: { ru: "Возьми карту, а то заблудишься.", uz: "Xarita ol, bo‘lmasa adashib qolasan." } },
          { w: "catch a cold", ipa: "/ˌkætʃ ə ˈkəʊld/", pos: "phrase", def: { en: "to become ill with a cold", ru: "заболеть простудой", uz: "shamollab qolmoq" }, tr: { ru: "простудиться", uz: "shamollamoq" }, ex: "Put on a hat or you'll catch a cold.", exTr: { ru: "Надень шапку, а то простудишься.", uz: "Shapka kiy, bo‘lmasa shamollab qolasan." } },
          { w: "borrow", ipa: "/ˈbɒrəʊ/", pos: "verb", def: { en: "to take something for a short time and give it back", ru: "взять что-то на время и потом вернуть", uz: "biror narsani vaqtincha olib, keyin qaytarmoq" }, tr: { ru: "брать взаймы", uz: "qarzga olmoq" }, ex: "Can I borrow your pen?", exTr: { ru: "Можно взять твою ручку?", uz: "Ruchkangni olib tursam bo‘ladimi?" } },
          { w: "promise", ipa: "/ˈprɒmɪs/", pos: "verb", def: { en: "to say that you will certainly do something", ru: "сказать, что ты обязательно что-то сделаешь", uz: "biror ishni albatta qilishingizni aytmoq" }, tr: { ru: "обещать", uz: "va’da bermoq" }, ex: "I promise I'll call you tonight.", exTr: { ru: "Обещаю, я позвоню тебе вечером.", uz: "Va’da beraman, kechqurun senga qo‘ng‘iroq qilaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Are we still going to Samarkand on Saturday?", tr: { ru: "Мы всё ещё едем в Самарканд в субботу?", uz: "Shanba kuni baribir Samarqandga boramizmi?" } },
          { who: "Timur", voice: "m", text: "Yes, if the weather is good. If it rains, we'll go next week.", tr: { ru: "Да, если будет хорошая погода. Если пойдёт дождь, поедем на следующей неделе.", uz: "Ha, havo yaxshi bo‘lsa. Yomg‘ir yog‘sa, keyingi hafta boramiz." } },
          { who: "Madina", voice: "f", text: "OK. What time will we leave?", tr: { ru: "Хорошо. Во сколько мы выезжаем?", uz: "Mayli. Soat nechada jo‘naymiz?" } },
          { who: "Timur", voice: "m", text: "If we take the seven o'clock train, we'll be there before ten.", tr: { ru: "Если мы сядем на поезд в семь, мы будем там до десяти.", uz: "Soat yettidagi poyezdga chiqsak, o‘ngacha u yerda bo‘lamiz." } },
          { who: "Madina", voice: "f", text: "Seven? That's early! If I don't set an alarm, I won't wake up.", tr: { ru: "В семь? Это рано! Если я не поставлю будильник, я не проснусь.", uz: "Yettida? Bu erta-ku! Budilnik qo‘ymasam, uyg‘onmayman." } },
          { who: "Timur", voice: "m", text: "Set two alarms! And unless we buy the tickets today, there won't be any seats.", tr: { ru: "Поставь два будильника! И если мы не купим билеты сегодня, мест не будет.", uz: "Ikkita budilnik qo‘y! Va bugun chipta olmasak, joy qolmaydi." } },
          { who: "Madina", voice: "f", text: "Don't worry. I'll buy them tonight. If there aren't any seats, I'll call you.", tr: { ru: "Не волнуйся. Я куплю их сегодня вечером. Если мест не будет, я тебе позвоню.", uz: "Xavotir olma. Bugun kechqurun olaman. Joy bo‘lmasa, senga qo‘ng‘iroq qilaman." } },
          { who: "Timur", voice: "m", text: "Great. If we have time, we might see the Registan at sunset too.", tr: { ru: "Отлично. Если будет время, может быть, посмотрим ещё и Регистан на закате.", uz: "Zo‘r. Vaqtimiz bo‘lsa, balki kun botishida Registonni ham ko‘rarmiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "If it will rain, we will stay at home.", right: "If it rains, we will stay at home.",
            why: { en: "Never will after if. Russian «если пойдёт» is future, but English uses the present simple: If it rains.", ru: "После if никогда не ставится will. По-русски «если пойдёт» — будущее время, а в английском — Present Simple: If it rains.", uz: "If dan keyin hech qachon will qo‘yilmaydi. Ingliz tilida Present Simple ishlatiladi: If it rains." },
          },
          {
            wrong: "I'll call you if I will have time.", right: "I'll call you if I have time.",
            why: { en: "The rule is the same when if is in the second part: if + present.", ru: "Правило то же, когда if во второй части: if + настоящее время.", uz: "If ikkinchi qismda bo‘lganda ham qoida bir xil: if + hozirgi zamon." },
          },
          {
            wrong: "If I see him tomorrow, I tell him.", right: "If I see him tomorrow, I'll tell him.",
            why: { en: "A future result needs will: I'll tell him.", ru: "Результату в будущем нужен will: I'll tell him.", uz: "Kelajakdagi natijaga will kerak: I'll tell him." },
          },
          {
            wrong: "Unless you don't hurry, you'll be late.", right: "Unless you hurry, you'll be late.",
            why: { en: "unless already means if … not. Don't add another not.", ru: "unless уже значит «если не». Второе not не нужно.", uz: "unless allaqachon «agar … -masa» degani. Yana not qo‘shilmaydi." },
          },
          {
            wrong: "If he don't call, I'll be worried.", right: "If he doesn't call, I'll be worried.",
            why: { en: "The if-part is present simple, so he needs doesn't.", ru: "Часть с if — Present Simple, поэтому с he нужно doesn't.", uz: "If qismi Present Simple da, shuning uchun he bilan doesn't kerak." },
          },
          {
            wrong: "What you will do if you lose your phone?", right: "What will you do if you lose your phone?",
            why: { en: "In a question, will comes before the subject: What will you do…?", ru: "В вопросе will стоит перед подлежащим: What will you do…?", uz: "So‘roq gapda will egadan oldin keladi: What will you do…?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e1", kind: "mc", instr: CHOOSE,
          prompt: "If it ___ tomorrow, we'll stay at home.",
          options: ["rains", "will rain", "rained"], answer: 0,
          wrong: {
            1: { en: "Never will after if — even about tomorrow.", ru: "После if никогда не ставится will — даже если речь о завтра.", uz: "If dan keyin hech qachon will qo‘yilmaydi — ertaga haqida bo‘lsa ham." },
            2: { en: "rained is past. We are talking about tomorrow.", ru: "rained — прошедшее время. А мы говорим о завтра.", uz: "rained — o‘tgan zamon. Biz esa ertaga haqida gapiryapmiz." },
          },
          hint: { en: "if + present simple.", ru: "if + Present Simple.", uz: "if + Present Simple." },
          why: { en: "First conditional: If it rains tomorrow, we'll stay at home.", ru: "Первое условное: If it rains tomorrow, we'll stay at home.", uz: "Birinchi tur shart gap: If it rains tomorrow, we'll stay at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e2", kind: "mc", instr: CHOOSE,
          prompt: "If you don't hurry, you ___ the bus.",
          options: ["'ll miss", "will missing", "missed"], answer: 0,
          hint: { en: "will / 'll + base verb.", ru: "will / 'll + начальная форма глагола.", uz: "will / 'll + fe’lning asosiy shakli." },
          why: { en: "The result is in the future: you'll miss (= you will miss) the bus.", ru: "Результат в будущем: you'll miss (= you will miss) the bus.", uz: "Natija kelajakda: you'll miss (= you will miss) the bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e3", kind: "fill", instr: FILL_VERB,
          prompt: "If Aziz ___ (call), I'll tell him the news.",
          answer: ["calls"],
          tr: { ru: "Если Азиз позвонит, я расскажу ему новость.", uz: "Aziz qo‘ng‘iroq qilsa, unga yangilikni aytaman." },
          hint: { en: "if + present simple; Aziz = he.", ru: "if + Present Simple; Aziz = he.", uz: "if + Present Simple; Aziz = he." },
          why: { en: "Present simple with he: If Aziz calls… (not will call).", ru: "Present Simple с he: If Aziz calls… (не will call).", uz: "He bilan Present Simple: If Aziz calls… (will call emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e4", kind: "fill",
          instr: { en: "Write will + the verb (you can use 'll).", ru: "Напишите will + глагол (можно 'll).", uz: "will + fe’lni yozing ('ll ham mumkin)." },
          prompt: "If you study hard, you ___ (pass) the exam.",
          answer: ["will pass", "'ll pass"],
          tr: { ru: "Если будешь усердно заниматься, сдашь экзамен.", uz: "Qattiq o‘qisang, imtihondan o‘tasan." },
          hint: { en: "The result part: will + base verb.", ru: "Главная часть: will + начальная форма.", uz: "Natija qismi: will + asosiy shakl." },
          why: { en: "The result is in the future: you will pass / you'll pass.", ru: "Результат в будущем: you will pass / you'll pass.", uz: "Natija kelajakda: you will pass / you'll pass." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e5", kind: "fill",
          instr: { en: "Write the negative future form.", ru: "Напишите отрицательную форму будущего времени.", uz: "Kelasi zamonning inkor shaklini yozing." },
          prompt: "If you eat all that cake now, you ___ (not / be) hungry at dinner.",
          answer: ["won't be", "will not be"],
          tr: { ru: "Если ты сейчас съешь весь этот торт, ты не захочешь есть за ужином.", uz: "Hozir hamma tortni yeb qo‘ysang, kechki ovqatda qorning och bo‘lmaydi." },
          hint: { en: "will not = won't.", ru: "will not = won't.", uz: "will not = won't." },
          why: { en: "Negative result: you won't be (= will not be) hungry.", ru: "Отрицательный результат: you won't be (= will not be) hungry.", uz: "Inkor natija: you won't be (= will not be) hungry." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e6", kind: "match",
          instr: { en: "Match the condition with the result.", ru: "Соедините условие с результатом.", uz: "Shartni natija bilan moslang." },
          pairs: [
            { en: "If I miss the last bus,", m: { en: "…I'll take a taxi.", ru: "…я возьму такси.", uz: "…taksiga o‘tiraman." } },
            { en: "If you're hungry,", m: { en: "…I'll make you a sandwich.", ru: "…я сделаю тебе бутерброд.", uz: "…senga buterbrod qilib beraman." } },
            { en: "If it's sunny on Sunday,", m: { en: "…we'll go to the park.", ru: "…мы пойдём в парк.", uz: "…parkka boramiz." } },
            { en: "Unless you take a map,", m: { en: "…you'll get lost.", ru: "…ты заблудишься.", uz: "…adashib qolasan." } },
          ],
          hint: { en: "Which result makes sense?", ru: "Какой результат логичен?", uz: "Qaysi natija mantiqan to‘g‘ri?" },
          why: { en: "Each if-part has one logical result. Unless you take a map = if you don't take a map → you'll get lost.", ru: "У каждого условия один логичный результат. Unless you take a map = если не возьмёшь карту → заблудишься.", uz: "Har bir shartning bitta mantiqiy natijasi bor. Unless you take a map = xarita olmasang → adashib qolasan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "will", "you", "do", "if", "you", "lose", "your", "phone?"],
          tr: { ru: "Что ты будешь делать, если потеряешь телефон?", uz: "Telefoningni yo‘qotib qo‘ysang nima qilasan?" },
          hint: { en: "What will + subject + verb, then if…", ru: "What will + подлежащее + глагол, затем if…", uz: "What will + ega + fe’l, keyin if…" },
          why: { en: "In the question, will comes before you: What will you do if you lose your phone?", ru: "В вопросе will стоит перед you: What will you do if you lose your phone?", uz: "So‘roq gapda will you dan oldin keladi: What will you do if you lose your phone?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e8", kind: "order", instr: ORDER,
          words: ["If", "I", "have", "time,", "I'll", "help", "you."], extra: ["will"],
          tr: { ru: "Если у меня будет время, я тебе помогу.", uz: "Vaqtim bo‘lsa, senga yordam beraman." },
          hint: { en: "One word is extra. Remember the big rule about if.", ru: "Одно слово лишнее. Вспомните главное правило про if.", uz: "Bitta so‘z ortiqcha. If haqidagi asosiy qoidani eslang." },
          why: { en: "If I have time, I'll help you. “will” is extra: no will after if.", ru: "If I have time, I'll help you. will лишнее: после if will не ставится.", uz: "If I have time, I'll help you. “will” ortiqcha: if dan keyin will qo‘yilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e9", kind: "fix", instr: FIX,
          sentence: "If he come late, the teacher will be angry.", at: 2, answer: ["comes"],
          hint: { en: "if + present simple with he.", ru: "if + Present Simple с he.", uz: "he bilan if + Present Simple." },
          why: { en: "He needs -s in the present simple: If he comes late…", ru: "С he в Present Simple нужно -s: If he comes late…", uz: "He bilan Present Simple da -s kerak: If he comes late…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e10", kind: "fix", instr: FIX,
          sentence: "Unless you don't hurry, you'll be late.", at: 0, answer: ["If"],
          hint: { en: "There are two negatives here. Change the first word.", ru: "Здесь два отрицания. Замените первое слово.", uz: "Bu yerda ikkita inkor bor. Birinchi so‘zni almashtiring." },
          why: { en: "unless = if … not, so “Unless you don't” is a double negative. Correct: If you don't hurry, you'll be late (or Unless you hurry…).", ru: "unless = if … not, поэтому «Unless you don't» — двойное отрицание. Правильно: If you don't hurry, you'll be late (или Unless you hurry…).", uz: "unless = if … not, shuning uchun «Unless you don't» — ikki marta inkor. To‘g‘risi: If you don't hurry, you'll be late (yoki Unless you hurry…)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e11", kind: "fix", instr: FIX,
          sentence: "If you finish early, you can goes home.", at: 6, answer: ["go"],
          hint: { en: "can + base verb.", ru: "can + начальная форма глагола.", uz: "can + fe’lning asosiy shakli." },
          why: { en: "After can we use the base verb, never -s: you can go home.", ru: "После can — начальная форма глагола, без -s: you can go home.", uz: "Can dan keyin fe’lning asosiy shakli keladi, -s qo‘shilmaydi: you can go home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["If it rains, we'll stay at home.", "If it will rain, we'll stay at home.", "We'll stay at home if it rains.", "We stay at home if it will rain.", "Unless it rains, we'll go out."], answer: [0, 2, 4],
          hint: { en: "Look for will after if.", ru: "Ищите will после if.", uz: "If dan keyin will bor-yo‘qligini qarang." },
          why: {
            en: "1, 3 and 5 are correct. 2 and 4 have will after if, which is always wrong.",
            ru: "Верны 1, 3 и 5. Во 2 и 4 will стоит после if — это всегда ошибка.",
            uz: "1, 3 va 5 to‘g‘ri. 2 va 4 da will if dan keyin kelgan — bu har doim xato.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e13", kind: "mc",
          instr: { en: "You must leave now. Choose the right word.", ru: "Вам нужно выходить сейчас. Выберите нужное слово.", uz: "Hozir chiqishingiz kerak. To‘g‘ri so‘zni tanlang." },
          prompt: "___ you leave now, you'll miss the train.",
          options: ["Unless", "If", "Because"], answer: 0,
          wrong: {
            1: { en: "“If you leave now, you'll miss the train” doesn't make sense: leaving now helps you!", ru: "«If you leave now, you'll miss the train» нелогично: если выйти сейчас, успеешь!", uz: "«If you leave now, you'll miss the train» mantiqsiz: hozir chiqsangiz, ulgurasiz-ku!" },
          },
          hint: { en: "You'll miss the train if you DON'T leave now.", ru: "Вы опоздаете, если НЕ выйдете сейчас.", uz: "Hozir chiqMASangiz, poyezdga ulgurmaysiz." },
          why: { en: "Unless you leave now = If you don't leave now → you'll miss the train.", ru: "Unless you leave now = если вы не выйдете сейчас → опоздаете на поезд.", uz: "Unless you leave now = hozir chiqmasangiz → poyezdga ulgurmaysiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e14", kind: "mc", instr: CHOOSE,
          prompt: "Maybe it will snow. → If it gets colder tonight, it ___ snow.",
          options: ["might", "mights", "might to"], answer: 0,
          hint: { en: "might + base verb, no -s, no to.", ru: "might + начальная форма, без -s и без to.", uz: "might + asosiy shakl, -s va to siz." },
          why: { en: "might is like will and can: it never takes -s or to: it might snow.", ru: "might ведёт себя как will и can: без -s и без to: it might snow.", uz: "might xuddi will va can kabi: -s ham, to ham olmaydi: it might snow." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e15", kind: "listen", instr: LISTEN,
          say: "If I get a good mark in the exam, my dad will buy me a new bike.",
          prompt: "What will happen if the boy gets a good mark?",
          options: ["His dad will buy him a bike.", "He will buy a bike for his dad.", "He will take another exam."], answer: 0,
          hint: { en: "Who will buy? For whom?", ru: "Кто купит? Кому?", uz: "Kim sotib oladi? Kimga?" },
          why: { en: "my dad will buy me a new bike = his dad will buy him a bike.", ru: "my dad will buy me a new bike — папа купит ему новый велосипед.", uz: "my dad will buy me a new bike — dadasi unga yangi velosiped olib beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e16", kind: "listen", instr: LISTEN,
          say: "Unless the weather changes, we'll go to Chimgan on Saturday.",
          prompt: "What is the plan?",
          options: ["They'll go to Chimgan on Saturday if the weather doesn't change.", "They won't go to Chimgan on Saturday.", "They'll go only if the weather changes."], answer: 0,
          wrong: {
            2: { en: "Careful: unless means if … not.", ru: "Осторожно: unless значит «если не».", uz: "Ehtiyot bo‘ling: unless «agar … -masa» degani." },
          },
          hint: { en: "unless = if … not.", ru: "unless = если не.", uz: "unless = agar … -masa." },
          why: { en: "Unless the weather changes = if the weather doesn't change → they'll go.", ru: "Unless the weather changes = если погода не изменится → они поедут.", uz: "Unless the weather changes = havo o‘zgarmasa → ular boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-cond1-e17", kind: "dict", instr: DICT,
          say: "If you don't hurry, you'll be late.",
          answer: ["If you don't hurry, you'll be late.", "If you do not hurry, you will be late.", "If you don't hurry, you will be late.", "If you do not hurry, you'll be late."],
          hint: { en: "Seven words. you'll = you will.", ru: "Семь слов. you'll = you will.", uz: "Yetti so‘z. you'll = you will." },
          why: { en: "If + present (don't hurry), will + verb ('ll be).", ru: "If + настоящее (don't hurry), will + глагол ('ll be).", uz: "If + hozirgi zamon (don't hurry), will + fe’l ('ll be)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Use the short forms 'll and won't, like the speakers.",
          ru: "Послушайте и повторите. Используйте краткие формы 'll и won't, как дикторы.",
          uz: "Tinglang va takrorlang. Suxandonlar kabi 'll va won't qisqa shakllarini ishlating.",
        },
        lines: [
          { voice: "f", text: "If it rains, we'll stay at home.", tr: { ru: "Если пойдёт дождь, мы останемся дома.", uz: "Yomg‘ir yog‘sa, uyda qolamiz." } },
          { voice: "m", text: "If you don't hurry, you'll miss the bus.", tr: { ru: "Если не поторопишься, опоздаешь на автобус.", uz: "Shoshilmasang, avtobusga ulgurmaysan." } },
          { voice: "f2", text: "I won't go out if it's cold.", tr: { ru: "Я не пойду гулять, если будет холодно.", uz: "Sovuq bo‘lsa, tashqariga chiqmayman." } },
          { voice: "m2", text: "Unless you study, you won't pass the test.", tr: { ru: "Если не будешь заниматься, не сдашь тест.", uz: "O‘qimasang, testdan o‘tolmaysan." } },
          { voice: "f", text: "What will you do if the shop is closed?", tr: { ru: "Что ты будешь делать, если магазин будет закрыт?", uz: "Do‘kon yopiq bo‘lsa, nima qilasan?" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about your plans for next weekend (6–7 sentences). Use the first conditional: say what you will do in different situations. Use unless and might at least once.",
          ru: "Напишите о своих планах на следующие выходные (6–7 предложений). Используйте первое условное: что вы будете делать в разных ситуациях. Хотя бы один раз используйте unless и might.",
          uz: "Kelasi dam olish kunlari rejalaringiz haqida yozing (6–7 ta gap). Birinchi tur shart gapdan foydalaning: turli vaziyatlarda nima qilishingizni ayting. Kamida bir marta unless va might ishlating.",
        },
        tips: [
          { en: "Check every if: no will after it!", ru: "Проверьте каждое if: после него нет will!", uz: "Har bir if ni tekshiring: undan keyin will yo‘q!" },
          { en: "Use 'll and won't to sound natural.", ru: "Используйте 'll и won't, чтобы звучать естественно.", uz: "Tabiiy eshitilishi uchun 'll va won't ishlating." },
          { en: "unless = if … not: don't add not after it.", ru: "unless = if … not: после него not не нужно.", uz: "unless = if … not: undan keyin not qo‘shilmaydi." },
        ],
        model: "Next weekend I want to go to the mountains with my friends. If the weather is good, we'll take the bus to Chimgan on Saturday morning. If it rains, we'll stay in the city and go to the cinema. Unless I finish my homework on Friday, I won't go anywhere! If we have time on Sunday, we might visit my aunt. If I get very tired, I'll go to bed early.",
        modelTr: {
          ru: "На следующих выходных я хочу поехать в горы с друзьями. Если будет хорошая погода, в субботу утром мы поедем на автобусе в Чимган. Если пойдёт дождь, мы останемся в городе и пойдём в кино. Если я не закончу домашнее задание в пятницу, я никуда не поеду! Если в воскресенье будет время, мы, может быть, навестим мою тётю. Если я очень устану, я лягу спать пораньше.",
          uz: "Kelasi dam olish kunlari do‘stlarim bilan toqqa bormoqchiman. Havo yaxshi bo‘lsa, shanba kuni ertalab avtobusda Chimyonga boramiz. Yomg‘ir yog‘sa, shaharda qolib, kinoga boramiz. Juma kuni uy vazifamni tugatmasam, hech qayerga bormayman! Yakshanba kuni vaqtimiz bo‘lsa, balki xolamnikiga borarmiz. Juda charchasam, erta yotaman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-cond1-q1", kind: "mc", instr: CHOOSE,
        prompt: "If she ___ the bus, she'll be late.",
        options: ["misses", "will miss", "miss"], answer: 0,
        wrong: {
          1: { en: "No will after if.", ru: "После if нет will.", uz: "If dan keyin will yo‘q." },
          2: { en: "she needs -s.", ru: "С she нужно -s.", uz: "She bilan -s kerak." },
        },
        hint: { en: "if + present simple, she + -s.", ru: "if + Present Simple, she + -s.", uz: "if + Present Simple, she + -s." },
        why: { en: "If she misses the bus, she'll be late.", ru: "If she misses the bus, she'll be late.", uz: "If she misses the bus, she'll be late." },
      },
      {
        id: "a2-cond1-q2", kind: "fill",
        instr: { en: "Write will + the verb (you can use 'll).", ru: "Напишите will + глагол (можно 'll).", uz: "will + fe’lni yozing ('ll ham mumkin)." },
        prompt: "If you don't take an umbrella, you ___ (get) wet.",
        answer: ["will get", "'ll get"],
        tr: { ru: "Если не возьмёшь зонт, промокнешь.", uz: "Soyabon olmasang, ho‘l bo‘lasan." },
        hint: { en: "Result in the future.", ru: "Результат в будущем.", uz: "Natija kelajakda." },
        why: { en: "Result: will + base verb: you'll get wet.", ru: "Результат: will + начальная форма: you'll get wet.", uz: "Natija: will + asosiy shakl: you'll get wet." },
      },
      {
        id: "a2-cond1-q3", kind: "fix", instr: FIX,
        sentence: "If my friends come, I will cooks plov.", at: 6, answer: ["cook"],
        hint: { en: "will + base verb.", ru: "will + начальная форма глагола.", uz: "will + fe’lning asosiy shakli." },
        why: { en: "After will there is no -s: I will cook plov.", ru: "После will -s не ставится: I will cook plov.", uz: "Will dan keyin -s qo‘yilmaydi: I will cook plov." },
      },
      {
        id: "a2-cond1-q4", kind: "mc",
        instr: { en: "Which sentence means the same?", ru: "Какое предложение значит то же самое?", uz: "Qaysi gap xuddi shu ma’noni beradi?" },
        prompt: "Unless you hurry, you'll be late.",
        options: ["If you don't hurry, you'll be late.", "If you hurry, you'll be late.", "When you hurry, you'll be late."], answer: 0,
        hint: { en: "unless = if … not.", ru: "unless = если не.", uz: "unless = agar … -masa." },
        why: { en: "Unless you hurry = If you don't hurry.", ru: "Unless you hurry = If you don't hurry (если не поторопишься).", uz: "Unless you hurry = If you don't hurry (shoshilmasang)." },
      },
      {
        id: "a2-cond1-q5", kind: "order", instr: ORDER_Q,
        words: ["Where", "will", "you", "go", "if", "the", "café", "is", "closed?"],
        tr: { ru: "Куда ты пойдёшь, если кафе будет закрыто?", uz: "Kafe yopiq bo‘lsa, qayerga borasan?" },
        hint: { en: "Where will + you + verb…, then if + present.", ru: "Where will + you + глагол…, затем if + настоящее.", uz: "Where will + you + fe’l…, keyin if + hozirgi zamon." },
        why: { en: "Where will you go if the café is closed? — will in the question, present after if.", ru: "Where will you go if the café is closed? — will в вопросе, настоящее время после if.", uz: "Where will you go if the café is closed? — savolda will, if dan keyin hozirgi zamon." },
      },
    ],
  },
  {
    id: "a2-time-clauses", level: "a2", unit: "a2-u7", title: "before, after, until, as soon as",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to talk about the future with when, before, after, until and as soon as + present simple, and choose correctly between until and by, and between when and if.",
      ru: "Вы научитесь говорить о будущем с помощью when, before, after, until и as soon as + Present Simple и правильно выбирать между until и by, а также между when и if.",
      uz: "Siz when, before, after, until va as soon as + Present Simple yordamida kelajak haqida gapirishni hamda until va by, when va if o‘rtasida to‘g‘ri tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Time words + present simple for the future", ru: "Слова времени + Present Simple о будущем", uz: "Vaqt so‘zlari + kelajak uchun Present Simple" },
        body: {
          en: "After when, before, after, until and as soon as we use the present simple, even when we talk about the future. It is the same rule as with if. The other part of the sentence uses will, going to or an imperative. In Russian you say «когда приеду» with a future verb, and in Uzbek «kelganimda» — but in English it is when I arrive, not when I will arrive.",
          ru: "После when, before, after, until и as soon as используется Present Simple, даже когда речь идёт о будущем. Это то же правило, что и с if. В другой части предложения — will, going to или повелительное наклонение. По-русски говорят «когда приеду» — с будущим временем, а по-английски when I arrive, а не when I will arrive.",
          uz: "When, before, after, until va as soon as dan keyin kelajak haqida gapirsak ham Present Simple ishlatiladi. Bu if bilan bir xil qoida. Gapning boshqa qismida will, going to yoki buyruq mayli keladi. O‘zbek tilida «kelganimda» deymiz, ingliz tilida esa when I arrive deyiladi, when I will arrive emas.",
        },
        rules: [
          { en: "as soon as = immediately when: I'll call you as soon as I arrive.", ru: "as soon as = сразу как только: I'll call you as soon as I arrive.", uz: "as soon as = …ishi bilanoq: I'll call you as soon as I arrive." },
          { en: "before / after: Before you leave, close the windows. · We'll eat after Dad comes home.", ru: "before / after (до / после): Before you leave, close the windows. · We'll eat after Dad comes home.", uz: "before / after (oldin / keyin): Before you leave, close the windows. · We'll eat after Dad comes home." },
          { en: "until = up to that moment: I'll wait here until you come back.", ru: "until = до того момента, пока: I'll wait here until you come back.", uz: "until = …guncha: I'll wait here until you come back." },
          { en: "Comma only when the time word comes first: As soon as I arrive, I'll call you.", ru: "Запятая — только если слово времени стоит в начале: As soon as I arrive, I'll call you.", uz: "Vergul faqat vaqt so‘zi boshida kelganda qo‘yiladi: As soon as I arrive, I'll call you." },
        ],
        pattern: "will / imperative + when / before / after / until / as soon as + present simple",
      },
      {
        t: "explain",
        head: { en: "until or by? when or if?", ru: "until или by? when или if?", uz: "until yoki by? when yoki if?" },
        body: {
          en: "until and by both translate as «до» / «-gacha», but they are different. until: an action continues all the time up to a moment (I'll stay at the office until six). by: something happens at that moment or earlier, not later (Finish the report by Friday). when and if are also different: when = I'm sure it will happen; if = maybe it will happen. Also remember: until already has a negative idea, so don't add not after it.",
          ru: "until и by оба переводятся как «до», но это разные слова. until: действие продолжается всё время до какого-то момента (I'll stay at the office until six — я буду в офисе до шести). by: что-то произойдёт к этому моменту или раньше, но не позже (Finish the report by Friday — закончи отчёт к пятнице). when и if тоже разные: when — я уверен, что это случится; if — может быть, случится. И помните: в «пока ты не придёшь» английский не использует not: I won't leave until you come.",
          uz: "until va by ikkalasi ham «-gacha» deb tarjima qilinadi, lekin ular har xil. until: harakat ma’lum bir paytgacha davom etadi (I'll stay at the office until six — oltigacha ofisda bo‘laman). by: biror narsa shu paytda yoki undan oldin bo‘ladi, kechroq emas (Finish the report by Friday — hisobotni jumagacha tugat). when va if ham har xil: when — bo‘lishiga ishonaman; if — balki bo‘lar. Shuningdek: until dan keyin not qo‘shilmaydi: I won't leave until you come (sen kelmaguningcha ketmayman).",
        },
        rules: [
          { en: "until = the whole time up to: I'll wait until five.", ru: "until = всё время до: I'll wait until five.", uz: "until = …gacha davomida: I'll wait until five." },
          { en: "by = not later than: Please send it by Monday.", ru: "by = не позже чем, к: Please send it by Monday.", uz: "by = …dan kechiktirmay: Please send it by Monday." },
          { en: "when = sure: When I see Olga, I'll give her the book. · if = maybe: If I see Olga, …", ru: "when = уверен: When I see Olga, I'll give her the book. · if = может быть: If I see Olga, …", uz: "when = aniq: When I see Olga, I'll give her the book. · if = balki: If I see Olga, …" },
          { en: "I won't leave until you come. (NOT until you don't come)", ru: "I won't leave until you come. (НЕ until you don't come)", uz: "I won't leave until you come. (until you don't come — XATO)" },
        ],
        pattern: "until six (all the time) · by six (not later)",
      },
      {
        t: "examples",
        items: [
          { en: "I'll call you as soon as I arrive.", tr: { ru: "Я позвоню тебе, как только приеду.", uz: "Yetib borishim bilanoq senga qo‘ng‘iroq qilaman." }, hl: "as soon as I arrive" },
          { en: "When I finish school, I'm going to study in Tashkent.", tr: { ru: "Когда я окончу школу, я буду учиться в Ташкенте.", uz: "Maktabni tugatganimda Toshkentda o‘qiyman." }, hl: "When I finish" },
          { en: "Before you leave, close all the windows.", tr: { ru: "Перед уходом закрой все окна.", uz: "Ketishdan oldin hamma derazalarni yop." }, hl: "Before you leave" },
          { en: "We'll have dinner after Dad comes home.", tr: { ru: "Мы поужинаем, когда (после того как) папа придёт домой.", uz: "Dadam uyga kelgandan keyin kechki ovqat qilamiz." }, hl: "after Dad comes" },
          { en: "I'll wait here until you come back.", tr: { ru: "Я подожду здесь, пока ты не вернёшься.", uz: "Sen qaytib kelguningcha shu yerda kutaman." }, hl: "until you come back" },
          { en: "Don't cross the road until the light turns green.", tr: { ru: "Не переходи дорогу, пока не загорится зелёный.", uz: "Yashil chiroq yonmaguncha yo‘ldan o‘tma." }, hl: "until the light turns green" },
          {
            en: "Please send me your answer by Friday.", tr: { ru: "Пожалуйста, пришлите мне ответ до (не позже) пятницы.", uz: "Iltimos, javobingizni jumagacha yuboring." }, hl: "by Friday",
            note: { en: "by = on Friday or earlier, not later.", ru: "by = в пятницу или раньше, но не позже.", uz: "by = jumada yoki undan oldin, kechroq emas." },
          },
          {
            en: "I'll stay at the office until six.", tr: { ru: "Я пробуду в офисе до шести.", uz: "Oltigacha ofisda bo‘laman." }, hl: "until six",
            note: { en: "until = I'm there the whole time, and I leave at six.", ru: "until = я там всё время и ухожу в шесть.", uz: "until = butun vaqt o‘sha yerdaman va oltida ketaman." },
          },
          {
            en: "When I see Olga, I'll give her the book.", tr: { ru: "Когда я увижу Ольгу, я отдам ей книгу.", uz: "Olgani ko‘rganimda unga kitobni beraman." }, hl: "When I see Olga",
            note: { en: "when = I'm sure I will see her (for example, at work tomorrow).", ru: "when = я уверен, что увижу её (например, завтра на работе).", uz: "when = uni ko‘rishimga ishonaman (masalan, ertaga ishda)." },
          },
          { en: "If I see Olga, I'll give her the book.", tr: { ru: "Если я увижу Ольгу, я отдам ей книгу.", uz: "Olgani ko‘rsam, unga kitobni beraman." }, hl: "If I see Olga" },
          { en: "She won't go to bed until she finishes her homework.", tr: { ru: "Она не ляжет спать, пока не закончит домашнее задание.", uz: "U uy vazifasini tugatmaguncha uxlamaydi." }, hl: "until she finishes" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "as soon as", ipa: "/əz ˈsuːn əz/", pos: "conjunction", def: { en: "immediately when", ru: "сразу же, как только", uz: "…ishi bilanoq, darhol" }, tr: { ru: "как только", uz: "…ishi bilanoq" }, ex: "Text me as soon as you get the results.", exTr: { ru: "Напиши мне, как только получишь результаты.", uz: "Natijalarni olishing bilanoq menga yoz." } },
          { w: "until", ipa: "/ənˈtɪl/", pos: "conjunction / preposition", def: { en: "up to a moment in time", ru: "вплоть до какого-то момента", uz: "ma’lum bir paytgacha" }, tr: { ru: "до, пока не", uz: "…gacha, …maguncha" }, ex: "The shop is open until ten.", exTr: { ru: "Магазин открыт до десяти.", uz: "Do‘kon o‘ngacha ochiq." } },
          { w: "by", ipa: "/baɪ/", pos: "preposition", def: { en: "not later than a time", ru: "не позже какого-то времени", uz: "ma’lum vaqtdan kechiktirmay" }, tr: { ru: "к (сроку)", uz: "…gacha (kechiktirmay)" }, ex: "I need the money by Monday.", exTr: { ru: "Мне нужны деньги к понедельнику.", uz: "Pul menga dushanbagacha kerak." } },
          { w: "arrive", ipa: "/əˈraɪv/", pos: "verb", def: { en: "to get to a place", ru: "прибыть куда-то", uz: "biror joyga yetib kelmoq" }, tr: { ru: "прибывать, приезжать", uz: "yetib kelmoq" }, ex: "The train arrives in Bukhara at noon.", exTr: { ru: "Поезд прибывает в Бухару в полдень.", uz: "Poyezd Buxoroga tushda yetib keladi." } },
          { w: "land", ipa: "/lænd/", pos: "verb", def: { en: "when a plane comes down to the ground", ru: "когда самолёт опускается на землю", uz: "samolyot yerga tushganda" }, tr: { ru: "приземляться", uz: "qo‘nmoq" }, ex: "Our plane lands in Moscow at nine.", exTr: { ru: "Наш самолёт приземляется в Москве в девять.", uz: "Samolyotimiz Moskvaga soat to‘qqizda qo‘nadi." } },
          { w: "get back", ipa: "/ˌɡet ˈbæk/", pos: "phrasal verb", def: { en: "to return to a place", ru: "вернуться куда-то", uz: "biror joyga qaytmoq" }, tr: { ru: "вернуться", uz: "qaytib kelmoq" }, ex: "When do you get back from your holiday?", exTr: { ru: "Когда ты возвращаешься из отпуска?", uz: "Ta’tildan qachon qaytasan?" } },
          { w: "pick up", ipa: "/ˌpɪk ˈʌp/", pos: "phrasal verb", def: { en: "to collect someone in a car", ru: "забрать кого-то на машине", uz: "kimnidir mashinada olib ketmoq" }, tr: { ru: "забрать", uz: "olib ketmoq" }, ex: "I'll pick you up at the station.", exTr: { ru: "Я заберу тебя на вокзале.", uz: "Seni vokzaldan olib ketaman." } },
          { w: "text", ipa: "/tekst/", pos: "verb", def: { en: "to send a message by phone", ru: "отправить сообщение по телефону", uz: "telefon orqali xabar yubormoq" }, tr: { ru: "написать сообщение", uz: "SMS / xabar yozmoq" }, ex: "Text me when you're ready.", exTr: { ru: "Напиши мне, когда будешь готов.", uz: "Tayyor bo‘lganingda menga yoz." } },
          { w: "deadline", ipa: "/ˈdedlaɪn/", pos: "noun", def: { en: "the last time or day to finish something", ru: "последний срок, чтобы что-то закончить", uz: "biror ishni tugatish uchun oxirgi muddat" }, tr: { ru: "крайний срок", uz: "oxirgi muddat" }, ex: "The deadline is Friday, so finish it by then.", exTr: { ru: "Крайний срок — пятница, так что закончи к этому времени.", uz: "Oxirgi muddat — juma, shuning uchun shungacha tugat." } },
          { w: "wait for", ipa: "/ˈweɪt fə/", pos: "phrasal verb", def: { en: "to stay until someone comes or something happens", ru: "оставаться, пока кто-то не придёт или что-то не случится", uz: "kimdir kelguncha yoki nimadir bo‘lguncha turmoq" }, tr: { ru: "ждать (кого-то)", uz: "kutmoq" }, ex: "I'll wait for you at the bus stop.", exTr: { ru: "Я подожду тебя на остановке.", uz: "Seni bekatda kutaman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "Aziz, call me as soon as you land in London.", tr: { ru: "Азиз, позвони мне, как только приземлишься в Лондоне.", uz: "Aziz, Londonga qo‘nishing bilanoq menga qo‘ng‘iroq qil." } },
          { who: "Aziz", voice: "m", text: "Of course, Mum. I'll text you when I get off the plane.", tr: { ru: "Конечно, мама. Я напишу тебе, когда выйду из самолёта.", uz: "Albatta, oyi. Samolyotdan tushganimda sizga yozaman." } },
          { who: "Mum", voice: "f", text: "And don't leave the airport until you find the right bus.", tr: { ru: "И не уходи из аэропорта, пока не найдёшь нужный автобус.", uz: "Va to‘g‘ri avtobusni topmaguningcha aeroportdan chiqma." } },
          { who: "Aziz", voice: "m", text: "Don't worry. My friend Tom will pick me up after I go through passport control.", tr: { ru: "Не волнуйся. Мой друг Том заберёт меня после того, как я пройду паспортный контроль.", uz: "Xavotir olmang. Pasport nazoratidan o‘tganimdan keyin do‘stim Tom meni olib ketadi." } },
          { who: "Mum", voice: "f", text: "Good. What will you do when you get to the university?", tr: { ru: "Хорошо. Что ты будешь делать, когда доберёшься до университета?", uz: "Yaxshi. Universitetga yetib borganingda nima qilasan?" } },
          { who: "Aziz", voice: "m", text: "I'll go to my room and sleep until the evening!", tr: { ru: "Пойду в свою комнату и буду спать до вечера!", uz: "Xonamga borib kechgacha uxlayman!" } },
          { who: "Mum", voice: "f", text: "Before you go to sleep, eat something, please.", tr: { ru: "Перед тем как лечь спать, поешь что-нибудь, пожалуйста.", uz: "Uxlashdan oldin biror narsa yeb ol, iltimos." } },
          { who: "Aziz", voice: "m", text: "OK. And I'll send you photos of my room by Sunday. I promise.", tr: { ru: "Хорошо. И я пришлю тебе фото своей комнаты до воскресенья. Обещаю.", uz: "Xo‘p. Xonamning rasmlarini yakshanbagacha yuboraman. Va’da beraman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'll call you when I will arrive.", right: "I'll call you when I arrive.",
            why: { en: "After when, before, after, until and as soon as — present simple, not will.", ru: "После when, before, after, until и as soon as — Present Simple, а не will (хотя по-русски «когда приеду»).", uz: "When, before, after, until va as soon as dan keyin — will emas, Present Simple." },
          },
          {
            wrong: "As soon as she will come, we'll start.", right: "As soon as she comes, we'll start.",
            why: { en: "as soon as + present simple; she needs -s: she comes.", ru: "as soon as + Present Simple; с she нужно -s: she comes.", uz: "as soon as + Present Simple; she bilan -s kerak: she comes." },
          },
          {
            wrong: "Finish the project until Friday.", right: "Finish the project by Friday.",
            why: { en: "Russian «до пятницы» can be until OR by. A deadline (not later than) is by.", ru: "«До пятницы» может быть until ИЛИ by. Крайний срок (не позже) — это by.", uz: "«Jumagacha» until YOKI by bo‘lishi mumkin. Oxirgi muddat (kechiktirmay) — bu by." },
          },
          {
            wrong: "I won't leave until you don't come.", right: "I won't leave until you come.",
            why: { en: "Russian says «пока ты не придёшь» with не, but English doesn't add not after until.", ru: "По-русски «пока ты не придёшь» — с «не», но в английском после until not не ставится.", uz: "O‘zbekchada «kelmaguningcha» inkor shaklida, lekin ingliz tilida until dan keyin not qo‘yilmaydi." },
          },
          {
            wrong: "I'll wait you at the station.", right: "I'll wait for you at the station.",
            why: { en: "wait needs for before a person: wait for you, wait for the bus.", ru: "После wait перед человеком или предметом нужно for: wait for you, wait for the bus.", uz: "wait dan keyin odam yoki narsadan oldin for kerak: wait for you, wait for the bus." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e1", kind: "mc", instr: CHOOSE,
          prompt: "I'll call you as soon as I ___ home.",
          options: ["get", "will get", "got"], answer: 0,
          wrong: {
            1: { en: "No will after as soon as — present simple.", ru: "После as soon as нет will — нужен Present Simple.", uz: "as soon as dan keyin will yo‘q — Present Simple kerak." },
          },
          hint: { en: "Same rule as if.", ru: "То же правило, что и с if.", uz: "If bilan bir xil qoida." },
          why: { en: "as soon as + present simple: as soon as I get home.", ru: "as soon as + Present Simple: as soon as I get home.", uz: "as soon as + Present Simple: as soon as I get home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e2", kind: "mc", instr: CHOOSE,
          prompt: "Please finish this work ___ Friday. That's the deadline.",
          options: ["by", "until", "at"], answer: 0,
          wrong: {
            1: { en: "until = the action continues up to Friday. A deadline is by.", ru: "until = действие продолжается до пятницы. Крайний срок — это by.", uz: "until = harakat jumagacha davom etadi. Oxirgi muddat — by." },
          },
          hint: { en: "Not later than Friday.", ru: "Не позже пятницы.", uz: "Jumadan kechiktirmay." },
          why: { en: "A deadline uses by: finish it by Friday (on Friday or earlier).", ru: "Крайний срок — by: finish it by Friday (в пятницу или раньше).", uz: "Oxirgi muddat uchun by: finish it by Friday (jumada yoki undan oldin)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e3", kind: "mc", instr: CHOOSE,
          prompt: "I'll wait here ___ you come back.",
          options: ["until", "by", "after"], answer: 0,
          hint: { en: "I'm waiting the whole time, up to the moment you return.", ru: "Я жду всё время, до момента, когда ты вернёшься.", uz: "Butun vaqt kutaman, sen qaytgan paytgacha." },
          why: { en: "until = the whole time up to a moment: I'll wait here until you come back.", ru: "until = всё время до какого-то момента: I'll wait here until you come back.", uz: "until = ma’lum paytgacha butun vaqt: I'll wait here until you come back." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e4", kind: "fill", instr: FILL_VERB,
          prompt: "When Madina ___ (finish) university, she'll become a doctor.",
          answer: ["finishes"],
          tr: { ru: "Когда Мадина окончит университет, она станет врачом.", uz: "Madina universitetni tugatganda shifokor bo‘ladi." },
          hint: { en: "when + present simple; Madina = she.", ru: "when + Present Simple; Madina = she.", uz: "when + Present Simple; Madina = she." },
          why: { en: "Present simple with she after when: When Madina finishes…", ru: "Present Simple с she после when: When Madina finishes…", uz: "When dan keyin she bilan Present Simple: When Madina finishes…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e5", kind: "fill", instr: FILL_VERB,
          prompt: "We'll start dinner as soon as Dad ___ (come) home.",
          answer: ["comes"],
          tr: { ru: "Мы начнём ужинать, как только папа придёт домой.", uz: "Dadam uyga kelishi bilanoq kechki ovqatni boshlaymiz." },
          hint: { en: "Dad = he.", ru: "Dad = he.", uz: "Dad = he." },
          why: { en: "as soon as + present simple: as soon as Dad comes home.", ru: "as soon as + Present Simple: as soon as Dad comes home.", uz: "as soon as + Present Simple: as soon as Dad comes home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e6", kind: "fill", instr: FILL_VERB,
          prompt: "Before you ___ (go) to bed, turn off the TV.",
          answer: ["go"],
          tr: { ru: "Перед тем как лечь спать, выключи телевизор.", uz: "Uxlashdan oldin televizorni o‘chir." },
          hint: { en: "before + present simple; you → no -s.", ru: "before + Present Simple; you → без -s.", uz: "before + Present Simple; you → -s siz." },
          why: { en: "Before you go to bed, … — present simple after before, imperative in the other part.", ru: "Before you go to bed, … — Present Simple после before, повелительное наклонение в другой части.", uz: "Before you go to bed, … — before dan keyin Present Simple, boshqa qismda buyruq mayli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e7", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "as soon as", m: { en: "immediately when", ru: "сразу, как только", uz: "…ishi bilanoq" } },
            { en: "until", m: { en: "the whole time up to a moment", ru: "всё время до какого-то момента", uz: "ma’lum paytgacha butun vaqt" } },
            { en: "by", m: { en: "not later than", ru: "не позже чем", uz: "…dan kechiktirmay" } },
            { en: "before", m: { en: "earlier than", ru: "раньше чем, перед", uz: "…dan oldin" } },
            { en: "after", m: { en: "later than", ru: "позже чем, после", uz: "…dan keyin" } },
          ],
          hint: { en: "until and by are not the same!", ru: "until и by — не одно и то же!", uz: "until va by bir xil emas!" },
          why: { en: "as soon as = immediately when · until = all the time up to · by = not later than · before = earlier · after = later.", ru: "as soon as = сразу как · until = всё время до · by = не позже · before = раньше · after = позже.", uz: "as soon as = …ishi bilanoq · until = …gacha davomida · by = kechiktirmay · before = oldin · after = keyin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e8", kind: "fix", instr: FIX,
          sentence: "Finish your homework until eight o'clock.", at: 3, answer: ["by", "before"],
          hint: { en: "Is it a deadline?", ru: "Это крайний срок?", uz: "Bu oxirgi muddatmi?" },
          why: { en: "A deadline: Finish your homework by eight o'clock (or before eight).", ru: "Крайний срок: Finish your homework by eight o'clock (или before eight).", uz: "Oxirgi muddat: Finish your homework by eight o'clock (yoki before eight)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e9", kind: "fix", instr: FIX,
          sentence: "I won't go to sleep until my sister come home.", at: 8, answer: ["comes"],
          hint: { en: "my sister = she.", ru: "my sister = she.", uz: "my sister = she." },
          why: { en: "until + present simple with she: until my sister comes home.", ru: "until + Present Simple с she: until my sister comes home.", uz: "until + she bilan Present Simple: until my sister comes home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e10", kind: "fix", instr: FIX,
          sentence: "When he arrive, we'll have lunch.", at: 2, answer: ["arrives"],
          hint: { en: "when + present simple; he → -s.", ru: "when + Present Simple; he → -s.", uz: "when + Present Simple; he → -s." },
          why: { en: "When he arrives, we'll have lunch.", ru: "When he arrives, we'll have lunch.", uz: "When he arrives, we'll have lunch." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e11", kind: "order", instr: ORDER,
          words: ["As", "soon", "as", "I", "arrive,", "I'll", "call", "you."],
          tr: { ru: "Я позвоню тебе, как только приеду.", uz: "Yetib borishim bilanoq senga qo‘ng‘iroq qilaman." },
          hint: { en: "Start with As soon as… The comma ends the time part.", ru: "Начните с As soon as… Запятая закрывает часть со словом времени.", uz: "As soon as… bilan boshlang. Vergul vaqt qismini yakunlaydi." },
          why: { en: "Present after as soon as, will in the main part: As soon as I arrive, I'll call you.", ru: "Настоящее время после as soon as, will в главной части: As soon as I arrive, I'll call you.", uz: "as soon as dan keyin hozirgi zamon, bosh qismda will: As soon as I arrive, I'll call you." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "will", "you", "do", "after", "you", "finish", "school?"],
          tr: { ru: "Что ты будешь делать после того, как окончишь школу?", uz: "Maktabni tugatgandan keyin nima qilasan?" },
          hint: { en: "What will you do…? then after + present.", ru: "What will you do…? затем after + настоящее.", uz: "What will you do…? keyin after + hozirgi zamon." },
          why: { en: "What will you do after you finish school? — will in the question, present after after.", ru: "What will you do after you finish school? — will в вопросе, настоящее время после after.", uz: "What will you do after you finish school? — savolda will, after dan keyin hozirgi zamon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'll text you when I get home.", "I'll text you when I will get home.", "Wait until the bus stops.", "Send me the photos until Monday.", "We'll go for a walk after the film finishes."], answer: [0, 2, 4],
          hint: { en: "Check for will after a time word, and until for a deadline.", ru: "Ищите will после слова времени и until вместо крайнего срока.", uz: "Vaqt so‘zidan keyin will va oxirgi muddat o‘rnida until bor-yo‘qligini tekshiring." },
          why: {
            en: "1, 3 and 5 are correct. 2 has will after when. 4 is a deadline, so it needs by Monday.",
            ru: "Верны 1, 3 и 5. Во 2 will после when. В 4 — крайний срок, поэтому by Monday.",
            uz: "1, 3 va 5 to‘g‘ri. 2 da when dan keyin will bor. 4 da oxirgi muddat, shuning uchun by Monday kerak.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e14", kind: "mc",
          instr: { en: "You are NOT sure you will have time. Choose the word.", ru: "Вы НЕ уверены, что у вас будет время. Выберите слово.", uz: "Vaqtingiz bo‘lishiga ishonchingiz YO‘Q. So‘zni tanlang." },
          prompt: "___ I have time tomorrow, I'll visit you.",
          options: ["If", "When", "Until"], answer: 0,
          wrong: {
            1: { en: "when means you are sure it will happen.", ru: "when значит, что вы уверены, что это случится.", uz: "when bo‘lishiga ishonchingiz komil ekanini bildiradi." },
          },
          hint: { en: "Maybe = if.", ru: "Может быть = if.", uz: "Balki = if." },
          why: { en: "You're not sure, so if: If I have time tomorrow, I'll visit you.", ru: "Вы не уверены, поэтому if: If I have time tomorrow, I'll visit you.", uz: "Ishonchingiz yo‘q, shuning uchun if: If I have time tomorrow, I'll visit you." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e15", kind: "listen", instr: LISTEN,
          say: "Don't open the door until I get home. I'll be back at seven.",
          prompt: "When can the child open the door?",
          options: ["When Mum gets home", "At six o'clock", "Now"], answer: 0,
          hint: { en: "Listen for until.", ru: "Обратите внимание на until.", uz: "until so‘ziga quloq soling." },
          why: { en: "Don't open the door until I get home = only when Mum gets home (at seven).", ru: "Don't open the door until I get home — только когда мама придёт (в семь).", uz: "Don't open the door until I get home — faqat oyisi uyga kelganda (soat yettida)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e16", kind: "listen", instr: LISTEN,
          say: "I'll pick you up as soon as your train arrives. I'll wait for you by the ticket office.",
          prompt: "Where will the speaker wait?",
          options: ["By the ticket office", "On the train", "At home"], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapga quloq soling." },
          why: { en: "I'll wait for you by the ticket office. (Here by means next to.)", ru: "I'll wait for you by the ticket office. (Здесь by значит «рядом с».)", uz: "I'll wait for you by the ticket office. (Bu yerda by «yonida» degani.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-time-clauses-e17", kind: "dict", instr: DICT,
          say: "We'll leave as soon as the rain stops.",
          answer: ["We'll leave as soon as the rain stops.", "We will leave as soon as the rain stops."],
          hint: { en: "Eight words. stops has -s.", ru: "Восемь слов. stops с -s.", uz: "Sakkiz so‘z. stops -s bilan." },
          why: { en: "as soon as + present simple: as soon as the rain stops.", ru: "as soon as + Present Simple: as soon as the rain stops.", uz: "as soon as + Present Simple: as soon as the rain stops." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice: present simple after the time word, will in the other part.",
          ru: "Послушайте и повторите. Обратите внимание: после слова времени — Present Simple, в другой части — will.",
          uz: "Tinglang va takrorlang. E’tibor bering: vaqt so‘zidan keyin Present Simple, boshqa qismda will.",
        },
        lines: [
          { voice: "f", text: "I'll call you as soon as I arrive.", tr: { ru: "Я позвоню тебе, как только приеду.", uz: "Yetib borishim bilanoq senga qo‘ng‘iroq qilaman." } },
          { voice: "m", text: "Before you leave, close all the windows.", tr: { ru: "Перед уходом закрой все окна.", uz: "Ketishdan oldin hamma derazalarni yop." } },
          { voice: "f2", text: "We'll have dinner after Dad comes home.", tr: { ru: "Мы поужинаем, когда папа придёт домой.", uz: "Dadam uyga kelgandan keyin kechki ovqat qilamiz." } },
          { voice: "m2", text: "I won't leave until you come.", tr: { ru: "Я не уйду, пока ты не придёшь.", uz: "Sen kelmaguningcha ketmayman." } },
          { voice: "f", text: "Please send me your answer by Friday.", tr: { ru: "Пожалуйста, пришлите ответ до пятницы.", uz: "Iltimos, javobingizni jumagacha yuboring." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a message to a friend about your plans for tomorrow (6–7 sentences). Use when, before, after, until and as soon as.",
          ru: "Напишите сообщение другу о своих планах на завтра (6–7 предложений). Используйте when, before, after, until и as soon as.",
          uz: "Do‘stingizga ertangi rejalaringiz haqida xabar yozing (6–7 ta gap). When, before, after, until va as soon as ishlating.",
        },
        tips: [
          { en: "Present simple after the time word: as soon as I wake up.", ru: "Present Simple после слова времени: as soon as I wake up.", uz: "Vaqt so‘zidan keyin Present Simple: as soon as I wake up." },
          { en: "until = the whole time; by = not later than.", ru: "until = всё время до; by = не позже.", uz: "until = …gacha davomida; by = kechiktirmay." },
        ],
        model: "Hi Sara! Tomorrow will be a busy day. As soon as I wake up, I'll go running in the park. After I have breakfast, I'm going to take the metro to the city centre. I'll study at the library until two o'clock. When I finish, I'll meet my cousin for lunch. Before I go home, I'll buy some bread. I'll call you when I get back. See you!",
        modelTr: {
          ru: "Привет, Сара! Завтра будет насыщенный день. Как только проснусь, пойду на пробежку в парк. После завтрака я поеду на метро в центр города. Я буду заниматься в библиотеке до двух часов. Когда закончу, встречусь с двоюродным братом за обедом. Перед тем как идти домой, куплю хлеба. Я позвоню тебе, когда вернусь. Пока!",
          uz: "Salom, Sara! Ertaga kunim band bo‘ladi. Uyg‘onishim bilanoq parkka yugurgani boraman. Nonushtadan keyin metroda shahar markaziga boraman. Soat ikkigacha kutubxonada o‘qiyman. Tugatganimda amakivachcham bilan tushlikda uchrashaman. Uyga ketishdan oldin non olaman. Qaytganimda senga qo‘ng‘iroq qilaman. Ko‘rishguncha!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-time-clauses-q1", kind: "mc", instr: CHOOSE,
        prompt: "As soon as the film ___, we'll go home.",
        options: ["finishes", "will finish", "finish"], answer: 0,
        hint: { en: "as soon as + present simple; the film = it.", ru: "as soon as + Present Simple; the film = it.", uz: "as soon as + Present Simple; the film = it." },
        why: { en: "As soon as the film finishes, we'll go home.", ru: "As soon as the film finishes, we'll go home.", uz: "As soon as the film finishes, we'll go home." },
      },
      {
        id: "a2-time-clauses-q2", kind: "mc", instr: CHOOSE,
        prompt: "Please send me your answer ___ Monday.",
        options: ["by", "until", "during"], answer: 0,
        hint: { en: "Not later than Monday.", ru: "Не позже понедельника.", uz: "Dushanbadan kechiktirmay." },
        why: { en: "A deadline: by Monday.", ru: "Крайний срок: by Monday.", uz: "Oxirgi muddat: by Monday." },
      },
      {
        id: "a2-time-clauses-q3", kind: "fill", instr: FILL_VERB,
        prompt: "I won't eat until you ___ (come).",
        answer: ["come"],
        tr: { ru: "Я не буду есть, пока ты не придёшь.", uz: "Sen kelmaguningcha ovqat yemayman." },
        hint: { en: "until + present simple, and no not!", ru: "until + Present Simple, и без not!", uz: "until + Present Simple, va not siz!" },
        why: { en: "I won't eat until you come. (NOT until you don't come / will come)", ru: "I won't eat until you come. (НЕ until you don't come / will come)", uz: "I won't eat until you come. (until you don't come / will come — XATO)" },
      },
      {
        id: "a2-time-clauses-q4", kind: "fix", instr: FIX,
        sentence: "I'll wait until the shop open.", at: 5, answer: ["opens"],
        hint: { en: "the shop = it.", ru: "the shop = it.", uz: "the shop = it." },
        why: { en: "until + present simple with it: until the shop opens.", ru: "until + Present Simple с it: until the shop opens.", uz: "until + it bilan Present Simple: until the shop opens." },
      },
      {
        id: "a2-time-clauses-q5", kind: "mc",
        instr: { en: "You are sure you will see Timur at school tomorrow. Choose the word.", ru: "Вы уверены, что завтра увидите Тимура в школе. Выберите слово.", uz: "Ertaga maktabda Temurni ko‘rishingizga ishonchingiz komil. So‘zni tanlang." },
        prompt: "___ I see Timur, I'll give him your message.",
        options: ["When", "Unless", "Until"], answer: 0,
        hint: { en: "Sure = when.", ru: "Уверен = when.", uz: "Aniq = when." },
        why: { en: "You're sure it will happen, so when: When I see Timur, I'll give him your message.", ru: "Вы уверены, что это случится, поэтому when: When I see Timur, I'll give him your message.", uz: "Bo‘lishiga ishonchingiz komil, shuning uchun when: When I see Timur, I'll give him your message." },
      },
    ],
  },
  {
    id: "a2-if-speak", level: "a2", unit: "a2-u7", title: "Speaking: what will you do if…?",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to ask and answer “What will you do if…?”, talk about plans that depend on something, and tell a short chain story with if.",
      ru: "Вы научитесь задавать вопрос «What will you do if…?» и отвечать на него, говорить о планах, которые от чего-то зависят, и рассказывать короткую «цепочку» с if.",
      uz: "Siz «What will you do if…?» savolini berish va unga javob berishni, nimagadir bog‘liq rejalar haqida gapirishni hamda if bilan qisqa «zanjir hikoya» aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Talking about plans with conditions", ru: "Как говорить о планах с условиями", uz: "Shartli rejalar haqida qanday gapirish kerak" },
        body: {
          en: "Real plans often depend on something: the weather, money, time or other people. Ask with What will you do if…? Answer with the first conditional. If you are not sure, use probably or might. If the answer changes with the situation, say It depends on… Then give plan A and plan B.",
          ru: "Реальные планы часто от чего-то зависят: от погоды, денег, времени или других людей. Спрашивайте What will you do if…? Отвечайте первым условным. Если вы не уверены, используйте probably (вероятно) или might (может быть). Если ответ зависит от ситуации, скажите It depends on… (Это зависит от…), а затем назовите план А и план Б.",
          uz: "Haqiqiy rejalar ko‘pincha nimagadir bog‘liq bo‘ladi: ob-havo, pul, vaqt yoki boshqa odamlarga. What will you do if…? deb so‘rang. Birinchi tur shart gap bilan javob bering. Ishonchingiz komil bo‘lmasa, probably (ehtimol) yoki might (balki) ishlating. Javob vaziyatga qarab o‘zgarsa, It depends on… (…ga bog‘liq) deng, keyin A va B rejani ayting.",
        },
        rules: [
          { en: "Ask: What will you do if it rains? · What will happen if you miss the train?", ru: "Вопрос: What will you do if it rains? · What will happen if you miss the train?", uz: "Savol: What will you do if it rains? · What will happen if you miss the train?" },
          { en: "Not sure: I'll probably stay at home. · I might go to the cinema.", ru: "Не уверены: I'll probably stay at home. · I might go to the cinema.", uz: "Ishonchsiz: I'll probably stay at home. · I might go to the cinema." },
          { en: "It depends: It depends on the weather. (NOT depends from)", ru: "Зависит: It depends on the weather. (НЕ depends from — хотя по-русски «зависит от»)", uz: "Bog‘liq: It depends on the weather. (depends from — XATO)" },
          { en: "Plan B: If that happens, … · In that case, I'll…", ru: "План Б: If that happens, … · In that case, I'll… (В таком случае я…)", uz: "B reja: If that happens, … · In that case, I'll… (Unday holda men…)" },
        ],
        pattern: "What will you do if…? → If…, I'll probably… / I might… / It depends on…",
      },
      {
        t: "explain",
        head: { en: "Chain stories and the sound of 'll and won't", ru: "Истории-цепочки и звучание 'll и won't", uz: "Zanjir hikoyalar va 'll hamda won't talaffuzi" },
        body: {
          en: "A chain story is a fun way to practise: the result of one sentence becomes the condition of the next. If I wake up late, I'll miss the bus. If I miss the bus, I'll be late for school… In speaking, always use the short forms: I'll /aɪl/, you'll /jʊəl/, we'll /wiːl/. Be careful: won't /wəʊnt/ (will not) sounds different from want /wɒnt/.",
          ru: "Цепочка — весёлый способ тренироваться: результат одного предложения становится условием следующего. If I wake up late, I'll miss the bus. If I miss the bus, I'll be late for school… В речи всегда используйте краткие формы: I'll /aɪl/, you'll /jʊəl/, we'll /wiːl/. Осторожно: won't /wəʊnt/ (will not) звучит иначе, чем want /wɒnt/ (хотеть).",
          uz: "Zanjir hikoya — mashq qilishning qiziqarli usuli: bir gapning natijasi keyingi gapning shartiga aylanadi. If I wake up late, I'll miss the bus. If I miss the bus, I'll be late for school… Og‘zaki nutqda doim qisqa shakllarni ishlating: I'll /aɪl/, you'll /jʊəl/, we'll /wiːl/. Ehtiyot bo‘ling: won't /wəʊnt/ (will not) want /wɒnt/ (xohlamoq) dan boshqacha eshitiladi.",
        },
        rules: [
          { en: "Chain: result → new condition: …I'll miss the bus. If I miss the bus, …", ru: "Цепочка: результат → новое условие: …I'll miss the bus. If I miss the bus, …", uz: "Zanjir: natija → yangi shart: …I'll miss the bus. If I miss the bus, …" },
          { en: "won't /wəʊnt/ = will not · want /wɒnt/ = хотеть / xohlamoq", ru: "won't /wəʊnt/ = will not · want /wɒnt/ = хотеть", uz: "won't /wəʊnt/ = will not · want /wɒnt/ = xohlamoq" },
          { en: "Reacting: Sounds good! · Good idea! · And if…?", ru: "Реакция: Sounds good! (Звучит неплохо!) · Good idea! · And if…? (А если…?)", uz: "Munosabat: Sounds good! (Yaxshi fikr!) · Good idea! · And if…? (Agar… bo‘lsa-chi?)" },
        ],
        pattern: "If A, B. If B, C. If C, D…",
      },
      {
        t: "examples",
        items: [
          { en: "What will you do if it rains on Saturday?", tr: { ru: "Что ты будешь делать, если в субботу пойдёт дождь?", uz: "Shanba kuni yomg‘ir yog‘sa, nima qilasan?" }, hl: "What will you do if" },
          { en: "If it rains, I'll probably stay at home and read.", tr: { ru: "Если пойдёт дождь, я, наверное, останусь дома и буду читать.", uz: "Yomg‘ir yog‘sa, ehtimol uyda qolib kitob o‘qiyman." }, hl: "I'll probably" },
          { en: "I'm not sure. I might go to the cinema.", tr: { ru: "Я не уверен. Может быть, пойду в кино.", uz: "Bilmadim. Balki kinoga borarman." }, hl: "I might" },
          {
            en: "It depends on the weather.", tr: { ru: "Это зависит от погоды.", uz: "Bu ob-havoga bog‘liq." }, hl: "It depends on",
            note: { en: "depend ON, not from.", ru: "depend ON, а не from (хотя «зависит ОТ»).", uz: "depend ON, from emas." },
          },
          { en: "If I miss the bus, I'll be late for school.", tr: { ru: "Если я опоздаю на автобус, я опоздаю в школу.", uz: "Avtobusga ulgurmasam, maktabga kechikaman." }, hl: "If I miss the bus" },
          {
            en: "If I'm late for school, my teacher will be angry.", tr: { ru: "Если я опоздаю в школу, учитель рассердится.", uz: "Maktabga kechiksam, o‘qituvchim jahli chiqadi." }, hl: "If I'm late",
            note: { en: "A chain: the last result (late) is the new condition.", ru: "Цепочка: прошлый результат (опоздание) — новое условие.", uz: "Zanjir: oldingi natija (kechikish) — yangi shart." },
          },
          { en: "And what will happen if you don't find a taxi?", tr: { ru: "А что будет, если ты не найдёшь такси?", uz: "Taksi topolmasang-chi, nima bo‘ladi?" }, hl: "what will happen if" },
          { en: "In that case, I'll call my brother.", tr: { ru: "В таком случае я позвоню брату.", uz: "Unday holda akamga qo‘ng‘iroq qilaman." }, hl: "In that case" },
          { en: "I won't go out unless my homework is finished.", tr: { ru: "Я не пойду гулять, пока не закончу домашнее задание.", uz: "Uy vazifam tugamasa, tashqariga chiqmayman." }, hl: "won't go out" },
          { en: "That sounds like a good plan!", tr: { ru: "Звучит как хороший план!", uz: "Yaxshi rejaga o‘xshaydi!" }, hl: "sounds like a good plan" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "probably", ipa: "/ˈprɒbəbli/", pos: "adverb", def: { en: "almost sure, about 80%", ru: "почти наверняка, примерно на 80%", uz: "deyarli aniq, taxminan 80%" }, tr: { ru: "вероятно, наверное", uz: "ehtimol" }, ex: "I'll probably be home at six.", exTr: { ru: "Я, наверное, буду дома в шесть.", uz: "Ehtimol, soat oltida uyda bo‘laman." } },
          { w: "it depends", ipa: "/ɪt dɪˈpendz/", pos: "phrase", def: { en: "the answer changes with the situation", ru: "ответ меняется в зависимости от ситуации", uz: "javob vaziyatga qarab o‘zgaradi" }, tr: { ru: "это зависит", uz: "bu bog‘liq" }, ex: "Will you come? — It depends on my mum.", exTr: { ru: "Ты придёшь? — Это зависит от мамы.", uz: "Kelasanmi? — Oyimga bog‘liq." } },
          { w: "in that case", ipa: "/ɪn ˈðæt keɪs/", pos: "phrase", def: { en: "if that happens", ru: "если это случится", uz: "agar shunday bo‘lsa" }, tr: { ru: "в таком случае", uz: "unday holda" }, ex: "The museum is closed? In that case, let's go to the park.", exTr: { ru: "Музей закрыт? В таком случае пойдём в парк.", uz: "Muzey yopiqmi? Unday holda parkka boraylik." } },
          { w: "plan", ipa: "/plæn/", pos: "noun", def: { en: "something you decide to do in the future", ru: "то, что вы решили сделать в будущем", uz: "kelajakda qilishga qaror qilgan ishingiz" }, tr: { ru: "план", uz: "reja" }, ex: "What are your plans for the summer?", exTr: { ru: "Какие у тебя планы на лето?", uz: "Yozga qanday rejalaring bor?" } },
          { w: "decide", ipa: "/dɪˈsaɪd/", pos: "verb", def: { en: "to choose what to do", ru: "выбрать, что делать", uz: "nima qilishni tanlamoq" }, tr: { ru: "решать", uz: "qaror qilmoq" }, ex: "I'll decide tomorrow.", exTr: { ru: "Я решу завтра.", uz: "Ertaga qaror qilaman." } },
          { w: "instead", ipa: "/ɪnˈsted/", pos: "adverb", def: { en: "in the place of something else", ru: "на месте чего-то другого", uz: "boshqa narsaning o‘rniga" }, tr: { ru: "вместо этого", uz: "o‘rniga" }, ex: "If there's no bus, we'll walk instead.", exTr: { ru: "Если не будет автобуса, мы пойдём пешком.", uz: "Avtobus bo‘lmasa, o‘rniga piyoda boramiz." } },
          { w: "lose", ipa: "/luːz/", pos: "verb", def: { en: "not to have something any more because you can't find it", ru: "больше не иметь чего-то, потому что не можешь найти", uz: "biror narsani topa olmay, endi unga ega bo‘lmaslik" }, tr: { ru: "терять", uz: "yo‘qotmoq" }, ex: "What will you do if you lose your keys?", exTr: { ru: "Что ты будешь делать, если потеряешь ключи?", uz: "Kalitingni yo‘qotsang nima qilasan?" } },
          { w: "worry", ipa: "/ˈwʌri/", pos: "verb", def: { en: "to think a lot about bad things that might happen", ru: "много думать о плохом, что может случиться", uz: "bo‘lishi mumkin bo‘lgan yomon narsalar haqida ko‘p o‘ylamoq" }, tr: { ru: "волноваться", uz: "xavotir olmoq" }, ex: "Don't worry. If you get lost, call me.", exTr: { ru: "Не волнуйся. Если заблудишься, позвони мне.", uz: "Xavotir olma. Adashib qolsang, menga qo‘ng‘iroq qil." } },
          { w: "sounds good", ipa: "/ˌsaʊndz ˈɡʊd/", pos: "phrase", def: { en: "I like this idea", ru: "мне нравится эта идея", uz: "bu fikr menga yoqadi" }, tr: { ru: "звучит неплохо", uz: "yaxshi fikr" }, ex: "Let's meet at six. — Sounds good!", exTr: { ru: "Давай встретимся в шесть. — Отлично!", uz: "Soat oltida uchrashaylik. — Yaxshi fikr!" } },
          { w: "anyway", ipa: "/ˈeniweɪ/", pos: "adverb", def: { en: "it doesn't matter what happens, I'll still do it", ru: "что бы ни случилось, всё равно", uz: "nima bo‘lsa ham, baribir" }, tr: { ru: "всё равно", uz: "baribir" }, ex: "It might rain, but I'll go anyway.", exTr: { ru: "Может пойти дождь, но я всё равно пойду.", uz: "Yomg‘ir yog‘ishi mumkin, lekin baribir boraman." } },
        ],
      },
      {
        t: "listen",
        title: "Plan A, plan B, plan C",
        intro: {
          en: "Listen to Tom and Dilnoza talking about their weekend. Their plans depend on different things. Then answer the questions.",
          ru: "Послушайте, как Том и Дильноза говорят о выходных. Их планы зависят от разных вещей. Затем ответьте на вопросы.",
          uz: "Tom va Dilnozaning dam olish kunlari haqidagi suhbatini tinglang. Ularning rejalari turli narsalarga bog‘liq. Keyin savollarga javob bering.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "Dilnoza, what will you do this weekend?", tr: { ru: "Дильноза, что ты будешь делать в выходные?", uz: "Dilnoza, dam olish kunlari nima qilasan?" } },
          { who: "Dilnoza", voice: "f", text: "It depends on the weather. If it's sunny, I'll go to the mountains with my family.", tr: { ru: "Это зависит от погоды. Если будет солнечно, я поеду в горы с семьёй.", uz: "Ob-havoga bog‘liq. Quyoshli bo‘lsa, oilam bilan toqqa boraman." } },
          { who: "Tom", voice: "m", text: "And what will you do if it rains?", tr: { ru: "А что будешь делать, если пойдёт дождь?", uz: "Yomg‘ir yog‘sa-chi, nima qilasan?" } },
          { who: "Dilnoza", voice: "f", text: "If it rains, we'll probably stay in Tashkent. I might go to the new museum with my sister.", tr: { ru: "Если пойдёт дождь, мы, наверное, останемся в Ташкенте. Может быть, я схожу в новый музей с сестрой.", uz: "Yomg‘ir yog‘sa, ehtimol Toshkentda qolamiz. Balki singlim bilan yangi muzeyga borarman." } },
          { who: "Tom", voice: "m", text: "Sounds good. I'm not sure about my weekend. If my brother brings his car back, I'll drive to Samarkand.", tr: { ru: "Звучит неплохо. А я не уверен насчёт своих выходных. Если брат вернёт машину, я поеду в Самарканд.", uz: "Yaxshi. Men dam olish kunlarim haqida aniq bilmayman. Akam mashinasini qaytarib olib kelsa, Samarqandga boraman." } },
          { who: "Dilnoza", voice: "f", text: "And if he doesn't bring it back?", tr: { ru: "А если не вернёт?", uz: "Olib kelmasa-chi?" } },
          { who: "Tom", voice: "m", text: "In that case, I'll take the train. But if the tickets are too expensive, I'll stay at home and play football with my friends.", tr: { ru: "В таком случае я поеду на поезде. Но если билеты будут слишком дорогими, я останусь дома и буду играть в футбол с друзьями.", uz: "Unday holda poyezdda boraman. Lekin chiptalar juda qimmat bo‘lsa, uyda qolib do‘stlarim bilan futbol o‘ynayman." } },
          { who: "Dilnoza", voice: "f", text: "So you have a plan A, a plan B and a plan C!", tr: { ru: "Значит, у тебя есть план А, план Б и план В!", uz: "Demak, sening A, B va C rejang bor ekan!" } },
          { who: "Tom", voice: "m", text: "Exactly. If plan A doesn't work, there's always plan B!", tr: { ru: "Именно. Если план А не сработает, всегда есть план Б!", uz: "Aynan. A reja ishlamasa, har doim B reja bor!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "What you will do if it rains?", right: "What will you do if it rains?",
            why: { en: "Question word order: What + will + you + verb.", ru: "Порядок слов в вопросе: What + will + you + глагол.", uz: "So‘roq gapda so‘z tartibi: What + will + you + fe’l." },
          },
          {
            wrong: "If it will be sunny, I go to the park.", right: "If it's sunny, I'll go to the park.",
            why: { en: "Present after if, will in the result — not the other way round.", ru: "Настоящее время после if, will — в результате, а не наоборот.", uz: "If dan keyin hozirgi zamon, natijada will — teskarisi emas." },
          },
          {
            wrong: "It depends from the weather.", right: "It depends on the weather.",
            why: { en: "In English it is depend on. Don't translate «зависит от» word for word.", ru: "По-английски depend on. Не переводите «зависит от» дословно.", uz: "Ingliz tilida depend on. «…dan bog‘liq» deb so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "Probably I go to the mountains.", right: "I'll probably go to the mountains.",
            why: { en: "For a future plan use will, and put probably after 'll: I'll probably go.", ru: "Для плана на будущее нужен will, а probably ставится после 'll: I'll probably go.", uz: "Kelajak rejasi uchun will kerak, probably esa 'll dan keyin keladi: I'll probably go." },
          },
          {
            wrong: "I want go out if it's cold. (meaning: I will not)", right: "I won't go out if it's cold.",
            why: { en: "won't /wəʊnt/ = will not; want /wɒnt/ = хотеть / xohlamoq. Say the long “oh” sound in won't.", ru: "won't /wəʊnt/ = will not; want /wɒnt/ = хотеть. В won't произносите долгое «оу».", uz: "won't /wəʊnt/ = will not; want /wɒnt/ = xohlamoq. won't da cho‘ziq «ou» tovushini ayting." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e1", kind: "listen", instr: LISTEN,
          say: "It depends on the weather. If it's sunny, I'll go to the mountains with my family.",
          prompt: "What will Dilnoza do if it's sunny?",
          options: ["Go to the mountains", "Go to a museum", "Stay in Tashkent"], answer: 0,
          hint: { en: "Listen after “If it's sunny”.", ru: "Слушайте после «If it's sunny».", uz: "«If it's sunny» dan keyingi qismga quloq soling." },
          why: { en: "If it's sunny, I'll go to the mountains with my family.", ru: "If it's sunny, I'll go to the mountains with my family.", uz: "If it's sunny, I'll go to the mountains with my family." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e2", kind: "listen", instr: LISTEN,
          say: "If it rains, we'll probably stay in Tashkent. I might go to the new museum with my sister.",
          prompt: "Where might Dilnoza go if it rains?",
          options: ["To a new museum", "To the mountains", "To Samarkand"], answer: 0,
          hint: { en: "Listen for might.", ru: "Обратите внимание на might.", uz: "might so‘ziga quloq soling." },
          why: { en: "I might go to the new museum with my sister.", ru: "I might go to the new museum with my sister — может быть, сходит в музей с сестрой.", uz: "I might go to the new museum with my sister — balki singlisi bilan muzeyga borar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e3", kind: "listen", instr: LISTEN,
          say: "And if he doesn't bring it back? — In that case, I'll take the train.",
          prompt: "What will Tom do if his brother doesn't bring the car back?",
          options: ["Take the train", "Drive to Samarkand", "Play football"], answer: 0,
          wrong: {
            2: { en: "That's plan C — only if the tickets are too expensive.", ru: "Это план В — только если билеты слишком дорогие.", uz: "Bu C reja — faqat chiptalar juda qimmat bo‘lsa." },
          },
          hint: { en: "In that case = if that happens.", ru: "In that case = если так случится.", uz: "In that case = agar shunday bo‘lsa." },
          why: { en: "In that case (no car), I'll take the train.", ru: "In that case (нет машины) — I'll take the train, он поедет на поезде.", uz: "In that case (mashina yo‘q) — I'll take the train, poyezdda boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e4", kind: "mc",
          instr: { en: "Choose the best answer.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "Your friend asks: “What will you do if it rains tomorrow?” You aren't sure yet.",
          options: ["I'm not sure. I might watch a film at home.", "Yes, it will.", "I will rain tomorrow."], answer: 0,
          hint: { en: "Not sure → might.", ru: "Не уверен → might.", uz: "Ishonchsiz → might." },
          why: { en: "When you are not sure, say I'm not sure and use might.", ru: "Если вы не уверены, скажите I'm not sure и используйте might.", uz: "Ishonchingiz bo‘lmasa, I'm not sure deng va might ishlating." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e5", kind: "match",
          instr: { en: "Match the phrase with what it does.", ru: "Соедините фразу с её функцией.", uz: "Iborani uning vazifasi bilan moslang." },
          pairs: [
            { en: "What will you do if…?", m: { en: "asks about a plan", ru: "спрашивает о плане", uz: "reja haqida so‘raydi" } },
            { en: "It depends on…", m: { en: "the answer changes with something", ru: "ответ зависит от чего-то", uz: "javob nimagadir bog‘liq" } },
            { en: "I might…", m: { en: "maybe, not sure", ru: "может быть, не уверен", uz: "balki, aniq emas" } },
            { en: "In that case…", m: { en: "if that happens", ru: "если это случится", uz: "agar shunday bo‘lsa" } },
            { en: "Sounds good!", m: { en: "I like your idea", ru: "мне нравится твоя идея", uz: "fikring menga yoqdi" } },
          ],
          hint: { en: "Think about when you use each phrase.", ru: "Подумайте, когда используется каждая фраза.", uz: "Har bir ibora qachon ishlatilishini o‘ylang." },
          why: { en: "These five phrases help you talk about plans with conditions.", ru: "Эти пять фраз помогают говорить о планах с условиями.", uz: "Bu beshta ibora shartli rejalar haqida gapirishga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e6", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "Will you come to the party? — It depends ___ my parents.",
          answer: ["on"],
          tr: { ru: "Ты придёшь на вечеринку? — Это зависит от родителей.", uz: "Ziyofatga kelasanmi? — Ota-onamga bog‘liq." },
          hint: { en: "Not from!", ru: "Не from!", uz: "from emas!" },
          why: { en: "The phrase is depend on: It depends on my parents.", ru: "Правильно depend on: It depends on my parents.", uz: "To‘g‘ri ibora depend on: It depends on my parents." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e7", kind: "fill",
          instr: { en: "Continue the chain. Write will + the verb (you can use 'll).", ru: "Продолжите цепочку. Напишите will + глагол (можно 'll).", uz: "Zanjirni davom ettiring. will + fe’lni yozing ('ll ham mumkin)." },
          prompt: "If I miss the bus, I'll be late. If I'm late, my teacher ___ (be) angry.",
          answer: ["will be", "'ll be"],
          tr: { ru: "Если я опоздаю на автобус, я опоздаю. Если я опоздаю, учитель рассердится.", uz: "Avtobusga ulgurmasam, kechikaman. Kechiksam, o‘qituvchimning jahli chiqadi." },
          hint: { en: "Result → will + base verb.", ru: "Результат → will + начальная форма.", uz: "Natija → will + asosiy shakl." },
          why: { en: "If I'm late, my teacher will be angry. The last result becomes the new if.", ru: "If I'm late, my teacher will be angry. Прошлый результат становится новым условием.", uz: "If I'm late, my teacher will be angry. Oldingi natija yangi shartga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e8", kind: "order", instr: ORDER_Q,
          words: ["What", "will", "you", "do", "if", "the", "train", "is", "late?"],
          tr: { ru: "Что ты будешь делать, если поезд опоздает?", uz: "Poyezd kechiksa, nima qilasan?" },
          hint: { en: "What will you do + if…", ru: "What will you do + if…", uz: "What will you do + if…" },
          why: { en: "What will you do if the train is late? — will in the question, present after if.", ru: "What will you do if the train is late? — will в вопросе, настоящее время после if.", uz: "What will you do if the train is late? — savolda will, if dan keyin hozirgi zamon." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e9", kind: "fix", instr: FIX,
          sentence: "It depends from the price of the tickets.", at: 2, answer: ["on"],
          hint: { en: "Which preposition goes with depend?", ru: "Какой предлог идёт с depend?", uz: "depend bilan qaysi predlog ishlatiladi?" },
          why: { en: "depend on: It depends on the price of the tickets.", ru: "depend on: It depends on the price of the tickets.", uz: "depend on: It depends on the price of the tickets." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e10", kind: "fix", instr: FIX,
          sentence: "I'm not sure. I might goes to the park.", at: 5, answer: ["go"],
          hint: { en: "might + base verb.", ru: "might + начальная форма.", uz: "might + asosiy shakl." },
          why: { en: "After might there is no -s: I might go to the park.", ru: "После might -s не ставится: I might go to the park.", uz: "might dan keyin -s qo‘yilmaydi: I might go to the park." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e11", kind: "multi",
          instr: { en: "Choose all the good answers to the question.", ru: "Выберите все подходящие ответы на вопрос.", uz: "Savolga barcha mos javoblarni tanlang." },
          prompt: "What will you do if it snows tomorrow?",
          options: ["I'll probably build a snowman.", "If it snows, I'll stay in bed!", "I will snow.", "If it will snow, I play outside.", "It depends. I might go skiing."], answer: [0, 1, 4],
          hint: { en: "Check the grammar and the meaning.", ru: "Проверьте грамматику и смысл.", uz: "Grammatika va ma’noni tekshiring." },
          why: {
            en: "1, 2 and 5 are good answers. “I will snow” makes no sense, and 4 has will after if and no will in the result.",
            ru: "1, 2 и 5 — хорошие ответы. «I will snow» — бессмыслица, а в 4 will стоит после if, а в результате его нет.",
            uz: "1, 2 va 5 — yaxshi javoblar. «I will snow» ma’nosiz, 4 da esa will if dan keyin kelgan, natijada esa yo‘q.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e12", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshityapsiz?" },
          say: "I won't go out if it's cold.",
          prompt: "I ___ go out if it's cold.",
          options: ["won't", "want"], answer: 0,
          wrong: {
            1: { en: "want sounds like /wɒnt/. Here you hear /wəʊnt/ = will not.", ru: "want звучит как /wɒnt/. Здесь слышно /wəʊnt/ = will not.", uz: "want /wɒnt/ kabi eshitiladi. Bu yerda /wəʊnt/ = will not eshitiladi." },
          },
          hint: { en: "Listen for the “oh” sound.", ru: "Прислушайтесь к звуку «оу».", uz: "«ou» tovushiga quloq soling." },
          why: { en: "won't /wəʊnt/ = will not: I won't go out if it's cold.", ru: "won't /wəʊnt/ = will not: I won't go out if it's cold.", uz: "won't /wəʊnt/ = will not: I won't go out if it's cold." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e13", kind: "mc",
          instr: { en: "Continue the chain story.", ru: "Продолжите историю-цепочку.", uz: "Zanjir hikoyani davom ettiring." },
          prompt: "If I wake up late, I'll miss the bus. If I miss the bus, …",
          options: ["I'll be late for school.", "I wake up late.", "I'll miss the bus."], answer: 0,
          hint: { en: "What happens next?", ru: "Что случится дальше?", uz: "Keyin nima bo‘ladi?" },
          why: { en: "The chain moves forward: miss the bus → be late for school.", ru: "Цепочка идёт вперёд: опоздал на автобус → опоздал в школу.", uz: "Zanjir oldinga siljiydi: avtobusga ulgurmadi → maktabga kechikdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-if-speak-e14", kind: "dict", instr: DICT,
          say: "If that happens, I'll call you.",
          answer: ["If that happens, I'll call you.", "If that happens, I will call you."],
          hint: { en: "Six words. happens has -s.", ru: "Шесть слов. happens с -s.", uz: "Olti so‘z. happens -s bilan." },
          why: { en: "that = it, so happens; then I'll call you.", ru: "that = it, поэтому happens; затем I'll call you.", uz: "that = it, shuning uchun happens; keyin I'll call you." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat this chain story. Then make your own chain with three more sentences.",
          ru: "Послушайте и повторите эту историю-цепочку. Затем придумайте свою цепочку ещё из трёх предложений.",
          uz: "Bu zanjir hikoyani tinglang va takrorlang. Keyin yana uchta gapdan iborat o‘z zanjiringizni tuzing.",
        },
        lines: [
          { voice: "f", text: "If I wake up late, I'll miss the bus.", tr: { ru: "Если я проснусь поздно, я опоздаю на автобус.", uz: "Kech uyg‘onsam, avtobusga ulgurmayman." } },
          { voice: "m", text: "If I miss the bus, I'll be late for school.", tr: { ru: "Если я опоздаю на автобус, я опоздаю в школу.", uz: "Avtobusga ulgurmasam, maktabga kechikaman." } },
          { voice: "f2", text: "If I'm late for school, my teacher will be angry.", tr: { ru: "Если я опоздаю в школу, учитель рассердится.", uz: "Maktabga kechiksam, o‘qituvchimning jahli chiqadi." } },
          { voice: "m2", text: "If my teacher is angry, she might call my parents.", tr: { ru: "Если учитель рассердится, она может позвонить моим родителям.", uz: "O‘qituvchimning jahli chiqsa, balki ota-onamga qo‘ng‘iroq qilar." } },
          { voice: "f", text: "So tonight I'll set two alarms!", tr: { ru: "Так что сегодня вечером я поставлю два будильника!", uz: "Shuning uchun bugun kechqurun ikkita budilnik qo‘yaman!" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are Sara. Read Sara's lines aloud and answer Timur's questions about your weekend plans. Then change the answers so they are true for you.",
          ru: "Ролевая игра. Вы — Сара. Читайте реплики Сары вслух и отвечайте на вопросы Тимура о планах на выходные. Затем измените ответы так, чтобы они были правдой о вас.",
          uz: "Rolli o‘yin. Siz Sarasiz. Saraning gaplarini ovoz chiqarib o‘qing va Temurning dam olish rejalari haqidagi savollariga javob bering. Keyin javoblarni o‘zingizga mos qilib o‘zgartiring.",
        },
        lines: [
          { who: "Timur", voice: "m", text: "What will you do on Sunday, Sara?", tr: { ru: "Что ты будешь делать в воскресенье, Сара?", uz: "Yakshanba kuni nima qilasan, Sara?" } },
          { who: "Sara", voice: "f", text: "It depends on the weather. If it's warm, I'll go to the park with my friends.", tr: { ru: "Это зависит от погоды. Если будет тепло, пойду в парк с друзьями.", uz: "Ob-havoga bog‘liq. Iliq bo‘lsa, do‘stlarim bilan parkka boraman." } },
          { who: "Timur", voice: "m", text: "And what will you do if it's cold?", tr: { ru: "А что будешь делать, если будет холодно?", uz: "Sovuq bo‘lsa-chi, nima qilasan?" } },
          { who: "Sara", voice: "f", text: "I'll probably stay at home. I might bake a cake.", tr: { ru: "Наверное, останусь дома. Может быть, испеку торт.", uz: "Ehtimol uyda qolaman. Balki tort pishirarman." } },
          { who: "Timur", voice: "m", text: "If you bake a cake, can I come?", tr: { ru: "Если испечёшь торт, можно я приду?", uz: "Tort pishirsang, kelsam maylimi?" } },
          { who: "Sara", voice: "f", text: "Sounds good! If you come, bring some tea.", tr: { ru: "Отлично! Если придёшь, принеси чаю.", uz: "Yaxshi fikr! Kelsang, choy olib kel." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write a chain story of 6–7 sentences. Start with “If I wake up late tomorrow, …”. The result of each sentence becomes the next if.",
          ru: "Напишите историю-цепочку из 6–7 предложений. Начните с «If I wake up late tomorrow, …». Результат каждого предложения становится следующим if.",
          uz: "6–7 ta gapdan iborat zanjir hikoya yozing. «If I wake up late tomorrow, …» bilan boshlang. Har bir gapning natijasi keyingi if ga aylanadi.",
        },
        tips: [
          { en: "If + present, will / might + verb. No will after if!", ru: "If + настоящее, will / might + глагол. После if нет will!", uz: "If + hozirgi zamon, will / might + fe’l. If dan keyin will yo‘q!" },
          { en: "Finish with a funny or surprising last line.", ru: "Закончите смешной или неожиданной фразой.", uz: "Kulgili yoki kutilmagan gap bilan yakunlang." },
        ],
        model: "If I wake up late tomorrow, I'll miss the bus. If I miss the bus, I'll walk to school. If I walk to school, I'll be late for the first lesson. If I'm late, my teacher will be angry. If she's angry, she might give me extra homework. If I get extra homework, I won't have time for football. So tonight I'll set two alarms!",
        modelTr: {
          ru: "Если завтра я проснусь поздно, я опоздаю на автобус. Если я опоздаю на автобус, я пойду в школу пешком. Если я пойду пешком, я опоздаю на первый урок. Если я опоздаю, учитель рассердится. Если она рассердится, она может дать мне дополнительное домашнее задание. Если я получу дополнительное задание, у меня не будет времени на футбол. Так что сегодня я поставлю два будильника!",
          uz: "Ertaga kech uyg‘onsam, avtobusga ulgurmayman. Avtobusga ulgurmasam, maktabga piyoda boraman. Piyoda borsam, birinchi darsga kechikaman. Kechiksam, o‘qituvchimning jahli chiqadi. Jahli chiqsa, balki menga qo‘shimcha uy vazifasi berar. Qo‘shimcha vazifa olsam, futbolga vaqtim qolmaydi. Shuning uchun bugun kechqurun ikkita budilnik qo‘yaman!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-if-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "What ___ you do if the shop is closed?",
        options: ["will", "does", "are"], answer: 0,
        hint: { en: "A question about the future.", ru: "Вопрос о будущем.", uz: "Kelajak haqidagi savol." },
        why: { en: "What will you do if the shop is closed?", ru: "What will you do if the shop is closed? — вопрос о будущем.", uz: "What will you do if the shop is closed? — kelajak haqidagi savol." },
      },
      {
        id: "a2-if-speak-q2", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
        prompt: "I don't know yet. It depends ___ the weather.",
        answer: ["on"],
        tr: { ru: "Я ещё не знаю. Это зависит от погоды.", uz: "Hali bilmayman. Ob-havoga bog‘liq." },
        hint: { en: "depend + ?", ru: "depend + ?", uz: "depend + ?" },
        why: { en: "depend on: It depends on the weather.", ru: "depend on: It depends on the weather.", uz: "depend on: It depends on the weather." },
      },
      {
        id: "a2-if-speak-q3", kind: "mc", instr: CHOOSE,
        prompt: "I'm not sure. I ___ go to the cinema.",
        options: ["might", "might to", "will to"], answer: 0,
        hint: { en: "Not sure → might + base verb.", ru: "Не уверен → might + начальная форма.", uz: "Ishonchsiz → might + asosiy shakl." },
        why: { en: "might + base verb, no to: I might go.", ru: "might + начальная форма, без to: I might go.", uz: "might + asosiy shakl, to siz: I might go." },
      },
      {
        id: "a2-if-speak-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "will", "you", "do", "if", "you", "miss", "the", "bus?"],
        tr: { ru: "Что ты будешь делать, если опоздаешь на автобус?", uz: "Avtobusga ulgurmasang, nima qilasan?" },
        hint: { en: "What will you do + if + present.", ru: "What will you do + if + настоящее.", uz: "What will you do + if + hozirgi zamon." },
        why: { en: "What will you do if you miss the bus?", ru: "What will you do if you miss the bus?", uz: "What will you do if you miss the bus?" },
      },
      {
        id: "a2-if-speak-q5", kind: "listen", instr: LISTEN,
        say: "If my sister comes on Friday, we'll cook plov together.",
        prompt: "What will they do if the sister comes?",
        options: ["Cook plov", "Eat at a café", "Go shopping"], answer: 0,
        hint: { en: "Listen to the result.", ru: "Слушайте результат.", uz: "Natijaga quloq soling." },
        why: { en: "…we'll cook plov together.", ru: "…we'll cook plov together — вместе приготовят плов.", uz: "…we'll cook plov together — birga palov pishiradi." },
      },
    ],
  },
  {
    id: "a2-env", level: "a2", unit: "a2-u7", title: "The environment: first words",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to use basic words about the environment (pollution, recycle, waste, save energy, protect nature…) and say simply what people can do to help.",
      ru: "Вы сможете использовать основные слова об окружающей среде (pollution, recycle, waste, save energy, protect nature…) и просто рассказать, что люди могут сделать, чтобы помочь.",
      uz: "Siz atrof-muhit haqidagi asosiy so‘zlarni (pollution, recycle, waste, save energy, protect nature…) ishlata olasiz va odamlar yordam berish uchun nima qilishi mumkinligini oddiy qilib ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Problems and actions", ru: "Проблемы и действия", uz: "Muammolar va harakatlar" },
        body: {
          en: "Learn environment words in two groups. Problems: pollution, rubbish, litter, waste, water shortage, climate change. Actions: recycle, reuse, save energy, save water, protect nature. Many of these nouns are uncountable: pollution, rubbish, litter, waste, plastic, water, air, energy, nature. So we don't use a / an or -s with them: a lot of pollution (NOT pollutions). Use the with environment: the environment. But nature has no the: We love nature.",
          ru: "Учите слова об окружающей среде двумя группами. Проблемы: pollution (загрязнение), rubbish (мусор), litter (мусор на улице), waste (отходы), water shortage (нехватка воды), climate change (изменение климата). Действия: recycle (перерабатывать), reuse (использовать повторно), save energy (экономить энергию), save water, protect nature (защищать природу). Многие из этих существительных неисчисляемые: pollution, rubbish, litter, waste, plastic, water, air, energy, nature. Поэтому с ними нет a / an и -s: a lot of pollution (НЕ pollutions). Environment используется с the: the environment. А nature — без the: We love nature.",
          uz: "Atrof-muhit so‘zlarini ikki guruhda o‘rganing. Muammolar: pollution (ifloslanish), rubbish (axlat), litter (ko‘chadagi axlat), waste (chiqindi), water shortage (suv tanqisligi), climate change (iqlim o‘zgarishi). Harakatlar: recycle (qayta ishlash), reuse (qayta foydalanish), save energy (energiyani tejash), save water, protect nature (tabiatni himoya qilish). Bu otlarning ko‘pi sanalmaydigan: pollution, rubbish, litter, waste, plastic, water, air, energy, nature. Shuning uchun ular bilan a / an va -s ishlatilmaydi: a lot of pollution (pollutions — XATO). Environment the bilan ishlatiladi: the environment. Nature esa the siz: We love nature.",
        },
        rules: [
          { en: "Uncountable: pollution, rubbish, litter, waste, plastic, water, air, energy — no a/an, no -s.", ru: "Неисчисляемые: pollution, rubbish, litter, waste, plastic, water, air, energy — без a/an и без -s.", uz: "Sanalmaydigan: pollution, rubbish, litter, waste, plastic, water, air, energy — a/an va -s siz." },
          { en: "the environment (always with the) · nature (no the)", ru: "the environment (всегда с the) · nature (без the)", uz: "the environment (doim the bilan) · nature (the siz)" },
          { en: "Word pairs: save energy / water · recycle paper / plastic · reuse bags · protect nature · throw away rubbish", ru: "Сочетания: save energy / water · recycle paper / plastic · reuse bags · protect nature · throw away rubbish", uz: "So‘z birikmalari: save energy / water · recycle paper / plastic · reuse bags · protect nature · throw away rubbish" },
          { en: "False friend: «экология» is usually the environment in English; ecology is the science.", ru: "Ложный друг: «экология» (в смысле «природа вокруг нас») по-английски обычно the environment; ecology — это наука.", uz: "Soxta do‘st: «ekologiya» (atrofimizdagi tabiat ma’nosida) inglizchada odatda the environment; ecology — bu fan." },
        ],
        pattern: "save / recycle / reuse / protect + noun",
      },
      {
        t: "explain",
        head: { en: "Talking about the environment with if", ru: "Говорим об окружающей среде с if", uz: "Atrof-muhit haqida if bilan gapiramiz" },
        body: {
          en: "Your conditionals are very useful here. Use the zero conditional for facts (If you leave the tap on, you waste water) and the first conditional for results in the future (If we recycle more, we'll have less rubbish). Strategy: learn every new word with a verb partner and make one if-sentence with it.",
          ru: "Здесь очень пригодятся условные предложения. Нулевое условное — для фактов (If you leave the tap on, you waste water — если оставить кран открытым, тратишь воду), первое — для результатов в будущем (If we recycle more, we'll have less rubbish — если будем больше перерабатывать, будет меньше мусора). Стратегия: учите каждое новое слово вместе с глаголом-партнёром и составляйте с ним одно предложение с if.",
          uz: "Bu yerda shart gaplar juda foydali. Faktlar uchun nol shart gap (If you leave the tap on, you waste water — jo‘mrakni ochiq qoldirsangiz, suvni isrof qilasiz), kelajakdagi natijalar uchun birinchi tur shart gap (If we recycle more, we'll have less rubbish — ko‘proq qayta ishlasak, axlat kamroq bo‘ladi). Strategiya: har bir yangi so‘zni fe’l-hamrohi bilan birga o‘rganing va u bilan bitta if gap tuzing.",
        },
        rules: [
          { en: "Fact: If you leave the lights on, you waste energy.", ru: "Факт: If you leave the lights on, you waste energy.", uz: "Fakt: If you leave the lights on, you waste energy." },
          { en: "Future: If we plant more trees, the air will be cleaner.", ru: "Будущее: If we plant more trees, the air will be cleaner.", uz: "Kelajak: If we plant more trees, the air will be cleaner." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Air pollution is a big problem in many cities.", tr: { ru: "Загрязнение воздуха — большая проблема во многих городах.", uz: "Havoning ifloslanishi ko‘p shaharlarda katta muammo." }, hl: "Air pollution" },
          { en: "We recycle paper and plastic bottles at our school.", tr: { ru: "В нашей школе мы сдаём на переработку бумагу и пластиковые бутылки.", uz: "Maktabimizda qog‘oz va plastik butilkalarni qayta ishlashga topshiramiz." }, hl: "recycle" },
          { en: "Please don't drop litter in the park.", tr: { ru: "Пожалуйста, не мусорите в парке.", uz: "Iltimos, parkda axlat tashlamang." }, hl: "litter" },
          { en: "If we reuse our shopping bags, we'll use less plastic.", tr: { ru: "Если мы будем использовать сумки повторно, мы будем расходовать меньше пластика.", uz: "Xarid sumkalarimizdan qayta foydalansak, kamroq plastik ishlatamiz." }, hl: "reuse" },
          { en: "Turn off the lights when you leave a room to save energy.", tr: { ru: "Выключайте свет, когда выходите из комнаты, чтобы экономить энергию.", uz: "Energiyani tejash uchun xonadan chiqqanda chiroqni o‘chiring." }, hl: "save energy" },
          {
            en: "The Aral Sea is much smaller now than sixty years ago.", tr: { ru: "Аральское море сейчас намного меньше, чем шестьдесят лет назад.", uz: "Orol dengizi hozir oltmish yil oldingidan ancha kichik." }, hl: "The Aral Sea",
            note: { en: "A real example of a water shortage in our region.", ru: "Реальный пример нехватки воды в нашем регионе.", uz: "Mintaqamizdagi suv tanqisligining real misoli." },
          },
          { en: "Many villages near the Aral Sea have a water shortage.", tr: { ru: "Во многих сёлах у Аральского моря не хватает воды.", uz: "Orol dengizi yaqinidagi ko‘p qishloqlarda suv tanqisligi bor." }, hl: "water shortage" },
          { en: "We must protect nature for our children.", tr: { ru: "Мы должны защищать природу ради наших детей.", uz: "Bolalarimiz uchun tabiatni himoya qilishimiz kerak." }, hl: "protect nature" },
          { en: "The climate is getting hotter every year.", tr: { ru: "Климат с каждым годом становится жарче.", uz: "Iqlim yil sayin isib bormoqda." }, hl: "climate" },
          {
            en: "People throw away too much food. That's a lot of waste.", tr: { ru: "Люди выбрасывают слишком много еды. Это очень много отходов.", uz: "Odamlar juda ko‘p ovqatni tashlab yuborishadi. Bu juda ko‘p chiqindi." }, hl: "waste",
            note: { en: "waste is uncountable: a lot of waste, not wastes.", ru: "waste — неисчисляемое: a lot of waste, а не wastes.", uz: "waste — sanalmaydigan: a lot of waste, wastes emas." },
          },
          { en: "If you leave the tap on, you waste water.", tr: { ru: "Если оставить кран открытым, тратишь воду впустую.", uz: "Jo‘mrakni ochiq qoldirsangiz, suvni isrof qilasiz." }, hl: "waste water" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "environment", ipa: "/ɪnˈvaɪrənmənt/", pos: "noun", def: { en: "the air, water, land, plants and animals around us", ru: "воздух, вода, земля, растения и животные вокруг нас", uz: "atrofimizdagi havo, suv, yer, o‘simlik va hayvonlar" }, tr: { ru: "окружающая среда", uz: "atrof-muhit" }, ex: "Plastic bags are bad for the environment.", exTr: { ru: "Пластиковые пакеты вредны для окружающей среды.", uz: "Plastik paketlar atrof-muhit uchun zararli." } },
          { w: "pollution", ipa: "/pəˈluːʃn/", pos: "noun", def: { en: "dirty air, water or land, often because of cars and factories", ru: "грязный воздух, вода или земля, часто из-за машин и заводов", uz: "ko‘pincha mashina va zavodlar sababli ifloslangan havo, suv yoki yer" }, tr: { ru: "загрязнение", uz: "ifloslanish" }, ex: "There is a lot of pollution near the factory.", exTr: { ru: "Возле завода сильное загрязнение.", uz: "Zavod yaqinida ifloslanish kuchli." } },
          { w: "recycle", ipa: "/ˌriːˈsaɪkl/", pos: "verb", def: { en: "to make old things (paper, glass, plastic) into new things", ru: "делать из старых вещей (бумаги, стекла, пластика) новые", uz: "eski narsalardan (qog‘oz, shisha, plastik) yangi narsa yasamoq" }, tr: { ru: "перерабатывать", uz: "qayta ishlamoq" }, ex: "We recycle all our glass bottles.", exTr: { ru: "Мы сдаём на переработку все стеклянные бутылки.", uz: "Barcha shisha butilkalarimizni qayta ishlashga topshiramiz." } },
          { w: "reuse", ipa: "/ˌriːˈjuːz/", pos: "verb", def: { en: "to use something again", ru: "использовать что-то ещё раз", uz: "biror narsadan yana foydalanmoq" }, tr: { ru: "использовать повторно", uz: "qayta foydalanmoq" }, ex: "My grandmother reuses glass jars for jam.", exTr: { ru: "Бабушка использует стеклянные банки повторно для варенья.", uz: "Buvim shisha bankalardan murabbo uchun qayta foydalanadi." } },
          { w: "rubbish", ipa: "/ˈrʌbɪʃ/", pos: "noun", def: { en: "things you throw away because you don't need them (US: garbage, trash)", ru: "то, что выбрасывают, потому что это не нужно (в США: garbage, trash)", uz: "keraksiz bo‘lgani uchun tashlab yuboriladigan narsalar (AQShda: garbage, trash)" }, tr: { ru: "мусор", uz: "axlat" }, ex: "Can you take the rubbish out, please?", exTr: { ru: "Вынеси, пожалуйста, мусор.", uz: "Iltimos, axlatni chiqarib tashlaysanmi?" } },
          { w: "litter", ipa: "/ˈlɪtə/", pos: "noun", def: { en: "rubbish that people drop in the street or in a park", ru: "мусор, который люди бросают на улице или в парке", uz: "odamlar ko‘chada yoki parkda tashlab ketgan axlat" }, tr: { ru: "мусор (на улице)", uz: "ko‘chadagi axlat" }, ex: "There was a lot of litter on the beach.", exTr: { ru: "На пляже было много мусора.", uz: "Sohilda axlat ko‘p edi." } },
          { w: "plastic", ipa: "/ˈplæstɪk/", pos: "noun", def: { en: "a light material used for bottles, bags and toys", ru: "лёгкий материал для бутылок, пакетов и игрушек", uz: "butilka, paket va o‘yinchoqlar uchun yengil material" }, tr: { ru: "пластик", uz: "plastik" }, ex: "This toy is made of plastic.", exTr: { ru: "Эта игрушка сделана из пластика.", uz: "Bu o‘yinchoq plastikdan yasalgan." } },
          { w: "waste", ipa: "/weɪst/", pos: "noun / verb", def: { en: "noun: things that are thrown away; verb: to use too much of something", ru: "сущ.: то, что выбрасывают, отходы; глагол: тратить впустую", uz: "ot: tashlab yuboriladigan narsalar, chiqindi; fe’l: behuda sarflamoq" }, tr: { ru: "отходы; тратить впустую", uz: "chiqindi; isrof qilmoq" }, ex: "Don't waste water when you wash the dishes.", exTr: { ru: "Не трать воду зря, когда моешь посуду.", uz: "Idish yuvayotganda suvni isrof qilma." } },
          { w: "save energy", ipa: "/ˌseɪv ˈenədʒi/", pos: "phrase", def: { en: "to use less electricity or gas", ru: "использовать меньше электричества или газа", uz: "kamroq elektr yoki gaz ishlatmoq" }, tr: { ru: "экономить энергию", uz: "energiyani tejamoq" }, ex: "These new lamps save energy.", exTr: { ru: "Эти новые лампы экономят энергию.", uz: "Bu yangi lampalar energiyani tejaydi." } },
          { w: "climate", ipa: "/ˈklaɪmət/", pos: "noun", def: { en: "the usual weather in a place over many years", ru: "обычная погода в каком-то месте за много лет", uz: "biror joyning ko‘p yillik odatiy ob-havosi" }, tr: { ru: "климат", uz: "iqlim" }, ex: "Uzbekistan has a dry, hot climate.", exTr: { ru: "В Узбекистане сухой и жаркий климат.", uz: "O‘zbekistonning iqlimi quruq va issiq." } },
          { w: "protect", ipa: "/prəˈtekt/", pos: "verb", def: { en: "to keep someone or something safe", ru: "беречь кого-то или что-то от опасности", uz: "kimnidir yoki nimanidir xavfdan saqlamoq" }, tr: { ru: "защищать", uz: "himoya qilmoq" }, ex: "We must protect the animals in our forests.", exTr: { ru: "Мы должны защищать животных в наших лесах.", uz: "O‘rmonlarimizdagi hayvonlarni himoya qilishimiz kerak." } },
          { w: "nature", ipa: "/ˈneɪtʃə/", pos: "noun", def: { en: "plants, animals, mountains, rivers — everything not made by people", ru: "растения, животные, горы, реки — всё, что не создано людьми", uz: "o‘simliklar, hayvonlar, tog‘lar, daryolar — odam yaratmagan hamma narsa" }, tr: { ru: "природа", uz: "tabiat" }, ex: "I love walking in nature at the weekend.", exTr: { ru: "Я люблю гулять на природе по выходным.", uz: "Dam olish kunlari tabiat qo‘ynida sayr qilishni yaxshi ko‘raman." } },
          { w: "air", ipa: "/eə/", pos: "noun", def: { en: "what we breathe", ru: "то, чем мы дышим", uz: "biz nafas oladigan narsa" }, tr: { ru: "воздух", uz: "havo" }, ex: "The air in the mountains is very clean.", exTr: { ru: "В горах очень чистый воздух.", uz: "Tog‘da havo juda toza." } },
          { w: "water shortage", ipa: "/ˈwɔːtə ˌʃɔːtɪdʒ/", pos: "noun", def: { en: "when there is not enough water for people, animals or fields", ru: "когда не хватает воды для людей, животных или полей", uz: "odamlar, hayvonlar yoki dalalar uchun suv yetishmasligi" }, tr: { ru: "нехватка воды", uz: "suv tanqisligi" }, ex: "In summer some villages have a water shortage.", exTr: { ru: "Летом в некоторых сёлах не хватает воды.", uz: "Yozda ba’zi qishloqlarda suv tanqisligi bo‘ladi." } },
        ],
      },
      {
        t: "reading",
        title: "The sea that disappeared",
        text: "Sixty years ago, the Aral Sea was one of the biggest lakes in the world. Two big rivers, the Amu Darya and the Syr Darya, brought water to it, and many people in towns near the sea worked as fishermen. Then people started to use a lot of the river water for cotton fields. Less and less water reached the sea, and it got smaller every year. Today it is only about a tenth of its old size. In Muynak, a town in Karakalpakstan, old fishing boats now stand in the sand, far from any water. The wind carries salt and dust from the dry sea floor, and this is bad for people's health. But people are trying to help. In Uzbekistan, they are planting millions of saxaul trees on the old sea floor. These small desert trees stop the sand and the salt. The story of the Aral Sea teaches us an important lesson: if we don't use water carefully, we will lose it.",
        tr: {
          ru: "Шестьдесят лет назад Аральское море было одним из самых больших озёр в мире. Две большие реки, Амударья и Сырдарья, несли в него воду, и многие люди в городах у моря работали рыбаками. Потом люди начали забирать много речной воды для хлопковых полей. До моря доходило всё меньше и меньше воды, и оно с каждым годом становилось меньше. Сегодня оно составляет лишь около десятой части прежнего размера. В Муйнаке, городе в Каракалпакстане, старые рыбацкие лодки теперь стоят в песке, далеко от воды. Ветер разносит соль и пыль с высохшего морского дна, и это вредно для здоровья людей. Но люди стараются помочь. В Узбекистане на бывшем дне моря сажают миллионы саксаулов. Эти небольшие пустынные деревья останавливают песок и соль. История Аральского моря учит нас важному: если мы не будем бережно расходовать воду, мы её потеряем.",
          uz: "Oltmish yil oldin Orol dengizi dunyodagi eng katta ko‘llardan biri edi. Ikki katta daryo — Amudaryo va Sirdaryo unga suv olib kelardi, dengiz yaqinidagi shaharlarda ko‘p odamlar baliqchi bo‘lib ishlardi. Keyin odamlar daryo suvining ko‘p qismini paxta dalalari uchun ishlata boshladi. Dengizga tobora kamroq suv yetib bordi va u yil sayin kichrayib bordi. Bugun u avvalgi hajmining atigi o‘ndan biriga teng. Qoraqalpog‘istondagi Mo‘ynoq shahrida eski baliqchi qayiqlari endi suvdan uzoqda, qum ustida turibdi. Shamol qurigan dengiz tubidan tuz va chang olib keladi, bu esa odamlar sog‘lig‘i uchun zararli. Lekin odamlar yordam berishga harakat qilmoqda. O‘zbekistonda sobiq dengiz tubiga millionlab saksovul ekilmoqda. Bu kichik cho‘l daraxtlari qum va tuzni to‘xtatadi. Orol dengizi tarixi bizga muhim saboq beradi: suvdan ehtiyotkorlik bilan foydalanmasak, uni yo‘qotamiz.",
        },
        note: {
          en: "Find the environment words in the text: water, health, dust, sand, trees. Notice the last sentence: a first conditional!",
          ru: "Найдите в тексте слова об окружающей среде: water, health, dust, sand, trees. Обратите внимание на последнее предложение: это первое условное!",
          uz: "Matndan atrof-muhitga oid so‘zlarni toping: water, health, dust, sand, trees. Oxirgi gapga e’tibor bering: bu birinchi tur shart gap!",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "There are a lot of pollutions in our city.", right: "There is a lot of pollution in our city.",
            why: { en: "pollution is uncountable: no -s, and the verb is is.", ru: "pollution — неисчисляемое: без -s, и глагол is.", uz: "pollution — sanalmaydigan: -s siz, fe’l esa is." },
          },
          {
            wrong: "Don't throw rubbishes in the street.", right: "Don't throw rubbish in the street.",
            why: { en: "rubbish is uncountable, so it has no -s.", ru: "rubbish — неисчисляемое, поэтому без -s.", uz: "rubbish — sanalmaydigan, shuning uchun -s qo‘shilmaydi." },
          },
          {
            wrong: "We must economy energy.", right: "We must save energy.",
            why: { en: "«экономить / tejamoq энергию» = save energy. economy is a noun.", ru: "«Экономить энергию» = save energy. economy — это существительное (экономика).", uz: "«Energiyani tejamoq» = save energy. economy — bu ot (iqtisod)." },
          },
          {
            wrong: "The ecology in our city is bad.", right: "The environment in our city is polluted.",
            why: { en: "ecology is the science. For the air, water and nature around us, say the environment.", ru: "ecology — это наука. Про воздух, воду и природу вокруг нас говорят the environment.", uz: "ecology — bu fan. Atrofimizdagi havo, suv va tabiat haqida the environment deyiladi." },
          },
          {
            wrong: "I love the nature.", right: "I love nature.",
            why: { en: "nature in general has no the.", ru: "nature в общем смысле используется без the.", uz: "Umumiy ma’nodagi nature the siz ishlatiladi." },
          },
          {
            wrong: "We must protect environment.", right: "We must protect the environment.",
            why: { en: "environment (our world) always takes the.", ru: "environment (окружающая среда) всегда с the.", uz: "environment (atrof-muhit) doim the bilan keladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-env-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "recycle", m: { en: "make old things into new things", ru: "делать из старого новое", uz: "eskidan yangi narsa yasamoq" } },
            { en: "reuse", m: { en: "use something again", ru: "использовать ещё раз", uz: "yana foydalanmoq" } },
            { en: "litter", m: { en: "rubbish in the street", ru: "мусор на улице", uz: "ko‘chadagi axlat" } },
            { en: "pollution", m: { en: "dirty air, water or land", ru: "грязный воздух, вода или земля", uz: "iflos havo, suv yoki yer" } },
            { en: "protect", m: { en: "keep safe", ru: "беречь, защищать", uz: "himoya qilmoq" } },
          ],
          hint: { en: "re- means again.", ru: "re- значит «снова».", uz: "re- «yana» degani." },
          why: { en: "recycle = make into new things · reuse = use again · litter = street rubbish · pollution = dirty air/water/land · protect = keep safe.", ru: "recycle — перерабатывать · reuse — использовать повторно · litter — мусор на улице · pollution — загрязнение · protect — защищать.", uz: "recycle — qayta ishlash · reuse — qayta foydalanish · litter — ko‘chadagi axlat · pollution — ifloslanish · protect — himoya qilish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which word means rubbish that people drop in a park?",
          options: ["litter", "climate", "energy"], answer: 0,
          hint: { en: "Don't drop ___!", ru: "Don't drop ___!", uz: "Don't drop ___!" },
          why: { en: "litter = rubbish in the street or in a park.", ru: "litter — мусор на улице или в парке.", uz: "litter — ko‘cha yoki parkdagi axlat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e3", kind: "mc",
          instr: { en: "Choose the verb that goes with the noun.", ru: "Выберите глагол, который сочетается с существительным.", uz: "Ot bilan birikadigan fe’lni tanlang." },
          prompt: "Turn off the lights to ___ energy.",
          options: ["save", "make", "do"], answer: 0,
          hint: { en: "use less = ?", ru: "использовать меньше = ?", uz: "kamroq ishlatish = ?" },
          why: { en: "The word pair is save energy (also save water, save money).", ru: "Устойчивое сочетание — save energy (а также save water, save money).", uz: "Turg‘un birikma — save energy (shuningdek save water, save money)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e4", kind: "fill",
          instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
          prompt: "Don't throw your plastic bottle in the bin — ___ it!",
          answer: ["recycle", "reuse"],
          tr: { ru: "Не выбрасывай пластиковую бутылку в мусорку — сдай её на переработку / используй ещё раз!", uz: "Plastik butilkangni axlat qutisiga tashlama — uni qayta ishlashga ber / qayta foydalan!" },
          hint: { en: "re- + a verb.", ru: "re- + глагол.", uz: "re- + fe’l." },
          why: { en: "You can recycle it (make it into something new) or reuse it (use it again).", ru: "Её можно recycle (переработать) или reuse (использовать снова).", uz: "Uni recycle (qayta ishlash) yoki reuse (qayta foydalanish) mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e5", kind: "fill",
          instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
          prompt: "Plastic bags are very bad for the ___.",
          answer: ["environment"],
          tr: { ru: "Пластиковые пакеты очень вредны для окружающей среды.", uz: "Plastik paketlar atrof-muhit uchun juda zararli." },
          hint: { en: "the + the world around us.", ru: "the + окружающий нас мир.", uz: "the + atrofimizdagi dunyo." },
          why: { en: "bad for the environment — environment always with the.", ru: "bad for the environment — environment всегда с the.", uz: "bad for the environment — environment doim the bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e6", kind: "multi",
          instr: { en: "Choose all the uncountable nouns (no a/an, no -s).", ru: "Выберите все неисчисляемые существительные (без a/an и -s).", uz: "Barcha sanalmaydigan otlarni tanlang (a/an va -s siz)." },
          prompt: "Which words are uncountable?",
          options: ["pollution", "rubbish", "bottle", "air", "tree"], answer: [0, 1, 3],
          hint: { en: "Can you say “two …s”?", ru: "Можно ли сказать «two …s»?", uz: "«two …s» deyish mumkinmi?" },
          why: { en: "pollution, rubbish and air are uncountable. We can count bottles and trees: two bottles, three trees.", ru: "pollution, rubbish и air — неисчисляемые. Бутылки и деревья можно посчитать: two bottles, three trees.", uz: "pollution, rubbish va air — sanalmaydigan. Butilka va daraxtlarni sanash mumkin: two bottles, three trees." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e7", kind: "fix", instr: FIX,
          sentence: "There is a lot of pollutions in our city.", at: 5, answer: ["pollution"],
          hint: { en: "Is pollution countable?", ru: "pollution — исчисляемое?", uz: "pollution sanaladimi?" },
          why: { en: "pollution is uncountable: a lot of pollution.", ru: "pollution — неисчисляемое: a lot of pollution.", uz: "pollution — sanalmaydigan: a lot of pollution." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e8", kind: "fix", instr: FIX,
          sentence: "If we recycle more, we will have less wastes.", at: 8, answer: ["waste", "rubbish"],
          hint: { en: "Look at the last word. Countable or not?", ru: "Посмотрите на последнее слово. Исчисляемое или нет?", uz: "Oxirgi so‘zga qarang. Sanaladimi yoki yo‘qmi?" },
          why: { en: "waste is uncountable (and less goes with uncountable nouns): less waste.", ru: "waste — неисчисляемое (и less используется с неисчисляемыми): less waste.", uz: "waste — sanalmaydigan (less ham sanalmaydigan otlar bilan keladi): less waste." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e9", kind: "mc",
          instr: { en: "Read “The sea that disappeared”. Choose the correct answer.", ru: "Прочитайте текст «The sea that disappeared». Выберите правильный ответ.", uz: "«The sea that disappeared» matnini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Why did the Aral Sea get smaller?",
          options: ["People used the river water for cotton fields.", "The winters were very cold.", "Fishermen took all the water."], answer: 0,
          hint: { en: "Look at the third sentence.", ru: "Посмотрите на третье предложение.", uz: "Uchinchi gapga qarang." },
          why: { en: "People started to use a lot of the river water for cotton fields, so less water reached the sea.", ru: "Люди стали забирать много речной воды для хлопковых полей, и до моря доходило меньше воды.", uz: "Odamlar daryo suvining ko‘p qismini paxta dalalariga ishlata boshladi, dengizga kamroq suv yetib bordi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e10", kind: "mc",
          instr: { en: "Read the text again. Choose the correct answer.", ru: "Прочитайте текст ещё раз. Выберите правильный ответ.", uz: "Matnni yana o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What can you see in Muynak today?",
          options: ["Old fishing boats in the sand", "Big new ships on the sea", "A big cotton factory"], answer: 0,
          hint: { en: "Find the word Muynak.", ru: "Найдите слово Muynak.", uz: "Muynak so‘zini toping." },
          why: { en: "In Muynak, old fishing boats now stand in the sand, far from any water.", ru: "В Муйнаке старые рыбацкие лодки теперь стоят в песке, далеко от воды.", uz: "Mo‘ynoqda eski baliqchi qayiqlari endi suvdan uzoqda, qum ustida turibdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e11", kind: "mc",
          instr: { en: "Read the text again. Choose the correct answer.", ru: "Прочитайте текст ещё раз. Выберите правильный ответ.", uz: "Matnni yana o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Why are people planting saxaul trees on the old sea floor?",
          options: ["To stop the sand and salt", "To get fruit", "To build new boats"], answer: 0,
          hint: { en: "Look near the end of the text.", ru: "Посмотрите ближе к концу текста.", uz: "Matn oxiriga yaqin joyga qarang." },
          why: { en: "These small desert trees stop the sand and the salt.", ru: "Эти небольшие пустынные деревья останавливают песок и соль.", uz: "Bu kichik cho‘l daraxtlari qum va tuzni to‘xtatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e12", kind: "order", instr: ORDER,
          words: ["Our", "school", "collects", "old", "plastic", "bottles."],
          tr: { ru: "Наша школа собирает старые пластиковые бутылки.", uz: "Maktabimiz eski plastik butilkalarni yig‘adi." },
          hint: { en: "old comes before plastic.", ru: "old стоит перед plastic.", uz: "old plastic dan oldin keladi." },
          why: { en: "Subject + verb + object: Our school collects old plastic bottles. (old before the material word plastic)", ru: "Подлежащее + глагол + дополнение: Our school collects old plastic bottles. (old — перед словом-материалом plastic)", uz: "Ega + fe’l + to‘ldiruvchi: Our school collects old plastic bottles. (old material so‘zi plastic dan oldin)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e13", kind: "fill", instr: FILL_VERB,
          prompt: "If we ___ (reuse) our shopping bags, we'll use less plastic.",
          answer: ["reuse"],
          tr: { ru: "Если мы будем использовать сумки повторно, мы будем расходовать меньше пластика.", uz: "Xarid sumkalarimizdan qayta foydalansak, kamroq plastik ishlatamiz." },
          hint: { en: "First conditional: if + present simple.", ru: "Первое условное: if + Present Simple.", uz: "Birinchi tur shart gap: if + Present Simple." },
          why: { en: "If we reuse our bags, we'll use less plastic — present after if, will in the result.", ru: "If we reuse our bags, we'll use less plastic — настоящее после if, will в результате.", uz: "If we reuse our bags, we'll use less plastic — if dan keyin hozirgi zamon, natijada will." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e14", kind: "listen", instr: LISTEN,
          say: "Please turn off the tap when you brush your teeth. If you leave it on, you waste a lot of water.",
          prompt: "What is the advice?",
          options: ["Turn off the tap.", "Brush your teeth twice a day.", "Drink more water."], answer: 0,
          hint: { en: "Listen to the first sentence.", ru: "Слушайте первое предложение.", uz: "Birinchi gapga quloq soling." },
          why: { en: "Turn off the tap when you brush your teeth — then you don't waste water.", ru: "Закрывайте кран, когда чистите зубы, — тогда вы не тратите воду зря.", uz: "Tish yuvayotganda jo‘mrakni yoping — shunda suvni isrof qilmaysiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-env-e15", kind: "dict", instr: DICT,
          say: "We must protect nature.",
          answer: ["We must protect nature."],
          hint: { en: "Four words. No the before nature.", ru: "Четыре слова. Перед nature нет the.", uz: "To‘rt so‘z. nature dan oldin the yo‘q." },
          why: { en: "We must protect nature. — nature without the.", ru: "We must protect nature. — nature без the.", uz: "We must protect nature. — nature the siz." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say one more sentence about what your family does for the environment.",
          ru: "Послушайте и повторите. Затем скажите ещё одно предложение о том, что ваша семья делает для окружающей среды.",
          uz: "Tinglang va takrorlang. Keyin oilangiz atrof-muhit uchun nima qilishi haqida yana bitta gap ayting.",
        },
        lines: [
          { voice: "f", text: "Air pollution is a big problem in many cities.", tr: { ru: "Загрязнение воздуха — большая проблема во многих городах.", uz: "Havoning ifloslanishi ko‘p shaharlarda katta muammo." } },
          { voice: "m", text: "We recycle paper and plastic at our school.", tr: { ru: "В школе мы сдаём на переработку бумагу и пластик.", uz: "Maktabimizda qog‘oz va plastikni qayta ishlashga topshiramiz." } },
          { voice: "f2", text: "Turn off the lights to save energy.", tr: { ru: "Выключайте свет, чтобы экономить энергию.", uz: "Energiyani tejash uchun chiroqni o‘chiring." } },
          { voice: "m2", text: "If we don't use water carefully, we will lose it.", tr: { ru: "Если мы не будем бережно расходовать воду, мы её потеряем.", uz: "Suvdan ehtiyotkorlik bilan foydalanmasak, uni yo‘qotamiz." } },
          { voice: "f", text: "We must protect nature for our children.", tr: { ru: "Мы должны защищать природу ради наших детей.", uz: "Bolalarimiz uchun tabiatni himoya qilishimiz kerak." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write 6 sentences: What do you and your family do for the environment? What will you do in the future? Use if at least twice.",
          ru: "Напишите 6 предложений: что вы и ваша семья делаете для окружающей среды? Что вы будете делать в будущем? Используйте if хотя бы два раза.",
          uz: "6 ta gap yozing: siz va oilangiz atrof-muhit uchun nima qilasiz? Kelajakda nima qilasiz? Kamida ikki marta if ishlating.",
        },
        tips: [
          { en: "Use word pairs: save energy, reuse bags, recycle paper.", ru: "Используйте сочетания: save energy, reuse bags, recycle paper.", uz: "So‘z birikmalarini ishlating: save energy, reuse bags, recycle paper." },
          { en: "No -s on pollution, rubbish, waste, water.", ru: "Без -s у pollution, rubbish, waste, water.", uz: "pollution, rubbish, waste, water ga -s qo‘shilmaydi." },
        ],
        model: "My family tries to protect the environment. We turn off the lights when we go out, so we save energy. My mother always takes her own bag to the bazaar, and we reuse glass jars. At school we collect old paper for recycling. In the future I'll use my bike more. If everyone uses less water, we won't have problems like the Aral Sea.",
        modelTr: {
          ru: "Моя семья старается беречь окружающую среду. Мы выключаем свет, когда уходим, и так экономим энергию. Мама всегда берёт на базар свою сумку, а стеклянные банки мы используем повторно. В школе мы собираем макулатуру на переработку. В будущем я буду больше ездить на велосипеде. Если все будут расходовать меньше воды, у нас не будет таких проблем, как с Аральским морем.",
          uz: "Oilam atrof-muhitni asrashga harakat qiladi. Tashqariga chiqqanda chiroqni o‘chiramiz va shu bilan energiyani tejaymiz. Oyim bozorga doim o‘z sumkasini olib boradi, shisha bankalardan esa qayta foydalanamiz. Maktabda qayta ishlash uchun eski qog‘oz yig‘amiz. Kelajakda velosipedda ko‘proq yuraman. Agar hamma kamroq suv ishlatsa, bizda Orol dengizidagidek muammolar bo‘lmaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-env-q1", kind: "mc", instr: CHOOSE,
        prompt: "There is a lot of ___ in big cities.",
        options: ["pollution", "pollutions", "a pollution"], answer: 0,
        hint: { en: "Uncountable noun.", ru: "Неисчисляемое существительное.", uz: "Sanalmaydigan ot." },
        why: { en: "pollution is uncountable: a lot of pollution.", ru: "pollution — неисчисляемое: a lot of pollution.", uz: "pollution — sanalmaydigan: a lot of pollution." },
      },
      {
        id: "a2-env-q2", kind: "fill",
        instr: { en: "Write one word from the lesson.", ru: "Впишите одно слово из урока.", uz: "Darsdan bitta so‘z yozing." },
        prompt: "Don't drop ___ in the park! Use the bin.",
        answer: ["litter", "rubbish"],
        tr: { ru: "Не бросай мусор в парке! Используй урну.", uz: "Parkda axlat tashlama! Axlat qutisidan foydalan." },
        hint: { en: "Rubbish in the street or park.", ru: "Мусор на улице или в парке.", uz: "Ko‘cha yoki parkdagi axlat." },
        why: { en: "litter (or rubbish) = things people throw away in the street or park.", ru: "litter (или rubbish) — мусор, который бросают на улице или в парке.", uz: "litter (yoki rubbish) — ko‘cha yoki parkka tashlangan axlat." },
      },
      {
        id: "a2-env-q3", kind: "mc", instr: CHOOSE,
        prompt: "What happened to the Aral Sea?",
        options: ["It became much smaller.", "It became much bigger.", "It turned into a river."], answer: 0,
        hint: { en: "Remember the reading.", ru: "Вспомните текст.", uz: "Matnni eslang." },
        why: { en: "Today the Aral Sea is only about a tenth of its old size.", ru: "Сегодня Аральское море — лишь около десятой части прежнего размера.", uz: "Bugun Orol dengizi avvalgi hajmining atigi o‘ndan biriga teng." },
      },
      {
        id: "a2-env-q4", kind: "fix", instr: FIX,
        sentence: "If you leave the tap on, you waste a lot of waters.", at: 11, answer: ["water"],
        hint: { en: "Is water countable?", ru: "water — исчисляемое?", uz: "water sanaladimi?" },
        why: { en: "water is uncountable: a lot of water.", ru: "water — неисчисляемое: a lot of water.", uz: "water — sanalmaydigan: a lot of water." },
      },
      {
        id: "a2-env-q5", kind: "mc", instr: CHOOSE,
        prompt: "___ paper means making old paper into new paper.",
        options: ["Recycling", "Polluting", "Wasting"], answer: 0,
        hint: { en: "re- + cycle.", ru: "re- + cycle.", uz: "re- + cycle." },
        why: { en: "Recycling = making old things into new things.", ru: "Recycling — переработка: из старого делают новое.", uz: "Recycling — qayta ishlash: eskidan yangi narsa yasash." },
      },
    ],
  },
];
