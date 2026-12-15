/* English Academy · unit a2-u6 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-must", level: "a2", unit: "a2-u6", title: "must and have to",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to talk about rules and obligations with must and have to, use had to for the past, and know the big difference between mustn't (not allowed) and don't have to (not necessary).",
      ru: "Вы сможете говорить о правилах и обязанностях с помощью must и have to, использовать had to для прошлого и поймёте главную разницу между mustn't (нельзя) и don't have to (не обязательно).",
      uz: "Siz must va have to yordamida qoidalar va majburiyatlar haqida gapira olasiz, o‘tmish uchun had to ni ishlata olasiz hamda mustn't (mumkin emas) va don't have to (shart emas) o‘rtasidagi katta farqni bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "must and have to: it is necessary", ru: "must и have to: это необходимо", uz: "must va have to: bu zarur" },
        body: {
          en: "Both must and have to mean that something is necessary. After both we use the base verb. Must is the same for all persons (I must, she must) and has no -s and no to after it. Have to changes: I/you/we/they have to, he/she/it has to. There is a small difference: must often shows the speaker's own feeling (I must call my mum — I think it is important), and it is common in written rules. Have to shows a rule from outside: the school, the law, your boss (I have to wear a uniform — it's the school rule).",
          ru: "И must, и have to означают, что что-то необходимо сделать. После обоих стоит начальная форма глагола. Must одинаков для всех лиц (I must, she must): у него нет окончания -s и после него не ставится to. Have to изменяется: I/you/we/they have to, he/she/it has to. Есть небольшая разница: must часто выражает мнение самого говорящего (I must call my mum — я сам считаю, что это важно), и его часто пишут в правилах. Have to — это правило извне: школа, закон, начальник (I have to wear a uniform — так требует школа). По-русски это ближе к «приходится, нужно».",
          uz: "must ham, have to ham biror ishni qilish zarurligini bildiradi. Ikkalasidan keyin fe’lning boshlang‘ich shakli keladi. Must barcha shaxslar uchun bir xil (I must, she must): unga -s qo‘shilmaydi va undan keyin to qo‘yilmaydi. Have to esa o‘zgaradi: I/you/we/they have to, he/she/it has to. Kichik farq bor: must ko‘pincha so‘zlovchining o‘z fikrini bildiradi (I must call my mum — men buni muhim deb bilaman) va yozma qoidalarda ko‘p uchraydi. Have to — tashqaridan kelgan qoida: maktab, qonun, rahbar (I have to wear a uniform — bu maktab qoidasi).",
        },
        rules: [
          { en: "must + base verb, the same for everyone: I must go. He must go. (NOT He musts go / He must to go.)", ru: "must + начальная форма, одинаково для всех: I must go. He must go. (НЕ He musts go / He must to go.)", uz: "must + boshlang‘ich shakl, hamma uchun bir xil: I must go. He must go. (He musts go / He must to go — XATO.)" },
          { en: "have to / has to + base verb: I have to work. She has to work.", ru: "have to / has to + начальная форма: I have to work. She has to work.", uz: "have to / has to + boshlang‘ich shakl: I have to work. She has to work." },
          { en: "Questions and negatives with have to use do/does: Do you have to work? She doesn't have to work. (NOT Have you to work?)", ru: "Вопросы и отрицания с have to строятся с do/does: Do you have to work? She doesn't have to work. (НЕ Have you to work?)", uz: "have to bilan so‘roq va inkor gaplar do/does bilan tuziladi: Do you have to work? She doesn't have to work. (Have you to work? — XATO.)" },
        ],
        pattern: "I/you/we/they have to + verb · he/she/it has to + verb · everyone: must + verb",
      },
      {
        t: "explain",
        head: { en: "The big trap: mustn't ≠ don't have to", ru: "Главная ловушка: mustn't ≠ don't have to", uz: "Asosiy tuzoq: mustn't ≠ don't have to" },
        body: {
          en: "In the positive, must and have to are almost the same. In the negative they are completely different! Mustn't means it is NOT ALLOWED: don't do it. Don't have to means it is NOT NECESSARY: you can do it if you want, but you don't need to. Pronunciation: in mustn't /ˈmʌsnt/ the first t is silent; have to sounds like /ˈhæftə/, has to like /ˈhæstə/.",
          ru: "В утвердительных предложениях must и have to почти одинаковы. А в отрицательных — совсем разные! Mustn't значит «НЕЛЬЗЯ, запрещено»: не делай этого. Don't have to значит «НЕ ОБЯЗАТЕЛЬНО, не нужно»: можно сделать, если хочешь, но не надо. Русское «не должен» может значить и то, и другое, поэтому здесь легко ошибиться. Произношение: в mustn't /ˈmʌsnt/ первая t не читается; have to звучит как /ˈhæftə/, has to — как /ˈhæstə/.",
          uz: "Bo‘lishli gapda must va have to deyarli bir xil. Inkor gapda esa ular butunlay boshqa-boshqa! Mustn't — «MUMKIN EMAS, taqiqlangan»: buni qilmang. Don't have to — «SHART EMAS, zarur emas»: xohlasangiz qilishingiz mumkin, lekin kerak emas. Talaffuz: mustn't /ˈmʌsnt/ so‘zida birinchi t o‘qilmaydi; have to /ˈhæftə/, has to esa /ˈhæstə/ kabi eshitiladi.",
        },
        rules: [
          { en: "You mustn't smoke here. = It is not allowed. (RU: нельзя · UZ: mumkin emas)", ru: "You mustn't smoke here. = Здесь нельзя курить. Это запрет.", uz: "You mustn't smoke here. = Bu yerda chekish mumkin emas. Bu taqiq." },
          { en: "You don't have to come early. = It is not necessary, but you can. (RU: не обязательно · UZ: shart emas)", ru: "You don't have to come early. = Не обязательно приходить рано, но можно.", uz: "You don't have to come early. = Erta kelish shart emas, lekin kelsangiz ham bo‘ladi." },
        ],
        pattern: "mustn't = not allowed ✗ · don't / doesn't have to = not necessary (your choice)",
      },
      {
        t: "explain",
        head: { en: "Past and future: had to, will have to", ru: "Прошлое и будущее: had to, will have to", uz: "O‘tgan va kelasi zamon: had to, will have to" },
        body: {
          en: "Must has no past form. For the past, use had to for everyone: Yesterday I had to work late. Negative: didn't have to. Question: Did you have to…? For the future you can use must, have to or will have to: Tomorrow I'll have to get up at six.",
          ru: "У must нет формы прошедшего времени. Для прошлого используйте had to для всех лиц: Yesterday I had to work late — Вчера мне пришлось работать допоздна. Отрицание: didn't have to. Вопрос: Did you have to…? Для будущего можно использовать must, have to или will have to: Tomorrow I'll have to get up at six.",
          uz: "Must ning o‘tgan zamon shakli yo‘q. O‘tmish uchun barcha shaxslarda had to ishlatiladi: Yesterday I had to work late — Kecha kechgacha ishlashimga to‘g‘ri keldi. Inkor: didn't have to. So‘roq: Did you have to…? Kelasi zamon uchun must, have to yoki will have to ishlatish mumkin: Tomorrow I'll have to get up at six.",
        },
        rules: [
          { en: "Past: had to / didn't have to / Did you have to…? (NOT musted, NOT I must yesterday)", ru: "Прошлое: had to / didn't have to / Did you have to…? (НЕ musted, НЕ I must yesterday)", uz: "O‘tgan zamon: had to / didn't have to / Did you have to…? (musted, I must yesterday — XATO)" },
          { en: "Future: will have to: You'll have to wait.", ru: "Будущее: will have to: You'll have to wait.", uz: "Kelasi zamon: will have to: You'll have to wait." },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "I must call my grandmother tonight.", tr: { ru: "Мне нужно позвонить бабушке сегодня вечером.", uz: "Bugun kechqurun buvimga qo‘ng‘iroq qilishim kerak." }, hl: "must call",
            note: { en: "My own idea: I think it is important.", ru: "Это моё собственное решение: я считаю, что это важно.", uz: "Bu mening o‘z fikrim: men buni muhim deb bilaman." },
          },
          {
            en: "Students have to wear a uniform at our school.", tr: { ru: "В нашей школе ученики должны носить форму.", uz: "Bizning maktabda o‘quvchilar forma kiyishi kerak." }, hl: "have to wear",
            note: { en: "A rule from outside: the school decides.", ru: "Правило извне: так решила школа.", uz: "Tashqaridan kelgan qoida: buni maktab belgilagan." },
          },
          { en: "My father has to get up at five for work.", tr: { ru: "Моему папе приходится вставать в пять на работу.", uz: "Dadam ishga borish uchun soat beshda turishi kerak." }, hl: "has to get up" },
          { en: "Drivers must stop at a red light.", tr: { ru: "Водители должны останавливаться на красный свет.", uz: "Haydovchilar qizil chiroqda to‘xtashi shart." }, hl: "must stop" },
          {
            en: "You mustn't use your phone during the exam.", tr: { ru: "Во время экзамена нельзя пользоваться телефоном.", uz: "Imtihon paytida telefondan foydalanish mumkin emas." }, hl: "mustn't use",
            note: { en: "mustn't = not allowed.", ru: "mustn't = нельзя, запрещено.", uz: "mustn't = mumkin emas, taqiqlangan." },
          },
          {
            en: "You don't have to bring lunch. The school gives it.", tr: { ru: "Не нужно приносить обед: в школе кормят.", uz: "Tushlik olib kelish shart emas: maktabda ovqat beriladi." }, hl: "don't have to bring",
            note: { en: "don't have to = not necessary.", ru: "don't have to = не обязательно, не нужно.", uz: "don't have to = shart emas, kerak emas." },
          },
          { en: "Do we have to finish this today?", tr: { ru: "Нам нужно закончить это сегодня?", uz: "Buni bugun tugatishimiz kerakmi?" }, hl: "Do we have to" },
          { en: "Does Madina have to work on Saturdays?", tr: { ru: "Мадине нужно работать по субботам?", uz: "Madina shanba kunlari ishlashi kerakmi?" }, hl: "Does Madina have to" },
          { en: "Yesterday I had to wait an hour for the bus.", tr: { ru: "Вчера мне пришлось ждать автобус целый час.", uz: "Kecha avtobusni bir soat kutishimga to‘g‘ri keldi." }, hl: "had to wait" },
          { en: "We didn't have to pay for the museum tickets.", tr: { ru: "Нам не пришлось платить за билеты в музей.", uz: "Muzey chiptalari uchun pul to‘lashimiz shart bo‘lmadi." }, hl: "didn't have to pay" },
          { en: "You'll have to show your passport at the airport.", tr: { ru: "В аэропорту тебе нужно будет показать паспорт.", uz: "Aeroportda pasportingizni ko‘rsatishingiz kerak bo‘ladi." }, hl: "'ll have to show" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "rule", ipa: "/ruːl/", pos: "noun", def: { en: "something that tells you what you must or mustn't do", ru: "то, что говорит, что нужно или нельзя делать", uz: "nima qilish kerak yoki mumkin emasligini aytadigan narsa" }, tr: { ru: "правило", uz: "qoida" }, ex: "The first rule of the gym is: bring a towel.", exTr: { ru: "Первое правило спортзала: приносите полотенце.", uz: "Sport zalining birinchi qoidasi: sochiq olib keling." } },
          { w: "law", ipa: "/lɔː/", pos: "noun", def: { en: "a rule made by the government for everyone in a country", ru: "правило, установленное государством для всех", uz: "davlat tomonidan hamma uchun belgilangan qoida" }, tr: { ru: "закон", uz: "qonun" }, ex: "It's the law: children must go to school.", exTr: { ru: "Таков закон: дети должны ходить в школу.", uz: "Bu qonun: bolalar maktabga borishi shart." } },
          { w: "uniform", ipa: "/ˈjuːnɪfɔːm/", pos: "noun", def: { en: "special clothes that all students or workers wear", ru: "одинаковая одежда для учеников или работников", uz: "o‘quvchilar yoki xodimlar kiyadigan bir xil kiyim" }, tr: { ru: "форма", uz: "forma" }, ex: "Our school uniform is white and dark blue.", exTr: { ru: "Наша школьная форма белая с тёмно-синим.", uz: "Maktab formamiz oq va to‘q ko‘k rangda." } },
          { w: "helmet", ipa: "/ˈhelmɪt/", pos: "noun", def: { en: "a hard hat that protects your head", ru: "твёрдая шапка, которая защищает голову", uz: "boshni himoya qiladigan qattiq bosh kiyim" }, tr: { ru: "шлем", uz: "dubulg‘a" }, ex: "You have to wear a helmet on a motorbike.", exTr: { ru: "На мотоцикле нужно надевать шлем.", uz: "Mototsiklda dubulg‘a kiyish kerak." } },
          { w: "seat belt", ipa: "/ˈsiːt belt/", pos: "noun", def: { en: "a belt in a car that keeps you safe in your seat", ru: "ремень в машине, который удерживает вас на сиденье", uz: "mashinada sizni o‘rindiqda xavfsiz ushlab turadigan kamar" }, tr: { ru: "ремень безопасности", uz: "xavfsizlik kamari" }, ex: "Please put on your seat belt.", exTr: { ru: "Пожалуйста, пристегните ремень безопасности.", uz: "Iltimos, xavfsizlik kamaringizni taqing." } },
          { w: "allowed", ipa: "/əˈlaʊd/", pos: "adjective", def: { en: "OK to do; you have permission", ru: "можно, разрешено", uz: "qilish mumkin; ruxsat bor" }, tr: { ru: "разрешено", uz: "ruxsat etilgan" }, ex: "Dogs are not allowed in the shop.", exTr: { ru: "С собаками в магазин нельзя.", uz: "Do‘konga it bilan kirish mumkin emas." } },
          { w: "necessary", ipa: "/ˈnesəsəri/", pos: "adjective", def: { en: "needed; you must have it or do it", ru: "нужный, такой, без которого нельзя", uz: "kerakli; usiz bo‘lmaydi" }, tr: { ru: "необходимый", uz: "zarur" }, ex: "Is it necessary to book a table?", exTr: { ru: "Нужно ли бронировать столик?", uz: "Stol band qilish zarurmi?" } },
          { w: "fine", ipa: "/faɪn/", pos: "noun", def: { en: "money you pay when you break a rule", ru: "деньги, которые платят за нарушение правила", uz: "qoidani buzganda to‘lanadigan pul" }, tr: { ru: "штраф", uz: "jarima" }, ex: "He had to pay a fine for parking there.", exTr: { ru: "Ему пришлось заплатить штраф за парковку там.", uz: "U o‘sha yerda mashina qo‘ygani uchun jarima to‘lashi kerak bo‘ldi." } },
          { w: "on time", ipa: "/ɒn ˈtaɪm/", pos: "phrase", def: { en: "at the right time, not late", ru: "вовремя, без опоздания", uz: "o‘z vaqtida, kechikmasdan" }, tr: { ru: "вовремя", uz: "o‘z vaqtida" }, ex: "You must be on time for the exam.", exTr: { ru: "На экзамен нужно прийти вовремя.", uz: "Imtihonga o‘z vaqtida kelish kerak." } },
          { w: "driving licence", ipa: "/ˈdraɪvɪŋ ˌlaɪsns/", pos: "noun", def: { en: "an official card that shows you can drive", ru: "документ, который разрешает водить машину", uz: "mashina haydash huquqini beradigan hujjat" }, tr: { ru: "водительские права", uz: "haydovchilik guvohnomasi" }, ex: "You have to be eighteen to get a driving licence.", exTr: { ru: "Чтобы получить права, нужно быть восемнадцатилетним.", uz: "Haydovchilik guvohnomasini olish uchun o‘n sakkiz yoshda bo‘lish kerak." } },
          { w: "sign", ipa: "/saɪn/", pos: "verb", def: { en: "to write your name on a paper", ru: "написать свою подпись на документе", uz: "qog‘ozga imzo qo‘ymoq" }, tr: { ru: "подписывать", uz: "imzolamoq" }, ex: "You have to sign here, please.", exTr: { ru: "Вам нужно расписаться здесь, пожалуйста.", uz: "Iltimos, shu yerga imzo qo‘yishingiz kerak." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "So, how is your new school, Olga?", tr: { ru: "Ну, как твоя новая школа, Ольга?", uz: "Xo‘sh, yangi maktabing qalay, Olga?" } },
          { who: "Olga", voice: "f", text: "It's nice, but there are so many rules! We have to wear a uniform every day.", tr: { ru: "Хорошая, но там так много правил! Каждый день нужно носить форму.", uz: "Yaxshi, lekin qoidalar juda ko‘p! Har kuni forma kiyishimiz kerak." } },
          { who: "Aziz", voice: "m", text: "Really? We don't have to wear a uniform. We can wear jeans.", tr: { ru: "Правда? Нам не обязательно носить форму. Можно ходить в джинсах.", uz: "Rostdanmi? Bizga forma kiyish shart emas. Jinsi shim kiysak bo‘ladi." } },
          { who: "Olga", voice: "f", text: "Lucky you! And we mustn't use our phones in class. The teachers take them!", tr: { ru: "Повезло тебе! А ещё нам нельзя пользоваться телефонами на уроке. Учителя их забирают!", uz: "Omading bor ekan! Yana darsda telefondan foydalanish mumkin emas. O‘qituvchilar olib qo‘yishadi!" } },
          { who: "Aziz", voice: "m", text: "Do you have to stay at school after lessons?", tr: { ru: "А вам нужно оставаться в школе после уроков?", uz: "Darsdan keyin maktabda qolishingiz kerakmi?" } },
          { who: "Olga", voice: "f", text: "No, we don't have to. But I must study more. My English test is on Friday.", tr: { ru: "Нет, не обязательно. Но мне самой надо больше заниматься: в пятницу тест по английскому.", uz: "Yo‘q, shart emas. Lekin o‘zim ko‘proq o‘qishim kerak: juma kuni ingliz tilidan test bor." } },
          { who: "Aziz", voice: "m", text: "I know the feeling. Yesterday I had to study until midnight for my maths test.", tr: { ru: "Понимаю. Вчера мне пришлось заниматься до полуночи к тесту по математике.", uz: "Tushunaman. Kecha matematika testiga yarim tungacha tayyorlanishimga to‘g‘ri keldi." } },
          { who: "Olga", voice: "f", text: "Poor you! But you must sleep too, Aziz!", tr: { ru: "Бедняга! Но спать тоже надо, Азиз!", uz: "Bechora! Lekin uxlash ham kerak, Aziz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You must to come at nine.", right: "You must come at nine.",
            why: { en: "No to after must. Must + base verb.", ru: "После must не ставится to: must + начальная форма глагола.", uz: "must dan keyin to qo‘yilmaydi: must + fe’lning boshlang‘ich shakli." },
          },
          {
            wrong: "She have to work on Sunday.", right: "She has to work on Sunday.",
            why: { en: "With he / she / it, have to becomes has to.", ru: "С he / she / it вместо have to используется has to.", uz: "he / she / it bilan have to emas, has to ishlatiladi." },
          },
          {
            wrong: "You mustn't bring food. Lunch is free.", right: "You don't have to bring food. Lunch is free.",
            why: {
              en: "Lunch is free, so bringing food is not necessary, but it is not forbidden. Not necessary = don't have to. Mustn't means 'it is not allowed'.",
              ru: "Обед бесплатный, значит, приносить еду не обязательно, но и не запрещено. «Не обязательно» = don't have to. Mustn't значит «нельзя». Русское «не должен» здесь сбивает с толку.",
              uz: "Tushlik bepul, demak ovqat olib kelish shart emas, lekin taqiqlanmagan. «Shart emas» = don't have to. Mustn't esa «mumkin emas» degani.",
            },
          },
          {
            wrong: "Yesterday I must stay at home.", right: "Yesterday I had to stay at home.",
            why: { en: "Must has no past form. For the past, use had to.", ru: "У must нет прошедшего времени. Для прошлого используйте had to.", uz: "Must ning o‘tgan zamon shakli yo‘q. O‘tmish uchun had to ishlating." },
          },
          {
            wrong: "Have you to wear a uniform?", right: "Do you have to wear a uniform?",
            why: { en: "Questions with have to need do / does: Do you have to…? Does she have to…?", ru: "Вопросы с have to строятся с do / does: Do you have to…? Does she have to…?", uz: "have to bilan so‘roq gap do / does bilan tuziladi: Do you have to…? Does she have to…?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-must-e1", kind: "mc", instr: CHOOSE,
          prompt: "At our school we ___ wear a uniform. It's the rule.",
          options: ["have to", "has to", "must to"], answer: 0,
          wrong: {
            1: { en: "has to is for he / she / it. The subject here is we.", ru: "has to — для he / she / it. Здесь подлежащее we.", uz: "has to — he / she / it uchun. Bu yerda ega — we." },
            2: { en: "There is no to after must.", ru: "После must не бывает to.", uz: "must dan keyin to bo‘lmaydi." },
          },
          hint: { en: "Look at the subject: we.", ru: "Посмотрите на подлежащее: we.", uz: "Egaga qarang: we." },
          why: { en: "We + have to + base verb: We have to wear a uniform. (Or: We must wear…)", ru: "We + have to + начальная форма: We have to wear a uniform. (Или: We must wear…)", uz: "We + have to + boshlang‘ich shakl: We have to wear a uniform. (Yoki: We must wear…)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e2", kind: "fill",
          instr: { en: "Write one word: have or has.", ru: "Впишите одно слово: have или has.", uz: "Bitta so‘z yozing: have yoki has." },
          prompt: "My sister is a nurse. She ___ to work at night twice a week.",
          answer: ["has"],
          tr: { ru: "Моя сестра медсестра. Ей приходится работать ночью два раза в неделю.", uz: "Opam hamshira. U haftada ikki marta kechasi ishlashi kerak." },
          hint: { en: "She = he / she / it form.", ru: "She — форма для he / she / it.", uz: "She — he / she / it shakli." },
          why: { en: "With she we say has to: She has to work at night.", ru: "С she говорим has to: She has to work at night.", uz: "she bilan has to deyiladi: She has to work at night." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e3", kind: "match",
          instr: { en: "Match each form with its meaning.", ru: "Соедините каждую форму с её значением.", uz: "Har bir shaklni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "You must…", m: { en: "It is necessary.", ru: "Это необходимо.", uz: "Bu zarur." } },
            { en: "You mustn't…", m: { en: "It is not allowed.", ru: "Это запрещено, нельзя.", uz: "Bu taqiqlangan, mumkin emas." } },
            { en: "You don't have to…", m: { en: "It is not necessary, but you can.", ru: "Это не обязательно, но можно.", uz: "Bu shart emas, lekin mumkin." } },
            { en: "You had to…", m: { en: "It was necessary in the past.", ru: "Это было необходимо в прошлом.", uz: "Bu o‘tmishda zarur edi." } },
          ],
          hint: { en: "The two negatives are very different. Which one is about a rule against something?", ru: "Две отрицательные формы очень разные. Какая из них — о запрете?", uz: "Ikki inkor shakl juda farq qiladi. Qaysi biri taqiq haqida?" },
          why: { en: "must = necessary · mustn't = not allowed · don't have to = not necessary · had to = necessary in the past.", ru: "must — необходимо · mustn't — нельзя · don't have to — не обязательно · had to — пришлось (в прошлом).", uz: "must — zarur · mustn't — mumkin emas · don't have to — shart emas · had to — zarur edi (o‘tmishda)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e4", kind: "mc", instr: CHOOSE,
          prompt: "Tomorrow is Sunday, so I ___ get up early. I can sleep until ten!",
          options: ["mustn't", "don't have to"], answer: 1,
          wrong: { 0: { en: "mustn't means it is not allowed. Getting up early on Sunday is not forbidden, it is just not necessary.", ru: "mustn't значит «нельзя». Вставать рано в воскресенье не запрещено, просто не нужно.", uz: "mustn't — «mumkin emas». Yakshanba kuni erta turish taqiqlanmagan, shunchaki shart emas." } },
          hint: { en: "Is it forbidden, or just not necessary?", ru: "Это запрещено или просто не нужно?", uz: "Bu taqiqlanganmi yoki shunchaki shart emasmi?" },
          why: { en: "Not necessary = don't have to: I don't have to get up early.", ru: "«Не нужно» = don't have to: I don't have to get up early.", uz: "«Shart emas» = don't have to: I don't have to get up early." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e5", kind: "mc", instr: CHOOSE,
          prompt: "This is a hospital. You ___ smoke here.",
          options: ["mustn't", "don't have to"], answer: 0,
          wrong: { 1: { en: "don't have to means 'you can if you want'. Smoking in a hospital is forbidden, so this is wrong.", ru: "don't have to значит «можно, если хочешь». Курить в больнице запрещено, так что это не подходит.", uz: "don't have to — «xohlasangiz mumkin» degani. Kasalxonada chekish taqiqlangan, shuning uchun bu to‘g‘ri emas." } },
          hint: { en: "Is smoking in a hospital OK?", ru: "Можно ли курить в больнице?", uz: "Kasalxonada chekish mumkinmi?" },
          why: { en: "Smoking is not allowed, so we use mustn't: You mustn't smoke here.", ru: "Курить нельзя, поэтому mustn't: You mustn't smoke here.", uz: "Chekish mumkin emas, shuning uchun mustn't: You mustn't smoke here." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences mean 'it is NOT necessary'?",
          options: [
            "You don't have to pay. It's free.",
            "You mustn't park here.",
            "We didn't have to wait long.",
            "Students mustn't run in the corridor.",
            "She doesn't have to cook tonight.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Look for (don't / doesn't / didn't) have to.", ru: "Ищите (don't / doesn't / didn't) have to.", uz: "(don't / doesn't / didn't) have to ni qidiring." },
          why: { en: "don't / doesn't / didn't have to = not necessary. The two sentences with mustn't are about things that are not allowed.", ru: "don't / doesn't / didn't have to — «не обязательно». Два предложения с mustn't говорят о запрете.", uz: "don't / doesn't / didn't have to — «shart emas». mustn't bor ikki gap taqiq haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e7", kind: "fill",
          instr: { en: "Write the past of must / have to (two words).", ru: "Напишите прошедшее время must / have to (два слова).", uz: "must / have to ning o‘tgan zamon shaklini yozing (ikki so‘z)." },
          prompt: "The lift was broken, so we ___ walk up to the ninth floor.",
          answer: ["had to"],
          tr: { ru: "Лифт был сломан, поэтому нам пришлось подниматься на девятый этаж пешком.", uz: "Lift buzuq edi, shuning uchun to‘qqizinchi qavatga piyoda chiqishimizga to‘g‘ri keldi." },
          hint: { en: "was broken = past. Must has no past form.", ru: "was broken — прошлое. У must нет формы прошедшего времени.", uz: "was broken — o‘tgan zamon. Must ning o‘tgan zamon shakli yo‘q." },
          why: { en: "For the past we use had to: we had to walk.", ru: "Для прошлого используем had to: we had to walk.", uz: "O‘tmish uchun had to ishlatiladi: we had to walk." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e8", kind: "mc", instr: CHOOSE,
          prompt: "___ you have to work at the weekend?",
          options: ["Do", "Are", "Must", "Have"], answer: 0,
          wrong: {
            2: { en: "We don't say Must you have to. Choose: Must you…? or Do you have to…?", ru: "Must you have to — так не говорят. Либо Must you…?, либо Do you have to…?", uz: "Must you have to deyilmaydi. Yo Must you…?, yo Do you have to…?" },
            3: { en: "Have you to…? is wrong. Questions with have to need do.", ru: "Have you to…? — ошибка. Вопрос с have to строится с do.", uz: "Have you to…? — xato. have to bilan savol do orqali tuziladi." },
          },
          hint: { en: "have to works like a normal verb in questions.", ru: "В вопросах have to ведёт себя как обычный глагол.", uz: "Savolda have to oddiy fe’l kabi ishlaydi." },
          why: { en: "Do + you + have to + verb: Do you have to work at the weekend?", ru: "Do + you + have to + глагол: Do you have to work at the weekend?", uz: "Do + you + have to + fe’l: Do you have to work at the weekend?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e9", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "do", "we", "have", "to", "be", "there?"], extra: ["must"],
          tr: { ru: "Во сколько нам нужно быть там?", uz: "U yerda soat nechada bo‘lishimiz kerak?" },
          hint: { en: "What time + do + we + have to + verb. One word is extra.", ru: "What time + do + we + have to + глагол. Одно слово лишнее.", uz: "What time + do + we + have to + fe’l. Bitta so‘z ortiqcha." },
          why: { en: "What time do we have to be there? Must is extra: we can't use must and have to together.", ru: "What time do we have to be there? must лишнее: must и have to вместе не используются.", uz: "What time do we have to be there? must ortiqcha: must va have to birga ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e10", kind: "fix", instr: FIX,
          sentence: "He must finishes his project by Friday.", at: 2, answer: ["finish"],
          hint: { en: "What form of the verb comes after must?", ru: "Какая форма глагола идёт после must?", uz: "must dan keyin fe’lning qaysi shakli keladi?" },
          why: { en: "After must, the verb has no -s, even with he: He must finish his project.", ru: "После must глагол без -s, даже с he: He must finish his project.", uz: "must dan keyin fe’lga -s qo‘shilmaydi, he bilan ham: He must finish his project." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e11", kind: "fix", instr: FIX,
          sentence: "Does she has to wear a helmet?", at: 2, answer: ["have"],
          hint: { en: "Does already shows he / she / it.", ru: "Does уже показывает he / she / it.", uz: "Does allaqachon he / she / it ni ko‘rsatadi." },
          why: { en: "After does, use have: Does she have to wear a helmet?", ru: "После does используется have: Does she have to wear a helmet?", uz: "does dan keyin have ishlatiladi: Does she have to wear a helmet?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e12", kind: "fill",
          instr: { en: "Complete with the correct form of have to (negative).", ru: "Вставьте правильную форму have to (отрицание).", uz: "have to ning to‘g‘ri inkor shaklini yozing." },
          prompt: "There is no school tomorrow, so the children ___ get up early.",
          answer: ["don't have to", "do not have to", "won't have to", "will not have to"],
          tr: { ru: "Завтра нет уроков, поэтому детям не нужно рано вставать.", uz: "Ertaga maktab yo‘q, shuning uchun bolalar erta turishi shart emas." },
          hint: { en: "It is not necessary. The subject is the children (they).", ru: "Это не обязательно. Подлежащее — the children (они).", uz: "Bu shart emas. Ega — the children (ular)." },
          why: { en: "Not necessary = don't have to: the children don't have to get up early. (won't have to is also fine for tomorrow.)", ru: "«Не нужно» = don't have to: the children don't have to get up early. (Для завтра подходит и won't have to.)", uz: "«Shart emas» = don't have to: the children don't have to get up early. (Ertaga uchun won't have to ham to‘g‘ri.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e13", kind: "listen", instr: LISTEN,
          say: "At my new job I have to start at eight, but I don't have to wear a suit. I can wear jeans.",
          prompt: "What is true about the speaker's job?",
          options: ["The speaker must wear a suit.", "The speaker can wear jeans.", "The speaker starts at nine."], answer: 1,
          wrong: { 0: { en: "Listen again: don't have to wear a suit = a suit is not necessary.", ru: "Послушайте ещё раз: don't have to wear a suit — костюм не обязателен.", uz: "Yana tinglang: don't have to wear a suit — kostyum shart emas." } },
          hint: { en: "Listen for don't have to.", ru: "Обратите внимание на don't have to.", uz: "don't have to ga quloq soling." },
          why: { en: "The speaker doesn't have to wear a suit and can wear jeans. Work starts at eight.", ru: "Говорящему не обязательно носить костюм, можно ходить в джинсах. Работа начинается в восемь.", uz: "So‘zlovchi kostyum kiyishi shart emas, jinsi shim kiysa bo‘ladi. Ish sakkizda boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e14", kind: "listen", instr: LISTEN,
          say: "Sorry, I can't come to the cinema tonight. I have to help my dad in his shop.",
          prompt: "Why can't the speaker go to the cinema?",
          options: ["He is ill.", "He has to help in a shop.", "He has to do his homework."], answer: 1,
          hint: { en: "What does he have to do?", ru: "Что ему нужно сделать?", uz: "U nima qilishi kerak?" },
          why: { en: "He has to help his dad in his shop.", ru: "Ему нужно помочь папе в магазине: I have to help my dad in his shop.", uz: "U dadasiga do‘konda yordam berishi kerak: I have to help my dad in his shop." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-must-e15", kind: "dict", instr: DICT,
          say: "You mustn't touch the paintings in the museum.",
          answer: ["You mustn't touch the paintings in the museum.", "You must not touch the paintings in the museum."],
          hint: { en: "The t in mustn't is almost silent: /ˈmʌsnt/.", ru: "В mustn't первая t почти не слышна: /ˈmʌsnt/.", uz: "mustn't da birinchi t deyarli eshitilmaydi: /ˈmʌsnt/." },
          why: { en: "You mustn't touch the paintings in the museum. It is not allowed.", ru: "You mustn't touch the paintings in the museum. — В музее нельзя трогать картины.", uz: "You mustn't touch the paintings in the museum. — Muzeyda rasmlarga tegish mumkin emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice the sounds /ˈhæftə/ in have to and /ˈmʌsnt/ in mustn't. Then say one true sentence about your own rules.",
          ru: "Послушайте и повторите. Обратите внимание на звучание /ˈhæftə/ в have to и /ˈmʌsnt/ в mustn't. Затем скажите одно правдивое предложение о своих правилах.",
          uz: "Tinglang va takrorlang. have to dagi /ˈhæftə/ va mustn't dagi /ˈmʌsnt/ tovushlariga e’tibor bering. Keyin o‘z qoidalaringiz haqida bitta to‘g‘ri gap ayting.",
        },
        lines: [
          { voice: "f", text: "I have to get up at seven on weekdays.", tr: { ru: "По будням мне нужно вставать в семь.", uz: "Ish kunlari soat yettida turishim kerak." } },
          { voice: "m", text: "My brother has to wear a uniform at work.", tr: { ru: "Моему брату нужно носить форму на работе.", uz: "Akam ishda forma kiyishi kerak." } },
          { voice: "f2", text: "You mustn't use your phone in the exam.", tr: { ru: "На экзамене нельзя пользоваться телефоном.", uz: "Imtihonda telefondan foydalanish mumkin emas." } },
          { voice: "m2", text: "We don't have to go to school on Sunday.", tr: { ru: "В воскресенье нам не нужно идти в школу.", uz: "Yakshanba kuni maktabga borishimiz shart emas." } },
          { voice: "f", text: "Last year I had to study every evening.", tr: { ru: "В прошлом году мне приходилось заниматься каждый вечер.", uz: "O‘tgan yili har kuni kechqurun o‘qishimga to‘g‘ri kelardi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about the rules at your school, university or work. Write three things you have to do, two things you mustn't do, and one thing you don't have to do. Add one sentence with had to about the past.",
          ru: "Напишите о правилах в вашей школе, университете или на работе: три вещи, которые нужно делать (have to), две вещи, которые нельзя делать (mustn't), и одну вещь, которую делать не обязательно (don't have to). Добавьте одно предложение с had to о прошлом.",
          uz: "Maktabingiz, universitetingiz yoki ishxonangizdagi qoidalar haqida yozing: qilishingiz kerak bo‘lgan uchta narsa (have to), qilish mumkin bo‘lmagan ikkita narsa (mustn't) va qilish shart bo‘lmagan bitta narsa (don't have to). O‘tmish haqida had to bilan bitta gap qo‘shing.",
        },
        tips: [
          { en: "have to + verb, has to for he / she: My teacher has to…", ru: "have to + глагол; с he / she — has to: My teacher has to…", uz: "have to + fe’l; he / she bilan has to: My teacher has to…" },
          { en: "Check every negative: not allowed = mustn't, not necessary = don't have to.", ru: "Проверьте каждое отрицание: нельзя = mustn't, не обязательно = don't have to.", uz: "Har bir inkorni tekshiring: mumkin emas = mustn't, shart emas = don't have to." },
          { en: "No to after must: we must listen (NOT must to listen).", ru: "После must нет to: we must listen (НЕ must to listen).", uz: "must dan keyin to yo‘q: we must listen (must to listen — XATO)." },
        ],
        model: "I study at a college in Tashkent, and we have a lot of rules. We have to arrive by half past eight, we have to wear a white shirt, and we have to do our homework every day. We mustn't use our phones in lessons, and we mustn't eat in the classrooms. But we don't have to wear a tie, so that's nice! Last week I was late, and I had to talk to the director.",
        modelTr: {
          ru: "Я учусь в колледже в Ташкенте, и у нас много правил. Мы должны приходить к половине девятого, носить белую рубашку и каждый день делать домашнее задание. На уроках нельзя пользоваться телефонами, а в классах нельзя есть. Но галстук носить не обязательно, и это приятно! На прошлой неделе я опоздал, и мне пришлось разговаривать с директором.",
          uz: "Men Toshkentdagi kollejda o‘qiyman va bizda qoidalar ko‘p. Soat sakkiz yarimgacha kelishimiz, oq ko‘ylak kiyishimiz va har kuni uy vazifasini bajarishimiz kerak. Darsda telefondan foydalanish va sinfda ovqatlanish mumkin emas. Lekin galstuk taqish shart emas, bu yoqimli! O‘tgan hafta kechikib keldim va direktor bilan gaplashishimga to‘g‘ri keldi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-must-q1", kind: "mc", instr: CHOOSE,
        prompt: "Passengers ___ wear a seat belt.",
        options: ["must", "must to", "musts"], answer: 0,
        hint: { en: "must + base verb, no to, no -s.", ru: "must + начальная форма, без to и без -s.", uz: "must + boshlang‘ich shakl, to va -s siz." },
        why: { en: "Passengers must wear a seat belt. Must never takes to or -s.", ru: "Passengers must wear a seat belt. После must не бывает to, а сам must не получает -s.", uz: "Passengers must wear a seat belt. must dan keyin to bo‘lmaydi va unga -s qo‘shilmaydi." },
      },
      {
        id: "a2-must-q2", kind: "mc", instr: CHOOSE,
        prompt: "You ___ come to the party if you're busy. It's OK!",
        options: ["mustn't", "don't have to"], answer: 1,
        hint: { en: "It's OK = it's your choice.", ru: "It's OK — значит, решать тебе.", uz: "It's OK — ya’ni o‘zingiz hal qilasiz." },
        why: { en: "It isn't necessary, so don't have to. Mustn't would mean 'it is forbidden to come'.", ru: "Это не обязательно, поэтому don't have to. Mustn't означало бы «приходить запрещено».", uz: "Bu shart emas, shuning uchun don't have to. Mustn't esa «kelish taqiqlangan» degan ma’noni beradi." },
      },
      {
        id: "a2-must-q3", kind: "fill",
        instr: { en: "Write two words: the past of have to.", ru: "Впишите два слова: прошедшее время от have to.", uz: "Ikki so‘z yozing: have to ning o‘tgan zamoni." },
        prompt: "We ___ wait for two hours at the doctor's yesterday.",
        answer: ["had to"],
        tr: { ru: "Вчера нам пришлось ждать у врача два часа.", uz: "Kecha shifokor qabulida ikki soat kutishimizga to‘g‘ri keldi." },
        hint: { en: "yesterday = past.", ru: "yesterday — прошлое.", uz: "yesterday — o‘tgan zamon." },
        why: { en: "Past obligation: had to. We had to wait for two hours.", ru: "Обязанность в прошлом: had to. We had to wait for two hours.", uz: "O‘tmishdagi majburiyat: had to. We had to wait for two hours." },
      },
      {
        id: "a2-must-q4", kind: "order", instr: ORDER_Q,
        words: ["Why", "does", "he", "have", "to", "leave", "early?"], extra: ["has"],
        tr: { ru: "Почему ему нужно уйти рано?", uz: "Nega u erta ketishi kerak?" },
        hint: { en: "Why + does + he + have to + verb. One word is extra.", ru: "Why + does + he + have to + глагол. Одно слово лишнее.", uz: "Why + does + he + have to + fe’l. Bitta so‘z ortiqcha." },
        why: { en: "After does we use have, not has: Why does he have to leave early?", ru: "После does — have, а не has: Why does he have to leave early?", uz: "does dan keyin has emas, have: Why does he have to leave early?" },
      },
      {
        id: "a2-must-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence means 'it is not allowed'?",
        options: ["You don't have to talk.", "You mustn't talk.", "You didn't have to talk."], answer: 1,
        hint: { en: "Which negative is a prohibition?", ru: "Какое отрицание — это запрет?", uz: "Qaysi inkor taqiqni bildiradi?" },
        why: { en: "mustn't = not allowed. don't / didn't have to = not necessary.", ru: "mustn't — нельзя. don't / didn't have to — не обязательно.", uz: "mustn't — mumkin emas. don't / didn't have to — shart emas." },
      },
    ],
  },
  {
    id: "a2-should", level: "a2", unit: "a2-u6", title: "should: advice",
    mins: 20, skills: ["grammar", "speaking", "vocabulary"],
    goal: {
      en: "You will be able to give and ask for advice with should and shouldn't, make it softer with I think / I don't think you should, and ask What should I do?",
      ru: "Вы сможете давать советы и просить совета с помощью should и shouldn't, смягчать их фразами I think / I don't think you should и спрашивать What should I do?",
      uz: "Siz should va shouldn't yordamida maslahat bera olasiz va maslahat so‘ray olasiz, uni I think / I don't think you should bilan yumshata olasiz va What should I do? deb so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "should: it's a good idea", ru: "should: это хорошая идея", uz: "should: bu yaxshi fikr" },
        body: {
          en: "We use should to give advice or to say what is the right thing to do. Should means 'it's a good idea', and shouldn't means 'it's a bad idea'. Like must, should is the same for all persons, has no -s, and the next verb is the base form without to. For questions, put should before the subject: Should I…? What should I do?",
          ru: "Should используется, чтобы дать совет или сказать, как правильно поступить. Should значит «это хорошая идея, стоит», а shouldn't — «это плохая идея, не стоит». Как и must, should одинаков для всех лиц, не получает -s, а следующий глагол стоит в начальной форме без to. В вопросе should ставится перед подлежащим: Should I…? What should I do? — Что мне делать?",
          uz: "Should maslahat berish yoki to‘g‘ri ish nima ekanini aytish uchun ishlatiladi. Should — «bu yaxshi fikr, …gan ma’qul», shouldn't — «bu yomon fikr, …maslik kerak». must kabi should ham barcha shaxslar uchun bir xil, unga -s qo‘shilmaydi, keyingi fe’l esa to siz boshlang‘ich shaklda keladi. So‘roq gapda should egadan oldin keladi: Should I…? What should I do? — Nima qilsam bo‘ladi?",
        },
        rules: [
          { en: "+ You should drink more water. · − You shouldn't eat so much sugar.", ru: "Утверждение и отрицание: + You should drink more water. · − You shouldn't eat so much sugar.", uz: "Bo‘lishli va inkor: + You should drink more water. · − You shouldn't eat so much sugar." },
          { en: "? Should I call her? — Yes, you should. / No, you shouldn't.", ru: "Вопрос и краткие ответы: Should I call her? — Yes, you should. / No, you shouldn't.", uz: "So‘roq va qisqa javoblar: Should I call her? — Yes, you should. / No, you shouldn't." },
          { en: "Wh-question: What / Where / When should I…? (NOT What I should do?)", ru: "Специальный вопрос: What / Where / When should I…? (НЕ What I should do?)", uz: "Maxsus so‘roq: What / Where / When should I…? (What I should do? — XATO)" },
        ],
        pattern: "subject + should / shouldn't + base verb · (What) + should + subject + verb…?",
      },
      {
        t: "explain",
        head: { en: "Softer advice, ought to, and should vs must", ru: "Мягкий совет, ought to и разница should и must", uz: "Yumshoq maslahat, ought to va should bilan must farqi" },
        body: {
          en: "To sound polite, start with I think you should… For negative advice, English usually says I don't think you should… (the not goes with think). Ought to means the same as should, but it is less common: You ought to see a doctor. Should is weaker than must: should is advice and the person can choose; must and have to are for strong rules and laws. Advice is an uncountable noun: some advice, a piece of advice, NOT an advice.",
          ru: "Чтобы звучать вежливо, начните с I think you should… (Думаю, тебе стоит…). Для отрицательного совета в английском обычно говорят I don't think you should… (not ставится к think): I don't think you should go — Думаю, тебе не стоит идти. Ought to значит то же самое, что should, но встречается реже: You ought to see a doctor. Should слабее, чем must: should — это совет, человек может выбрать; must и have to — строгие правила и законы. Advice — неисчисляемое существительное: some advice, a piece of advice, но НЕ an advice (в отличие от русского «совет»).",
          uz: "Xushmuomala eshitilishi uchun I think you should… (Menimcha, …ganingiz ma’qul) bilan boshlang. Inkor maslahat uchun ingliz tilida odatda I don't think you should… deyiladi (not think ga qo‘shiladi): I don't think you should go — Menimcha, bormaganingiz ma’qul. Ought to ham should ma’nosini beradi, lekin kamroq ishlatiladi: You ought to see a doctor. Should must dan kuchsizroq: should — maslahat, odam o‘zi tanlaydi; must va have to — qat’iy qoida va qonunlar. Advice — sanalmaydigan ot: some advice, a piece of advice, lekin an advice — XATO.",
        },
        rules: [
          { en: "I think you should rest. · I don't think you should go out tonight.", ru: "Мягкий совет: I think you should rest. · I don't think you should go out tonight.", uz: "Yumshoq maslahat: I think you should rest. · I don't think you should go out tonight." },
          { en: "ought to = should: You ought to apologise. (a bit formal)", ru: "ought to = should: You ought to apologise. (звучит немного официально)", uz: "ought to = should: You ought to apologise. (biroz rasmiyroq)" },
          { en: "Laws and strict rules: must / have to, not should. Advice: should.", ru: "Законы и строгие правила: must / have to, а не should. Советы: should.", uz: "Qonun va qat’iy qoidalar: must / have to, should emas. Maslahat: should." },
        ],
        pattern: "I think you should… · I don't think you should… · You ought to…",
      },
      {
        t: "examples",
        items: [
          { en: "You look tired. You should go to bed early tonight.", tr: { ru: "Ты выглядишь уставшим. Тебе стоит сегодня лечь пораньше.", uz: "Charchagan ko‘rinasan. Bugun erta yotganing ma’qul." }, hl: "should go" },
          { en: "You shouldn't drink coffee in the evening.", tr: { ru: "Не стоит пить кофе вечером.", uz: "Kechqurun kofe ichmaganing ma’qul." }, hl: "shouldn't drink" },
          { en: "Timur should practise his speaking more.", tr: { ru: "Тимуру стоит больше практиковать разговорную речь.", uz: "Timur gapirishni ko‘proq mashq qilishi kerak." }, hl: "should practise" },
          { en: "Should I take a jacket? — Yes, you should. It's cold.", tr: { ru: "Мне взять куртку? — Да, стоит. Холодно.", uz: "Kurtka olaymi? — Ha, olganing ma’qul. Sovuq." }, hl: "Should I take" },
          {
            en: "What should I do? I lost my student card.", tr: { ru: "Что мне делать? Я потерял студенческий билет.", uz: "Nima qilsam bo‘ladi? Talabalik guvohnomamni yo‘qotib qo‘ydim." }, hl: "What should I do",
            note: { en: "Question word + should + I.", ru: "Вопросительное слово + should + I.", uz: "So‘roq so‘zi + should + I." },
          },
          { en: "I think you should talk to your teacher.", tr: { ru: "Думаю, тебе стоит поговорить с учителем.", uz: "Menimcha, o‘qituvching bilan gaplashganing ma’qul." }, hl: "I think you should" },
          {
            en: "I don't think you should buy that phone. It's too expensive.", tr: { ru: "Думаю, тебе не стоит покупать этот телефон. Он слишком дорогой.", uz: "Menimcha, bu telefonni sotib olmaganing ma’qul. U juda qimmat." }, hl: "I don't think you should",
            note: { en: "The negative goes with think, not with should.", ru: "Отрицание ставится к think, а не к should.", uz: "Inkor should ga emas, think ga qo‘shiladi." },
          },
          { en: "You ought to see a dentist about that tooth.", tr: { ru: "Тебе следует сходить к стоматологу с этим зубом.", uz: "O‘sha tishing bilan tish shifokoriga borishing kerak." }, hl: "ought to see" },
          {
            en: "Can you give me some advice about universities?", tr: { ru: "Можешь дать мне совет насчёт университетов?", uz: "Universitetlar haqida maslahat bera olasanmi?" }, hl: "some advice",
            note: { en: "advice is uncountable: some advice, not an advice.", ru: "advice — неисчисляемое: some advice, а не an advice.", uz: "advice — sanalmaydigan ot: some advice, an advice emas." },
          },
          { en: "Children shouldn't spend all day in front of a screen.", tr: { ru: "Детям не стоит весь день проводить перед экраном.", uz: "Bolalar kun bo‘yi ekran oldida o‘tirmasligi kerak." }, hl: "shouldn't spend" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun (uncountable)", def: { en: "words that tell someone what they should do", ru: "слова о том, как лучше поступить (неисчисляемое)", uz: "kimgadir nima qilish kerakligini aytadigan so‘zlar (sanalmaydi)" }, tr: { ru: "совет, советы", uz: "maslahat" }, ex: "My grandfather always gives me good advice.", exTr: { ru: "Дедушка всегда даёт мне хорошие советы.", uz: "Bobom menga doim yaxshi maslahat beradi." } },
          { w: "advise", ipa: "/ədˈvaɪz/", pos: "verb", def: { en: "to tell someone what you think they should do", ru: "советовать кому-то, что делать", uz: "kimgadir nima qilishni maslahat bermoq" }, tr: { ru: "советовать", uz: "maslahat bermoq" }, ex: "The doctor advised me to rest.", exTr: { ru: "Врач посоветовал мне отдохнуть.", uz: "Shifokor menga dam olishni maslahat berdi." } },
          { w: "headache", ipa: "/ˈhedeɪk/", pos: "noun", def: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" }, tr: { ru: "головная боль", uz: "bosh og‘rig‘i" }, ex: "I've got a terrible headache.", exTr: { ru: "У меня ужасно болит голова.", uz: "Boshim qattiq og‘riyapti." } },
          { w: "rest", ipa: "/rest/", pos: "verb", def: { en: "to stop working and relax", ru: "перестать работать и расслабиться", uz: "ishni to‘xtatib, hordiq chiqarmoq" }, tr: { ru: "отдыхать", uz: "dam olmoq" }, ex: "You should rest for a few days.", exTr: { ru: "Тебе нужно отдохнуть несколько дней.", uz: "Bir necha kun dam olishing kerak." } },
          { w: "healthy", ipa: "/ˈhelθi/", pos: "adjective", def: { en: "good for your body; not ill", ru: "полезный для тела; здоровый", uz: "tanaga foydali; sog‘lom" }, tr: { ru: "здоровый, полезный", uz: "sog‘lom, foydali" }, ex: "Fruit is a healthy snack.", exTr: { ru: "Фрукты — полезный перекус.", uz: "Meva — foydali yengil tamaddi." } },
          { w: "exercise", ipa: "/ˈeksəsaɪz/", pos: "verb / noun", def: { en: "to move your body to stay strong and healthy", ru: "двигаться, заниматься физкультурой", uz: "tanani harakatlantirib, jismoniy mashq qilmoq" }, tr: { ru: "заниматься спортом; упражнение", uz: "mashq qilmoq; mashq" }, ex: "You should exercise three times a week.", exTr: { ru: "Тебе стоит заниматься спортом три раза в неделю.", uz: "Haftasiga uch marta mashq qilganing ma’qul." } },
          { w: "worried", ipa: "/ˈwʌrid/", pos: "adjective", def: { en: "thinking a lot about a problem; not calm", ru: "обеспокоенный, переживающий", uz: "biror muammo haqida ko‘p o‘ylaydigan; xavotirdagi" }, tr: { ru: "обеспокоенный", uz: "xavotirli" }, ex: "She is worried about her exam.", exTr: { ru: "Она переживает из-за экзамена.", uz: "U imtihoni haqida xavotirda." } },
          { w: "screen", ipa: "/skriːn/", pos: "noun", def: { en: "the flat part of a phone, computer or TV that shows pictures", ru: "плоская часть телефона, компьютера или телевизора с изображением", uz: "telefon, kompyuter yoki televizorning tasvir chiqadigan tekis qismi" }, tr: { ru: "экран", uz: "ekran" }, ex: "Don't look at a screen before bed.", exTr: { ru: "Не смотри в экран перед сном.", uz: "Uxlashdan oldin ekranga qarama." } },
          { w: "habit", ipa: "/ˈhæbɪt/", pos: "noun", def: { en: "something you do often, almost without thinking", ru: "то, что делаешь часто, почти не думая", uz: "deyarli o‘ylamasdan tez-tez qilinadigan ish" }, tr: { ru: "привычка", uz: "odat" }, ex: "Reading every day is a good habit.", exTr: { ru: "Читать каждый день — хорошая привычка.", uz: "Har kuni kitob o‘qish — yaxshi odat." } },
          { w: "apologise", ipa: "/əˈpɒlədʒaɪz/", pos: "verb", def: { en: "to say sorry", ru: "сказать «извините», попросить прощения", uz: "kechirim so‘ramoq" }, tr: { ru: "извиняться", uz: "uzr so‘ramoq" }, ex: "You should apologise to your sister.", exTr: { ru: "Тебе стоит извиниться перед сестрой.", uz: "Singlingdan uzr so‘raganing ma’qul." } },
          { w: "dentist", ipa: "/ˈdentɪst/", pos: "noun", def: { en: "a doctor for your teeth", ru: "врач, который лечит зубы", uz: "tishlarni davolaydigan shifokor" }, tr: { ru: "стоматолог", uz: "tish shifokori" }, ex: "I go to the dentist twice a year.", exTr: { ru: "Я хожу к стоматологу два раза в год.", uz: "Men tish shifokoriga yiliga ikki marta boraman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Are you OK, Dilnoza? You look tired.", tr: { ru: "Дильноза, ты в порядке? Ты выглядишь уставшей.", uz: "Dilnoza, yaxshimisan? Charchagan ko‘rinasan." } },
          { who: "Dilnoza", voice: "f", text: "I've got a headache, and I can't sleep at night. What should I do?", tr: { ru: "У меня болит голова, и я не могу спать по ночам. Что мне делать?", uz: "Boshim og‘riyapti, kechasi uxlay olmayapman. Nima qilsam bo‘ladi?" } },
          { who: "Timur", voice: "m", text: "Do you use your phone in bed?", tr: { ru: "Ты сидишь в телефоне в постели?", uz: "Yotib olib telefon ko‘rasanmi?" } },
          { who: "Dilnoza", voice: "f", text: "Yes, every night. I watch videos until one o'clock.", tr: { ru: "Да, каждую ночь. Смотрю видео до часу ночи.", uz: "Ha, har kecha. Soat birgacha video ko‘raman." } },
          { who: "Timur", voice: "m", text: "Well, I think you should stop that. You shouldn't look at a screen before bed.", tr: { ru: "Думаю, тебе стоит это прекратить. Перед сном не стоит смотреть в экран.", uz: "Menimcha, buni to‘xtatganing ma’qul. Uxlashdan oldin ekranga qaramaslik kerak." } },
          { who: "Dilnoza", voice: "f", text: "Should I drink coffee in the morning, then? I'm always so sleepy.", tr: { ru: "Тогда, может, пить кофе по утрам? Я всё время такая сонная.", uz: "Unda ertalab kofe ichaymi? Doim uyqum keladi." } },
          { who: "Timur", voice: "m", text: "I don't think you should drink a lot of coffee. Try some green tea and go for a walk.", tr: { ru: "Не думаю, что тебе стоит пить много кофе. Попробуй зелёный чай и прогуляйся.", uz: "Menimcha, ko‘p kofe ichmaganing ma’qul. Ko‘k choy ichib ko‘r va sayr qil." } },
          { who: "Dilnoza", voice: "f", text: "Thanks for the advice, Timur. I'll try it tonight.", tr: { ru: "Спасибо за совет, Тимур. Попробую сегодня же.", uz: "Maslahating uchun rahmat, Timur. Bugun kechasi sinab ko‘raman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You should to drink more water.", right: "You should drink more water.",
            why: { en: "No to after should: should + base verb.", ru: "После should не ставится to: should + начальная форма глагола.", uz: "should dan keyin to qo‘yilmaydi: should + boshlang‘ich shakl." },
          },
          {
            wrong: "He should goes to the doctor.", right: "He should go to the doctor.",
            why: { en: "After should, the verb has no -s, even with he / she.", ru: "После should глагол не получает -s, даже с he / she.", uz: "should dan keyin fe’lga -s qo‘shilmaydi, he / she bilan ham." },
          },
          {
            wrong: "Can you give me an advice?", right: "Can you give me some advice? / …a piece of advice?",
            why: {
              en: "advice is uncountable in English: no a / an, no -s. Say some advice or a piece of advice.",
              ru: "В английском advice — неисчисляемое: без a / an и без -s. Говорите some advice или a piece of advice. Русское «совет» исчисляемое, поэтому ошибка частая.",
              uz: "Ingliz tilida advice sanalmaydi: a / an va -s qo‘shilmaydi. some advice yoki a piece of advice deyiladi.",
            },
          },
          {
            wrong: "What I should do?", right: "What should I do?",
            why: { en: "In questions, should comes before the subject: What should I do?", ru: "В вопросе should стоит перед подлежащим: What should I do?", uz: "So‘roq gapda should egadan oldin keladi: What should I do?" },
          },
          {
            wrong: "Do I should call him?", right: "Should I call him?",
            why: { en: "should makes questions by itself, without do: Should I…?", ru: "should сам образует вопрос, без do: Should I…?", uz: "should so‘roq gapni o‘zi yasaydi, do kerak emas: Should I…?" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-should-e1", kind: "mc", instr: CHOOSE,
          prompt: "You look tired. You ___ go to bed early.",
          options: ["should", "should to", "shoulds"], answer: 0,
          wrong: {
            1: { en: "No to after should.", ru: "После should не бывает to.", uz: "should dan keyin to bo‘lmaydi." },
            2: { en: "should never takes -s.", ru: "should никогда не получает -s.", uz: "should ga hech qachon -s qo‘shilmaydi." },
          },
          hint: { en: "should + base verb.", ru: "should + начальная форма.", uz: "should + boshlang‘ich shakl." },
          why: { en: "You should go to bed early. should has no to and no -s.", ru: "You should go to bed early. У should нет to и -s.", uz: "You should go to bed early. should da to ham, -s ham yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e2", kind: "fill",
          instr: { en: "Write should or shouldn't.", ru: "Впишите should или shouldn't.", uz: "should yoki shouldn't ni yozing." },
          prompt: "You ___ eat so many sweets. They're bad for your teeth.",
          answer: ["shouldn't", "should not"],
          tr: { ru: "Тебе не стоит есть столько сладкого. Это вредно для зубов.", uz: "Shuncha ko‘p shirinlik yemaganing ma’qul. Ular tishlarga zarar." },
          hint: { en: "Bad for your teeth = a bad idea.", ru: "Вредно для зубов — значит, плохая идея.", uz: "Tishlarga zarar — demak, yomon fikr." },
          why: { en: "It's a bad idea, so shouldn't: You shouldn't eat so many sweets.", ru: "Это плохая идея, поэтому shouldn't: You shouldn't eat so many sweets.", uz: "Bu yomon fikr, shuning uchun shouldn't: You shouldn't eat so many sweets." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e3", kind: "match",
          instr: { en: "Match each problem with the best advice.", ru: "Соедините каждую проблему с лучшим советом.", uz: "Har bir muammoni eng mos maslahat bilan moslang." },
          pairs: [
            { en: "I'm always tired.", m: { en: "You should go to bed earlier.", ru: "You should go to bed earlier.", uz: "You should go to bed earlier." } },
            { en: "My tooth hurts.", m: { en: "You should see a dentist.", ru: "You should see a dentist.", uz: "You should see a dentist." } },
            { en: "I want to be healthier.", m: { en: "You should exercise more.", ru: "You should exercise more.", uz: "You should exercise more." } },
            { en: "I was rude to my sister.", m: { en: "You should apologise to her.", ru: "You should apologise to her.", uz: "You should apologise to her." } },
            { en: "I can't understand English films.", m: { en: "You should watch them with subtitles.", ru: "You should watch them with subtitles.", uz: "You should watch them with subtitles." } },
          ],
          hint: { en: "Look for key words: tired → bed, tooth → dentist, rude → sorry.", ru: "Ищите ключевые слова: tired → bed, tooth → dentist, rude → извиниться.", uz: "Kalit so‘zlarni toping: tired → bed, tooth → dentist, rude → uzr so‘rash." },
          why: { en: "Each problem has one logical piece of advice: tired → sleep more, tooth → dentist, healthier → exercise, rude → apologise, films → subtitles.", ru: "У каждой проблемы один логичный совет: устал → спать больше, зуб → стоматолог, здоровье → спорт, грубость → извиниться, фильмы → субтитры.", uz: "Har bir muammoning bitta mantiqiy maslahati bor: charchoq → ko‘proq uxlash, tish → tish shifokori, sog‘liq → mashq, qo‘pollik → uzr so‘rash, filmlar → subtitr." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e4", kind: "order", instr: ORDER_Q,
          words: ["What", "should", "I", "buy", "for", "my", "mother?"], extra: ["do"],
          tr: { ru: "Что мне купить маме?", uz: "Onamga nima sotib olsam bo‘ladi?" },
          hint: { en: "What + should + I + verb… One word is extra.", ru: "What + should + I + глагол… Одно слово лишнее.", uz: "What + should + I + fe’l… Bitta so‘z ortiqcha." },
          why: { en: "What should I buy for my mother? should makes the question, so do is not needed.", ru: "What should I buy for my mother? Вопрос образует should, поэтому do не нужен.", uz: "What should I buy for my mother? Savolni should yasaydi, shuning uchun do kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e5", kind: "mc", instr: CHOOSE,
          prompt: "Should I take an umbrella? — Yes, you ___. It's going to rain.",
          options: ["should", "do", "are"], answer: 0,
          hint: { en: "Short answers repeat the same helping word.", ru: "В кратком ответе повторяется тот же вспомогательный глагол.", uz: "Qisqa javobda o‘sha yordamchi so‘z takrorlanadi." },
          why: { en: "Should I…? — Yes, you should. / No, you shouldn't.", ru: "Краткий ответ повторяет should: Should I…? — Yes, you should. / No, you shouldn't.", uz: "Qisqa javobda should takrorlanadi: Should I…? — Yes, you should. / No, you shouldn't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e6", kind: "mc", instr: CHOOSE,
          prompt: "It's raining hard. I don't think you ___ walk to school today.",
          options: ["should", "shouldn't", "should to"], answer: 0,
          wrong: {
            1: { en: "I don't think is already negative. One negative is enough.", ru: "I don't think уже содержит отрицание. Одного отрицания достаточно.", uz: "I don't think allaqachon inkor. Bitta inkor yetarli." },
            2: { en: "No to after should.", ru: "После should не бывает to.", uz: "should dan keyin to bo‘lmaydi." },
          },
          hint: { en: "Where is the not? Look at the beginning.", ru: "Где уже стоит not? Посмотрите на начало предложения.", uz: "not qayerda turibdi? Gap boshiga qarang." },
          why: { en: "I don't think you should walk = I think it's a bad idea. The negative is in don't think.", ru: "I don't think you should walk — Думаю, тебе не стоит идти пешком. Отрицание уже в don't think.", uz: "I don't think you should walk — Menimcha, piyoda bormaganing ma’qul. Inkor don't think da." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e7", kind: "fix", instr: FIX,
          sentence: "He should studies more for the test.", at: 2, answer: ["study"],
          hint: { en: "Check the verb after should.", ru: "Проверьте глагол после should.", uz: "should dan keyingi fe’lni tekshiring." },
          why: { en: "should + base verb, no -s: He should study more.", ru: "should + начальная форма без -s: He should study more.", uz: "should + -s siz boshlang‘ich shakl: He should study more." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e8", kind: "fix", instr: FIX,
          sentence: "Can you give me an advice about universities?", at: 4, answer: ["some", "any"],
          hint: { en: "Is advice countable?", ru: "Advice — исчисляемое?", uz: "Advice sanaladimi?" },
          why: { en: "advice is uncountable, so no an: Can you give me some advice?", ru: "advice — неисчисляемое, поэтому без an: Can you give me some advice?", uz: "advice sanalmaydi, shuning uchun an qo‘yilmaydi: Can you give me some advice?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e9", kind: "multi",
          instr: { en: "Your friend wants to improve his English. Choose all the good pieces of advice.", ru: "Ваш друг хочет улучшить английский. Выберите все хорошие советы.", uz: "Do‘stingiz ingliz tilini yaxshilamoqchi. Barcha yaxshi maslahatlarni tanlang." },
          prompt: "How can I improve my English?",
          options: [
            "You should watch films in English.",
            "You shouldn't speak English with anyone.",
            "You should learn some new words every day.",
            "You should never read in English.",
            "You should practise with a friend.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Which ideas really help you learn?", ru: "Какие идеи действительно помогают учиться?", uz: "Qaysi fikrlar haqiqatan o‘rganishga yordam beradi?" },
          why: { en: "Films, new words and practice with a friend help. Not speaking and never reading are bad ideas.", ru: "Фильмы, новые слова и практика с другом помогают. Не говорить и никогда не читать — плохие советы.", uz: "Filmlar, yangi so‘zlar va do‘st bilan mashq yordam beradi. Gapirmaslik va hech qachon o‘qimaslik — yomon maslahat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a law, not advice?",
          options: ["You should drink more water.", "In Uzbekistan, drivers must have a driving licence.", "I think you should take a break."], answer: 1,
          hint: { en: "Laws use the strong word.", ru: "Для законов используется сильное слово.", uz: "Qonunlar uchun kuchli so‘z ishlatiladi." },
          why: { en: "Laws are strong rules: must / have to. Should is only advice: the person can choose.", ru: "Законы — строгие правила: must / have to. Should — только совет, человек может выбрать.", uz: "Qonun — qat’iy qoida: must / have to. Should — faqat maslahat, odam o‘zi tanlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e11", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Your tooth hurts? You ought ___ see a dentist.",
          answer: ["to"],
          tr: { ru: "Болит зуб? Тебе следует сходить к стоматологу.", uz: "Tishing og‘riyaptimi? Tish shifokoriga borishing kerak." },
          hint: { en: "ought is always followed by the same small word.", ru: "После ought всегда идёт одно и то же короткое слово.", uz: "ought dan keyin doim bir xil kichik so‘z keladi." },
          why: { en: "ought to + verb = should + verb: You ought to see a dentist.", ru: "ought to + глагол = should + глагол: You ought to see a dentist.", uz: "ought to + fe’l = should + fe’l: You ought to see a dentist." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "often", "should", "I", "water", "this", "plant?"],
          tr: { ru: "Как часто мне поливать это растение?", uz: "Bu gulni qanchalik tez-tez sug‘orishim kerak?" },
          hint: { en: "How often + should + I + verb…?", ru: "How often + should + I + глагол…?", uz: "How often + should + I + fe’l…?" },
          why: { en: "How often should I water this plant? Question word, then should, then the subject.", ru: "How often should I water this plant? Сначала вопросительное слово, потом should, потом подлежащее.", uz: "How often should I water this plant? Avval so‘roq so‘zi, keyin should, keyin ega." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e13", kind: "listen", instr: LISTEN,
          say: "If you want to sleep better, you shouldn't look at your phone in bed. You should read a book instead.",
          prompt: "What does the speaker advise?",
          options: ["Use your phone in bed.", "Read a book before sleep.", "Go to bed later."], answer: 1,
          wrong: { 0: { en: "Listen again: shouldn't look at your phone.", ru: "Послушайте ещё раз: shouldn't look at your phone — не стоит смотреть в телефон.", uz: "Yana tinglang: shouldn't look at your phone — telefonga qaramaslik kerak." } },
          hint: { en: "Listen for should, not shouldn't.", ru: "Ищите should, а не shouldn't.", uz: "shouldn't emas, should ni toping." },
          why: { en: "You should read a book instead (of looking at your phone).", ru: "You should read a book instead — лучше почитать книгу вместо телефона.", uz: "You should read a book instead — telefon o‘rniga kitob o‘qigan ma’qul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e14", kind: "listen", instr: LISTEN,
          say: "Timur, you look worried. I think you should talk to your teacher about the test.",
          prompt: "Who should Timur talk to?",
          options: ["His teacher", "His mother", "His friend"], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Дослушайте предложение до конца.", uz: "Gapni oxirigacha tinglang." },
          why: { en: "I think you should talk to your teacher.", ru: "I think you should talk to your teacher — тебе стоит поговорить с учителем.", uz: "I think you should talk to your teacher — o‘qituvching bilan gaplashganing ma’qul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-should-e15", kind: "dict", instr: DICT,
          say: "You should drink more water every day.",
          answer: ["You should drink more water every day."],
          hint: { en: "Seven words. The l in should is silent: /ʃʊd/.", ru: "Семь слов. Буква l в should не читается: /ʃʊd/.", uz: "Yetti so‘z. should dagi l o‘qilmaydi: /ʃʊd/." },
          why: { en: "You should drink more water every day. Remember: should is spelt with -ould.", ru: "You should drink more water every day. Запомните написание: should с -ould.", uz: "You should drink more water every day. Yozilishini eslang: should — -ould bilan." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Timur. Dilnoza tells you her problems. Read Timur's lines aloud and give advice with should, shouldn't and I think / I don't think you should.",
          ru: "Ролевая игра: вы — Тимур. Дильноза рассказывает о своих проблемах. Прочитайте реплики Тимура вслух и дайте советы с should, shouldn't и I think / I don't think you should.",
          uz: "Rolli o‘yin: siz Timursiz. Dilnoza o‘z muammolarini aytadi. Timurning gaplarini ovoz chiqarib o‘qing va should, shouldn't hamda I think / I don't think you should bilan maslahat bering.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "I want to get fit, but I'm always busy.", tr: { ru: "Я хочу быть в форме, но я всегда занята.", uz: "Sog‘lom va baquvvat bo‘lmoqchiman, lekin doim bandman." } },
          { who: "Timur", voice: "m", text: "I think you should walk to work. It's only twenty minutes.", tr: { ru: "Думаю, тебе стоит ходить на работу пешком. Это всего двадцать минут.", uz: "Menimcha, ishga piyoda borganing ma’qul. Atigi yigirma daqiqa." } },
          { who: "Dilnoza", voice: "f", text: "Should I join a gym too?", tr: { ru: "Мне ещё и в спортзал записаться?", uz: "Sport zaliga ham yozilaymi?" } },
          { who: "Timur", voice: "m", text: "Yes, you should. But you shouldn't go every day at first.", tr: { ru: "Да, стоит. Но сначала не надо ходить каждый день.", uz: "Ha, yozilganing ma’qul. Lekin boshida har kuni bormaganing yaxshi." } },
          { who: "Dilnoza", voice: "f", text: "And what about food? I love fast food.", tr: { ru: "А что с едой? Я обожаю фастфуд.", uz: "Ovqat-chi? Men fastfudni juda yaxshi ko‘raman." } },
          { who: "Timur", voice: "m", text: "I don't think you should eat it every day. You should cook at home more.", tr: { ru: "Думаю, не стоит есть его каждый день. Лучше чаще готовить дома.", uz: "Menimcha, uni har kuni yemaganing ma’qul. Uyda ko‘proq ovqat pishirganing yaxshi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Your friend writes: 'I'm starting at a new school (or job) next week and I'm nervous. What should I do?' Write a reply with at least four pieces of advice. Use should, shouldn't, I think you should and I don't think you should.",
          ru: "Друг пишет: «На следующей неделе я начинаю учиться в новой школе (или работать на новом месте) и волнуюсь. Что мне делать?» Напишите ответ минимум с четырьмя советами. Используйте should, shouldn't, I think you should и I don't think you should.",
          uz: "Do‘stingiz yozadi: «Keyingi hafta yangi maktabda o‘qishni (yoki yangi ishni) boshlayman va hayajondaman. Nima qilsam bo‘ladi?» Kamida to‘rtta maslahat bilan javob yozing. should, shouldn't, I think you should va I don't think you should dan foydalaning.",
        },
        tips: [
          { en: "Start kindly: Don't worry! / That's exciting!", ru: "Начните доброжелательно: Don't worry! / That's exciting!", uz: "Iliq boshlang: Don't worry! / That's exciting!" },
          { en: "should + base verb: you should ask, NOT you should to ask.", ru: "should + начальная форма: you should ask, НЕ you should to ask.", uz: "should + boshlang‘ich shakl: you should ask, you should to ask — XATO." },
          { en: "Give a reason with because: You should sleep well because…", ru: "Добавьте причину с because: You should sleep well because…", uz: "because bilan sabab qo‘shing: You should sleep well because…" },
        ],
        model: "Hi Sara! Don't worry, it's normal to feel nervous. I think you should go to bed early the night before, because you need to feel fresh. You should arrive ten minutes early on the first day. You shouldn't be shy: you should smile and say hello to people. And I don't think you should take your phone out all the time. Good luck! Anna",
        modelTr: {
          ru: "Привет, Сара! Не переживай, волноваться — это нормально. Думаю, накануне тебе стоит лечь пораньше, потому что нужно чувствовать себя бодрой. В первый день лучше прийти на десять минут раньше. Не стесняйся: улыбайся и здоровайся с людьми. И, по-моему, не стоит всё время доставать телефон. Удачи! Анна",
          uz: "Salom, Sara! Xavotir olma, hayajonlanish — tabiiy. Menimcha, bir kun oldin erta yotganing ma’qul, chunki tetik bo‘lishing kerak. Birinchi kuni o‘n daqiqa oldin borganing yaxshi. Uyalma: jilmayib, odamlar bilan salomlash. Va menimcha, telefoningni doim chiqaravermaganing ma’qul. Omad! Anna",
        },
      },
    ],
    quiz: [
      {
        id: "a2-should-q1", kind: "mc", instr: CHOOSE,
        prompt: "She ___ see a doctor about her back.",
        options: ["should", "should to", "shoulds"], answer: 0,
        hint: { en: "should is the same for everyone.", ru: "should одинаков для всех лиц.", uz: "should hamma shaxslar uchun bir xil." },
        why: { en: "She should see a doctor. No -s, no to.", ru: "She should see a doctor. Без -s и без to.", uz: "She should see a doctor. -s ham, to ham yo‘q." },
      },
      {
        id: "a2-should-q2", kind: "fill",
        instr: { en: "Write should or shouldn't.", ru: "Впишите should или shouldn't.", uz: "should yoki shouldn't ni yozing." },
        prompt: "You ___ drive fast near a school. It's dangerous.",
        answer: ["shouldn't", "should not"],
        tr: { ru: "Возле школы не стоит ездить быстро. Это опасно.", uz: "Maktab yonida tez haydamaslik kerak. Bu xavfli." },
        hint: { en: "Dangerous = a bad idea.", ru: "Опасно — значит, плохая идея.", uz: "Xavfli — demak, yomon fikr." },
        why: { en: "A bad idea → shouldn't: You shouldn't drive fast near a school.", ru: "Плохая идея → shouldn't: You shouldn't drive fast near a school.", uz: "Yomon fikr → shouldn't: You shouldn't drive fast near a school." },
      },
      {
        id: "a2-should-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Can I give you an advice?", "Can I give you some advice?", "Can I give you some advices?"], answer: 1,
        hint: { en: "advice is uncountable.", ru: "advice — неисчисляемое.", uz: "advice — sanalmaydigan ot." },
        why: { en: "Uncountable: some advice. No an, no -s.", ru: "Неисчисляемое: some advice. Без an и без -s.", uz: "Sanalmaydi: some advice. an ham, -s ham yo‘q." },
      },
      {
        id: "a2-should-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "should", "I", "wear", "to", "the", "wedding?"], extra: ["do"],
        tr: { ru: "Что мне надеть на свадьбу?", uz: "To‘yga nima kiysam bo‘ladi?" },
        hint: { en: "What + should + I + verb… One word is extra.", ru: "What + should + I + глагол… Одно слово лишнее.", uz: "What + should + I + fe’l… Bitta so‘z ortiqcha." },
        why: { en: "What should I wear to the wedding? No do with should.", ru: "What should I wear to the wedding? С should не нужен do.", uz: "What should I wear to the wedding? should bilan do kerak emas." },
      },
      {
        id: "a2-should-q5", kind: "mc", instr: CHOOSE,
        prompt: "Your friend wants to buy a very expensive phone. You think it's a bad idea. You say:",
        options: ["I don't think you should buy it.", "I don't think you shouldn't buy it.", "I think you don't should buy it."], answer: 0,
        hint: { en: "Put the negative with think.", ru: "Отрицание ставится к think.", uz: "Inkor think ga qo‘shiladi." },
        why: { en: "Natural English: I don't think you should… One negative only, and never don't should.", ru: "Естественно звучит I don't think you should… Одно отрицание, и никогда don't should.", uz: "Tabiiy ingliz tili: I don't think you should… Faqat bitta inkor, don't should esa hech qachon bo‘lmaydi." },
      },
    ],
  },
  {
    id: "a2-may-might", level: "a2", unit: "a2-u6", title: "may, might and could",
    mins: 20, skills: ["grammar", "listening", "vocabulary"],
    goal: {
      en: "You will be able to say that something is possible now or in the future with may, might and could, compare it with will (sure), and make polite requests with Could you…? and Could I / May I…?",
      ru: "Вы сможете говорить, что что-то возможно сейчас или в будущем, с помощью may, might и could, отличать это от will (уверенность) и вежливо просить с помощью Could you…? и Could I / May I…?",
      uz: "Siz may, might va could yordamida biror narsa hozir yoki kelajakda bo‘lishi mumkinligini ayta olasiz, buni will (aniq) bilan farqlay olasiz hamda Could you…? va Could I / May I…? bilan xushmuomala iltimos qila olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "may and might: perhaps", ru: "may и might: возможно", uz: "may va might: balki" },
        body: {
          en: "We use may or might + base verb when something is possible, but we are not sure: It might rain this afternoon. She may be at home now. May and might mean almost the same; might is a little more common in speaking. They are the same for all persons: no -s, no to. The negative is may not / might not (we don't say mayn't). Will is different: it means we are sure.",
          ru: "May или might + начальная форма глагола используются, когда что-то возможно, но мы не уверены: It might rain this afternoon — Днём, возможно, пойдёт дождь. She may be at home now — Может быть, она сейчас дома. May и might значат почти одно и то же; might чуть чаще встречается в разговоре. Они одинаковы для всех лиц: без -s и без to. Отрицание — may not / might not (mayn't не говорят). Will — другое: так мы говорим, когда уверены.",
          uz: "Biror narsa bo‘lishi mumkin, lekin aniq bilmaganimizda may yoki might + fe’lning boshlang‘ich shakli ishlatiladi: It might rain this afternoon — Tushdan keyin yomg‘ir yog‘ishi mumkin. She may be at home now — Balki u hozir uydadir. May va might deyarli bir xil ma’noda; og‘zaki nutqda might biroz ko‘proq ishlatiladi. Ular barcha shaxslar uchun bir xil: -s ham, to ham yo‘q. Inkori — may not / might not (mayn't deyilmaydi). Will esa boshqacha: u aniqlikni bildiradi.",
        },
        rules: [
          { en: "+ It might rain. · She may come later.", ru: "Утверждение: It might rain. · She may come later.", uz: "Bo‘lishli: It might rain. · She may come later." },
          { en: "− I might not have time. · He may not know.", ru: "Отрицание: I might not have time. · He may not know.", uz: "Inkor: I might not have time. · He may not know." },
          { en: "will = sure: It will be sunny (the forecast says so). might = not sure: It might be sunny.", ru: "will — уверенность: It will be sunny (так говорит прогноз). might — нет уверенности: It might be sunny.", uz: "will — aniq: It will be sunny (ob-havo ma’lumoti shunday). might — aniq emas: It might be sunny." },
          { en: "Maybe (one word) starts a sentence: Maybe she's ill. = She may be ill.", ru: "Maybe (одним словом) стоит в начале предложения: Maybe she's ill. = She may be ill.", uz: "Maybe (bitta so‘z) gap boshida keladi: Maybe she's ill. = She may be ill." },
        ],
        pattern: "will 100% → may / might / could ≈ 50% → might not / may not → won't 0%",
      },
      {
        t: "explain",
        head: { en: "could: possibility and polite requests", ru: "could: возможность и вежливые просьбы", uz: "could: imkoniyat va xushmuomala iltimoslar" },
        body: {
          en: "Could also shows possibility: The roads could be icy tonight. Use it in positive sentences; for 'perhaps not', say might not or may not, because couldn't means 'impossible'. Could is also very useful for polite requests: Could you help me? (you ask someone to do something) and Could I use your phone? (you ask for permission). May I…? is even more polite and a bit formal: May I come in? Do not use may for asking other people to do things: Could you…? (NOT May you…?). Answer requests with: Yes, of course. / Sure. / Sorry, I'm afraid…",
          ru: "Could тоже выражает возможность: The roads could be icy tonight — Вечером дороги могут быть скользкими. Используйте его в утвердительных предложениях; для «может быть, не…» говорите might not или may not, потому что couldn't значит «невозможно». Ещё could очень удобен для вежливых просьб: Could you help me? — Не могли бы вы мне помочь? (просим другого что-то сделать) и Could I use your phone? — Можно воспользоваться вашим телефоном? (просим разрешения). May I…? ещё вежливее и немного официально: May I come in? Просить другого что-то сделать с may нельзя: Could you…? (НЕ May you…?). Ответы: Yes, of course. / Sure. / Sorry, I'm afraid…",
          uz: "Could ham imkoniyatni bildiradi: The roads could be icy tonight — Kechqurun yo‘llar muz bo‘lishi mumkin. Uni bo‘lishli gaplarda ishlating; «balki …maydi» uchun might not yoki may not deng, chunki couldn't «mumkin emas, imkonsiz» degani. Could xushmuomala iltimoslar uchun ham juda qulay: Could you help me? — Menga yordam bera olasizmi? (boshqadan biror ish so‘raymiz) va Could I use your phone? — Telefoningizdan foydalansam maylimi? (ruxsat so‘raymiz). May I…? undan ham xushmuomala va biroz rasmiy: May I come in? Boshqa odamdan biror ish so‘rashda may ishlatilmaydi: Could you…? (May you…? — XATO). Javoblar: Yes, of course. / Sure. / Sorry, I'm afraid…",
        },
        rules: [
          { en: "Possibility: It could snow tomorrow. (positive sentences)", ru: "Возможность: It could snow tomorrow. (в утвердительных предложениях)", uz: "Imkoniyat: It could snow tomorrow. (bo‘lishli gaplarda)" },
          { en: "Asking someone to do something: Could you open the window, please?", ru: "Просьба что-то сделать: Could you open the window, please?", uz: "Biror ishni so‘rash: Could you open the window, please?" },
          { en: "Asking for permission: Could I / May I sit here?", ru: "Просьба о разрешении: Could I / May I sit here?", uz: "Ruxsat so‘rash: Could I / May I sit here?" },
        ],
        pattern: "Could you + verb…? (request) · Could I / May I + verb…? (permission)",
      },
      {
        t: "examples",
        items: [
          { en: "Take an umbrella. It might rain this afternoon.", tr: { ru: "Возьми зонт. Днём может пойти дождь.", uz: "Soyabon ol. Tushdan keyin yomg‘ir yog‘ishi mumkin." }, hl: "might rain" },
          { en: "Madina isn't here. She may be at the library.", tr: { ru: "Мадины здесь нет. Может быть, она в библиотеке.", uz: "Madina bu yerda yo‘q. Balki u kutubxonadadir." }, hl: "may be" },
          { en: "I might not come to the party. I have a lot of homework.", tr: { ru: "Может быть, я не приду на вечеринку. У меня много домашки.", uz: "Ziyofatga kelmasligim mumkin. Uy vazifam ko‘p." }, hl: "might not come" },
          { en: "We may go to Samarkand next weekend, but we aren't sure yet.", tr: { ru: "Может, в следующие выходные мы поедем в Самарканд, но пока не уверены.", uz: "Keyingi dam olish kunlari Samarqandga borishimiz mumkin, lekin hali aniq emas." }, hl: "may go" },
          { en: "Drive carefully. The roads could be icy tonight.", tr: { ru: "Езжай осторожно. Вечером дороги могут быть скользкими.", uz: "Ehtiyot bo‘lib hayda. Kechqurun yo‘llar muz bo‘lishi mumkin." }, hl: "could be" },
          {
            en: "The concert will start at seven. It says so on the ticket.", tr: { ru: "Концерт начнётся в семь. Так написано на билете.", uz: "Konsert soat yettida boshlanadi. Chiptada shunday yozilgan." }, hl: "will start",
            note: { en: "will = we are sure.", ru: "will — мы уверены.", uz: "will — biz aniq bilamiz." },
          },
          { en: "Could you open the window, please?", tr: { ru: "Не могли бы вы открыть окно?", uz: "Derazani ochib bera olasizmi?" }, hl: "Could you" },
          { en: "Could I borrow your pen for a minute?", tr: { ru: "Можно взять твою ручку на минутку?", uz: "Ruchkangizni bir daqiqaga olib tursam bo‘ladimi?" }, hl: "Could I" },
          {
            en: "May I come in? — Yes, of course.", tr: { ru: "Можно войти? — Да, конечно.", uz: "Kirsam maylimi? — Ha, albatta." }, hl: "May I",
            note: { en: "May I…? is very polite, good for teachers and offices.", ru: "May I…? — очень вежливо; подходит для разговора с учителем, в офисе.", uz: "May I…? — juda xushmuomala; o‘qituvchi bilan, idorada gaplashishga mos." },
          },
          {
            en: "Maybe Tom is ill. He may be at home.", tr: { ru: "Может, Том заболел. Может быть, он дома.", uz: "Balki Tom kasaldir. U uyda bo‘lishi mumkin." }, hl: "Maybe",
            note: { en: "Maybe = one word, an adverb. may be = two words, a verb.", ru: "Maybe — одно слово, наречие. may be — два слова, глагол.", uz: "Maybe — bitta so‘z, ravish. may be — ikki so‘z, fe’l." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "maybe", ipa: "/ˈmeɪbi/", pos: "adverb", def: { en: "perhaps; it is possible", ru: "может быть, возможно", uz: "balki, ehtimol" }, tr: { ru: "может быть", uz: "balki" }, ex: "Maybe we'll see you tomorrow.", exTr: { ru: "Может быть, увидимся завтра.", uz: "Balki ertaga ko‘risharmiz." } },
          { w: "perhaps", ipa: "/pəˈhæps/", pos: "adverb", def: { en: "maybe (a little more formal)", ru: "возможно (чуть официальнее, чем maybe)", uz: "balki (maybe dan biroz rasmiyroq)" }, tr: { ru: "возможно", uz: "ehtimol" }, ex: "Perhaps the shop is closed today.", exTr: { ru: "Возможно, магазин сегодня закрыт.", uz: "Ehtimol, do‘kon bugun yopiqdir." } },
          { w: "possible", ipa: "/ˈpɒsəbl/", pos: "adjective", def: { en: "it can happen or be true", ru: "то, что может случиться или быть правдой", uz: "bo‘lishi yoki rost bo‘lishi mumkin bo‘lgan" }, tr: { ru: "возможный", uz: "mumkin" }, ex: "Is it possible to change my ticket?", exTr: { ru: "Можно ли поменять мой билет?", uz: "Chiptamni almashtirish mumkinmi?" } },
          { w: "probably", ipa: "/ˈprɒbəbli/", pos: "adverb", def: { en: "almost sure, about 80%", ru: "почти наверняка, примерно на 80%", uz: "deyarli aniq, taxminan 80%" }, tr: { ru: "вероятно", uz: "ehtimol, katta ehtimol bilan" }, ex: "It will probably be hot tomorrow.", exTr: { ru: "Завтра, вероятно, будет жарко.", uz: "Ertaga katta ehtimol bilan issiq bo‘ladi." } },
          { w: "sure", ipa: "/ʃʊə/", pos: "adjective", def: { en: "knowing something is true; certain", ru: "знающий наверняка, уверенный", uz: "aniq biladigan; ishonchi komil" }, tr: { ru: "уверенный", uz: "amin, aniq" }, ex: "I'm not sure. I might be late.", exTr: { ru: "Я не уверен. Возможно, я опоздаю.", uz: "Aniq bilmayman. Kechikishim mumkin." } },
          { w: "forecast", ipa: "/ˈfɔːkɑːst/", pos: "noun", def: { en: "what experts say about the weather tomorrow or later", ru: "что специалисты говорят о будущей погоде", uz: "mutaxassislarning kelgusi ob-havo haqidagi ma’lumoti" }, tr: { ru: "прогноз", uz: "prognoz, ob-havo ma’lumoti" }, ex: "The forecast says it will snow.", exTr: { ru: "По прогнозу будет снег.", uz: "Prognozga ko‘ra qor yog‘adi." } },
          { w: "umbrella", ipa: "/ʌmˈbrelə/", pos: "noun", def: { en: "a thing you hold over your head when it rains", ru: "то, что держат над головой во время дождя", uz: "yomg‘irda boshga tutiladigan narsa" }, tr: { ru: "зонт", uz: "soyabon" }, ex: "Don't forget your umbrella!", exTr: { ru: "Не забудь зонт!", uz: "Soyaboningni unutma!" } },
          { w: "storm", ipa: "/stɔːm/", pos: "noun", def: { en: "very bad weather with strong wind and rain", ru: "очень плохая погода с сильным ветром и дождём", uz: "kuchli shamol va yomg‘irli juda yomon ob-havo" }, tr: { ru: "буря, гроза", uz: "bo‘ron" }, ex: "There might be a storm tonight.", exTr: { ru: "Сегодня ночью может быть буря.", uz: "Bugun kechasi bo‘ron bo‘lishi mumkin." } },
          { w: "cancel", ipa: "/ˈkænsl/", pos: "verb", def: { en: "to say that a planned event will not happen", ru: "сообщить, что запланированное не состоится", uz: "rejalashtirilgan narsa bo‘lmasligini e’lon qilmoq" }, tr: { ru: "отменять", uz: "bekor qilmoq" }, ex: "They might cancel the match because of the rain.", exTr: { ru: "Матч могут отменить из-за дождя.", uz: "Yomg‘ir tufayli o‘yinni bekor qilishlari mumkin." } },
          { w: "borrow", ipa: "/ˈbɒrəʊ/", pos: "verb", def: { en: "to take something for a short time and give it back", ru: "взять что-то на время и потом вернуть", uz: "biror narsani vaqtincha olib, keyin qaytarmoq" }, tr: { ru: "брать взаймы, одалживать", uz: "qarzga olmoq, vaqtincha olmoq" }, ex: "Could I borrow your charger?", exTr: { ru: "Можно взять твою зарядку?", uz: "Zaryadlovchingni olib tursam bo‘ladimi?" } },
          { w: "traffic", ipa: "/ˈtræfɪk/", pos: "noun", def: { en: "the cars and buses on the road", ru: "машины и автобусы на дороге", uz: "yo‘ldagi mashina va avtobuslar" }, tr: { ru: "движение, пробки", uz: "transport harakati, tirbandlik" }, ex: "There's a lot of traffic, so we might be late.", exTr: { ru: "Большие пробки, так что мы можем опоздать.", uz: "Tirbandlik katta, shuning uchun kechikishimiz mumkin." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Tom, are we still going to the mountains on Saturday?", tr: { ru: "Том, мы всё ещё едем в горы в субботу?", uz: "Tom, shanba kuni toqqa borayapmizmi?" } },
          { who: "Tom", voice: "m", text: "I hope so, but the forecast isn't great. It might rain in the afternoon.", tr: { ru: "Надеюсь, но прогноз не очень. Днём может пойти дождь.", uz: "Umid qilaman, lekin prognoz unchalik yaxshi emas. Tushdan keyin yomg‘ir yog‘ishi mumkin." } },
          { who: "Anna", voice: "f", text: "Oh no. Will it be cold?", tr: { ru: "О нет. Будет холодно?", uz: "Voy. Sovuq bo‘ladimi?" } },
          { who: "Tom", voice: "m", text: "Yes, it will be cold in Chimgan, about five degrees. And there could be some snow at the top.", tr: { ru: "Да, в Чимгане будет холодно, около пяти градусов. А на вершине может быть снег.", uz: "Ha, Chimyonda sovuq bo‘ladi, taxminan besh daraja. Cho‘qqida esa qor bo‘lishi mumkin." } },
          { who: "Anna", voice: "f", text: "Then we should leave early. Could you ask your brother for his car?", tr: { ru: "Тогда нам стоит выехать пораньше. Не мог бы ты попросить машину у брата?", uz: "Unda erta yo‘lga chiqqanimiz ma’qul. Akangdan mashinasini so‘rab bera olasanmi?" } },
          { who: "Tom", voice: "m", text: "I'll ask, but he may need it on Saturday. We might have to take a taxi.", tr: { ru: "Спрошу, но она может понадобиться ему в субботу. Возможно, придётся взять такси.", uz: "So‘rayman, lekin shanba kuni mashina unga kerak bo‘lishi mumkin. Balki taksiga tushishimizga to‘g‘ri kelar." } },
          { who: "Anna", voice: "f", text: "OK. Maybe Olga can come too. She might want to share the taxi.", tr: { ru: "Ладно. Может, Ольга тоже поедет. Возможно, она захочет поехать с нами на такси.", uz: "Mayli. Balki Olga ham borar. U taksiga sherik bo‘lishni xohlashi mumkin." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It might rains tomorrow.", right: "It might rain tomorrow.",
            why: { en: "After may / might / could, the verb has no -s.", ru: "После may / might / could глагол не получает -s.", uz: "may / might / could dan keyin fe’lga -s qo‘shilmaydi." },
          },
          {
            wrong: "She may to come later.", right: "She may come later.",
            why: { en: "No to after may, might or could.", ru: "После may, might и could не ставится to.", uz: "may, might va could dan keyin to qo‘yilmaydi." },
          },
          {
            wrong: "May be I will go to Bukhara.", right: "Maybe I will go to Bukhara. / I may go to Bukhara.",
            why: { en: "At the start of a sentence, write maybe as one word. may be (two words) is a verb: It may be true.", ru: "В начале предложения maybe пишется слитно. may be (раздельно) — это глагол: It may be true.", uz: "Gap boshida maybe qo‘shib yoziladi. may be (ajratib) — fe’l: It may be true." },
          },
          {
            wrong: "I might go not to the party.", right: "I might not go to the party.",
            why: { en: "not comes straight after might / may: might not go.", ru: "not ставится сразу после might / may: might not go.", uz: "not darhol might / may dan keyin keladi: might not go." },
          },
          {
            wrong: "May you help me with this bag?", right: "Could you help me with this bag?",
            why: { en: "To ask someone to do something, use Could you…? or Can you…? May is only for May I / May we…?", ru: "Чтобы попросить кого-то что-то сделать, используйте Could you…? или Can you…? May — только в May I / May we…?", uz: "Kimdandir biror ish so‘rash uchun Could you…? yoki Can you…? ishlating. May faqat May I / May we…? da ishlatiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e1", kind: "mc", instr: CHOOSE,
          prompt: "Take your umbrella. It ___ rain later.",
          options: ["might", "might to", "mights"], answer: 0,
          wrong: {
            1: { en: "No to after might.", ru: "После might не бывает to.", uz: "might dan keyin to bo‘lmaydi." },
            2: { en: "might never takes -s.", ru: "might никогда не получает -s.", uz: "might ga hech qachon -s qo‘shilmaydi." },
          },
          hint: { en: "might + base verb.", ru: "might + начальная форма.", uz: "might + boshlang‘ich shakl." },
          why: { en: "It might rain later. might + base verb, like should and must.", ru: "It might rain later. might + начальная форма, как should и must.", uz: "It might rain later. might + boshlang‘ich shakl, xuddi should va must kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e2", kind: "match",
          instr: { en: "Match each sentence with how sure the speaker is.", ru: "Соедините каждое предложение с тем, насколько уверен говорящий.", uz: "Har bir gapni so‘zlovchi qanchalik aminligi bilan moslang." },
          pairs: [
            { en: "It will rain.", m: { en: "100% sure: yes", ru: "100% уверен: да", uz: "100% aniq: ha" } },
            { en: "It might rain.", m: { en: "perhaps yes, about 50%", ru: "возможно, да, примерно 50%", uz: "balki ha, taxminan 50%" } },
            { en: "It might not rain.", m: { en: "perhaps no, about 50%", ru: "возможно, нет, примерно 50%", uz: "balki yo‘q, taxminan 50%" } },
            { en: "It won't rain.", m: { en: "100% sure: no", ru: "100% уверен: нет", uz: "100% aniq: yo‘q" } },
          ],
          hint: { en: "will / won't = sure. might / might not = not sure.", ru: "will / won't — уверенность. might / might not — неуверенность.", uz: "will / won't — aniq. might / might not — aniq emas." },
          why: { en: "will 100% yes · might ≈ 50% yes · might not ≈ 50% no · won't 100% no.", ru: "will — точно да · might — может быть, да · might not — может быть, нет · won't — точно нет.", uz: "will — aniq ha · might — balki ha · might not — balki yo‘q · won't — aniq yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e3", kind: "fill",
          instr: { en: "Write one word that shows 'perhaps' (not will).", ru: "Впишите одно слово со значением «возможно» (не will).", uz: "«Balki» ma’nosidagi bitta so‘zni yozing (will emas)." },
          prompt: "I'm not sure about tonight, but I ___ go to the cinema with Aziz.",
          answer: ["might", "may", "could"],
          tr: { ru: "Насчёт вечера не уверен, но, может быть, пойду в кино с Азизом.", uz: "Bugun kechqurun haqida aniq emas, lekin Aziz bilan kinoga borishim mumkin." },
          hint: { en: "I'm not sure = possibility.", ru: "I'm not sure — значит, только возможность.", uz: "I'm not sure — demak, faqat imkoniyat." },
          why: { en: "might / may / could + verb = it's possible: I might go to the cinema.", ru: "might / may / could + глагол = это возможно: I might go to the cinema.", uz: "might / may / could + fe’l = bu mumkin: I might go to the cinema." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e4", kind: "mc", instr: CHOOSE,
          prompt: "The train ___ leave at 9.15. It says so on the ticket.",
          options: ["will", "might"], answer: 0,
          wrong: { 1: { en: "The ticket shows the time, so the speaker is sure. might = not sure.", ru: "Время указано на билете, значит, говорящий уверен. might — неуверенность.", uz: "Vaqt chiptada yozilgan, demak so‘zlovchi aniq biladi. might — aniq emaslik." } },
          hint: { en: "Is the speaker sure or not sure?", ru: "Говорящий уверен или нет?", uz: "So‘zlovchi aniq biladimi yoki yo‘qmi?" },
          why: { en: "It's on the ticket, so we are sure: The train will leave at 9.15.", ru: "Это написано на билете, значит, мы уверены: The train will leave at 9.15.", uz: "Bu chiptada yozilgan, demak aniq: The train will leave at 9.15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e5", kind: "fill",
          instr: { en: "Write the negative: it is possible that I won't come.", ru: "Напишите отрицание: возможно, я не приду.", uz: "Inkor shaklini yozing: balki men kelmasman." },
          prompt: "I'm not sure, but I ___ come tomorrow. I'm very busy.",
          answer: ["might not", "may not", "mightn't"],
          tr: { ru: "Я не уверен, но, может быть, завтра не приду. Я очень занят.", uz: "Aniq emas, lekin ertaga kelmasligim mumkin. Juda bandman." },
          hint: { en: "might / may + not.", ru: "might / may + not.", uz: "might / may + not." },
          why: { en: "Possible negative = might not / may not: I might not come tomorrow.", ru: "Возможное отрицание = might not / may not: I might not come tomorrow.", uz: "Ehtimoliy inkor = might not / may not: I might not come tomorrow." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e6", kind: "order", instr: ORDER_Q,
          words: ["Could", "I", "borrow", "your", "dictionary?"], extra: ["to"],
          tr: { ru: "Можно взять твой словарь?", uz: "Lug‘atingni olib tursam bo‘ladimi?" },
          hint: { en: "Could + I + verb…? One word is extra.", ru: "Could + I + глагол…? Одно слово лишнее.", uz: "Could + I + fe’l…? Bitta so‘z ortiqcha." },
          why: { en: "Could I borrow your dictionary? No to after could.", ru: "Could I borrow your dictionary? После could не нужно to.", uz: "Could I borrow your dictionary? could dan keyin to kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e7", kind: "fix", instr: FIX,
          sentence: "It might rains this evening.", at: 2, answer: ["rain"],
          hint: { en: "Check the verb after might.", ru: "Проверьте глагол после might.", uz: "might dan keyingi fe’lni tekshiring." },
          why: { en: "might + base verb, no -s: It might rain this evening.", ru: "might + начальная форма без -s: It might rain this evening.", uz: "might + -s siz boshlang‘ich shakl: It might rain this evening." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e8", kind: "fix", instr: FIX,
          sentence: "She might is at the gym now.", at: 2, answer: ["be"],
          hint: { en: "What is the base form of is?", ru: "Какая начальная форма у is?", uz: "is ning boshlang‘ich shakli qanday?" },
          why: { en: "After might we need the base form be: She might be at the gym now.", ru: "После might нужна начальная форма be: She might be at the gym now.", uz: "might dan keyin boshlang‘ich shakl be kerak: She might be at the gym now." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e9", kind: "mc", instr: CHOOSE,
          prompt: "___ I'll visit my cousins in Bukhara this summer.",
          options: ["Maybe", "May be", "Might"], answer: 0,
          wrong: {
            1: { en: "may be is a verb (She may be tired). At the start, before I'll, we need the adverb maybe.", ru: "may be — это глагол (She may be tired). В начале, перед I'll, нужно наречие maybe.", uz: "may be — fe’l (She may be tired). Gap boshida, I'll dan oldin maybe ravishi kerak." },
            2: { en: "Might is a verb and can't stand before I'll.", ru: "Might — глагол, он не может стоять перед I'll.", uz: "Might — fe’l, u I'll dan oldin kela olmaydi." },
          },
          hint: { en: "We need an adverb, one word.", ru: "Нужно наречие, одно слово.", uz: "Ravish kerak, bitta so‘z." },
          why: { en: "Maybe (one word) = perhaps: Maybe I'll visit my cousins.", ru: "Maybe (слитно) = возможно: Maybe I'll visit my cousins.", uz: "Maybe (qo‘shib) = balki: Maybe I'll visit my cousins." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e10", kind: "multi",
          instr: { en: "Choose all the polite requests.", ru: "Выберите все вежливые просьбы.", uz: "Barcha xushmuomala iltimoslarni tanlang." },
          prompt: "Which sentences ask for help or permission?",
          options: [
            "Could you help me with this bag?",
            "Could I use your phone?",
            "It could be cold tonight.",
            "May I sit here?",
            "It might snow tomorrow.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Requests are questions: Could you…? Could I…? May I…?", ru: "Просьбы — это вопросы: Could you…? Could I…? May I…?", uz: "Iltimoslar — savollar: Could you…? Could I…? May I…?" },
          why: { en: "Could you…? / Could I…? / May I…? are requests. It could be cold and It might snow are about possibility.", ru: "Could you…? / Could I…? / May I…? — просьбы. It could be cold и It might snow — о возможности.", uz: "Could you…? / Could I…? / May I…? — iltimoslar. It could be cold va It might snow — imkoniyat haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e11", kind: "mc", instr: CHOOSE,
          prompt: "Could I open the window? — ___",
          options: ["Yes, of course.", "Yes, you could.", "Yes, I could."], answer: 0,
          wrong: {
            1: { en: "This is a request, not a question about ability. Say Yes, of course / Sure / Go ahead.", ru: "Это просьба, а не вопрос о способности. Отвечают Yes, of course / Sure / Go ahead.", uz: "Bu iltimos, qobiliyat haqidagi savol emas. Yes, of course / Sure / Go ahead deb javob beriladi." },
            2: { en: "The other person wants to open the window, not you. Yes, I could does not answer the request.", ru: "Окно хочет открыть собеседник, а не вы. Yes, I could не отвечает на его просьбу.", uz: "Derazani siz emas, suhbatdoshingiz ochmoqchi. Yes, I could uning iltimosiga javob bo‘lmaydi." },
          },
          hint: { en: "How do we say yes to a polite request?", ru: "Как вежливо согласиться на просьбу?", uz: "Xushmuomala iltimosga qanday rozilik bildiriladi?" },
          why: { en: "To say yes to a request: Yes, of course. / Sure. / Go ahead.", ru: "Согласие на просьбу: Yes, of course. / Sure. / Go ahead.", uz: "Iltimosga rozilik: Yes, of course. / Sure. / Go ahead." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e12", kind: "listen", instr: LISTEN,
          say: "Tomorrow will be sunny in Tashkent, but in the mountains it might snow in the evening.",
          prompt: "What might happen in the mountains?",
          options: ["It might snow.", "It will be sunny all day.", "It might rain in Tashkent."], answer: 0,
          hint: { en: "Listen for might.", ru: "Обратите внимание на might.", uz: "might so‘ziga quloq soling." },
          why: { en: "In the mountains it might snow in the evening. Tashkent will be sunny: that is sure.", ru: "В горах вечером может пойти снег. В Ташкенте будет солнечно — это точно.", uz: "Tog‘larda kechqurun qor yog‘ishi mumkin. Toshkentda quyoshli bo‘ladi — bu aniq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e13", kind: "listen", instr: LISTEN,
          say: "I'm not sure about Saturday. I might go to my friend's wedding, or I might stay at home and study.",
          prompt: "Is the speaker sure about Saturday?",
          options: ["Yes, he will go to the wedding.", "No, he isn't sure.", "Yes, he will stay at home."], answer: 1,
          wrong: { 0: { en: "He says might go, not will go.", ru: "Он говорит might go, а не will go.", uz: "U will go emas, might go deydi." } },
          hint: { en: "How many times do you hear might?", ru: "Сколько раз вы слышите might?", uz: "might necha marta eshitiladi?" },
          why: { en: "I'm not sure… I might go… or I might stay. He hasn't decided.", ru: "I'm not sure… I might go… or I might stay. Он ещё не решил.", uz: "I'm not sure… I might go… or I might stay. U hali qaror qilmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-may-might-e14", kind: "dict", instr: DICT,
          say: "We might go to the mountains next weekend.",
          answer: ["We might go to the mountains next weekend."],
          hint: { en: "might: the gh is silent, /maɪt/.", ru: "might: gh не читается, /maɪt/.", uz: "might: gh o‘qilmaydi, /maɪt/." },
          why: { en: "We might go to the mountains next weekend. Spelling: m-i-g-h-t.", ru: "We might go to the mountains next weekend. Написание: m-i-g-h-t.", uz: "We might go to the mountains next weekend. Yozilishi: m-i-g-h-t." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say two true sentences about your plans: one with might and one with might not.",
          ru: "Послушайте и повторите. Затем скажите два правдивых предложения о своих планах: одно с might и одно с might not.",
          uz: "Tinglang va takrorlang. Keyin rejalaringiz haqida ikkita to‘g‘ri gap ayting: biri might bilan, biri might not bilan.",
        },
        lines: [
          { voice: "f", text: "Take a jacket. It might be cold tonight.", tr: { ru: "Возьми куртку. Вечером может быть холодно.", uz: "Kurtka ol. Kechqurun sovuq bo‘lishi mumkin." } },
          { voice: "m", text: "I might not finish my project today.", tr: { ru: "Возможно, я не закончу проект сегодня.", uz: "Loyihamni bugun tugatolmasligim mumkin." } },
          { voice: "f2", text: "Could you help me with my homework, please?", tr: { ru: "Не мог бы ты помочь мне с домашним заданием?", uz: "Uy vazifamga yordam bera olasanmi, iltimos?" } },
          { voice: "m2", text: "May I ask a question?", tr: { ru: "Можно задать вопрос?", uz: "Savol bersam maylimi?" } },
          { voice: "f", text: "Maybe we'll go to Samarkand in the spring.", tr: { ru: "Может быть, весной мы поедем в Самарканд.", uz: "Balki bahorda Samarqandga borarmiz." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your plans for next weekend or the next holiday. Some things are sure (will), some are only possible (may / might / could), and some might not happen (might not). Finish with one polite request to a friend with Could you…?",
          ru: "Напишите о своих планах на следующие выходные или каникулы. Что-то точно произойдёт (will), что-то только возможно (may / might / could), а что-то может и не случиться (might not). В конце напишите одну вежливую просьбу к другу с Could you…?",
          uz: "Keyingi dam olish kunlari yoki ta’tildagi rejalaringiz haqida yozing. Ba’zi narsalar aniq (will), ba’zilari faqat mumkin (may / might / could), ba’zilari esa bo‘lmasligi mumkin (might not). Oxirida do‘stingizga Could you…? bilan bitta xushmuomala iltimos yozing.",
        },
        tips: [
          { en: "will for sure plans, might for 'maybe' plans.", ru: "will — для точных планов, might — для «может быть».", uz: "will — aniq rejalar uchun, might — «balki» rejalar uchun." },
          { en: "No -s and no to: she might come (NOT she might comes / might to come).", ru: "Без -s и без to: she might come (НЕ she might comes / might to come).", uz: "-s va to siz: she might come (she might comes / might to come — XATO)." },
          { en: "Maybe is one word at the start of a sentence.", ru: "Maybe в начале предложения пишется слитно.", uz: "Gap boshida Maybe qo‘shib yoziladi." },
        ],
        model: "Next weekend will be busy. On Saturday morning I will have my English lesson, because I have it every week. In the afternoon I might go to the new shopping centre with Olga, but it may rain, so we could watch a film at home. On Sunday my cousins might visit us. I might not have time for homework! Aziz, could you send me the maths questions, please?",
        modelTr: {
          ru: "Следующие выходные будут насыщенными. В субботу утром у меня будет урок английского — он у меня каждую неделю. Днём, может быть, пойду с Ольгой в новый торговый центр, но может пойти дождь, так что мы могли бы посмотреть фильм дома. В воскресенье, возможно, к нам приедут двоюродные братья. Может, у меня не будет времени на домашку! Азиз, не мог бы ты прислать мне задания по математике?",
          uz: "Keyingi dam olish kunlari band bo‘ladi. Shanba kuni ertalab ingliz tili darsim bo‘ladi, chunki u har hafta bor. Tushdan keyin Olga bilan yangi savdo markaziga borishim mumkin, lekin yomg‘ir yog‘ishi mumkin, shunda uyda film ko‘rishimiz mumkin. Yakshanba kuni amakivachchalarim kelishi mumkin. Uy vazifasiga vaqtim bo‘lmasligi mumkin! Aziz, matematika savollarini yuborib bera olasanmi, iltimos?",
        },
      },
    ],
    quiz: [
      {
        id: "a2-may-might-q1", kind: "mc", instr: CHOOSE,
        prompt: "Don't wait for me. I ___ late.",
        options: ["might be", "might am", "might to be"], answer: 0,
        hint: { en: "might + base verb (be).", ru: "might + начальная форма (be).", uz: "might + boshlang‘ich shakl (be)." },
        why: { en: "I might be late. After might, use be, not am / is / are.", ru: "I might be late. После might — be, а не am / is / are.", uz: "I might be late. might dan keyin am / is / are emas, be keladi." },
      },
      {
        id: "a2-may-might-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence shows the speaker is NOT sure?",
        options: ["The shop will close at eight.", "The shop may close early today.", "The shop closes at eight."], answer: 1,
        hint: { en: "Which modal verb means 'perhaps'?", ru: "Какой модальный глагол значит «возможно»?", uz: "Qaysi modal fe’l «balki» degan ma’noni beradi?" },
        why: { en: "may = perhaps. will and the Present Simple show the speaker is sure.", ru: "may — «возможно». will и Present Simple показывают уверенность.", uz: "may — «balki». will va Present Simple aniqlikni ko‘rsatadi." },
      },
      {
        id: "a2-may-might-q3", kind: "fill",
        instr: { en: "Write the negative of might (one or two words).", ru: "Напишите отрицательную форму might (одно или два слова).", uz: "might ning inkor shaklini yozing (bir yoki ikki so‘z)." },
        prompt: "Take some money. The café ___ take cards.",
        answer: ["might not", "may not", "mightn't"],
        tr: { ru: "Возьми наличные. В кафе, возможно, не принимают карты.", uz: "Naqd pul ol. Kafeda karta qabul qilinmasligi mumkin." },
        hint: { en: "Perhaps the café doesn't take cards.", ru: "Возможно, кафе не принимает карты.", uz: "Balki kafe karta qabul qilmas." },
        why: { en: "might not / may not = perhaps not: The café might not take cards.", ru: "might not / may not = возможно, нет: The café might not take cards.", uz: "might not / may not = balki yo‘q: The café might not take cards." },
      },
      {
        id: "a2-may-might-q4", kind: "mc", instr: CHOOSE,
        prompt: "You want your teacher to repeat the question. You say:",
        options: ["Could you repeat the question, please?", "May you repeat the question, please?", "You might repeat the question."], answer: 0,
        hint: { en: "You are asking another person to do something.", ru: "Вы просите другого человека что-то сделать.", uz: "Siz boshqa odamdan biror ish so‘rayapsiz." },
        why: { en: "Asking someone to do something: Could you…? (May is only for May I / May we.)", ru: "Просьба что-то сделать: Could you…? (May — только May I / May we.)", uz: "Kimdandir biror ish so‘rash: Could you…? (May faqat May I / May we da.)" },
      },
      {
        id: "a2-may-might-q5", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["May be she is at work.", "Maybe she is at work.", "She maybe at work."], answer: 1,
        hint: { en: "Adverb at the start = one word.", ru: "Наречие в начале = одно слово.", uz: "Gap boshidagi ravish = bitta so‘z." },
        why: { en: "Maybe she is at work (= She may be at work). May be at the start is wrong, and She maybe at work has no verb.", ru: "Maybe she is at work (= She may be at work). May be в начале — ошибка, а в She maybe at work нет глагола.", uz: "Maybe she is at work (= She may be at work). Gap boshida May be — xato, She maybe at work da esa fe’l yo‘q." },
      },
    ],
  },
  {
    id: "a2-advice-f", level: "a2", unit: "a2-u6", title: "Giving advice",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to give advice in different ways (Why don't you…? If I were you, I'd… You'd better… Have you tried…?), ask for advice and answer politely, for example when a friend is stressed about exams.",
      ru: "Вы сможете давать советы разными способами (Why don't you…? If I were you, I'd… You'd better… Have you tried…?), просить совета и вежливо отвечать на него, например когда друг переживает из-за экзаменов.",
      uz: "Siz turli usullarda maslahat bera olasiz (Why don't you…? If I were you, I'd… You'd better… Have you tried…?), maslahat so‘ray olasiz va unga xushmuomala javob qaytara olasiz, masalan do‘stingiz imtihon tufayli xavotirda bo‘lganda.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Four useful ways to give advice", ru: "Четыре полезных способа дать совет", uz: "Maslahat berishning to‘rtta foydali usuli" },
        body: {
          en: "Should is not the only way to give advice. Native speakers often use these phrases. Learn each one with the verb form that comes after it. If I were you, I'd… is a fixed phrase: just learn it as it is (we use were for all persons here; you will study the grammar at B1). You'd better is short for you had better: it is strong advice, almost a warning, so it is not polite with a teacher or a boss.",
          ru: "Should — не единственный способ дать совет. Носители языка часто используют следующие фразы. Учите каждую вместе с формой глагола, которая идёт после неё. If I were you, I'd… (На твоём месте я бы…) — готовая фраза: просто запомните её целиком (здесь were используется для всех лиц, грамматику вы изучите на уровне B1). You'd better — сокращение от you had better: это сильный совет, почти предупреждение («тебе лучше…, а то…»), поэтому с учителем или начальником он звучит невежливо.",
          uz: "Maslahat berishning yagona usuli should emas. Ingliz tilida so‘zlashuvchilar ko‘pincha quyidagi iboralarni ishlatadi. Har birini o‘zidan keyin keladigan fe’l shakli bilan birga yodlang. If I were you, I'd… (Sening o‘rningda bo‘lsam, …gan bo‘lardim) — tayyor ibora: uni yaxlit yodlab oling (bu yerda were barcha shaxslar uchun ishlatiladi, grammatikasini B1 darajasida o‘rganasiz). You'd better — you had better ning qisqargan shakli: bu kuchli maslahat, deyarli ogohlantirish («…ganing yaxshi, aks holda…»), shuning uchun o‘qituvchi yoki rahbarga aytish odobsiz eshitiladi.",
        },
        rules: [
          { en: "Why don't you + base verb…? → Why don't you take a break?", ru: "Why don't you + начальная форма…? → Why don't you take a break? (Почему бы тебе не сделать перерыв?)", uz: "Why don't you + boshlang‘ich shakl…? → Why don't you take a break? (Nega tanaffus qilmaysan?)" },
          { en: "If I were you, I'd + base verb → If I were you, I'd talk to the teacher.", ru: "If I were you, I'd + начальная форма → If I were you, I'd talk to the teacher. (На твоём месте я бы поговорил с учителем.)", uz: "If I were you, I'd + boshlang‘ich shakl → If I were you, I'd talk to the teacher. (Sening o‘rningda bo‘lsam, o‘qituvchi bilan gaplashardim.)" },
          { en: "You'd better (not) + base verb → You'd better leave now. You'd better not be late.", ru: "You'd better (not) + начальная форма → You'd better leave now. You'd better not be late. (Тебе лучше не опаздывать.)", uz: "You'd better (not) + boshlang‘ich shakl → You'd better leave now. You'd better not be late. (Kechikmaganing yaxshi.)" },
          { en: "Have you tried + verb-ing…? → Have you tried making a timetable?", ru: "Have you tried + глагол с -ing…? → Have you tried making a timetable? (Ты пробовал составить расписание?)", uz: "Have you tried + -ing li fe’l…? → Have you tried making a timetable? (Jadval tuzib ko‘rdingmi?)" },
        ],
        pattern: "Why don't you + verb? · If I were you, I'd + verb · You'd better (not) + verb · Have you tried + verb-ing?",
      },
      {
        t: "explain",
        head: { en: "Asking for advice and answering it", ru: "Как попросить совета и ответить на него", uz: "Maslahat so‘rash va unga javob berish" },
        body: {
          en: "To ask for advice, say: What should I do? Can you give me some advice? What would you do? When someone gives you advice, thank them, even if you don't agree: That's a good idea, thanks! / I'll try that. / Maybe you're right. / I'm not sure. I've tried that already. A good strategy: first show you understand the problem (Oh no! That sounds hard.), then give one or two pieces of advice, not ten.",
          ru: "Чтобы попросить совета, скажите: What should I do? (Что мне делать?) Can you give me some advice? (Можешь что-нибудь посоветовать?) What would you do? (А ты бы что сделал?) Когда вам дают совет, поблагодарите, даже если не согласны: That's a good idea, thanks! / I'll try that. (Попробую.) / Maybe you're right. (Может, ты прав.) / I'm not sure. I've tried that already. (Не уверен, я уже пробовал.) Хорошая стратегия: сначала покажите, что понимаете проблему (Oh no! That sounds hard. — Ой, звучит тяжело.), потом дайте один-два совета, а не десять.",
          uz: "Maslahat so‘rash uchun: What should I do? (Nima qilsam bo‘ladi?) Can you give me some advice? (Maslahat bera olasanmi?) What would you do? (Sen nima qilarding?) Kimdir maslahat bersa, rozi bo‘lmasangiz ham minnatdorchilik bildiring: That's a good idea, thanks! / I'll try that. (Sinab ko‘raman.) / Maybe you're right. (Balki haqdirsan.) / I'm not sure. I've tried that already. (Bilmadim, buni sinab ko‘rganman.) Yaxshi strategiya: avval muammoni tushunganingizni ko‘rsating (Oh no! That sounds hard. — Voy, qiyin ekan.), keyin o‘nta emas, bir-ikkita maslahat bering.",
        },
        rules: [
          { en: "Ask: What should I do? · Can you give me some advice? · What would you do?", ru: "Просьба: What should I do? · Can you give me some advice? · What would you do?", uz: "So‘rash: What should I do? · Can you give me some advice? · What would you do?" },
          { en: "Accept: That's a good idea. · Thanks, I'll try that.", ru: "Согласие: That's a good idea. · Thanks, I'll try that.", uz: "Qabul qilish: That's a good idea. · Thanks, I'll try that." },
          { en: "Not sure: Maybe, but… · I've tried that already, but it didn't help.", ru: "Сомнение: Maybe, but… · I've tried that already, but it didn't help.", uz: "Ikkilanish: Maybe, but… · I've tried that already, but it didn't help." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Why don't you take a short break and drink some water?", tr: { ru: "Почему бы тебе не сделать небольшой перерыв и не выпить воды?", uz: "Nega qisqa tanaffus qilib, suv ichmaysan?" }, hl: "Why don't you take" },
          { en: "If I were you, I'd make a study timetable.", tr: { ru: "На твоём месте я бы составил расписание занятий.", uz: "Sening o‘rningda bo‘lsam, dars jadvali tuzardim." }, hl: "If I were you, I'd" },
          {
            en: "You'd better go to bed. The exam starts at eight!", tr: { ru: "Тебе лучше лечь спать. Экзамен начинается в восемь!", uz: "Yotganing yaxshi. Imtihon soat sakkizda boshlanadi!" }, hl: "You'd better go",
            note: { en: "Strong advice: there is a problem if you don't.", ru: "Сильный совет: если не послушаешь, будет проблема.", uz: "Kuchli maslahat: quloq solmasang, muammo bo‘ladi." },
          },
          { en: "You'd better not be late again.", tr: { ru: "Тебе лучше больше не опаздывать.", uz: "Boshqa kechikmaganing yaxshi." }, hl: "You'd better not be" },
          {
            en: "Have you tried studying in the library?", tr: { ru: "Ты пробовал заниматься в библиотеке?", uz: "Kutubxonada o‘qib ko‘rdingmi?" }, hl: "Have you tried studying",
            note: { en: "After tried, use the -ing form.", ru: "После tried — форма на -ing.", uz: "tried dan keyin -ing shakli keladi." },
          },
          { en: "Maybe you could ask your sister for help.", tr: { ru: "Может, попросишь сестру помочь?", uz: "Balki opangdan yordam so‘rarsan?" }, hl: "Maybe you could" },
          { en: "I'm so stressed about my exams. What should I do?", tr: { ru: "Я так переживаю из-за экзаменов. Что мне делать?", uz: "Imtihonlar tufayli juda asabiyman. Nima qilsam bo‘ladi?" }, hl: "What should I do" },
          { en: "What would you do in my place?", tr: { ru: "А что бы ты сделал на моём месте?", uz: "Mening o‘rnimda bo‘lsang, nima qilarding?" }, hl: "What would you do" },
          { en: "That's a good idea. Thanks, I'll try that.", tr: { ru: "Хорошая идея. Спасибо, попробую.", uz: "Yaxshi fikr. Rahmat, sinab ko‘raman." }, hl: "That's a good idea" },
          { en: "I've tried that already, but it didn't help.", tr: { ru: "Я уже это пробовал, но не помогло.", uz: "Buni sinab ko‘rganman, lekin foyda bermadi." }, hl: "I've tried that already" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "stressed", ipa: "/strest/", pos: "adjective", def: { en: "worried and nervous because you have too much to do", ru: "напряжённый, в стрессе из-за большого количества дел", uz: "ish ko‘pligidan xavotir va asabiy holatda" }, tr: { ru: "в стрессе", uz: "stressda, asabiy" }, ex: "Madina is stressed about her exams.", exTr: { ru: "Мадина в стрессе из-за экзаменов.", uz: "Madina imtihonlari tufayli stressda." } },
          { w: "nervous", ipa: "/ˈnɜːvəs/", pos: "adjective", def: { en: "a little afraid before something important", ru: "немного напуганный перед чем-то важным", uz: "muhim narsadan oldin biroz qo‘rqqan" }, tr: { ru: "взволнованный, нервный", uz: "hayajonli, asabiy" }, ex: "I always feel nervous before a test.", exTr: { ru: "Я всегда волнуюсь перед тестом.", uz: "Testdan oldin doim hayajonlanaman." } },
          { w: "revise", ipa: "/rɪˈvaɪz/", pos: "verb", def: { en: "to study again what you learned, before an exam", ru: "повторять пройденное перед экзаменом", uz: "imtihondan oldin o‘rganilganlarni takrorlamoq" }, tr: { ru: "повторять (к экзамену)", uz: "takrorlamoq (imtihonga)" }, ex: "I revise for two hours every evening.", exTr: { ru: "Я повторяю материал по два часа каждый вечер.", uz: "Har kuni kechqurun ikki soat takrorlayman." } },
          { w: "timetable", ipa: "/ˈtaɪmteɪbl/", pos: "noun", def: { en: "a plan that shows what you do and when", ru: "план, где указано, что и когда делать", uz: "nima va qachon qilinishini ko‘rsatadigan reja" }, tr: { ru: "расписание", uz: "jadval" }, ex: "Make a timetable for your revision.", exTr: { ru: "Составь расписание для повторения.", uz: "Takrorlash uchun jadval tuz." } },
          { w: "break", ipa: "/breɪk/", pos: "noun", def: { en: "a short rest from work or study", ru: "короткий отдых от работы или учёбы", uz: "ish yoki o‘qishdan qisqa dam" }, tr: { ru: "перерыв", uz: "tanaffus" }, ex: "Take a ten-minute break every hour.", exTr: { ru: "Каждый час делай перерыв на десять минут.", uz: "Har soatda o‘n daqiqalik tanaffus qil." } },
          { w: "calm", ipa: "/kɑːm/", pos: "adjective", def: { en: "relaxed, not worried or angry", ru: "спокойный, без тревоги и злости", uz: "xotirjam, xavotir va jahlsiz" }, tr: { ru: "спокойный", uz: "xotirjam" }, ex: "Stay calm and read the question again.", exTr: { ru: "Сохраняй спокойствие и перечитай вопрос.", uz: "Xotirjam bo‘l va savolni qayta o‘qi." } },
          { w: "deep breath", ipa: "/ˌdiːp ˈbreθ/", pos: "phrase", def: { en: "a long, slow breath to help you relax", ru: "долгий медленный вдох, чтобы успокоиться", uz: "tinchlanish uchun uzoq va sekin nafas" }, tr: { ru: "глубокий вдох", uz: "chuqur nafas" }, ex: "Take a deep breath before you start.", exTr: { ru: "Сделай глубокий вдох, прежде чем начать.", uz: "Boshlashdan oldin chuqur nafas ol." } },
          { w: "concentrate", ipa: "/ˈkɒnsntreɪt/", pos: "verb", def: { en: "to think carefully about one thing only", ru: "думать только об одном, сосредоточиться", uz: "faqat bitta narsa haqida diqqat bilan o‘ylamoq" }, tr: { ru: "сосредоточиться", uz: "diqqatni jamlamoq" }, ex: "I can't concentrate with music on.", exTr: { ru: "Я не могу сосредоточиться под музыку.", uz: "Musiqa qo‘yilgan bo‘lsa, diqqatimni jamlay olmayman." } },
          { w: "suggestion", ipa: "/səˈdʒestʃən/", pos: "noun", def: { en: "an idea that you offer to someone", ru: "идея, которую предлагают кому-то", uz: "kimgadir taklif qilinadigan fikr" }, tr: { ru: "предложение, совет", uz: "taklif" }, ex: "Thanks for the suggestion!", exTr: { ru: "Спасибо за идею!", uz: "Taklifing uchun rahmat!" } },
          { w: "panic", ipa: "/ˈpænɪk/", pos: "verb", def: { en: "to feel so afraid that you can't think clearly", ru: "испугаться так, что трудно ясно думать", uz: "aniq o‘ylay olmaydigan darajada qo‘rqib ketmoq" }, tr: { ru: "паниковать", uz: "vahimaga tushmoq" }, ex: "Don't panic. You have enough time.", exTr: { ru: "Не паникуй. У тебя достаточно времени.", uz: "Vahimaga tushma. Vaqting yetarli." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f2", text: "Madina, what's wrong? You look really worried.", tr: { ru: "Мадина, что случилось? Ты выглядишь очень встревоженной.", uz: "Madina, nima bo‘ldi? Juda xavotirli ko‘rinasan." } },
          { who: "Madina", voice: "f", text: "It's my exams. They start in two weeks, and I'm so stressed. I can't concentrate.", tr: { ru: "Это экзамены. Они начинаются через две недели, и у меня сильный стресс. Не могу сосредоточиться.", uz: "Imtihonlar. Ikki haftadan keyin boshlanadi, juda asabiyman. Diqqatimni jamlay olmayapman." } },
          { who: "Sara", voice: "f2", text: "Oh no, that sounds hard. Have you tried making a study timetable?", tr: { ru: "Ой, звучит тяжело. Ты пробовала составить расписание занятий?", uz: "Voy, qiyin ekan. Dars jadvali tuzib ko‘rdingmi?" } },
          { who: "Madina", voice: "f", text: "No, I usually just study all night.", tr: { ru: "Нет, обычно я просто занимаюсь всю ночь.", uz: "Yo‘q, odatda shunchaki tun bo‘yi o‘qiyman." } },
          { who: "Sara", voice: "f2", text: "If I were you, I'd study in the day and sleep at night. And why don't you take a break every hour?", tr: { ru: "На твоём месте я бы занималась днём, а ночью спала. И почему бы не делать перерыв каждый час?", uz: "Sening o‘rningda bo‘lsam, kunduzi o‘qib, kechasi uxlardim. Yana nega har soatda tanaffus qilmaysan?" } },
          { who: "Madina", voice: "f", text: "That's a good idea. But what about my phone? I check it all the time.", tr: { ru: "Хорошая идея. А что с телефоном? Я всё время в него смотрю.", uz: "Yaxshi fikr. Telefonim-chi? Uni doim tekshiraveraman." } },
          { who: "Sara", voice: "f2", text: "You'd better put it in another room when you study. Trust me, it helps!", tr: { ru: "Тебе лучше оставлять его в другой комнате, когда занимаешься. Поверь, помогает!", uz: "O‘qiyotganingda uni boshqa xonaga qo‘yganing yaxshi. Ishon, yordam beradi!" } },
          { who: "Madina", voice: "f", text: "OK, I'll try that. Thanks for the advice, Sara!", tr: { ru: "Хорошо, попробую. Спасибо за совет, Сара!", uz: "Mayli, sinab ko‘raman. Maslahating uchun rahmat, Sara!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Why you don't ask the teacher?", right: "Why don't you ask the teacher?",
            why: { en: "Question word order: Why + don't + you + verb.", ru: "Порядок слов в вопросе: Why + don't + you + глагол.", uz: "So‘roq gapdagi tartib: Why + don't + you + fe’l." },
          },
          {
            wrong: "You'd better to sleep now.", right: "You'd better sleep now.",
            why: { en: "No to after you'd better: You'd better + base verb.", ru: "После you'd better не ставится to: You'd better + начальная форма.", uz: "you'd better dan keyin to qo‘yilmaydi: You'd better + boshlang‘ich shakl." },
          },
          {
            wrong: "You'd better don't go out.", right: "You'd better not go out.",
            why: { en: "The negative is you'd better not + verb, without don't.", ru: "Отрицание: you'd better not + глагол, без don't.", uz: "Inkori: you'd better not + fe’l, don't siz." },
          },
          {
            wrong: "If I were you, I will study more.", right: "If I were you, I'd study more.",
            why: { en: "The phrase is fixed: If I were you, I'd (= I would)…, not I will.", ru: "Фраза устойчивая: If I were you, I'd (= I would)…, а не I will.", uz: "Ibora o‘zgarmas: If I were you, I'd (= I would)…, I will emas." },
          },
          {
            wrong: "Have you tried to studying in the morning?", right: "Have you tried studying in the morning?",
            why: { en: "As a suggestion, use Have you tried + -ing, with no to.", ru: "В значении совета: Have you tried + -ing, без to.", uz: "Maslahat ma’nosida: Have you tried + -ing, to siz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e1", kind: "match",
          instr: { en: "Match the beginnings and endings.", ru: "Соедините начала и окончания фраз.", uz: "Gaplarning boshi va oxirini moslang." },
          pairs: [
            { en: "Why don't you", m: { en: "…take a short break?", ru: "…take a short break?", uz: "…take a short break?" } },
            { en: "If I were you,", m: { en: "…I'd go to bed earlier.", ru: "…I'd go to bed earlier.", uz: "…I'd go to bed earlier." } },
            { en: "You'd better not", m: { en: "…be late, or the doors will close.", ru: "…be late, or the doors will close.", uz: "…be late, or the doors will close." } },
            { en: "Have you tried", m: { en: "…making a timetable?", ru: "…making a timetable?", uz: "…making a timetable?" } },
          ],
          hint: { en: "Have you tried needs -ing. Why don't you is a question.", ru: "Have you tried требует -ing. Why don't you — вопрос.", uz: "Have you tried dan keyin -ing kerak. Why don't you — savol." },
          why: { en: "Why don't you take…? · If I were you, I'd go… · You'd better not be… · Have you tried making…?", ru: "После Why don't you, I'd и You'd better not — начальная форма, после Have you tried — форма на -ing: Why don't you take…? · If I were you, I'd go… · You'd better not be… · Have you tried making…?", uz: "Why don't you, I'd va You'd better not dan keyin boshlang‘ich shakl, Have you tried dan keyin -ing shakli keladi: Why don't you take…? · If I were you, I'd go… · You'd better not be… · Have you tried making…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e2", kind: "mc", instr: CHOOSE,
          prompt: "Why don't you ___ a break?",
          options: ["take", "to take", "taking"], answer: 0,
          hint: { en: "Why don't you + base verb.", ru: "Why don't you + начальная форма.", uz: "Why don't you + boshlang‘ich shakl." },
          why: { en: "After don't, use the base verb: Why don't you take a break?", ru: "После don't — начальная форма: Why don't you take a break?", uz: "don't dan keyin boshlang‘ich shakl keladi: Why don't you take a break?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e3", kind: "mc", instr: CHOOSE,
          prompt: "Have you tried ___ to music while you study?",
          options: ["listen", "listening", "to listening"], answer: 1,
          wrong: { 0: { en: "After Have you tried, we need the -ing form.", ru: "После Have you tried нужна форма на -ing.", uz: "Have you tried dan keyin -ing shakli kerak." } },
          hint: { en: "tried + verb-ing.", ru: "tried + глагол с -ing.", uz: "tried + -ing li fe’l." },
          why: { en: "Have you tried + -ing: Have you tried listening to music?", ru: "После Have you tried — форма на -ing: Have you tried listening to music?", uz: "Have you tried dan keyin -ing shakli: Have you tried listening to music?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "You'd ___ not be late for the exam. The doors close at nine.",
          answer: ["better"],
          tr: { ru: "Тебе лучше не опаздывать на экзамен. Двери закрывают в девять.", uz: "Imtihonga kechikmaganing yaxshi. Eshiklar soat to‘qqizda yopiladi." },
          hint: { en: "You'd ___ = you had ___.", ru: "You'd ___ = you had ___.", uz: "You'd ___ = you had ___." },
          why: { en: "You'd better not + verb = strong advice: You'd better not be late.", ru: "You'd better not + глагол — сильный совет: You'd better not be late.", uz: "You'd better not + fe’l — kuchli maslahat: You'd better not be late." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e5", kind: "fill",
          instr: { en: "Complete the fixed phrase.", ru: "Закончите устойчивую фразу.", uz: "O‘zgarmas iborani to‘ldiring." },
          prompt: "If I were you, ___ talk to the teacher after class.",
          answer: ["I'd", "I would"],
          tr: { ru: "На твоём месте я бы поговорил с учителем после урока.", uz: "Sening o‘rningda bo‘lsam, darsdan keyin o‘qituvchi bilan gaplashardim." },
          hint: { en: "I + would, short form.", ru: "I + would, можно сокращённо.", uz: "I + would, qisqa shakli ham bo‘ladi." },
          why: { en: "If I were you, I'd (I would) + verb.", ru: "If I were you, I'd (I would) + глагол.", uz: "If I were you, I'd (I would) + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e6", kind: "order", instr: ORDER_Q,
          words: ["Why", "don't", "you", "make", "a", "study", "timetable?"], extra: ["to"],
          tr: { ru: "Почему бы тебе не составить расписание занятий?", uz: "Nega dars jadvali tuzmaysan?" },
          hint: { en: "Why + don't + you + verb… One word is extra.", ru: "Why + don't + you + глагол… Одно слово лишнее.", uz: "Why + don't + you + fe’l… Bitta so‘z ortiqcha." },
          why: { en: "Why don't you make a study timetable? No to after don't.", ru: "Why don't you make a study timetable? После don't не нужно to.", uz: "Why don't you make a study timetable? don't dan keyin to kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e7", kind: "fix", instr: FIX,
          sentence: "If I were you, I will ask for help.", at: 5, answer: ["would", "should"],
          hint: { en: "The phrase is If I were you, I'd…", ru: "Фраза звучит так: If I were you, I'd…", uz: "Ibora shunday: If I were you, I'd…" },
          why: { en: "I'd = I would: If I were you, I would ask for help.", ru: "I'd = I would, а не will: If I were you, I would ask for help.", uz: "I'd = I would, will emas: If I were you, I would ask for help." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e8", kind: "fix", instr: FIX,
          sentence: "Have you tried drink chamomile tea before bed?", at: 3, answer: ["drinking"],
          hint: { en: "What form comes after tried?", ru: "Какая форма идёт после tried?", uz: "tried dan keyin qaysi shakl keladi?" },
          why: { en: "Have you tried + -ing: Have you tried drinking chamomile tea?", ru: "После tried — форма на -ing: Have you tried drinking chamomile tea? (Ты пробовал пить ромашковый чай?)", uz: "tried dan keyin -ing shakli: Have you tried drinking chamomile tea? (Moychechak choyi ichib ko‘rdingmi?)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e9", kind: "mc",
          instr: { en: "Choose the best answer.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
          prompt: "Why don't you go for a walk? It might help. — ___",
          options: ["That's a good idea. Thanks!", "Yes, I don't.", "You're welcome."], answer: 0,
          wrong: {
            1: { en: "Why don't you…? is advice, not a real question about a fact.", ru: "Why don't you…? — это совет, а не настоящий вопрос о факте.", uz: "Why don't you…? — bu maslahat, fakt haqidagi haqiqiy savol emas." },
            2: { en: "You're welcome is the answer to Thank you.", ru: "You're welcome — ответ на Thank you.", uz: "You're welcome — Thank you ga javob." },
          },
          hint: { en: "How do you answer a suggestion?", ru: "Как ответить на предложение?", uz: "Taklifga qanday javob beriladi?" },
          why: { en: "Accept advice with That's a good idea / Thanks, I'll try that.", ru: "На совет отвечают That's a good idea / Thanks, I'll try that.", uz: "Maslahatga That's a good idea / Thanks, I'll try that deb javob beriladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which is the strongest advice, almost a warning?",
          options: ["Why don't you call him?", "You'd better call him now, or he'll be angry.", "Have you tried calling him?"], answer: 1,
          hint: { en: "Which one says something bad will happen?", ru: "Где говорится, что иначе будет плохо?", uz: "Qaysi birida aks holda yomon bo‘lishi aytilgan?" },
          why: { en: "You'd better… is strong: if you don't do it, there is a problem (he'll be angry).", ru: "You'd better… — сильный совет: если не сделаешь, будет проблема (он рассердится).", uz: "You'd better… — kuchli maslahat: qilmasang, muammo bo‘ladi (u jahl qiladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Why don't you ask Aziz?",
            "If I were you, I'd stay at home.",
            "You'd better to hurry.",
            "Have you tried to studying in the library?",
            "Maybe you could drink some water.",
          ],
          answer: [0, 1, 4],
          hint: { en: "Check the verb form after each phrase.", ru: "Проверьте форму глагола после каждой фразы.", uz: "Har bir iboradan keyingi fe’l shaklini tekshiring." },
          why: { en: "You'd better + base verb (no to): You'd better hurry. Have you tried + -ing (no to): Have you tried studying…? The other three are correct.", ru: "You'd better + начальная форма без to: You'd better hurry. Have you tried + -ing без to: Have you tried studying…? Остальные три — верные.", uz: "You'd better + to siz boshlang‘ich shakl: You'd better hurry. Have you tried + to siz -ing: Have you tried studying…? Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e12", kind: "listen", instr: LISTEN,
          say: "I know you're nervous about the exam. Have you tried doing some practice tests? They really helped me last year.",
          prompt: "What does the speaker suggest?",
          options: ["Doing practice tests", "Sleeping more", "Studying with a friend"], answer: 0,
          hint: { en: "Listen after Have you tried…", ru: "Слушайте, что идёт после Have you tried…", uz: "Have you tried… dan keyin nima kelishini tinglang." },
          why: { en: "Have you tried doing some practice tests? = a suggestion to do practice tests.", ru: "Have you tried doing some practice tests? — совет решать пробные тесты.", uz: "Have you tried doing some practice tests? — sinov testlarini yechish maslahati." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e13", kind: "listen", instr: LISTEN,
          say: "Thanks for the advice, but I've tried that already. It didn't help.",
          prompt: "How does the speaker answer the advice?",
          options: ["She will try it tomorrow.", "She tried it before, and it didn't work.", "She thinks it's a great idea."], answer: 1,
          hint: { en: "Listen for already and didn't help.", ru: "Обратите внимание на already и didn't help.", uz: "already va didn't help so‘zlariga quloq soling." },
          why: { en: "I've tried that already. It didn't help. She is polite (thanks), but the advice is not new for her.", ru: "I've tried that already. It didn't help. Она вежлива (thanks), но совет для неё не новый.", uz: "I've tried that already. It didn't help. U xushmuomala (thanks), lekin maslahat unga yangilik emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-advice-f-e14", kind: "dict", instr: DICT,
          say: "Why don't you take a short break?",
          answer: ["Why don't you take a short break?"],
          hint: { en: "Seven words. It is a question.", ru: "Семь слов. Это вопрос.", uz: "Yetti so‘z. Bu savol." },
          why: { en: "Why don't you take a short break? Don't forget the apostrophe in don't.", ru: "Why don't you take a short break? Не забудьте апостроф в don't.", uz: "Why don't you take a short break? don't dagi apostrofni unutmang." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: exam stress. You are Sara. Timur is worried about his exams. Read Sara's lines aloud: show you understand, then give advice with four different phrases.",
          ru: "Ролевая игра: стресс перед экзаменами. Вы — Сара. Тимур переживает из-за экзаменов. Прочитайте реплики Сары вслух: покажите, что понимаете его, и дайте советы четырьмя разными фразами.",
          uz: "Rolli o‘yin: imtihon stressi. Siz Sarasiz. Timur imtihonlari tufayli xavotirda. Saraning gaplarini ovoz chiqarib o‘qing: uni tushunganingizni ko‘rsating va to‘rtta turli ibora bilan maslahat bering.",
        },
        lines: [
          { who: "Timur", voice: "m", text: "I've got three exams next week, and I can't sleep. What should I do?", tr: { ru: "На следующей неделе у меня три экзамена, и я не могу спать. Что мне делать?", uz: "Keyingi hafta uchta imtihonim bor, uxlay olmayapman. Nima qilsam bo‘ladi?" } },
          { who: "Sara", voice: "f2", text: "Oh no, that sounds hard. Have you tried going for a walk in the evening?", tr: { ru: "Ой, звучит тяжело. Ты пробовал гулять по вечерам?", uz: "Voy, qiyin ekan. Kechqurun sayr qilib ko‘rdingmi?" } },
          { who: "Timur", voice: "m", text: "No, I study until midnight every day.", tr: { ru: "Нет, я каждый день занимаюсь до полуночи.", uz: "Yo‘q, har kuni yarim tungacha o‘qiyman." } },
          { who: "Sara", voice: "f2", text: "If I were you, I'd stop at ten. Why don't you make a timetable?", tr: { ru: "На твоём месте я бы заканчивала в десять. Почему бы не составить расписание?", uz: "Sening o‘rningda bo‘lsam, soat o‘nda to‘xtardim. Nega jadval tuzmaysan?" } },
          { who: "Timur", voice: "m", text: "That's a good idea. And what about coffee? I drink five cups a day.", tr: { ru: "Хорошая идея. А что с кофе? Я пью пять чашек в день.", uz: "Yaxshi fikr. Kofe-chi? Kuniga besh piyola ichaman." } },
          { who: "Sara", voice: "f2", text: "You'd better not drink coffee after lunch. Try some tea instead!", tr: { ru: "Тебе лучше не пить кофе после обеда. Попробуй лучше чай!", uz: "Tushlikdan keyin kofe ichmaganing yaxshi. Uning o‘rniga choy ichib ko‘r!" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Your friend writes: 'My exams start next month. I'm stressed, I can't sleep and I can't concentrate. Help!' Write a reply. Show you understand, then give advice with at least four different phrases from this lesson.",
          ru: "Друг пишет: «Через месяц начинаются экзамены. У меня стресс, я не могу спать и сосредоточиться. Помоги!» Напишите ответ. Покажите, что понимаете его, и дайте советы как минимум четырьмя разными фразами из урока.",
          uz: "Do‘stingiz yozadi: «Imtihonlarim keyingi oy boshlanadi. Stressdaman, uxlay olmayapman, diqqatimni jamlay olmayapman. Yordam ber!» Javob yozing. Uni tushunganingizni ko‘rsating, keyin darsdagi kamida to‘rtta turli ibora bilan maslahat bering.",
        },
        tips: [
          { en: "Begin with empathy: Don't panic! / I know how you feel.", ru: "Начните с сочувствия: Don't panic! / I know how you feel.", uz: "Hamdardlikdan boshlang: Don't panic! / I know how you feel." },
          { en: "Use different phrases: Why don't you… / If I were you, I'd… / Have you tried + -ing / You'd better not…", ru: "Используйте разные фразы: Why don't you… / If I were you, I'd… / Have you tried + -ing / You'd better not…", uz: "Turli iboralarni ishlating: Why don't you… / If I were you, I'd… / Have you tried + -ing / You'd better not…" },
          { en: "Finish kindly: Good luck! You can do it!", ru: "Закончите по-доброму: Good luck! You can do it!", uz: "Iliq yakunlang: Good luck! You can do it!" },
        ],
        model: "Hi Timur! Don't panic, I know how you feel. First, why don't you make a revision timetable? Then you can see what to study every day. If I were you, I'd study in the morning, when your head is fresh. Have you tried taking a short break every hour? It really helps me. And you'd better not drink coffee in the evening, because you won't sleep. Good luck! You can do it! Dilnoza",
        modelTr: {
          ru: "Привет, Тимур! Не паникуй, я понимаю, каково тебе. Во-первых, почему бы тебе не составить расписание повторения? Тогда будешь видеть, что учить каждый день. На твоём месте я бы занималась утром, пока голова свежая. Ты пробовал делать короткий перерыв каждый час? Мне это очень помогает. И лучше не пей кофе вечером, а то не уснёшь. Удачи! У тебя всё получится! Дильноза",
          uz: "Salom, Timur! Vahimaga tushma, seni tushunaman. Avvalo, nega takrorlash jadvalini tuzmaysan? Shunda har kuni nima o‘qishni ko‘rib turasan. Sening o‘rningda bo‘lsam, ertalab, boshing tiniq paytda o‘qirdim. Har soatda qisqa tanaffus qilib ko‘rdingmi? Bu menga juda yordam beradi. Kechqurun esa kofe ichmaganing yaxshi, aks holda uxlay olmaysan. Omad! Sen uddalaysan! Dilnoza",
        },
      },
    ],
    quiz: [
      {
        id: "a2-advice-f-q1", kind: "mc", instr: CHOOSE,
        prompt: "Why don't you ___ your teacher for help?",
        options: ["ask", "asking", "to ask"], answer: 0,
        hint: { en: "Why don't you + base verb.", ru: "Why don't you + начальная форма.", uz: "Why don't you + boshlang‘ich shakl." },
        why: { en: "Why don't you ask your teacher for help?", ru: "Why don't you ask your teacher for help? — Почему бы не попросить учителя помочь?", uz: "Why don't you ask your teacher for help? — Nega o‘qituvchingdan yordam so‘ramaysan?" },
      },
      {
        id: "a2-advice-f-q2", kind: "mc", instr: CHOOSE,
        prompt: "It's very cold outside. You'd better ___ a warm coat.",
        options: ["wear", "to wear", "wearing"], answer: 0,
        hint: { en: "You'd better + base verb.", ru: "You'd better + начальная форма.", uz: "You'd better + boshlang‘ich shakl." },
        why: { en: "You'd better wear a warm coat. No to, no -ing.", ru: "You'd better wear a warm coat. Без to и без -ing.", uz: "You'd better wear a warm coat. to ham, -ing ham yo‘q." },
      },
      {
        id: "a2-advice-f-q3", kind: "fill",
        instr: { en: "Write the correct form of do.", ru: "Напишите правильную форму глагола do.", uz: "do fe’lining to‘g‘ri shaklini yozing." },
        prompt: "Have you tried ___ yoga? It helps with stress.",
        answer: ["doing"],
        tr: { ru: "Ты пробовал заниматься йогой? Это помогает при стрессе.", uz: "Yoga bilan shug‘ullanib ko‘rdingmi? Stressga yordam beradi." },
        hint: { en: "tried + -ing.", ru: "tried + -ing.", uz: "tried + -ing." },
        why: { en: "Have you tried doing yoga?", ru: "Have you tried doing yoga? — после tried форма на -ing.", uz: "Have you tried doing yoga? — tried dan keyin -ing shakli." },
      },
      {
        id: "a2-advice-f-q4", kind: "mc",
        instr: { en: "Choose the best answer.", ru: "Выберите лучший ответ.", uz: "Eng yaxshi javobni tanlang." },
        prompt: "If I were you, I'd go to bed early tonight. — ___",
        options: ["You're right. I'll try that.", "No, you aren't me.", "Yes, you were."], answer: 0,
        hint: { en: "Accept the advice politely.", ru: "Вежливо примите совет.", uz: "Maslahatni xushmuomalalik bilan qabul qiling." },
        why: { en: "A polite answer to advice: You're right. / That's a good idea. / I'll try that.", ru: "Вежливый ответ на совет: You're right. / That's a good idea. / I'll try that.", uz: "Maslahatga xushmuomala javob: You're right. / That's a good idea. / I'll try that." },
      },
      {
        id: "a2-advice-f-q5", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["If I were you, I'd buy the cheaper one.", "If I were you, I will buy the cheaper one.", "If I am you, I'd buy the cheaper one."], answer: 0,
        hint: { en: "It's a fixed phrase: were … I'd.", ru: "Это устойчивая фраза: were … I'd.", uz: "Bu o‘zgarmas ibora: were … I'd." },
        why: { en: "If I were you, I'd + verb. Learn it as one block.", ru: "If I were you, I'd + глагол. Запомните как единое целое.", uz: "If I were you, I'd + fe’l. Uni yaxlit yodlang." },
      },
    ],
  },
  {
    id: "a2-rules-read", level: "a2", unit: "a2-u6", title: "Reading: rules and notices",
    mins: 20, skills: ["reading", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to read rules and notices (at school, in a gym, in a library, in a dormitory) and understand quickly what you must do, what is not allowed, what you can do and what is not necessary.",
      ru: "Вы сможете читать правила и объявления (в школе, спортзале, библиотеке, общежитии) и быстро понимать, что нужно делать, что запрещено, что можно и что не обязательно.",
      uz: "Siz qoidalar va e’lonlarni (maktabda, sport zalida, kutubxonada, yotoqxonada) o‘qib, nima qilish kerakligini, nima taqiqlanganini, nima mumkinligini va nima shart emasligini tez tushuna olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The language of rules and notices", ru: "Язык правил и объявлений", uz: "Qoida va e’lonlar tili" },
        body: {
          en: "Notices use short sentences and a few fixed patterns. When you read a rule, ask yourself: is it an obligation (you must do it), a prohibition (you mustn't do it), a permission (you can do it) or no obligation (you don't need to do it)? Look for the key words below. Notices often use phrases like must be switched off: you don't need the grammar now, just learn the meaning.",
          ru: "В объявлениях короткие предложения и несколько устойчивых моделей. Читая правило, спросите себя: это обязанность (нужно сделать), запрет (нельзя), разрешение (можно) или отсутствие обязанности (не обязательно)? Ищите ключевые слова ниже. В объявлениях часто встречаются фразы вроде must be switched off (должны быть выключены): грамматику учить сейчас не нужно, просто запомните значение.",
          uz: "E’lonlarda qisqa gaplar va bir nechta o‘zgarmas qoliplar ishlatiladi. Qoidani o‘qiyotganda o‘zingizdan so‘rang: bu majburiyatmi (qilish kerak), taqiqmi (mumkin emas), ruxsatmi (mumkin) yoki majburiyat yo‘qmi (shart emas)? Quyidagi kalit so‘zlarni qidiring. E’lonlarda must be switched off (o‘chirilgan bo‘lishi kerak) kabi iboralar ko‘p uchraydi: hozir grammatikasini o‘rganish shart emas, ma’nosini eslab qoling.",
        },
        rules: [
          { en: "Obligation: must · have to · … is required · Please… · Always…", ru: "Обязанность: must · have to · … is required (требуется) · Please… · Always…", uz: "Majburiyat: must · have to · … is required (talab qilinadi) · Please… · Always…" },
          { en: "Prohibition: mustn't · Do not / Don't… · No + -ing / No + noun (No smoking, No food) · … is not allowed / not permitted / forbidden", ru: "Запрет: mustn't · Do not / Don't… · No + -ing / No + существительное (No smoking, No food) · … is not allowed / not permitted / forbidden", uz: "Taqiq: mustn't · Do not / Don't… · No + -ing / No + ot (No smoking, No food) · … is not allowed / not permitted / forbidden" },
          { en: "Permission: can · may · … is allowed · … are welcome", ru: "Разрешение: can · may · … is allowed · … are welcome (… могут, приглашаются)", uz: "Ruxsat: can · may · … is allowed · … are welcome (… kelishi mumkin)" },
          { en: "No obligation: don't have to · … is free · … is optional", ru: "Нет обязанности: don't have to · … is free (бесплатно) · … is optional (по желанию)", uz: "Majburiyat yo‘q: don't have to · … is free (bepul) · … is optional (ixtiyoriy)" },
        ],
        pattern: "must / have to → DO IT · mustn't / No… / not allowed → DON'T · can / may → OK · don't have to → YOUR CHOICE",
      },
      {
        t: "explain",
        head: { en: "How to read a notice quickly", ru: "Как быстро прочитать объявление", uz: "E’lonni qanday tez o‘qish kerak" },
        body: {
          en: "1) Read the title: where is the notice and who is it for? 2) Read the question before you read the text in detail. 3) Scan for numbers, days and times. 4) Find the key word in the rule (must, not allowed, may, don't have to) and decide what type of rule it is. Be careful with traps: the same word can appear in the text and in a wrong answer.",
          ru: "1) Прочитайте заголовок: где висит объявление и для кого оно? 2) Прочитайте вопрос до того, как читать текст подробно. 3) Быстро найдите числа, дни и время. 4) Найдите в правиле ключевое слово (must, not allowed, may, don't have to) и решите, какого типа это правило. Осторожно с ловушками: одно и то же слово может быть и в тексте, и в неправильном ответе.",
          uz: "1) Sarlavhani o‘qing: e’lon qayerda va kim uchun? 2) Matnni batafsil o‘qishdan oldin savolni o‘qing. 3) Raqamlar, kunlar va vaqtlarni tez toping. 4) Qoidadagi kalit so‘zni toping (must, not allowed, may, don't have to) va bu qaysi turdagi qoida ekanini aniqlang. Tuzoqlardan ehtiyot bo‘ling: bitta so‘z matnda ham, noto‘g‘ri javobda ham bo‘lishi mumkin.",
        },
        rules: [
          { en: "Title → question → numbers and times → key word.", ru: "Заголовок → вопрос → числа и время → ключевое слово.", uz: "Sarlavha → savol → raqam va vaqtlar → kalit so‘z." },
          { en: "don't have to is NOT a prohibition. It means 'not necessary'.", ru: "don't have to — это НЕ запрет. Это значит «не обязательно».", uz: "don't have to — taqiq EMAS. U «shart emas» degani." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Visitors must sign in at reception.", tr: { ru: "Посетители должны зарегистрироваться на ресепшене.", uz: "Tashrif buyuruvchilar qabulxonada ro‘yxatdan o‘tishi shart." }, hl: "must sign in" },
          {
            en: "No smoking.", tr: { ru: "Не курить.", uz: "Chekish mumkin emas." }, hl: "No smoking",
            note: { en: "No + -ing = this activity is not allowed.", ru: "No + -ing = это действие запрещено.", uz: "No + -ing = bu harakat taqiqlangan." },
          },
          {
            en: "Mobile phones must be switched off.", tr: { ru: "Мобильные телефоны должны быть выключены.", uz: "Mobil telefonlar o‘chirilgan bo‘lishi shart." }, hl: "must be switched off",
            note: { en: "= You must switch off your phone.", ru: "= Вы должны выключить телефон.", uz: "= Telefoningizni o‘chirishingiz shart." },
          },
          { en: "Food and drinks are not allowed in the library.", tr: { ru: "В библиотеку нельзя проносить еду и напитки.", uz: "Kutubxonaga ovqat va ichimlik olib kirish mumkin emas." }, hl: "are not allowed" },
          { en: "Glass bottles are not permitted.", tr: { ru: "Стеклянные бутылки запрещены.", uz: "Shisha idishlarga ruxsat berilmaydi." }, hl: "not permitted" },
          { en: "Smoking is forbidden in the building.", tr: { ru: "Курение в здании запрещено.", uz: "Binoda chekish qat’iyan man etiladi." }, hl: "is forbidden" },
          { en: "Do not leave bags in the corridor.", tr: { ru: "Не оставляйте сумки в коридоре.", uz: "Sumkalarni yo‘lakda qoldirmang." }, hl: "Do not leave" },
          { en: "Students may use the computer room after lessons.", tr: { ru: "Ученики могут пользоваться компьютерным классом после уроков.", uz: "O‘quvchilar darsdan keyin kompyuter xonasidan foydalanishi mumkin." }, hl: "may use" },
          { en: "Guests are welcome until 10 pm.", tr: { ru: "Гости могут находиться здесь до 22:00.", uz: "Mehmonlar soat 22:00 gacha kelishi mumkin." }, hl: "are welcome" },
          {
            en: "You don't have to book. Just come in!", tr: { ru: "Записываться не обязательно. Просто заходите!", uz: "Oldindan yozilish shart emas. Shunchaki kiravering!" }, hl: "don't have to book",
            note: { en: "Not necessary, not forbidden.", ru: "Не обязательно — но и не запрещено.", uz: "Shart emas — lekin taqiqlanmagan ham." },
          },
          { en: "A student card is required.", tr: { ru: "Требуется студенческий билет.", uz: "Talabalik guvohnomasi talab qilinadi." }, hl: "is required" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "notice", ipa: "/ˈnəʊtɪs/", pos: "noun", def: { en: "a short text on a wall or board that gives information", ru: "короткий текст на стене или доске с информацией", uz: "devor yoki taxtadagi ma’lumot beruvchi qisqa matn" }, tr: { ru: "объявление", uz: "e’lon" }, ex: "There's a new notice on the door.", exTr: { ru: "На двери новое объявление.", uz: "Eshikda yangi e’lon bor." } },
          { w: "permitted", ipa: "/pəˈmɪtɪd/", pos: "adjective", def: { en: "allowed (a formal word)", ru: "разрешённый (официальное слово)", uz: "ruxsat etilgan (rasmiy so‘z)" }, tr: { ru: "разрешено", uz: "ruxsat etilgan" }, ex: "Dogs are not permitted in the park.", exTr: { ru: "С собаками в парк нельзя.", uz: "Bog‘ga it bilan kirishga ruxsat yo‘q." } },
          { w: "forbidden", ipa: "/fəˈbɪdn/", pos: "adjective", def: { en: "not allowed at all, very strong", ru: "строго запрещённый", uz: "qat’iyan taqiqlangan" }, tr: { ru: "запрещено", uz: "man etilgan" }, ex: "Swimming in the lake is forbidden.", exTr: { ru: "Купаться в озере запрещено.", uz: "Ko‘lda cho‘milish man etilgan." } },
          { w: "required", ipa: "/rɪˈkwaɪəd/", pos: "adjective", def: { en: "necessary because of a rule", ru: "необходимый по правилам", uz: "qoida bo‘yicha zarur" }, tr: { ru: "требуется, обязателен", uz: "talab qilinadi" }, ex: "A passport is required.", exTr: { ru: "Требуется паспорт.", uz: "Pasport talab qilinadi." } },
          { w: "resident", ipa: "/ˈrezɪdənt/", pos: "noun", def: { en: "a person who lives in a place", ru: "человек, который живёт в каком-то месте", uz: "biror joyda yashovchi odam" }, tr: { ru: "житель, проживающий", uz: "yashovchi, istiqomat qiluvchi" }, ex: "All residents get a key.", exTr: { ru: "Все проживающие получают ключ.", uz: "Barcha yashovchilarga kalit beriladi." } },
          { w: "guest", ipa: "/ɡest/", pos: "noun", def: { en: "a person who visits you", ru: "человек, который пришёл к вам в гости", uz: "sizni ko‘rgani kelgan odam" }, tr: { ru: "гость", uz: "mehmon" }, ex: "We have two guests for dinner.", exTr: { ru: "У нас на ужине двое гостей.", uz: "Kechki ovqatga ikkita mehmonimiz bor." } },
          { w: "reception", ipa: "/rɪˈsepʃn/", pos: "noun", def: { en: "the desk near the door where people help visitors", ru: "стойка у входа, где помогают посетителям", uz: "kirish yonidagi tashrif buyuruvchilarga yordam beriladigan joy" }, tr: { ru: "ресепшен, регистратура", uz: "qabulxona, resepshn" }, ex: "Please ask at reception.", exTr: { ru: "Пожалуйста, спросите на ресепшене.", uz: "Iltimos, qabulxonadan so‘rang." } },
          { w: "locker", ipa: "/ˈlɒkə/", pos: "noun", def: { en: "a small cupboard with a lock for your things", ru: "шкафчик с замком для личных вещей", uz: "buyumlar uchun qulfli kichik shkaf" }, tr: { ru: "шкафчик", uz: "shkafcha" }, ex: "Leave your bag in a locker.", exTr: { ru: "Оставьте сумку в шкафчике.", uz: "Sumkangizni shkafchada qoldiring." } },
          { w: "towel", ipa: "/ˈtaʊəl/", pos: "noun", def: { en: "a piece of cloth to make your body dry", ru: "ткань, чтобы вытираться", uz: "badanni quritish uchun mato" }, tr: { ru: "полотенце", uz: "sochiq" }, ex: "Don't forget your towel.", exTr: { ru: "Не забудь полотенце.", uz: "Sochig‘ingni unutma." } },
          { w: "equipment", ipa: "/ɪˈkwɪpmənt/", pos: "noun (uncountable)", def: { en: "the things you need for an activity, e.g. in a gym", ru: "всё, что нужно для занятия, например в спортзале", uz: "biror mashg‘ulot uchun kerakli narsalar, masalan sport zalida" }, tr: { ru: "оборудование, снаряжение", uz: "jihozlar" }, ex: "The gym has new equipment.", exTr: { ru: "В спортзале новое оборудование.", uz: "Sport zalida yangi jihozlar bor." } },
          { w: "switch off", ipa: "/ˌswɪtʃ ˈɒf/", pos: "phrasal verb", def: { en: "to stop a machine or light with a button", ru: "выключить прибор или свет кнопкой", uz: "qurilma yoki chiroqni tugma bilan o‘chirmoq" }, tr: { ru: "выключать", uz: "o‘chirmoq" }, ex: "Please switch off the lights.", exTr: { ru: "Пожалуйста, выключите свет.", uz: "Iltimos, chiroqlarni o‘chiring." } },
          { w: "laundry", ipa: "/ˈlɔːndri/", pos: "noun", def: { en: "a room with washing machines; also clothes to wash", ru: "прачечная; также вещи для стирки", uz: "kir yuvish mashinalari bor xona; yuviladigan kiyimlar" }, tr: { ru: "прачечная, стирка", uz: "kir yuvish xonasi, kir" }, ex: "The laundry is on the ground floor.", exTr: { ru: "Прачечная на первом этаже.", uz: "Kir yuvish xonasi birinchi qavatda." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "No smoke.", right: "No smoking.",
            why: { en: "On signs: No + -ing (No smoking, No parking) or No + noun (No food, No dogs).", ru: "На табличках: No + -ing (No smoking, No parking) или No + существительное (No food, No dogs).", uz: "Belgilarda: No + -ing (No smoking, No parking) yoki No + ot (No food, No dogs)." },
          },
          {
            wrong: "Food is not allow here.", right: "Food is not allowed here.",
            why: { en: "The phrase is is / are (not) allowed, with -ed.", ru: "Правильно: is / are (not) allowed, с окончанием -ed.", uz: "To‘g‘risi: is / are (not) allowed, -ed qo‘shimchasi bilan." },
          },
          {
            wrong: "Visitors must to sign in.", right: "Visitors must sign in.",
            why: { en: "No to after must.", ru: "После must не ставится to.", uz: "must dan keyin to qo‘yilmaydi." },
          },
          {
            wrong: "You don't have to run near the pool. It's dangerous!", right: "You mustn't run near the pool. It's dangerous!",
            why: { en: "Running is dangerous, so it is forbidden: mustn't. don't have to only means 'not necessary'.", ru: "Бегать опасно, значит, это запрещено: mustn't. don't have to значит только «не обязательно».", uz: "Yugurish xavfli, demak taqiqlangan: mustn't. don't have to faqat «shart emas» degani." },
          },
          {
            wrong: "Please to be quiet.", right: "Please be quiet.",
            why: { en: "Please + base verb, no to: Please be quiet. Please switch off your phone.", ru: "Please + начальная форма без to: Please be quiet. Please switch off your phone.", uz: "Please + to siz boshlang‘ich shakl: Please be quiet. Please switch off your phone." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e1", kind: "match",
          instr: { en: "Match each sign with its meaning.", ru: "Соедините каждую табличку с её значением.", uz: "Har bir belgini uning ma’nosi bilan moslang." },
          pairs: [
            { en: "NO PARKING", m: { en: "You mustn't leave your car here.", ru: "Здесь нельзя оставлять машину.", uz: "Bu yerda mashina qoldirish mumkin emas." } },
            { en: "STAFF ONLY", m: { en: "Only workers can go in.", ru: "Входить могут только сотрудники.", uz: "Faqat xodimlar kira oladi." } },
            { en: "KEEP OFF THE GRASS", m: { en: "Don't walk on the grass.", ru: "Не ходите по траве.", uz: "Maysa ustidan yurmang." } },
            { en: "SILENCE, PLEASE", m: { en: "Be quiet.", ru: "Соблюдайте тишину.", uz: "Jim bo‘ling." } },
            { en: "ENTRY FREE", m: { en: "You don't have to pay to go in.", ru: "За вход платить не нужно.", uz: "Kirish uchun pul to‘lash shart emas." } },
          ],
          hint: { en: "Find the key word on each sign: parking, staff, grass, silence, free.", ru: "Найдите ключевое слово на каждой табличке: parking, staff, grass, silence, free.", uz: "Har bir belgidagi kalit so‘zni toping: parking, staff, grass, silence, free." },
          why: { en: "NO PARKING = no cars · STAFF ONLY = workers only · KEEP OFF THE GRASS = don't walk on it · SILENCE = be quiet · ENTRY FREE = no need to pay.", ru: "NO PARKING — парковка запрещена · STAFF ONLY — только для персонала · KEEP OFF THE GRASS — по газону не ходить · SILENCE — тишина · ENTRY FREE — вход бесплатный.", uz: "NO PARKING — mashina qo‘yish mumkin emas · STAFF ONLY — faqat xodimlar uchun · KEEP OFF THE GRASS — maysaga kirmang · SILENCE — jimlik · ENTRY FREE — kirish bepul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e2", kind: "mc", instr: CHOOSE,
          prompt: "A notice says: \"You don't have to bring your own paper.\" What does it mean?",
          options: ["Bringing paper is not allowed.", "Bringing paper is not necessary.", "You must bring paper."], answer: 1,
          wrong: { 0: { en: "That's mustn't. don't have to is not a prohibition.", ru: "Это было бы mustn't. don't have to — не запрет.", uz: "Bu mustn't bo‘lardi. don't have to — taqiq emas." } },
          hint: { en: "don't have to = ?", ru: "don't have to = ?", uz: "don't have to = ?" },
          why: { en: "don't have to = not necessary. You can bring paper if you want, but they will give it to you.", ru: "don't have to — не обязательно. Можно принести бумагу, если хотите, но вам её дадут.", uz: "don't have to — shart emas. Xohlasangiz qog‘oz olib kelishingiz mumkin, lekin sizga berishadi." },
        },
      },
      {
        t: "reading",
        title: "Sunrise School: rules for students",
        text: "Welcome to Sunrise School! Please read these rules carefully.\n\n1. Lessons start at 8.30. Students must arrive on time. If you are late, you have to sign the late book at reception.\n2. All students have to wear the school uniform from Monday to Thursday. On Fridays you don't have to wear it: you can wear your own clothes.\n3. You mustn't use mobile phones in lessons. Please switch them off and keep them in your bag.\n4. Eating is not allowed in the classrooms. You can eat in the canteen or in the garden.\n5. Students may use the computer room after lessons, but they must ask a teacher first.\n6. Be kind to everyone. Bullying is never allowed.",
        tr: {
          ru: "Добро пожаловать в школу «Санрайз»! Пожалуйста, внимательно прочитайте эти правила.\n\n1. Уроки начинаются в 8:30. Ученики должны приходить вовремя. Если вы опоздали, нужно расписаться в журнале опозданий на ресепшене.\n2. С понедельника по четверг все ученики должны носить школьную форму. По пятницам носить её не обязательно: можно приходить в своей одежде.\n3. На уроках нельзя пользоваться мобильными телефонами. Пожалуйста, выключайте их и держите в сумке.\n4. Есть в классах запрещено. Можно есть в столовой или в саду.\n5. Ученики могут пользоваться компьютерным классом после уроков, но сначала должны спросить учителя.\n6. Будьте добры ко всем. Травля никогда не допускается.",
          uz: "Sunrise maktabiga xush kelibsiz! Iltimos, bu qoidalarni diqqat bilan o‘qing.\n\n1. Darslar 8:30 da boshlanadi. O‘quvchilar o‘z vaqtida kelishi shart. Kechiksangiz, qabulxonadagi kechikish daftariga imzo qo‘yishingiz kerak.\n2. Dushanbadan payshanbagacha barcha o‘quvchilar maktab formasini kiyishi kerak. Juma kunlari uni kiyish shart emas: o‘z kiyimingizda kelishingiz mumkin.\n3. Darsda mobil telefondan foydalanish mumkin emas. Iltimos, ularni o‘chirib, sumkangizda saqlang.\n4. Sinf xonalarida ovqatlanish taqiqlangan. Oshxonada yoki bog‘da ovqatlanishingiz mumkin.\n5. O‘quvchilar darsdan keyin kompyuter xonasidan foydalanishi mumkin, lekin avval o‘qituvchidan so‘rashi kerak.\n6. Hammaga mehribon bo‘ling. Birovni kamsitish va tazyiq qilishga hech qachon yo‘l qo‘yilmaydi.",
        },
        note: {
          en: "Bullying = being unkind to a weaker person again and again. Read the questions first, then find the answers in the numbered rules.",
          ru: "Bullying — травля: когда снова и снова обижают более слабого. Сначала прочитайте вопросы, потом ищите ответы в пронумерованных правилах.",
          uz: "Bullying — kuchsizroq odamni qayta-qayta xafa qilish, tazyiq. Avval savollarni o‘qing, keyin javoblarni raqamlangan qoidalardan toping.",
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e3", kind: "mc",
          instr: { en: "Read the school rules. Choose the correct answer.", ru: "Прочитайте школьные правила. Выберите правильный ответ.", uz: "Maktab qoidalarini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What do students have to do if they are late?",
          options: ["Sign the late book at reception", "Go home", "Call their parents"], answer: 0,
          hint: { en: "Look at rule 1.", ru: "Посмотрите правило 1.", uz: "1-qoidaga qarang." },
          why: { en: "Rule 1: If you are late, you have to sign the late book at reception.", ru: "Правило 1: If you are late, you have to sign the late book at reception.", uz: "1-qoida: If you are late, you have to sign the late book at reception." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e4", kind: "mc",
          instr: { en: "Read the school rules. Choose the correct answer.", ru: "Прочитайте школьные правила. Выберите правильный ответ.", uz: "Maktab qoidalarini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Is the uniform necessary on Friday?",
          options: ["Yes, students must wear it.", "No, students don't have to wear it.", "No, students mustn't wear it."], answer: 1,
          wrong: {
            0: { en: "The uniform is for Monday to Thursday only.", ru: "Форма нужна только с понедельника по четверг.", uz: "Forma faqat dushanbadan payshanbagacha kerak." },
            2: { en: "Trap! mustn't = forbidden. The text says you CAN wear your own clothes, not that the uniform is forbidden.", ru: "Ловушка! mustn't — запрещено. В тексте сказано, что МОЖНО прийти в своей одежде, а не что форму носить нельзя.", uz: "Tuzoq! mustn't — taqiqlangan. Matnda o‘z kiyimingizda kelish MUMKIN deyilgan, forma taqiqlangan deyilmagan." },
          },
          hint: { en: "Look at rule 2.", ru: "Посмотрите правило 2.", uz: "2-qoidaga qarang." },
          why: { en: "On Fridays you don't have to wear it = it is not necessary.", ru: "On Fridays you don't have to wear it — по пятницам это не обязательно.", uz: "On Fridays you don't have to wear it — juma kunlari bu shart emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e5", kind: "multi",
          instr: { en: "Read the school rules. Choose all the things that are allowed.", ru: "Прочитайте школьные правила. Выберите всё, что разрешено.", uz: "Maktab qoidalarini o‘qing. Ruxsat etilgan hamma narsani tanlang." },
          prompt: "Which of these can students do?",
          options: [
            "Eat lunch in the garden.",
            "Use their phones in lessons.",
            "Use the computer room after lessons with a teacher's permission.",
            "Eat in the classroom.",
            "Wear their own clothes on Friday.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Look for can and may in rules 2, 4 and 5.", ru: "Ищите can и may в правилах 2, 4 и 5.", uz: "2, 4 va 5-qoidalardan can va may ni toping." },
          why: { en: "Allowed: eating in the garden (rule 4), the computer room after asking (rule 5), own clothes on Friday (rule 2). Phones in lessons and eating in classrooms are not allowed.", ru: "Разрешено: есть в саду (правило 4), компьютерный класс после разрешения учителя (правило 5), своя одежда в пятницу (правило 2). Телефоны на уроках и еда в классе запрещены.", uz: "Ruxsat etilgan: bog‘da ovqatlanish (4-qoida), so‘ragandan keyin kompyuter xonasi (5-qoida), juma kuni o‘z kiyimi (2-qoida). Darsda telefon va sinfda ovqatlanish taqiqlangan." },
        },
      },
      {
        t: "reading",
        title: "Fit Life Gym: rules for members",
        text: "Opening hours: Monday to Saturday, 6 am to 10 pm. Sunday, 8 am to 8 pm.\n\n• Show your membership card at reception every time you come.\n• You must bring a clean towel and wear sports shoes. Outdoor shoes are not allowed in the training area.\n• Please put your bags in a locker. The lockers are free, but you have to bring your own lock.\n• Do not drop weights on the floor. Put all equipment back after you use it.\n• No food in the training area. You may bring water in a plastic bottle. Glass bottles are not permitted.\n• Children under 14 can use the gym only with an adult.\n• Personal trainers are available. You don't have to book one, but you can ask at reception.",
        tr: {
          ru: "Часы работы: с понедельника по субботу с 6:00 до 22:00. Воскресенье — с 8:00 до 20:00.\n\n• Каждый раз показывайте клубную карту на ресепшене.\n• Нужно приносить чистое полотенце и надевать спортивную обувь. В тренировочном зале уличная обувь запрещена.\n• Пожалуйста, оставляйте сумки в шкафчике. Шкафчики бесплатные, но замок нужно приносить свой.\n• Не бросайте гантели и блины на пол. Возвращайте всё оборудование на место после использования.\n• Никакой еды в тренировочном зале. Можно приносить воду в пластиковой бутылке. Стеклянные бутылки запрещены.\n• Дети до 14 лет могут заниматься только со взрослым.\n• Есть персональные тренеры. Записываться к тренеру не обязательно, но можно спросить на ресепшене.",
          uz: "Ish vaqti: dushanbadan shanbagacha 6:00 dan 22:00 gacha. Yakshanba — 8:00 dan 20:00 gacha.\n\n• Har safar kelganingizda a’zolik kartangizni qabulxonada ko‘rsating.\n• Toza sochiq olib kelishingiz va sport poyabzali kiyishingiz shart. Mashg‘ulot zalida ko‘cha poyabzaliga ruxsat yo‘q.\n• Iltimos, sumkangizni shkafchaga qo‘ying. Shkafchalar bepul, lekin qulfni o‘zingiz olib kelishingiz kerak.\n• Og‘irliklarni polga tashlamang. Foydalangandan keyin barcha jihozlarni joyiga qo‘ying.\n• Mashg‘ulot zalida ovqat mumkin emas. Plastik idishda suv olib kelishingiz mumkin. Shisha idishlarga ruxsat berilmaydi.\n• 14 yoshgacha bo‘lgan bolalar sport zalidan faqat kattalar bilan foydalanishi mumkin.\n• Shaxsiy murabbiylar bor. Murabbiyga oldindan yozilish shart emas, lekin qabulxonadan so‘rashingiz mumkin.",
        },
        note: {
          en: "Weights = heavy things you lift in a gym. Notice the different forms: must, have to, not allowed, may, can, don't have to.",
          ru: "Weights — тяжести (гантели, блины), которые поднимают в спортзале. Обратите внимание на разные формы: must, have to, not allowed, may, can, don't have to.",
          uz: "Weights — sport zalida ko‘tariladigan og‘irliklar (gantel va h.k.). Turli shakllarga e’tibor bering: must, have to, not allowed, may, can, don't have to.",
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e6", kind: "multi",
          instr: { en: "Read the gym rules. Choose all the correct answers.", ru: "Прочитайте правила спортзала. Выберите все правильные ответы.", uz: "Sport zali qoidalarini o‘qing. Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "What do members have to bring or wear?",
          options: ["a clean towel", "sports shoes", "a glass bottle", "their own lock", "a personal trainer"],
          answer: [0, 1, 3],
          hint: { en: "Look for must and have to.", ru: "Ищите must и have to.", uz: "must va have to ni qidiring." },
          why: { en: "You must bring a clean towel and wear sports shoes; you have to bring your own lock. Glass bottles are not permitted, and you don't have to book a trainer.", ru: "Нужно принести чистое полотенце, надеть спортивную обувь и принести свой замок. Стеклянные бутылки запрещены, а тренера брать не обязательно.", uz: "Toza sochiq olib kelish, sport poyabzali kiyish va o‘z qulfini olib kelish shart. Shisha idishlar taqiqlangan, murabbiy esa shart emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e7", kind: "mc",
          instr: { en: "Read the gym rules. Choose the correct answer.", ru: "Прочитайте правила спортзала. Выберите правильный ответ.", uz: "Sport zali qoidalarini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "When does the gym close on Sunday?",
          options: ["At 10 pm", "At 8 pm", "At 6 am"], answer: 1,
          wrong: { 0: { en: "10 pm is for Monday to Saturday.", ru: "22:00 — это с понедельника по субботу.", uz: "22:00 — dushanbadan shanbagacha." } },
          hint: { en: "Look at the opening hours at the top.", ru: "Посмотрите на часы работы вверху.", uz: "Yuqoridagi ish vaqtiga qarang." },
          why: { en: "Sunday, 8 am to 8 pm: the gym closes at 8 pm.", ru: "Sunday, 8 am to 8 pm — в воскресенье зал закрывается в 20:00.", uz: "Sunday, 8 am to 8 pm — yakshanba kuni zal 20:00 da yopiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e8", kind: "mc",
          instr: { en: "Read the gym rules. Choose the correct answer.", ru: "Прочитайте правила спортзала. Выберите правильный ответ.", uz: "Sport zali qoidalarini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Timur is 12. Can he use the gym alone?",
          options: ["Yes, any time.", "No, only with an adult.", "Yes, but only on Sunday."], answer: 1,
          hint: { en: "Find the rule about children.", ru: "Найдите правило о детях.", uz: "Bolalar haqidagi qoidani toping." },
          why: { en: "Children under 14 can use the gym only with an adult. 12 is under 14.", ru: "Дети до 14 лет — только со взрослым. 12 меньше 14.", uz: "14 yoshgacha bolalar faqat kattalar bilan. 12 — 14 dan kichik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e9", kind: "fill",
          instr: { en: "Complete with one word from the gym rules.", ru: "Дополните одним словом из правил спортзала.", uz: "Sport zali qoidalaridan bitta so‘z bilan to‘ldiring." },
          prompt: "Glass bottles are not ___ in the gym.",
          answer: ["permitted", "allowed"],
          tr: { ru: "Стеклянные бутылки в спортзале запрещены.", uz: "Sport zalida shisha idishlarga ruxsat berilmaydi." },
          hint: { en: "A formal word for allowed.", ru: "Официальное слово со значением allowed.", uz: "allowed ning rasmiy sinonimi." },
          why: { en: "Glass bottles are not permitted (= not allowed).", ru: "Glass bottles are not permitted (= not allowed) — стеклянные бутылки запрещены.", uz: "Glass bottles are not permitted (= not allowed) — shisha idishlarga ruxsat yo‘q." },
        },
      },
      {
        t: "reading",
        title: "City Library: notice",
        text: "NOTICE: changes in March\n\nDear readers,\nOur library is going to be repaired in March. Please read this notice carefully.\n\n• From 1 to 15 March the reading room on the second floor will be closed. You can still borrow and return books on the first floor.\n• You can borrow up to five books for three weeks. A library card is required. If you return a book late, you have to pay a small fine for every day.\n• Please keep quiet in all rooms. Phone calls are not allowed: you can make them in the hall.\n• You don't have to pay to use the computers, but you must book them at the information desk.\n• Food and drinks are not permitted, except water.\n\nThank you for your understanding!\nCity Library",
        tr: {
          ru: "ОБЪЯВЛЕНИЕ: изменения в марте\n\nУважаемые читатели!\nВ марте в нашей библиотеке будет ремонт. Пожалуйста, внимательно прочитайте это объявление.\n\n• С 1 по 15 марта читальный зал на втором этаже будет закрыт. Брать и сдавать книги по-прежнему можно на первом этаже.\n• Можно взять до пяти книг на три недели. Нужен читательский билет. Если вы вернёте книгу с опозданием, придётся заплатить небольшой штраф за каждый день.\n• Пожалуйста, соблюдайте тишину во всех залах. Телефонные разговоры запрещены: звонить можно в холле.\n• Платить за компьютеры не нужно, но их нужно бронировать на информационной стойке.\n• Еда и напитки запрещены, кроме воды.\n\nСпасибо за понимание!\nГородская библиотека",
          uz: "E’LON: martdagi o‘zgarishlar\n\nHurmatli kitobxonlar!\nKutubxonamiz mart oyida ta’mirlanadi. Iltimos, bu e’lonni diqqat bilan o‘qing.\n\n• 1–15 mart kunlari ikkinchi qavatdagi o‘quv zali yopiq bo‘ladi. Kitob olish va qaytarish birinchi qavatda avvalgidek davom etadi.\n• Uch haftaga beshtagacha kitob olishingiz mumkin. Kutubxona guvohnomasi talab qilinadi. Kitobni kech qaytarsangiz, har bir kun uchun kichik jarima to‘lashingiz kerak.\n• Iltimos, barcha xonalarda jimlikni saqlang. Telefonda gaplashish mumkin emas: qo‘ng‘iroqni zalda (holl) qilishingiz mumkin.\n• Kompyuterlardan foydalanish uchun pul to‘lash shart emas, lekin ularni ma’lumot stolida band qilishingiz kerak.\n• Suvdan tashqari ovqat va ichimliklarga ruxsat berilmaydi.\n\nTushunganingiz uchun rahmat!\nShahar kutubxonasi",
        },
        note: {
          en: "is going to be repaired = workers will repair it. except water = but water is OK.",
          ru: "is going to be repaired — будут ремонтировать. except water — кроме воды (воду можно).",
          uz: "is going to be repaired — ta’mirlanadi. except water — suvdan tashqari (suv mumkin).",
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e10", kind: "mc",
          instr: { en: "Read the library notice. Choose the correct answer.", ru: "Прочитайте объявление библиотеки. Выберите правильный ответ.", uz: "Kutubxona e’lonini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Why will the reading room be closed?",
          options: ["Because the library is going to be repaired.", "Because there are no books.", "Because it is a holiday."], answer: 0,
          hint: { en: "Read the first lines after Dear readers.", ru: "Прочитайте первые строки после Dear readers.", uz: "Dear readers dan keyingi birinchi qatorlarni o‘qing." },
          why: { en: "Our library is going to be repaired in March.", ru: "Our library is going to be repaired in March — в марте ремонт.", uz: "Our library is going to be repaired in March — martda ta’mir." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e11", kind: "mc",
          instr: { en: "Read the library notice. Choose the correct answer.", ru: "Прочитайте объявление библиотеки. Выберите правильный ответ.", uz: "Kutubxona e’lonini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "How long can you keep a book?",
          options: ["One week", "Three weeks", "Five weeks"], answer: 1,
          wrong: { 2: { en: "Trap! Five is the number of books, not weeks.", ru: "Ловушка! Пять — это количество книг, а не недель.", uz: "Tuzoq! Besh — kitoblar soni, haftalar emas." } },
          hint: { en: "Find borrow up to five books for…", ru: "Найдите borrow up to five books for…", uz: "borrow up to five books for… ni toping." },
          why: { en: "You can borrow up to five books for three weeks.", ru: "Можно взять до пяти книг на три недели.", uz: "Beshtagacha kitobni uch haftaga olish mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e12", kind: "mc",
          instr: { en: "Read the library notice. Choose the correct answer.", ru: "Прочитайте объявление библиотеки. Выберите правильный ответ.", uz: "Kutubxona e’lonini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What is true about the computers?",
          options: ["They are free, but you must book them.", "They are not allowed in March.", "They are free, and you don't have to book them."], answer: 0,
          wrong: { 2: { en: "They are free, but booking is necessary: you must book them.", ru: "Они бесплатные, но бронь обязательна: you must book them.", uz: "Ular bepul, lekin band qilish shart: you must book them." } },
          hint: { en: "There are two parts: money and booking.", ru: "Здесь две части: деньги и бронирование.", uz: "Bu yerda ikki qism bor: pul va band qilish." },
          why: { en: "You don't have to pay (free), but you must book them at the information desk.", ru: "Платить не нужно (бесплатно), но бронировать нужно на информационной стойке.", uz: "Pul to‘lash shart emas (bepul), lekin ma’lumot stolida band qilish kerak." },
        },
      },
      {
        t: "reading",
        title: "Green Hall: notice for residents",
        text: "Dear residents,\nPlease remember these rules of our student dormitory.\n\n• Guests are welcome, but they must leave the building by 10 pm. Guests are not allowed to stay overnight.\n• Quiet time is from 11 pm to 7 am. Please don't play loud music at this time.\n• You may use the kitchen from 7 am to 11 pm. You have to clean it after you cook.\n• The laundry room is open every day. You don't have to pay for the washing machines, but you have to bring your own washing powder.\n• Smoking is forbidden everywhere in the building.\n• If you lose your key, you must tell the manager immediately.\n\nThank you, and enjoy your stay!\nThe Manager",
        tr: {
          ru: "Уважаемые жильцы!\nПожалуйста, помните правила нашего студенческого общежития.\n\n• Гости могут приходить, но должны покинуть здание до 22:00. Гостям нельзя оставаться на ночь.\n• Время тишины — с 23:00 до 7:00. Пожалуйста, не включайте громкую музыку в это время.\n• Кухней можно пользоваться с 7:00 до 23:00. После готовки её нужно убрать.\n• Прачечная открыта каждый день. Платить за стиральные машины не нужно, но стиральный порошок нужно приносить свой.\n• Курение запрещено во всём здании.\n• Если вы потеряли ключ, нужно сразу сообщить управляющему.\n\nСпасибо, приятного проживания!\nУправляющий",
          uz: "Hurmatli yashovchilar!\nIltimos, talabalar yotoqxonamizning qoidalarini yodda tuting.\n\n• Mehmonlar kelishi mumkin, lekin ular soat 22:00 gacha binoni tark etishi shart. Mehmonlarga tunab qolish mumkin emas.\n• Jimlik vaqti — 23:00 dan 7:00 gacha. Iltimos, bu vaqtda baland musiqa qo‘ymang.\n• Oshxonadan 7:00 dan 23:00 gacha foydalanishingiz mumkin. Ovqat pishirgandan keyin uni tozalashingiz kerak.\n• Kir yuvish xonasi har kuni ochiq. Kir yuvish mashinalari uchun pul to‘lash shart emas, lekin kir yuvish kukunini o‘zingiz olib kelishingiz kerak.\n• Binoning hamma joyida chekish man etiladi.\n• Kalitingizni yo‘qotsangiz, darhol boshqaruvchiga xabar berishingiz shart.\n\nRahmat, yaxshi yashang!\nBoshqaruvchi",
        },
        note: {
          en: "stay overnight = sleep there until the morning. immediately = at once, very quickly.",
          ru: "stay overnight — остаться на ночь. immediately — немедленно, сразу.",
          uz: "stay overnight — tunab qolmoq. immediately — darhol, zudlik bilan.",
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e13", kind: "mc",
          instr: { en: "Read the dormitory notice. Choose the correct answer.", ru: "Прочитайте объявление общежития. Выберите правильный ответ.", uz: "Yotoqxona e’lonini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Your cousin visits you. Can she stay in your room until midnight?",
          options: ["Yes, guests can stay until midnight.", "No, guests must leave by 10 pm.", "Yes, if she is quiet."], answer: 1,
          hint: { en: "Find the rule about guests.", ru: "Найдите правило о гостях.", uz: "Mehmonlar haqidagi qoidani toping." },
          why: { en: "Guests must leave the building by 10 pm, and they are not allowed to stay overnight.", ru: "Гости должны уйти до 22:00 и не могут оставаться на ночь.", uz: "Mehmonlar 22:00 gacha chiqib ketishi shart va tunab qolishi mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e14", kind: "mc",
          instr: { en: "Read the dormitory notice. Choose the correct answer.", ru: "Прочитайте объявление общежития. Выберите правильный ответ.", uz: "Yotoqxona e’lonini o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What do residents have to do after cooking?",
          options: ["Clean the kitchen", "Tell the manager", "Pay for the kitchen"], answer: 0,
          hint: { en: "Find the rule about the kitchen.", ru: "Найдите правило о кухне.", uz: "Oshxona haqidagi qoidani toping." },
          why: { en: "You have to clean it after you cook.", ru: "You have to clean it after you cook — после готовки нужно убрать кухню.", uz: "You have to clean it after you cook — ovqat pishirgandan keyin oshxonani tozalash kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e15", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "The washing machines are free: residents don't ___ to pay for them.",
          answer: ["have", "need"],
          tr: { ru: "Стиральные машины бесплатные: жильцам не нужно за них платить.", uz: "Kir yuvish mashinalari bepul: yashovchilar ular uchun pul to‘lashi shart emas." },
          hint: { en: "Not necessary = don't ___ to.", ru: "Не обязательно = don't ___ to.", uz: "Shart emas = don't ___ to." },
          why: { en: "don't have to = not necessary: residents don't have to pay.", ru: "don't have to — не обязательно: residents don't have to pay.", uz: "don't have to — shart emas: residents don't have to pay." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e16", kind: "fix", instr: FIX,
          sentence: "Residents must cleans the kitchen after they cook.", at: 2, answer: ["clean"],
          hint: { en: "Check the verb after must.", ru: "Проверьте глагол после must.", uz: "must dan keyingi fe’lni tekshiring." },
          why: { en: "must + base verb: Residents must clean the kitchen.", ru: "must + начальная форма: Residents must clean the kitchen.", uz: "must + boshlang‘ich shakl: Residents must clean the kitchen." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e17", kind: "fix", instr: FIX,
          sentence: "Food are not allowed in the reading room.", at: 1, answer: ["is"],
          hint: { en: "Is food countable?", ru: "Food — исчисляемое?", uz: "Food sanaladimi?" },
          why: { en: "food is uncountable, so it takes is: Food is not allowed.", ru: "food — неисчисляемое, поэтому is: Food is not allowed.", uz: "food sanalmaydi, shuning uchun is: Food is not allowed." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-rules-read-e18", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "gym", "close?"], extra: ["do"],
          tr: { ru: "Во сколько закрывается спортзал?", uz: "Sport zali soat nechada yopiladi?" },
          hint: { en: "What time + does + the gym + verb? One word is extra.", ru: "What time + does + the gym + глагол? Одно слово лишнее.", uz: "What time + does + the gym + fe’l? Bitta so‘z ortiqcha." },
          why: { en: "What time does the gym close? The gym = it, so does, not do.", ru: "What time does the gym close? The gym = it, поэтому does, а не do.", uz: "What time does the gym close? The gym = it, shuning uchun do emas, does." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you want to join a gym. You are Aziz. Read Aziz's lines aloud and ask about the rules. Listen to the receptionist's answers.",
          ru: "Ролевая игра: вы хотите записаться в спортзал. Вы — Азиз. Прочитайте его реплики вслух и спросите о правилах. Послушайте ответы администратора.",
          uz: "Rolli o‘yin: siz sport zaliga yozilmoqchisiz. Siz Azizsiz. Uning gaplarini ovoz chiqarib o‘qing va qoidalar haqida so‘rang. Administrator javoblarini tinglang.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Hello! I'd like to join the gym. What are the rules?", tr: { ru: "Здравствуйте! Я хочу записаться в спортзал. Какие у вас правила?", uz: "Assalomu alaykum! Sport zaliga yozilmoqchiman. Qoidalaringiz qanday?" } },
          { who: "Receptionist", voice: "f", text: "You have to show your card every time, and you must bring a towel.", tr: { ru: "Каждый раз нужно показывать карту и обязательно приносить полотенце.", uz: "Har safar kartangizni ko‘rsatishingiz va albatta sochiq olib kelishingiz kerak." } },
          { who: "Aziz", voice: "m", text: "Do I have to book a trainer?", tr: { ru: "Мне нужно записываться к тренеру?", uz: "Murabbiyga yozilishim shartmi?" } },
          { who: "Receptionist", voice: "f", text: "No, you don't have to. But you can if you want.", tr: { ru: "Нет, не обязательно. Но можно, если хотите.", uz: "Yo‘q, shart emas. Lekin xohlasangiz, mumkin." } },
          { who: "Aziz", voice: "m", text: "Can I bring my little brother? He's twelve.", tr: { ru: "Можно привести младшего брата? Ему двенадцать.", uz: "Ukamni olib kelsam bo‘ladimi? U o‘n ikki yoshda." } },
          { who: "Receptionist", voice: "f", text: "Yes, but he mustn't use the gym alone. He has to stay with you.", tr: { ru: "Да, но ему нельзя заниматься одному. Он должен быть с вами.", uz: "Ha, lekin u zaldan yolg‘iz foydalanishi mumkin emas. U siz bilan birga bo‘lishi kerak." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a notice with 6–8 rules for a place you know: your classroom, your home, a sports club or a computer room. Use different forms: must, have to, mustn't, Please…, No + -ing, … is not allowed, you can / may, you don't have to.",
          ru: "Напишите объявление с 6–8 правилами для знакомого вам места: класса, дома, спортивного клуба или компьютерного класса. Используйте разные формы: must, have to, mustn't, Please…, No + -ing, … is not allowed, you can / may, you don't have to.",
          uz: "O‘zingiz biladigan joy uchun 6–8 ta qoidali e’lon yozing: sinfingiz, uyingiz, sport klubi yoki kompyuter xonasi. Turli shakllardan foydalaning: must, have to, mustn't, Please…, No + -ing, … is not allowed, you can / may, you don't have to.",
        },
        tips: [
          { en: "Start with a title: Computer room: rules for students.", ru: "Начните с заголовка: Computer room: rules for students.", uz: "Sarlavhadan boshlang: Computer room: rules for students." },
          { en: "Mix obligation, prohibition, permission and 'not necessary'.", ru: "Смешайте обязанность, запрет, разрешение и «не обязательно».", uz: "Majburiyat, taqiq, ruxsat va «shart emas» ni aralashtiring." },
          { en: "Keep sentences short and clear, like a real notice.", ru: "Пишите коротко и ясно, как в настоящем объявлении.", uz: "Haqiqiy e’londagi kabi qisqa va aniq yozing." },
        ],
        model: "Computer room: rules for students. The room is open from 2 pm to 6 pm. You must write your name in the book at the door. Please switch off the computer when you finish. No eating or drinking near the computers. Games are not allowed. You mustn't change the settings. You can print five pages a day, and you don't have to pay for them. You may use headphones, but please bring your own.",
        modelTr: {
          ru: "Компьютерный класс: правила для учеников. Класс открыт с 14:00 до 18:00. Нужно записать своё имя в журнал у двери. Пожалуйста, выключайте компьютер, когда закончите. Не есть и не пить рядом с компьютерами. Игры запрещены. Нельзя менять настройки. Можно распечатать пять страниц в день, и платить за них не нужно. Можно пользоваться наушниками, но, пожалуйста, приносите свои.",
          uz: "Kompyuter xonasi: o‘quvchilar uchun qoidalar. Xona 14:00 dan 18:00 gacha ochiq. Eshik oldidagi daftarga ismingizni yozishingiz shart. Iltimos, ishni tugatgach kompyuterni o‘chiring. Kompyuterlar yonida ovqatlanish va ichish mumkin emas. O‘yinlar taqiqlangan. Sozlamalarni o‘zgartirish mumkin emas. Kuniga besh sahifa chop etishingiz mumkin va buning uchun pul to‘lash shart emas. Quloqchindan foydalanishingiz mumkin, lekin iltimos, o‘zingiznikini olib keling.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-rules-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "A sign says: NO PARKING. What does it mean?",
        options: ["You mustn't park here.", "You don't have to park here.", "You can park here for free."], answer: 0,
        hint: { en: "No + -ing = not allowed.", ru: "No + -ing = запрещено.", uz: "No + -ing = taqiqlangan." },
        why: { en: "NO PARKING = parking is not allowed = you mustn't park here.", ru: "NO PARKING — парковка запрещена: you mustn't park here.", uz: "NO PARKING — mashina qo‘yish taqiqlangan: you mustn't park here." },
      },
      {
        id: "a2-rules-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "A café notice says: \"You don't have to book a table.\" What does it mean?",
        options: ["Booking is not allowed.", "Booking is not necessary.", "You must book a table."], answer: 1,
        hint: { en: "don't have to ≠ mustn't.", ru: "don't have to ≠ mustn't.", uz: "don't have to ≠ mustn't." },
        why: { en: "don't have to = not necessary. You can just come in.", ru: "don't have to — не обязательно. Можно просто прийти.", uz: "don't have to — shart emas. Shunchaki kelaverish mumkin." },
      },
      {
        id: "a2-rules-read-q3", kind: "mc", instr: CHOOSE,
        prompt: "\"Students may use the library after lessons.\" This rule gives…",
        options: ["permission", "a prohibition", "an obligation"], answer: 0,
        hint: { en: "What does may mean in a rule?", ru: "Что значит may в правиле?", uz: "Qoidada may nimani bildiradi?" },
        why: { en: "may in a rule = you are allowed to: it is a permission.", ru: "may в правиле — «разрешается»: это разрешение.", uz: "Qoidada may — «ruxsat etiladi»: bu ruxsat." },
      },
      {
        id: "a2-rules-read-q4", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Mobile phones must be switched ___ during the exam.",
        answer: ["off"],
        tr: { ru: "Во время экзамена мобильные телефоны должны быть выключены.", uz: "Imtihon paytida mobil telefonlar o‘chirilgan bo‘lishi shart." },
        hint: { en: "The opposite of switch on.", ru: "Противоположность switch on.", uz: "switch on ning teskarisi." },
        why: { en: "switch off = stop a machine: phones must be switched off.", ru: "switch off — выключить: phones must be switched off.", uz: "switch off — o‘chirmoq: phones must be switched off." },
      },
      {
        id: "a2-rules-read-q5", kind: "multi",
        instr: { en: "Choose all the notices that mean 'it is not allowed'.", ru: "Выберите все объявления со значением «запрещено».", uz: "«Taqiqlangan» ma’nosidagi barcha e’lonlarni tanlang." },
        prompt: "Which notices are prohibitions?",
        options: ["No eating.", "Dogs are not permitted.", "Entry is free.", "Smoking is forbidden.", "Please take a leaflet."],
        answer: [0, 1, 3],
        hint: { en: "Look for No + -ing, not permitted and forbidden.", ru: "Ищите No + -ing, not permitted и forbidden.", uz: "No + -ing, not permitted va forbidden ni qidiring." },
        why: { en: "No eating, not permitted and forbidden are prohibitions. Entry is free and Please take a leaflet are not.", ru: "No eating, not permitted и forbidden — запреты. Entry is free и Please take a leaflet — нет.", uz: "No eating, not permitted va forbidden — taqiqlar. Entry is free va Please take a leaflet — taqiq emas." },
      },
    ],
  },
];
