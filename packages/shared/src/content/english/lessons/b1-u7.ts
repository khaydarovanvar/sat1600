/* English Academy · unit b1-u7 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-rep1", level: "b1", unit: "b1-u7", title: "Reported statements",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to pass on what someone said with reported statements: move the tense one step back, change pronouns and time and place words, and know when the tense can stay the same.",
      ru: "Вы научитесь передавать чужие слова в косвенной речи: сдвигать время на шаг назад, менять местоимения и слова времени и места, а также понимать, когда время можно не менять.",
      uz: "Siz boshqalarning gaplarini o‘zlashtirma gap orqali yetkazishni o‘rganasiz: zamonni bir qadam orqaga surish, olmoshlar hamda vaqt va joy so‘zlarini o‘zgartirish, va zamonni qachon o‘zgartirmaslik mumkinligini bilish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Direct → reported: one step back", ru: "Прямая речь → косвенная: на шаг назад", uz: "Ko‘chirma gap → o‘zlashtirma gap: bir qadam orqaga" },
        body: {
          en: "Direct speech gives the exact words: \"I'm tired,\" Madina said. Reported speech passes on the meaning: Madina said (that) she was tired. When the reporting verb is in the past (said, told), we usually move the verb in the reported part one step back into the past. This is called backshift. The word that after said / told is optional, and we don't use quotation marks.",
          ru: "Прямая речь передаёт точные слова: \"I'm tired,\" Madina said. Косвенная речь передаёт смысл: Madina said (that) she was tired. Если глагол, вводящий речь, стоит в прошедшем времени (said, told), глагол в передаваемой части обычно сдвигается на один шаг назад в прошлое. Это называется согласованием времён (backshift). Слово that после said / told можно опустить, кавычки не нужны. Обратите внимание: в русском языке время не меняется («Она сказала, что устала / что живёт в Ташкенте»), а в английском — обычно меняется.",
          uz: "Ko‘chirma gap aynan aytilgan so‘zlarni beradi: \"I'm tired,\" Madina said. O‘zlashtirma gap esa ma’noni yetkazadi: Madina said (that) she was tired. Gapni kirituvchi fe’l o‘tgan zamonda bo‘lsa (said, told), yetkazilayotgan qismdagi fe’l odatda bir qadam orqaga — o‘tmishga suriladi. Bu zamonlar moslashuvi (backshift) deyiladi. said / told dan keyingi that ni tushirib qoldirish mumkin, qo‘shtirnoq kerak emas. E’tibor bering: o‘zbek tilida zamon o‘zgarmaydi («U charchaganini aytdi»), ingliz tilida esa odatda o‘zgaradi.",
        },
        rules: [
          { en: "present simple → past simple: \"I live in Tashkent.\" → She said she lived in Tashkent.", ru: "Present Simple → Past Simple: \"I live in Tashkent.\" → She said she lived in Tashkent.", uz: "Present Simple → Past Simple: \"I live in Tashkent.\" → She said she lived in Tashkent." },
          { en: "present continuous → past continuous: \"I'm working.\" → He said he was working.", ru: "Present Continuous → Past Continuous: \"I'm working.\" → He said he was working.", uz: "Present Continuous → Past Continuous: \"I'm working.\" → He said he was working." },
          { en: "present perfect → past perfect: \"I've finished.\" → She said she had finished.", ru: "Present Perfect → Past Perfect: \"I've finished.\" → She said she had finished.", uz: "Present Perfect → Past Perfect: \"I've finished.\" → She said she had finished." },
          { en: "past simple → past perfect (or no change): \"I saw it.\" → He said he had seen it / he saw it.", ru: "Past Simple → Past Perfect (или без изменений): \"I saw it.\" → He said he had seen it / he saw it.", uz: "Past Simple → Past Perfect (yoki o‘zgarishsiz): \"I saw it.\" → He said he had seen it / he saw it." },
          { en: "will → would · can → could · am/is/are going to → was/were going to · must → had to", ru: "will → would · can → could · am/is/are going to → was/were going to · must → had to", uz: "will → would · can → could · am/is/are going to → was/were going to · must → had to" },
        ],
        pattern: "said (that) + subject + verb one step back",
      },
      {
        t: "explain",
        head: { en: "Pronouns, time and place words", ru: "Местоимения, слова времени и места", uz: "Olmoshlar, vaqt va joy so‘zlari" },
        body: {
          en: "In reported speech the speaker is a different person, so pronouns and possessives change: I → he / she, my → his / her, we → they, our → their. If you report the words on a different day or in a different place, time and place words change too.",
          ru: "В косвенной речи говорит уже другой человек, поэтому меняются местоимения и притяжательные слова: I → he / she, my → his / her, we → they, our → their. Если вы передаёте слова в другой день или в другом месте, меняются и слова времени и места.",
          uz: "O‘zlashtirma gapda gapiruvchi boshqa odam bo‘ladi, shuning uchun olmoshlar va egalik so‘zlari o‘zgaradi: I → he / she, my → his / her, we → they, our → their. Agar gapni boshqa kuni yoki boshqa joyda yetkazsangiz, vaqt va joy so‘zlari ham o‘zgaradi.",
        },
        rules: [
          { en: "today → that day · tonight → that night · now → then", ru: "today → that day · tonight → that night · now → then", uz: "today → that day · tonight → that night · now → then" },
          { en: "tomorrow → the next day / the following day", ru: "tomorrow → the next day / the following day (на следующий день)", uz: "tomorrow → the next day / the following day (ertasi kuni)" },
          { en: "yesterday → the day before / the previous day", ru: "yesterday → the day before / the previous day (накануне)", uz: "yesterday → the day before / the previous day (bir kun oldin)" },
          { en: "next week → the following week · last week → the week before · two days ago → two days before", ru: "next week → the following week · last week → the week before · two days ago → two days before", uz: "next week → the following week · last week → the week before · two days ago → two days before" },
          { en: "here → there · this → that", ru: "here → there · this → that", uz: "here → there · this → that" },
        ],
        pattern: "tomorrow → the next day · here → there · my → his/her",
      },
      {
        t: "explain",
        head: { en: "When you don't need to change the tense", ru: "Когда время можно не менять", uz: "Zamonni qachon o‘zgartirish shart emas" },
        body: {
          en: "Backshift is not always needed. If the reporting verb is in the present (says, has said), the tense doesn't change: you are passing on a message right now. If the information is still true when you report it, you can keep the present tense (backshift is also correct). Facts that are always true usually stay in the present. But if the situation is not true any more, you must move the tense back. And if you report on the same day, keep today, tonight and tomorrow.",
          ru: "Сдвиг времени нужен не всегда. Если вводящий глагол стоит в настоящем времени (says, has said), время не меняется: вы передаёте сообщение прямо сейчас. Если информация всё ещё верна в момент пересказа, можно оставить настоящее время (сдвиг тоже правильный). Факты, которые верны всегда, обычно остаются в настоящем. Но если ситуация уже изменилась, время нужно сдвинуть. А если вы пересказываете в тот же день, оставьте today, tonight и tomorrow.",
          uz: "Zamonni surish har doim ham shart emas. Agar kirituvchi fe’l hozirgi zamonda bo‘lsa (says, has said), zamon o‘zgarmaydi: siz xabarni hozir yetkazyapsiz. Agar ma’lumot yetkazilayotgan paytda ham to‘g‘ri bo‘lsa, hozirgi zamonni qoldirish mumkin (surish ham to‘g‘ri). Doim to‘g‘ri bo‘ladigan faktlar odatda hozirgi zamonda qoladi. Lekin vaziyat endi o‘zgargan bo‘lsa, zamonni orqaga surish shart. Agar o‘sha kunning o‘zida yetkazsangiz, today, tonight va tomorrow o‘zgarmaydi.",
        },
        rules: [
          { en: "Present reporting verb → no change: Aziz says he is ill today.", ru: "Вводящий глагол в настоящем → без изменений: Aziz says he is ill today.", uz: "Kirituvchi fe’l hozirgi zamonda → o‘zgarishsiz: Aziz says he is ill today." },
          { en: "Still true → both are fine: She said she lives / lived in Samarkand (she still lives there).", ru: "Всё ещё верно → возможны оба варианта: She said she lives / lived in Samarkand (она всё ещё там живёт).", uz: "Hali ham to‘g‘ri → ikkalasi ham bo‘ladi: She said she lives / lived in Samarkand (u hali ham o‘sha yerda yashaydi)." },
          { en: "Always true: Our teacher said that the Earth goes round the Sun.", ru: "Всегда верно: Our teacher said that the Earth goes round the Sun.", uz: "Doim to‘g‘ri: Our teacher said that the Earth goes round the Sun." },
          { en: "Not true any more → backshift: Last year Timur said he was single. (Now he is married.)", ru: "Уже неверно → сдвиг обязателен: Last year Timur said he was single. (Теперь он женат.)", uz: "Endi to‘g‘ri emas → surish shart: Last year Timur said he was single. (Hozir u uylangan.)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Madina said she was tired.", tr: { ru: "Мадина сказала, что устала.", uz: "Madina charchaganini aytdi." }, hl: "she was tired", note: { en: "Her words: \"I'm tired.\" am → was, I → she.", ru: "Её слова: \"I'm tired.\" am → was, I → she.", uz: "Uning so‘zlari: \"I'm tired.\" am → was, I → she." } },
          { en: "Timur said that he lived near the metro.", tr: { ru: "Тимур сказал, что живёт рядом с метро.", uz: "Temur metro yaqinida yashashini aytdi." }, hl: "he lived" },
          { en: "Olga told me she was working on a new project.", tr: { ru: "Ольга сказала мне, что работает над новым проектом.", uz: "Olga menga yangi loyiha ustida ishlayotganini aytdi." }, hl: "she was working" },
          { en: "Aziz said he had never been to London.", tr: { ru: "Азиз сказал, что никогда не был в Лондоне.", uz: "Aziz hech qachon Londonda bo‘lmaganini aytdi." }, hl: "had never been" },
          { en: "My brother said he had lost his keys.", tr: { ru: "Брат сказал, что потерял ключи.", uz: "Akam kalitlarini yo‘qotib qo‘yganini aytdi." }, hl: "had lost his keys" },
          { en: "The manager said she would send the report the next day.", tr: { ru: "Менеджер сказала, что отправит отчёт на следующий день.", uz: "Menejer hisobotni ertasi kuni yuborishini aytdi." }, hl: "would send the report the next day", note: { en: "Her words: \"I'll send the report tomorrow.\" will → would, tomorrow → the next day.", ru: "Её слова: \"I'll send the report tomorrow.\" will → would, tomorrow → the next day.", uz: "Uning so‘zlari: \"I'll send the report tomorrow.\" will → would, tomorrow → the next day." } },
          { en: "Dilnoza said she couldn't come to the party.", tr: { ru: "Дильноза сказала, что не сможет прийти на вечеринку.", uz: "Dilnoza ziyofatga kela olmasligini aytdi." }, hl: "couldn't come" },
          { en: "Tom told us he was going to move to Samarkand.", tr: { ru: "Том сказал нам, что собирается переехать в Самарканд.", uz: "Tom bizga Samarqandga ko‘chib o‘tmoqchi ekanini aytdi." }, hl: "was going to move" },
          { en: "She said she had met him two years before.", tr: { ru: "Она сказала, что познакомилась с ним двумя годами ранее.", uz: "U u bilan ikki yil oldin tanishganini aytdi." }, hl: "two years before" },
          { en: "Anna says she's at the station now.", tr: { ru: "Анна говорит, что она сейчас на вокзале.", uz: "Anna hozir vokzalda ekanini aytyapti." }, hl: "says she's", note: { en: "says is present, so there is no backshift.", ru: "says — настоящее время, поэтому сдвига нет.", uz: "says — hozirgi zamon, shuning uchun surish yo‘q." } },
          { en: "Our teacher said that the Earth goes round the Sun.", tr: { ru: "Учитель сказал, что Земля вращается вокруг Солнца.", uz: "O‘qituvchimiz Yer Quyosh atrofida aylanishini aytdi." }, hl: "goes round" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "report", ipa: "/rɪˈpɔːt/", pos: "verb", def: { en: "to tell people about something that happened or that someone said", ru: "рассказывать о том, что произошло или что кто-то сказал; сообщать", uz: "sodir bo‘lgan yoki kimdir aytgan narsa haqida xabar bermoq" }, tr: { ru: "сообщать", uz: "xabar bermoq" }, ex: "The newspaper reported that the bridge was closed.", exTr: { ru: "Газета сообщила, что мост закрыт.", uz: "Gazeta ko‘prik yopilganini xabar qildi." } },
          { w: "mention", ipa: "/ˈmen.ʃən/", pos: "verb", def: { en: "to say something quickly, without many details", ru: "сказать о чём-то коротко, без подробностей; упомянуть", uz: "biror narsani qisqa, tafsilotlarsiz aytib o‘tmoq" }, tr: { ru: "упоминать", uz: "tilga olmoq" }, ex: "Did she mention that she was leaving?", exTr: { ru: "Она не упоминала, что уезжает?", uz: "U ketayotganini aytib o‘tdimi?" } },
          { w: "explain", ipa: "/ɪkˈspleɪn/", pos: "verb", def: { en: "to make something clear or give the reason for it", ru: "делать что-то понятным или называть причину; объяснять", uz: "biror narsani tushunarli qilmoq yoki sababini aytmoq" }, tr: { ru: "объяснять", uz: "tushuntirmoq" }, ex: "He explained that the train was late.", exTr: { ru: "Он объяснил, что поезд опоздал.", uz: "U poyezd kechikkanini tushuntirdi." } },
          { w: "admit", ipa: "/ədˈmɪt/", pos: "verb", def: { en: "to agree that something (often something bad) is true", ru: "соглашаться, что что-то (часто неприятное) правда; признавать", uz: "biror narsa (ko‘pincha yomon narsa) to‘g‘ri ekanini tan olmoq" }, tr: { ru: "признавать", uz: "tan olmoq" }, ex: "Timur admitted that he had forgotten my birthday.", exTr: { ru: "Тимур признал, что забыл о моём дне рождения.", uz: "Temur tug‘ilgan kunimni unutganini tan oldi." } },
          { w: "complain", ipa: "/kəmˈpleɪn/", pos: "verb", def: { en: "to say that you are not happy with something", ru: "говорить, что вы чем-то недовольны; жаловаться", uz: "biror narsadan norozi ekaningizni aytmoq" }, tr: { ru: "жаловаться", uz: "shikoyat qilmoq" }, ex: "My neighbour complained that the music was too loud.", exTr: { ru: "Сосед пожаловался, что музыка слишком громкая.", uz: "Qo‘shnim musiqa juda baland ekanidan shikoyat qildi." } },
          { w: "promise", ipa: "/ˈprɒm.ɪs/", pos: "verb", def: { en: "to say that you will certainly do something", ru: "говорить, что обязательно что-то сделаете; обещать", uz: "biror narsani albatta qilishingizni aytmoq" }, tr: { ru: "обещать", uz: "va’da bermoq" }, ex: "She promised that she would help me.", exTr: { ru: "Она пообещала, что поможет мне.", uz: "U menga yordam berishga va’da berdi." } },
          { w: "announce", ipa: "/əˈnaʊns/", pos: "verb", def: { en: "to tell a lot of people something officially", ru: "официально сообщать что-то многим людям; объявлять", uz: "ko‘p odamlarga biror narsani rasman bildirmoq" }, tr: { ru: "объявлять", uz: "e’lon qilmoq" }, ex: "The pilot announced that we would land in ten minutes.", exTr: { ru: "Пилот объявил, что мы приземлимся через десять минут.", uz: "Uchuvchi o‘n daqiqadan keyin qo‘nishimizni e’lon qildi." } },
          { w: "reply", ipa: "/rɪˈplaɪ/", pos: "verb", def: { en: "to answer someone", ru: "давать ответ кому-то; отвечать", uz: "kimgadir javob qaytarmoq" }, tr: { ru: "отвечать", uz: "javob bermoq" }, ex: "I asked him to come, but he replied that he was busy.", exTr: { ru: "Я позвал его, но он ответил, что занят.", uz: "Uni chaqirdim, lekin u bandligini aytib javob berdi." } },
          { w: "whisper", ipa: "/ˈwɪs.pə/", pos: "verb", def: { en: "to speak very quietly", ru: "говорить очень тихо; шептать", uz: "juda past ovozda gapirmoq" }, tr: { ru: "шептать", uz: "pichirlamoq" }, ex: "She whispered that the baby was asleep.", exTr: { ru: "Она прошептала, что малыш спит.", uz: "U chaqaloq uxlayotganini pichirlab aytdi." } },
          { w: "the next day", ipa: "/ðə ˌnekst ˈdeɪ/", pos: "phrase", def: { en: "the day after the day you are talking about (tomorrow in reported speech)", ru: "день после того, о котором идёт речь (tomorrow в косвенной речи)", uz: "gap ketayotgan kundan keyingi kun (o‘zlashtirma gapda tomorrow o‘rniga)" }, tr: { ru: "на следующий день", uz: "ertasi kuni" }, ex: "He said he would phone me the next day.", exTr: { ru: "Он сказал, что позвонит мне на следующий день.", uz: "U menga ertasi kuni qo‘ng‘iroq qilishini aytdi." } },
          { w: "the day before", ipa: "/ðə ˌdeɪ bɪˈfɔː/", pos: "phrase", def: { en: "the day before the day you are talking about (yesterday in reported speech)", ru: "день перед тем, о котором идёт речь (yesterday в косвенной речи)", uz: "gap ketayotgan kundan oldingi kun (o‘zlashtirma gapda yesterday o‘rniga)" }, tr: { ru: "накануне", uz: "bir kun oldin" }, ex: "She told me she had arrived the day before.", exTr: { ru: "Она сказала мне, что приехала накануне.", uz: "U menga bir kun oldin kelganini aytdi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Hi Madina! I missed the English class this morning. Did Mr Rakhimov say anything important?", tr: { ru: "Привет, Мадина! Я пропустил урок английского сегодня утром. Господин Рахимов сказал что-нибудь важное?", uz: "Salom, Madina! Bugun ertalab ingliz tili darsini qoldirdim. Rahimov domla biror muhim narsa aytdimi?" } },
          { who: "Madina", voice: "f", text: "Yes, quite a lot! He said the exam was on Friday, not Monday.", tr: { ru: "Да, довольно много! Он сказал, что экзамен будет в пятницу, а не в понедельник.", uz: "Ha, ancha narsa! U imtihon dushanba emas, juma kuni ekanini aytdi." } },
          { who: "Timur", voice: "m", text: "Friday? Oh no. What else did he say?", tr: { ru: "В пятницу? О нет. Что ещё он сказал?", uz: "Juma kuni? Voy. Yana nima dedi?" } },
          { who: "Madina", voice: "f", text: "He told us he would put some practice tests online in the evening. So they're probably there now.", tr: { ru: "Он сказал нам, что вечером выложит в интернет тренировочные тесты. Так что они, наверное, уже там.", uz: "U kechqurun internetga mashq testlarini joylashini aytdi. Demak, ular hozir o‘sha yerda bo‘lsa kerak." } },
          { who: "Timur", voice: "m", text: "Great. Did he mention our essays?", tr: { ru: "Отлично. Он упоминал наши эссе?", uz: "Zo‘r. Insholarimiz haqida gapirdimi?" } },
          { who: "Madina", voice: "f", text: "He said he had marked most of them and that they were very good. But he admitted that he hadn't finished yours yet!", tr: { ru: "Он сказал, что проверил большинство из них и что они очень хорошие. Но признался, что твоё ещё не дочитал!", uz: "U ko‘pchiligini tekshirib bo‘lganini va ular juda yaxshi ekanini aytdi. Lekin seniki hali tugatmaganini tan oldi!" } },
          { who: "Timur", voice: "m", text: "Ha! Typical. Anything else?", tr: { ru: "Ха! Как обычно. Что-нибудь ещё?", uz: "Ha! Odatdagidek. Yana biror narsa bormi?" } },
          { who: "Madina", voice: "f", text: "Oh yes. He said he couldn't come to the English club on Thursday because he was going to a conference in Samarkand.", tr: { ru: "Ах да. Он сказал, что не сможет прийти в английский клуб в четверг, потому что едет на конференцию в Самарканд.", uz: "Ha, aytgancha. U payshanba kuni ingliz tili klubiga kela olmasligini, chunki Samarqanddagi konferensiyaga ketayotganini aytdi." } },
          { who: "Timur", voice: "m", text: "Thanks, Madina. You're a star!", tr: { ru: "Спасибо, Мадина. Ты просто звезда!", uz: "Rahmat, Madina. Sen zo‘rsan!" } },
          { who: "Madina", voice: "f", text: "No problem. And he said he hoped you were feeling better!", tr: { ru: "Не за что. И он сказал, что надеется, что тебе уже лучше!", uz: "Arzimaydi. Yana u sening ahvoling yaxshilangan bo‘lishiga umid qilishini aytdi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He said that he is tired.", right: "He said that he was tired.",
            why: { en: "After said, move the verb one step back: is → was. In Russian and Uzbek the tense stays the same, so this mistake is very common.", ru: "После said глагол сдвигается на шаг назад: is → was. В русском и узбекском время не меняется, поэтому эта ошибка очень частая.", uz: "said dan keyin fe’l bir qadam orqaga suriladi: is → was. Rus va o‘zbek tillarida zamon o‘zgarmaydi, shuning uchun bu xato juda ko‘p uchraydi." },
          },
          {
            wrong: "She said she has already eaten.", right: "She said she had already eaten.",
            why: { en: "present perfect → past perfect: has eaten → had eaten.", ru: "Present Perfect → Past Perfect: has eaten → had eaten.", uz: "Present Perfect → Past Perfect: has eaten → had eaten." },
          },
          {
            wrong: "Last week Aziz said he will come tomorrow.", right: "Last week Aziz said he would come the next day.",
            why: { en: "will → would, and tomorrow → the next day when you report on a different day.", ru: "will → would, а tomorrow → the next day, если вы пересказываете в другой день.", uz: "will → would, boshqa kuni yetkazsangiz esa tomorrow → the next day." },
          },
          {
            wrong: "Olga said me that she was busy.", right: "Olga told me that she was busy.",
            why: { en: "say doesn't take a person after it. Use tell + person, or said without a person: Olga said that she was busy.", ru: "После say не ставится человек. Используйте tell + человек или said без человека: Olga said that she was busy.", uz: "say dan keyin shaxs qo‘yilmaydi. tell + shaxs ishlating yoki said ni shaxssiz qo‘llang: Olga said that she was busy." },
          },
          {
            wrong: "Timur said that I am going to be late.", right: "Timur said that he was going to be late.",
            why: { en: "Change the pronoun: Timur's I becomes he when you report it. And am → was.", ru: "Меняйте местоимение: I Тимура становится he, когда вы пересказываете. И am → was.", uz: "Olmoshni o‘zgartiring: Temurning I so‘zi yetkazilganda he bo‘ladi. Va am → was." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e1", kind: "mc", instr: CHOOSE,
          prompt: "\"I'm hungry,\" said Aziz. → Aziz said he ___ hungry.",
          options: ["was", "is", "were", "has been"], answer: 0,
          wrong: {
            1: { en: "After said we usually move the tense back: is → was.", ru: "После said время обычно сдвигается: is → was.", uz: "said dan keyin zamon odatda suriladi: is → was." },
            2: { en: "he takes was, not were.", ru: "С he используется was, а не were.", uz: "he bilan were emas, was ishlatiladi." },
          },
          hint: { en: "am → ?", ru: "am → ?", uz: "am → ?" },
          why: { en: "present simple of be → past simple: am → was. Aziz said he was hungry.", ru: "Present Simple глагола be → Past Simple: am → was. Aziz said he was hungry.", uz: "be fe’lining Present Simple shakli → Past Simple: am → was. Aziz said he was hungry." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e2", kind: "mc", instr: CHOOSE,
          prompt: "\"We have finished the project,\" they said. → They said they ___ finished the project.",
          options: ["had", "have", "has", "were"], answer: 0,
          wrong: { 1: { en: "have finished is present perfect. Move it back to past perfect.", ru: "have finished — это Present Perfect. Сдвиньте его в Past Perfect.", uz: "have finished — Present Perfect. Uni Past Perfect ga suring." } },
          hint: { en: "present perfect → past perfect.", ru: "Present Perfect → Past Perfect.", uz: "Present Perfect → Past Perfect." },
          why: { en: "have finished → had finished: They said they had finished the project.", ru: "have finished → had finished: They said they had finished the project.", uz: "have finished → had finished: They said they had finished the project." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e3", kind: "fill",
          instr: { en: "Report the words. Write the missing verb.", ru: "Передайте слова в косвенной речи. Впишите недостающий глагол.", uz: "So‘zlarni o‘zlashtirma gapda yetkazing. Tushib qolgan fe’lni yozing." },
          prompt: "\"I can swim.\" → Madina said she ___ swim.",
          answer: ["could"],
          tr: { ru: "Мадина сказала, что умеет плавать.", uz: "Madina suza olishini aytdi." },
          hint: { en: "can → ?", ru: "can → ?", uz: "can → ?" },
          why: { en: "can moves back to could: Madina said she could swim.", ru: "can сдвигается в could: Madina said she could swim.", uz: "can orqaga surilib could bo‘ladi: Madina said she could swim." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e4", kind: "fill",
          instr: { en: "Report the words. Write the missing verb.", ru: "Передайте слова в косвенной речи. Впишите недостающий глагол.", uz: "So‘zlarni o‘zlashtirma gapda yetkazing. Tushib qolgan fe’lni yozing." },
          prompt: "\"I will help you.\" → Timur said he ___ help me.",
          answer: ["would"],
          tr: { ru: "Тимур сказал, что поможет мне.", uz: "Temur menga yordam berishini aytdi." },
          hint: { en: "will → ?", ru: "will → ?", uz: "will → ?" },
          why: { en: "will → would, and you → me (I am reporting it): Timur said he would help me.", ru: "will → would, а you → me (пересказываю я): Timur said he would help me.", uz: "will → would, you esa → me (men yetkazyapman): Timur said he would help me." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e5", kind: "fill", instr: FILL_VERB,
          prompt: "\"I'm working from home.\" → Olga said she ___ (work) from home.",
          answer: ["was working"],
          tr: { ru: "Ольга сказала, что работает из дома.", uz: "Olga uydan ishlayotganini aytdi." },
          hint: { en: "present continuous → past continuous. Two words.", ru: "Present Continuous → Past Continuous. Два слова.", uz: "Present Continuous → Past Continuous. Ikki so‘z." },
          why: { en: "am working → was working: Olga said she was working from home.", ru: "am working → was working: Olga said she was working from home.", uz: "am working → was working: Olga said she was working from home." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e6", kind: "fill", instr: FILL_VERB,
          prompt: "\"I saw that film.\" → Tom said he ___ (see) that film.",
          answer: ["had seen", "saw"],
          tr: { ru: "Том сказал, что видел этот фильм.", uz: "Tom o‘sha filmni ko‘rganini aytdi." },
          hint: { en: "past simple → past perfect (had + 3rd form).", ru: "Past Simple → Past Perfect (had + 3-я форма).", uz: "Past Simple → Past Perfect (had + 3-shakl)." },
          why: { en: "saw → had seen. In speech many people keep the past simple too (he saw), so both are accepted.", ru: "saw → had seen. В разговоре многие оставляют и Past Simple (he saw), поэтому принимаются оба варианта.", uz: "saw → had seen. So‘zlashuvda ko‘pchilik Past Simple ni ham qoldiradi (he saw), shuning uchun ikkalasi ham qabul qilinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e7", kind: "match",
          instr: { en: "Match the direct speech word with the reported speech word.", ru: "Соедините слово из прямой речи со словом из косвенной.", uz: "Ko‘chirma gapdagi so‘zni o‘zlashtirma gapdagi so‘z bilan moslang." },
          pairs: [
            { en: "tomorrow", m: { en: "the next day", ru: "the next day (на следующий день)", uz: "the next day (ertasi kuni)" } },
            { en: "yesterday", m: { en: "the day before", ru: "the day before (накануне)", uz: "the day before (bir kun oldin)" } },
            { en: "today", m: { en: "that day", ru: "that day (в тот день)", uz: "that day (o‘sha kuni)" } },
            { en: "here", m: { en: "there", ru: "there (там)", uz: "there (u yerda)" } },
            { en: "now", m: { en: "then", ru: "then (тогда)", uz: "then (o‘shanda)" } },
            { en: "next week", m: { en: "the following week", ru: "the following week (на следующей неделе)", uz: "the following week (keyingi hafta)" } },
          ],
          hint: { en: "Imagine you report the words a week later in another city.", ru: "Представьте, что пересказываете эти слова через неделю в другом городе.", uz: "Bu so‘zlarni bir haftadan keyin boshqa shaharda yetkazayotganingizni tasavvur qiling." },
          why: { en: "Time and place words move with the time of reporting: tomorrow → the next day, here → there.", ru: "Слова времени и места меняются вместе с моментом пересказа: tomorrow → the next day, here → there.", uz: "Vaqt va joy so‘zlari yetkazish vaqtiga qarab o‘zgaradi: tomorrow → the next day, here → there." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e8", kind: "match",
          instr: { en: "Match the direct speech verb with its reported form.", ru: "Соедините глагол из прямой речи с его формой в косвенной речи.", uz: "Ko‘chirma gapdagi fe’lni o‘zlashtirma gapdagi shakli bilan moslang." },
          pairs: [
            { en: "I am", m: { en: "she was", ru: "she was", uz: "she was" } },
            { en: "I will", m: { en: "she would", ru: "she would", uz: "she would" } },
            { en: "I can", m: { en: "she could", ru: "she could", uz: "she could" } },
            { en: "I have done", m: { en: "she had done", ru: "she had done", uz: "she had done" } },
            { en: "I am going to", m: { en: "she was going to", ru: "she was going to", uz: "she was going to" } },
          ],
          hint: { en: "Each verb moves one step back.", ru: "Каждый глагол сдвигается на шаг назад.", uz: "Har bir fe’l bir qadam orqaga suriladi." },
          why: { en: "am → was, will → would, can → could, have done → had done, am going to → was going to.", ru: "am → was, will → would, can → could, have done → had done, am going to → was going to.", uz: "am → was, will → would, can → could, have done → had done, am going to → was going to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e9", kind: "order", instr: ORDER,
          words: ["She", "told", "me", "that", "she", "was", "getting", "married."],
          tr: { ru: "Она сказала мне, что выходит замуж.", uz: "U menga turmushga chiqayotganini aytdi." },
          hint: { en: "told + person + that + subject + verb.", ru: "told + человек + that + подлежащее + глагол.", uz: "told + shaxs + that + ega + fe’l." },
          why: { en: "Her words: \"I'm getting married.\" → She told me that she was getting married.", ru: "Её слова: \"I'm getting married.\" → She told me that she was getting married.", uz: "Uning so‘zlari: \"I'm getting married.\" → She told me that she was getting married." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e10", kind: "order", instr: ORDER,
          words: ["He", "said", "he", "couldn't", "find", "his", "keys."],
          tr: { ru: "Он сказал, что не может найти ключи.", uz: "U kalitlarini topa olmayotganini aytdi." },
          hint: { en: "said + subject + couldn't + verb.", ru: "said + подлежащее + couldn't + глагол.", uz: "said + ega + couldn't + fe’l." },
          why: { en: "His words: \"I can't find my keys.\" can't → couldn't, my → his.", ru: "Его слова: \"I can't find my keys.\" can't → couldn't, my → his.", uz: "Uning so‘zlari: \"I can't find my keys.\" can't → couldn't, my → his." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e11", kind: "fix", instr: FIX,
          sentence: "Last week Madina said she is too busy to meet.", at: 5, answer: ["was"],
          hint: { en: "Was it true only last week?", ru: "Это было верно только на прошлой неделе?", uz: "Bu faqat o‘tgan hafta to‘g‘ri edimi?" },
          why: { en: "She was busy last week, not now, so move the tense back: she was too busy.", ru: "Она была занята на прошлой неделе, а не сейчас, поэтому время сдвигается: she was too busy.", uz: "U o‘tgan hafta band edi, hozir emas, shuning uchun zamon suriladi: she was too busy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e12", kind: "fix", instr: FIX,
          sentence: "Tom said me that he had a new job.", at: 1, answer: ["told"],
          hint: { en: "Which verb can have me after it?", ru: "После какого глагола может стоять me?", uz: "Qaysi fe’ldan keyin me kelishi mumkin?" },
          why: { en: "tell + person: Tom told me that he had a new job. (Or: Tom said that he had a new job.)", ru: "tell + человек: Tom told me that he had a new job. (Или: Tom said that he had a new job.)", uz: "tell + shaxs: Tom told me that he had a new job. (Yoki: Tom said that he had a new job.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e13", kind: "fix", instr: FIX,
          sentence: "A month ago she said she will phone me the next day.", at: 6, answer: ["would"],
          hint: { en: "the next day shows we are reporting later.", ru: "the next day показывает, что мы пересказываем позже.", uz: "the next day keyinroq yetkazayotganimizni ko‘rsatadi." },
          why: { en: "will → would: she said she would phone me the next day.", ru: "will → would: she said she would phone me the next day.", uz: "will → would: she said she would phone me the next day." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Kamola: \"I live in Samarkand.\" (She still lives there.) Which reports are correct?",
          options: ["Kamola said she lived in Samarkand.", "Kamola said she lives in Samarkand.", "Kamola said me she lived in Samarkand.", "Kamola said I lived in Samarkand."], answer: [0, 1],
          hint: { en: "If it is still true, backshift is optional.", ru: "Если это всё ещё правда, сдвиг необязателен.", uz: "Agar bu hali ham to‘g‘ri bo‘lsa, surish ixtiyoriy." },
          why: { en: "1 and 2 are both correct because she still lives there. 3 has said me (use told me). 4 keeps I instead of she.", ru: "1 и 2 верны, потому что она всё ещё там живёт. В 3 said me (нужно told me). В 4 осталось I вместо she.", uz: "1 va 2 to‘g‘ri, chunki u hali ham o‘sha yerda yashaydi. 3 da said me (told me kerak). 4 da she o‘rniga I qolgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e15", kind: "mc", instr: CHOOSE,
          prompt: "On Monday Anna said, \"I'll see you tomorrow.\" On Friday you report it: Anna said she would see me ___.",
          options: ["the next day", "tomorrow", "yesterday", "that night"], answer: 0,
          wrong: { 1: { en: "On Friday, \"tomorrow\" means Saturday — that's not what Anna meant.", ru: "В пятницу «tomorrow» значит «суббота» — Анна имела в виду не это.", uz: "Juma kuni «tomorrow» shanbani anglatadi — Anna buni nazarda tutmagan." } },
          hint: { en: "You report it on a different day.", ru: "Вы пересказываете в другой день.", uz: "Siz boshqa kuni yetkazyapsiz." },
          why: { en: "Anna meant Tuesday. From Friday, that is the next day (after Monday): she said she would see me the next day.", ru: "Анна имела в виду вторник. С точки зрения пятницы это the next day (после понедельника).", uz: "Anna seshanbani nazarda tutgan. Juma kunidan qaraganda bu the next day (dushanbadan keyingi kun)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e16", kind: "listen", instr: LISTEN,
          say: "Kamola said she had already booked the tickets, so we didn't need to worry.",
          prompt: "What did Kamola say?",
          options: ["She had booked the tickets.", "She was going to book the tickets.", "We had to book the tickets."], answer: 0,
          wrong: { 1: { en: "had already booked = it was done before she spoke.", ru: "had already booked — это уже было сделано к моменту её слов.", uz: "had already booked — u gapirganida bu allaqachon qilingan edi." } },
          hint: { en: "Listen for had already…", ru: "Слушайте had already…", uz: "had already… ga quloq soling." },
          why: { en: "Her words were \"I've already booked the tickets.\" → she had already booked them.", ru: "Её слова: \"I've already booked the tickets.\" → she had already booked them.", uz: "Uning so‘zlari: \"I've already booked the tickets.\" → she had already booked them." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e17", kind: "listen", instr: LISTEN,
          say: "My dad told me he was going to sell the car next month and buy a bicycle.",
          prompt: "What is the dad's plan?",
          options: ["To sell the car", "To buy a new car", "To repair the bicycle"], answer: 0,
          hint: { en: "was going to + verb = his plan.", ru: "was going to + глагол = его план.", uz: "was going to + fe’l = uning rejasi." },
          why: { en: "His words: \"I'm going to sell the car.\" → he was going to sell the car.", ru: "Его слова: \"I'm going to sell the car.\" → he was going to sell the car.", uz: "Uning so‘zlari: \"I'm going to sell the car.\" → he was going to sell the car." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e18", kind: "dict", instr: DICT,
          say: "He said he would be late.",
          answer: ["He said he would be late.", "He said he'd be late.", "He said that he would be late."],
          hint: { en: "Six words. will → would.", ru: "Шесть слов. will → would.", uz: "Olti so‘z. will → would." },
          why: { en: "His words: \"I'll be late.\" → He said he would be late.", ru: "Его слова: \"I'll be late.\" → He said he would be late.", uz: "Uning so‘zlari: \"I'll be late.\" → He said he would be late." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep1-e19", kind: "dict", instr: DICT,
          say: "She told me she had never been to Moscow.",
          answer: ["She told me she had never been to Moscow.", "She told me she'd never been to Moscow.", "She told me that she had never been to Moscow."],
          hint: { en: "told me + had never been.", ru: "told me + had never been.", uz: "told me + had never been." },
          why: { en: "Her words: \"I've never been to Moscow.\" → she had never been to Moscow.", ru: "Её слова: \"I've never been to Moscow.\" → she had never been to Moscow.", uz: "Uning so‘zlari: \"I've never been to Moscow.\" → she had never been to Moscow." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice the weak forms: said (that) /ðət/, was /wəz/, had /əd/.",
          ru: "Послушайте и повторите. Обратите внимание на слабые формы: said (that) /ðət/, was /wəz/, had /əd/.",
          uz: "Tinglang va takrorlang. Kuchsiz shakllarga e’tibor bering: said (that) /ðət/, was /wəz/, had /əd/.",
        },
        lines: [
          { voice: "f", text: "Madina said that she was tired.", tr: { ru: "Мадина сказала, что устала.", uz: "Madina charchaganini aytdi." } },
          { voice: "m", text: "He told me he had lost his keys.", tr: { ru: "Он сказал мне, что потерял ключи.", uz: "U menga kalitlarini yo‘qotganini aytdi." } },
          { voice: "f2", text: "She said she would call me the next day.", tr: { ru: "Она сказала, что позвонит мне на следующий день.", uz: "U menga ertasi kuni qo‘ng‘iroq qilishini aytdi." } },
          { voice: "m2", text: "They said they couldn't come to the party.", tr: { ru: "Они сказали, что не смогут прийти на вечеринку.", uz: "Ular ziyofatga kela olmasliklarini aytishdi." } },
          { voice: "f", text: "Tom told us he was going to move to Samarkand.", tr: { ru: "Том сказал нам, что собирается переехать в Самарканд.", uz: "Tom bizga Samarqandga ko‘chib o‘tmoqchi ekanini aytdi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Think of three people who told you something this week or last week (a friend, a family member, a teacher or a colleague). Write a paragraph (at least 100 words) and report what each of them said. Use said and told, and change tenses, pronouns and time words.",
          ru: "Вспомните трёх людей, которые что-то сказали вам на этой или прошлой неделе (друг, родственник, учитель или коллега). Напишите абзац (не меньше 100 слов) и передайте, что сказал каждый из них. Используйте said и told, меняйте времена, местоимения и слова времени.",
          uz: "Shu hafta yoki o‘tgan hafta sizga biror narsa aytgan uch kishini eslang (do‘st, oila a’zosi, o‘qituvchi yoki hamkasb). Kamida 100 so‘zli xatboshi yozing va har biri nima deganini yetkazing. said va told ishlating, zamonlar, olmoshlar va vaqt so‘zlarini o‘zgartiring.",
        },
        tips: [
          { en: "Move the tense back: is → was, will → would, have done → had done.", ru: "Сдвигайте время: is → was, will → would, have done → had done.", uz: "Zamonni orqaga suring: is → was, will → would, have done → had done." },
          { en: "told + person (told me), said without a person (said that…).", ru: "told + человек (told me), said без человека (said that…).", uz: "told + shaxs (told me), said shaxssiz (said that…)." },
          { en: "Change time words: tomorrow → the next day, yesterday → the day before.", ru: "Меняйте слова времени: tomorrow → the next day, yesterday → the day before.", uz: "Vaqt so‘zlarini o‘zgartiring: tomorrow → the next day, yesterday → the day before." },
        ],
        model: "Last week three people told me interesting news. On Monday my friend Aziz called me. He said he had found a new job in a bank and that he was going to start the following week. He told me he was quite nervous because he had never worked in an office before. On Wednesday my grandmother said she wanted to visit us in Tashkent. She said she would come by train because she didn't like flying. On Friday my English teacher told us that the exam was going to be easier than last year. She said that she had already written the questions, and she promised that she would give us a practice test the next day. I was very happy to hear that!",
        modelTr: {
          ru: "На прошлой неделе три человека рассказали мне интересные новости. В понедельник мне позвонил друг Азиз. Он сказал, что нашёл новую работу в банке и собирается начать на следующей неделе. Он сказал, что довольно сильно волнуется, потому что никогда раньше не работал в офисе. В среду бабушка сказала, что хочет приехать к нам в Ташкент. Она сказала, что приедет на поезде, потому что не любит летать. В пятницу учительница английского сказала нам, что экзамен будет легче, чем в прошлом году. Она сказала, что уже составила вопросы, и пообещала дать нам пробный тест на следующий день. Я был очень рад это услышать!",
          uz: "O‘tgan hafta uch kishi menga qiziq yangiliklarni aytdi. Dushanba kuni do‘stim Aziz qo‘ng‘iroq qildi. U bankda yangi ish topganini va keyingi haftadan boshlamoqchi ekanini aytdi. U ancha hayajonlanayotganini aytdi, chunki ilgari hech qachon ofisda ishlamagan. Chorshanba kuni buvim Toshkentga, bizning oldimizga kelmoqchi ekanini aytdi. U poyezdda kelishini aytdi, chunki samolyotda uchishni yoqtirmaydi. Juma kuni ingliz tili o‘qituvchimiz bizga imtihon o‘tgan yilgidan osonroq bo‘lishini aytdi. U savollarni allaqachon yozib qo‘yganini aytdi va ertasi kuni bizga sinov testi berishga va’da qildi. Buni eshitib juda xursand bo‘ldim!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-rep1-q1", kind: "mc", instr: CHOOSE,
        prompt: "\"I've lost my phone.\" → She said she ___ her phone.",
        options: ["had lost", "has lost", "lost my", "have lost"], answer: 0,
        hint: { en: "present perfect → ?", ru: "Present Perfect → ?", uz: "Present Perfect → ?" },
        why: { en: "have lost → had lost: She said she had lost her phone.", ru: "have lost → had lost: She said she had lost her phone.", uz: "have lost → had lost: She said she had lost her phone." },
      },
      {
        id: "b1-rep1-q2", kind: "fill", instr: FILL_VERB,
        prompt: "\"We are going to visit Bukhara.\" → They said they ___ (be) going to visit Bukhara.",
        answer: ["were"],
        tr: { ru: "Они сказали, что собираются поехать в Бухару.", uz: "Ular Buxoroga bormoqchi ekanliklarini aytishdi." },
        hint: { en: "are → ?", ru: "are → ?", uz: "are → ?" },
        why: { en: "are going to → were going to.", ru: "are going to → were going to.", uz: "are going to → were going to." },
      },
      {
        id: "b1-rep1-q3", kind: "fix", instr: FIX,
        sentence: "Aziz said he will call me the next day.", at: 3, answer: ["would"],
        hint: { en: "will → ?", ru: "will → ?", uz: "will → ?" },
        why: { en: "After said, will becomes would: Aziz said he would call me the next day.", ru: "После said will превращается в would: Aziz said he would call me the next day.", uz: "said dan keyin will → would bo‘ladi: Aziz said he would call me the next day." },
      },
      {
        id: "b1-rep1-q4", kind: "order", instr: ORDER,
        words: ["She", "told", "me", "she", "was", "learning", "Spanish."],
        tr: { ru: "Она сказала мне, что учит испанский.", uz: "U menga ispan tilini o‘rganayotganini aytdi." },
        hint: { en: "told + person + subject + verb.", ru: "told + человек + подлежащее + глагол.", uz: "told + shaxs + ega + fe’l." },
        why: { en: "\"I'm learning Spanish.\" → She told me she was learning Spanish.", ru: "\"I'm learning Spanish.\" → She told me she was learning Spanish.", uz: "\"I'm learning Spanish.\" → She told me she was learning Spanish." },
      },
      {
        id: "b1-rep1-q5", kind: "mc", instr: CHOOSE,
        prompt: "In which sentence is NO backshift needed?",
        options: ["Anna says she is at home.", "Last year Timur said he is single.", "Yesterday Aziz said he can't come."], answer: 0,
        hint: { en: "Look at the reporting verb.", ru: "Посмотрите на вводящий глагол.", uz: "Kirituvchi fe’lga qarang." },
        why: { en: "says is present, so the tense stays the same. In the other two, said + a finished situation needs was / couldn't.", ru: "says — настоящее время, поэтому время не меняется. В двух других said + прошедшая ситуация требуют was / couldn't.", uz: "says — hozirgi zamon, shuning uchun zamon o‘zgarmaydi. Qolgan ikkitasida said + o‘tgan vaziyat was / couldn't ni talab qiladi." },
      },
    ],
  },
  {
    id: "b1-rep2", level: "b1", unit: "b1-u7", title: "Reported questions and commands",
    mins: 20, skills: ["grammar", "speaking", "listening"],
    goal: {
      en: "You will be able to report questions with asked if / whether and asked where, what, why… using normal word order, and report orders and requests with told / asked someone (not) to do something.",
      ru: "Вы научитесь передавать вопросы с помощью asked if / whether и asked where, what, why… с прямым порядком слов, а также приказы и просьбы с помощью told / asked someone (not) to do something.",
      uz: "Siz savollarni asked if / whether va asked where, what, why… yordamida oddiy so‘z tartibi bilan, buyruq va iltimoslarni esa told / asked someone (not) to do something yordamida yetkazishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Reported questions: no question order, no do/did", ru: "Косвенные вопросы: без вопросительного порядка слов и без do/did", uz: "O‘zlashtirilgan savollar: so‘roq tartibisiz va do/did siz" },
        body: {
          en: "A reported question is not a real question any more, so it has statement word order: subject + verb. We don't use do / does / did, and there is no question mark. Backshift, pronoun and time changes work in the same way as in reported statements. Common reporting verbs: ask, want to know, wonder. For yes/no questions, use if or whether; for wh-questions, keep the question word.",
          ru: "Косвенный вопрос — это уже не настоящий вопрос, поэтому в нём прямой порядок слов, как в утверждении: подлежащее + глагол. Do / does / did не используются, вопросительного знака нет. Сдвиг времён, замена местоимений и слов времени работают так же, как в косвенных утверждениях. Частые вводящие глаголы: ask, want to know, wonder. Для общих вопросов (да/нет) используйте if или whether («ли»); в специальных вопросах вопросительное слово сохраняется.",
          uz: "O‘zlashtirilgan savol endi haqiqiy savol emas, shuning uchun unda darak gapdagi kabi so‘z tartibi bo‘ladi: ega + fe’l. do / does / did ishlatilmaydi, so‘roq belgisi qo‘yilmaydi. Zamonlarni surish, olmosh va vaqt so‘zlarini o‘zgartirish o‘zlashtirma darak gaplardagi kabi bo‘ladi. Ko‘p ishlatiladigan kirituvchi fe’llar: ask, want to know, wonder. Ha/yo‘q savollari uchun if yoki whether («-mi») ishlating; so‘roq so‘zli savollarda so‘roq so‘zi saqlanadi.",
        },
        rules: [
          { en: "Yes/no → asked (me) if / whether + subject + verb: \"Are you tired?\" → She asked me if I was tired.", ru: "Общий вопрос → asked (me) if / whether + подлежащее + глагол: \"Are you tired?\" → She asked me if I was tired.", uz: "Ha/yo‘q savoli → asked (me) if / whether + ega + fe’l: \"Are you tired?\" → She asked me if I was tired." },
          { en: "Wh- → asked (me) + question word + subject + verb: \"Where do you live?\" → He asked me where I lived.", ru: "Специальный вопрос → asked (me) + вопросительное слово + подлежащее + глагол: \"Where do you live?\" → He asked me where I lived.", uz: "So‘roq so‘zli savol → asked (me) + so‘roq so‘zi + ega + fe’l: \"Where do you live?\" → He asked me where I lived." },
          { en: "No do / does / did: \"What did you buy?\" → She asked what I had bought (NOT what did I buy).", ru: "Без do / does / did: \"What did you buy?\" → She asked what I had bought (НЕ what did I buy).", uz: "do / does / did siz: \"What did you buy?\" → She asked what I had bought (what did I buy — XATO)." },
          { en: "Question word = subject → same order: \"Who broke the window?\" → He asked who had broken the window.", ru: "Вопросительное слово = подлежащее → порядок тот же: \"Who broke the window?\" → He asked who had broken the window.", uz: "So‘roq so‘zi = ega → tartib o‘zgarmaydi: \"Who broke the window?\" → He asked who had broken the window." },
          { en: "No that after ask, and no question mark at the end.", ru: "После ask не ставится that, а в конце нет вопросительного знака.", uz: "ask dan keyin that qo‘yilmaydi, oxirida so‘roq belgisi bo‘lmaydi." },
        ],
        pattern: "asked (me) if / whether + subject + verb · asked (me) where / why / what + subject + verb",
      },
      {
        t: "explain",
        head: { en: "Reported commands and requests: (not) to + verb", ru: "Косвенные приказы и просьбы: (not) to + глагол", uz: "O‘zlashtirilgan buyruq va iltimoslar: (not) to + fe’l" },
        body: {
          en: "To report orders, instructions and requests, use a verb + person + to-infinitive. For a negative, put not before to. Use tell for orders and instructions, ask for polite requests. Other verbs with the same pattern: remind, warn, advise, invite, order, beg. Don't use say in this pattern, and don't report commands with that + imperative.",
          ru: "Чтобы передать приказ, инструкцию или просьбу, используйте глагол + человек + инфинитив с to. В отрицании not ставится перед to. Tell — для приказов и указаний, ask — для вежливых просьб. По той же схеме работают remind, warn, advise, invite, order, beg. Не используйте say в этой конструкции и не передавайте приказы через that + повелительное наклонение.",
          uz: "Buyruq, ko‘rsatma va iltimoslarni yetkazish uchun fe’l + shaxs + to li infinitiv ishlating. Inkorda not to dan oldin qo‘yiladi. tell — buyruq va ko‘rsatmalar uchun, ask — xushmuomala iltimoslar uchun. Shu qolipda remind, warn, advise, invite, order, beg fe’llari ham ishlaydi. Bu qolipda say ishlatmang va buyruqni that + buyruq mayli orqali yetkazmang.",
        },
        rules: [
          { en: "\"Sit down.\" → The teacher told us to sit down.", ru: "\"Sit down.\" → The teacher told us to sit down.", uz: "\"Sit down.\" → The teacher told us to sit down." },
          { en: "\"Don't be late.\" → She told me not to be late (NOT told me don't be late).", ru: "\"Don't be late.\" → She told me not to be late (НЕ told me don't be late).", uz: "\"Don't be late.\" → She told me not to be late (told me don't be late — XATO)." },
          { en: "\"Could you help me, please?\" → He asked me to help him.", ru: "\"Could you help me, please?\" → He asked me to help him.", uz: "\"Could you help me, please?\" → He asked me to help him." },
          { en: "\"Remember to call Grandma.\" → Mum reminded me to call Grandma.", ru: "\"Remember to call Grandma.\" → Mum reminded me to call Grandma.", uz: "\"Remember to call Grandma.\" → Mum reminded me to call Grandma." },
          { en: "\"Don't touch it — it's hot!\" → She warned me not to touch it.", ru: "\"Don't touch it — it's hot!\" → She warned me not to touch it.", uz: "\"Don't touch it — it's hot!\" → She warned me not to touch it." },
        ],
        pattern: "told / asked / reminded / warned + person + (not) to + verb",
      },
      {
        t: "examples",
        items: [
          { en: "She asked me if I was hungry.", tr: { ru: "Она спросила меня, голоден ли я.", uz: "U mendan qornim ochmi-yo‘qmi, deb so‘radi." }, hl: "if I was hungry" },
          { en: "The receptionist asked whether we had a reservation.", tr: { ru: "Администратор спросил, есть ли у нас бронь.", uz: "Ma’mur bizda bron bor-yo‘qligini so‘radi." }, hl: "whether we had" },
          { en: "He asked me where I lived.", tr: { ru: "Он спросил меня, где я живу.", uz: "U mendan qayerda yashashimni so‘radi." }, hl: "where I lived", note: { en: "Statement order: where I lived, NOT where did I live.", ru: "Прямой порядок: where I lived, а НЕ where did I live.", uz: "Darak gap tartibi: where I lived, where did I live — XATO." } },
          { en: "My mum wanted to know what time I would be home.", tr: { ru: "Мама хотела знать, во сколько я буду дома.", uz: "Oyim soat nechada uyda bo‘lishimni bilmoqchi edi." }, hl: "what time I would be home" },
          { en: "The tourist asked how she could get to Registan Square.", tr: { ru: "Туристка спросила, как ей добраться до площади Регистан.", uz: "Sayyoh ayol Registon maydoniga qanday borishni so‘radi." }, hl: "how she could get" },
          { en: "Olga asked me why I hadn't called her.", tr: { ru: "Ольга спросила меня, почему я ей не позвонил.", uz: "Olga mendan nega unga qo‘ng‘iroq qilmaganimni so‘radi." }, hl: "why I hadn't called" },
          { en: "She asked who had taken her umbrella.", tr: { ru: "Она спросила, кто взял её зонт.", uz: "U soyabonini kim olganini so‘radi." }, hl: "who had taken", note: { en: "who is the subject, so the order doesn't change.", ru: "who — подлежащее, поэтому порядок не меняется.", uz: "who — ega, shuning uchun tartib o‘zgarmaydi." } },
          { en: "The doctor told me to stay in bed for two days.", tr: { ru: "Врач сказал мне два дня лежать в постели.", uz: "Shifokor menga ikki kun yotib dam olishimni aytdi." }, hl: "told me to stay" },
          { en: "Our teacher told us not to use our phones in class.", tr: { ru: "Учитель сказал нам не пользоваться телефонами на уроке.", uz: "O‘qituvchimiz darsda telefonlardan foydalanmasligimizni aytdi." }, hl: "not to use", note: { en: "Negative: not + to + verb.", ru: "Отрицание: not + to + глагол.", uz: "Inkor: not + to + fe’l." } },
          { en: "Aziz asked me to lend him some money.", tr: { ru: "Азиз попросил меня одолжить ему немного денег.", uz: "Aziz mendan unga biroz qarz pul berib turishimni so‘radi." }, hl: "asked me to lend" },
          { en: "My grandfather reminded me to lock the door.", tr: { ru: "Дедушка напомнил мне запереть дверь.", uz: "Bobom menga eshikni qulflashni eslatdi." }, hl: "reminded me to lock" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "wonder", ipa: "/ˈwʌn.də/", pos: "verb", def: { en: "to ask yourself something; to want to know", ru: "задавать себе вопрос; хотеть знать", uz: "o‘zingizga savol bermoq; bilishni istamoq" }, tr: { ru: "интересоваться, задаваться вопросом", uz: "qiziqmoq, o‘ylanib qolmoq" }, ex: "I wondered why she was so quiet.", exTr: { ru: "Мне было интересно, почему она такая тихая.", uz: "Nega u bunchalik jim ekan, deb o‘ylanib qoldim." } },
          { w: "want to know", ipa: "/ˌwɒnt tə ˈnəʊ/", pos: "phrase", def: { en: "to want some information; often used to report a question", ru: "хотеть получить информацию; часто используется для передачи вопроса", uz: "ma’lumot olishni istamoq; ko‘pincha savolni yetkazishda ishlatiladi" }, tr: { ru: "хотеть знать", uz: "bilmoqchi bo‘lmoq" }, ex: "My boss wanted to know when I could start.", exTr: { ru: "Начальник хотел знать, когда я смогу начать.", uz: "Rahbarim qachon ish boshlay olishimni bilmoqchi edi." } },
          { w: "whether", ipa: "/ˈweð.ə/", pos: "conjunction", def: { en: "if; used to report yes/no questions and choices", ru: "«ли»; используется в косвенных общих вопросах и при выборе", uz: "«-mi»; ha/yo‘q savollari va tanlovni yetkazishda ishlatiladi" }, tr: { ru: "ли", uz: "-mi, yo‘qmi" }, ex: "She asked whether I liked jazz.", exTr: { ru: "Она спросила, нравится ли мне джаз.", uz: "U menga jaz yoqadimi, deb so‘radi." } },
          { w: "order", ipa: "/ˈɔː.də/", pos: "verb", def: { en: "to tell someone to do something, using your authority", ru: "велеть кому-то что-то сделать, пользуясь своей властью; приказывать", uz: "hokimiyatingizdan foydalanib, kimgadir biror narsa qilishni aytmoq" }, tr: { ru: "приказывать", uz: "buyurmoq" }, ex: "The police officer ordered the driver to stop.", exTr: { ru: "Полицейский приказал водителю остановиться.", uz: "Politsiyachi haydovchiga to‘xtashni buyurdi." } },
          { w: "warn", ipa: "/wɔːn/", pos: "verb", def: { en: "to tell someone about a possible danger or problem", ru: "сообщать кому-то о возможной опасности или проблеме; предупреждать", uz: "kimgadir ehtimoliy xavf yoki muammo haqida aytmoq" }, tr: { ru: "предупреждать", uz: "ogohlantirmoq" }, ex: "She warned me not to swim there.", exTr: { ru: "Она предупредила меня не плавать там.", uz: "U meni u yerda suzmaslikka ogohlantirdi." } },
          { w: "remind", ipa: "/rɪˈmaɪnd/", pos: "verb", def: { en: "to help someone remember something", ru: "помогать кому-то что-то вспомнить; напоминать", uz: "kimgadir biror narsani eslashga yordam bermoq" }, tr: { ru: "напоминать", uz: "eslatmoq" }, ex: "Please remind me to buy some bread.", exTr: { ru: "Пожалуйста, напомни мне купить хлеба.", uz: "Iltimos, menga non olishni eslatib qo‘y." } },
          { w: "advise", ipa: "/ədˈvaɪz/", pos: "verb", def: { en: "to tell someone what you think they should do", ru: "говорить кому-то, что, по-вашему, ему стоит сделать; советовать", uz: "kimgadir nima qilishi kerakligi haqida fikringizni aytmoq" }, tr: { ru: "советовать", uz: "maslahat bermoq" }, ex: "The doctor advised me to drink more water.", exTr: { ru: "Врач посоветовал мне пить больше воды.", uz: "Shifokor menga ko‘proq suv ichishni maslahat berdi." } },
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "to ask someone to come to an event or to your home", ru: "звать кого-то на мероприятие или к себе домой; приглашать", uz: "kimnidir tadbirga yoki uyingizga chaqirmoq" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "Dilnoza invited us to come to her wedding.", exTr: { ru: "Дильноза пригласила нас на свою свадьбу.", uz: "Dilnoza bizni to‘yiga taklif qildi." } },
          { w: "beg", ipa: "/beɡ/", pos: "verb", def: { en: "to ask for something very strongly, because you want it a lot", ru: "очень настойчиво просить, потому что очень хочется; умолять", uz: "juda xohlaganingiz uchun qattiq iltimos qilmoq" }, tr: { ru: "умолять", uz: "yolvormoq" }, ex: "My little brother begged me to play with him.", exTr: { ru: "Младший брат умолял меня поиграть с ним.", uz: "Ukam men bilan o‘ynashimni yolvorib so‘radi." } },
          { w: "interviewer", ipa: "/ˈɪn.tə.vjuː.ə/", pos: "noun", def: { en: "the person who asks the questions in an interview", ru: "человек, который задаёт вопросы на собеседовании или в интервью", uz: "suhbat yoki intervyuda savol beradigan odam" }, tr: { ru: "интервьюер", uz: "suhbat o‘tkazuvchi" }, ex: "The interviewer asked me why I wanted the job.", exTr: { ru: "Интервьюер спросил, почему я хочу эту работу.", uz: "Suhbat o‘tkazuvchi nega bu ishni xohlashimni so‘radi." } },
          { w: "certificate", ipa: "/səˈtɪf.ɪ.kət/", pos: "noun", def: { en: "an official paper that shows you have passed an exam or finished a course", ru: "официальный документ о том, что вы сдали экзамен или окончили курс; сертификат", uz: "imtihon topshirganingiz yoki kursni tugatganingizni ko‘rsatuvchi rasmiy hujjat" }, tr: { ru: "сертификат, свидетельство", uz: "sertifikat, guvohnoma" }, ex: "She asked me to bring my language certificate.", exTr: { ru: "Она попросила меня принести языковой сертификат.", uz: "U mendan til sertifikatimni olib kelishimni so‘radi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "So, how was the interview? What did they ask you?", tr: { ru: "Ну, как прошло собеседование? О чём тебя спрашивали?", uz: "Xo‘sh, suhbat qanday o‘tdi? Sendan nimalar so‘rashdi?" } },
          { who: "Aziz", voice: "m", text: "Lots of things! First, the manager asked me why I wanted to work in a hotel.", tr: { ru: "Много чего! Сначала менеджер спросила, почему я хочу работать в отеле.", uz: "Ko‘p narsa! Avval menejer nega mehmonxonada ishlamoqchi ekanimni so‘radi." } },
          { who: "Mum", voice: "f", text: "And what did you say?", tr: { ru: "И что ты ответил?", uz: "Sen nima deding?" } },
          { who: "Aziz", voice: "m", text: "I said I loved meeting people from other countries. Then she asked if I could speak any other languages.", tr: { ru: "Я сказал, что люблю знакомиться с людьми из других стран. Потом она спросила, говорю ли я на других языках.", uz: "Boshqa mamlakatlardan kelgan odamlar bilan tanishishni yaxshi ko‘rishimni aytdim. Keyin u boshqa tillarda gapira olamanmi, deb so‘radi." } },
          { who: "Mum", voice: "f", text: "Good — you speak Russian and English!", tr: { ru: "Отлично — ты же говоришь по-русски и по-английски!", uz: "Yaxshi — sen axir ruscha va inglizcha gapirasan!" } },
          { who: "Aziz", voice: "m", text: "Exactly. She also wanted to know whether I had ever worked at night.", tr: { ru: "Вот именно. Ещё она хотела знать, работал ли я когда-нибудь по ночам.", uz: "Xuddi shunday. U yana kechasi ishlaganmanmi-yo‘qmi, shuni bilmoqchi bo‘ldi." } },
          { who: "Mum", voice: "f", text: "Hmm. And what did she tell you at the end?", tr: { ru: "Хм. А что она сказала тебе в конце?", uz: "Hmm. Oxirida senga nima dedi?" } },
          { who: "Aziz", voice: "m", text: "She told me to wait for a phone call next week. And she asked me to send her copies of my certificates.", tr: { ru: "Она сказала мне ждать звонка на следующей неделе. И попросила прислать ей копии моих сертификатов.", uz: "U menga keyingi hafta qo‘ng‘iroqni kutishimni aytdi. Va sertifikatlarimning nusxalarini yuborishimni so‘radi." } },
          { who: "Mum", voice: "f", text: "Then send them tonight. Don't forget!", tr: { ru: "Тогда отправь их сегодня вечером. Не забудь!", uz: "Unda ularni bugun kechqurun yubor. Unutma!" } },
          { who: "Aziz", voice: "m", text: "Mum, the manager already reminded me not to forget. Twice!", tr: { ru: "Мама, менеджер уже напомнила мне не забыть. Дважды!", uz: "Oyi, menejer menga unutmasligimni allaqachon eslatdi. Ikki marta!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She asked me where did I live.", right: "She asked me where I lived.",
            why: { en: "A reported question has statement order and no did: where I lived.", ru: "В косвенном вопросе прямой порядок слов и нет did: where I lived.", uz: "O‘zlashtirilgan savolda darak gap tartibi bo‘ladi va did bo‘lmaydi: where I lived." },
          },
          {
            wrong: "He asked me do I like football.", right: "He asked me if I liked football.",
            why: { en: "Yes/no questions need if or whether, then subject + verb in the past.", ru: "Общий вопрос передаётся через if или whether, затем подлежащее + глагол в прошедшем.", uz: "Ha/yo‘q savoli if yoki whether bilan, keyin ega + o‘tgan zamondagi fe’l bilan yetkaziladi." },
          },
          {
            wrong: "The teacher said us to open our books.", right: "The teacher told us to open our books.",
            why: { en: "For instructions use tell + person + to. say can't take a person directly.", ru: "Для указаний используйте tell + человек + to. После say человек напрямую не ставится.", uz: "Ko‘rsatmalar uchun tell + shaxs + to ishlating. say dan keyin shaxs to‘g‘ridan-to‘g‘ri qo‘yilmaydi." },
          },
          {
            wrong: "She told me don't be late.", right: "She told me not to be late.",
            why: { en: "Negative commands: not to + verb, not don't.", ru: "Отрицательный приказ: not to + глагол, а не don't.", uz: "Inkor buyruq: don't emas, not to + fe’l." },
          },
          {
            wrong: "He asked me that I was free on Saturday.", right: "He asked me if I was free on Saturday.",
            why: { en: "After ask, use if / whether or a question word, never that.", ru: "После ask используйте if / whether или вопросительное слово, но никогда that.", uz: "ask dan keyin if / whether yoki so‘roq so‘zi ishlatiladi, hech qachon that emas." },
          },
          {
            wrong: "She asked if I was ready?", right: "She asked if I was ready.",
            why: { en: "A reported question is a statement, so it ends with a full stop.", ru: "Косвенный вопрос — это утверждение, поэтому в конце ставится точка.", uz: "O‘zlashtirilgan savol darak gap hisoblanadi, shuning uchun oxirida nuqta qo‘yiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e1", kind: "mc", instr: CHOOSE,
          prompt: "\"Are you tired?\" → She asked me ___ tired.",
          options: ["if I was", "was I", "if was I", "that I was"], answer: 0,
          wrong: {
            1: { en: "That is question order. Reported questions use statement order.", ru: "Это вопросительный порядок. В косвенном вопросе прямой порядок слов.", uz: "Bu so‘roq tartibi. O‘zlashtirilgan savolda darak gap tartibi bo‘ladi." },
            3: { en: "Not that after ask. Use if or whether.", ru: "После ask не ставится that. Нужно if или whether.", uz: "ask dan keyin that emas, if yoki whether kerak." },
          },
          hint: { en: "if + subject + verb.", ru: "if + подлежащее + глагол.", uz: "if + ega + fe’l." },
          why: { en: "Yes/no question → if + subject + verb: She asked me if I was tired.", ru: "Общий вопрос → if + подлежащее + глагол: She asked me if I was tired.", uz: "Ha/yo‘q savoli → if + ega + fe’l: She asked me if I was tired." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e2", kind: "mc", instr: CHOOSE,
          prompt: "\"Where do you work?\" → He asked me where ___.",
          options: ["I worked", "did I work", "do I work", "I did work"], answer: 0,
          wrong: { 1: { en: "No did and no question order in reported questions.", ru: "В косвенных вопросах нет did и вопросительного порядка.", uz: "O‘zlashtirilgan savollarda did va so‘roq tartibi bo‘lmaydi." } },
          hint: { en: "Subject + past verb.", ru: "Подлежащее + глагол в прошедшем.", uz: "Ega + o‘tgan zamondagi fe’l." },
          why: { en: "do you work → I worked: He asked me where I worked.", ru: "do you work → I worked: He asked me where I worked.", uz: "do you work → I worked: He asked me where I worked." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e3", kind: "fill",
          instr: { en: "Write one word to complete the reported question.", ru: "Впишите одно слово, чтобы закончить косвенный вопрос.", uz: "O‘zlashtirilgan savolni tugatish uchun bitta so‘z yozing." },
          prompt: "\"Do you like green tea?\" → She asked me ___ I liked green tea.",
          answer: ["if", "whether"],
          tr: { ru: "Она спросила меня, нравится ли мне зелёный чай.", uz: "U mendan ko‘k choy yoqadimi, deb so‘radi." },
          hint: { en: "A yes/no question.", ru: "Общий вопрос (да/нет).", uz: "Ha/yo‘q savoli." },
          why: { en: "Yes/no questions are reported with if or whether.", ru: "Общие вопросы передаются через if или whether.", uz: "Ha/yo‘q savollari if yoki whether bilan yetkaziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e4", kind: "fill", instr: FILL_VERB,
          prompt: "\"What time is it?\" → The old man asked me what time it ___ (be).",
          answer: ["was"],
          tr: { ru: "Пожилой мужчина спросил меня, который час.", uz: "Keksa kishi mendan soat necha bo‘lganini so‘radi." },
          hint: { en: "Statement order: it + verb. Move is back.", ru: "Прямой порядок: it + глагол. Сдвиньте is.", uz: "Darak tartibi: it + fe’l. is ni orqaga suring." },
          why: { en: "what time is it → what time it was.", ru: "what time is it → what time it was.", uz: "what time is it → what time it was." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e5", kind: "fill",
          instr: { en: "Report the command. Write two words.", ru: "Передайте приказ. Впишите два слова.", uz: "Buyruqni yetkazing. Ikki so‘z yozing." },
          prompt: "\"Don't open the window.\" → She told me ___ open the window.",
          answer: ["not to"],
          tr: { ru: "Она сказала мне не открывать окно.", uz: "U menga derazani ochmasligimni aytdi." },
          hint: { en: "Negative command.", ru: "Отрицательный приказ.", uz: "Inkor buyruq." },
          why: { en: "Don't + verb → not to + verb: She told me not to open the window.", ru: "Don't + глагол → not to + глагол: She told me not to open the window.", uz: "Don't + fe’l → not to + fe’l: She told me not to open the window." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e6", kind: "fill",
          instr: { en: "Report the request. Write two words.", ru: "Передайте просьбу. Впишите два слова.", uz: "Iltimosni yetkazing. Ikki so‘z yozing." },
          prompt: "\"Could you help me with my bags, please?\" → The old woman asked me ___ her with her bags.",
          answer: ["to help"],
          tr: { ru: "Пожилая женщина попросила меня помочь ей с сумками.", uz: "Keksa ayol mendan sumkalarini ko‘tarishga yordam berishimni so‘radi." },
          hint: { en: "asked + person + to + verb.", ru: "asked + человек + to + глагол.", uz: "asked + shaxs + to + fe’l." },
          why: { en: "A polite request → asked me to help her.", ru: "Вежливая просьба → asked me to help her.", uz: "Xushmuomala iltimos → asked me to help her." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e7", kind: "match",
          instr: { en: "Match the direct speech with the report.", ru: "Соедините прямую речь с косвенной.", uz: "Ko‘chirma gapni o‘zlashtirma gap bilan moslang." },
          pairs: [
            { en: "\"Can you call me later?\"", m: { en: "He asked me to call him later.", ru: "Он попросил меня позвонить ему позже.", uz: "U mendan keyinroq qo‘ng‘iroq qilishimni so‘radi." } },
            { en: "\"Is it raining?\"", m: { en: "He asked if it was raining.", ru: "Он спросил, идёт ли дождь.", uz: "U yomg‘ir yog‘yaptimi, deb so‘radi." } },
            { en: "\"Why are you late?\"", m: { en: "He asked why I was late.", ru: "Он спросил, почему я опоздал.", uz: "U nega kechikkanimni so‘radi." } },
            { en: "\"Don't touch the cake!\"", m: { en: "He told me not to touch the cake.", ru: "Он сказал мне не трогать торт.", uz: "U menga tortga tegmasligimni aytdi." } },
            { en: "\"What did you buy?\"", m: { en: "He asked what I had bought.", ru: "Он спросил, что я купил.", uz: "U nima sotib olganimni so‘radi." } },
          ],
          hint: { en: "Requests and commands → to; questions → if or a question word.", ru: "Просьбы и приказы → to; вопросы → if или вопросительное слово.", uz: "Iltimos va buyruqlar → to; savollar → if yoki so‘roq so‘zi." },
          why: { en: "Can you…? is a request (asked me to), Don't… is a command (told me not to), the others are questions.", ru: "Can you…? — просьба (asked me to), Don't… — приказ (told me not to), остальное — вопросы.", uz: "Can you…? — iltimos (asked me to), Don't… — buyruq (told me not to), qolganlari — savollar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e8", kind: "order", instr: ORDER,
          words: ["She", "asked", "me", "where", "I", "lived."],
          tr: { ru: "Она спросила меня, где я живу.", uz: "U mendan qayerda yashashimni so‘radi." },
          hint: { en: "asked + person + where + subject + verb.", ru: "asked + человек + where + подлежащее + глагол.", uz: "asked + shaxs + where + ega + fe’l." },
          why: { en: "\"Where do you live?\" → She asked me where I lived. Statement order, no do.", ru: "\"Where do you live?\" → She asked me where I lived. Прямой порядок, без do.", uz: "\"Where do you live?\" → She asked me where I lived. Darak tartibi, do siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e9", kind: "order", instr: ORDER,
          words: ["He", "wanted", "to", "know", "what", "I", "had", "done."],
          extra: ["did"],
          tr: { ru: "Он хотел знать, что я сделал.", uz: "U nima qilganimni bilmoqchi edi." },
          hint: { en: "One word is extra. what + subject + had + 3rd form.", ru: "Одно слово лишнее. what + подлежащее + had + 3-я форма.", uz: "Bitta so‘z ortiqcha. what + ega + had + 3-shakl." },
          why: { en: "\"What did you do?\" → He wanted to know what I had done. No did.", ru: "\"What did you do?\" → He wanted to know what I had done. Без did.", uz: "\"What did you do?\" → He wanted to know what I had done. did siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e10", kind: "order", instr: ORDER,
          words: ["My", "mum", "asked", "me", "to", "buy", "some", "bread."],
          tr: { ru: "Мама попросила меня купить хлеба.", uz: "Oyim mendan non olib kelishimni so‘radi." },
          hint: { en: "asked + person + to + verb.", ru: "asked + человек + to + глагол.", uz: "asked + shaxs + to + fe’l." },
          why: { en: "\"Can you buy some bread?\" → My mum asked me to buy some bread.", ru: "\"Can you buy some bread?\" → My mum asked me to buy some bread.", uz: "\"Can you buy some bread?\" → My mum asked me to buy some bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e11", kind: "fix", instr: FIX,
          sentence: "He asked me that I was free on Saturday.", at: 3, answer: ["if", "whether"],
          hint: { en: "What comes after ask in a yes/no question?", ru: "Что ставится после ask в общем вопросе?", uz: "Ha/yo‘q savolida ask dan keyin nima keladi?" },
          why: { en: "He asked me if (whether) I was free on Saturday. Never that after ask.", ru: "He asked me if (whether) I was free on Saturday. После ask никогда не ставится that.", uz: "He asked me if (whether) I was free on Saturday. ask dan keyin hech qachon that qo‘yilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e12", kind: "fix", instr: FIX,
          sentence: "The teacher said us to close our books.", at: 2, answer: ["told"],
          hint: { en: "Which verb takes a person + to?", ru: "Какой глагол сочетается с человек + to?", uz: "Qaysi fe’l shaxs + to bilan ishlatiladi?" },
          why: { en: "tell + person + to: The teacher told us to close our books.", ru: "tell + человек + to: The teacher told us to close our books.", uz: "tell + shaxs + to: The teacher told us to close our books." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e13", kind: "fix", instr: FIX,
          sentence: "She told me no to worry about the exam.", at: 3, answer: ["not"],
          hint: { en: "Negative command: ___ to + verb.", ru: "Отрицательный приказ: ___ to + глагол.", uz: "Inkor buyruq: ___ to + fe’l." },
          why: { en: "The negative is not to: She told me not to worry about the exam.", ru: "Отрицание — not to: She told me not to worry about the exam.", uz: "Inkor — not to: She told me not to worry about the exam." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "A tourist: \"Where is the station?\" Which reports are correct?",
          options: ["She asked where the station was.", "She asked where was the station.", "She wanted to know where the station was.", "She asked me that where the station was."], answer: [0, 2],
          hint: { en: "Subject before verb: the station was.", ru: "Подлежащее перед глаголом: the station was.", uz: "Ega fe’ldan oldin: the station was." },
          why: { en: "1 and 3 use statement order. 2 keeps question order. 4 has that after ask.", ru: "В 1 и 3 прямой порядок слов. Во 2 вопросительный порядок. В 4 that после ask.", uz: "1 va 3 da darak tartibi. 2 da so‘roq tartibi qolgan. 4 da ask dan keyin that bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e15", kind: "mc", instr: CHOOSE,
          prompt: "\"Could you open the window, please?\" Which report is correct?",
          options: ["She asked me to open the window.", "She asked me open the window.", "She asked me if I open the window.", "She said me to open the window."], answer: 0,
          wrong: { 3: { en: "say can't take me. Use asked me to or told me to.", ru: "После say не ставится me. Нужно asked me to или told me to.", uz: "say dan keyin me qo‘yilmaydi. asked me to yoki told me to kerak." } },
          hint: { en: "A polite request → asked + person + to.", ru: "Вежливая просьба → asked + человек + to.", uz: "Xushmuomala iltimos → asked + shaxs + to." },
          why: { en: "Could you…? is a request, not a real question: She asked me to open the window.", ru: "Could you…? — это просьба, а не настоящий вопрос: She asked me to open the window.", uz: "Could you…? — bu haqiqiy savol emas, iltimos: She asked me to open the window." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e16", kind: "listen", instr: LISTEN,
          say: "The receptionist asked us whether we wanted a room with a view of the mountains.",
          prompt: "What did the receptionist want to know?",
          options: ["If they wanted a room with a mountain view", "Where the mountains were", "How long they were staying"], answer: 0,
          hint: { en: "Listen after whether.", ru: "Слушайте, что идёт после whether.", uz: "whether dan keyingi qismga quloq soling." },
          why: { en: "Her question was \"Do you want a room with a view of the mountains?\"", ru: "Её вопрос был: \"Do you want a room with a view of the mountains?\"", uz: "Uning savoli: \"Do you want a room with a view of the mountains?\"" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e17", kind: "listen", instr: LISTEN,
          say: "Before the exam, my teacher told me not to panic and to read every question twice.",
          prompt: "What did the teacher tell the student?",
          options: ["To stay calm and read carefully", "To finish the exam quickly", "To ask another student for help"], answer: 0,
          hint: { en: "not to panic = stay calm.", ru: "not to panic = сохранять спокойствие.", uz: "not to panic = xotirjam bo‘lish." },
          why: { en: "Her words: \"Don't panic, and read every question twice.\"", ru: "Её слова: \"Don't panic, and read every question twice.\"", uz: "Uning so‘zlari: \"Don't panic, and read every question twice.\"" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e18", kind: "dict", instr: DICT,
          say: "She asked me if I had seen her keys.",
          answer: ["She asked me if I had seen her keys.", "She asked me if I'd seen her keys."],
          hint: { en: "if + I + had + 3rd form.", ru: "if + I + had + 3-я форма.", uz: "if + I + had + 3-shakl." },
          why: { en: "\"Have you seen my keys?\" → She asked me if I had seen her keys.", ru: "\"Have you seen my keys?\" → She asked me if I had seen her keys.", uz: "\"Have you seen my keys?\" → She asked me if I had seen her keys." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rep2-e19", kind: "dict", instr: DICT,
          say: "He told us not to be late.",
          answer: ["He told us not to be late."],
          hint: { en: "told us + not to.", ru: "told us + not to.", uz: "told us + not to." },
          why: { en: "\"Don't be late.\" → He told us not to be late.", ru: "\"Don't be late.\" → He told us not to be late.", uz: "\"Don't be late.\" → He told us not to be late." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Aziz. Your friend wants to know about your hotel interview. Read Aziz's lines aloud and report the manager's questions and instructions.",
          ru: "Ролевая игра: вы — Азиз. Друг хочет знать, как прошло ваше собеседование в отеле. Прочитайте вслух реплики Азиза и передайте вопросы и указания менеджера.",
          uz: "Rolli o‘yin: siz Azizsiz. Do‘stingiz mehmonxonadagi suhbatingiz haqida bilmoqchi. Azizning gaplarini ovoz chiqarib o‘qing va menejerning savollari hamda ko‘rsatmalarini yetkazing.",
        },
        lines: [
          { who: "Sara", voice: "f2", text: "How was the interview? What did the manager ask you?", tr: { ru: "Как прошло собеседование? Что тебя спросила менеджер?", uz: "Suhbat qanday o‘tdi? Menejer sendan nima so‘radi?" } },
          { who: "Aziz", voice: "m", text: "She asked me why I wanted to work in a hotel.", tr: { ru: "Она спросила меня, почему я хочу работать в отеле.", uz: "U nega mehmonxonada ishlamoqchi ekanimni so‘radi." } },
          { who: "Sara", voice: "f2", text: "Did she ask about languages?", tr: { ru: "Она спрашивала про языки?", uz: "Tillar haqida so‘radimi?" } },
          { who: "Aziz", voice: "m", text: "Yes, she asked if I could speak Russian and English.", tr: { ru: "Да, она спросила, говорю ли я по-русски и по-английски.", uz: "Ha, ruscha va inglizcha gapira olamanmi, deb so‘radi." } },
          { who: "Sara", voice: "f2", text: "And what did she tell you to do?", tr: { ru: "А что она сказала тебе сделать?", uz: "Senga nima qilishni aytdi?" } },
          { who: "Aziz", voice: "m", text: "She told me to wait for a call and asked me not to forget my certificates.", tr: { ru: "Она сказала мне ждать звонка и попросила не забыть сертификаты.", uz: "U qo‘ng‘iroqni kutishimni aytdi va sertifikatlarimni unutmasligimni so‘radi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Think of a time when someone asked you a lot of questions (a job interview, a doctor, a new neighbour, a passport officer). Write at least 100 words: report what they asked you and what they told or asked you to do.",
          ru: "Вспомните случай, когда вам задавали много вопросов (собеседование, врач, новый сосед, пограничник). Напишите не меньше 100 слов: передайте, что у вас спрашивали и что вам сказали или попросили сделать.",
          uz: "Sizga ko‘p savol berilgan vaziyatni eslang (ish suhbati, shifokor, yangi qo‘shni, chegarachi). Kamida 100 so‘z yozing: sizdan nima so‘rashganini va sizga nima qilishni aytishgan yoki so‘rashganini yetkazing.",
        },
        tips: [
          { en: "Questions: asked (me) if / where / why + subject + verb. No did, no question mark.", ru: "Вопросы: asked (me) if / where / why + подлежащее + глагол. Без did и без вопросительного знака.", uz: "Savollar: asked (me) if / where / why + ega + fe’l. did siz va so‘roq belgisisiz." },
          { en: "Commands and requests: told / asked / advised me (not) to + verb.", ru: "Приказы и просьбы: told / asked / advised me (not) to + глагол.", uz: "Buyruq va iltimoslar: told / asked / advised me (not) to + fe’l." },
          { en: "Vary the verbs: wanted to know, reminded, warned, advised.", ru: "Используйте разные глаголы: wanted to know, reminded, warned, advised.", uz: "Turli fe’llardan foydalaning: wanted to know, reminded, warned, advised." },
        ],
        model: "Last winter I went to the doctor because I had a bad cough. First, the nurse asked me what my name was and how old I was. Then she wanted to know whether I had any allergies. After that the doctor came in. She asked me how long I had had the cough and if I smoked. I told her that I didn't smoke and that I had been ill for two weeks. She listened to my chest and told me not to worry. She advised me to drink a lot of warm tea with honey and told me to stay at home for three days. Finally, she reminded me to come back if I didn't feel better.",
        modelTr: {
          ru: "Прошлой зимой я пошёл к врачу, потому что у меня был сильный кашель. Сначала медсестра спросила, как меня зовут и сколько мне лет. Потом она хотела знать, есть ли у меня аллергия. После этого вошла врач. Она спросила, как долго у меня кашель и курю ли я. Я сказал ей, что не курю и что болею уже две недели. Она послушала мои лёгкие и сказала мне не волноваться. Она посоветовала пить много тёплого чая с мёдом и сказала три дня оставаться дома. Наконец, она напомнила мне прийти снова, если мне не станет лучше.",
          uz: "O‘tgan qishda qattiq yo‘talganim uchun shifokorga bordim. Avval hamshira ismim nima va necha yoshdaligimni so‘radi. Keyin u menda allergiya bor-yo‘qligini bilmoqchi bo‘ldi. Shundan keyin shifokor kirdi. U qancha vaqtdan beri yo‘talayotganimni va chekamanmi, deb so‘radi. Men chekmasligimni va ikki haftadan beri kasal ekanimni aytdim. U ko‘kragimni eshitib ko‘rdi va menga xavotir olmasligimni aytdi. U ko‘p asal qo‘shilgan iliq choy ichishni maslahat berdi va uch kun uyda qolishimni aytdi. Nihoyat, ahvolim yaxshilanmasa, yana kelishimni eslatdi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-rep2-q1", kind: "mc", instr: CHOOSE,
        prompt: "\"Why are you crying?\" → She asked me ___.",
        options: ["why I was crying", "why was I crying", "why I am crying?", "that why I was crying"], answer: 0,
        hint: { en: "Statement order + backshift.", ru: "Прямой порядок + сдвиг времени.", uz: "Darak tartibi + zamonni surish." },
        why: { en: "why + subject + verb in the past: She asked me why I was crying.", ru: "why + подлежащее + глагол в прошедшем: She asked me why I was crying.", uz: "why + ega + o‘tgan zamondagi fe’l: She asked me why I was crying." },
      },
      {
        id: "b1-rep2-q2", kind: "fill",
        instr: { en: "Write one word to complete the reported question.", ru: "Впишите одно слово, чтобы закончить косвенный вопрос.", uz: "O‘zlashtirilgan savolni tugatish uchun bitta so‘z yozing." },
        prompt: "\"Have you got a pen?\" → He asked me ___ I had a pen.",
        answer: ["if", "whether"],
        tr: { ru: "Он спросил меня, есть ли у меня ручка.", uz: "U mendan ruchkang bormi, deb so‘radi." },
        hint: { en: "Yes/no question.", ru: "Общий вопрос.", uz: "Ha/yo‘q savoli." },
        why: { en: "Yes/no questions → if / whether.", ru: "Общие вопросы → if / whether.", uz: "Ha/yo‘q savollari → if / whether." },
      },
      {
        id: "b1-rep2-q3", kind: "fix", instr: FIX,
        sentence: "Mum told me to doing my homework before dinner.", at: 4, answer: ["do"],
        hint: { en: "told + person + to + which form of the verb?", ru: "told + человек + to + какая форма глагола?", uz: "told + shaxs + to + fe’lning qaysi shakli?" },
        why: { en: "After to we use the base verb: Mum told me to do my homework before dinner.", ru: "После to используется начальная форма глагола: Mum told me to do my homework before dinner.", uz: "to dan keyin fe’lning asosiy shakli ishlatiladi: Mum told me to do my homework before dinner." },
      },
      {
        id: "b1-rep2-q4", kind: "order", instr: ORDER,
        words: ["She", "asked", "me", "what", "I", "was", "doing."],
        tr: { ru: "Она спросила меня, что я делаю.", uz: "U mendan nima qilayotganimni so‘radi." },
        hint: { en: "what + subject + verb.", ru: "what + подлежащее + глагол.", uz: "what + ega + fe’l." },
        why: { en: "\"What are you doing?\" → She asked me what I was doing.", ru: "\"What are you doing?\" → She asked me what I was doing.", uz: "\"What are you doing?\" → She asked me what I was doing." },
      },
      {
        id: "b1-rep2-q5", kind: "mc", instr: CHOOSE,
        prompt: "\"Please don't tell anyone.\" → She asked me ___ anyone.",
        options: ["not to tell", "don't tell", "to not telling", "not tell"], answer: 0,
        hint: { en: "asked + person + not to + verb.", ru: "asked + человек + not to + глагол.", uz: "asked + shaxs + not to + fe’l." },
        why: { en: "A negative request → asked me not to tell anyone.", ru: "Отрицательная просьба → asked me not to tell anyone.", uz: "Inkor iltimos → asked me not to tell anyone." },
      },
    ],
  },
  {
    id: "b1-say-tell", level: "b1", unit: "b1-u7", title: "say, tell and ask",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to choose between say, tell and ask, use their patterns correctly (say to someone, tell someone, ask someone for / to / about), and use fixed phrases like tell the truth and say sorry.",
      ru: "Вы научитесь выбирать между say, tell и ask, правильно использовать их конструкции (say to someone, tell someone, ask someone for / to / about) и устойчивые выражения вроде tell the truth и say sorry.",
      uz: "Siz say, tell va ask orasidan to‘g‘risini tanlashni, ularning qoliplarini to‘g‘ri ishlatishni (say to someone, tell someone, ask someone for / to / about) hamda tell the truth va say sorry kabi turg‘un iboralarni qo‘llashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "say or tell? Look at the person", ru: "say или tell? Смотрите на человека", uz: "say yoki tell? Shaxsga qarang" },
        body: {
          en: "Both say and tell are used to report words, but their grammar is different. tell almost always needs a person after it: tell me, tell Aziz, tell them. say does not take a person directly; if you want to mention the person, use say something to someone. In Russian сказать and in Uzbek aytmoq cover both verbs, so learners often write \"said me\" — this is the most common mistake with these verbs.",
          ru: "И say, и tell используются для передачи слов, но грамматика у них разная. После tell почти всегда нужен человек: tell me, tell Aziz, tell them. После say человек напрямую не ставится; если хотите его назвать, используйте say something to someone. Русское «сказать» покрывает оба глагола, поэтому учащиеся часто пишут \"said me\" — это самая частая ошибка с этими глаголами.",
          uz: "say ham, tell ham gapni yetkazish uchun ishlatiladi, lekin ularning grammatikasi har xil. tell dan keyin deyarli har doim shaxs kerak: tell me, tell Aziz, tell them. say dan keyin esa shaxs to‘g‘ridan-to‘g‘ri qo‘yilmaydi; shaxsni aytmoqchi bo‘lsangiz, say something to someone ishlating. O‘zbek tilidagi «aytmoq» ikkala fe’lni ham qamrab oladi, shuning uchun o‘quvchilar ko‘pincha \"said me\" deb yozadi — bu fe’llar bilan eng ko‘p uchraydigan xato.",
        },
        rules: [
          { en: "say (that) + clause: She said (that) she was tired.", ru: "say (that) + придаточное: She said (that) she was tired.", uz: "say (that) + ergash gap: She said (that) she was tired." },
          { en: "say something to someone: He said goodbye to everyone.", ru: "say something to someone: He said goodbye to everyone.", uz: "say something to someone: He said goodbye to everyone." },
          { en: "tell + person + (that) + clause: She told me (that) she was tired.", ru: "tell + человек + (that) + придаточное: She told me (that) she was tired.", uz: "tell + shaxs + (that) + ergash gap: She told me (that) she was tired." },
          { en: "tell + person + about / something: Tell me about your trip. Tell me your name.", ru: "tell + человек + about / что-то: Tell me about your trip. Tell me your name.", uz: "tell + shaxs + about / biror narsa: Tell me about your trip. Tell me your name." },
          { en: "tell + person + to + verb (instructions): My boss told me to finish the report.", ru: "tell + человек + to + глагол (указания): My boss told me to finish the report.", uz: "tell + shaxs + to + fe’l (ko‘rsatmalar): My boss told me to finish the report." },
          { en: "NOT said me, NOT told that (tell needs a person).", ru: "НЕ said me, НЕ told that (после tell нужен человек).", uz: "said me — XATO, told that — XATO (tell dan keyin shaxs kerak)." },
        ],
        pattern: "say (something) (to someone) · tell someone (something)",
      },
      {
        t: "explain",
        head: { en: "Fixed phrases with tell and say, and the patterns of ask", ru: "Устойчивые выражения с tell и say и конструкции с ask", uz: "tell va say bilan turg‘un iboralar hamda ask qoliplari" },
        body: {
          en: "Some phrases always use tell, even without a person: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference, tell a secret. Other phrases always use say: say hello, say goodbye, say sorry, say thank you, say yes / no, say something / nothing, say a few words. ask has several patterns: ask a question, ask someone something, ask for something (to request it), ask someone to do something, ask about something.",
          ru: "Некоторые выражения всегда употребляются с tell, даже без человека: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference, tell a secret. Другие — всегда с say: say hello, say goodbye, say sorry, say thank you, say yes / no, say something / nothing, say a few words. У ask несколько конструкций: ask a question, ask someone something, ask for something (попросить что-то), ask someone to do something (попросить сделать), ask about something (спросить о чём-то).",
          uz: "Ba’zi iboralar shaxssiz bo‘lsa ham doim tell bilan ishlatiladi: tell the truth, tell a lie, tell a story, tell a joke, tell the time, tell the difference, tell a secret. Boshqalari doim say bilan: say hello, say goodbye, say sorry, say thank you, say yes / no, say something / nothing, say a few words. ask ning bir nechta qolipi bor: ask a question, ask someone something, ask for something (biror narsani so‘ramoq), ask someone to do something (biror ishni qilishni so‘ramoq), ask about something (biror narsa haqida so‘ramoq).",
        },
        rules: [
          { en: "tell: the truth · a lie · a story · a joke · the time · the difference · a secret", ru: "tell: the truth · a lie · a story · a joke · the time · the difference · a secret", uz: "tell: the truth · a lie · a story · a joke · the time · the difference · a secret" },
          { en: "say: hello · goodbye · sorry · thank you · yes / no · something · a few words", ru: "say: hello · goodbye · sorry · thank you · yes / no · something · a few words", uz: "say: hello · goodbye · sorry · thank you · yes / no · something · a few words" },
          { en: "ask (someone) for + thing: I asked the waiter for the bill. (NOT asked the bill)", ru: "ask (someone) for + вещь: I asked the waiter for the bill. (НЕ asked the bill)", uz: "ask (someone) for + narsa: I asked the waiter for the bill. (asked the bill — XATO)" },
          { en: "ask + person + to + verb: I asked my dad to drive me to school.", ru: "ask + человек + to + глагол: I asked my dad to drive me to school.", uz: "ask + shaxs + to + fe’l: I asked my dad to drive me to school." },
          { en: "ask (someone) about + topic: They asked me about my new job.", ru: "ask (someone) about + тема: They asked me about my new job.", uz: "ask (someone) about + mavzu: They asked me about my new job." },
        ],
        pattern: "ask for something · ask someone to do something · ask about something",
      },
      {
        t: "explain",
        head: { en: "With quotes, and when NOT to use say or tell", ru: "С цитатами и когда say и tell НЕ используются", uz: "Iqtibos bilan va say, tell qachon ishlatilMAYDI" },
        body: {
          en: "With the exact words in quotation marks, say is the normal verb: \"I'm cold,\" she said. tell is possible only with a person: \"I'm cold,\" she told me. Don't use say or tell for the activity of talking: use speak or talk (She speaks three languages; We talked for an hour). And explain works like say, not like tell: explain something to someone, NOT explain me.",
          ru: "С точными словами в кавычках обычно используется say: \"I'm cold,\" she said. tell возможен только с человеком: \"I'm cold,\" she told me. Для самого процесса разговора не используйте say или tell — нужны speak или talk (She speaks three languages; We talked for an hour). А explain работает как say, а не как tell: explain something to someone, НЕ explain me.",
          uz: "Qo‘shtirnoq ichidagi aniq so‘zlar bilan odatda say ishlatiladi: \"I'm cold,\" she said. tell faqat shaxs bilan bo‘ladi: \"I'm cold,\" she told me. Gaplashish jarayonining o‘zi uchun say yoki tell emas, speak yoki talk ishlatiladi (She speaks three languages; We talked for an hour). explain esa tell kabi emas, say kabi ishlaydi: explain something to someone, explain me — XATO.",
        },
        rules: [
          { en: "\"Thank you,\" he said. / \"Thank you,\" he told her.", ru: "\"Thank you,\" he said. / \"Thank you,\" he told her.", uz: "\"Thank you,\" he said. / \"Thank you,\" he told her." },
          { en: "speak a language, talk to / with someone — not say or tell.", ru: "speak (язык), talk to / with someone — а не say или tell.", uz: "speak (til), talk to / with someone — say yoki tell emas." },
          { en: "Explain the rule to me. (NOT Explain me the rule.)", ru: "Explain the rule to me. (НЕ Explain me the rule.)", uz: "Explain the rule to me. (Explain me the rule — XATO.)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Madina said she was going to be late.", tr: { ru: "Мадина сказала, что опоздает.", uz: "Madina kechikishini aytdi." }, hl: "said she" },
          { en: "Madina told me she was going to be late.", tr: { ru: "Мадина сказала мне, что опоздает.", uz: "Madina menga kechikishini aytdi." }, hl: "told me", note: { en: "Same meaning: said + no person, told + person.", ru: "То же значение: said без человека, told + человек.", uz: "Ma’nosi bir xil: said — shaxssiz, told — shaxs bilan." } },
          { en: "He said goodbye to everyone and left.", tr: { ru: "Он попрощался со всеми и ушёл.", uz: "U hamma bilan xayrlashib, chiqib ketdi." }, hl: "said goodbye to everyone" },
          { en: "Can you tell me the way to the bus station?", tr: { ru: "Вы не подскажете, как пройти к автовокзалу?", uz: "Avtovokzalga qanday borishni aytib bera olasizmi?" }, hl: "tell me the way" },
          { en: "My grandfather loves telling stories about his childhood.", tr: { ru: "Дедушка любит рассказывать истории о своём детстве.", uz: "Bobom bolaligi haqida hikoyalar aytib berishni yaxshi ko‘radi." }, hl: "telling stories" },
          { en: "I don't believe him. I think he's telling a lie.", tr: { ru: "Я ему не верю. Думаю, он врёт.", uz: "Men unga ishonmayman. Menimcha, u yolg‘on gapiryapti." }, hl: "telling a lie" },
          { en: "Can you tell the difference between these two photos?", tr: { ru: "Ты видишь разницу между этими двумя фотографиями?", uz: "Bu ikki surat orasidagi farqni ajrata olasanmi?" }, hl: "tell the difference" },
          { en: "Say sorry to your sister!", tr: { ru: "Извинись перед сестрой!", uz: "Singlingdan kechirim so‘ra!" }, hl: "Say sorry to", note: { en: "say sorry TO someone, like say goodbye to someone.", ru: "say sorry TO someone, как say goodbye to someone.", uz: "say sorry TO someone, xuddi say goodbye to someone kabi." } },
          { en: "I asked the waiter for the bill.", tr: { ru: "Я попросил у официанта счёт.", uz: "Ofitsiantdan hisobni so‘radim." }, hl: "asked the waiter for" },
          { en: "She asked me to close the door.", tr: { ru: "Она попросила меня закрыть дверь.", uz: "U mendan eshikni yopishimni so‘radi." }, hl: "asked me to close" },
          { en: "They asked me about my new job.", tr: { ru: "Они спросили меня о моей новой работе.", uz: "Ular mendan yangi ishim haqida so‘rashdi." }, hl: "asked me about" },
          { en: "\"I'm so sorry,\" he said.", tr: { ru: "«Мне очень жаль», — сказал он.", uz: "«Juda afsusdaman», — dedi u." }, hl: "he said" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "tell the truth", ipa: "/ˌtel ðə ˈtruːθ/", pos: "phrase", def: { en: "to say what is really true; to be honest", ru: "говорить то, что есть на самом деле; быть честным", uz: "haqiqatda bo‘lgan narsani aytmoq; rostgo‘y bo‘lmoq" }, tr: { ru: "говорить правду", uz: "rostini aytmoq" }, ex: "To tell the truth, I didn't like the film.", exTr: { ru: "По правде говоря, фильм мне не понравился.", uz: "Rostini aytsam, film menga yoqmadi." } },
          { w: "tell a lie", ipa: "/ˌtel ə ˈlaɪ/", pos: "phrase", def: { en: "to say something that you know is not true", ru: "говорить то, что, как вы знаете, неправда", uz: "noto‘g‘ri ekanini bila turib biror narsa aytmoq" }, tr: { ru: "лгать, врать", uz: "yolg‘on gapirmoq" }, ex: "He told a lie about his age.", exTr: { ru: "Он соврал о своём возрасте.", uz: "U yoshi haqida yolg‘on gapirdi." } },
          { w: "tell a joke", ipa: "/ˌtel ə ˈdʒəʊk/", pos: "phrase", def: { en: "to say a short funny story", ru: "рассказать короткую смешную историю", uz: "qisqa kulgili hikoya aytmoq" }, tr: { ru: "рассказать анекдот", uz: "latifa aytmoq" }, ex: "My uncle always tells jokes at dinner.", exTr: { ru: "Мой дядя всегда рассказывает анекдоты за ужином.", uz: "Amakim kechki ovqatda doim latifa aytadi." } },
          { w: "tell the difference", ipa: "/ˌtel ðə ˈdɪf.rəns/", pos: "phrase", def: { en: "to see or understand how two things are not the same", ru: "видеть или понимать, чем две вещи отличаются", uz: "ikki narsaning bir-biridan farqini ko‘rmoq yoki tushunmoq" }, tr: { ru: "различать, видеть разницу", uz: "farqini ajratmoq" }, ex: "I can't tell the difference between the twins.", exTr: { ru: "Я не могу отличить близнецов друг от друга.", uz: "Egizaklarni bir-biridan ajrata olmayman." } },
          { w: "tell the time", ipa: "/ˌtel ðə ˈtaɪm/", pos: "phrase", def: { en: "to be able to read the time on a clock", ru: "уметь определять время по часам", uz: "soatga qarab vaqtni bila olmoq" }, tr: { ru: "определять время по часам", uz: "soatni bilmoq" }, ex: "My little son can already tell the time.", exTr: { ru: "Мой маленький сын уже умеет определять время по часам.", uz: "Kichkina o‘g‘lim allaqachon soatni biladi." } },
          { w: "tell a secret", ipa: "/ˌtel ə ˈsiː.krət/", pos: "phrase", def: { en: "to share something that other people must not know", ru: "поделиться тем, чего не должны знать другие", uz: "boshqalar bilmasligi kerak bo‘lgan narsani aytmoq" }, tr: { ru: "рассказать секрет", uz: "sirni aytmoq" }, ex: "Can I tell you a secret?", exTr: { ru: "Можно я расскажу тебе секрет?", uz: "Senga bir sir aytsam maylimi?" } },
          { w: "say sorry", ipa: "/ˌseɪ ˈsɒr.i/", pos: "phrase", def: { en: "to tell someone that you feel bad about something you did", ru: "сказать кому-то, что вам жаль о том, что вы сделали", uz: "qilgan ishingizdan afsuslanayotganingizni aytmoq" }, tr: { ru: "извиниться", uz: "kechirim so‘ramoq" }, ex: "He said sorry to his teacher for being late.", exTr: { ru: "Он извинился перед учителем за опоздание.", uz: "U kechikkani uchun o‘qituvchisidan kechirim so‘radi." } },
          { w: "say goodbye", ipa: "/ˌseɪ ɡʊdˈbaɪ/", pos: "phrase", def: { en: "to say the word goodbye when you leave someone", ru: "сказать «до свидания», когда уходите", uz: "ketayotganda «xayr» demoq" }, tr: { ru: "прощаться", uz: "xayrlashmoq" }, ex: "We said goodbye at the airport.", exTr: { ru: "Мы попрощались в аэропорту.", uz: "Biz aeroportda xayrlashdik." } },
          { w: "say a few words", ipa: "/ˌseɪ ə ˌfjuː ˈwɜːdz/", pos: "phrase", def: { en: "to make a very short speech", ru: "произнести очень короткую речь", uz: "juda qisqa nutq so‘zlamoq" }, tr: { ru: "сказать несколько слов", uz: "bir-ikki og‘iz so‘z aytmoq" }, ex: "The director asked me to say a few words at the party.", exTr: { ru: "Директор попросил меня сказать несколько слов на празднике.", uz: "Direktor mendan bayramda bir-ikki og‘iz so‘z aytishimni so‘radi." } },
          { w: "ask for", ipa: "/ˈɑːsk fɔː/", pos: "phrasal verb", def: { en: "to say that you want someone to give you something", ru: "сказать, что вы хотите, чтобы вам что-то дали; попросить", uz: "kimdir sizga biror narsa berishini xohlayotganingizni aytmoq" }, tr: { ru: "просить (что-то)", uz: "so‘ramoq (biror narsani)" }, ex: "If you don't understand, ask for help.", exTr: { ru: "Если не понимаешь, попроси помощи.", uz: "Tushunmasang, yordam so‘ra." } },
          { w: "ask a favour", ipa: "/ˌɑːsk ə ˈfeɪ.və/", pos: "phrase", def: { en: "to ask someone to do something kind for you", ru: "попросить кого-то сделать для вас что-то хорошее; попросить об одолжении", uz: "kimdandir siz uchun yaxshilik qilishini so‘ramoq" }, tr: { ru: "просить об одолжении", uz: "iltimos qilmoq" }, ex: "Can I ask you a favour? Can you water my plants?", exTr: { ru: "Можно попросить тебя об одолжении? Можешь полить мои цветы?", uz: "Sendan bir iltimos qilsam maylimi? Gullarimga suv quyib tura olasanmi?" } },
          { w: "ask the way", ipa: "/ˌɑːsk ðə ˈweɪ/", pos: "phrase", def: { en: "to ask how to get to a place", ru: "спросить, как добраться до места", uz: "biror joyga qanday borishni so‘ramoq" }, tr: { ru: "спросить дорогу", uz: "yo‘l so‘ramoq" }, ex: "We got lost and asked a police officer the way.", exTr: { ru: "Мы заблудились и спросили дорогу у полицейского.", uz: "Adashib qoldik va politsiyachidan yo‘l so‘radik." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f2", text: "How was your cousin's wedding?", tr: { ru: "Как прошла свадьба твоего двоюродного брата?", uz: "Amakivachchangning to‘yi qanday o‘tdi?" } },
          { who: "Dilnoza", voice: "f", text: "Wonderful, but a bit scary for me! My uncle asked me to say a few words about the couple.", tr: { ru: "Чудесно, но для меня немного страшно! Дядя попросил меня сказать несколько слов о молодожёнах.", uz: "Ajoyib, lekin men uchun biroz qo‘rqinchli! Amakim mendan kelin-kuyov haqida bir-ikki og‘iz so‘z aytishimni so‘radi." } },
          { who: "Anna", voice: "f2", text: "Really? What did you say?", tr: { ru: "Правда? И что ты сказала?", uz: "Rostdanmi? Nima deding?" } },
          { who: "Dilnoza", voice: "f", text: "First I said hello to all the guests. Then I told a funny story about my cousin when he was little.", tr: { ru: "Сначала я поздоровалась со всеми гостями. Потом рассказала смешную историю о брате, когда он был маленьким.", uz: "Avval hamma mehmonlar bilan salomlashdim. Keyin amakivachcham kichkinaligidagi kulgili voqeani aytib berdim." } },
          { who: "Anna", voice: "f2", text: "Did people laugh?", tr: { ru: "Люди смеялись?", uz: "Odamlar kulishdimi?" } },
          { who: "Dilnoza", voice: "f", text: "Some did. Then I told a joke, and nobody laughed at all!", tr: { ru: "Некоторые да. Потом я рассказала анекдот, и вообще никто не засмеялся!", uz: "Ba’zilari kulishdi. Keyin latifa aytdim, hech kim kulmadi!" } },
          { who: "Anna", voice: "f2", text: "Oh no! What did you do?", tr: { ru: "О нет! И что ты сделала?", uz: "Voy! Keyin nima qilding?" } },
          { who: "Dilnoza", voice: "f", text: "I said sorry and told everyone that jokes weren't my talent. Then they all laughed!", tr: { ru: "Я извинилась и сказала всем, что анекдоты — не мой талант. Тогда все засмеялись!", uz: "Kechirim so‘radim va hammaga latifa aytish mening iqtidorim emasligini aytdim. Shunda hamma kulib yubordi!" } },
          { who: "Anna", voice: "f2", text: "Ha! And what did your cousin say?", tr: { ru: "Ха! А что сказал твой брат?", uz: "Ha! Amakivachchang nima dedi?" } },
          { who: "Dilnoza", voice: "f", text: "He told me it was the best speech of the evening. But maybe he wasn't telling the truth — he's very kind!", tr: { ru: "Он сказал мне, что это была лучшая речь вечера. Но, может, он говорил неправду — он очень добрый!", uz: "U menga bu kechaning eng yaxshi nutqi bo‘lganini aytdi. Lekin balki rostini aytmagandir — u juda mehribon!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He said me that he was busy.", right: "He told me that he was busy.",
            why: { en: "say can't have a person straight after it. Use told me, or said without me: He said that he was busy.", ru: "После say не может сразу стоять человек. Используйте told me или said без me: He said that he was busy.", uz: "say dan keyin darhol shaxs kelmaydi. told me ishlating yoki said ni me siz qo‘llang: He said that he was busy." },
          },
          {
            wrong: "She told that she was busy.", right: "She told me that she was busy.",
            why: { en: "tell needs a person: told me / told us / told her. Or use said that.", ru: "После tell нужен человек: told me / told us / told her. Или используйте said that.", uz: "tell dan keyin shaxs kerak: told me / told us / told her. Yoki said that ishlating." },
          },
          {
            wrong: "Can you say me the time?", right: "Can you tell me the time?",
            why: { en: "tell + person + something: tell me the time, tell me your name.", ru: "tell + человек + что-то: tell me the time, tell me your name.", uz: "tell + shaxs + biror narsa: tell me the time, tell me your name." },
          },
          {
            wrong: "I asked the bill.", right: "I asked for the bill.",
            why: { en: "When you want someone to give you a thing, use ask for: ask for the bill, ask for help.", ru: "Когда вы хотите, чтобы вам что-то дали, используйте ask for: ask for the bill, ask for help.", uz: "Kimdir sizga biror narsa berishini xohlasangiz, ask for ishlating: ask for the bill, ask for help." },
          },
          {
            wrong: "Please explain me this rule.", right: "Please explain this rule to me.",
            why: { en: "explain works like say: explain something to someone.", ru: "explain работает как say: explain something to someone.", uz: "explain say kabi ishlaydi: explain something to someone." },
          },
          {
            wrong: "He said a lie.", right: "He told a lie.",
            why: { en: "Fixed phrases: tell a lie, tell the truth, tell a story, tell a joke.", ru: "Устойчивые выражения: tell a lie, tell the truth, tell a story, tell a joke.", uz: "Turg‘un iboralar: tell a lie, tell the truth, tell a story, tell a joke." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ me she was tired.",
          options: ["told", "said", "spoke", "talked"], answer: 0,
          wrong: { 1: { en: "said can't have me straight after it.", ru: "После said не может сразу стоять me.", uz: "said dan keyin darhol me kelmaydi." } },
          hint: { en: "There is a person (me) after the gap.", ru: "После пропуска стоит человек (me).", uz: "Bo‘shliqdan keyin shaxs (me) bor." },
          why: { en: "tell + person: She told me she was tired.", ru: "tell + человек: She told me she was tired.", uz: "tell + shaxs: She told me she was tired." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e2", kind: "mc", instr: CHOOSE,
          prompt: "He ___ that the bus was late.",
          options: ["said", "told", "asked", "spoke"], answer: 0,
          wrong: {
            1: { en: "told needs a person: told me / told us that…", ru: "После told нужен человек: told me / told us that…", uz: "told dan keyin shaxs kerak: told me / told us that…" },
            2: { en: "ask is for questions and requests, not for giving information.", ru: "ask — для вопросов и просьб, а не для сообщения информации.", uz: "ask — savol va iltimoslar uchun, ma’lumot berish uchun emas." },
          },
          hint: { en: "No person after the gap.", ru: "После пропуска нет человека.", uz: "Bo‘shliqdan keyin shaxs yo‘q." },
          why: { en: "say + that-clause, no person: He said that the bus was late.", ru: "say + that без человека: He said that the bus was late.", uz: "say + that, shaxssiz: He said that the bus was late." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e3", kind: "mc", instr: CHOOSE,
          prompt: "Don't believe him — he's ___ a lie.",
          options: ["telling", "saying", "speaking", "asking"], answer: 0,
          hint: { en: "A fixed phrase.", ru: "Устойчивое выражение.", uz: "Turg‘un ibora." },
          why: { en: "We always say tell a lie (and tell the truth).", ru: "Всегда говорят tell a lie (и tell the truth).", uz: "Doim tell a lie (va tell the truth) deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e4", kind: "fill",
          instr: { en: "Write say, tell or ask in the correct form.", ru: "Впишите say, tell или ask в правильной форме.", uz: "say, tell yoki ask ni to‘g‘ri shaklda yozing." },
          prompt: "Excuse me, can you ___ me how to get to the museum?",
          answer: ["tell"],
          tr: { ru: "Извините, вы не подскажете, как добраться до музея?", uz: "Kechirasiz, muzeyga qanday borishni aytib bera olasizmi?" },
          hint: { en: "A person (me) + information.", ru: "Человек (me) + информация.", uz: "Shaxs (me) + ma’lumot." },
          why: { en: "tell + person + how to…: Can you tell me how to get to the museum?", ru: "tell + человек + how to…: Can you tell me how to get to the museum?", uz: "tell + shaxs + how to…: Can you tell me how to get to the museum?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e5", kind: "fill",
          instr: { en: "Write say, tell or ask in the correct form.", ru: "Впишите say, tell или ask в правильной форме.", uz: "say, tell yoki ask ni to‘g‘ri shaklda yozing." },
          prompt: "I always ___ goodbye to my grandmother before I leave.",
          answer: ["say"],
          tr: { ru: "Я всегда прощаюсь с бабушкой перед уходом.", uz: "Ketishdan oldin doim buvim bilan xayrlashaman." },
          hint: { en: "___ goodbye to someone.", ru: "___ goodbye to someone.", uz: "___ goodbye to someone." },
          why: { en: "say goodbye (to someone) is a fixed phrase with say.", ru: "say goodbye (to someone) — устойчивое выражение с say.", uz: "say goodbye (to someone) — say bilan turg‘un ibora." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e6", kind: "fill",
          instr: { en: "Write say, tell or ask in the correct form.", ru: "Впишите say, tell или ask в правильной форме.", uz: "say, tell yoki ask ni to‘g‘ri shaklda yozing." },
          prompt: "Yesterday the children ___ their teacher for help with the project.",
          answer: ["asked"],
          tr: { ru: "Вчера дети попросили учителя помочь с проектом.", uz: "Kecha bolalar o‘qituvchidan loyiha bo‘yicha yordam so‘rashdi." },
          hint: { en: "___ someone for something. Past tense.", ru: "___ someone for something. Прошедшее время.", uz: "___ someone for something. O‘tgan zamon." },
          why: { en: "ask someone for something: The children asked their teacher for help.", ru: "ask someone for something: The children asked their teacher for help.", uz: "ask someone for something: The children asked their teacher for help." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e7", kind: "fill",
          instr: { en: "Write say, tell or ask in the correct form.", ru: "Впишите say, tell или ask в правильной форме.", uz: "say, tell yoki ask ni to‘g‘ri shaklda yozing." },
          prompt: "When I was small, my grandmother ___ me a story every night.",
          answer: ["told"],
          tr: { ru: "Когда я был маленьким, бабушка каждый вечер рассказывала мне сказку.", uz: "Kichkinaligimda buvim har kecha menga ertak aytib berardi." },
          hint: { en: "___ someone a story. Past tense.", ru: "___ someone a story. Прошедшее время.", uz: "___ someone a story. O‘tgan zamon." },
          why: { en: "tell someone a story: my grandmother told me a story.", ru: "tell someone a story: my grandmother told me a story.", uz: "tell someone a story: my grandmother told me a story." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e8", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините выражение с его значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "tell the truth", m: { en: "be honest", ru: "быть честным", uz: "rostgo‘y bo‘lmoq" } },
            { en: "say sorry", m: { en: "apologise", ru: "извиниться", uz: "kechirim so‘ramoq" } },
            { en: "ask for help", m: { en: "say that you need someone to help you", ru: "сказать, что вам нужна помощь", uz: "yordam kerakligini aytmoq" } },
            { en: "tell a joke", m: { en: "say something funny", ru: "сказать что-то смешное", uz: "kulgili narsa aytmoq" } },
            { en: "tell the difference", m: { en: "see how two things are not the same", ru: "видеть, чем две вещи отличаются", uz: "ikki narsaning farqini ko‘rmoq" } },
            { en: "ask the way", m: { en: "ask how to get somewhere", ru: "спросить, как куда-то добраться", uz: "biror joyga qanday borishni so‘ramoq" } },
          ],
          hint: { en: "Think about what each phrase is used for.", ru: "Подумайте, для чего используется каждое выражение.", uz: "Har bir ibora nima uchun ishlatilishini o‘ylang." },
          why: { en: "These are fixed phrases: learn them as chunks, with their verb.", ru: "Это устойчивые выражения: запоминайте их целиком, вместе с глаголом.", uz: "Bular turg‘un iboralar: ularni fe’li bilan birga to‘liq yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e9", kind: "mc", instr: CHOOSE,
          prompt: "I asked my brother ___ me his laptop.",
          options: ["to lend", "lend", "for lend", "lending"], answer: 0,
          hint: { en: "ask + person + to + verb.", ru: "ask + человек + to + глагол.", uz: "ask + shaxs + to + fe’l." },
          why: { en: "ask someone to do something: I asked my brother to lend me his laptop.", ru: "ask someone to do something: I asked my brother to lend me his laptop.", uz: "ask someone to do something: I asked my brother to lend me his laptop." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e10", kind: "order", instr: ORDER_Q,
          words: ["Can", "you", "tell", "me", "the", "way", "to", "the", "station?"],
          tr: { ru: "Вы не подскажете дорогу до вокзала?", uz: "Vokzalga boradigan yo‘lni aytib bera olasizmi?" },
          hint: { en: "Can you + tell + person + the way…", ru: "Can you + tell + человек + the way…", uz: "Can you + tell + shaxs + the way…" },
          why: { en: "tell + person + something: Can you tell me the way to the station?", ru: "tell + человек + что-то: Can you tell me the way to the station?", uz: "tell + shaxs + biror narsa: Can you tell me the way to the station?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e11", kind: "order", instr: ORDER,
          words: ["He", "told", "us", "a", "funny", "story."],
          extra: ["said"],
          tr: { ru: "Он рассказал нам смешную историю.", uz: "U bizga kulgili hikoya aytib berdi." },
          hint: { en: "One word is extra. tell + person + a story.", ru: "Одно слово лишнее. tell + человек + a story.", uz: "Bitta so‘z ortiqcha. tell + shaxs + a story." },
          why: { en: "tell someone a story — said can't be used with us here.", ru: "tell someone a story — said здесь с us не используется.", uz: "tell someone a story — bu yerda said ni us bilan ishlatib bo‘lmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e12", kind: "fix", instr: FIX,
          sentence: "He said me that the shop was closed.", at: 1, answer: ["told"],
          hint: { en: "There is a person after the verb.", ru: "После глагола стоит человек.", uz: "Fe’ldan keyin shaxs bor." },
          why: { en: "He told me that the shop was closed.", ru: "He told me that the shop was closed.", uz: "He told me that the shop was closed." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e13", kind: "fix", instr: FIX,
          sentence: "Can you say me what time it is?", at: 2, answer: ["tell"],
          hint: { en: "Verb + me + information.", ru: "Глагол + me + информация.", uz: "Fe’l + me + ma’lumot." },
          why: { en: "Can you tell me what time it is?", ru: "Can you tell me what time it is?", uz: "Can you tell me what time it is?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e14", kind: "fix", instr: FIX,
          sentence: "She told that she would come later.", at: 1, answer: ["said"],
          hint: { en: "There is no person after the verb.", ru: "После глагола нет человека.", uz: "Fe’ldan keyin shaxs yo‘q." },
          why: { en: "Without a person use said: She said that she would come later.", ru: "Без человека используйте said: She said that she would come later.", uz: "Shaxssiz said ishlatiladi: She said that she would come later." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e15", kind: "fix", instr: FIX,
          sentence: "I asked the waiter of the menu.", at: 4, answer: ["for"],
          hint: { en: "ask someone ___ something.", ru: "ask someone ___ something.", uz: "ask someone ___ something." },
          why: { en: "ask someone for something: I asked the waiter for the menu.", ru: "ask someone for something: I asked the waiter for the menu.", uz: "ask someone for something: I asked the waiter for the menu." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e16", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["He told me the truth.", "He said me the truth.", "He said hello to me.", "He told hello to me.", "She asked me about my family."], answer: [0, 2, 4],
          hint: { en: "tell the truth, say hello, ask about.", ru: "tell the truth, say hello, ask about.", uz: "tell the truth, say hello, ask about." },
          why: { en: "1, 3 and 5 are correct. 2: say can't take me (told me the truth). 4: hello goes with say.", ru: "Верны 1, 3 и 5. Во 2 после say не может быть me (told me the truth). В 4 hello употребляется с say.", uz: "1, 3 va 5 to‘g‘ri. 2 da say dan keyin me kelmaydi (told me the truth). 4 da hello say bilan ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e17", kind: "listen", instr: LISTEN,
          say: "Timur asked his sister to keep the news a secret, but she told everyone at dinner.",
          prompt: "What did Timur's sister do?",
          options: ["She told everyone the news.", "She kept the secret.", "She asked Timur for help."], answer: 0,
          wrong: { 1: { en: "Listen to the second part: but she told everyone.", ru: "Послушайте вторую часть: but she told everyone.", uz: "Ikkinchi qismga quloq soling: but she told everyone." } },
          hint: { en: "Listen after but.", ru: "Слушайте, что после but.", uz: "but dan keyingi qismga quloq soling." },
          why: { en: "Timur asked her to keep it a secret, but she told everyone at dinner.", ru: "Тимур попросил её сохранить секрет, но она рассказала всем за ужином.", uz: "Temur undan sirni saqlashni so‘radi, lekin u kechki ovqatda hammaga aytib qo‘ydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-say-tell-e18", kind: "dict", instr: DICT,
          say: "She told me to say sorry to my brother.",
          answer: ["She told me to say sorry to my brother."],
          hint: { en: "told me to + say sorry to…", ru: "told me to + say sorry to…", uz: "told me to + say sorry to…" },
          why: { en: "tell someone to do something + say sorry to someone.", ru: "tell someone to do something + say sorry to someone.", uz: "tell someone to do something + say sorry to someone." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say tell and say clearly: /tel/, /seɪ/, /sed/.",
          ru: "Послушайте и повторите. Чётко произносите tell и say: /tel/, /seɪ/, /sed/.",
          uz: "Tinglang va takrorlang. tell va say ni aniq talaffuz qiling: /tel/, /seɪ/, /sed/.",
        },
        lines: [
          { voice: "f", text: "Can you tell me the way to the station?", tr: { ru: "Вы не подскажете дорогу до вокзала?", uz: "Vokzalga boradigan yo‘lni aytib bera olasizmi?" } },
          { voice: "m", text: "He said goodbye to everyone and left.", tr: { ru: "Он попрощался со всеми и ушёл.", uz: "U hamma bilan xayrlashib, chiqib ketdi." } },
          { voice: "f2", text: "Please tell me the truth.", tr: { ru: "Пожалуйста, скажи мне правду.", uz: "Iltimos, menga rostini ayt." } },
          { voice: "m2", text: "I asked the waiter for the bill.", tr: { ru: "Я попросил у официанта счёт.", uz: "Ofitsiantdan hisobni so‘radim." } },
          { voice: "f", text: "She said sorry and asked me to forgive her.", tr: { ru: "Она извинилась и попросила меня простить её.", uz: "U kechirim so‘radi va uni kechirishimni iltimos qildi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about a time when someone told you a secret, a lie or a funny story (at least 100 words). What happened? What did people say, tell and ask? Use say, tell and ask at least twice each.",
          ru: "Напишите о случае, когда кто-то рассказал вам секрет, соврал или рассказал смешную историю (не меньше 100 слов). Что произошло? Что люди говорили, рассказывали и спрашивали? Используйте say, tell и ask минимум по два раза.",
          uz: "Kimdir sizga sir aytgan, yolg‘on gapirgan yoki kulgili hikoya aytib bergan voqea haqida yozing (kamida 100 so‘z). Nima bo‘ldi? Odamlar nima deyishdi, aytib berishdi va so‘rashdi? say, tell va ask ni kamida ikki martadan ishlating.",
        },
        tips: [
          { en: "told + person; said without a person or with to + person.", ru: "told + человек; said без человека или с to + человек.", uz: "told + shaxs; said shaxssiz yoki to + shaxs bilan." },
          { en: "Use fixed phrases: tell the truth, tell a lie, say sorry, say goodbye, ask for help.", ru: "Используйте устойчивые выражения: tell the truth, tell a lie, say sorry, say goodbye, ask for help.", uz: "Turg‘un iboralarni ishlating: tell the truth, tell a lie, say sorry, say goodbye, ask for help." },
          { en: "Remember backshift after said / told: is → was, will → would.", ru: "Не забывайте сдвиг времени после said / told: is → was, will → would.", uz: "said / told dan keyin zamonni surishni unutmang: is → was, will → would." },
        ],
        model: "When I was twelve, my best friend Kamola told me a big secret. She said that her family was going to move to Moscow, but she asked me not to tell anyone. I promised that I would keep it. A week later, our teacher asked me why Kamola looked so sad. I didn't want to tell a lie, so I said that I didn't know. The next day Kamola came to me and said sorry for making me keep the secret. Then she told the whole class the truth herself. On her last day everyone said goodbye to her at a small party. Now we still talk every week, and she always asks me about our old school.",
        modelTr: {
          ru: "Когда мне было двенадцать, моя лучшая подруга Камола рассказала мне большой секрет. Она сказала, что её семья собирается переехать в Москву, но попросила меня никому не говорить. Я пообещала, что сохраню секрет. Через неделю учительница спросила меня, почему Камола такая грустная. Я не хотела врать, поэтому сказала, что не знаю. На следующий день Камола подошла ко мне и извинилась за то, что заставила меня хранить секрет. Потом она сама рассказала всему классу правду. В её последний день все попрощались с ней на небольшом празднике. Сейчас мы всё ещё разговариваем каждую неделю, и она всегда спрашивает меня о нашей старой школе.",
          uz: "O‘n ikki yoshimda eng yaqin dugonam Kamola menga katta bir sirni aytdi. U oilasi Moskvaga ko‘chib ketmoqchi ekanini aytdi, lekin hech kimga aytmasligimni so‘radi. Men sirni saqlashga va’da berdim. Bir haftadan keyin o‘qituvchimiz mendan Kamola nega bunchalik xafa ekanini so‘radi. Yolg‘on gapirishni istamadim, shuning uchun bilmasligimni aytdim. Ertasi kuni Kamola oldimga keldi va meni sir saqlashga majbur qilgani uchun kechirim so‘radi. Keyin u butun sinfga rostini o‘zi aytdi. Oxirgi kunida hamma u bilan kichik bir bazmda xayrlashdi. Hozir ham har hafta gaplashamiz, u doim mendan eski maktabimiz haqida so‘raydi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-say-tell-q1", kind: "mc", instr: CHOOSE,
        prompt: "Aziz ___ us that he had passed his driving test.",
        options: ["told", "said", "asked", "spoke"], answer: 0,
        hint: { en: "A person comes after the gap.", ru: "После пропуска стоит человек.", uz: "Bo‘shliqdan keyin shaxs keladi." },
        why: { en: "tell + person + that: Aziz told us that he had passed.", ru: "tell + человек + that: Aziz told us that he had passed.", uz: "tell + shaxs + that: Aziz told us that he had passed." },
      },
      {
        id: "b1-say-tell-q2", kind: "fill",
        instr: { en: "Write say, tell or ask in the correct form.", ru: "Впишите say, tell или ask в правильной форме.", uz: "say, tell yoki ask ni to‘g‘ri shaklda yozing." },
        prompt: "Children, please ___ thank you to the driver.",
        answer: ["say"],
        tr: { ru: "Дети, пожалуйста, скажите водителю спасибо.", uz: "Bolalar, iltimos, haydovchiga rahmat aytinglar." },
        hint: { en: "___ thank you to someone.", ru: "___ thank you to someone.", uz: "___ thank you to someone." },
        why: { en: "say thank you (to someone) is a fixed phrase with say.", ru: "say thank you (to someone) — устойчивое выражение с say.", uz: "say thank you (to someone) — say bilan turg‘un ibora." },
      },
      {
        id: "b1-say-tell-q3", kind: "fix", instr: FIX,
        sentence: "Please say me your phone number.", at: 1, answer: ["tell"],
        hint: { en: "Verb + me + information.", ru: "Глагол + me + информация.", uz: "Fe’l + me + ma’lumot." },
        why: { en: "Please tell me your phone number.", ru: "Please tell me your phone number.", uz: "Please tell me your phone number." },
      },
      {
        id: "b1-say-tell-q4", kind: "mc", instr: CHOOSE,
        prompt: "We were lost, so we ___ a police officer the way.",
        options: ["asked", "told", "said", "said to"], answer: 0,
        hint: { en: "A fixed phrase for directions.", ru: "Устойчивое выражение про дорогу.", uz: "Yo‘l so‘rash uchun turg‘un ibora." },
        why: { en: "ask (someone) the way: we asked a police officer the way.", ru: "ask (someone) the way: we asked a police officer the way.", uz: "ask (someone) the way: we asked a police officer the way." },
      },
      {
        id: "b1-say-tell-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which go with tell?",
        options: ["a story", "the truth", "goodbye", "a joke", "sorry"], answer: [0, 1, 3],
        hint: { en: "goodbye and sorry go with say.", ru: "goodbye и sorry употребляются с say.", uz: "goodbye va sorry say bilan ishlatiladi." },
        why: { en: "tell a story, tell the truth, tell a joke — but say goodbye, say sorry.", ru: "tell a story, tell the truth, tell a joke — но say goodbye, say sorry.", uz: "tell a story, tell the truth, tell a joke — lekin say goodbye, say sorry." },
      },
    ],
  },
  {
    id: "b1-gossip-listen", level: "b1", unit: "b1-u7", title: "Listening: who said what?",
    mins: 15, skills: ["listening", "grammar", "vocabulary"],
    goal: {
      en: "You will be able to follow a conversation where friends pass on news, understand who said what, and use phrases for passing on and reacting to news.",
      ru: "Вы научитесь понимать разговор, в котором друзья передают новости, разбираться, кто что сказал, и использовать фразы для передачи новостей и реакции на них.",
      uz: "Siz do‘stlar yangiliklarni bir-biriga yetkazayotgan suhbatni tushunishni, kim nima deganini ajratishni hamda yangilik yetkazish va unga munosabat bildirish iboralarini ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Passing on news in conversation", ru: "Как передавать новости в разговоре", uz: "Suhbatda yangilik yetkazish" },
        body: {
          en: "When we pass on news, we often start with a phrase that gets attention, then say where the news came from. Apparently and I heard mean that you are not completely sure — you heard it from someone else. The listener reacts to show surprise or interest.",
          ru: "Передавая новость, мы часто начинаем с фразы, которая привлекает внимание, а потом говорим, откуда эта новость. Apparently («похоже», «говорят») и I heard («я слышал») означают, что вы не совсем уверены — вы узнали это от кого-то другого. Слушатель реагирует, показывая удивление или интерес.",
          uz: "Yangilik yetkazayotganda ko‘pincha e’tiborni tortadigan ibora bilan boshlaymiz, keyin yangilik qayerdan kelganini aytamiz. Apparently («aytishlaricha», «shekilli») va I heard («eshitdim») to‘liq ishonchingiz komil emasligini bildiradi — buni boshqa birovdan eshitgansiz. Tinglovchi hayrat yoki qiziqish bildirib javob qaytaradi.",
        },
        rules: [
          { en: "Start: Guess what? · You'll never guess what… · Have you heard about…?", ru: "Начало: Guess what? (Знаешь что?) · You'll never guess what… · Have you heard about…?", uz: "Boshlash: Guess what? (Bilasanmi nima?) · You'll never guess what… · Have you heard about…?" },
          { en: "Source: Kamola told me that… · I heard (from Aziz) that… · According to Olga, … · Apparently, …", ru: "Источник: Kamola told me that… · I heard (from Aziz) that… · According to Olga, … (по словам Ольги) · Apparently, … (говорят, похоже)", uz: "Manba: Kamola told me that… · I heard (from Aziz) that… · According to Olga, … (Olganing aytishicha) · Apparently, … (aytishlaricha)" },
          { en: "React: Really? · No way! · You're joking! · Good for her! · Who told you that?", ru: "Реакция: Really? · No way! (Не может быть!) · You're joking! · Good for her! (Молодец!) · Who told you that?", uz: "Munosabat: Really? · No way! (Bo‘lishi mumkin emas!) · You're joking! · Good for her! (Barakalla!) · Who told you that?" },
          { en: "Be careful: Don't tell anyone, but… · Keep it to yourself. · It's just a rumour.", ru: "Осторожно: Don't tell anyone, but… · Keep it to yourself. (Никому не говори.) · It's just a rumour. (Это просто слух.)", uz: "Ehtiyotkorlik: Don't tell anyone, but… · Keep it to yourself. (Hech kimga aytma.) · It's just a rumour. (Bu shunchaki mish-mish.)" },
        ],
      },
      {
        t: "explain",
        head: { en: "Listening strategy: who said what?", ru: "Стратегия аудирования: кто что сказал?", uz: "Tinglash strategiyasi: kim nima dedi?" },
        body: {
          en: "In a conversation full of news, many names appear. Before you listen, read the questions and notice the names. While you listen, make quick notes: name – verb – key word (Kamola – told – London). he / she / they usually points back to the last person mentioned. Remember backshift: \"she said she was leaving\" means the person said \"I'm leaving\", and \"he said he had found a job\" means \"I've found a job\".",
          ru: "В разговоре с множеством новостей звучит много имён. Перед прослушиванием прочитайте вопросы и обратите внимание на имена. Во время прослушивания делайте короткие заметки: имя – глагол – ключевое слово (Kamola – told – London). he / she / they обычно относится к последнему упомянутому человеку. Помните о сдвиге времён: \"she said she was leaving\" значит, что человек сказал \"I'm leaving\", а \"he said he had found a job\" — \"I've found a job\".",
          uz: "Yangiliklarga to‘la suhbatda ko‘p ismlar tilga olinadi. Tinglashdan oldin savollarni o‘qing va ismlarga e’tibor bering. Tinglayotganda qisqa qayd qiling: ism – fe’l – kalit so‘z (Kamola – told – London). he / she / they odatda oxirgi tilga olingan odamga ishora qiladi. Zamonlar surilishini eslang: \"she said she was leaving\" — u \"I'm leaving\" degan, \"he said he had found a job\" esa — \"I've found a job\" degan.",
        },
        rules: [
          { en: "Note: name + reporting verb + key information.", ru: "Записывайте: имя + вводящий глагол + ключевая информация.", uz: "Qayd qiling: ism + kirituvchi fe’l + asosiy ma’lumot." },
          { en: "he / she = usually the last person mentioned.", ru: "he / she = обычно последний упомянутый человек.", uz: "he / she = odatda oxirgi tilga olingan odam." },
          { en: "apparently / I heard / it's a rumour = maybe not true.", ru: "apparently / I heard / it's a rumour = возможно, неправда.", uz: "apparently / I heard / it's a rumour = balki rost emas." },
          { en: "Listen for the speaker's own words vs. what others said.", ru: "Различайте собственные слова говорящего и то, что сказали другие.", uz: "Gapiruvchining o‘z so‘zlarini boshqalar aytgan gaplardan ajrating." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Guess what? Kamola is moving to London!", tr: { ru: "Знаешь что? Камола переезжает в Лондон!", uz: "Bilasanmi nima? Kamola Londonga ko‘chib ketyapti!" }, hl: "Guess what?" },
          { en: "Apparently, Timur has opened a café.", tr: { ru: "Говорят, Тимур открыл кафе.", uz: "Aytishlaricha, Temur kafe ochibdi." }, hl: "Apparently", note: { en: "Apparently = I heard it, but I'm not 100% sure.", ru: "Apparently = я это слышал, но не уверен на 100 %.", uz: "Apparently = men buni eshitdim, lekin 100 % ishonchim yo‘q." } },
          { en: "According to Olga, the next reunion will be in Bukhara.", tr: { ru: "По словам Ольги, следующая встреча выпускников будет в Бухаре.", uz: "Olganing aytishicha, keyingi bitiruvchilar uchrashuvi Buxoroda bo‘ladi." }, hl: "According to Olga" },
          { en: "Aziz told me that he had passed his driving test.", tr: { ru: "Азиз сказал мне, что сдал экзамен по вождению.", uz: "Aziz menga haydovchilik imtihonidan o‘tganini aytdi." }, hl: "had passed" },
          { en: "I heard that the café on our street was closing.", tr: { ru: "Я слышал, что кафе на нашей улице закрывается.", uz: "Ko‘chamizdagi kafe yopilayotganini eshitdim." }, hl: "I heard that" },
          { en: "Really? Who told you that?", tr: { ru: "Правда? Кто тебе это сказал?", uz: "Rostdanmi? Buni senga kim aytdi?" }, hl: "Who told you that?" },
          { en: "Don't tell anyone, but Dilnoza is getting engaged.", tr: { ru: "Никому не говори, но Дильноза обручается.", uz: "Hech kimga aytma, lekin Dilnozaning fotihasi bo‘lyapti." }, hl: "Don't tell anyone" },
          { en: "No way! You're joking!", tr: { ru: "Не может быть! Ты шутишь!", uz: "Bo‘lishi mumkin emas! Hazillashyapsan!" }, hl: "No way!" },
          { en: "She said she wasn't sure it was true.", tr: { ru: "Она сказала, что не уверена, правда ли это.", uz: "U bu rostligiga ishonchi komil emasligini aytdi." }, hl: "wasn't sure" },
          { en: "Madina asked if we were coming to the party.", tr: { ru: "Мадина спросила, придём ли мы на вечеринку.", uz: "Madina ziyofatga kelamizmi, deb so‘radi." }, hl: "asked if we were coming" },
          { en: "It's just a rumour, so keep it to yourself.", tr: { ru: "Это просто слух, так что никому не говори.", uz: "Bu shunchaki mish-mish, shuning uchun hech kimga aytma." }, hl: "keep it to yourself" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "gossip", ipa: "/ˈɡɒs.ɪp/", pos: "noun / verb", def: { en: "talk about other people's private lives, often not kind or not true", ru: "разговоры о личной жизни других людей, часто недобрые или неправдивые; сплетни", uz: "boshqalarning shaxsiy hayoti haqidagi gaplar, ko‘pincha yaxshi yoki rost bo‘lmagan; g‘iybat" }, tr: { ru: "сплетни; сплетничать", uz: "g‘iybat; g‘iybat qilmoq" }, ex: "I don't like office gossip.", exTr: { ru: "Я не люблю офисные сплетни.", uz: "Men ishxonadagi g‘iybatni yoqtirmayman." } },
          { w: "rumour", ipa: "/ˈruː.mə/", pos: "noun", def: { en: "a story that people pass on, but nobody knows if it is true", ru: "история, которую люди передают друг другу, но никто не знает, правда ли это", uz: "odamlar bir-biriga yetkazadigan, lekin rostligini hech kim bilmaydigan gap" }, tr: { ru: "слух", uz: "mish-mish" }, ex: "There's a rumour that our teacher is leaving.", exTr: { ru: "Ходит слух, что наш учитель уходит.", uz: "O‘qituvchimiz ketayotgani haqida mish-mish yuribdi." } },
          { w: "apparently", ipa: "/əˈpær.ənt.li/", pos: "adverb", def: { en: "used when you heard something but are not sure it is true", ru: "используется, когда вы что-то слышали, но не уверены, что это правда; говорят, похоже", uz: "biror narsani eshitganingizda, lekin rostligiga ishonchingiz komil bo‘lmaganda ishlatiladi" }, tr: { ru: "говорят, по-видимому", uz: "aytishlaricha, shekilli" }, ex: "Apparently, the exam is very easy this year.", exTr: { ru: "Говорят, экзамен в этом году очень лёгкий.", uz: "Aytishlaricha, bu yil imtihon juda oson ekan." } },
          { w: "according to", ipa: "/əˈkɔː.dɪŋ tuː/", pos: "preposition", def: { en: "as someone said or as written somewhere", ru: "как сказал кто-то или как написано где-то", uz: "kimdir aytganidek yoki biror joyda yozilganidek" }, tr: { ru: "по словам, согласно", uz: "…ning aytishicha, …ga ko‘ra" }, ex: "According to Aziz, the film is boring.", exTr: { ru: "По словам Азиза, фильм скучный.", uz: "Azizning aytishicha, film zerikarli ekan." } },
          { w: "guess what", ipa: "/ˌɡes ˈwɒt/", pos: "phrase", def: { en: "said before you tell someone surprising news", ru: "говорят перед тем, как сообщить удивительную новость", uz: "kutilmagan yangilik aytishdan oldin ishlatiladi" }, tr: { ru: "знаешь что?", uz: "bilasanmi nima?" }, ex: "Guess what? I got the job!", exTr: { ru: "Знаешь что? Меня взяли на работу!", uz: "Bilasanmi nima? Meni ishga olishdi!" } },
          { w: "no way", ipa: "/ˌnəʊ ˈweɪ/", pos: "phrase", def: { en: "an informal way to show great surprise", ru: "неформальный способ выразить сильное удивление", uz: "katta hayratni bildirishning norasmiy usuli" }, tr: { ru: "не может быть!", uz: "bo‘lishi mumkin emas!" }, ex: "\"Timur won the competition.\" \"No way!\"", exTr: { ru: "«Тимур выиграл соревнование». — «Не может быть!»", uz: "«Temur musobaqada g‘olib bo‘ldi». — «Bo‘lishi mumkin emas!»" } },
          { w: "keep something to yourself", ipa: "/ˌkiːp ˈsʌm.θɪŋ tə jɔːˈself/", pos: "phrase", def: { en: "to not tell other people about something", ru: "не рассказывать другим о чём-то", uz: "biror narsani boshqalarga aytmaslik" }, tr: { ru: "держать при себе", uz: "o‘zingda saqlamoq" }, ex: "Please keep this news to yourself.", exTr: { ru: "Пожалуйста, держи эту новость при себе.", uz: "Iltimos, bu yangilikni o‘zingda saqla." } },
          { w: "spread", ipa: "/spred/", pos: "verb", def: { en: "(of news or a rumour) to move quickly from person to person", ru: "(о новостях, слухах) быстро передаваться от человека к человеку", uz: "(yangilik, mish-mish haqida) odamdan odamga tez tarqalmoq" }, tr: { ru: "распространяться, распространять", uz: "tarqalmoq, tarqatmoq" }, ex: "The news spread quickly around the school.", exTr: { ru: "Новость быстро разнеслась по школе.", uz: "Yangilik maktab bo‘ylab tez tarqaldi." } },
          { w: "engaged", ipa: "/ɪnˈɡeɪdʒd/", pos: "adjective", def: { en: "having agreed to marry someone", ru: "договорившийся о свадьбе с кем-то; помолвленный", uz: "kimdir bilan turmush qurishga kelishib olgan; unashtirilgan" }, tr: { ru: "помолвлен(а)", uz: "unashtirilgan" }, ex: "My sister got engaged last month.", exTr: { ru: "Моя сестра обручилась в прошлом месяце.", uz: "Opam o‘tgan oy unashtirildi." } },
          { w: "reunion", ipa: "/ˌriːˈjuː.ni.ən/", pos: "noun", def: { en: "a meeting of people who have not seen each other for a long time, e.g. old classmates", ru: "встреча людей, которые давно не виделись, например бывших одноклассников", uz: "uzoq vaqt ko‘rishmagan odamlarning, masalan, sobiq sinfdoshlarning uchrashuvi" }, tr: { ru: "встреча (выпускников)", uz: "(bitiruvchilar) uchrashuvi" }, ex: "Our class reunion is in June.", exTr: { ru: "Встреча нашего класса будет в июне.", uz: "Sinfimiz uchrashuvi iyun oyida." } },
          { w: "retire", ipa: "/rɪˈtaɪə/", pos: "verb", def: { en: "to stop working because you are old", ru: "перестать работать из-за возраста; уйти на пенсию", uz: "yoshi tufayli ishlashni to‘xtatmoq; nafaqaga chiqmoq" }, tr: { ru: "уходить на пенсию", uz: "nafaqaga chiqmoq" }, ex: "My grandfather retired when he was sixty.", exTr: { ru: "Дедушка ушёл на пенсию в шестьдесят лет.", uz: "Bobom oltmish yoshida nafaqaga chiqdi." } },
        ],
      },
      {
        t: "listen",
        title: "News from the reunion",
        intro: {
          en: "Dilnoza missed her old class reunion. Her friend Anna tells her all the news. Listen and note who said what: Kamola, Timur, Sardor, Mrs Petrova and Olga.",
          ru: "Дильноза пропустила встречу своего бывшего класса. Её подруга Анна рассказывает ей все новости. Слушайте и отмечайте, кто что сказал: Камола, Тимур, Сардор, госпожа Петрова и Ольга.",
          uz: "Dilnoza eski sinfdoshlari uchrashuviga bora olmadi. Dugonasi Anna unga barcha yangiliklarni aytib beryapti. Tinglang va kim nima deganini qayd qiling: Kamola, Temur, Sardor, Petrova opa va Olga.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "Anna! How was the class reunion? I'm so sorry I missed it.", tr: { ru: "Анна! Как прошла встреча класса? Мне так жаль, что я её пропустила.", uz: "Anna! Sinf uchrashuvi qanday o‘tdi? Borolmaganimdan juda afsusdaman." } },
          { who: "Anna", voice: "f2", text: "It was great, and there's so much news! Guess what? Kamola told me she was moving to London in September.", tr: { ru: "Было здорово, и столько новостей! Знаешь что? Камола сказала мне, что в сентябре переезжает в Лондон.", uz: "Zo‘r o‘tdi, yangiliklar juda ko‘p! Bilasanmi nima? Kamola menga sentyabrda Londonga ko‘chib ketayotganini aytdi." } },
          { who: "Dilnoza", voice: "f", text: "London? Really? Why?", tr: { ru: "В Лондон? Правда? Зачем?", uz: "Londongami? Rostdanmi? Nega?" } },
          { who: "Anna", voice: "f2", text: "She said she had got a place at a university there. She's going to study medicine.", tr: { ru: "Она сказала, что поступила там в университет. Она будет изучать медицину.", uz: "U o‘sha yerdagi universitetga o‘qishga kirganini aytdi. U tibbiyotni o‘rganmoqchi." } },
          { who: "Dilnoza", voice: "f", text: "Wow, good for her! What about Timur? Was he there?", tr: { ru: "Ого, молодец! А Тимур? Он был там?", uz: "Voy, barakalla! Temur-chi? U ham bormidi?" } },
          { who: "Anna", voice: "f2", text: "Yes. He told everyone he had opened his own café in Samarkand. He asked if we would all come and visit.", tr: { ru: "Да. Он рассказал всем, что открыл своё кафе в Самарканде. Он спросил, приедем ли мы все к нему в гости.", uz: "Ha. U hammaga Samarqandda o‘z kafesini ochganini aytdi. Hammamiz borib ko‘ramizmi, deb so‘radi." } },
          { who: "Dilnoza", voice: "f", text: "I'd love to! And what about Aziz?", tr: { ru: "С удовольствием! А что насчёт Азиза?", uz: "Bajonidil! Aziz-chi?" } },
          { who: "Anna", voice: "f2", text: "Well, apparently Aziz is getting married! But he didn't tell me himself. Sardor said he had seen Aziz in a jewellery shop last week.", tr: { ru: "Ну, говорят, Азиз женится! Но сам он мне этого не говорил. Сардор сказал, что видел Азиза в ювелирном магазине на прошлой неделе.", uz: "Xo‘sh, aytishlaricha, Aziz uylanyapti! Lekin buni menga o‘zi aytmadi. Sardor o‘tgan hafta Azizni zargarlik do‘konida ko‘rganini aytdi." } },
          { who: "Dilnoza", voice: "f", text: "So it's just a rumour! Maybe he was buying a present for his mum.", tr: { ru: "Значит, это просто слух! Может, он покупал подарок маме.", uz: "Demak, bu shunchaki mish-mish! Balki u oyisiga sovg‘a olayotgandir." } },
          { who: "Anna", voice: "f2", text: "Maybe! Oh, and Mrs Petrova came too — our old English teacher. She said she was going to retire next year.", tr: { ru: "Может быть! Ах да, ещё пришла госпожа Петрова — наша бывшая учительница английского. Она сказала, что в следующем году уходит на пенсию.", uz: "Balki! Aytgancha, Petrova opa ham keldi — eski ingliz tili o‘qituvchimiz. U kelasi yili nafaqaga chiqmoqchi ekanini aytdi." } },
          { who: "Dilnoza", voice: "f", text: "Really? Did she ask about me?", tr: { ru: "Правда? Она спрашивала обо мне?", uz: "Rostdanmi? Men haqimda so‘radimi?" } },
          { who: "Anna", voice: "f2", text: "Yes, she asked me why you weren't there. I told her you were ill — well, you had a cold! She told me to say hello and asked you to send her an email.", tr: { ru: "Да, она спросила меня, почему тебя нет. Я сказала ей, что ты болеешь — ну, у тебя же была простуда! Она велела передать привет и попросила тебя написать ей письмо.", uz: "Ha, u mendan nega sen kelmaganingni so‘radi. Men unga kasal ekaningni aytdim — axir shamollagan eding-ku! U senga salom aytishimni so‘radi va unga elektron xat yuborishingni iltimos qildi." } },
          { who: "Dilnoza", voice: "f", text: "I will. Anything else?", tr: { ru: "Напишу. Что-нибудь ещё?", uz: "Yuboraman. Yana biror narsa bormi?" } },
          { who: "Anna", voice: "f2", text: "Just one thing. Olga said the next reunion would be in Bukhara. But keep it to yourself — it's still a secret!", tr: { ru: "Только одно. Ольга сказала, что следующая встреча будет в Бухаре. Но никому не говори — это пока секрет!", uz: "Faqat bitta narsa. Olga keyingi uchrashuv Buxoroda bo‘lishini aytdi. Lekin hech kimga aytma — bu hali sir!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Apparently that Aziz is getting married.", right: "Apparently, Aziz is getting married.",
            why: { en: "apparently is an adverb: it doesn't need that after it. Compare: I heard that…", ru: "apparently — наречие, после него не нужно that. Сравните: I heard that…", uz: "apparently — ravish, undan keyin that kerak emas. Solishtiring: I heard that…" },
          },
          {
            wrong: "According to me, the film is boring.", right: "In my opinion, the film is boring.",
            why: { en: "according to is for other people's words. For your own opinion, say in my opinion or I think.", ru: "according to используется для чужих слов. Для своего мнения говорите in my opinion или I think.", uz: "according to boshqalarning so‘zlari uchun ishlatiladi. O‘z fikringiz uchun in my opinion yoki I think deng." },
          },
          {
            wrong: "Kamola said she is moving to London last month.", right: "Last month Kamola said she was moving to London.",
            why: { en: "When the speaking happened in the past, move the tense back: was moving.", ru: "Если слова были сказаны в прошлом, сдвигайте время: was moving.", uz: "Gap o‘tmishda aytilgan bo‘lsa, zamonni suring: was moving." },
          },
          {
            wrong: "She asked me why weren't you there.", right: "She asked me why you weren't there.",
            why: { en: "Reported question: subject before verb — why you weren't there.", ru: "Косвенный вопрос: подлежащее перед глаголом — why you weren't there.", uz: "O‘zlashtirilgan savol: ega fe’ldan oldin — why you weren't there." },
          },
          {
            wrong: "Who said you that?", right: "Who told you that?",
            why: { en: "A person after the verb → tell: Who told you that?", ru: "После глагола человек → tell: Who told you that?", uz: "Fe’ldan keyin shaxs → tell: Who told you that?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e1", kind: "listen", instr: LISTEN,
          say: "Guess what? Kamola told me she was moving to London in September.",
          prompt: "Where is Kamola going?",
          options: ["London", "Samarkand", "Bukhara", "Moscow"], answer: 0,
          hint: { en: "Listen for a city after moving to.", ru: "Слушайте город после moving to.", uz: "moving to dan keyingi shaharga quloq soling." },
          why: { en: "Kamola told Anna she was moving to London in September.", ru: "Камола сказала Анне, что в сентябре переезжает в Лондон.", uz: "Kamola Annaga sentyabrda Londonga ko‘chib ketayotganini aytdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e2", kind: "listen", instr: LISTEN,
          say: "She said she had got a place at a university there. She's going to study medicine.",
          prompt: "Why is Kamola going there?",
          options: ["To study at a university", "To work in a hospital", "To get married"], answer: 0,
          wrong: { 1: { en: "She's going to study medicine — she isn't a doctor yet.", ru: "Она будет изучать медицину — она ещё не врач.", uz: "U tibbiyotni o‘rganmoqchi — u hali shifokor emas." } },
          hint: { en: "got a place at a university = she can study there.", ru: "got a place at a university = её приняли в университет.", uz: "got a place at a university = uni universitetga qabul qilishgan." },
          why: { en: "Her words: \"I've got a place at a university.\" She is going to study medicine.", ru: "Её слова: \"I've got a place at a university.\" Она будет изучать медицину.", uz: "Uning so‘zlari: \"I've got a place at a university.\" U tibbiyotni o‘rganmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e3", kind: "listen", instr: LISTEN,
          say: "He told everyone he had opened his own café in Samarkand. He asked if we would all come and visit.",
          prompt: "What has Timur done?",
          options: ["He has opened a café in Samarkand.", "He has moved to Samarkand to study.", "He has visited a café in Tashkent."], answer: 0,
          hint: { en: "had opened = \"I've opened\".", ru: "had opened = \"I've opened\".", uz: "had opened = \"I've opened\"." },
          why: { en: "Timur's words: \"I've opened my own café in Samarkand.\"", ru: "Слова Тимура: \"I've opened my own café in Samarkand.\"", uz: "Temurning so‘zlari: \"I've opened my own café in Samarkand.\"" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e4", kind: "listen", instr: LISTEN,
          say: "He told everyone he had opened his own café in Samarkand. He asked if we would all come and visit.",
          prompt: "What did Timur ask?",
          options: ["Whether they would visit his café", "Whether they could help him", "If they liked coffee"], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapga quloq soling." },
          why: { en: "His question was \"Will you all come and visit?\" → He asked if we would all come and visit.", ru: "Его вопрос: \"Will you all come and visit?\" → He asked if we would all come and visit.", uz: "Uning savoli: \"Will you all come and visit?\" → He asked if we would all come and visit." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e5", kind: "listen", instr: LISTEN,
          say: "Well, apparently Aziz is getting married! But he didn't tell me himself. Sardor said he had seen Aziz in a jewellery shop last week.",
          prompt: "Who said they had seen Aziz in a jewellery shop?",
          options: ["Sardor", "Aziz", "Anna", "Timur"], answer: 0,
          wrong: {
            1: { en: "Aziz didn't say anything himself.", ru: "Сам Азиз ничего не говорил.", uz: "Azizning o‘zi hech narsa demagan." },
            2: { en: "Anna is only passing on what Sardor said.", ru: "Анна только передаёт слова Сардора.", uz: "Anna faqat Sardorning gapini yetkazyapti." },
          },
          hint: { en: "Listen for the name before said.", ru: "Слушайте имя перед said.", uz: "said dan oldingi ismga quloq soling." },
          why: { en: "Sardor said he had seen Aziz in a jewellery shop.", ru: "Сардор сказал, что видел Азиза в ювелирном магазине.", uz: "Sardor Azizni zargarlik do‘konida ko‘rganini aytdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e6", kind: "listen", instr: LISTEN,
          say: "Well, apparently Aziz is getting married! But he didn't tell me himself.",
          prompt: "Is the news about Aziz certain?",
          options: ["No, it's only a rumour.", "Yes, Aziz told Anna.", "Yes, Aziz told everyone at the reunion."], answer: 0,
          wrong: { 1: { en: "Anna says: he didn't tell me himself.", ru: "Анна говорит: he didn't tell me himself.", uz: "Anna aytyapti: he didn't tell me himself." } },
          hint: { en: "What does apparently mean?", ru: "Что значит apparently?", uz: "apparently nimani anglatadi?" },
          why: { en: "apparently + he didn't tell me himself = Anna heard it from someone else; it may not be true.", ru: "apparently + he didn't tell me himself = Анна услышала это от других; возможно, это неправда.", uz: "apparently + he didn't tell me himself = Anna buni boshqalardan eshitgan; bu rost bo‘lmasligi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e7", kind: "listen", instr: LISTEN,
          say: "Yes, she asked me why you weren't there. I told her you were ill — well, you had a cold!",
          prompt: "What did Anna tell Mrs Petrova about Dilnoza?",
          options: ["That she was ill", "That she was in London", "That she was busy at work"], answer: 0,
          hint: { en: "I told her you were…", ru: "I told her you were…", uz: "I told her you were…" },
          why: { en: "Anna told Mrs Petrova that Dilnoza was ill — she had a cold.", ru: "Анна сказала госпоже Петровой, что Дильноза болеет — у неё была простуда.", uz: "Anna Petrova opaga Dilnoza kasal ekanini aytdi — u shamollagan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e8", kind: "match",
          instr: { en: "Who said what? Match the person with their original words.", ru: "Кто что сказал? Соедините человека с его словами.", uz: "Kim nima dedi? Odamni uning o‘z so‘zlari bilan moslang." },
          pairs: [
            { en: "Kamola", m: { en: "\"I'm moving to London.\"", ru: "«Я переезжаю в Лондон».", uz: "«Men Londonga ko‘chib ketyapman»." } },
            { en: "Timur", m: { en: "\"I've opened my own café.\"", ru: "«Я открыл своё кафе».", uz: "«Men o‘z kafemni ochdim»." } },
            { en: "Sardor", m: { en: "\"I saw Aziz in a jewellery shop.\"", ru: "«Я видел Азиза в ювелирном магазине».", uz: "«Men Azizni zargarlik do‘konida ko‘rdim»." } },
            { en: "Mrs Petrova", m: { en: "\"I'm going to retire next year.\"", ru: "«В следующем году я ухожу на пенсию».", uz: "«Kelasi yili nafaqaga chiqaman»." } },
            { en: "Olga", m: { en: "\"The next reunion will be in Bukhara.\"", ru: "«Следующая встреча будет в Бухаре».", uz: "«Keyingi uchrashuv Buxoroda bo‘ladi»." } },
          ],
          hint: { en: "Change the reported speech back into the person's own words.", ru: "Превратите косвенную речь обратно в слова самого человека.", uz: "O‘zlashtirma gapni yana odamning o‘z so‘zlariga aylantiring." },
          why: { en: "was moving → I'm moving; had opened → I've opened; had seen → I saw; was going to → I'm going to; would be → will be.", ru: "was moving → I'm moving; had opened → I've opened; had seen → I saw; was going to → I'm going to; would be → will be.", uz: "was moving → I'm moving; had opened → I've opened; had seen → I saw; was going to → I'm going to; would be → will be." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "What did Mrs Petrova do or say? Choose all the true sentences.",
          options: ["She said she was going to retire next year.", "She asked Anna why Dilnoza wasn't there.", "She asked Dilnoza to phone her.", "She said the next reunion would be in Bukhara."], answer: [0, 1],
          hint: { en: "She asked for an email, not a phone call. Who talked about Bukhara?", ru: "Она попросила письмо, а не звонок. Кто говорил о Бухаре?", uz: "U qo‘ng‘iroq emas, elektron xat so‘radi. Buxoro haqida kim gapirdi?" },
          why: { en: "1 and 2 are true. She asked Dilnoza to send an email (not phone), and Olga talked about Bukhara.", ru: "Верны 1 и 2. Она попросила Дильнозу написать письмо (а не позвонить), а о Бухаре говорила Ольга.", uz: "1 va 2 to‘g‘ri. U Dilnozadan elektron xat yuborishni so‘radi (qo‘ng‘iroq emas), Buxoro haqida esa Olga gapirdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e10", kind: "fill", instr: FILL_VERB,
          prompt: "Kamola: \"I'm moving to London.\" → Kamola said she ___ (be) moving to London.",
          answer: ["was"],
          tr: { ru: "Камола сказала, что переезжает в Лондон.", uz: "Kamola Londonga ko‘chib ketayotganini aytdi." },
          hint: { en: "am → ?", ru: "am → ?", uz: "am → ?" },
          why: { en: "am moving → was moving.", ru: "am moving → was moving.", uz: "am moving → was moving." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e11", kind: "fill",
          instr: { en: "Write one word to complete the report.", ru: "Впишите одно слово, чтобы закончить косвенную речь.", uz: "O‘zlashtirma gapni tugatish uchun bitta so‘z yozing." },
          prompt: "Olga: \"The next reunion will be in Bukhara.\" → Olga said the next reunion ___ be in Bukhara.",
          answer: ["would"],
          tr: { ru: "Ольга сказала, что следующая встреча будет в Бухаре.", uz: "Olga keyingi uchrashuv Buxoroda bo‘lishini aytdi." },
          hint: { en: "will → ?", ru: "will → ?", uz: "will → ?" },
          why: { en: "will → would: Olga said the next reunion would be in Bukhara.", ru: "will → would: Olga said the next reunion would be in Bukhara.", uz: "will → would: Olga said the next reunion would be in Bukhara." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e12", kind: "order", instr: ORDER,
          words: ["She", "asked", "me", "why", "you", "weren't", "there."],
          tr: { ru: "Она спросила меня, почему тебя не было.", uz: "U mendan nega sen yo‘q ekaningni so‘radi." },
          hint: { en: "why + subject + verb.", ru: "why + подлежащее + глагол.", uz: "why + ega + fe’l." },
          why: { en: "Mrs Petrova's question: \"Why isn't Dilnoza here?\" → She asked me why you weren't there.", ru: "Вопрос госпожи Петровой: \"Why isn't Dilnoza here?\" → She asked me why you weren't there.", uz: "Petrova opaning savoli: \"Why isn't Dilnoza here?\" → She asked me why you weren't there." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e13", kind: "mc", instr: CHOOSE,
          prompt: "Your friend says: \"Timur has opened a café in Samarkand!\" You are very surprised. You say:",
          options: ["No way!", "Keep it to yourself.", "Guess what?", "According to me."], answer: 0,
          hint: { en: "A reaction that shows surprise.", ru: "Реакция, которая показывает удивление.", uz: "Hayratni bildiradigan javob." },
          why: { en: "No way! shows strong surprise. Guess what? is for starting news; Keep it to yourself asks for a secret.", ru: "No way! выражает сильное удивление. Guess what? — чтобы начать новость; Keep it to yourself — просьба хранить секрет.", uz: "No way! kuchli hayratni bildiradi. Guess what? — yangilikni boshlash uchun; Keep it to yourself — sirni saqlashni so‘rash." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e14", kind: "dict", instr: DICT,
          say: "Apparently, Aziz is getting married.",
          answer: ["Apparently, Aziz is getting married.", "Apparently Aziz is getting married."],
          hint: { en: "Five words. Comma after apparently.", ru: "Пять слов. Запятая после apparently.", uz: "Besh so‘z. apparently dan keyin vergul." },
          why: { en: "Apparently = Anna heard it, but she isn't sure.", ru: "Apparently = Анна это слышала, но не уверена.", uz: "Apparently = Anna buni eshitgan, lekin ishonchi komil emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e15", kind: "dict", instr: DICT,
          say: "She told me to say hello to you.",
          answer: ["She told me to say hello to you."],
          hint: { en: "told me to + say hello to…", ru: "told me to + say hello to…", uz: "told me to + say hello to…" },
          why: { en: "Mrs Petrova's words: \"Say hello to Dilnoza.\" → She told me to say hello to you.", ru: "Слова госпожи Петровой: \"Say hello to Dilnoza.\" → She told me to say hello to you.", uz: "Petrova opaning so‘zlari: \"Say hello to Dilnoza.\" → She told me to say hello to you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gossip-listen-e16", kind: "dict", instr: DICT,
          say: "He asked if we would all come and visit.",
          answer: ["He asked if we would all come and visit.", "He asked if we'd all come and visit."],
          hint: { en: "asked if + we would…", ru: "asked if + we would…", uz: "asked if + we would…" },
          why: { en: "A reported yes/no question: if + subject + would.", ru: "Косвенный общий вопрос: if + подлежащее + would.", uz: "O‘zlashtirilgan ha/yo‘q savoli: if + ega + would." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Anna. Pass on the news from the reunion to Dilnoza. Read Anna's lines with energy — this is exciting news!",
          ru: "Ролевая игра: вы — Анна. Передайте Дильнозе новости со встречи. Читайте реплики Анны с энтузиазмом — новости ведь интересные!",
          uz: "Rolli o‘yin: siz Annasiz. Uchrashuvdagi yangiliklarni Dilnozaga yetkazing. Annaning gaplarini ishtiyoq bilan o‘qing — axir yangiliklar qiziq!",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "So, what's the news from the reunion?", tr: { ru: "Ну, какие новости со встречи?", uz: "Xo‘sh, uchrashuvdan qanday yangiliklar bor?" } },
          { who: "Anna", voice: "f2", text: "Guess what? Kamola told me she was moving to London!", tr: { ru: "Знаешь что? Камола сказала мне, что переезжает в Лондон!", uz: "Bilasanmi nima? Kamola menga Londonga ko‘chib ketayotganini aytdi!" } },
          { who: "Dilnoza", voice: "f", text: "No way! What about Timur?", tr: { ru: "Не может быть! А Тимур?", uz: "Bo‘lishi mumkin emas! Temur-chi?" } },
          { who: "Anna", voice: "f2", text: "He said he had opened a café, and he asked if we would visit.", tr: { ru: "Он сказал, что открыл кафе, и спросил, приедем ли мы в гости.", uz: "U kafe ochganini aytdi va borib ko‘ramizmi, deb so‘radi." } },
          { who: "Dilnoza", voice: "f", text: "And is it true that Aziz is getting married?", tr: { ru: "А правда, что Азиз женится?", uz: "Aziz uylanayotgani rostmi?" } },
          { who: "Anna", voice: "f2", text: "Apparently! But it's just a rumour, so keep it to yourself.", tr: { ru: "Говорят, да! Но это просто слух, так что никому не говори.", uz: "Aytishlaricha, ha! Lekin bu shunchaki mish-mish, shuning uchun hech kimga aytma." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a message (at least 100 words) to a friend who missed a party or a meeting. Pass on at least four pieces of news: say who said what. Use told, said, asked and apparently.",
          ru: "Напишите сообщение (не меньше 100 слов) другу, который пропустил вечеринку или встречу. Передайте минимум четыре новости: укажите, кто что сказал. Используйте told, said, asked и apparently.",
          uz: "Ziyofat yoki uchrashuvga bora olmagan do‘stingizga xabar yozing (kamida 100 so‘z). Kamida to‘rtta yangilikni yetkazing: kim nima deganini ayting. told, said, asked va apparently so‘zlarini ishlating.",
        },
        tips: [
          { en: "Say where each piece of news came from: Madina told me… / I heard from…", ru: "Указывайте источник каждой новости: Madina told me… / I heard from…", uz: "Har bir yangilik manbasini ayting: Madina told me… / I heard from…" },
          { en: "Use apparently for news you are not sure about.", ru: "Используйте apparently для новостей, в которых вы не уверены.", uz: "Ishonchingiz komil bo‘lmagan yangiliklar uchun apparently ishlating." },
          { en: "Report questions with asked if / whether.", ru: "Передавайте вопросы через asked if / whether.", uz: "Savollarni asked if / whether orqali yetkazing." },
        ],
        model: "Hi Sara! You missed a great party on Saturday, so here is all the news. First, Madina told me she had passed all her exams and was going to start university in Tashkent. Then Tom said he had bought a new car, but he didn't tell us what kind! Apparently, Olga and her husband are moving to a bigger flat next month. I heard it from her sister, so it's probably true. Kamola asked me if you were OK and told me to say hello to you. Oh, and Aziz said he wanted to organise a picnic next weekend. He asked whether you could come. Write back soon! Anna",
        modelTr: {
          ru: "Привет, Сара! Ты пропустила отличную вечеринку в субботу, так что вот все новости. Во-первых, Мадина сказала мне, что сдала все экзамены и собирается поступать в университет в Ташкенте. Потом Том сказал, что купил новую машину, но не сказал нам, какую! Говорят, Ольга с мужем в следующем месяце переезжают в квартиру побольше. Я слышала это от её сестры, так что, наверное, это правда. Камола спросила меня, всё ли у тебя в порядке, и попросила передать тебе привет. Ах да, Азиз сказал, что хочет устроить пикник в следующие выходные. Он спросил, сможешь ли ты прийти. Напиши скорее! Анна",
          uz: "Salom, Sara! Shanba kungi ajoyib ziyofatni o‘tkazib yubording, mana senga barcha yangiliklar. Birinchidan, Madina menga barcha imtihonlardan o‘tganini va Toshkentda universitetda o‘qishni boshlamoqchi ekanini aytdi. Keyin Tom yangi mashina sotib olganini aytdi, lekin qanaqaligini aytmadi! Aytishlaricha, Olga va eri kelasi oy kattaroq kvartiraga ko‘chib o‘tisharkan. Buni singlisidan eshitdim, demak, rost bo‘lsa kerak. Kamola mendan yaxshimisan, deb so‘radi va senga salom aytishimni iltimos qildi. Aytgancha, Aziz kelasi dam olish kunlari piknik uyushtirmoqchi ekanini aytdi. U sen kela olasanmi, deb so‘radi. Tezroq javob yoz! Anna",
        },
      },
    ],
    quiz: [
      {
        id: "b1-gossip-listen-q1", kind: "listen", instr: LISTEN,
        say: "According to Dilnoza, the new teacher is very strict, but Timur said he was really friendly.",
        prompt: "Who thinks the new teacher is friendly?",
        options: ["Timur", "Dilnoza", "Both of them"], answer: 0,
        hint: { en: "Two people, two different opinions.", ru: "Два человека — два разных мнения.", uz: "Ikki kishi — ikki xil fikr." },
        why: { en: "According to Dilnoza he is strict; Timur said he was friendly.", ru: "По словам Дильнозы, он строгий; Тимур сказал, что он дружелюбный.", uz: "Dilnozaning aytishicha, u qattiqqo‘l; Temur esa u samimiy ekanini aytdi." },
      },
      {
        id: "b1-gossip-listen-q2", kind: "listen", instr: LISTEN,
        say: "Olga asked me if I knew why the shop was closed, but I had no idea.",
        prompt: "What did Olga want to know?",
        options: ["Why the shop was closed", "When the shop opened", "Where the shop was"], answer: 0,
        hint: { en: "Listen after if I knew…", ru: "Слушайте после if I knew…", uz: "if I knew… dan keyingi qismga quloq soling." },
        why: { en: "Olga's question: \"Do you know why the shop is closed?\"", ru: "Вопрос Ольги: \"Do you know why the shop is closed?\"", uz: "Olganing savoli: \"Do you know why the shop is closed?\"" },
      },
      {
        id: "b1-gossip-listen-q3", kind: "mc", instr: CHOOSE,
        prompt: "\"___, the café is closing next month. But I'm not sure — I heard it from a neighbour.\"",
        options: ["Apparently", "According to me", "No way", "Keep it to yourself"], answer: 0,
        hint: { en: "You heard it, but you're not sure.", ru: "Вы это слышали, но не уверены.", uz: "Buni eshitgansiz, lekin ishonchingiz komil emas." },
        why: { en: "Apparently introduces news you heard from someone else.", ru: "Apparently вводит новость, которую вы услышали от других.", uz: "Apparently boshqalardan eshitgan yangilikni kiritadi." },
      },
      {
        id: "b1-gossip-listen-q4", kind: "fill", instr: FILL_VERB,
        prompt: "Sardor: \"I saw Aziz in a jewellery shop.\" → Sardor said he ___ (see) Aziz in a jewellery shop.",
        answer: ["had seen", "saw"],
        tr: { ru: "Сардор сказал, что видел Азиза в ювелирном магазине.", uz: "Sardor Azizni zargarlik do‘konida ko‘rganini aytdi." },
        hint: { en: "past simple → past perfect.", ru: "Past Simple → Past Perfect.", uz: "Past Simple → Past Perfect." },
        why: { en: "saw → had seen (in speech, saw is also possible).", ru: "saw → had seen (в разговоре возможно и saw).", uz: "saw → had seen (so‘zlashuvda saw ham bo‘ladi)." },
      },
      {
        id: "b1-gossip-listen-q5", kind: "dict", instr: DICT,
        say: "Kamola told me she was moving to London.",
        answer: ["Kamola told me she was moving to London.", "Kamola told me that she was moving to London."],
        hint: { en: "told me + was moving.", ru: "told me + was moving.", uz: "told me + was moving." },
        why: { en: "\"I'm moving to London.\" → Kamola told me she was moving to London.", ru: "\"I'm moving to London.\" → Kamola told me she was moving to London.", uz: "\"I'm moving to London.\" → Kamola told me she was moving to London." },
      },
    ],
  },
  {
    id: "b1-message-write", level: "b1", unit: "b1-u7", title: "Writing: passing on a message",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a clear note or short email that passes on what other people said: a phone message for a colleague or a summary of a meeting for a friend.",
      ru: "Вы научитесь писать понятную записку или короткое письмо, в котором передаётся, что сказали другие люди: телефонное сообщение для коллеги или краткий пересказ встречи для друга.",
      uz: "Siz boshqalarning gaplarini yetkazadigan aniq yozuv yoki qisqa elektron xat yozishni o‘rganasiz: hamkasb uchun telefon xabari yoki do‘st uchun uchrashuvning qisqacha mazmuni.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What makes a good message", ru: "Каким должно быть хорошее сообщение", uz: "Yaxshi xabar qanday bo‘ladi" },
        body: {
          en: "A message passes on information to someone who wasn't there. It must answer four questions: Who called or spoke (and when)? What did they say? What do they want? What does the reader need to do? Keep it short and clear, use reported speech, and put the action at the end so the reader doesn't miss it. A phone message for a colleague is neutral and polite; a summary for a friend can be informal.",
          ru: "Сообщение передаёт информацию тому, кого не было рядом. Оно должно отвечать на четыре вопроса: Кто звонил или говорил (и когда)? Что он сказал? Чего он хочет? Что нужно сделать читателю? Пишите коротко и ясно, используйте косвенную речь, а действие ставьте в конец, чтобы читатель его не пропустил. Телефонное сообщение для коллеги — нейтральное и вежливое; пересказ для друга может быть неформальным.",
          uz: "Xabar o‘sha yerda bo‘lmagan odamga ma’lumot yetkazadi. U to‘rtta savolga javob berishi kerak: Kim qo‘ng‘iroq qildi yoki gapirdi (va qachon)? U nima dedi? U nima istaydi? O‘quvchi nima qilishi kerak? Qisqa va aniq yozing, o‘zlashtirma gap ishlating, harakatni esa oxiriga qo‘ying — o‘quvchi uni o‘tkazib yubormasin. Hamkasb uchun telefon xabari neytral va xushmuomala bo‘ladi; do‘st uchun qisqacha mazmun norasmiy bo‘lishi mumkin.",
        },
        rules: [
          { en: "Open: Hi Sardor, / Dear Ms Rashidova, — say who it's for.", ru: "Начало: Hi Sardor, / Dear Ms Rashidova, — кому сообщение.", uz: "Boshlanish: Hi Sardor, / Dear Ms Rashidova, — xabar kimga." },
          { en: "Who and when: Mr Karimov from the bank called at about 11 while you were out.", ru: "Кто и когда: Mr Karimov from the bank called at about 11 while you were out.", uz: "Kim va qachon: Mr Karimov from the bank called at about 11 while you were out." },
          { en: "What they said: He said that your new card was ready.", ru: "Что сказал: He said that your new card was ready.", uz: "Nima dedi: He said that your new card was ready." },
          { en: "What they want: He asked you to call him back. / She wanted to know if…", ru: "Чего хочет: He asked you to call him back. / She wanted to know if…", uz: "Nima istaydi: He asked you to call him back. / She wanted to know if…" },
          { en: "Action and close: His number is on your desk. Thanks, Nigora / Kind regards,", ru: "Действие и завершение: His number is on your desk. Thanks, Nigora / Kind regards,", uz: "Harakat va yakun: His number is on your desk. Thanks, Nigora / Kind regards," },
        ],
        pattern: "Who called → what they said → what they want → what you need to do",
      },
      {
        t: "explain",
        head: { en: "Reporting verbs and their patterns", ru: "Глаголы для передачи речи и их конструкции", uz: "Gap yetkazish fe’llari va ularning qoliplari" },
        body: {
          en: "Don't write said in every sentence. Use different reporting verbs — but each one has its own pattern. Backshift works as usual, but in a message written on the same day, tomorrow and today don't change, and things that are still true can stay in the present (She said the office is closed on Monday).",
          ru: "Не пишите said в каждом предложении. Используйте разные глаголы, но у каждого своя конструкция. Сдвиг времён работает как обычно, но в сообщении, написанном в тот же день, tomorrow и today не меняются, а то, что всё ещё верно, можно оставить в настоящем времени (She said the office is closed on Monday).",
          uz: "Har bir gapda said yozmang. Turli fe’llarni ishlating — lekin har birining o‘z qolipi bor. Zamonlarni surish odatdagidek ishlaydi, lekin o‘sha kuni yozilgan xabarda tomorrow va today o‘zgarmaydi, hali ham to‘g‘ri bo‘lgan narsalar esa hozirgi zamonda qolishi mumkin (She said the office is closed on Monday).",
        },
        rules: [
          { en: "said / explained / mentioned + (that) + clause", ru: "said / explained / mentioned + (that) + придаточное", uz: "said / explained / mentioned + (that) + ergash gap" },
          { en: "told / reminded / warned + person + (that) + clause", ru: "told / reminded / warned + человек + (that) + придаточное", uz: "told / reminded / warned + shaxs + (that) + ergash gap" },
          { en: "asked / wanted to know + if / whether / wh- + subject + verb", ru: "asked / wanted to know + if / whether / вопросительное слово + подлежащее + глагол", uz: "asked / wanted to know + if / whether / so‘roq so‘zi + ega + fe’l" },
          { en: "asked / told / reminded + person + (not) to + verb", ru: "asked / told / reminded + человек + (not) to + глагол", uz: "asked / told / reminded + shaxs + (not) to + fe’l" },
          { en: "offered / promised + to + verb (no person): Timur offered to bring the projector.", ru: "offered / promised + to + глагол (без человека): Timur offered to bring the projector.", uz: "offered / promised + to + fe’l (shaxssiz): Timur offered to bring the projector." },
          { en: "Linking: also, but, so, because, then, after that, finally.", ru: "Связки: also, but, so, because, then, after that, finally.", uz: "Bog‘lovchilar: also, but, so, because, then, after that, finally." },
        ],
        pattern: "offered to · asked you to · wanted to know if · reminded you to · mentioned that",
      },
      {
        t: "examples",
        items: [
          { en: "Mr Karimov from the bank called while you were out.", tr: { ru: "Пока вас не было, звонил господин Каримов из банка.", uz: "Siz yo‘q paytingizda bankdan Karimov aka qo‘ng‘iroq qildi." }, hl: "called while you were out" },
          { en: "He said that your new card was ready.", tr: { ru: "Он сказал, что ваша новая карта готова.", uz: "U yangi kartangiz tayyor ekanini aytdi." }, hl: "He said that" },
          { en: "He asked you to call him back before five.", tr: { ru: "Он попросил вас перезвонить ему до пяти.", uz: "U sizdan soat beshgacha qayta qo‘ng‘iroq qilishingizni so‘radi." }, hl: "asked you to call him back" },
          { en: "She wanted to know if you could come to the meeting on Monday.", tr: { ru: "Она хотела знать, сможете ли вы прийти на встречу в понедельник.", uz: "U dushanba kungi yig‘ilishga kela olasizmi, shuni bilmoqchi edi." }, hl: "wanted to know if" },
          { en: "Aziz explained that the project was going to take longer than planned.", tr: { ru: "Азиз объяснил, что проект займёт больше времени, чем планировалось.", uz: "Aziz loyiha rejalashtirilganidan ko‘proq vaqt olishini tushuntirdi." }, hl: "explained that" },
          { en: "The manager reminded everyone to send their reports by Friday.", tr: { ru: "Менеджер напомнил всем отправить отчёты до пятницы.", uz: "Menejer hammaga hisobotlarni jumagacha yuborishni eslatdi." }, hl: "reminded everyone to send" },
          { en: "Olga mentioned that she had already booked the hall.", tr: { ru: "Ольга упомянула, что уже забронировала зал.", uz: "Olga zalni allaqachon band qilganini aytib o‘tdi." }, hl: "mentioned that" },
          { en: "Timur offered to bring the projector.", tr: { ru: "Тимур предложил принести проектор.", uz: "Temur proyektorni olib kelishni taklif qildi." }, hl: "offered to bring", note: { en: "offer + to + verb, with no person after offer.", ru: "offer + to + глагол, без человека после offer.", uz: "offer + to + fe’l, offer dan keyin shaxs yo‘q." } },
          { en: "She promised to email the details tonight.", tr: { ru: "Она пообещала прислать подробности сегодня вечером.", uz: "U tafsilotlarni bugun kechqurun elektron pochta orqali yuborishga va’da berdi." }, hl: "promised to email", note: { en: "Written the same day, so tonight doesn't change.", ru: "Написано в тот же день, поэтому tonight не меняется.", uz: "O‘sha kuni yozilgan, shuning uchun tonight o‘zgarmaydi." } },
          { en: "Please call her back as soon as possible.", tr: { ru: "Пожалуйста, перезвоните ей как можно скорее.", uz: "Iltimos, unga imkon qadar tezroq qayta qo‘ng‘iroq qiling." }, hl: "call her back" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "call back", ipa: "/ˌkɔːl ˈbæk/", pos: "phrasal verb", def: { en: "to phone someone who phoned you earlier", ru: "позвонить тому, кто звонил вам раньше; перезвонить", uz: "oldin sizga qo‘ng‘iroq qilgan odamga qo‘ng‘iroq qilmoq" }, tr: { ru: "перезвонить", uz: "qayta qo‘ng‘iroq qilmoq" }, ex: "Can you call me back in ten minutes?", exTr: { ru: "Можешь перезвонить мне через десять минут?", uz: "O‘n daqiqadan keyin menga qayta qo‘ng‘iroq qila olasanmi?" } },
          { w: "take a message", ipa: "/ˌteɪk ə ˈmes.ɪdʒ/", pos: "phrase", def: { en: "to write down information for someone who isn't there", ru: "записать информацию для человека, которого нет на месте", uz: "o‘sha yerda bo‘lmagan odam uchun ma’lumotni yozib olmoq" }, tr: { ru: "принять сообщение", uz: "xabarni yozib olmoq" }, ex: "She's in a meeting. Can I take a message?", exTr: { ru: "Она на совещании. Что-нибудь передать?", uz: "U yig‘ilishda. Biror narsa yetkazaymi?" } },
          { w: "leave a message", ipa: "/ˌliːv ə ˈmes.ɪdʒ/", pos: "phrase", def: { en: "to give information for someone who isn't there", ru: "оставить информацию для человека, которого нет на месте", uz: "o‘sha yerda bo‘lmagan odam uchun ma’lumot qoldirmoq" }, tr: { ru: "оставить сообщение", uz: "xabar qoldirmoq" }, ex: "Mr Karimov called and left a message for you.", exTr: { ru: "Звонил господин Каримов и оставил вам сообщение.", uz: "Karimov aka qo‘ng‘iroq qilib, sizga xabar qoldirdi." } },
          { w: "colleague", ipa: "/ˈkɒl.iːɡ/", pos: "noun", def: { en: "a person you work with", ru: "человек, с которым вы работаете", uz: "siz bilan birga ishlaydigan odam" }, tr: { ru: "коллега", uz: "hamkasb" }, ex: "I left a note on my colleague's desk.", exTr: { ru: "Я оставил записку на столе коллеги.", uz: "Hamkasbimning stoliga yozuv qoldirdim." } },
          { w: "urgent", ipa: "/ˈɜː.dʒənt/", pos: "adjective", def: { en: "very important and needing action quickly", ru: "очень важный и требующий быстрых действий", uz: "juda muhim va tez harakat talab qiladigan" }, tr: { ru: "срочный", uz: "shoshilinch" }, ex: "She said it was urgent.", exTr: { ru: "Она сказала, что это срочно.", uz: "U bu shoshilinch ekanini aytdi." } },
          { w: "deadline", ipa: "/ˈded.laɪn/", pos: "noun", def: { en: "the time or day by which you must finish something", ru: "время или день, к которому нужно что-то закончить; крайний срок", uz: "biror narsani tugatish kerak bo‘lgan vaqt yoki kun" }, tr: { ru: "крайний срок, дедлайн", uz: "muddat, oxirgi muddat" }, ex: "The deadline for the report is Friday.", exTr: { ru: "Крайний срок сдачи отчёта — пятница.", uz: "Hisobotning oxirgi muddati — juma." } },
          { w: "postpone", ipa: "/pəʊstˈpəʊn/", pos: "verb", def: { en: "to move an event to a later time", ru: "перенести событие на более позднее время; отложить", uz: "tadbirni keyinroq vaqtga ko‘chirmoq" }, tr: { ru: "откладывать, переносить", uz: "kechiktirmoq, ko‘chirmoq" }, ex: "They postponed the meeting until Thursday.", exTr: { ru: "Они перенесли встречу на четверг.", uz: "Ular yig‘ilishni payshanbaga ko‘chirishdi." } },
          { w: "confirm", ipa: "/kənˈfɜːm/", pos: "verb", def: { en: "to say that something is certain or correct", ru: "сказать, что что-то точно или верно; подтверждать", uz: "biror narsa aniq yoki to‘g‘ri ekanini aytmoq" }, tr: { ru: "подтверждать", uz: "tasdiqlamoq" }, ex: "Please confirm the booking by email.", exTr: { ru: "Пожалуйста, подтвердите бронь по электронной почте.", uz: "Iltimos, bronni elektron pochta orqali tasdiqlang." } },
          { w: "offer", ipa: "/ˈɒf.ə/", pos: "verb", def: { en: "to say that you are happy to do something for someone", ru: "сказать, что вы готовы что-то сделать для кого-то; предлагать", uz: "kimdir uchun biror narsa qilishga tayyor ekaningizni aytmoq" }, tr: { ru: "предлагать (сделать)", uz: "taklif qilmoq (qilishni)" }, ex: "Dilnoza offered to organise the music.", exTr: { ru: "Дильноза предложила взять на себя музыку.", uz: "Dilnoza musiqani tashkil qilishni taklif qildi." } },
          { w: "summary", ipa: "/ˈsʌm.ər.i/", pos: "noun", def: { en: "a short text that gives only the main points", ru: "короткий текст, в котором только главное; краткое изложение", uz: "faqat asosiy fikrlarni beradigan qisqa matn" }, tr: { ru: "краткое изложение, резюме", uz: "qisqacha mazmun" }, ex: "Here's a quick summary of the meeting.", exTr: { ru: "Вот краткий пересказ встречи.", uz: "Mana yig‘ilishning qisqacha mazmuni." } },
          { w: "as soon as possible", ipa: "/əz ˌsuːn əz ˈpɒs.ə.bəl/", pos: "phrase", def: { en: "as quickly as you can", ru: "так быстро, как только можете", uz: "imkon qadar tez" }, tr: { ru: "как можно скорее", uz: "imkon qadar tezroq" }, ex: "Please reply as soon as possible.", exTr: { ru: "Пожалуйста, ответьте как можно скорее.", uz: "Iltimos, imkon qadar tezroq javob bering." } },
          { w: "while you were out", ipa: "/ˌwaɪl ju wər ˈaʊt/", pos: "phrase", def: { en: "when you were not in the office or at home", ru: "когда вас не было в офисе или дома", uz: "siz ofisda yoki uyda bo‘lmagan paytda" }, tr: { ru: "пока вас не было", uz: "siz yo‘q paytingizda" }, ex: "Your sister called while you were out.", exTr: { ru: "Пока тебя не было, звонила твоя сестра.", uz: "Sen yo‘q paytingda opang qo‘ng‘iroq qildi." } },
        ],
      },
      {
        t: "reading",
        title: "Model 1: a phone message for a colleague",
        text: "Sardor,\n\nMrs Rashidova from Silk Road Travel called at about 11:30 while you were at lunch. She said that the hotel in Samarkand was fully booked for our dates, so she had found another one near Registan Square. She explained that it was a little more expensive, but breakfast was included. She wanted to know if we were happy with the new hotel and whether we still needed a guide for the second day.\n\nShe also mentioned that the train tickets were ready and promised to send them by email tomorrow morning.\n\nShe asked you to call her back before 4 p.m. today, because she has to confirm the booking this evening. Her number is on the yellow card on your desk.\n\nThanks,\nNigora",
        tr: {
          ru: "Сардор,\n\nГоспожа Рашидова из Silk Road Travel звонила около 11:30, пока ты был на обеде. Она сказала, что отель в Самарканде на наши даты полностью забронирован, поэтому она нашла другой — рядом с площадью Регистан. Она объяснила, что он немного дороже, но завтрак включён. Она хотела знать, устраивает ли нас новый отель и нужен ли нам ещё гид на второй день.\n\nЕщё она упомянула, что билеты на поезд готовы, и пообещала отправить их по электронной почте завтра утром.\n\nОна попросила тебя перезвонить ей до 16:00 сегодня, потому что ей нужно подтвердить бронь сегодня вечером. Её номер — на жёлтой карточке на твоём столе.\n\nСпасибо,\nНигора",
          uz: "Sardor,\n\nSilk Road Travel kompaniyasidan Rashidova opa soat 11:30 larda, sen tushlikda bo‘lgan paytingda qo‘ng‘iroq qildi. U Samarqanddagi mehmonxona bizning sanalarimizga to‘liq band ekanini, shuning uchun Registon maydoni yaqinidan boshqasini topganini aytdi. U yangi mehmonxona biroz qimmatroq, lekin nonushta narxga kirishini tushuntirdi. U yangi mehmonxona bizga ma’qulmi va ikkinchi kun uchun gid hali ham kerakmi, shuni bilmoqchi edi.\n\nU yana poyezd chiptalari tayyor ekanini aytib o‘tdi va ularni ertaga ertalab elektron pochta orqali yuborishga va’da berdi.\n\nU sendan bugun soat 16:00 gacha qayta qo‘ng‘iroq qilishingni so‘radi, chunki bronni bugun kechqurun tasdiqlashi kerak. Uning raqami stolingdagi sariq kartochkada.\n\nRahmat,\nNigora",
        },
        note: {
          en: "Look at the order: who and when → what she said → what she wants → action at the end. Nigora writes on the same day, so tomorrow and today don't change, and \"she has to confirm\" stays in the present because it is still true.",
          ru: "Обратите внимание на порядок: кто и когда → что сказала → чего хочет → действие в конце. Нигора пишет в тот же день, поэтому tomorrow и today не меняются, а \"she has to confirm\" остаётся в настоящем, потому что это всё ещё так.",
          uz: "Tartibga e’tibor bering: kim va qachon → nima dedi → nima istaydi → oxirida harakat. Nigora o‘sha kuni yozyapti, shuning uchun tomorrow va today o‘zgarmaydi, \"she has to confirm\" esa hozirgi zamonda qoladi, chunki bu hali ham to‘g‘ri.",
        },
      },
      {
        t: "reading",
        title: "Model 2: a meeting summary for a friend",
        text: "Hi Anna,\n\nSorry you couldn't come to the English club meeting yesterday — here's a quick summary.\n\nFirst, Mr Rakhimov told us that the end-of-year party would be on 20 May, not 13 May, because the hall was busy. He asked everyone to prepare a short performance in English: a song, a poem or a sketch. Dilnoza offered to organise the music, and Timur promised to make the posters.\n\nThen we talked about the trip to Bukhara. Mr Rakhimov said the bus was going to cost a bit more this year, and he wanted to know how many people were definitely coming. He reminded us to bring our passports to school next week, because the hotel needs them.\n\nFinally, Olga asked if you could help her with the cakes. She said you made the best honey cake in the club!\n\nCan you let me know by Friday if you're coming to Bukhara?\n\nSee you soon,\nMadina",
        tr: {
          ru: "Привет, Анна!\n\nЖаль, что ты не смогла прийти вчера на встречу английского клуба, — вот краткий пересказ.\n\nСначала господин Рахимов сказал нам, что праздник в конце года будет 20 мая, а не 13 мая, потому что зал занят. Он попросил всех подготовить короткое выступление на английском: песню, стихотворение или сценку. Дильноза предложила взять на себя музыку, а Тимур пообещал сделать плакаты.\n\nПотом мы обсудили поездку в Бухару. Господин Рахимов сказал, что автобус в этом году будет стоить немного дороже, и хотел узнать, сколько человек точно едет. Он напомнил нам принести паспорта в школу на следующей неделе, потому что они нужны отелю.\n\nИ наконец, Ольга спросила, сможешь ли ты помочь ей с тортами. Она сказала, что ты печёшь лучший медовик в клубе!\n\nСообщи мне до пятницы, поедешь ли ты в Бухару.\n\nДо встречи,\nМадина",
          uz: "Salom, Anna!\n\nKecha ingliz tili klubi yig‘ilishiga kela olmaganing achinarli — mana qisqacha mazmuni.\n\nAvval Rahimov domla bizga yil oxiridagi bayram 13-may emas, 20-mayda bo‘lishini aytdi, chunki zal band ekan. U hammadan ingliz tilida qisqa chiqish tayyorlashni so‘radi: qo‘shiq, she’r yoki sahna ko‘rinishi. Dilnoza musiqani tashkil qilishni taklif qildi, Temur esa plakatlar tayyorlashga va’da berdi.\n\nKeyin Buxoroga sayohat haqida gaplashdik. Rahimov domla bu yil avtobus biroz qimmatroq bo‘lishini aytdi va aniq necha kishi borishini bilmoqchi bo‘ldi. U bizga keyingi hafta pasportlarimizni maktabga olib kelishni eslatdi, chunki ular mehmonxonaga kerak.\n\nVa nihoyat, Olga sen unga tortlar bilan yordam bera olasanmi, deb so‘radi. U klubdagi eng zo‘r asalli tortni sen pishirishingni aytdi!\n\nBuxoroga borasanmi-yo‘qmi, jumagacha xabar ber.\n\nKo‘rishguncha,\nMadina",
        },
        note: {
          en: "Madina writes informally (Hi Anna, See you soon), groups the news by topic (party → trip → cakes) and ends with a clear question for Anna.",
          ru: "Мадина пишет неформально (Hi Anna, See you soon), группирует новости по темам (праздник → поездка → торты) и заканчивает чётким вопросом к Анне.",
          uz: "Madina norasmiy yozadi (Hi Anna, See you soon), yangiliklarni mavzular bo‘yicha guruhlaydi (bayram → sayohat → tortlar) va Annaga aniq savol bilan yakunlaydi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She said you to call her back.", right: "She asked you to call her back.",
            why: { en: "say can't take a person + to. Use asked / told + person + to.", ru: "После say не может стоять человек + to. Используйте asked / told + человек + to.", uz: "say dan keyin shaxs + to kelmaydi. asked / told + shaxs + to ishlating." },
          },
          {
            wrong: "He wanted to know when will the documents be ready.", right: "He wanted to know when the documents would be ready.",
            why: { en: "Reported question: statement order (the documents would be), no question order.", ru: "Косвенный вопрос: прямой порядок слов (the documents would be), без вопросительного порядка.", uz: "O‘zlashtirilgan savol: darak gap tartibi (the documents would be), so‘roq tartibisiz." },
          },
          {
            wrong: "She asked if can you come on Monday.", right: "She asked if you could come on Monday.",
            why: { en: "After if: subject + verb (you could), not can you.", ru: "После if: подлежащее + глагол (you could), а не can you.", uz: "if dan keyin: ega + fe’l (you could), can you emas." },
          },
          {
            wrong: "He reminded to send the report.", right: "He reminded you to send the report.",
            why: { en: "remind needs a person: reminded you / us / everyone to…", ru: "После remind нужен человек: reminded you / us / everyone to…", uz: "remind dan keyin shaxs kerak: reminded you / us / everyone to…" },
          },
          {
            wrong: "Timur offered me to bring the projector.", right: "Timur offered to bring the projector.",
            why: { en: "offer + to + verb, with no person in between.", ru: "offer + to + глагол, без человека посередине.", uz: "offer + to + fe’l, o‘rtada shaxs bo‘lmaydi." },
          },
          {
            wrong: "Please call back her as soon as possible.", right: "Please call her back as soon as possible.",
            why: { en: "With a pronoun, put it between call and back: call her back.", ru: "Местоимение ставится между call и back: call her back.", uz: "Olmosh call va back orasiga qo‘yiladi: call her back." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e1", kind: "mc",
          instr: { en: "Read Model 1 and choose the correct answer.", ru: "Прочитайте образец 1 и выберите правильный ответ.", uz: "1-namunani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Mrs Rashidova call?",
          options: ["The first hotel was full, so she found another one.", "The train was cancelled.", "She wanted to cancel the whole trip."], answer: 0,
          hint: { en: "Look at the second sentence of the message.", ru: "Посмотрите на второе предложение сообщения.", uz: "Xabarning ikkinchi gapiga qarang." },
          why: { en: "She said that the hotel was fully booked, so she had found another one near Registan Square.", ru: "Она сказала, что отель полностью забронирован, поэтому она нашла другой рядом с Регистаном.", uz: "U mehmonxona to‘liq band ekanini, shuning uchun Registon yaqinidan boshqasini topganini aytdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e2", kind: "mc",
          instr: { en: "Read Model 1 and choose the correct answer.", ru: "Прочитайте образец 1 и выберите правильный ответ.", uz: "1-namunani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Sardor need to do?",
          options: ["Call Mrs Rashidova back before 4 p.m.", "Send the train tickets by email", "Book a guide for the second day"], answer: 0,
          wrong: { 1: { en: "Mrs Rashidova will send the tickets — not Sardor.", ru: "Билеты отправит госпожа Рашидова, а не Сардор.", uz: "Chiptalarni Sardor emas, Rashidova opa yuboradi." } },
          hint: { en: "The action is at the end of the message.", ru: "Действие — в конце сообщения.", uz: "Harakat xabarning oxirida." },
          why: { en: "She asked you to call her back before 4 p.m. today.", ru: "She asked you to call her back before 4 p.m. today.", uz: "She asked you to call her back before 4 p.m. today." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e3", kind: "multi",
          instr: { en: "Read Model 2. Choose all the true sentences.", ru: "Прочитайте образец 2. Выберите все верные предложения.", uz: "2-namunani o‘qing. Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["The party is on 20 May.", "Dilnoza is going to organise the music.", "Timur offered to make the cakes.", "Students must bring their passports next week.", "The bus is cheaper this year."], answer: [0, 1, 3],
          hint: { en: "Check who offered and promised what.", ru: "Проверьте, кто что предложил и пообещал.", uz: "Kim nimani taklif qilgani va va’da berganini tekshiring." },
          why: { en: "1, 2 and 4 are true. Timur promised to make the posters (Olga needs help with the cakes), and the bus will cost a bit more.", ru: "Верны 1, 2 и 4. Тимур пообещал сделать плакаты (с тортами нужна помощь Ольге), а автобус будет стоить немного дороже.", uz: "1, 2 va 4 to‘g‘ri. Temur plakatlar tayyorlashga va’da berdi (tortlar bo‘yicha Olgaga yordam kerak), avtobus esa biroz qimmatroq bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e4", kind: "match",
          instr: { en: "Match the reporting verb with the rest of the sentence.", ru: "Соедините глагол с продолжением предложения.", uz: "Kirituvchi fe’lni gapning davomi bilan moslang." },
          pairs: [
            { en: "Timur offered", m: { en: "…to bring the projector.", ru: "…принести проектор.", uz: "…proyektorni olib kelishni." } },
            { en: "He reminded", m: { en: "…us to bring our passports.", ru: "…нам принести паспорта.", uz: "…bizga pasportlarni olib kelishni." } },
            { en: "She explained", m: { en: "…that the hotel was full.", ru: "…что отель полон.", uz: "…mehmonxona to‘la ekanini." } },
            { en: "She wanted to know", m: { en: "…if we were happy with it.", ru: "…довольны ли мы.", uz: "…biz mamnunmizmi-yo‘qmi." } },
            { en: "Our teacher warned", m: { en: "…us not to be late.", ru: "…нас не опаздывать.", uz: "…bizni kechikmaslikka." } },
          ],
          hint: { en: "offer + to; remind / warn + person + to; explain + that; want to know + if.", ru: "offer + to; remind / warn + человек + to; explain + that; want to know + if.", uz: "offer + to; remind / warn + shaxs + to; explain + that; want to know + if." },
          why: { en: "Each verb has its own pattern — learn the verb together with what comes after it.", ru: "У каждого глагола своя конструкция — запоминайте глагол вместе с тем, что идёт после него.", uz: "Har bir fe’lning o‘z qolipi bor — fe’lni undan keyin keladigan qism bilan birga yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e5", kind: "fill",
          instr: { en: "Complete the message. Write one word.", ru: "Дополните сообщение. Впишите одно слово.", uz: "Xabarni to‘ldiring. Bitta so‘z yozing." },
          prompt: "Mr Karimov: \"Please call me back.\" → Mr Karimov asked you to ___ him back.",
          answer: ["call", "phone", "ring"],
          tr: { ru: "Господин Каримов попросил вас перезвонить ему.", uz: "Karimov aka sizdan unga qayta qo‘ng‘iroq qilishingizni so‘radi." },
          hint: { en: "A phrasal verb: ___ someone back.", ru: "Фразовый глагол: ___ someone back.", uz: "Frazali fe’l: ___ someone back." },
          why: { en: "call someone back = phone them again: asked you to call him back.", ru: "call someone back = перезвонить: asked you to call him back.", uz: "call someone back = qayta qo‘ng‘iroq qilmoq: asked you to call him back." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e6", kind: "fill",
          instr: { en: "Complete the message. Write one word.", ru: "Дополните сообщение. Впишите одно слово.", uz: "Xabarni to‘ldiring. Bitta so‘z yozing." },
          prompt: "Ms Rashidova: \"Can you come at ten?\" → She wanted to know if you ___ come at ten.",
          answer: ["could"],
          tr: { ru: "Она хотела знать, сможете ли вы прийти в десять.", uz: "U soat o‘nda kela olasizmi, shuni bilmoqchi edi." },
          hint: { en: "can → ?", ru: "can → ?", uz: "can → ?" },
          why: { en: "can → could, in statement order: if you could come.", ru: "can → could, с прямым порядком: if you could come.", uz: "can → could, darak tartibida: if you could come." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e7", kind: "fill",
          instr: { en: "Complete the message. Write two words.", ru: "Дополните сообщение. Впишите два слова.", uz: "Xabarni to‘ldiring. Ikki so‘z yozing." },
          prompt: "Timur: \"I'll bring the projector.\" → Timur offered ___ the projector.",
          answer: ["to bring"],
          tr: { ru: "Тимур предложил принести проектор.", uz: "Temur proyektorni olib kelishni taklif qildi." },
          hint: { en: "offer + to + verb.", ru: "offer + to + глагол.", uz: "offer + to + fe’l." },
          why: { en: "offer + to + base verb: Timur offered to bring the projector.", ru: "offer + to + начальная форма: Timur offered to bring the projector.", uz: "offer + to + fe’lning asosiy shakli: Timur offered to bring the projector." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e8", kind: "fill",
          instr: { en: "Complete the message. Write one word.", ru: "Дополните сообщение. Впишите одно слово.", uz: "Xabarni to‘ldiring. Bitta so‘z yozing." },
          prompt: "Mr Rakhimov: \"Don't forget your passports!\" → He reminded us ___ bring our passports.",
          answer: ["to"],
          tr: { ru: "Он напомнил нам принести паспорта.", uz: "U bizga pasportlarimizni olib kelishni eslatdi." },
          hint: { en: "remind + person + ___ + verb.", ru: "remind + человек + ___ + глагол.", uz: "remind + shaxs + ___ + fe’l." },
          why: { en: "remind someone to do something: He reminded us to bring our passports.", ru: "remind someone to do something: He reminded us to bring our passports.", uz: "remind someone to do something: He reminded us to bring our passports." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e9", kind: "order", instr: ORDER,
          words: ["She", "wanted", "to", "know", "if", "you", "were", "free."],
          tr: { ru: "Она хотела знать, свободны ли вы.", uz: "U siz bo‘shmisiz, shuni bilmoqchi edi." },
          hint: { en: "wanted to know + if + subject + verb.", ru: "wanted to know + if + подлежащее + глагол.", uz: "wanted to know + if + ega + fe’l." },
          why: { en: "\"Are you free?\" → She wanted to know if you were free.", ru: "\"Are you free?\" → She wanted to know if you were free.", uz: "\"Are you free?\" → She wanted to know if you were free." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e10", kind: "order", instr: ORDER,
          words: ["Dilnoza", "offered", "to", "organise", "the", "music."],
          extra: ["me"],
          tr: { ru: "Дильноза предложила взять на себя музыку.", uz: "Dilnoza musiqani tashkil qilishni taklif qildi." },
          hint: { en: "One word is extra. offer + to + verb.", ru: "Одно слово лишнее. offer + to + глагол.", uz: "Bitta so‘z ortiqcha. offer + to + fe’l." },
          why: { en: "offer takes to + verb with no person: Dilnoza offered to organise the music.", ru: "После offer идёт to + глагол без человека: Dilnoza offered to organise the music.", uz: "offer dan keyin shaxssiz to + fe’l keladi: Dilnoza offered to organise the music." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e11", kind: "fix", instr: FIX,
          sentence: "She said you to call her back before four.", at: 1, answer: ["asked", "told"],
          hint: { en: "Which verbs take a person + to?", ru: "Какие глаголы сочетаются с человек + to?", uz: "Qaysi fe’llar shaxs + to bilan ishlatiladi?" },
          why: { en: "She asked (told) you to call her back before four.", ru: "She asked (told) you to call her back before four.", uz: "She asked (told) you to call her back before four." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e12", kind: "fix", instr: FIX,
          sentence: "She wanted to know whether we was happy with the hotel.", at: 6, answer: ["were"],
          hint: { en: "we + ?", ru: "we + ?", uz: "we + ?" },
          why: { en: "we were: She wanted to know whether we were happy with the hotel.", ru: "we were: She wanted to know whether we were happy with the hotel.", uz: "we were: She wanted to know whether we were happy with the hotel." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e13", kind: "fix", instr: FIX,
          sentence: "Dilnoza offered to organising the music.", at: 3, answer: ["organise", "organize"],
          hint: { en: "to + which form of the verb?", ru: "to + какая форма глагола?", uz: "to + fe’lning qaysi shakli?" },
          why: { en: "After to use the base verb: offered to organise.", ru: "После to — начальная форма глагола: offered to organise.", uz: "to dan keyin fe’lning asosiy shakli: offered to organise." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e14", kind: "mc",
          instr: { en: "Choose the best first sentence for a phone message.", ru: "Выберите лучшее первое предложение для телефонного сообщения.", uz: "Telefon xabari uchun eng yaxshi birinchi gapni tanlang." },
          prompt: "You are writing a note for your colleague Jasur.",
          options: ["Mr Karimov from the bank called at about 11 while you were out.", "Hello, how are you? I hope you and your family are well.", "Someone called you today."], answer: 0,
          wrong: {
            1: { en: "Too long and not useful in a short note. Start with the information.", ru: "Слишком длинно и бесполезно для короткой записки. Начните с информации.", uz: "Qisqa yozuv uchun juda uzun va foydasiz. Ma’lumotdan boshlang." },
            2: { en: "Who called? When? A message must be clear.", ru: "Кто звонил? Когда? Сообщение должно быть понятным.", uz: "Kim qo‘ng‘iroq qildi? Qachon? Xabar aniq bo‘lishi kerak." },
          },
          hint: { en: "Who and when.", ru: "Кто и когда.", uz: "Kim va qachon." },
          why: { en: "A good message starts with who called and when.", ru: "Хорошее сообщение начинается с того, кто звонил и когда.", uz: "Yaxshi xabar kim va qachon qo‘ng‘iroq qilgani bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e15", kind: "listen",
          instr: { en: "Listen to the voicemail and choose the best written message.", ru: "Прослушайте голосовое сообщение и выберите лучшую записку.", uz: "Ovozli xabarni tinglang va eng yaxshi yozma xabarni tanlang." },
          say: "Hello, this is Olga from the dentist's. Your appointment on Thursday is cancelled. Could you call us back to choose a new time?",
          prompt: "Which message is correct?",
          options: [
            "Olga from the dentist's called. She said your Thursday appointment was cancelled and asked you to call back.",
            "Olga from the dentist's called. She said your appointment was on Thursday and asked you to come early.",
            "Olga from the dentist's called. She asked if you wanted to cancel your appointment.",
          ], answer: 0,
          hint: { en: "Two pieces of information: what happened, and what you need to do.", ru: "Две части информации: что случилось и что нужно сделать.", uz: "Ikki ma’lumot: nima bo‘ldi va nima qilish kerak." },
          why: { en: "The appointment is cancelled (said … was cancelled) and Olga wants a call (asked you to call back).", ru: "Приём отменён (said … was cancelled), и Ольга просит перезвонить (asked you to call back).", uz: "Qabul bekor qilingan (said … was cancelled) va Olga qayta qo‘ng‘iroq qilishni so‘rayapti (asked you to call back)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e16", kind: "dict", instr: DICT,
          say: "She asked you to call her back before four.",
          answer: ["She asked you to call her back before four.", "She asked you to call her back before 4."],
          hint: { en: "asked you to + call her back.", ru: "asked you to + call her back.", uz: "asked you to + call her back." },
          why: { en: "asked + person + to + verb, and the pronoun between call and back.", ru: "asked + человек + to + глагол, местоимение между call и back.", uz: "asked + shaxs + to + fe’l, olmosh call va back orasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-message-write-e17", kind: "dict", instr: DICT,
          say: "He wanted to know if you were free on Monday.",
          answer: ["He wanted to know if you were free on Monday."],
          hint: { en: "wanted to know if + you were…", ru: "wanted to know if + you were…", uz: "wanted to know if + you were…" },
          why: { en: "\"Are you free on Monday?\" → He wanted to know if you were free on Monday.", ru: "\"Are you free on Monday?\" → He wanted to know if you were free on Monday.", uz: "\"Are you free on Monday?\" → He wanted to know if you were free on Monday." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you work in an office. Mrs Rashidova calls for your colleague Sardor, who is out. Read your part: take the message and check the details.",
          ru: "Ролевая игра: вы работаете в офисе. Госпожа Рашидова звонит вашему коллеге Сардору, которого нет на месте. Прочитайте свою роль: примите сообщение и уточните детали.",
          uz: "Rolli o‘yin: siz ofisda ishlaysiz. Rashidova opa hamkasbingiz Sardorga qo‘ng‘iroq qilyapti, u esa joyida yo‘q. O‘z rolingizni o‘qing: xabarni yozib oling va tafsilotlarni aniqlang.",
        },
        lines: [
          { who: "Mrs Rashidova", voice: "f", text: "Hello, can I speak to Sardor, please?", tr: { ru: "Здравствуйте, можно поговорить с Сардором?", uz: "Assalomu alaykum, Sardor bilan gaplashsam bo‘ladimi?" } },
          { who: "You", voice: "m", text: "I'm sorry, he's at lunch. Can I take a message?", tr: { ru: "Извините, он на обеде. Что-нибудь передать?", uz: "Kechirasiz, u tushlikda. Biror narsa yetkazaymi?" } },
          { who: "Mrs Rashidova", voice: "f", text: "Yes, please. The hotel is full, but I've found another one. Can he call me back before four?", tr: { ru: "Да, пожалуйста. Отель занят, но я нашла другой. Может он перезвонить мне до четырёх?", uz: "Ha, iltimos. Mehmonxona band, lekin boshqasini topdim. U menga to‘rtgacha qayta qo‘ng‘iroq qila oladimi?" } },
          { who: "You", voice: "m", text: "Of course. So the hotel is full, you've found another one, and he should call you back before four. Is that right?", tr: { ru: "Конечно. Итак, отель занят, вы нашли другой, и ему нужно перезвонить вам до четырёх. Всё верно?", uz: "Albatta. Demak, mehmonxona band, siz boshqasini topdingiz va u sizga to‘rtgacha qayta qo‘ng‘iroq qilishi kerak. To‘g‘rimi?" } },
          { who: "Mrs Rashidova", voice: "f", text: "Yes, that's right. Thank you very much.", tr: { ru: "Да, всё верно. Большое спасибо.", uz: "Ha, to‘g‘ri. Katta rahmat." } },
          { who: "You", voice: "m", text: "You're welcome. I'll give him the message as soon as he's back.", tr: { ru: "Пожалуйста. Я передам ему сообщение, как только он вернётся.", uz: "Arzimaydi. U qaytishi bilan xabarni yetkazaman." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Choose one task and write at least 110 words. A) Your colleague was out. Write a phone message: someone called, said some things, asked some questions and wants your colleague to do something. B) Your friend missed a class or club meeting. Write an email summary: what the teacher and other students said, asked and offered to do.",
          ru: "Выберите одно задание и напишите не меньше 110 слов. A) Вашего коллеги не было на месте. Напишите телефонное сообщение: кто-то звонил, что-то сказал, задал вопросы и хочет, чтобы коллега что-то сделал. B) Ваш друг пропустил урок или встречу клуба. Напишите письмо с кратким пересказом: что сказали, спросили и предложили сделать учитель и другие студенты.",
          uz: "Bitta topshiriqni tanlang va kamida 110 so‘z yozing. A) Hamkasbingiz joyida yo‘q edi. Telefon xabarini yozing: kimdir qo‘ng‘iroq qildi, nimadir aytdi, savollar berdi va hamkasbingiz nimadir qilishini istaydi. B) Do‘stingiz dars yoki klub yig‘ilishini o‘tkazib yubordi. Qisqacha mazmunli elektron xat yozing: o‘qituvchi va boshqa o‘quvchilar nima deyishdi, nima so‘rashdi va nima qilishni taklif qilishdi.",
        },
        tips: [
          { en: "Follow the order: who and when → what they said → what they want → what the reader must do.", ru: "Соблюдайте порядок: кто и когда → что сказал → чего хочет → что нужно сделать читателю.", uz: "Tartibga amal qiling: kim va qachon → nima dedi → nima istaydi → o‘quvchi nima qilishi kerak." },
          { en: "Use at least five different reporting verbs: said, explained, asked, wanted to know, reminded, offered, promised.", ru: "Используйте минимум пять разных глаголов: said, explained, asked, wanted to know, reminded, offered, promised.", uz: "Kamida beshta turli fe’l ishlating: said, explained, asked, wanted to know, reminded, offered, promised." },
          { en: "Check the patterns: asked you to…, offered to…, wanted to know if you were…", ru: "Проверьте конструкции: asked you to…, offered to…, wanted to know if you were…", uz: "Qoliplarni tekshiring: asked you to…, offered to…, wanted to know if you were…" },
        ],
        model: "Hi Jasur,\n\nYour sister Malika called at about six while you were at football practice. She said that your parents' flight from Moscow had been delayed and that they would land at eleven tonight, not at eight. She asked if you could pick them up from the airport, because her car is at the garage. She also wanted to know whether you had bought the cake for your mum's birthday on Sunday. If not, she offered to order one from the bakery near her house. She reminded you to bring the present to her flat on Saturday so that she can wrap it. Please call her back as soon as you get home — she said it was quite urgent.\n\nThanks,\nAkmal",
        modelTr: {
          ru: "Привет, Джасур!\n\nТвоя сестра Малика звонила около шести, пока ты был на футбольной тренировке. Она сказала, что рейс твоих родителей из Москвы задерживается и что они приземлятся сегодня в одиннадцать вечера, а не в восемь. Она спросила, сможешь ли ты встретить их в аэропорту, потому что её машина в ремонте. Ещё она хотела знать, купил ли ты торт на мамин день рождения в воскресенье. Если нет, она предложила заказать его в пекарне рядом со своим домом. Она напомнила тебе привезти подарок к ней в субботу, чтобы она могла его упаковать. Пожалуйста, перезвони ей, как только придёшь домой, — она сказала, что это довольно срочно.\n\nСпасибо,\nАкмал",
          uz: "Salom, Jasur!\n\nSen futbol mashg‘ulotida bo‘lgan paytingda, soat oltilarda opang Malika qo‘ng‘iroq qildi. U ota-onangning Moskvadan uchadigan reysi kechikayotganini va ular soat sakkizda emas, bugun kechki o‘n birda qo‘nishini aytdi. U ularni aeroportdan kutib ola olasanmi, deb so‘radi, chunki uning mashinasi ta’mirda. U yana yakshanba kungi oyingning tug‘ilgan kuniga tort olganmisan-yo‘qmi, shuni bilmoqchi edi. Agar olmagan bo‘lsang, uyi yaqinidagi novvoyxonadan buyurtma berishni taklif qildi. U senga shanba kuni sovg‘ani uning uyiga olib kelishni eslatdi, toki u uni o‘rab qo‘ysin. Iltimos, uyga kelishing bilan unga qayta qo‘ng‘iroq qil — u bu ancha shoshilinch ekanini aytdi.\n\nRahmat,\nAkmal",
        },
      },
    ],
    quiz: [
      {
        id: "b1-message-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "\"Could you send me the report?\" → He asked you ___ the report.",
        options: ["to send him", "send him", "if you send him", "that you send him"], answer: 0,
        hint: { en: "A request: asked + person + to.", ru: "Просьба: asked + человек + to.", uz: "Iltimos: asked + shaxs + to." },
        why: { en: "Could you…? is a request → He asked you to send him the report.", ru: "Could you…? — просьба → He asked you to send him the report.", uz: "Could you…? — iltimos → He asked you to send him the report." },
      },
      {
        id: "b1-message-write-q2", kind: "fill",
        instr: { en: "Complete the message. Write one word.", ru: "Дополните сообщение. Впишите одно слово.", uz: "Xabarni to‘ldiring. Bitta so‘z yozing." },
        prompt: "\"When will the documents be ready?\" → She wanted to know when the documents ___ be ready.",
        answer: ["would"],
        tr: { ru: "Она хотела знать, когда будут готовы документы.", uz: "U hujjatlar qachon tayyor bo‘lishini bilmoqchi edi." },
        hint: { en: "will → ?", ru: "will → ?", uz: "will → ?" },
        why: { en: "will → would, in statement order: when the documents would be ready.", ru: "will → would с прямым порядком слов: when the documents would be ready.", uz: "will → would, darak tartibida: when the documents would be ready." },
      },
      {
        id: "b1-message-write-q3", kind: "fix", instr: FIX,
        sentence: "Timur promised to makes the posters for the party.", at: 3, answer: ["make"],
        hint: { en: "promise + to + which form of the verb?", ru: "promise + to + какая форма глагола?", uz: "promise + to + fe’lning qaysi shakli?" },
        why: { en: "promise + to + base verb: Timur promised to make the posters for the party.", ru: "promise + to + начальная форма глагола: Timur promised to make the posters for the party.", uz: "promise + to + fe’lning asosiy shakli: Timur promised to make the posters for the party." },
      },
      {
        id: "b1-message-write-q4", kind: "order", instr: ORDER,
        words: ["He", "reminded", "us", "to", "bring", "our", "passports."],
        tr: { ru: "Он напомнил нам принести паспорта.", uz: "U bizga pasportlarimizni olib kelishni eslatdi." },
        hint: { en: "remind + person + to + verb.", ru: "remind + человек + to + глагол.", uz: "remind + shaxs + to + fe’l." },
        why: { en: "\"Don't forget to bring your passports.\" → He reminded us to bring our passports.", ru: "\"Don't forget to bring your passports.\" → He reminded us to bring our passports.", uz: "\"Don't forget to bring your passports.\" → He reminded us to bring our passports." },
      },
      {
        id: "b1-message-write-q5", kind: "mc", instr: CHOOSE,
        prompt: "Where should the action for the reader (e.g. Please call her back) usually go in a message?",
        options: ["At the end", "In the first sentence, before who called", "Nowhere — the reader will guess"], answer: 0,
        hint: { en: "Think about the order of a good message.", ru: "Вспомните порядок хорошего сообщения.", uz: "Yaxshi xabarning tartibini eslang." },
        why: { en: "Who and when → what they said → what they want → the action at the end, so the reader doesn't miss it.", ru: "Кто и когда → что сказал → чего хочет → действие в конце, чтобы читатель его не пропустил.", uz: "Kim va qachon → nima dedi → nima istaydi → harakat oxirida, o‘quvchi uni o‘tkazib yubormasligi uchun." },
      },
    ],
  },
];
