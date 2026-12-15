/* English Academy · unit b1-u10 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, FIX, LISTEN, DICT } from "./shared";

const MATCH: L3 = { en: "Match the two parts.", ru: "Соедините пары.", uz: "Juftliklarni moslang." };
const MATCH_MEANING: L3 = { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni uning ma’nosi bilan moslang." };
const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const WORDS: L3 = { en: "Write the missing word or words.", ru: "Впишите пропущенное слово или слова.", uz: "Tushib qolgan so‘z yoki so‘zlarni yozing." };
const VERB_FORM: L3 = {
  en: "Write the verb in the correct form: -ing, to + verb or the base verb.",
  ru: "Напишите глагол в правильной форме: -ing, to + глагол или начальная форма.",
  uz: "Fe’lni to‘g‘ri shaklda yozing: -ing, to + fe’l yoki fe’lning asosiy shakli.",
};
const READ_Q: L3 = { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." };
const REPLY: L3 = { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng mos javobni tanlang." };

export const LESSONS: ELesson[] = [
  {
    id: "b1-gerinf", level: "b1", unit: "b1-u10", title: "stop, remember, try + -ing or to",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to use stop, remember, forget, try and regret with -ing or with to, and explain how the meaning changes: stop smoking vs stop to smoke, remember doing vs remember to do, try doing vs try to do.",
      ru: "Вы научитесь употреблять stop, remember, forget, try и regret с -ing или с to и объяснять, как меняется смысл: stop smoking и stop to smoke, remember doing и remember to do, try doing и try to do.",
      uz: "Siz stop, remember, forget, try va regret fe’llarini -ing yoki to bilan ishlatishni va ma’no qanday o‘zgarishini tushuntirishni o‘rganasiz: stop smoking va stop to smoke, remember doing va remember to do, try doing va try to do.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "stop + -ing or stop + to", ru: "stop + -ing или stop + to", uz: "stop + -ing yoki stop + to" },
        body: {
          en: "At A2 you learned that some verbs take -ing (enjoy, finish, avoid) and others take to (want, decide, hope). A few verbs can take both, but the meaning changes completely. The first is stop. Stop + -ing means you don't do that activity any more: I stopped smoking two years ago (= I don't smoke now). Stop + to means you stop what you are doing IN ORDER TO do something else; here to has the meaning of «for / so that»: We stopped to smoke means we stopped walking or working because we wanted to smoke. So the two sentences have opposite meanings!",
          ru: "На уровне A2 вы узнали, что после одних глаголов идёт -ing (enjoy, finish, avoid), а после других — to (want, decide, hope). Некоторые глаголы допускают оба варианта, но смысл при этом полностью меняется. Первый такой глагол — stop. Stop + -ing значит «перестать что-то делать»: I stopped smoking two years ago (= я больше не курю). Stop + to значит «остановиться (прервать другое занятие), ЧТОБЫ что-то сделать»; to здесь значит «чтобы»: We stopped to smoke — мы остановились, чтобы покурить. Получается, что эти два предложения противоположны по смыслу!",
          uz: "A2 darajasida ba’zi fe’llardan keyin -ing (enjoy, finish, avoid), boshqalaridan keyin esa to (want, decide, hope) kelishini o‘rgangansiz. Ayrim fe’llar ikkalasini ham oladi, lekin ma’no butunlay o‘zgaradi. Birinchisi — stop. Stop + -ing «biror ishni qilishni to‘xtatmoq, endi qilmaslik» degani: I stopped smoking two years ago (= men endi chekmayman). Stop + to esa «boshqa ishni qilish UCHUN to‘xtamoq» degani; bu yerda to «uchun» ma’nosini beradi: We stopped to smoke — biz chekish uchun to‘xtadik. Demak, bu ikki gapning ma’nosi bir-biriga qarama-qarshi!",
        },
        rules: [
          { en: "stop + -ing = not do it any more: Please stop talking. · My dad stopped eating sugar.", ru: "stop + -ing = больше не делать: Please stop talking. · My dad stopped eating sugar.", uz: "stop + -ing = endi qilmaslik: Please stop talking. · My dad stopped eating sugar." },
          { en: "stop + to = stop in order to do something: On the way to Samarkand we stopped to have lunch.", ru: "stop + to = остановиться, чтобы что-то сделать: On the way to Samarkand we stopped to have lunch.", uz: "stop + to = biror ishni qilish uchun to‘xtamoq: On the way to Samarkand we stopped to have lunch." },
          { en: "Test: can you say «in order to»? We stopped in order to have lunch. → then use to.", ru: "Проверка: можно ли сказать «in order to» (чтобы)? We stopped in order to have lunch → значит, нужен to.", uz: "Tekshiruv: «in order to» (… uchun) deyish mumkinmi? We stopped in order to have lunch → demak, to kerak." },
        ],
        pattern: "stop + -ing = no more · stop + to = stop in order to",
      },
      {
        t: "explain",
        head: { en: "remember, forget and regret: which action comes first?", ru: "remember, forget и regret: какое действие было раньше?", uz: "remember, forget va regret: qaysi harakat oldin bo‘lgan?" },
        body: {
          en: "With remember and forget, ask yourself: which comes first, the remembering or the action? Remember + to: first you remember, then you do the action. It is about duties and jobs: Remember to buy bread (= don't forget). Remember + -ing: first you did the action, now you have a memory of it: I remember buying this jacket in London. Forget works the same way: I forgot to call her (= I didn't call her). I'll never forget seeing the sea for the first time (= a memory; usually with never). Regret + -ing means you are sorry about something you did: I regret shouting at my brother. Regret + to is formal and used for giving bad news: We regret to inform you that the flight is cancelled.",
          ru: "С remember и forget задайте себе вопрос: что было раньше — воспоминание или действие? Remember + to: сначала вспоминаете, потом делаете. Речь об обязанностях и делах: Remember to buy bread (= не забудь купить хлеб). Remember + -ing: действие уже было, теперь у вас есть воспоминание о нём: I remember buying this jacket in London (= помню, как покупал). С forget то же самое: I forgot to call her (= забыл позвонить, то есть не позвонил). I'll never forget seeing the sea for the first time (= воспоминание; обычно с never). Regret + -ing — сожалеть о том, что сделал: I regret shouting at my brother. Regret + to — официальное выражение для плохих новостей: We regret to inform you that the flight is cancelled (= с сожалением сообщаем…).",
          uz: "remember va forget bilan o‘zingizdan so‘rang: qaysi biri oldin — eslash yoki harakat? Remember + to: avval eslaysiz, keyin harakatni bajarasiz. Bu vazifa va ishlar haqida: Remember to buy bread (= non olishni unutma). Remember + -ing: harakat allaqachon bo‘lgan, endi u haqda xotirangiz bor: I remember buying this jacket in London (= bu kurtkani qanday sotib olganimni eslayman). forget ham xuddi shunday: I forgot to call her (= qo‘ng‘iroq qilishni unutdim, ya’ni qilmadim). I'll never forget seeing the sea for the first time (= xotira; odatda never bilan). Regret + -ing — qilgan ishingizdan afsuslanish: I regret shouting at my brother. Regret + to — rasmiy ibora, yomon xabar berishda ishlatiladi: We regret to inform you that the flight is cancelled (= afsus bilan ma’lum qilamiz…).",
        },
        rules: [
          { en: "remember / forget + to → the action is AFTER (a job to do): Did you remember to lock the door?", ru: "remember / forget + to → действие ПОСЛЕ (дело, которое нужно сделать): Did you remember to lock the door?", uz: "remember / forget + to → harakat KEYIN bo‘ladi (bajarilishi kerak bo‘lgan ish): Did you remember to lock the door?" },
          { en: "remember / forget + -ing → the action is BEFORE (a memory): I remember locking the door, so it's locked.", ru: "remember / forget + -ing → действие РАНЬШЕ (воспоминание): I remember locking the door, so it's locked.", uz: "remember / forget + -ing → harakat OLDIN bo‘lgan (xotira): I remember locking the door, so it's locked." },
          { en: "regret + -ing = I'm sorry I did it · regret + to = formal bad news (We regret to tell you…).", ru: "regret + -ing = жалею, что сделал · regret + to = официальное плохое известие (We regret to tell you…).", uz: "regret + -ing = qilganimdan afsusdaman · regret + to = rasmiy yomon xabar (We regret to tell you…)." },
        ],
        pattern: "remember to do → then do it · remember doing → it happened before",
      },
      {
        t: "explain",
        head: { en: "try to do or try doing?", ru: "try to do или try doing?", uz: "try to do yoki try doing?" },
        body: {
          en: "Try + to means you make an effort to do something difficult; often you don't succeed: I tried to open the window, but it was stuck. Try + -ing means you do something as an experiment, to see if it helps or solves a problem: If you can't sleep, try drinking warm milk. I tried opening the window, but the room was still hot (= the window opened, but it didn't help). Remember that this lesson is only about these few verbs. Most verbs keep one pattern (enjoy + -ing, want + to), and after like, love, hate, start and begin both forms are fine with almost no change in meaning: It started raining / It started to rain.",
          ru: "Try + to значит «стараться, пытаться сделать что-то трудное»; часто это не получается: I tried to open the window, but it was stuck (= пытался открыть, но окно не открылось). Try + -ing значит «попробовать сделать что-то в качестве эксперимента», чтобы проверить, поможет ли это: If you can't sleep, try drinking warm milk. I tried opening the window, but the room was still hot (= окно открыл, но не помогло). Помните: этот урок только о нескольких глаголах. У большинства глаголов одна модель (enjoy + -ing, want + to), а после like, love, hate, start и begin возможны обе формы почти без разницы в смысле: It started raining / It started to rain.",
          uz: "Try + to «qiyin ishni qilishga harakat qilmoq, urinmoq» degani; ko‘pincha bu chiqmaydi: I tried to open the window, but it was stuck (= ochishga urindim, lekin deraza ochilmadi). Try + -ing esa «tajriba sifatida biror narsani qilib ko‘rmoq», yordam beradimi-yo‘qmi bilish uchun: If you can't sleep, try drinking warm milk. I tried opening the window, but the room was still hot (= derazani ochdim, lekin foyda bermadi). Esda tuting: bu dars faqat shu bir nechta fe’l haqida. Ko‘pchilik fe’llarning bitta qolipi bor (enjoy + -ing, want + to), like, love, hate, start va begin dan keyin esa ikkala shakl ham deyarli bir xil ma’noda ishlatiladi: It started raining / It started to rain.",
        },
        rules: [
          { en: "try + to = make an effort (it's hard): He tried to lift the box, but it was too heavy.", ru: "try + to = прилагать усилие (это трудно): He tried to lift the box, but it was too heavy.", uz: "try + to = kuch sarflab urinmoq (bu qiyin): He tried to lift the box, but it was too heavy." },
          { en: "try + -ing = do it as a test, to see what happens: Your laptop is slow? Try restarting it.", ru: "try + -ing = попробовать как эксперимент, посмотреть, что будет: Your laptop is slow? Try restarting it.", uz: "try + -ing = sinab ko‘rmoq, nima bo‘lishini ko‘rish uchun: Your laptop is slow? Try restarting it." },
          { en: "Not here: start / begin / like / love / hate + -ing or to = (almost) the same meaning.", ru: "Не путайте: start / begin / like / love / hate + -ing или to = смысл (почти) не меняется.", uz: "Adashtirmang: start / begin / like / love / hate + -ing yoki to = ma’no (deyarli) o‘zgarmaydi." },
        ],
        pattern: "try to do = effort · try doing = experiment",
      },
      {
        t: "examples",
        items: [
          { en: "My grandfather stopped smoking when I was born.", tr: { ru: "Дедушка бросил курить, когда я родился.", uz: "Bobom men tug‘ilganimda chekishni tashlagan." }, hl: "stopped smoking", note: { en: "He doesn't smoke any more.", ru: "Он больше не курит.", uz: "U endi chekmaydi." } },
          { en: "We stopped at a café to have some tea.", tr: { ru: "Мы остановились у кафе, чтобы выпить чаю.", uz: "Choy ichish uchun kafe oldida to‘xtadik." }, hl: "to have some tea" },
          { en: "Please stop checking your phone and listen to me.", tr: { ru: "Пожалуйста, перестань проверять телефон и послушай меня.", uz: "Iltimos, telefoningni tekshirishni bas qil va meni tingla." }, hl: "stop checking" },
          { en: "Remember to bring your passport tomorrow.", tr: { ru: "Не забудь завтра взять паспорт.", uz: "Ertaga pasportingni olib kelishni unutma." }, hl: "Remember to bring" },
          { en: "I remember walking along the river in Bukhara as a child.", tr: { ru: "Я помню, как в детстве гулял вдоль реки в Бухаре.", uz: "Bolaligimda Buxoroda daryo bo‘ylab sayr qilganimni eslayman." }, hl: "remember walking", note: { en: "The walk happened first; now it is a memory.", ru: "Прогулка была раньше; теперь это воспоминание.", uz: "Sayr oldin bo‘lgan; endi bu xotira." } },
          { en: "Olga forgot to send the email, so nobody came to the meeting.", tr: { ru: "Ольга забыла отправить письмо, поэтому на встречу никто не пришёл.", uz: "Olga xatni yuborishni unutdi, shuning uchun yig‘ilishga hech kim kelmadi." }, hl: "forgot to send" },
          { en: "I'll never forget meeting my favourite singer in Moscow.", tr: { ru: "Никогда не забуду, как встретил любимого певца в Москве.", uz: "Moskvada sevimli qo‘shiqchim bilan uchrashganimni hech qachon unutmayman." }, hl: "forget meeting" },
          { en: "Aziz tried to fix the car himself, but he couldn't.", tr: { ru: "Азиз пытался сам починить машину, но не смог.", uz: "Aziz mashinani o‘zi tuzatishga urindi, lekin uddalay olmadi." }, hl: "tried to fix" },
          { en: "If your head hurts, try drinking more water.", tr: { ru: "Если болит голова, попробуй пить больше воды.", uz: "Boshing og‘risa, ko‘proq suv ichib ko‘r." }, hl: "try drinking", note: { en: "An experiment: do it and see if it helps.", ru: "Эксперимент: сделай и посмотри, поможет ли.", uz: "Tajriba: qilib ko‘r, yordam beradimi." } },
          { en: "Madina regrets leaving her job at the bank.", tr: { ru: "Мадина жалеет, что ушла с работы в банке.", uz: "Madina bankdagi ishini tashlab ketganidan afsuslanadi." }, hl: "regrets leaving" },
          { en: "We regret to inform you that the concert has been cancelled.", tr: { ru: "С сожалением сообщаем, что концерт отменён.", uz: "Afsus bilan ma’lum qilamizki, konsert bekor qilindi." }, hl: "regret to inform" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "habit", ipa: "/ˈhæb.ɪt/", pos: "noun", def: { en: "something you do often, almost without thinking", ru: "то, что вы делаете часто, почти не задумываясь; привычка", uz: "deyarli o‘ylamasdan tez-tez qiladigan ishingiz; odat" }, tr: { ru: "привычка", uz: "odat" }, ex: "Biting your nails is a bad habit.", exTr: { ru: "Грызть ногти — плохая привычка.", uz: "Tirnoq tishlash — yomon odat." } },
          { w: "give up", ipa: "/ˌɡɪv ˈʌp/", pos: "phrasal verb", def: { en: "to stop doing something, often a habit (give up + -ing)", ru: "перестать что-то делать, часто привычку (give up + -ing); бросить", uz: "biror ishni, ko‘pincha odatni tashlamoq (give up + -ing)" }, tr: { ru: "бросать", uz: "tashlamoq" }, ex: "Timur gave up drinking cola last year.", exTr: { ru: "Тимур бросил пить колу в прошлом году.", uz: "Temur o‘tgan yili kola ichishni tashladi." } },
          { w: "remind", ipa: "/rɪˈmaɪnd/", pos: "verb", def: { en: "to help someone remember something (remind someone to do)", ru: "помочь кому-то вспомнить (remind someone to do); напоминать", uz: "kimgadir biror narsani eslatmoq (remind someone to do)" }, tr: { ru: "напоминать", uz: "eslatmoq" }, ex: "Can you remind me to call the dentist?", exTr: { ru: "Напомнишь мне позвонить стоматологу?", uz: "Menga tish shifokoriga qo‘ng‘iroq qilishni eslatib qo‘yasanmi?" } },
          { w: "lock", ipa: "/lɒk/", pos: "verb", def: { en: "to close a door, car, etc. with a key", ru: "закрыть дверь, машину и т. п. на ключ; запереть", uz: "eshik, mashina va hokazoni kalit bilan berkitmoq; qulflamoq" }, tr: { ru: "запирать", uz: "qulflamoq" }, ex: "Did you remember to lock the car?", exTr: { ru: "Ты не забыл запереть машину?", uz: "Mashinani qulflashni unutmadingmi?" } },
          { w: "regret", ipa: "/rɪˈɡret/", pos: "verb", def: { en: "to feel sorry about something you did or didn't do", ru: "сожалеть о том, что вы сделали или не сделали", uz: "qilgan yoki qilmagan ishingizdan afsuslanmoq" }, tr: { ru: "сожалеть", uz: "afsuslanmoq" }, ex: "I regret not studying harder at school.", exTr: { ru: "Жалею, что не учился усерднее в школе.", uz: "Maktabda yaxshiroq o‘qimaganimdan afsuslanaman." } },
          { w: "effort", ipa: "/ˈef.ət/", pos: "noun", def: { en: "the work and energy you use when you try to do something", ru: "работа и силы, которые вы тратите, пытаясь что-то сделать; усилие", uz: "biror narsani qilishga urinayotganda sarflaydigan kuch va mehnatingiz; harakat" }, tr: { ru: "усилие", uz: "kuch, harakat" }, ex: "Learning a language takes a lot of effort.", exTr: { ru: "Изучение языка требует больших усилий.", uz: "Til o‘rganish katta mehnat talab qiladi." } },
          { w: "manage", ipa: "/ˈmæn.ɪdʒ/", pos: "verb", def: { en: "to succeed in doing something difficult (manage to do)", ru: "суметь сделать что-то трудное (manage to do); справиться", uz: "qiyin ishni uddalamoq (manage to do)" }, tr: { ru: "суметь", uz: "uddalamoq" }, ex: "She tried to call him and finally managed to get through.", exTr: { ru: "Она пыталась ему позвонить и наконец сумела дозвониться.", uz: "U unga qo‘ng‘iroq qilishga urindi va nihoyat bog‘lana oldi." } },
          { w: "take a break", ipa: "/ˌteɪk ə ˈbreɪk/", pos: "phrase", def: { en: "to stop working or studying for a short time to rest", ru: "ненадолго прервать работу или учёбу, чтобы отдохнуть; сделать перерыв", uz: "dam olish uchun ish yoki o‘qishni qisqa vaqtga to‘xtatmoq; tanaffus qilmoq" }, tr: { ru: "сделать перерыв", uz: "tanaffus qilmoq" }, ex: "Let's stop to take a break. I'm tired.", exTr: { ru: "Давай остановимся и сделаем перерыв. Я устал.", uz: "Keling, tanaffus qilish uchun to‘xtaylik. Charchadim." } },
          { w: "on the way", ipa: "/ɒn ðə ˈweɪ/", pos: "phrase", def: { en: "during a journey to a place", ru: "во время поездки куда-то; по дороге", uz: "biror joyga ketayotganda; yo‘lda" }, tr: { ru: "по дороге", uz: "yo‘lda" }, ex: "On the way home I stopped to buy some fruit.", exTr: { ru: "По дороге домой я остановился, чтобы купить фруктов.", uz: "Uyga ketayotib meva olish uchun to‘xtadim." } },
          { w: "switch off", ipa: "/ˌswɪtʃ ˈɒf/", pos: "phrasal verb", def: { en: "to stop a machine or light working by pressing a button", ru: "выключить прибор или свет кнопкой", uz: "tugmani bosib asbob yoki chiroqni o‘chirmoq" }, tr: { ru: "выключать", uz: "o‘chirmoq" }, ex: "Remember to switch off the lights.", exTr: { ru: "Не забудь выключить свет.", uz: "Chiroqlarni o‘chirishni unutma." } },
          { w: "memory", ipa: "/ˈmem.ər.i/", pos: "noun", def: { en: "something from the past that you remember", ru: "что-то из прошлого, что вы помните; воспоминание", uz: "o‘tmishdan eslab qolgan narsangiz; xotira" }, tr: { ru: "воспоминание", uz: "xotira" }, ex: "I have happy memories of my school days.", exTr: { ru: "У меня счастливые воспоминания о школьных годах.", uz: "Maktab yillarim haqida baxtli xotiralarim bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, you look tired. Are you OK?", tr: { ru: "Тимур, ты выглядишь уставшим. Всё в порядке?", uz: "Temur, charchagan ko‘rinasan. Yaxshimisan?" } },
          { who: "Timur", voice: "m", text: "Not really. I stopped drinking coffee on Monday, and now I can't think!", tr: { ru: "Не очень. Я бросил пить кофе в понедельник, и теперь не могу соображать!", uz: "Unchalik emas. Dushanba kuni qahva ichishni tashladim, endi hech narsani o‘ylay olmayapman!" } },
          { who: "Madina", voice: "f", text: "Why did you stop? You loved your morning coffee.", tr: { ru: "А зачем бросил? Ты же обожал утренний кофе.", uz: "Nega tashlading? Ertalabki qahvangni juda yaxshi ko‘rarding-ku." } },
          { who: "Timur", voice: "m", text: "I couldn't sleep at night. I tried to go to bed earlier, but I just lay there awake.", tr: { ru: "Я не мог спать по ночам. Пытался ложиться раньше, но просто лежал без сна.", uz: "Kechasi uxlay olmasdim. Ertaroq yotishga urindim, lekin shunchaki uyg‘oq yotaverdim." } },
          { who: "Madina", voice: "f", text: "Have you tried switching off your phone an hour before bed? It really helped me.", tr: { ru: "А ты пробовал выключать телефон за час до сна? Мне это очень помогло.", uz: "Uxlashdan bir soat oldin telefonni o‘chirib ko‘rganmisan? Menga juda yordam bergan." } },
          { who: "Timur", voice: "m", text: "No, but I'll try it tonight. If I remember to do it!", tr: { ru: "Нет, но попробую сегодня вечером. Если не забуду!", uz: "Yo‘q, lekin bugun kechqurun sinab ko‘raman. Agar eslab qolsam!" } },
          { who: "Madina", voice: "f", text: "I'll send you a message to remind you. By the way, did you remember to bring my book?", tr: { ru: "Я пришлю тебе сообщение, чтобы напомнить. Кстати, ты не забыл принести мою книгу?", uz: "Eslatish uchun senga xabar yuboraman. Aytgancha, kitobimni olib kelishni unutmadingmi?" } },
          { who: "Timur", voice: "m", text: "Oh no! I remember putting it on the table by the door, but I forgot to pick it up.", tr: { ru: "Ой, нет! Я помню, как положил её на стол у двери, но забыл взять.", uz: "Voy! Uni eshik yonidagi stolga qo‘yganimni eslayman, lekin olishni unutibman." } },
          { who: "Madina", voice: "f", text: "You see? You really need that coffee!", tr: { ru: "Видишь? Тебе правда нужен этот кофе!", uz: "Ko‘rdingmi? Senga haqiqatan o‘sha qahva kerak ekan!" } },
          { who: "Timur", voice: "m", text: "Maybe. On the way home I'll stop to buy some green tea instead.", tr: { ru: "Может быть. По дороге домой остановлюсь купить зелёного чая вместо кофе.", uz: "Balki. Uyga ketayotib uning o‘rniga ko‘k choy olish uchun to‘xtayman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I stopped to smoke last year, and now I feel much better.", right: "I stopped smoking last year, and now I feel much better.",
            why: { en: "stop + to means «stop in order to smoke». When you don't do something any more, use stop + -ing.", ru: "stop + to значит «остановиться, чтобы покурить». Если вы больше чего-то не делаете, нужен stop + -ing.", uz: "stop + to «chekish uchun to‘xtamoq» degani. Endi biror ishni qilmasangiz, stop + -ing ishlating." },
          },
          {
            wrong: "Remember locking the door when you go out.", right: "Remember to lock the door when you go out.",
            why: { en: "This is a job for the future, so the action comes after remembering: remember + to.", ru: "Это дело на будущее: сначала вспомнить, потом сделать — remember + to.", uz: "Bu kelajakdagi ish: avval eslaysiz, keyin bajarasiz — remember + to." },
          },
          {
            wrong: "I remember to visit Samarkand when I was six.", right: "I remember visiting Samarkand when I was six.",
            why: { en: "The visit happened first; now it is a memory → remember + -ing.", ru: "Поездка была раньше, теперь это воспоминание → remember + -ing. По-русски «помню, как ездил» — в английском здесь -ing.", uz: "Sayohat oldin bo‘lgan, endi bu xotira → remember + -ing. O‘zbekcha «borganimni eslayman» — inglizchada bu yerda -ing." },
          },
          {
            wrong: "I forgot buying milk, so there's none for breakfast.", right: "I forgot to buy milk, so there's none for breakfast.",
            why: { en: "You didn't do the job → forget + to.", ru: "Вы не сделали дело → forget + to («забыл купить»).", uz: "Ishni bajarmadingiz → forget + to («olishni unutdim»)." },
          },
          {
            wrong: "I tried open the window, but it was stuck.", right: "I tried to open the window, but it was stuck.",
            why: { en: "Don't put a base verb straight after try. Use try to + verb (effort) or try + -ing (experiment). In Russian «пытался открыть» there is no extra word, but English needs to.", ru: "После try нельзя ставить глагол в начальной форме без to. Нужно try to + глагол (усилие) или try + -ing (эксперимент). В русском «пытался открыть» лишнего слова нет, а в английском нужен to.", uz: "try dan keyin to siz asosiy fe’l qo‘yilmaydi. try to + fe’l (urinish) yoki try + -ing (tajriba) kerak. O‘zbekcha «ochishga urindim» da alohida so‘z yo‘q, inglizchada esa to kerak." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e1", kind: "mc", instr: CHOOSE,
          prompt: "My uncle stopped ___ ten years ago, and now he's much healthier.",
          options: ["smoking", "to smoke", "smoke"], answer: 0,
          wrong: {
            1: { en: "stop + to = stop in order to smoke. That doesn't make him healthier!", ru: "stop + to = остановиться, чтобы покурить. Здоровее от этого не станешь!", uz: "stop + to = chekish uchun to‘xtamoq. Bundan sog‘lom bo‘lib bo‘lmaydi!" },
            2: { en: "After stop we don't use the base verb alone.", ru: "После stop глагол в начальной форме без to не ставится.", uz: "stop dan keyin asosiy fe’l yolg‘iz kelmaydi." },
          },
          hint: { en: "He doesn't do it any more.", ru: "Он больше этого не делает.", uz: "U endi buni qilmaydi." },
          why: { en: "stop + -ing = not do it any more: he stopped smoking.", ru: "stop + -ing = больше не делать: he stopped smoking.", uz: "stop + -ing = endi qilmaslik: he stopped smoking." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e2", kind: "mc", instr: CHOOSE,
          prompt: "We were driving to Bukhara, and after three hours we stopped ___ lunch.",
          options: ["to have", "having", "have"], answer: 0,
          wrong: { 1: { en: "stopped having lunch = they don't eat lunch any more. That's not the meaning here.", ru: "stopped having lunch = перестали обедать вообще. Здесь смысл другой.", uz: "stopped having lunch = umuman tushlik qilmay qo‘yishdi. Bu yerda ma’no boshqa." } },
          hint: { en: "They stopped the car in order to eat.", ru: "Они остановили машину, чтобы поесть.", uz: "Ular ovqatlanish uchun mashinani to‘xtatishdi." },
          why: { en: "stop + to = stop (driving) in order to do something: we stopped to have lunch.", ru: "stop + to = остановиться (прервать поездку), чтобы что-то сделать: we stopped to have lunch.", uz: "stop + to = biror ishni qilish uchun to‘xtamoq: we stopped to have lunch." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e3", kind: "mc", instr: CHOOSE,
          prompt: "Please remember ___ the lights when you leave the office.",
          options: ["to switch off", "switching off", "switch off"], answer: 0,
          wrong: { 1: { en: "remember + -ing is for memories of the past. This is a job for later.", ru: "remember + -ing — для воспоминаний о прошлом. А это дело на потом.", uz: "remember + -ing — o‘tmish xotiralari uchun. Bu esa keyin bajariladigan ish." } },
          hint: { en: "First remember, then do it.", ru: "Сначала вспомнить, потом сделать.", uz: "Avval eslash, keyin bajarish." },
          why: { en: "A duty in the future → remember + to: remember to switch off the lights.", ru: "Обязанность в будущем → remember + to: remember to switch off the lights.", uz: "Kelajakdagi vazifa → remember + to: remember to switch off the lights." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e4", kind: "mc", instr: CHOOSE,
          prompt: "I clearly remember ___ to the zoo with my dad when I was five.",
          options: ["going", "to go", "go"], answer: 0,
          wrong: { 1: { en: "remember + to = don't forget a job. Here it's a memory from childhood.", ru: "remember + to = не забыть сделать дело. А здесь — воспоминание из детства.", uz: "remember + to = ishni unutmaslik. Bu yerda esa bolalik xotirasi." } },
          hint: { en: "when I was five → a memory.", ru: "when I was five → воспоминание.", uz: "when I was five → xotira." },
          why: { en: "The trip happened before → remember + -ing: I remember going to the zoo.", ru: "Поездка была раньше → remember + -ing: I remember going to the zoo.", uz: "Sayohat oldin bo‘lgan → remember + -ing: I remember going to the zoo." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e5", kind: "fill", instr: VERB_FORM,
          prompt: "Oh no, I forgot ___ (buy) bread! We'll have to eat rice.",
          answer: ["to buy"],
          tr: { ru: "Ой, я забыл купить хлеб! Придётся есть рис.", uz: "Voy, non olishni unutibman! Guruch yeyishga to‘g‘ri keladi." },
          hint: { en: "The job wasn't done. Two words.", ru: "Дело не сделано. Два слова.", uz: "Ish bajarilmagan. Ikki so‘z." },
          why: { en: "forget + to = you didn't do it: I forgot to buy bread.", ru: "forget + to = не сделал: I forgot to buy bread.", uz: "forget + to = qilmadim: I forgot to buy bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e6", kind: "fill", instr: VERB_FORM,
          prompt: "I'll never forget ___ (see) the Registan for the first time. It was amazing.",
          answer: ["seeing"],
          tr: { ru: "Никогда не забуду, как впервые увидел Регистан. Это было потрясающе.", uz: "Registonni birinchi marta ko‘rganimni hech qachon unutmayman. Ajoyib edi." },
          hint: { en: "A memory of something that happened.", ru: "Воспоминание о том, что уже было.", uz: "Bo‘lib o‘tgan narsa haqidagi xotira." },
          why: { en: "never forget + -ing = a strong memory: I'll never forget seeing the Registan.", ru: "never forget + -ing = яркое воспоминание: I'll never forget seeing the Registan.", uz: "never forget + -ing = yorqin xotira: I'll never forget seeing the Registan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e7", kind: "fill", instr: VERB_FORM,
          prompt: "I tried ___ (open) the jar, but the lid was too tight, so I gave it to my brother.",
          answer: ["to open"],
          tr: { ru: "Я пытался открыть банку, но крышка была слишком тугой, поэтому я отдал её брату.", uz: "Bankani ochishga urindim, lekin qopqog‘i juda qattiq edi, shuning uchun uni akamga berdim." },
          hint: { en: "It was difficult and he didn't succeed.", ru: "Это было трудно, и у него не получилось.", uz: "Bu qiyin edi va uddalay olmadi." },
          why: { en: "try + to = make an effort: I tried to open the jar (but I couldn't).", ru: "try + to = прилагать усилие: I tried to open the jar (но не смог).", uz: "try + to = urinmoq: I tried to open the jar (lekin ocha olmadim)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e8", kind: "fill", instr: VERB_FORM,
          prompt: "The room was very hot. I tried ___ (open) the window, but it didn't help, so I switched on the fan.",
          answer: ["opening"],
          tr: { ru: "В комнате было очень жарко. Я попробовал открыть окно, но это не помогло, и я включил вентилятор.", uz: "Xona juda issiq edi. Derazani ochib ko‘rdim, lekin foyda bermadi, shuning uchun ventilyatorni yoqdim." },
          hint: { en: "The window opened, but the idea didn't solve the problem.", ru: "Окно открылось, но эта идея не решила проблему.", uz: "Deraza ochildi, lekin bu fikr muammoni hal qilmadi." },
          why: { en: "try + -ing = an experiment: I tried opening the window (it opened, but the room was still hot).", ru: "try + -ing = эксперимент: I tried opening the window (окно открылось, но было всё ещё жарко).", uz: "try + -ing = tajriba: I tried opening the window (deraza ochildi, lekin xona hamon issiq edi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e9", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "I stopped eating.", m: { en: "I didn't eat any more.", ru: "Я больше не ел.", uz: "Men boshqa ovqat yemadim." } },
            { en: "I stopped to eat.", m: { en: "I stopped my work in order to eat.", ru: "Я прервал работу, чтобы поесть.", uz: "Ovqatlanish uchun ishimni to‘xtatdim." } },
            { en: "I remembered to call her.", m: { en: "I didn't forget, so I called her.", ru: "Я не забыл и позвонил ей.", uz: "Unutmadim va unga qo‘ng‘iroq qildim." } },
            { en: "I remember calling her.", m: { en: "I have a memory of the phone call.", ru: "Я помню, как ей звонил.", uz: "Unga qo‘ng‘iroq qilganimni eslayman." } },
            { en: "I tried calling her.", m: { en: "I called her as one possible way to solve the problem.", ru: "Я попробовал ей позвонить (как один из способов решить проблему).", uz: "Muammoni hal qilish yo‘llaridan biri sifatida unga qo‘ng‘iroq qilib ko‘rdim." } },
            { en: "I tried to call her.", m: { en: "I made an effort to call her (maybe it didn't work).", ru: "Я пытался ей дозвониться (возможно, не получилось).", uz: "Unga qo‘ng‘iroq qilishga urindim (balki chiqmagandir)." } },
          ],
          hint: { en: "to = a job or purpose; -ing = the activity itself, a memory or an experiment.", ru: "to = дело или цель; -ing = само действие, воспоминание или эксперимент.", uz: "to = vazifa yoki maqsad; -ing = harakatning o‘zi, xotira yoki tajriba." },
          why: { en: "Each verb changes meaning: stop -ing (no more) / stop to (purpose); remember to (a job) / remember -ing (a memory); try -ing (experiment) / try to (effort).", ru: "Каждый глагол меняет смысл: stop -ing (больше не) / stop to (цель); remember to (дело) / remember -ing (воспоминание); try -ing (эксперимент) / try to (усилие).", uz: "Har bir fe’l ma’noni o‘zgartiradi: stop -ing (endi emas) / stop to (maqsad); remember to (vazifa) / remember -ing (xotira); try -ing (tajriba) / try to (urinish)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e10", kind: "order", instr: ORDER,
          words: ["Did", "you", "remember", "to", "lock", "the", "door?"],
          tr: { ru: "Ты не забыл запереть дверь?", uz: "Eshikni qulflashni unutmadingmi?" },
          hint: { en: "Did + you + remember + to + verb.", ru: "Did + you + remember + to + глагол.", uz: "Did + you + remember + to + fe’l." },
          why: { en: "A question about a job: Did you remember to lock the door?", ru: "Вопрос о деле, которое нужно было сделать: Did you remember to lock the door?", uz: "Bajarilishi kerak bo‘lgan ish haqida savol: Did you remember to lock the door?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e11", kind: "order", instr: ORDER,
          words: ["My", "sister", "has", "given", "up", "eating", "sweets."],
          extra: ["to"],
          tr: { ru: "Моя сестра бросила есть сладкое.", uz: "Opam shirinlik yeyishni tashladi." },
          hint: { en: "give up works like stop: + -ing.", ru: "give up работает как stop: + -ing.", uz: "give up xuddi stop kabi: + -ing." },
          why: { en: "give up + -ing = stop a habit: My sister has given up eating sweets.", ru: "give up + -ing = бросить привычку: My sister has given up eating sweets.", uz: "give up + -ing = odatni tashlamoq: My sister has given up eating sweets." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e12", kind: "fix", instr: FIX,
          sentence: "My brother has finally stopped bite his nails.", at: 5, answer: ["biting"],
          hint: { en: "He doesn't do it any more.", ru: "Он больше этого не делает.", uz: "U endi buni qilmaydi." },
          why: { en: "stop + -ing = not do it any more: he has stopped biting his nails.", ru: "stop + -ing = больше не делать: he has stopped biting his nails.", uz: "stop + -ing = endi qilmaslik: he has stopped biting his nails." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e13", kind: "fix", instr: FIX,
          sentence: "I remember meet him at a wedding in Tashkent.", at: 2, answer: ["meeting"],
          hint: { en: "It's a memory of the past.", ru: "Это воспоминание о прошлом.", uz: "Bu o‘tmish haqidagi xotira." },
          why: { en: "remember + -ing for a memory: I remember meeting him at a wedding.", ru: "remember + -ing для воспоминания: I remember meeting him at a wedding.", uz: "Xotira uchun remember + -ing: I remember meeting him at a wedding." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e14", kind: "fix", instr: FIX,
          sentence: "Did you remember to switching off the oven?", at: 4, answer: ["switch"],
          hint: { en: "After to use the base verb.", ru: "После to нужна начальная форма глагола.", uz: "to dan keyin fe’lning asosiy shakli keladi." },
          why: { en: "remember to + base verb: Did you remember to switch off the oven?", ru: "remember to + начальная форма: Did you remember to switch off the oven?", uz: "remember to + asosiy shakl: Did you remember to switch off the oven?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "In which sentences does Aziz NOT eat sweets any more?",
          options: ["Aziz stopped eating sweets.", "Aziz stopped to eat some sweets.", "Aziz gave up eating sweets.", "Aziz tried to eat the sweets.", "Aziz remembered to eat the sweets."], answer: [0, 2],
          hint: { en: "Look for stop / give up + -ing.", ru: "Ищите stop / give up + -ing.", uz: "stop / give up + -ing ni qidiring." },
          why: { en: "stopped eating and gave up eating = no more sweets. stopped to eat = he stopped in order to eat them!", ru: "stopped eating и gave up eating = больше не ест сладкое. stopped to eat = он остановился, чтобы их съесть!", uz: "stopped eating va gave up eating = endi shirinlik yemaydi. stopped to eat = u ularni yeyish uchun to‘xtadi!" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e16", kind: "listen", instr: LISTEN,
          say: "On the way home I stopped to buy some bread, but I forgot to buy milk, so I'll have black tea.",
          prompt: "What did the speaker buy?",
          options: ["Only bread", "Only milk", "Bread and milk"], answer: 0,
          wrong: { 2: { en: "forgot to buy milk = didn't buy it.", ru: "forgot to buy milk = молоко не купил.", uz: "forgot to buy milk = sutni olmadi." } },
          hint: { en: "Listen for stopped to and forgot to.", ru: "Слушайте stopped to и forgot to.", uz: "stopped to va forgot to ga quloq soling." },
          why: { en: "stopped to buy bread = bought it; forgot to buy milk = didn't buy it.", ru: "stopped to buy bread = купил хлеб; forgot to buy milk = молоко не купил.", uz: "stopped to buy bread = non oldi; forgot to buy milk = sut olmadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e17", kind: "listen", instr: LISTEN,
          say: "My laptop kept freezing. I tried closing all the programs, and then I tried restarting it. In the end, restarting it worked.",
          prompt: "What solved the problem?",
          options: ["Restarting the laptop", "Closing the programs", "Buying a new laptop"], answer: 0,
          wrong: { 1: { en: "She tried it, but it didn't work. Listen to the end.", ru: "Она это попробовала, но не помогло. Дослушайте до конца.", uz: "U buni sinab ko‘rdi, lekin yordam bermadi. Oxirigacha tinglang." } },
          hint: { en: "tried + -ing = experiments. Which one worked?", ru: "tried + -ing = эксперименты. Какой сработал?", uz: "tried + -ing = tajribalar. Qaysi biri ish berdi?" },
          why: { en: "She tried two solutions (try + -ing); the second one, restarting, worked.", ru: "Она попробовала два способа (try + -ing); сработал второй — перезагрузка.", uz: "U ikki yo‘lni sinab ko‘rdi (try + -ing); ikkinchisi — qayta yoqish ish berdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e18", kind: "mc", instr: CHOOSE,
          prompt: "I regret ___ so much money on that phone. It broke after a week.",
          options: ["spending", "to spend", "spend"], answer: 0,
          wrong: { 1: { en: "regret + to is formal bad news (We regret to inform you…).", ru: "regret + to — официальное плохое известие (We regret to inform you…).", uz: "regret + to — rasmiy yomon xabar (We regret to inform you…)." } },
          hint: { en: "He is sorry about something he did.", ru: "Он жалеет о том, что сделал.", uz: "U qilgan ishidan afsuslanadi." },
          why: { en: "regret + -ing = I'm sorry I did it: I regret spending so much money.", ru: "regret + -ing = жалею, что сделал: I regret spending so much money.", uz: "regret + -ing = qilganimdan afsusdaman: I regret spending so much money." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-gerinf-e19", kind: "dict", instr: DICT,
          say: "Remember to take your passport.",
          answer: ["Remember to take your passport.", "Remember to take your passport"],
          hint: { en: "Five words. A job for later: remember + to.", ru: "Пять слов. Дело на потом: remember + to.", uz: "Besh so‘z. Keyin bajariladigan ish: remember + to." },
          why: { en: "Remember to take your passport. = Don't forget it.", ru: "Remember to take your passport. = Не забудь паспорт.", uz: "Remember to take your passport. = Pasportni unutma." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice that to is weak /tə/: stopped to /stɒpt tə/, remember to /rɪˈmem.bə tə/.",
          ru: "Послушайте и повторите. Обратите внимание: to произносится слабо /tə/: stopped to /stɒpt tə/, remember to /rɪˈmem.bə tə/.",
          uz: "Tinglang va takrorlang. E’tibor bering: to kuchsiz talaffuz qilinadi /tə/: stopped to /stɒpt tə/, remember to /rɪˈmem.bə tə/.",
        },
        lines: [
          { voice: "m", text: "I stopped drinking coffee last month.", tr: { ru: "Я бросил пить кофе в прошлом месяце.", uz: "O‘tgan oy qahva ichishni tashladim." } },
          { voice: "f", text: "We stopped to take a break on the way.", tr: { ru: "По дороге мы остановились, чтобы сделать перерыв.", uz: "Yo‘lda tanaffus qilish uchun to‘xtadik." } },
          { voice: "f2", text: "Remember to switch off the lights.", tr: { ru: "Не забудь выключить свет.", uz: "Chiroqlarni o‘chirishni unutma." } },
          { voice: "m2", text: "I remember meeting her in Moscow.", tr: { ru: "Я помню, как познакомился с ней в Москве.", uz: "U bilan Moskvada tanishganimni eslayman." } },
          { voice: "f", text: "If you can't sleep, try reading a book.", tr: { ru: "Если не можешь уснуть, попробуй почитать книгу.", uz: "Uxlay olmasang, kitob o‘qib ko‘r." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a paragraph (at least 100 words) about your habits and memories. Write about: a habit you stopped (or want to stop), something you often forget or must remember to do, a strong memory from your childhood (I remember… / I'll never forget…), and a problem you tried to solve (what did you try doing?).",
          ru: "Напишите абзац (не меньше 100 слов) о своих привычках и воспоминаниях. Расскажите: о привычке, которую вы бросили (или хотите бросить); о том, что вы часто забываете или должны не забыть сделать; о ярком воспоминании детства (I remember… / I'll never forget…); о проблеме, которую вы пытались решить (что вы пробовали делать?).",
          uz: "Odatlaringiz va xotiralaringiz haqida kamida 100 so‘zli xatboshi yozing. Quyidagilar haqida yozing: tashlagan (yoki tashlamoqchi bo‘lgan) odatingiz; tez-tez unutadigan yoki eslab qolishingiz kerak bo‘lgan ish; bolaligingizdan yorqin xotira (I remember… / I'll never forget…); hal qilishga uringan muammoingiz (nimalarni qilib ko‘rdingiz?).",
        },
        tips: [
          { en: "stop / give up + -ing for habits; stop + to for a purpose.", ru: "stop / give up + -ing — для привычек; stop + to — для цели.", uz: "Odatlar uchun stop / give up + -ing; maqsad uchun stop + to." },
          { en: "remember / forget + to for jobs; remember / never forget + -ing for memories.", ru: "remember / forget + to — для дел; remember / never forget + -ing — для воспоминаний.", uz: "Vazifalar uchun remember / forget + to; xotiralar uchun remember / never forget + -ing." },
          { en: "try to = it was hard; try + -ing = you tested an idea.", ru: "try to = было трудно; try + -ing = вы проверяли идею.", uz: "try to = qiyin edi; try + -ing = fikrni sinab ko‘rdingiz." },
        ],
        model: "Last year I stopped drinking sweet fizzy drinks. It was hard at first, but now I drink water or green tea, and I feel much better. I am quite forgetful, so my phone reminds me to do important things. Every evening I have to remember to charge it, or the next day is a disaster! I have a lot of happy memories from my childhood. I'll never forget swimming in the lake near my grandparents' village in summer. I also remember picking apples in their garden. Last month I had a problem with sleep. I tried to go to bed earlier, but I couldn't fall asleep. Then I tried reading a book instead of looking at my phone, and it really worked.",
        modelTr: {
          ru: "В прошлом году я перестал пить сладкую газировку. Сначала было тяжело, но теперь я пью воду или зелёный чай и чувствую себя намного лучше. Я довольно забывчивый, поэтому телефон напоминает мне о важных делах. Каждый вечер я должен не забыть его зарядить, иначе следующий день — катастрофа! У меня много счастливых воспоминаний из детства. Никогда не забуду, как плавал летом в озере возле деревни бабушки и дедушки. Ещё я помню, как собирал яблоки в их саду. В прошлом месяце у меня были проблемы со сном. Я пытался ложиться раньше, но не мог уснуть. Тогда я попробовал читать книгу вместо того, чтобы смотреть в телефон, и это действительно помогло.",
          uz: "O‘tgan yili shirin gazli ichimliklar ichishni tashladim. Avvaliga qiyin bo‘ldi, lekin endi suv yoki ko‘k choy ichaman va o‘zimni ancha yaxshi his qilaman. Men ancha unutuvchanman, shuning uchun telefonim muhim ishlarni eslatib turadi. Har kuni kechqurun uni quvvatlashni unutmasligim kerak, aks holda ertasi kun falokat bo‘ladi! Bolaligimdan ko‘p baxtli xotiralarim bor. Yozda bobom va buvimning qishlog‘i yonidagi ko‘lda suzganimni hech qachon unutmayman. Ularning bog‘ida olma terganimni ham eslayman. O‘tgan oy uyqum bilan muammo bo‘ldi. Ertaroq yotishga urindim, lekin uxlay olmadim. Keyin telefonga qarash o‘rniga kitob o‘qib ko‘rdim va bu haqiqatan yordam berdi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-gerinf-q1", kind: "mc", instr: CHOOSE,
        prompt: "Olga was tired after two hours of driving, so she stopped ___ a coffee.",
        options: ["to have", "having", "have"], answer: 0,
        hint: { en: "She stopped in order to…", ru: "Она остановилась, чтобы…", uz: "U … uchun to‘xtadi." },
        why: { en: "stop + to = stop in order to do something: she stopped to have a coffee.", ru: "stop + to = остановиться, чтобы что-то сделать: she stopped to have a coffee.", uz: "stop + to = biror ishni qilish uchun to‘xtamoq: she stopped to have a coffee." },
      },
      {
        id: "b1-gerinf-q2", kind: "fill", instr: VERB_FORM,
        prompt: "Don't forget ___ (call) your grandmother on her birthday.",
        answer: ["to call"],
        tr: { ru: "Не забудь позвонить бабушке в её день рождения.", uz: "Buvingning tug‘ilgan kunida unga qo‘ng‘iroq qilishni unutma." },
        hint: { en: "A job to do later. Two words.", ru: "Дело на потом. Два слова.", uz: "Keyin bajariladigan ish. Ikki so‘z." },
        why: { en: "forget + to = a job: Don't forget to call your grandmother.", ru: "forget + to = дело: Don't forget to call your grandmother.", uz: "forget + to = vazifa: Don't forget to call your grandmother." },
      },
      {
        id: "b1-gerinf-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is about a MEMORY?",
        options: ["I remember buying this bag in Tashkent.", "Remember to buy a new bag.", "I forgot to buy a bag."], answer: 0,
        hint: { en: "remember + -ing", ru: "remember + -ing", uz: "remember + -ing" },
        why: { en: "remember + -ing = a memory of something you did before.", ru: "remember + -ing = воспоминание о том, что вы уже сделали.", uz: "remember + -ing = oldin qilgan ishingiz haqidagi xotira." },
      },
      {
        id: "b1-gerinf-q4", kind: "fix", instr: FIX,
        sentence: "If you have a headache, try drink some water.", at: 6, answer: ["drinking"],
        hint: { en: "An experiment: do it and see if it helps.", ru: "Эксперимент: сделай и посмотри, поможет ли.", uz: "Tajriba: qilib ko‘r, yordam beradimi." },
        why: { en: "try + -ing = test an idea: try drinking some water.", ru: "try + -ing = проверить идею: try drinking some water.", uz: "try + -ing = fikrni sinab ko‘rmoq: try drinking some water." },
      },
      {
        id: "b1-gerinf-q5", kind: "mc", instr: CHOOSE,
        prompt: "Timur tried ___ the heavy box, but he couldn't move it.",
        options: ["to lift", "lifting", "lift"], answer: 0,
        wrong: { 1: { en: "try + -ing = an experiment. Here it's a difficult effort that failed.", ru: "try + -ing = эксперимент. А здесь трудное усилие, которое не удалось.", uz: "try + -ing = tajriba. Bu yerda esa muvaffaqiyatsiz qiyin urinish." } },
        hint: { en: "It was hard and he didn't succeed.", ru: "Было трудно, и не получилось.", uz: "Qiyin edi va uddalamadi." },
        why: { en: "try + to = make an effort: he tried to lift the box.", ru: "try + to = прилагать усилие: he tried to lift the box.", uz: "try + to = urinmoq: he tried to lift the box." },
      },
    ],
  },
  {
    id: "b1-make-let", level: "b1", unit: "b1-u10", title: "make, let and allow",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to talk about rules, permission and obligation with make and let + object + base verb, allow + object + to, be allowed to and be made to, and avoid the common error «let me to go».",
      ru: "Вы научитесь говорить о правилах, разрешениях и принуждении с помощью make и let + дополнение + глагол без to, allow + дополнение + to, be allowed to и be made to и перестанете делать типичную ошибку «let me to go».",
      uz: "Siz qoidalar, ruxsat va majburlash haqida make va let + to‘ldiruvchi + to siz fe’l, allow + to‘ldiruvchi + to, be allowed to va be made to yordamida gapirishni o‘rganasiz hamda keng tarqalgan «let me to go» xatosidan qochasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "make and let + object + base verb (no to!)", ru: "make и let + дополнение + глагол без to", uz: "make va let + to‘ldiruvchi + to siz fe’l" },
        body: {
          en: "Make someone do something means you force them to do it, or something causes a feeling or reaction: My mum made me clean my room. That film made me cry. Let someone do something means you give permission: My parents let me stay up late at weekends. After make and let, the second verb is the base form WITHOUT to. This is the most important point, because Russian and Uzbek speakers often add to («let me to go»). Let is irregular: let – let – let. Two very common fixed phrases: Let me help you. Let me know (= tell me) when you arrive.",
          ru: "Make someone do something значит заставить кого-то что-то сделать, или что-то вызывает чувство или реакцию: My mum made me clean my room (= мама заставила меня убрать комнату). That film made me cry (= фильм довёл меня до слёз). Let someone do something значит разрешить: My parents let me stay up late at weekends. После make и let второй глагол стоит в начальной форме БЕЗ to. Это самое важное, потому что русско- и узбекоговорящие часто добавляют to («let me to go» ✗). Let — неправильный глагол: let – let – let. Две очень частые фразы: Let me help you (= давай я помогу). Let me know when you arrive (= дай знать, когда приедешь).",
          uz: "Make someone do something — kimnidir biror ishni qilishga majburlamoq yoki biror narsa his-tuyg‘u, reaksiya uyg‘otadi: My mum made me clean my room (= onam meni xonamni yig‘ishtirishga majbur qildi). That film made me cry (= film meni yig‘latdi). Let someone do something — ruxsat bermoq: My parents let me stay up late at weekends. make va let dan keyin ikkinchi fe’l to SIZ asosiy shaklda keladi. Bu eng muhim nuqta, chunki rus va o‘zbek tilida so‘zlashuvchilar ko‘pincha to qo‘shib yuborishadi («let me to go» ✗). Let — noto‘g‘ri fe’l: let – let – let. Ikki juda keng tarqalgan ibora: Let me help you (= keling, yordam beray). Let me know when you arrive (= yetib kelganingda xabar ber).",
        },
        rules: [
          { en: "make + person + base verb = force / cause: The teacher made us rewrite the essay. · Onions make me cry.", ru: "make + человек + глагол = заставить / вызвать: The teacher made us rewrite the essay. · Onions make me cry.", uz: "make + shaxs + fe’l = majburlamoq / sabab bo‘lmoq: The teacher made us rewrite the essay. · Onions make me cry." },
          { en: "let + person + base verb = give permission: Let me go! · They didn't let us take photos.", ru: "let + человек + глагол = разрешить: Let me go! · They didn't let us take photos.", uz: "let + shaxs + fe’l = ruxsat bermoq: Let me go! · They didn't let us take photos." },
          { en: "Not: make me to clean ✗ · let me to go ✗ · let me going ✗", ru: "Нельзя: make me to clean ✗ · let me to go ✗ · let me going ✗", uz: "Mumkin emas: make me to clean ✗ · let me to go ✗ · let me going ✗" },
        ],
        pattern: "make / let + object + base verb",
      },
      {
        t: "explain",
        head: { en: "allow + object + to; be allowed to", ru: "allow + дополнение + to; be allowed to", uz: "allow + to‘ldiruvchi + to; be allowed to" },
        body: {
          en: "Allow means the same as let, but it is a little more formal, and it needs to: The teacher allowed us to use dictionaries. The airline doesn't allow passengers to smoke. To talk about rules from the point of view of the person who gets (or doesn't get) permission, use the passive be allowed to: We're allowed to wear jeans on Fridays. Are you allowed to use your phone at work? Students aren't allowed to eat in the library. Let has no passive form, so we never say «I was let to go»; say I was allowed to go.",
          ru: "Allow значит то же, что let, но звучит чуть официальнее, и после него нужен to: The teacher allowed us to use dictionaries. The airline doesn't allow passengers to smoke. Чтобы говорить о правилах с точки зрения того, кому разрешают (или не разрешают), используйте пассив be allowed to: We're allowed to wear jeans on Fridays (= нам разрешают). Are you allowed to use your phone at work? Students aren't allowed to eat in the library (= студентам нельзя). У let нет пассивной формы, поэтому «I was let to go» сказать нельзя; правильно: I was allowed to go.",
          uz: "Allow ham let bilan bir xil ma’noda, lekin biroz rasmiyroq va undan keyin to kerak: The teacher allowed us to use dictionaries. The airline doesn't allow passengers to smoke. Qoidalar haqida ruxsat oladigan (yoki olmaydigan) odam nuqtayi nazaridan gapirish uchun majhul nisbat be allowed to ishlatiladi: We're allowed to wear jeans on Fridays (= bizga ruxsat beriladi). Are you allowed to use your phone at work? Students aren't allowed to eat in the library (= talabalarga mumkin emas). let ning majhul shakli yo‘q, shuning uchun «I was let to go» deyilmaydi; to‘g‘risi: I was allowed to go.",
        },
        rules: [
          { en: "allow + person + to + verb: My boss allowed me to leave early.", ru: "allow + человек + to + глагол: My boss allowed me to leave early.", uz: "allow + shaxs + to + fe’l: My boss allowed me to leave early." },
          { en: "be allowed to: + We're allowed to… · − You aren't allowed to… · ? Are we allowed to…?", ru: "be allowed to: + We're allowed to… · − You aren't allowed to… · ? Are we allowed to…?", uz: "be allowed to: + We're allowed to… · − You aren't allowed to… · ? Are we allowed to…?" },
          { en: "Past: I was allowed to · I wasn't allowed to · Were you allowed to…?", ru: "Прошедшее: I was allowed to · I wasn't allowed to · Were you allowed to…?", uz: "O‘tgan zamon: I was allowed to · I wasn't allowed to · Were you allowed to…?" },
        ],
        pattern: "allow + object + to + verb · be allowed to + verb",
      },
      {
        t: "explain",
        head: { en: "be made to: the passive of make", ru: "be made to: пассив от make", uz: "be made to: make ning majhul shakli" },
        body: {
          en: "Make also has a passive, and here is a surprise: in the passive, to comes back! Active: They made us wait. Passive: We were made to wait for two hours. Use it when the person who forced you is not important or is obvious: At my school we were made to stand up when the teacher came in. Compare the whole family: let / make + base verb (no to); allow / be allowed / be made + to.",
          ru: "У make тоже есть пассив, и здесь сюрприз: в пассиве to возвращается! Актив: They made us wait. Пассив: We were made to wait for two hours (= нас заставили ждать два часа). Используйте его, когда неважно или и так понятно, кто заставил: At my school we were made to stand up when the teacher came in. Сравните всю семью: let / make + глагол без to; allow / be allowed / be made + to.",
          uz: "make ning majhul shakli ham bor va bu yerda kutilmagan narsa: majhul nisbatda to qaytib keladi! Aniq nisbat: They made us wait. Majhul: We were made to wait for two hours (= bizni ikki soat kutishga majbur qilishdi). Kim majburlagani muhim bo‘lmasa yoki ma’lum bo‘lsa, shu shaklni ishlating: At my school we were made to stand up when the teacher came in. Butun oilani solishtiring: let / make + to siz fe’l; allow / be allowed / be made + to.",
        },
        rules: [
          { en: "They made him apologise. → He was made to apologise.", ru: "They made him apologise. → He was made to apologise.", uz: "They made him apologise. → He was made to apologise." },
          { en: "They let me go. → I was allowed to go. (not: I was let go to…)", ru: "They let me go. → I was allowed to go. (не: I was let to go)", uz: "They let me go. → I was allowed to go. (I was let to go emas)" },
          { en: "No to: make / let + verb · With to: allow, be allowed, be made + to + verb", ru: "Без to: make / let + глагол · С to: allow, be allowed, be made + to + глагол", uz: "to siz: make / let + fe’l · to bilan: allow, be allowed, be made + to + fe’l" },
        ],
        pattern: "active: made us wait · passive: we were made to wait",
      },
      {
        t: "examples",
        items: [
          { en: "My mum made me practise the piano every day.", tr: { ru: "Мама заставляла меня каждый день заниматься на пианино.", uz: "Onam meni har kuni pianino chalishni mashq qilishga majbur qilardi." }, hl: "made me practise" },
          { en: "That joke made everybody laugh.", tr: { ru: "Эта шутка всех рассмешила.", uz: "O‘sha hazil hammani kuldirdi." }, hl: "made everybody laugh", note: { en: "make + person + verb can also mean «cause»: no force here.", ru: "make + человек + глагол может значить «вызывать»: никто никого не заставлял.", uz: "make + shaxs + fe’l «sabab bo‘lmoq» ma’nosida ham keladi: bu yerda majburlash yo‘q." } },
          { en: "My parents let me go to the concert in Tashkent.", tr: { ru: "Родители разрешили мне поехать на концерт в Ташкент.", uz: "Ota-onam Toshkentdagi konsertga borishimga ruxsat berishdi." }, hl: "let me go" },
          { en: "Let me carry that bag for you.", tr: { ru: "Давайте я понесу эту сумку.", uz: "Keling, sumkangizni men ko‘taray." }, hl: "Let me carry" },
          { en: "Please let me know if you need anything.", tr: { ru: "Пожалуйста, дайте знать, если вам что-нибудь понадобится.", uz: "Biror narsa kerak bo‘lsa, iltimos, xabar bering." }, hl: "let me know" },
          { en: "The teacher allowed us to use dictionaries in the test.", tr: { ru: "Учитель разрешил нам пользоваться словарями на тесте.", uz: "O‘qituvchi testda lug‘atdan foydalanishimizga ruxsat berdi." }, hl: "allowed us to use" },
          { en: "You aren't allowed to take photos inside the museum.", tr: { ru: "В музее фотографировать нельзя.", uz: "Muzey ichida suratga olish mumkin emas." }, hl: "aren't allowed to take" },
          { en: "Were you allowed to wear jeans at your school?", tr: { ru: "Вам разрешали носить джинсы в школе?", uz: "Maktabingizda jinsi shim kiyishga ruxsat berilarmidi?" }, hl: "allowed to wear" },
          { en: "We were made to wait outside in the rain.", tr: { ru: "Нас заставили ждать на улице под дождём.", uz: "Bizni yomg‘irda tashqarida kutishga majbur qilishdi." }, hl: "were made to wait", note: { en: "Passive of make → to comes back.", ru: "Пассив от make → to возвращается.", uz: "make ning majhul shakli → to qaytadi." } },
          { en: "My boss doesn't let anyone leave before six.", tr: { ru: "Мой начальник никому не разрешает уходить раньше шести.", uz: "Boshlig‘im hech kimga oltidan oldin ketishga ruxsat bermaydi." }, hl: "let anyone leave" },
          { en: "The new rules don't allow drivers to use phones.", tr: { ru: "Новые правила не разрешают водителям пользоваться телефоном.", uz: "Yangi qoidalar haydovchilarga telefondan foydalanishga ruxsat bermaydi." }, hl: "allow drivers to use" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "strict", ipa: "/strɪkt/", pos: "adjective", def: { en: "making people obey rules and behave well", ru: "требующий соблюдать правила и хорошо себя вести; строгий", uz: "odamlardan qoidalarga bo‘ysunishni va yaxshi xulqni talab qiladigan; qattiqqo‘l" }, tr: { ru: "строгий", uz: "qattiqqo‘l" }, ex: "My father was very strict about homework.", exTr: { ru: "Отец был очень строг насчёт домашних заданий.", uz: "Otam uy vazifasi masalasida juda qattiqqo‘l edi." } },
          { w: "rule", ipa: "/ruːl/", pos: "noun", def: { en: "something that tells you what you must or mustn't do", ru: "то, что говорит, что можно и чего нельзя делать; правило", uz: "nima qilish kerak va nima mumkin emasligini aytadigan narsa; qoida" }, tr: { ru: "правило", uz: "qoida" }, ex: "The rules say we aren't allowed to run in the corridor.", exTr: { ru: "По правилам нам нельзя бегать в коридоре.", uz: "Qoidaga ko‘ra yo‘lakda yugurishimiz mumkin emas." } },
          { w: "permission", ipa: "/pəˈmɪʃ.ən/", pos: "noun", def: { en: "when someone says that you can do something", ru: "когда кто-то говорит, что вам можно что-то сделать; разрешение", uz: "kimdir sizga biror narsani qilish mumkinligini aytishi; ruxsat" }, tr: { ru: "разрешение", uz: "ruxsat" }, ex: "You need your parents' permission to go on the trip.", exTr: { ru: "Чтобы поехать на экскурсию, нужно разрешение родителей.", uz: "Sayohatga borish uchun ota-onangizning ruxsati kerak." } },
          { w: "force", ipa: "/fɔːs/", pos: "verb", def: { en: "to make someone do something they don't want to do", ru: "заставить кого-то сделать то, чего он не хочет; принуждать", uz: "kimnidir istamagan ishini qilishga majburlamoq" }, tr: { ru: "заставлять", uz: "majburlamoq" }, ex: "Nobody forced me to study English. I love it!", exTr: { ru: "Никто не заставлял меня учить английский. Я его люблю!", uz: "Hech kim meni ingliz tilini o‘rganishga majburlamadi. Uni yaxshi ko‘raman!" } },
          { w: "ban", ipa: "/bæn/", pos: "verb", def: { en: "to say officially that something is not allowed", ru: "официально запретить", uz: "biror narsani rasman taqiqlamoq" }, tr: { ru: "запрещать", uz: "taqiqlamoq" }, ex: "Our school has banned phones in class.", exTr: { ru: "Наша школа запретила телефоны на уроках.", uz: "Maktabimiz darsda telefonni taqiqladi." } },
          { w: "stay up", ipa: "/ˌsteɪ ˈʌp/", pos: "phrasal verb", def: { en: "to go to bed later than usual", ru: "ложиться спать позже обычного; не ложиться", uz: "odatdagidan kechroq yotmoq; uxlamay o‘tirmoq" }, tr: { ru: "не ложиться спать", uz: "kech yotmoq" }, ex: "My parents let me stay up late on New Year's Eve.", exTr: { ru: "Родители разрешали мне не ложиться допоздна в новогоднюю ночь.", uz: "Ota-onam Yangi yil kechasi kech yotishimga ruxsat berishardi." } },
          { w: "pocket money", ipa: "/ˈpɒk.ɪt ˌmʌn.i/", pos: "noun", def: { en: "money that parents give children every week or month", ru: "деньги, которые родители дают детям каждую неделю или месяц; карманные деньги", uz: "ota-ona bolalarga har hafta yoki oy beradigan pul; cho‘ntak puli" }, tr: { ru: "карманные деньги", uz: "cho‘ntak puli" }, ex: "I spent all my pocket money on comics.", exTr: { ru: "Я потратил все карманные деньги на комиксы.", uz: "Butun cho‘ntak pulimni komikslarga sarfladim." } },
          { w: "housework", ipa: "/ˈhaʊs.wɜːk/", pos: "noun", def: { en: "cleaning, washing and other work you do in your home", ru: "уборка, стирка и другая работа по дому", uz: "uy tozalash, kir yuvish va uydagi boshqa ishlar" }, tr: { ru: "работа по дому", uz: "uy ishlari" }, ex: "My grandmother made us help with the housework.", exTr: { ru: "Бабушка заставляла нас помогать по дому.", uz: "Buvim bizni uy ishlariga yordam berishga majbur qilardi." } },
          { w: "borrow", ipa: "/ˈbɒr.əʊ/", pos: "verb", def: { en: "to take something from someone and give it back later", ru: "взять что-то у кого-то и потом вернуть; одолжить (у кого-то)", uz: "kimdandir biror narsani olib, keyin qaytarib bermoq; qarzga olmoq" }, tr: { ru: "брать взаймы", uz: "qarzga olmoq" }, ex: "My brother never lets me borrow his bike.", exTr: { ru: "Брат никогда не даёт мне покататься на своём велосипеде.", uz: "Akam hech qachon velosipedini olishimga ruxsat bermaydi." } },
          { w: "uniform", ipa: "/ˈjuː.nɪ.fɔːm/", pos: "noun", def: { en: "special clothes that everyone in a school or job must wear", ru: "особая одежда, которую обязаны носить все в школе или на работе; форма", uz: "maktab yoki ishxonada hamma kiyishi shart bo‘lgan maxsus kiyim; forma" }, tr: { ru: "форма", uz: "forma" }, ex: "We were made to wear a uniform at school.", exTr: { ru: "В школе нас заставляли носить форму.", uz: "Maktabda bizni forma kiyishga majbur qilishardi." } },
          { w: "let someone know", ipa: "/ˌlet ˌsʌm.wʌn ˈnəʊ/", pos: "phrase", def: { en: "to tell someone some information, often later", ru: "сообщить кому-то информацию, часто позже; дать знать", uz: "kimgadir, ko‘pincha keyinroq, ma’lumot bermoq; xabar bermoq" }, tr: { ru: "дать знать", uz: "xabar bermoq" }, ex: "Let me know when you get home.", exTr: { ru: "Дай знать, когда доберёшься домой.", uz: "Uyga yetib borganingda xabar ber." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Dilnoza, were your parents strict when you were a teenager?", tr: { ru: "Дильноза, твои родители были строгими, когда ты была подростком?", uz: "Dilnoza, o‘smirligingda ota-onang qattiqqo‘l edimi?" } },
          { who: "Dilnoza", voice: "f2", text: "My dad was quite strict. He didn't let me go out after nine, even at weekends.", tr: { ru: "Папа был довольно строгим. Он не разрешал мне гулять после девяти, даже по выходным.", uz: "Dadam ancha qattiqqo‘l edi. Hatto dam olish kunlari ham soat to‘qqizdan keyin tashqariga chiqishimga ruxsat bermasdi." } },
          { who: "Anna", voice: "f", text: "Nine? That's early! What about your mum?", tr: { ru: "В девять? Это рано! А мама?", uz: "To‘qqizdami? Bu erta-ku! Onang-chi?" } },
          { who: "Dilnoza", voice: "f2", text: "She was kinder, but she made me help with the housework every day. And I was made to practise the dutar for an hour after school.", tr: { ru: "Она была добрее, но заставляла меня каждый день помогать по дому. А ещё меня заставляли час заниматься на дутаре после школы.", uz: "U mehribonroq edi, lekin meni har kuni uy ishlariga yordam berishga majbur qilardi. Yana maktabdan keyin bir soat dutor chalishni mashq qilishga majbur qilishardi." } },
          { who: "Anna", voice: "f", text: "Wow. My parents let me do almost anything. I was even allowed to have a TV in my bedroom.", tr: { ru: "Ого. Мои родители разрешали мне почти всё. Мне даже разрешили поставить телевизор в спальне.", uz: "Voy. Mening ota-onam deyarli hamma narsaga ruxsat berishardi. Hatto yotoqxonamda televizor bo‘lishiga ham ruxsat berilgan edi." } },
          { who: "Dilnoza", voice: "f2", text: "Lucky you! We weren't allowed to watch TV on school nights.", tr: { ru: "Везёт тебе! Нам не разрешали смотреть телевизор в будние вечера.", uz: "Omading bor ekan! Bizga o‘qish kunlari kechqurun televizor ko‘rish mumkin emas edi." } },
          { who: "Anna", voice: "f", text: "But did all those rules make you a better student?", tr: { ru: "Но сделали ли тебя все эти правила лучшей ученицей?", uz: "Lekin shu qoidalarning hammasi seni yaxshiroq o‘quvchi qildimi?" } },
          { who: "Dilnoza", voice: "f2", text: "Probably, yes. And now I'm a music teacher, so the dutar lessons were useful!", tr: { ru: "Наверное, да. И теперь я учитель музыки, так что уроки дутара пригодились!", uz: "Ehtimol, ha. Endi esa musiqa o‘qituvchisiman, demak dutor darslari foydali bo‘ldi!" } },
          { who: "Anna", voice: "f", text: "Ha! Will you let your own children stay up late?", tr: { ru: "Ха! А ты будешь разрешать своим детям ложиться поздно?", uz: "Ha! O‘z bolalaringga kech yotishga ruxsat berasanmi?" } },
          { who: "Dilnoza", voice: "f2", text: "Maybe at weekends. Let me think about it!", tr: { ru: "Может быть, по выходным. Дай подумать!", uz: "Balki dam olish kunlari. O‘ylab ko‘ray-chi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My parents didn't let me to go to the party.", right: "My parents didn't let me go to the party.",
            why: { en: "let + person + base verb, with no to. Think «let me go», like the song!", ru: "let + человек + глагол без to. Запомните «let me go», как в песне!", uz: "let + shaxs + to siz fe’l. «let me go» ni qo‘shiqdagidek eslab qoling!" },
          },
          {
            wrong: "The teacher made us to rewrite the essay.", right: "The teacher made us rewrite the essay.",
            why: { en: "In the active, make + person + base verb, with no to. In Russian «заставил переписать» and Uzbek «qayta yozishga majbur qildi» feel like they need an extra word, but English doesn't.", ru: "В активе make + человек + глагол без to. По-русски «заставил переписать» кажется, что нужно ещё слово, но в английском to не нужен.", uz: "Aniq nisbatda make + shaxs + to siz fe’l. O‘zbekcha «qayta yozishga majbur qildi» da qo‘shimcha so‘z kerakdek tuyuladi, lekin inglizchada to kerak emas." },
          },
          {
            wrong: "They don't allow us use phones in class.", right: "They don't allow us to use phones in class.",
            why: { en: "allow needs to: allow + person + to + verb. (Or: They don't let us use phones.)", ru: "После allow нужен to: allow + человек + to + глагол. (Или: They don't let us use phones.)", uz: "allow dan keyin to kerak: allow + shaxs + to + fe’l. (Yoki: They don't let us use phones.)" },
          },
          {
            wrong: "I was let to leave early.", right: "I was allowed to leave early.",
            why: { en: "let has no passive. Use be allowed to.", ru: "У let нет пассива. Используйте be allowed to.", uz: "let ning majhul shakli yo‘q. be allowed to ishlating." },
          },
          {
            wrong: "We were made wait for two hours.", right: "We were made to wait for two hours.",
            why: { en: "In the passive, make takes to: be made to + verb.", ru: "В пассиве после make нужен to: be made to + глагол.", uz: "Majhul nisbatda make dan keyin to keladi: be made to + fe’l." },
          },
          {
            wrong: "It is not allowed to smoke here.", right: "You aren't allowed to smoke here. / Smoking isn't allowed here.",
            why: { en: "Don't copy Russian «здесь не разрешается курить». Use a person + be allowed to, or the -ing form + isn't allowed.", ru: "Не копируйте русское «здесь не разрешается курить». Используйте человека + be allowed to или форму на -ing + isn't allowed.", uz: "«Bu yerda chekish mumkin emas» ni so‘zma-so‘z tarjima qilmang. Shaxs + be allowed to yoki -ing shakli + isn't allowed ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e1", kind: "mc", instr: CHOOSE,
          prompt: "Our teacher lets us ___ our phones to check new words.",
          options: ["use", "to use", "using"], answer: 0,
          wrong: { 1: { en: "No to after let: let us use.", ru: "После let to не нужен: let us use.", uz: "let dan keyin to kerak emas: let us use." } },
          hint: { en: "let + person + base verb.", ru: "let + человек + начальная форма.", uz: "let + shaxs + asosiy shakl." },
          why: { en: "let + object + base verb: Our teacher lets us use our phones.", ru: "let + дополнение + начальная форма: Our teacher lets us use our phones.", uz: "let + to‘ldiruvchi + asosiy shakl: Our teacher lets us use our phones." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e2", kind: "mc", instr: CHOOSE,
          prompt: "The airline doesn't allow passengers ___ more than one bag into the cabin.",
          options: ["to take", "take", "taking"], answer: 0,
          wrong: { 1: { en: "allow is different from let: it needs to.", ru: "allow отличается от let: после него нужен to.", uz: "allow let dan farq qiladi: undan keyin to kerak." } },
          hint: { en: "allow + person + ?", ru: "allow + человек + ?", uz: "allow + shaxs + ?" },
          why: { en: "allow + object + to + verb: doesn't allow passengers to take…", ru: "allow + дополнение + to + глагол: doesn't allow passengers to take…", uz: "allow + to‘ldiruvchi + to + fe’l: doesn't allow passengers to take…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e3", kind: "mc", instr: CHOOSE,
          prompt: "My dad ___ me wash his car every Saturday, and I hated it!",
          options: ["made", "let", "allowed"], answer: 0,
          wrong: {
            1: { en: "let = permission. You don't usually hate getting permission!", ru: "let = разрешение. Разрешение обычно не вызывает ненависти!", uz: "let = ruxsat. Ruxsatni odatda yomon ko‘rishmaydi!" },
            2: { en: "allowed needs to (allowed me to wash), and it means permission.", ru: "После allowed нужен to (allowed me to wash), и это разрешение.", uz: "allowed dan keyin to kerak (allowed me to wash), va bu ruxsat degani." },
          },
          hint: { en: "He didn't want to do it.", ru: "Он не хотел этого делать.", uz: "U buni qilishni istamagan." },
          why: { en: "make + person + verb = force: My dad made me wash his car.", ru: "make + человек + глагол = заставить: My dad made me wash his car.", uz: "make + shaxs + fe’l = majburlamoq: My dad made me wash his car." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e4", kind: "mc", instr: CHOOSE,
          prompt: "At my old school, we ___ stand up when the teacher came in.",
          options: ["were made to", "were made", "were let"], answer: 0,
          wrong: {
            1: { en: "In the passive, make needs to: were made to.", ru: "В пассиве после make нужен to: were made to.", uz: "Majhul nisbatda make dan keyin to kerak: were made to." },
            2: { en: "let has no passive form.", ru: "У let нет пассивной формы.", uz: "let ning majhul shakli yo‘q." },
          },
          hint: { en: "Passive of make.", ru: "Пассив от make.", uz: "make ning majhul shakli." },
          why: { en: "be made to + verb: we were made to stand up.", ru: "be made to + глагол: we were made to stand up.", uz: "be made to + fe’l: we were made to stand up." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e5", kind: "fill", instr: VERB_FORM,
          prompt: "That sad film made me ___ (cry).",
          answer: ["cry"],
          tr: { ru: "Тот грустный фильм довёл меня до слёз.", uz: "O‘sha qayg‘uli film meni yig‘latdi." },
          hint: { en: "make + person + base verb.", ru: "make + человек + начальная форма.", uz: "make + shaxs + asosiy shakl." },
          why: { en: "make + object + base verb, no to: made me cry.", ru: "make + дополнение + глагол без to: made me cry.", uz: "make + to‘ldiruvchi + to siz fe’l: made me cry." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e6", kind: "fill", instr: VERB_FORM,
          prompt: "At my school we were made ___ (wear) a uniform.",
          answer: ["to wear"],
          tr: { ru: "В моей школе нас заставляли носить форму.", uz: "Maktabimda bizni forma kiyishga majbur qilishardi." },
          hint: { en: "Passive of make. Two words.", ru: "Пассив от make. Два слова.", uz: "make ning majhul shakli. Ikki so‘z." },
          why: { en: "be made + to + verb: we were made to wear a uniform.", ru: "be made + to + глагол: we were made to wear a uniform.", uz: "be made + to + fe’l: we were made to wear a uniform." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e7", kind: "fill", instr: WORDS,
          prompt: "Sorry, you ___ allowed to take photos in the museum. It's the rule.",
          answer: ["aren't", "are not", "'re not", "re not"],
          tr: { ru: "Извините, в музее фотографировать нельзя. Таковы правила.", uz: "Kechirasiz, muzeyda suratga olish mumkin emas. Qoida shunday." },
          hint: { en: "A negative form of be for you.", ru: "Отрицательная форма be для you.", uz: "you uchun be ning inkor shakli." },
          why: { en: "be allowed to, negative: you aren't allowed to take photos.", ru: "be allowed to в отрицании: you aren't allowed to take photos.", uz: "be allowed to ning inkor shakli: you aren't allowed to take photos." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e8", kind: "match", instr: MATCH_MEANING,
          pairs: [
            { en: "make someone do", m: { en: "force someone, or cause a feeling", ru: "заставить кого-то или вызвать чувство", uz: "kimnidir majburlamoq yoki his uyg‘otmoq" } },
            { en: "let someone do", m: { en: "give permission (informal, no to)", ru: "разрешить (неофициально, без to)", uz: "ruxsat bermoq (norasmiy, to siz)" } },
            { en: "allow someone to do", m: { en: "give permission (more formal, with to)", ru: "разрешить (официальнее, с to)", uz: "ruxsat bermoq (rasmiyroq, to bilan)" } },
            { en: "be allowed to do", m: { en: "have permission", ru: "иметь разрешение", uz: "ruxsatga ega bo‘lmoq" } },
            { en: "be made to do", m: { en: "be forced to do", ru: "быть вынужденным (тебя заставили)", uz: "majbur qilinmoq" } },
            { en: "let me know", m: { en: "tell me (later)", ru: "сообщи мне (потом)", uz: "menga (keyin) xabar ber" } },
          ],
          hint: { en: "make = force, let / allow = permission.", ru: "make = заставить, let / allow = разрешить.", uz: "make = majburlamoq, let / allow = ruxsat bermoq." },
          why: { en: "make and let take the base verb; allow, be allowed and be made take to.", ru: "После make и let — глагол без to; после allow, be allowed и be made — to.", uz: "make va let dan keyin to siz fe’l; allow, be allowed va be made dan keyin to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e9", kind: "order", instr: ORDER,
          words: ["The", "manager", "made", "us", "work", "on", "Saturday."],
          extra: ["to"],
          tr: { ru: "Менеджер заставил нас работать в субботу.", uz: "Menejer bizni shanba kuni ishlashga majbur qildi." },
          hint: { en: "made + us + base verb.", ru: "made + us + начальная форма.", uz: "made + us + asosiy shakl." },
          why: { en: "make + object + base verb, no to: The manager made us work on Saturday.", ru: "make + дополнение + глагол без to: The manager made us work on Saturday.", uz: "make + to‘ldiruvchi + to siz fe’l: The manager made us work on Saturday." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e10", kind: "order", instr: ORDER,
          words: ["His", "boss", "allowed", "him", "to", "leave", "early."],
          tr: { ru: "Начальник разрешил ему уйти пораньше.", uz: "Boshlig‘i unga erta ketishga ruxsat berdi." },
          hint: { en: "allowed + him + to + verb.", ru: "allowed + him + to + глагол.", uz: "allowed + him + to + fe’l." },
          why: { en: "allow + object + to + verb: His boss allowed him to leave early.", ru: "allow + дополнение + to + глагол: His boss allowed him to leave early.", uz: "allow + to‘ldiruvchi + to + fe’l: His boss allowed him to leave early." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e11", kind: "fix", instr: FIX,
          sentence: "The teacher let us to leave ten minutes early.", at: 2, answer: ["allowed"],
          hint: { en: "Keep to and change the verb.", ru: "Оставьте to и замените глагол.", uz: "to ni qoldirib, fe’lni almashtiring." },
          why: { en: "let has no to after it, but allow does: The teacher allowed us to leave early.", ru: "После let нет to, а после allow есть: The teacher allowed us to leave early.", uz: "let dan keyin to kelmaydi, allow dan keyin esa keladi: The teacher allowed us to leave early." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e12", kind: "fix", instr: FIX,
          sentence: "My parents don't allow me stay out after ten.", at: 3, answer: ["let"],
          hint: { en: "Which verb takes the base verb with no to?", ru: "Какой глагол требует начальную форму без to?", uz: "Qaysi fe’ldan keyin to siz asosiy shakl keladi?" },
          why: { en: "let + me + stay (no to). With allow you need to: allow me to stay.", ru: "let + me + stay (без to). С allow нужен to: allow me to stay.", uz: "let + me + stay (to siz). allow bilan to kerak: allow me to stay." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e13", kind: "fix", instr: FIX,
          sentence: "I was let to borrow my brother's car.", at: 2, answer: ["allowed"],
          hint: { en: "let has no passive.", ru: "У let нет пассива.", uz: "let ning majhul shakli yo‘q." },
          why: { en: "Passive permission = be allowed to: I was allowed to borrow my brother's car.", ru: "Разрешение в пассиве = be allowed to: I was allowed to borrow my brother's car.", uz: "Majhul nisbatdagi ruxsat = be allowed to: I was allowed to borrow my brother's car." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e14", kind: "fix", instr: FIX,
          sentence: "Please let me knowing when you arrive.", at: 3, answer: ["know"],
          hint: { en: "let + person + base verb.", ru: "let + человек + начальная форма.", uz: "let + shaxs + asosiy shakl." },
          why: { en: "let me know = tell me: Please let me know when you arrive.", ru: "let me know = сообщи мне: Please let me know when you arrive.", uz: "let me know = menga xabar ber: Please let me know when you arrive." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["They made us wait.", "We were made to wait.", "We were made wait.", "They let us to wait inside.", "We were allowed to wait inside.", "They allowed us to wait inside."], answer: [0, 1, 4, 5],
          hint: { en: "No to after make / let; to after be made / allow.", ru: "После make / let нет to; после be made / allow есть to.", uz: "make / let dan keyin to yo‘q; be made / allow dan keyin to bor." },
          why: { en: "«were made wait» needs to; «let us to wait» must not have to.", ru: "В «were made wait» нужен to; в «let us to wait» to лишний.", uz: "«were made wait» da to kerak; «let us to wait» da to ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e16", kind: "listen", instr: LISTEN,
          say: "When I was a child, my parents didn't let me watch TV on school nights, but they allowed me to read as late as I wanted.",
          prompt: "What was the speaker allowed to do on school nights?",
          options: ["Read until late", "Watch TV", "Go out with friends"], answer: 0,
          wrong: { 1: { en: "didn't let me watch TV = TV was not allowed.", ru: "didn't let me watch TV = телевизор был запрещён.", uz: "didn't let me watch TV = televizor mumkin emas edi." } },
          hint: { en: "Listen for allowed me to…", ru: "Слушайте allowed me to…", uz: "allowed me to… ga quloq soling." },
          why: { en: "They allowed me to read as late as I wanted = reading was allowed; TV was not.", ru: "They allowed me to read as late as I wanted = читать разрешали, а телевизор — нет.", uz: "They allowed me to read as late as I wanted = kitob o‘qishga ruxsat bor edi, televizorga esa yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e17", kind: "listen", instr: LISTEN,
          say: "Our new boss makes everyone start at eight, but she lets us go home at three on Fridays.",
          prompt: "What happens on Fridays?",
          options: ["They can leave at three.", "They must start at three.", "The boss starts at eight."], answer: 0,
          wrong: { 1: { en: "They must start at eight every day. Three is about going home.", ru: "Начинать нужно в восемь каждый день. Три часа — это про уход домой.", uz: "Har kuni sakkizda boshlash kerak. Soat uch — uyga ketish haqida." } },
          hint: { en: "lets us go home = permission.", ru: "lets us go home = разрешение.", uz: "lets us go home = ruxsat." },
          why: { en: "makes everyone start at eight (obligation); lets us go home at three on Fridays (permission).", ru: "makes everyone start at eight (обязанность); lets us go home at three on Fridays (разрешение).", uz: "makes everyone start at eight (majburiyat); lets us go home at three on Fridays (ruxsat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-make-let-e18", kind: "dict", instr: DICT,
          say: "Let me know if you need any help.",
          answer: ["Let me know if you need any help.", "Let me know if you need any help"],
          hint: { en: "Eight words. let me know = tell me.", ru: "Восемь слов. let me know = сообщи мне.", uz: "Sakkiz so‘z. let me know = menga xabar ber." },
          why: { en: "let + me + know (no to): Let me know if you need any help.", ru: "let + me + know (без to): Let me know if you need any help.", uz: "let + me + know (to siz): Let me know if you need any help." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are B. Answer A's questions about the rules in your family when you were younger. Use let, make and was / wasn't allowed to.",
          ru: "Ролевая игра. Вы — B. Отвечайте на вопросы A о правилах в вашей семье, когда вы были младше. Используйте let, make и was / wasn't allowed to.",
          uz: "Rolli o‘yin. Siz — B. A ning kichikligingizdagi oilaviy qoidalar haqidagi savollariga javob bering. let, make va was / wasn't allowed to ishlating.",
        },
        lines: [
          { who: "A", voice: "m", text: "Were your parents strict when you were a child?", tr: { ru: "Твои родители были строгими, когда ты был ребёнком?", uz: "Bolaligingda ota-onang qattiqqo‘l edimi?" } },
          { who: "B", voice: "f", text: "Quite strict. They didn't let me stay up after ten.", tr: { ru: "Довольно строгими. Они не разрешали мне ложиться позже десяти.", uz: "Ancha qattiqqo‘l. Ular o‘ndan keyin uxlamay o‘tirishimga ruxsat berishmasdi." } },
          { who: "A", voice: "m", text: "Did they make you help at home?", tr: { ru: "Они заставляли тебя помогать дома?", uz: "Ular seni uyda yordam berishga majbur qilishardimi?" } },
          { who: "B", voice: "f", text: "Yes, they made me wash the dishes every evening.", tr: { ru: "Да, они заставляли меня мыть посуду каждый вечер.", uz: "Ha, har kuni kechqurun idish yuvishga majbur qilishardi." } },
          { who: "A", voice: "m", text: "Were you allowed to have a phone?", tr: { ru: "Тебе разрешали иметь телефон?", uz: "Senga telefon bo‘lishiga ruxsat berilganmidi?" } },
          { who: "B", voice: "f", text: "Not until I was fourteen. Then I was allowed to have one.", tr: { ru: "Только с четырнадцати. Тогда мне разрешили его иметь.", uz: "O‘n to‘rt yoshgacha yo‘q. Keyin menga ruxsat berishdi." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a paragraph (at least 120 words) comparing the rules at your school or in your family when you were younger with the rules now (at work, at university or at home). What did people make you do? What did they let you do? What were you (not) allowed to do? What are you allowed to do now?",
          ru: "Напишите абзац (не меньше 120 слов), сравнивая правила в вашей школе или семье, когда вы были младше, с правилами сейчас (на работе, в университете или дома). Что вас заставляли делать? Что вам разрешали? Что вам (не) разрешалось? Что вам разрешено сейчас?",
          uz: "Kichikligingizdagi maktab yoki oilangizdagi qoidalarni hozirgi qoidalar (ishda, universitetda yoki uyda) bilan solishtirib, kamida 120 so‘zli xatboshi yozing. Sizni nimaga majburlashardi? Nimaga ruxsat berishardi? Sizga nima mumkin edi (yoki mumkin emas edi)? Hozir sizga nima mumkin?",
        },
        tips: [
          { en: "make / let + person + base verb (no to).", ru: "make / let + человек + глагол без to.", uz: "make / let + shaxs + to siz fe’l." },
          { en: "allow + person + to; was / wasn't allowed to; was made to.", ru: "allow + человек + to; was / wasn't allowed to; was made to.", uz: "allow + shaxs + to; was / wasn't allowed to; was made to." },
          { en: "Use linking words to compare: but, however, now, these days.", ru: "Для сравнения используйте связки: but, however, now, these days.", uz: "Solishtirish uchun bog‘lovchilardan foydalaning: but, however, now, these days." },
        ],
        model: "When I was at school in Samarkand, the rules were quite strict. We were made to wear a uniform every day, and we weren't allowed to use our phones in class. Our maths teacher made us stand up when we answered a question. At home my parents were kinder. They let me play football with my friends after school, but they made me finish my homework first. I wasn't allowed to stay up after ten on school nights. Now I study at university in Tashkent, and life is very different. Nobody makes me wear a uniform, and our teachers let us use laptops in lessons. However, we aren't allowed to eat in the library, and our professor doesn't allow anyone to arrive late. I think some rules are useful, but I enjoy having more freedom now.",
        modelTr: {
          ru: "Когда я учился в школе в Самарканде, правила были довольно строгими. Нас заставляли каждый день носить форму, и нам не разрешали пользоваться телефонами на уроках. Учитель математики заставлял нас вставать, когда мы отвечали на вопрос. Дома родители были мягче. Они разрешали мне играть в футбол с друзьями после школы, но сначала заставляли сделать домашнее задание. В будние дни мне не разрешали ложиться позже десяти. Сейчас я учусь в университете в Ташкенте, и жизнь совсем другая. Никто не заставляет меня носить форму, а преподаватели разрешают пользоваться ноутбуками на занятиях. Однако в библиотеке есть нельзя, а наш профессор никому не разрешает опаздывать. Я думаю, некоторые правила полезны, но мне нравится, что сейчас у меня больше свободы.",
          uz: "Samarqanddagi maktabda o‘qiganimda qoidalar ancha qattiq edi. Bizni har kuni forma kiyishga majbur qilishardi va darsda telefondan foydalanishimiz mumkin emas edi. Matematika o‘qituvchimiz savolga javob berganimizda o‘rnimizdan turishga majbur qilardi. Uyda ota-onam mehribonroq edi. Ular maktabdan keyin do‘stlarim bilan futbol o‘ynashimga ruxsat berishardi, lekin avval uy vazifasini tugatishga majbur qilishardi. O‘qish kunlari o‘ndan keyin uxlamay o‘tirishim mumkin emas edi. Hozir Toshkentdagi universitetda o‘qiyman va hayot butunlay boshqacha. Hech kim meni forma kiyishga majburlamaydi, o‘qituvchilarimiz darslarda noutbukdan foydalanishga ruxsat berishadi. Biroq kutubxonada ovqatlanish mumkin emas, professorimiz esa hech kimga kechikishga ruxsat bermaydi. Menimcha, ba’zi qoidalar foydali, lekin hozir ko‘proq erkinligim borligi menga yoqadi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-make-let-q1", kind: "mc", instr: CHOOSE,
        prompt: "My parents didn't let me ___ a motorbike.",
        options: ["buy", "to buy", "buying"], answer: 0,
        hint: { en: "let + person + ?", ru: "let + человек + ?", uz: "let + shaxs + ?" },
        why: { en: "let + object + base verb, no to: didn't let me buy.", ru: "let + дополнение + глагол без to: didn't let me buy.", uz: "let + to‘ldiruvchi + to siz fe’l: didn't let me buy." },
      },
      {
        id: "b1-make-let-q2", kind: "fill", instr: ONE_WORD,
        prompt: "Are we allowed ___ use a calculator in the exam?",
        answer: ["to"],
        tr: { ru: "Нам разрешено пользоваться калькулятором на экзамене?", uz: "Imtihonda kalkulyatordan foydalanishimiz mumkinmi?" },
        hint: { en: "be allowed + ? + verb", ru: "be allowed + ? + глагол", uz: "be allowed + ? + fe’l" },
        why: { en: "be allowed to + verb: Are we allowed to use a calculator?", ru: "be allowed to + глагол: Are we allowed to use a calculator?", uz: "be allowed to + fe’l: Are we allowed to use a calculator?" },
      },
      {
        id: "b1-make-let-q3", kind: "fix", instr: FIX,
        sentence: "My mum doesn't let me playing computer games after nine.", at: 5, answer: ["play"],
        hint: { en: "let + person + base verb.", ru: "let + человек + начальная форма.", uz: "let + shaxs + asosiy shakl." },
        why: { en: "let me play (no -ing, no to): My mum doesn't let me play computer games after nine.", ru: "let me play (без -ing и без to): My mum doesn't let me play computer games after nine.", uz: "let me play (-ing siz va to siz): My mum doesn't let me play computer games after nine." },
      },
      {
        id: "b1-make-let-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I was allowed to go home early.", "I was let to go home early.", "I was allowed go home early."], answer: 0,
        hint: { en: "let has no passive.", ru: "У let нет пассива.", uz: "let ning majhul shakli yo‘q." },
        why: { en: "Passive permission: be allowed to + verb.", ru: "Разрешение в пассиве: be allowed to + глагол.", uz: "Majhul nisbatdagi ruxsat: be allowed to + fe’l." },
      },
      {
        id: "b1-make-let-q5", kind: "order", instr: ORDER,
        words: ["Why", "were", "you", "made", "to", "wait", "outside?"],
        tr: { ru: "Почему тебя заставили ждать снаружи?", uz: "Nega seni tashqarida kutishga majbur qilishdi?" },
        hint: { en: "Passive of make: be made to + verb.", ru: "Пассив от make: be made to + глагол.", uz: "make ning majhul shakli: be made to + fe’l." },
        why: { en: "Why were you made to wait outside? (passive: to comes back)", ru: "Why were you made to wait outside? (в пассиве to возвращается)", uz: "Why were you made to wait outside? (majhul nisbatda to qaytadi)" },
      },
    ],
  },
  {
    id: "b1-sosuch", level: "b1", unit: "b1-u10", title: "so and such… that",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to make your descriptions stronger with so + adjective / adverb and such (a) + adjective + noun, use so much / so many, and explain results with so… that and such… that.",
      ru: "Вы научитесь делать описания ярче с помощью so + прилагательное / наречие и such (a) + прилагательное + существительное, употреблять so much / so many и объяснять результат конструкциями so… that и such… that.",
      uz: "Siz tavsiflaringizni so + sifat / ravish va such (a) + sifat + ot yordamida kuchliroq qilishni, so much / so many ni ishlatishni hamda natijani so… that va such… that bilan tushuntirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "so + adjective or adverb", ru: "so + прилагательное или наречие", uz: "so + sifat yoki ravish" },
        body: {
          en: "So and such both mean «very» and make a description stronger and more emotional: It's so hot today! She's such a good singer! The difference is grammar, not meaning. Use so before an adjective or an adverb when there is NO noun after it: The film was so boring. You speak so quickly! Also use so with much, many, few and little: There were so many people. I've got so much work. We had so little time.",
          ru: "So и such оба значат «очень, такой / так» и делают описание сильнее и эмоциональнее: It's so hot today! She's such a good singer! Разница грамматическая, а не смысловая. So ставится перед прилагательным или наречием, когда после него НЕТ существительного: The film was so boring (= фильм был таким скучным). You speak so quickly! (= ты так быстро говоришь!). Также so употребляется с much, many, few и little: There were so many people (= было так много людей). I've got so much work. We had so little time.",
          uz: "So va such ikkalasi ham «juda, shunchalik» ma’nosini beradi va tavsifni kuchliroq, hissiyroq qiladi: It's so hot today! She's such a good singer! Farq ma’noda emas, grammatikada. So sifat yoki ravishdan oldin, undan keyin OT BO‘LMAGANDA ishlatiladi: The film was so boring (= film shunchalik zerikarli edi). You speak so quickly! (= sen shunchalik tez gapirasan!). So yana much, many, few va little bilan ham keladi: There were so many people (= shunchalik ko‘p odam bor edi). I've got so much work. We had so little time.",
        },
        rules: [
          { en: "so + adjective: so tired, so expensive, so beautiful", ru: "so + прилагательное: so tired, so expensive, so beautiful", uz: "so + sifat: so tired, so expensive, so beautiful" },
          { en: "so + adverb: so fast, so well, so carefully", ru: "so + наречие: so fast, so well, so carefully", uz: "so + ravish: so fast, so well, so carefully" },
          { en: "so many + plural noun (people, cars) · so much + uncountable noun (traffic, money, work)", ru: "so many + существительное во мн. ч. (people, cars) · so much + неисчисляемое (traffic, money, work)", uz: "so many + ko‘plikdagi ot (people, cars) · so much + sanalmaydigan ot (traffic, money, work)" },
        ],
        pattern: "so + adjective / adverb · so much / many + noun",
      },
      {
        t: "explain",
        head: { en: "such (a) + adjective + noun", ru: "such (a) + прилагательное + существительное", uz: "such (a) + sifat + ot" },
        body: {
          en: "Use such when there is a noun: such + a / an + (adjective) + singular countable noun: It was such a nice day. He's such an interesting person. With plural nouns and uncountable nouns there is NO a: They are such kind people. We had such beautiful weather. She gave me such good advice. Remember that weather, advice, news, information, fun and traffic are uncountable in English, so «such a beautiful weather» is wrong. Notice the word order: such a nice day (not «a such nice day»). You can also say such a lot of: There was such a lot of noise.",
          ru: "Such употребляется, когда есть существительное: such + a / an + (прилагательное) + исчисляемое существительное в ед. ч.: It was such a nice day (= был такой хороший день). He's such an interesting person. Со множественным числом и неисчисляемыми существительными артикля НЕТ: They are such kind people. We had such beautiful weather (= у нас была такая прекрасная погода). She gave me such good advice. Помните: weather, advice, news, information, fun и traffic в английском неисчисляемые, поэтому «such a beautiful weather» — ошибка. Обратите внимание на порядок слов: such a nice day (а не «a such nice day»). Можно также сказать such a lot of: There was such a lot of noise.",
          uz: "Such ot bo‘lganda ishlatiladi: such + a / an + (sifat) + birlikdagi sanaladigan ot: It was such a nice day (= shunday yaxshi kun edi). He's such an interesting person. Ko‘plikdagi va sanalmaydigan otlar bilan a YO‘Q: They are such kind people. We had such beautiful weather (= havo shunday ajoyib edi). She gave me such good advice. Esda tuting: weather, advice, news, information, fun va traffic ingliz tilida sanalmaydi, shuning uchun «such a beautiful weather» xato. So‘z tartibiga e’tibor bering: such a nice day («a such nice day» emas). such a lot of deyish ham mumkin: There was such a lot of noise.",
        },
        rules: [
          { en: "such a / an + (adjective) + singular noun: such a long journey, such an old house", ru: "such a / an + (прилагательное) + сущ. в ед. ч.: such a long journey, such an old house", uz: "such a / an + (sifat) + birlikdagi ot: such a long journey, such an old house" },
          { en: "such + (adjective) + plural noun: such friendly neighbours (no a)", ru: "such + (прилагательное) + сущ. во мн. ч.: such friendly neighbours (без a)", uz: "such + (sifat) + ko‘plikdagi ot: such friendly neighbours (a siz)" },
          { en: "such + (adjective) + uncountable noun: such terrible weather, such useful information (no a)", ru: "such + (прилагательное) + неисчисляемое: such terrible weather, such useful information (без a)", uz: "such + (sifat) + sanalmaydigan ot: such terrible weather, such useful information (a siz)" },
        ],
        pattern: "such a + adj + noun · such + adj + plural / uncountable noun",
      },
      {
        t: "explain",
        head: { en: "…that: talking about results", ru: "…that: говорим о результате", uz: "…that: natija haqida gapirish" },
        body: {
          en: "Add a that-clause to show the result: It was so cold that the river froze. It was such a cold winter that the river froze. In speaking we often drop that: I was so tired I fell asleep on the bus. The adjective or noun is the cause, and the that-clause is the result. Don't use very or too in this pattern: «It was very cold that…» and «too cold that…» are wrong. (Too has a different pattern: too cold to swim.)",
          ru: "Добавьте придаточное с that, чтобы показать результат: It was so cold that the river froze (= было так холодно, что река замёрзла). It was such a cold winter that the river froze. В разговорной речи that часто опускают: I was so tired I fell asleep on the bus. Прилагательное или существительное — причина, а часть с that — результат. Не используйте в этой конструкции very или too: «It was very cold that…» и «too cold that…» — ошибки. (У too своя конструкция: too cold to swim.)",
          uz: "Natijani ko‘rsatish uchun that bilan ergash gap qo‘shing: It was so cold that the river froze (= shunchalik sovuq ediki, daryo muzlab qoldi). It was such a cold winter that the river froze. Og‘zaki nutqda that ko‘pincha tushib qoladi: I was so tired I fell asleep on the bus. Sifat yoki ot — sabab, that li qism esa natija. Bu qolipda very yoki too ishlatmang: «It was very cold that…» va «too cold that…» xato. (too ning boshqa qolipi bor: too cold to swim.)",
        },
        rules: [
          { en: "so + adjective / adverb + (that) + result: He spoke so fast (that) nobody understood.", ru: "so + прил. / наречие + (that) + результат: He spoke so fast (that) nobody understood.", uz: "so + sifat / ravish + (that) + natija: He spoke so fast (that) nobody understood." },
          { en: "such (a) + adjective + noun + (that) + result: It was such a good book (that) I read it twice.", ru: "such (a) + прил. + сущ. + (that) + результат: It was such a good book (that) I read it twice.", uz: "such (a) + sifat + ot + (that) + natija: It was such a good book (that) I read it twice." },
          { en: "Not: very… that ✗ · too… that ✗ · so a nice day ✗ · such nice ✗ (no noun → so)", ru: "Нельзя: very… that ✗ · too… that ✗ · so a nice day ✗ · such nice ✗ (нет существительного → so)", uz: "Mumkin emas: very… that ✗ · too… that ✗ · so a nice day ✗ · such nice ✗ (ot yo‘q → so)" },
        ],
        pattern: "so hot that… · such a hot day that…",
      },
      {
        t: "examples",
        items: [
          { en: "The exam was so difficult that half the class failed.", tr: { ru: "Экзамен был таким трудным, что половина класса его провалила.", uz: "Imtihon shunchalik qiyin ediki, sinfning yarmi yiqildi." }, hl: "so difficult that" },
          { en: "It was such a difficult exam that half the class failed.", tr: { ru: "Это был такой трудный экзамен, что половина класса его провалила.", uz: "Shunday qiyin imtihon ediki, sinfning yarmi yiqildi." }, hl: "such a difficult exam", note: { en: "Same meaning as the sentence before: so + adjective, such a + adjective + noun.", ru: "Тот же смысл, что и в предыдущем предложении: so + прилагательное, such a + прилагательное + существительное.", uz: "Oldingi gap bilan bir xil ma’no: so + sifat, such a + sifat + ot." } },
          { en: "Aziz speaks English so well that people think he grew up in London.", tr: { ru: "Азиз так хорошо говорит по-английски, что люди думают, будто он вырос в Лондоне.", uz: "Aziz inglizchani shunchalik yaxshi gapiradiki, odamlar uni Londonda o‘sgan deb o‘ylashadi." }, hl: "so well that" },
          { en: "There was so much traffic that we missed our train.", tr: { ru: "Было столько машин, что мы опоздали на поезд.", uz: "Yo‘lda shunchalik tirbandlik bor ediki, poyezdga kechikdik." }, hl: "so much traffic" },
          { en: "There were so many people at the concert that we couldn't see the stage.", tr: { ru: "На концерте было столько людей, что мы не видели сцену.", uz: "Konsertda shunchalik ko‘p odam bor ediki, sahnani ko‘ra olmadik." }, hl: "so many people" },
          { en: "We had such beautiful weather in Samarkand.", tr: { ru: "В Самарканде у нас была такая прекрасная погода.", uz: "Samarqandda havo shunday ajoyib edi." }, hl: "such beautiful weather", note: { en: "weather is uncountable → no a.", ru: "weather — неисчисляемое → без a.", uz: "weather — sanalmaydigan ot → a siz." } },
          { en: "Our neighbours are such friendly people.", tr: { ru: "Наши соседи такие дружелюбные люди.", uz: "Qo‘shnilarimiz shunday samimiy odamlar." }, hl: "such friendly people" },
          { en: "My grandmother gave me such good advice.", tr: { ru: "Бабушка дала мне такой хороший совет.", uz: "Buvim menga shunday yaxshi maslahat berdi." }, hl: "such good advice" },
          { en: "I was so tired I fell asleep on the metro.", tr: { ru: "Я так устал, что уснул в метро.", uz: "Shunchalik charchagan edimki, metroda uxlab qoldim." }, hl: "so tired I fell asleep", note: { en: "In speaking, that is often left out.", ru: "В разговоре that часто опускают.", uz: "Og‘zaki nutqda that ko‘pincha tushirib qoldiriladi." } },
          { en: "It's such a long way that we'll take a taxi.", tr: { ru: "Это так далеко, что мы возьмём такси.", uz: "Yo‘l shunchalik uzoqki, taksiga o‘tiramiz." }, hl: "such a long way" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей; переполненный", uz: "odamga to‘la; gavjum" }, tr: { ru: "переполненный", uz: "gavjum" }, ex: "The bus was so crowded that I had to stand.", exTr: { ru: "Автобус был так переполнен, что мне пришлось стоять.", uz: "Avtobus shunchalik gavjum ediki, tik turishga majbur bo‘ldim." } },
          { w: "exhausted", ipa: "/ɪɡˈzɔː.stɪd/", pos: "adjective", def: { en: "extremely tired", ru: "очень сильно уставший; измотанный", uz: "juda qattiq charchagan; holdan toygan" }, tr: { ru: "измотанный", uz: "holdan toygan" }, ex: "After the long flight I was so exhausted that I slept for twelve hours.", exTr: { ru: "После долгого перелёта я был так измотан, что проспал двенадцать часов.", uz: "Uzoq parvozdan keyin shunchalik holdan toydimki, o‘n ikki soat uxladim." } },
          { w: "delicious", ipa: "/dɪˈlɪʃ.əs/", pos: "adjective", def: { en: "with a very good taste", ru: "с очень хорошим вкусом; очень вкусный", uz: "ta’mi juda yaxshi; mazali" }, tr: { ru: "очень вкусный", uz: "mazali" }, ex: "The plov was so delicious that I had three plates.", exTr: { ru: "Плов был таким вкусным, что я съел три тарелки.", uz: "Palov shunchalik mazali ediki, uch tarelka yedim." } },
          { w: "generous", ipa: "/ˈdʒen.ər.əs/", pos: "adjective", def: { en: "happy to give money, time or things to other people", ru: "охотно дающий другим деньги, время или вещи; щедрый", uz: "boshqalarga pul, vaqt yoki narsalarini bajonidil beradigan; saxiy" }, tr: { ru: "щедрый", uz: "saxiy" }, ex: "Our host was such a generous man.", exTr: { ru: "Хозяин был таким щедрым человеком.", uz: "Mezbonimiz shunday saxiy odam edi." } },
          { w: "traffic", ipa: "/ˈtræf.ɪk/", pos: "noun (uncountable)", def: { en: "the cars, buses, etc. on a road", ru: "машины, автобусы и т. п. на дороге; дорожное движение", uz: "yo‘ldagi mashinalar, avtobuslar va hokazo; transport harakati" }, tr: { ru: "движение, пробки", uz: "transport harakati, tirbandlik" }, ex: "There was so much traffic this morning.", exTr: { ru: "Сегодня утром были такие пробки.", uz: "Bugun ertalab shunchalik tirbandlik bor edi." } },
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun (uncountable)", def: { en: "an opinion about what someone should do", ru: "мнение о том, что кому-то следует сделать; совет", uz: "kimdir nima qilishi kerakligi haqidagi fikr; maslahat" }, tr: { ru: "совет", uz: "maslahat" }, ex: "Thank you for such useful advice.", exTr: { ru: "Спасибо за такой полезный совет.", uz: "Shunday foydali maslahat uchun rahmat." } },
          { w: "queue", ipa: "/kjuː/", pos: "noun", def: { en: "a line of people waiting for something", ru: "ряд людей, которые чего-то ждут; очередь", uz: "biror narsani kutayotgan odamlar qatori; navbat" }, tr: { ru: "очередь", uz: "navbat" }, ex: "The queue was so long that we went home.", exTr: { ru: "Очередь была такой длинной, что мы ушли домой.", uz: "Navbat shunchalik uzun ediki, uyga ketdik." } },
          { w: "view", ipa: "/vjuː/", pos: "noun", def: { en: "what you can see from a place", ru: "то, что видно с какого-то места; вид", uz: "biror joydan ko‘rinadigan manzara" }, tr: { ru: "вид", uz: "manzara" }, ex: "There's such a lovely view from the top of the hill.", exTr: { ru: "С вершины холма открывается такой чудесный вид.", uz: "Tepalik cho‘qqisidan shunday chiroyli manzara ochiladi." } },
          { w: "embarrassed", ipa: "/ɪmˈbær.əst/", pos: "adjective", def: { en: "feeling shy or stupid because of something you did", ru: "смущённый, неловко себя чувствующий из-за своего поступка", uz: "qilgan ishi tufayli uyalgan, xijolat bo‘lgan" }, tr: { ru: "смущённый", uz: "xijolat" }, ex: "I was so embarrassed that my face went red.", exTr: { ru: "Мне было так неловко, что я покраснел.", uz: "Shunchalik xijolat bo‘ldimki, yuzim qizarib ketdi." } },
          { w: "freezing", ipa: "/ˈfriː.zɪŋ/", pos: "adjective", def: { en: "very, very cold", ru: "очень-очень холодный; ледяной", uz: "juda-juda sovuq; muzdek" }, tr: { ru: "ледяной", uz: "muzdek" }, ex: "It was freezing in Moscow, so I bought a warm hat.", exTr: { ru: "В Москве было ужасно холодно, поэтому я купил тёплую шапку.", uz: "Moskvada qahraton sovuq edi, shuning uchun issiq qalpoq sotib oldim." } },
          { w: "bargain", ipa: "/ˈbɑː.ɡɪn/", pos: "verb", def: { en: "to discuss the price of something to make it cheaper", ru: "обсуждать цену, чтобы её снизить; торговаться", uz: "narxni tushirish uchun kelishmoq; savdolashmoq" }, tr: { ru: "торговаться", uz: "savdolashmoq" }, ex: "At the bazaar you can bargain for almost everything.", exTr: { ru: "На базаре можно торговаться почти за всё.", uz: "Bozorda deyarli hamma narsa uchun savdolashish mumkin." } },
        ],
      },
      {
        t: "reading", title: "A weekend in Bukhara",
        text: "Last weekend my friend Dilnoza and I took the fast train from Tashkent to Bukhara. The journey was so comfortable that I slept for most of it! When we arrived, it was such a hot day that we went straight to a café and drank three glasses of cold tea each.\n\nIn the afternoon we walked around the old city. There were so many beautiful buildings that I took more than two hundred photos, and my phone battery died. The best moment was sunset at the Kalyan Minaret. It was such an amazing view that we just stood there in silence for ten minutes.\n\nIn the evening we had dinner at a small family restaurant. The owner was such a generous man that he gave us free dessert, and the plov was so delicious that I asked for the recipe. On Sunday morning the bazaar was so crowded that we could hardly move. But the sellers were so friendly, and we had such fun bargaining for silk scarves that we forgot about the time.\n\nThe only problem was the hotel. Our room was so small that we couldn't open both suitcases at the same time! But we had such a good time that we have already booked our next trip. Next stop: Khiva.",
        tr: {
          ru: "В прошлые выходные мы с подругой Дильнозой поехали на скоростном поезде из Ташкента в Бухару. Поездка была такой комфортной, что я проспала почти всю дорогу! Когда мы приехали, был такой жаркий день, что мы сразу пошли в кафе и выпили по три стакана холодного чая. Днём мы гуляли по старому городу. Там было столько красивых зданий, что я сделала больше двухсот фотографий, и у телефона села батарея. Лучшим моментом был закат у минарета Калян. Вид был такой потрясающий, что мы просто стояли молча десять минут. Вечером мы ужинали в маленьком семейном ресторане. Хозяин был таким щедрым, что угостил нас бесплатным десертом, а плов был таким вкусным, что я попросила рецепт. В воскресенье утром на базаре было так многолюдно, что мы едва могли двигаться. Но продавцы были такими дружелюбными, и нам было так весело торговаться за шёлковые платки, что мы забыли о времени. Единственной проблемой была гостиница. Наш номер был таким маленьким, что мы не могли одновременно открыть оба чемодана! Но мы так хорошо провели время, что уже забронировали следующую поездку. Следующая остановка — Хива.",
          uz: "O‘tgan dam olish kunlari dugonam Dilnoza bilan Toshkentdan Buxoroga tezyurar poyezdda bordik. Yo‘l shunchalik qulay ediki, deyarli butun yo‘l uxladim! Yetib kelganimizda kun shunchalik issiq ediki, to‘g‘ri kafega bordik va har birimiz uch stakandan sovuq choy ichdik. Tushdan keyin eski shahar bo‘ylab sayr qildik. U yerda shunchalik ko‘p chiroyli binolar bor ediki, ikki yuzdan ortiq surat oldim va telefonimning quvvati tugadi. Eng yaxshi lahza Kalon minorasi yonidagi quyosh botishi bo‘ldi. Manzara shunchalik ajoyib ediki, o‘n daqiqa jim turib qoldik. Kechqurun kichkina oilaviy restoranda kechki ovqat qildik. Egasi shunday saxiy odam ekanki, bizga tekin shirinlik berdi, palov esa shunchalik mazali ediki, retseptini so‘radim. Yakshanba kuni ertalab bozor shunchalik gavjum ediki, zo‘rg‘a yura oldik. Lekin sotuvchilar juda samimiy edi va ipak ro‘mollar uchun savdolashish shunchalik qiziq bo‘ldiki, vaqtni unutib qo‘ydik. Yagona muammo mehmonxona edi. Xonamiz shunchalik kichkina ediki, ikkala chamadonni bir vaqtda ocha olmadik! Lekin shunday yaxshi vaqt o‘tkazdikki, keyingi safarni allaqachon band qilib qo‘ydik. Keyingi bekat — Xiva.",
        },
        note: { en: "Find every so… that and such… that in the text. What is the cause and what is the result in each one?", ru: "Найдите в тексте все so… that и such… that. Что в каждом случае причина, а что результат?", uz: "Matndan barcha so… that va such… that larni toping. Har birida sabab nima va natija nima?" },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It was so a beautiful day.", right: "It was such a beautiful day.",
            why: { en: "With a noun (day) use such a, not so a.", ru: "С существительным (day) нужен such a, а не so a.", uz: "Ot (day) bilan so a emas, such a ishlatiladi." },
          },
          {
            wrong: "We had such a beautiful weather.", right: "We had such beautiful weather.",
            why: { en: "weather is uncountable in English, so no a. The same with advice, news, fun and traffic.", ru: "weather в английском неисчисляемое, поэтому без a. Так же advice, news, fun и traffic.", uz: "weather ingliz tilida sanalmaydi, shuning uchun a qo‘yilmaydi. advice, news, fun va traffic ham shunday." },
          },
          {
            wrong: "She is such kind.", right: "She is so kind. / She is such a kind person.",
            why: { en: "No noun after the adjective → so. such needs a noun.", ru: "После прилагательного нет существительного → so. После such нужно существительное.", uz: "Sifatdan keyin ot yo‘q → so. such dan keyin ot kerak." },
          },
          {
            wrong: "There were so much people in the shop.", right: "There were so many people in the shop.",
            why: { en: "people is plural → so many. so much is for uncountable nouns (so much money).", ru: "people — множественное число → so many. so much — для неисчисляемых (so much money).", uz: "people — ko‘plik → so many. so much — sanalmaydigan otlar uchun (so much money)." },
          },
          {
            wrong: "It was very cold that the river froze.", right: "It was so cold that the river froze.",
            why: { en: "Only so / such can come before a that-result. Russian «так… что» = so… that, not very.", ru: "Перед that с результатом может стоять только so / such. Русское «так… что» = so… that, а не very.", uz: "Natija bildiruvchi that dan oldin faqat so / such keladi. «Shunchalik… ki» = so… that, very emas." },
          },
          {
            wrong: "It was a such long journey.", right: "It was such a long journey.",
            why: { en: "Word order: such comes before a / an.", ru: "Порядок слов: such стоит перед a / an.", uz: "So‘z tartibi: such a / an dan oldin keladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e1", kind: "mc", instr: CHOOSE,
          prompt: "The film was ___ boring that I fell asleep.",
          options: ["so", "such", "such a"], answer: 0,
          wrong: { 1: { en: "such needs a noun after it. Here there is only an adjective (boring).", ru: "После such нужно существительное. А здесь только прилагательное (boring).", uz: "such dan keyin ot kerak. Bu yerda faqat sifat (boring) bor." } },
          hint: { en: "Is there a noun after boring?", ru: "Есть ли существительное после boring?", uz: "boring dan keyin ot bormi?" },
          why: { en: "so + adjective + that: so boring that I fell asleep.", ru: "so + прилагательное + that: so boring that I fell asleep.", uz: "so + sifat + that: so boring that I fell asleep." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e2", kind: "mc", instr: CHOOSE,
          prompt: "It was ___ boring film that I fell asleep.",
          options: ["such a", "so", "such"], answer: 0,
          wrong: { 2: { en: "film is a singular countable noun, so you need a: such a.", ru: "film — исчисляемое в ед. ч., нужен a: such a.", uz: "film — birlikdagi sanaladigan ot, a kerak: such a." } },
          hint: { en: "adjective + singular noun.", ru: "прилагательное + существительное в ед. ч.", uz: "sifat + birlikdagi ot." },
          why: { en: "such a + adjective + singular noun: such a boring film.", ru: "such a + прилагательное + сущ. в ед. ч.: such a boring film.", uz: "such a + sifat + birlikdagi ot: such a boring film." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e3", kind: "mc", instr: CHOOSE,
          prompt: "We had ___ terrible weather in London that we stayed in the hotel.",
          options: ["such", "such a", "so"], answer: 0,
          wrong: { 1: { en: "weather is uncountable: no a.", ru: "weather — неисчисляемое: без a.", uz: "weather sanalmaydi: a siz." } },
          hint: { en: "weather: countable or uncountable?", ru: "weather: исчисляемое или нет?", uz: "weather: sanaladimi yoki yo‘qmi?" },
          why: { en: "such + adjective + uncountable noun: such terrible weather.", ru: "such + прилагательное + неисчисляемое: such terrible weather.", uz: "such + sifat + sanalmaydigan ot: such terrible weather." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e4", kind: "mc", instr: CHOOSE,
          prompt: "There were ___ people at the wedding that the restaurant ran out of chairs.",
          options: ["so many", "so much", "such"], answer: 0,
          wrong: { 1: { en: "people is plural → many, not much.", ru: "people — множественное → many, а не much.", uz: "people ko‘plikda → much emas, many." } },
          hint: { en: "people = plural.", ru: "people = множественное число.", uz: "people = ko‘plik." },
          why: { en: "so many + plural noun: so many people.", ru: "so many + сущ. во мн. ч.: so many people.", uz: "so many + ko‘plikdagi ot: so many people." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e5", kind: "fill", instr: ONE_WORD,
          prompt: "There was ___ much traffic that we missed the start of the film.",
          answer: ["so"],
          tr: { ru: "Были такие пробки, что мы пропустили начало фильма.", uz: "Shunchalik tirbandlik bor ediki, filmning boshini o‘tkazib yubordik." },
          hint: { en: "___ much + uncountable noun.", ru: "___ much + неисчисляемое.", uz: "___ much + sanalmaydigan ot." },
          why: { en: "so much traffic (traffic is uncountable).", ru: "so much traffic (traffic — неисчисляемое).", uz: "so much traffic (traffic sanalmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e6", kind: "fill", instr: ONE_WORD,
          prompt: "Our new neighbours are ___ friendly people.",
          answer: ["such"],
          tr: { ru: "Наши новые соседи такие дружелюбные люди.", uz: "Yangi qo‘shnilarimiz shunday samimiy odamlar." },
          hint: { en: "adjective + plural noun.", ru: "прилагательное + сущ. во мн. ч.", uz: "sifat + ko‘plikdagi ot." },
          why: { en: "such + adjective + plural noun (no a): such friendly people.", ru: "such + прилагательное + мн. ч. (без a): such friendly people.", uz: "such + sifat + ko‘plikdagi ot (a siz): such friendly people." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e7", kind: "fill", instr: ONE_WORD,
          prompt: "Aziz speaks English ___ well that people think he's from London.",
          answer: ["so"],
          tr: { ru: "Азиз так хорошо говорит по-английски, что люди думают, что он из Лондона.", uz: "Aziz inglizchani shunchalik yaxshi gapiradiki, odamlar uni Londondan deb o‘ylashadi." },
          hint: { en: "well is an adverb.", ru: "well — наречие.", uz: "well — ravish." },
          why: { en: "so + adverb + that: so well that…", ru: "so + наречие + that: so well that…", uz: "so + ravish + that: so well that…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e8", kind: "fill", instr: ONE_WORD,
          prompt: "My teacher gave me ___ good advice that I still remember it.",
          answer: ["such"],
          tr: { ru: "Учитель дал мне такой хороший совет, что я до сих пор его помню.", uz: "O‘qituvchim menga shunday yaxshi maslahat berdiki, haligacha eslayman." },
          hint: { en: "advice is a noun, and it's uncountable.", ru: "advice — существительное, к тому же неисчисляемое.", uz: "advice — ot, yana sanalmaydi." },
          why: { en: "such + adjective + uncountable noun: such good advice (not such a).", ru: "such + прилагательное + неисчисляемое: such good advice (не such a).", uz: "such + sifat + sanalmaydigan ot: such good advice (such a emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e9", kind: "match", instr: MATCH,
          pairs: [
            { en: "The soup was so salty", m: { en: "that nobody could eat it.", ru: "that nobody could eat it. (никто не смог его есть)", uz: "that nobody could eat it. (hech kim uni yeya olmadi)" } },
            { en: "It was such a long queue", m: { en: "that we decided to come back later.", ru: "that we decided to come back later. (решили вернуться позже)", uz: "that we decided to come back later. (keyinroq qaytishga qaror qildik)" } },
            { en: "She was so embarrassed", m: { en: "that her face went red.", ru: "that her face went red. (она покраснела)", uz: "that her face went red. (yuzi qizarib ketdi)" } },
            { en: "We had such fun", m: { en: "that we didn't want to go home.", ru: "that we didn't want to go home. (не хотели идти домой)", uz: "that we didn't want to go home. (uyga ketgimiz kelmadi)" } },
            { en: "The water was so cold", m: { en: "that the lake turned to ice.", ru: "that the lake turned to ice. (озеро замёрзло)", uz: "that the lake turned to ice. (ko‘l muzlab qoldi)" } },
          ],
          hint: { en: "Find the result that matches each cause.", ru: "Найдите результат для каждой причины.", uz: "Har bir sababga mos natijani toping." },
          why: { en: "so / such… that: the first part is the cause, the that-part is the result.", ru: "so / such… that: первая часть — причина, часть с that — результат.", uz: "so / such… that: birinchi qism — sabab, that li qism — natija." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e10", kind: "order", instr: ORDER,
          words: ["We", "had", "such", "a", "good", "time", "that", "we", "didn't", "want", "to", "leave."],
          tr: { ru: "Мы так хорошо провели время, что не хотели уходить.", uz: "Shunday yaxshi vaqt o‘tkazdikki, ketgimiz kelmadi." },
          hint: { en: "such a + adjective + noun + that…", ru: "such a + прилагательное + существительное + that…", uz: "such a + sifat + ot + that…" },
          why: { en: "We had such a good time that we didn't want to leave.", ru: "We had such a good time that we didn't want to leave.", uz: "We had such a good time that we didn't want to leave." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e11", kind: "order", instr: ORDER,
          words: ["She", "speaks", "so", "quickly", "that", "I", "can't", "understand", "her."],
          extra: ["such"],
          tr: { ru: "Она говорит так быстро, что я её не понимаю.", uz: "U shunchalik tez gapiradiki, men uni tushunolmayman." },
          hint: { en: "so + adverb + that…", ru: "so + наречие + that…", uz: "so + ravish + that…" },
          why: { en: "quickly is an adverb, so use so: She speaks so quickly that I can't understand her.", ru: "quickly — наречие, поэтому so: She speaks so quickly that I can't understand her.", uz: "quickly — ravish, shuning uchun so: She speaks so quickly that I can't understand her." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e12", kind: "fix", instr: FIX,
          sentence: "It was so a hot day that we went to the lake.", at: 2, answer: ["such"],
          hint: { en: "a + adjective + noun follows.", ru: "Дальше идёт a + прилагательное + существительное.", uz: "Keyin a + sifat + ot keladi." },
          why: { en: "such a hot day (with a noun → such).", ru: "such a hot day (есть существительное → such).", uz: "such a hot day (ot bor → such)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e13", kind: "fix", instr: FIX,
          sentence: "The weather was such nice that we had lunch outside.", at: 3, answer: ["so"],
          hint: { en: "Is there a noun after nice?", ru: "Есть ли существительное после nice?", uz: "nice dan keyin ot bormi?" },
          why: { en: "No noun after the adjective → so: The weather was so nice that…", ru: "После прилагательного нет существительного → so: The weather was so nice that…", uz: "Sifatdan keyin ot yo‘q → so: The weather was so nice that…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e14", kind: "fix", instr: FIX,
          sentence: "There was so many traffic that we were late.", at: 3, answer: ["much"],
          hint: { en: "traffic is uncountable.", ru: "traffic — неисчисляемое.", uz: "traffic sanalmaydi." },
          why: { en: "so much + uncountable noun: so much traffic.", ru: "so much + неисчисляемое: so much traffic.", uz: "so much + sanalmaydigan ot: so much traffic." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e15", kind: "fix", instr: FIX,
          sentence: "It was very cold that the river froze.", at: 2, answer: ["so"],
          hint: { en: "Which word goes with that for a result?", ru: "Какое слово сочетается с that, чтобы выразить результат?", uz: "Natija uchun that bilan qaysi so‘z keladi?" },
          why: { en: "so… that shows a result; very… that is wrong.", ru: "so… that выражает результат; very… that — ошибка.", uz: "so… that natijani bildiradi; very… that xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e16", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["It was such a nice day.", "It was so nice day.", "They are such kind people.", "We had such fun at the party.", "She has so much patience.", "We had such a terrible weather."], answer: [0, 2, 3, 4],
          hint: { en: "Check: noun or no noun? Countable or uncountable?", ru: "Проверьте: есть ли существительное? Исчисляемое или нет?", uz: "Tekshiring: ot bormi? Sanaladimi yoki yo‘qmi?" },
          why: { en: "«so nice day» needs such a; «such a terrible weather» must not have a (weather is uncountable).", ru: "В «so nice day» нужно such a; в «such a terrible weather» a лишний (weather неисчисляемое).", uz: "«so nice day» da such a kerak; «such a terrible weather» da a ortiqcha (weather sanalmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e17", kind: "mc", instr: READ_Q,
          prompt: "Why did the writer's phone battery die?",
          options: ["She took so many photos of the buildings.", "The train journey was so long.", "It was such a hot day."], answer: 0,
          hint: { en: "Look at the second paragraph.", ru: "Посмотрите второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "There were so many beautiful buildings that she took more than two hundred photos, and her battery died.", ru: "Красивых зданий было так много, что она сделала больше двухсот фото, и батарея села.", uz: "Chiroyli binolar shunchalik ko‘p ediki, u ikki yuzdan ortiq surat oldi va batareya tugadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e18", kind: "mc", instr: READ_Q,
          prompt: "What was the problem with the hotel room?",
          options: ["It was very small.", "It was very crowded.", "It was very hot."], answer: 0,
          hint: { en: "Look at the last paragraph.", ru: "Посмотрите последний абзац.", uz: "Oxirgi xatboshiga qarang." },
          why: { en: "The room was so small that they couldn't open both suitcases at the same time.", ru: "Номер был таким маленьким, что они не могли одновременно открыть оба чемодана.", uz: "Xona shunchalik kichkina ediki, ikkala chamadonni bir vaqtda ocha olishmadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e19", kind: "listen", instr: LISTEN,
          say: "The queue at the museum was so long that we decided to come back early the next morning.",
          prompt: "Why did they come back the next morning?",
          options: ["Because the queue was very long", "Because the museum was closed", "Because they were so tired"], answer: 0,
          hint: { en: "Listen for so… that.", ru: "Слушайте so… that.", uz: "so… that ga quloq soling." },
          why: { en: "so long (cause) that we decided to come back (result).", ru: "so long (причина) that we decided to come back (результат).", uz: "so long (sabab) that we decided to come back (natija)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-sosuch-e20", kind: "dict", instr: DICT,
          say: "It was such a beautiful view.",
          answer: ["It was such a beautiful view.", "It was such a beautiful view", "It's such a beautiful view."],
          hint: { en: "Six words. such a + adjective + noun.", ru: "Шесть слов. such a + прилагательное + существительное.", uz: "Olti so‘z. such a + sifat + ot." },
          why: { en: "view is a singular countable noun → such a beautiful view.", ru: "view — исчисляемое в ед. ч. → such a beautiful view.", uz: "view — birlikdagi sanaladigan ot → such a beautiful view." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat with feeling! Stress so and such strongly: It was SO hot! It was SUCH a long day!",
          ru: "Послушайте и повторите с чувством! Делайте сильное ударение на so и such: It was SO hot! It was SUCH a long day!",
          uz: "Tinglang va hissiyot bilan takrorlang! so va such ga kuchli urg‘u bering: It was SO hot! It was SUCH a long day!",
        },
        lines: [
          { voice: "f", text: "It was so hot that we stayed inside all day.", tr: { ru: "Было так жарко, что мы весь день сидели дома.", uz: "Shunchalik issiq ediki, kun bo‘yi ichkarida qoldik." } },
          { voice: "m", text: "It was such a long journey!", tr: { ru: "Это была такая долгая поездка!", uz: "Shunday uzoq yo‘l bo‘ldi!" } },
          { voice: "f2", text: "There were so many people at the bazaar.", tr: { ru: "На базаре было так много людей.", uz: "Bozorda shunchalik ko‘p odam bor edi." } },
          { voice: "m2", text: "We had such beautiful weather in Bukhara.", tr: { ru: "В Бухаре у нас была такая прекрасная погода.", uz: "Buxoroda havo shunday ajoyib edi." } },
          { voice: "f", text: "The plov was so delicious that I had three plates.", tr: { ru: "Плов был таким вкусным, что я съела три тарелки.", uz: "Palov shunchalik mazali ediki, uch tarelka yedim." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a short blog post (at least 120 words) about a trip, a holiday or a special day you remember. Describe the place, the people, the food and the weather. Use so… that and such… that at least five times, and so many / so much at least once.",
          ru: "Напишите короткий пост для блога (не меньше 120 слов) о поездке, отпуске или особенном дне, который вы помните. Опишите место, людей, еду и погоду. Используйте so… that и such… that не меньше пяти раз и хотя бы один раз so many / so much.",
          uz: "Esingizda qolgan sayohat, ta’til yoki alohida kun haqida kamida 120 so‘zli qisqa blog post yozing. Joy, odamlar, ovqat va ob-havoni tasvirlang. so… that va such… that ni kamida besh marta, so many / so much ni kamida bir marta ishlating.",
        },
        tips: [
          { en: "No noun → so (so tired). Noun → such (such a long day, such good food).", ru: "Нет существительного → so (so tired). Есть существительное → such (such a long day, such good food).", uz: "Ot yo‘q → so (so tired). Ot bor → such (such a long day, such good food)." },
          { en: "No a with uncountable nouns: such nice weather, such good advice.", ru: "С неисчисляемыми без a: such nice weather, such good advice.", uz: "Sanalmaydigan otlar bilan a yo‘q: such nice weather, such good advice." },
          { en: "Give a result after that: …so crowded that we could hardly move.", ru: "После that укажите результат: …so crowded that we could hardly move.", uz: "that dan keyin natijani yozing: …so crowded that we could hardly move." },
        ],
        model: "Last spring my family and I spent three days in the mountains near Chimgan. We left Tashkent very early, and the road was so quiet that we arrived in less than two hours. The air was so fresh and clean that my little brother said it smelled like a watermelon! We stayed in a small guest house. The owners were such kind people that they invited us to dinner on the first night. Their soup was so delicious that I asked for a second bowl. On the second day we climbed a hill. It was such a hard walk that we stopped every twenty minutes, but the view from the top was so amazing that we forgot about our tired legs. There were so many flowers that the hills looked purple. We had such a good time that we want to go back in autumn.",
        modelTr: {
          ru: "Прошлой весной мы с семьёй провели три дня в горах возле Чимгана. Мы выехали из Ташкента очень рано, и дорога была такой пустой, что мы доехали меньше чем за два часа. Воздух был таким свежим и чистым, что мой младший брат сказал, будто он пахнет арбузом! Мы остановились в маленьком гостевом доме. Хозяева были такими добрыми людьми, что в первый вечер пригласили нас на ужин. Их суп был таким вкусным, что я попросил вторую тарелку. На второй день мы поднялись на холм. Подъём был таким тяжёлым, что мы останавливались каждые двадцать минут, но вид с вершины был таким потрясающим, что мы забыли об уставших ногах. Там было столько цветов, что холмы казались фиолетовыми. Мы так хорошо провели время, что хотим вернуться туда осенью.",
          uz: "O‘tgan bahorda oilam bilan Chimyon yaqinidagi tog‘larda uch kun o‘tkazdik. Toshkentdan juda erta yo‘lga chiqdik, yo‘l shunchalik bo‘sh ediki, ikki soatga ham qolmay yetib bordik. Havo shunchalik toza va musaffo ediki, ukam u tarvuz hidini beryapti dedi! Kichkina mehmon uyida qoldik. Uy egalari shunday mehribon odamlar ekanki, birinchi kechasi bizni kechki ovqatga taklif qilishdi. Ularning sho‘rvasi shunchalik mazali ediki, ikkinchi kosani so‘radim. Ikkinchi kuni tepalikka chiqdik. Yo‘l shunchalik og‘ir ediki, har yigirma daqiqada to‘xtadik, lekin cho‘qqidan ko‘rinadigan manzara shunchalik ajoyib ediki, charchagan oyoqlarimizni unutdik. Shunchalik ko‘p gul bor ediki, tepaliklar binafsharang ko‘rinardi. Shunday yaxshi vaqt o‘tkazdikki, kuzda yana bormoqchimiz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-sosuch-q1", kind: "mc", instr: CHOOSE,
        prompt: "She's ___ good cook that everyone wants to eat at her house.",
        options: ["such a", "so", "such"], answer: 0,
        hint: { en: "adjective + singular noun (cook).", ru: "прилагательное + сущ. в ед. ч. (cook).", uz: "sifat + birlikdagi ot (cook)." },
        why: { en: "such a + adjective + singular noun: such a good cook.", ru: "such a + прилагательное + сущ. в ед. ч.: such a good cook.", uz: "such a + sifat + birlikdagi ot: such a good cook." },
      },
      {
        id: "b1-sosuch-q2", kind: "fill", instr: ONE_WORD,
        prompt: "I was ___ exhausted that I fell asleep on the sofa.",
        answer: ["so"],
        tr: { ru: "Я был так измотан, что уснул на диване.", uz: "Shunchalik holdan toygan edimki, divanda uxlab qoldim." },
        hint: { en: "No noun after exhausted.", ru: "После exhausted нет существительного.", uz: "exhausted dan keyin ot yo‘q." },
        why: { en: "so + adjective + that: so exhausted that…", ru: "so + прилагательное + that: so exhausted that…", uz: "so + sifat + that: so exhausted that…" },
      },
      {
        id: "b1-sosuch-q3", kind: "fix", instr: FIX,
        sentence: "We had so lovely weather on our holiday.", at: 2, answer: ["such"],
        hint: { en: "weather is a noun.", ru: "weather — существительное.", uz: "weather — ot." },
        why: { en: "adjective + noun → such: such lovely weather (no a, because weather is uncountable).", ru: "прилагательное + существительное → such: such lovely weather (без a, потому что weather неисчисляемое).", uz: "sifat + ot → such: such lovely weather (a siz, chunki weather sanalmaydi)." },
      },
      {
        id: "b1-sosuch-q4", kind: "mc", instr: CHOOSE,
        prompt: "There was ___ noise outside that I couldn't sleep.",
        options: ["so much", "so many", "such a"], answer: 0,
        hint: { en: "noise here is uncountable.", ru: "noise здесь неисчисляемое.", uz: "noise bu yerda sanalmaydi." },
        why: { en: "so much + uncountable noun: so much noise.", ru: "so much + неисчисляемое: so much noise.", uz: "so much + sanalmaydigan ot: so much noise." },
      },
      {
        id: "b1-sosuch-q5", kind: "order", instr: ORDER,
        words: ["The", "plov", "tasted", "so", "good", "that", "I", "asked", "for", "the", "recipe."],
        extra: ["such"],
        tr: { ru: "Плов был таким вкусным, что я попросил рецепт.", uz: "Palov shunchalik mazali ediki, retseptini so‘radim." },
        hint: { en: "so + adjective + that…", ru: "so + прилагательное + that…", uz: "so + sifat + that…" },
        why: { en: "good is an adjective with no noun after it → so good that…", ru: "good — прилагательное, после него нет существительного → so good that…", uz: "good — sifat, undan keyin ot yo‘q → so good that…" },
      },
    ],
  },
  {
    id: "b1-both-neither", level: "b1", unit: "b1-u10", title: "both, either, neither",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to talk about two people or things with both, either and neither: both… and, either… or, neither… nor, both of / either of / neither of + plural, with the correct verb, and agree with Me too, Me neither and Neither do I.",
      ru: "Вы научитесь говорить о двух людях или предметах с помощью both, either и neither: both… and, either… or, neither… nor, both of / either of / neither of + множественное число, с правильной формой глагола, а также соглашаться фразами Me too, Me neither и Neither do I.",
      uz: "Siz ikki kishi yoki narsa haqida both, either va neither yordamida gapirishni o‘rganasiz: both… and, either… or, neither… nor, both of / either of / neither of + ko‘plik, to‘g‘ri fe’l shakli bilan, shuningdek Me too, Me neither va Neither do I iboralari bilan qo‘shilishni.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Pairs: both… and, either… or, neither… nor", ru: "Пары: both… and, either… or, neither… nor", uz: "Juftliklar: both… and, either… or, neither… nor" },
        body: {
          en: "These words are always about TWO things. Both… and means «this one and that one, together»: Both Madina and Dilnoza study medicine. Either… or means «this one or that one, one of the two, you choose»: You can either call me or send a message. Neither… nor means «not this one and not that one»: Neither Tom nor Anna eats meat. Neither is already negative, so the verb after it is positive: Neither Tom nor Anna eats meat (not «doesn't eat»). In Russian «ни… ни… не» and Uzbek «na… na… emas» use two negatives, but English uses only one. Verb agreement: both… and takes a plural verb (Both Aziz and Sara are students). With either… or and neither… nor, the verb agrees with the noun nearer to it: Neither my brother nor my sister is married.",
          ru: "Эти слова всегда о ДВУХ предметах или людях. Both… and — «и тот, и другой, вместе»: Both Madina and Dilnoza study medicine (= и Мадина, и Дильноза учатся на медицинском). Either… or — «или тот, или другой; один из двух, на выбор»: You can either call me or send a message. Neither… nor — «ни тот, ни другой»: Neither Tom nor Anna eats meat. Neither уже отрицательное, поэтому глагол после него утвердительный: Neither Tom nor Anna eats meat (а не «doesn't eat»). В русском «ни… ни… не» два отрицания, а в английском — только одно. Согласование глагола: после both… and глагол во множественном числе (Both Aziz and Sara are students). С either… or и neither… nor глагол согласуется с ближайшим существительным: Neither my brother nor my sister is married.",
          uz: "Bu so‘zlar doim IKKI narsa yoki kishi haqida. Both… and — «ham u, ham bu, birga»: Both Madina and Dilnoza study medicine (= Madina ham, Dilnoza ham tibbiyotda o‘qiydi). Either… or — «yo u, yo bu; ikkitadan biri, tanlov»: You can either call me or send a message. Neither… nor — «na u, na bu»: Neither Tom nor Anna eats meat. Neither o‘zi inkor ma’nosida, shuning uchun undan keyingi fe’l bo‘lishli shaklda bo‘ladi: Neither Tom nor Anna eats meat («doesn't eat» emas). O‘zbekcha «na… na… yemaydi» da inkor ikki marta, inglizchada esa faqat bir marta. Fe’l moslashuvi: both… and dan keyin fe’l ko‘plikda (Both Aziz and Sara are students). either… or va neither… nor bilan fe’l eng yaqin ot bilan moslashadi: Neither my brother nor my sister is married.",
        },
        rules: [
          { en: "both A and B + plural verb: Both my parents and my aunt are doctors.", ru: "both A and B + глагол во мн. ч.: Both my parents and my aunt are doctors.", uz: "both A and B + ko‘plikdagi fe’l: Both my parents and my aunt are doctors." },
          { en: "either A or B = one of the two: We can either take the bus or walk.", ru: "either A or B = один из двух: We can either take the bus or walk.", uz: "either A or B = ikkitadan biri: We can either take the bus or walk." },
          { en: "neither A nor B + positive verb: Neither Timur nor Aziz can swim. (not «can't swim»)", ru: "neither A nor B + утвердительный глагол: Neither Timur nor Aziz can swim. (не «can't swim»)", uz: "neither A nor B + bo‘lishli fe’l: Neither Timur nor Aziz can swim. («can't swim» emas)" },
        ],
        pattern: "both… and (+ plural) · either… or · neither… nor (one negative only)",
      },
      {
        t: "explain",
        head: { en: "both / either / neither + noun and + of", ru: "both / either / neither + существительное и + of", uz: "both / either / neither + ot va + of" },
        body: {
          en: "You can also use these words before a noun. Both + plural noun: Both answers are correct. Either and neither + SINGULAR noun: Either answer is correct (= one or the other, it doesn't matter). Neither answer is correct (= not one, not the other). Before the, my, these or a pronoun (us, you, them), add of + plural: both of my brothers, either of the hotels, neither of them. After both you can drop of before the / my: both (of) my brothers. Both can also go after the subject: We both like football. They are both teachers. With neither of + plural, a singular verb is more formal and correct for exams: Neither of my friends likes football. (In conversation people also say «like».)",
          ru: "Эти слова можно ставить и перед существительным. Both + существительное во мн. ч.: Both answers are correct. Either и neither + существительное в ЕДИНСТВЕННОМ числе: Either answer is correct (= любой из двух подойдёт). Neither answer is correct (= ни один из двух не подходит). Перед the, my, these или местоимением (us, you, them) добавьте of + мн. ч.: both of my brothers, either of the hotels, neither of them. После both of можно опустить перед the / my: both (of) my brothers. Both может стоять и после подлежащего: We both like football (= мы оба любим футбол). They are both teachers. После neither of + мн. ч. глагол в единственном числе — это более официально и правильно для экзаменов: Neither of my friends likes football. (В разговоре говорят и «like».)",
          uz: "Bu so‘zlarni ot oldidan ham qo‘yish mumkin. Both + ko‘plikdagi ot: Both answers are correct. Either va neither + BIRLIKDAGI ot: Either answer is correct (= ikkitadan istalgani to‘g‘ri). Neither answer is correct (= ikkalasidan biri ham to‘g‘ri emas). the, my, these yoki olmosh (us, you, them) oldidan of + ko‘plik qo‘shing: both of my brothers, either of the hotels, neither of them. both dan keyin the / my oldidagi of ni tushirib qoldirish mumkin: both (of) my brothers. Both egadan keyin ham kelishi mumkin: We both like football (= ikkalamiz ham futbolni yaxshi ko‘ramiz). They are both teachers. neither of + ko‘plikdan keyin birlikdagi fe’l rasmiyroq va imtihonlar uchun to‘g‘ri: Neither of my friends likes football. (So‘zlashuvda «like» ham deyishadi.)",
        },
        rules: [
          { en: "both + plural noun · either / neither + singular noun: both days, either day, neither day", ru: "both + мн. ч. · either / neither + ед. ч.: both days, either day, neither day", uz: "both + ko‘plik · either / neither + birlik: both days, either day, neither day" },
          { en: "both of / either of / neither of + the / my / them + plural: neither of my sisters, both of us", ru: "both of / either of / neither of + the / my / them + мн. ч.: neither of my sisters, both of us", uz: "both of / either of / neither of + the / my / them + ko‘plik: neither of my sisters, both of us" },
          { en: "Position: We both work here. · They are both tired. · My both parents ✗ → Both my parents ✓", ru: "Место: We both work here. · They are both tired. · My both parents ✗ → Both my parents ✓", uz: "O‘rni: We both work here. · They are both tired. · My both parents ✗ → Both my parents ✓" },
        ],
        pattern: "both (of the) + plural · either / neither + singular · either / neither of + the + plural",
      },
      {
        t: "explain",
        head: { en: "Agreeing: Me too, Me neither, Neither do I", ru: "Соглашаемся: Me too, Me neither, Neither do I", uz: "Qo‘shilish: Me too, Me neither, Neither do I" },
        body: {
          en: "When you agree with a positive sentence, say Me too (or So do I): «I love plov.» — «Me too!» When you agree with a NEGATIVE sentence, don't say «Me too»; say Me neither or Neither + auxiliary + I: «I don't like horror films.» — «Me neither.» / «Neither do I.» The auxiliary copies the first sentence: «I can't swim.» — «Neither can I.» «I didn't go.» — «Neither did I.» «I'm not hungry.» — «Neither am I.» You can also say I don't either (= Me neither). You will study So do I and Neither do I in more detail at B2.",
          ru: "Если вы соглашаетесь с утвердительным предложением, скажите Me too (или So do I): «I love plov.» — «Me too!» Если вы соглашаетесь с ОТРИЦАТЕЛЬНЫМ предложением, нельзя сказать «Me too»; нужно Me neither или Neither + вспомогательный глагол + I: «I don't like horror films.» — «Me neither.» / «Neither do I.» (= я тоже нет). Вспомогательный глагол повторяет первое предложение: «I can't swim.» — «Neither can I.» «I didn't go.» — «Neither did I.» «I'm not hungry.» — «Neither am I.» Можно также сказать I don't either (= Me neither). Подробнее So do I и Neither do I будут на уровне B2.",
          uz: "Bo‘lishli gapga qo‘shilsangiz, Me too (yoki So do I) deng: «I love plov.» — «Me too!» INKOR gapga qo‘shilsangiz, «Me too» deyilmaydi; Me neither yoki Neither + yordamchi fe’l + I deng: «I don't like horror films.» — «Me neither.» / «Neither do I.» (= men ham yo‘q). Yordamchi fe’l birinchi gapni takrorlaydi: «I can't swim.» — «Neither can I.» «I didn't go.» — «Neither did I.» «I'm not hungry.» — «Neither am I.» I don't either (= Me neither) deyish ham mumkin. So do I va Neither do I ni B2 darajasida batafsilroq o‘rganasiz.",
        },
        rules: [
          { en: "Positive → Me too / So do I: «I'm tired.» — «Me too.»", ru: "Утверждение → Me too / So do I: «I'm tired.» — «Me too.»", uz: "Bo‘lishli → Me too / So do I: «I'm tired.» — «Me too.»" },
          { en: "Negative → Me neither / Neither do I / I don't either: «I don't eat meat.» — «Me neither.»", ru: "Отрицание → Me neither / Neither do I / I don't either: «I don't eat meat.» — «Me neither.»", uz: "Inkor → Me neither / Neither do I / I don't either: «I don't eat meat.» — «Me neither.»" },
          { en: "Copy the auxiliary: can't → Neither can I · didn't → Neither did I · 'm not → Neither am I", ru: "Повторяйте вспомогательный глагол: can't → Neither can I · didn't → Neither did I · 'm not → Neither am I", uz: "Yordamchi fe’lni takrorlang: can't → Neither can I · didn't → Neither did I · 'm not → Neither am I" },
        ],
        pattern: "I don't… — Me neither. / Neither do I.",
      },
      {
        t: "examples",
        items: [
          { en: "Both Madina and her sister speak three languages.", tr: { ru: "И Мадина, и её сестра говорят на трёх языках.", uz: "Madina ham, uning singlisi ham uch tilda gapiradi." }, hl: "Both Madina and her sister" },
          { en: "You can either pay by card or pay in cash.", tr: { ru: "Можно заплатить либо картой, либо наличными.", uz: "Yo karta bilan, yo naqd pul bilan to‘lash mumkin." }, hl: "either pay by card or" },
          { en: "Neither Tom nor Anna has been to Samarkand.", tr: { ru: "Ни Том, ни Анна не были в Самарканде.", uz: "Tom ham, Anna ham Samarqandda bo‘lmagan." }, hl: "Neither Tom nor Anna has", note: { en: "neither is already negative, so the verb is positive: has been, not hasn't been.", ru: "neither уже отрицательное, поэтому глагол утвердительный: has been, а не hasn't been.", uz: "neither o‘zi inkor, shuning uchun fe’l bo‘lishli: hasn't been emas, has been." } },
          { en: "Both of my grandparents live in Bukhara.", tr: { ru: "Мои бабушка и дедушка оба живут в Бухаре.", uz: "Bobom ham, buvim ham Buxoroda yashaydi." }, hl: "Both of my grandparents" },
          { en: "I've got two brothers, but neither of them lives in Tashkent.", tr: { ru: "У меня два брата, но ни один из них не живёт в Ташкенте.", uz: "Ikki akam bor, lekin ikkalasi ham Toshkentda yashamaydi." }, hl: "neither of them lives" },
          { en: "There are two cafés near the station. Either of them is fine.", tr: { ru: "У вокзала два кафе. Подойдёт любое из них.", uz: "Vokzal yonida ikkita kafe bor. Istalgani bo‘laveradi." }, hl: "Either of them is fine" },
          { en: "Neither answer is correct. Try again!", tr: { ru: "Ни один из двух ответов не верен. Попробуй ещё раз!", uz: "Ikkala javob ham noto‘g‘ri. Yana urinib ko‘r!" }, hl: "Neither answer is" },
          { en: "We both love football, but we support different teams.", tr: { ru: "Мы оба любим футбол, но болеем за разные команды.", uz: "Ikkalamiz ham futbolni yaxshi ko‘ramiz, lekin turli jamoalarga muxlislik qilamiz." }, hl: "We both love" },
          { en: "«I don't like spicy food.» — «Me neither.»", tr: { ru: "«Я не люблю острую еду». — «Я тоже».", uz: "«Achchiq ovqatni yoqtirmayman». — «Men ham»." }, hl: "Me neither", note: { en: "Agreeing with a negative: Me neither, not Me too.", ru: "Согласие с отрицанием: Me neither, а не Me too.", uz: "Inkor gapga qo‘shilish: Me too emas, Me neither." } },
          { en: "«I can't drive.» — «Neither can I.»", tr: { ru: "«Я не умею водить». — «Я тоже не умею».", uz: "«Men mashina hayday olmayman». — «Men ham»." }, hl: "Neither can I" },
          { en: "My parents are both teachers.", tr: { ru: "Мои родители оба учителя.", uz: "Ota-onamning ikkalasi ham o‘qituvchi." }, hl: "are both teachers" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "both", ipa: "/bəʊθ/", pos: "determiner / pronoun", def: { en: "the two people or things together", ru: "оба, и тот и другой вместе", uz: "ikkala kishi yoki narsa birga; ikkalasi ham" }, tr: { ru: "оба", uz: "ikkalasi ham" }, ex: "Both hotels have a swimming pool.", exTr: { ru: "В обеих гостиницах есть бассейн.", uz: "Ikkala mehmonxonada ham basseyn bor." } },
          { w: "either", ipa: "/ˈaɪ.ðə/", pos: "determiner / pronoun", def: { en: "one or the other of two; it doesn't matter which (also /ˈiː.ðə/)", ru: "один или другой из двух, неважно какой; любой из двух (также /ˈiː.ðə/)", uz: "ikkitadan biri, qaysiligi muhim emas; istalgani (/ˈiː.ðə/ deb ham aytiladi)" }, tr: { ru: "любой из двух", uz: "ikkitadan istalgani" }, ex: "You can sit at either end of the table.", exTr: { ru: "Можешь сесть с любого конца стола.", uz: "Stolning istalgan chetiga o‘tirishing mumkin." } },
          { w: "neither", ipa: "/ˈnaɪ.ðə/", pos: "determiner / pronoun", def: { en: "not one and not the other of two (also /ˈniː.ðə/)", ru: "ни один, ни другой из двух (также /ˈniː.ðə/)", uz: "ikkitadan biri ham emas (/ˈniː.ðə/ deb ham aytiladi)" }, tr: { ru: "ни один из двух", uz: "ikkalasi ham … emas" }, ex: "Neither shop was open on Sunday.", exTr: { ru: "В воскресенье ни один из двух магазинов не работал.", uz: "Yakshanba kuni ikkala do‘kon ham yopiq edi." } },
          { w: "twins", ipa: "/twɪnz/", pos: "noun (plural)", def: { en: "two children born to the same mother at the same time", ru: "двое детей, рождённых одной матерью одновременно; близнецы", uz: "bir onadan bir vaqtda tug‘ilgan ikki bola; egizaklar" }, tr: { ru: "близнецы", uz: "egizaklar" }, ex: "The twins both have curly hair.", exTr: { ru: "У обоих близнецов кудрявые волосы.", uz: "Egizaklarning ikkalasining ham sochi jingalak." } },
          { w: "option", ipa: "/ˈɒp.ʃən/", pos: "noun", def: { en: "something you can choose", ru: "то, что можно выбрать; вариант", uz: "tanlash mumkin bo‘lgan narsa; variant" }, tr: { ru: "вариант", uz: "variant" }, ex: "We have two options: either we take the train or we fly.", exTr: { ru: "У нас два варианта: либо едем поездом, либо летим.", uz: "Ikki variantimiz bor: yo poyezdda boramiz, yo samolyotda uchamiz." } },
          { w: "in common", ipa: "/ɪn ˈkɒm.ən/", pos: "phrase", def: { en: "(of interests, ideas) shared by two or more people", ru: "(об интересах, взглядах) общие у двух или более людей", uz: "(qiziqishlar, fikrlar haqida) ikki yoki undan ortiq kishida umumiy" }, tr: { ru: "общее", uz: "umumiy" }, ex: "We have a lot in common: we both love books and music.", exTr: { ru: "У нас много общего: мы оба любим книги и музыку.", uz: "Bizda umumiy jihatlar ko‘p: ikkalamiz ham kitob va musiqani yaxshi ko‘ramiz." } },
          { w: "similar", ipa: "/ˈsɪm.ɪ.lə/", pos: "adjective", def: { en: "almost the same", ru: "почти такой же; похожий", uz: "deyarli bir xil; o‘xshash" }, tr: { ru: "похожий", uz: "o‘xshash" }, ex: "The two phones look similar, but neither is cheap.", exTr: { ru: "Два телефона выглядят похоже, но ни один не дешёвый.", uz: "Ikki telefon o‘xshash ko‘rinadi, lekin ikkalasi ham arzon emas." } },
          { w: "vegetarian", ipa: "/ˌvedʒ.əˈteə.ri.ən/", pos: "noun / adjective", def: { en: "a person who doesn't eat meat or fish", ru: "человек, который не ест мясо и рыбу; вегетарианец", uz: "go‘sht va baliq yemaydigan odam; vegetarian" }, tr: { ru: "вегетарианец", uz: "vegetarian" }, ex: "Both of my flatmates are vegetarians.", exTr: { ru: "Оба моих соседа по квартире вегетарианцы.", uz: "Ikkala xonadoshim ham vegetarian." } },
          { w: "flatmate", ipa: "/ˈflæt.meɪt/", pos: "noun", def: { en: "a person you share a flat with", ru: "человек, с которым вы вместе снимаете квартиру; сосед по квартире", uz: "siz bilan bir kvartirada yashaydigan odam; xonadosh" }, tr: { ru: "сосед по квартире", uz: "xonadosh" }, ex: "My flatmate and I both work from home.", exTr: { ru: "Мы с соседом по квартире оба работаем из дома.", uz: "Xonadoshim ikkalamiz ham uydan ishlaymiz." } },
          { w: "spicy", ipa: "/ˈspaɪ.si/", pos: "adjective", def: { en: "with a hot, strong taste (from pepper, chilli, etc.)", ru: "с острым, жгучим вкусом (от перца, чили и т. п.); острый", uz: "achchiq, kuchli ta’mli (qalampir, chili va boshqalardan)" }, tr: { ru: "острый", uz: "achchiq" }, ex: "Neither of us likes very spicy food.", exTr: { ru: "Никто из нас двоих не любит очень острую еду.", uz: "Ikkalamiz ham juda achchiq ovqatni yoqtirmaymiz." } },
          { w: "prefer", ipa: "/prɪˈfɜː/", pos: "verb", def: { en: "to like one thing more than another", ru: "любить что-то больше, чем другое; предпочитать", uz: "bir narsani boshqasidan ko‘proq yoqtirmoq; afzal ko‘rmoq" }, tr: { ru: "предпочитать", uz: "afzal ko‘rmoq" }, ex: "Tea or coffee? I don't mind. I like both, so either is fine.", exTr: { ru: "Чай или кофе? Мне всё равно. Я люблю и то и другое, так что подойдёт любой.", uz: "Choymi yoki qahva? Farqi yo‘q. Ikkalasini ham yaxshi ko‘raman, istalgani bo‘laveradi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Olga, it's Friday! Shall we go out tonight? We could either see a film or try that new restaurant.", tr: { ru: "Ольга, сегодня пятница! Пойдём куда-нибудь вечером? Можем либо сходить в кино, либо попробовать тот новый ресторан.", uz: "Olga, bugun juma! Kechqurun biror joyga chiqamizmi? Yo kino ko‘ramiz, yo o‘sha yangi restoranni sinab ko‘ramiz." } },
          { who: "Olga", voice: "f2", text: "Both sound good. Which films are on?", tr: { ru: "Звучит хорошо и то и другое. Какие фильмы идут?", uz: "Ikkalasi ham yaxshi. Qaysi filmlar ketyapti?" } },
          { who: "Sara", voice: "f", text: "There's a horror film and a war film.", tr: { ru: "Фильм ужасов и военный фильм.", uz: "Qo‘rqinchli film va urush haqidagi film." } },
          { who: "Olga", voice: "f2", text: "Hmm. I don't really like horror films.", tr: { ru: "Хм. Я не очень люблю фильмы ужасов.", uz: "Hmm. Qo‘rqinchli filmlarni unchalik yoqtirmayman." } },
          { who: "Sara", voice: "f", text: "Me neither. And I'm not in the mood for a war film either.", tr: { ru: "Я тоже. И на военный фильм у меня тоже нет настроения.", uz: "Men ham. Urush haqidagi filmga ham kayfiyatim yo‘q." } },
          { who: "Olga", voice: "f2", text: "So neither film is right for us. What about the restaurant? Is it Uzbek or Georgian?", tr: { ru: "Значит, ни один фильм нам не подходит. А ресторан? Он узбекский или грузинский?", uz: "Demak, ikkala film ham bizga to‘g‘ri kelmaydi. Restoran-chi? O‘zbekchami yoki gruzinchami?" } },
          { who: "Sara", voice: "f", text: "Both! They have plov and khachapuri on the same menu.", tr: { ru: "И то и другое! У них в одном меню плов и хачапури.", uz: "Ikkalasi ham! Bir menyuda palov ham, xachapuri ham bor." } },
          { who: "Olga", voice: "f2", text: "Perfect. But neither of us has much money this week.", tr: { ru: "Отлично. Но у нас обеих на этой неделе мало денег.", uz: "Zo‘r. Lekin bu hafta ikkalamizda ham pul kam." } },
          { who: "Sara", voice: "f", text: "That's true. Let's either share one big dish or just have soup.", tr: { ru: "Это правда. Давай либо возьмём одно большое блюдо на двоих, либо просто суп.", uz: "To‘g‘ri. Keling, yo bitta katta taomni bo‘lishamiz, yo shunchaki sho‘rva olamiz." } },
          { who: "Olga", voice: "f2", text: "Sharing a big plate of plov? I like both of those ideas, but that one is better!", tr: { ru: "Поделить большую тарелку плова? Мне нравятся обе идеи, но эта лучше!", uz: "Katta lagan palovni bo‘lishishmi? Ikkala fikr ham yoqadi, lekin bunisi yaxshiroq!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Neither of us didn't know the answer.", right: "Neither of us knew the answer.",
            why: { en: "neither is already negative. Russian «никто из нас не знал» and Uzbek «hech birimiz bilmasdik» have a second negative, but English doesn't.", ru: "neither уже отрицательное. В русском «никто из нас не знал» есть второе отрицание, а в английском его нет.", uz: "neither o‘zi inkor. O‘zbekcha «hech birimiz bilmasdik» da ikkinchi inkor bor, inglizchada esa yo‘q." },
          },
          {
            wrong: "Both my sister and my brother is doctors.", right: "Both my sister and my brother are doctors.",
            why: { en: "both… and = two people → plural verb.", ru: "both… and = два человека → глагол во множественном числе.", uz: "both… and = ikki kishi → ko‘plikdagi fe’l." },
          },
          {
            wrong: "«I don't like coffee.» — «Me too.»", right: "«I don't like coffee.» — «Me neither.»",
            why: { en: "To agree with a negative sentence, use Me neither or Neither do I.", ru: "Чтобы согласиться с отрицанием, нужно Me neither или Neither do I. Русское «я тоже» здесь переводится как Me neither.", uz: "Inkor gapga qo‘shilish uchun Me neither yoki Neither do I kerak. O‘zbekcha «men ham» bu yerda Me neither bo‘ladi." },
          },
          {
            wrong: "You can either walk nor take a taxi.", right: "You can either walk or take a taxi.",
            why: { en: "The pairs are fixed: either… or, neither… nor.", ru: "Пары постоянные: either… or, neither… nor.", uz: "Juftliklar o‘zgarmaydi: either… or, neither… nor." },
          },
          {
            wrong: "My both parents work in a hospital.", right: "Both my parents work in a hospital. / My parents both work in a hospital.",
            why: { en: "both goes before my / the, or after the subject — never between my and the noun.", ru: "both ставится перед my / the или после подлежащего, но никогда между my и существительным.", uz: "both my / the dan oldin yoki egadan keyin keladi, lekin hech qachon my va ot orasida emas." },
          },
          {
            wrong: "Both of students passed the exam.", right: "Both of the students passed the exam. / Both students passed the exam.",
            why: { en: "of needs the / my / these after it: both of the students, or just both students.", ru: "После of нужно the / my / these: both of the students, или просто both students.", uz: "of dan keyin the / my / these kerak: both of the students yoki shunchaki both students." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ Madina and Dilnoza study medicine in Tashkent.",
          options: ["Both", "Either", "Neither"], answer: 0,
          wrong: { 2: { en: "Neither goes with nor, not and.", ru: "Neither идёт в паре с nor, а не с and.", uz: "Neither nor bilan juftlashadi, and bilan emas." } },
          hint: { en: "Look at the word and.", ru: "Посмотрите на слово and.", uz: "and so‘ziga qarang." },
          why: { en: "both… and: Both Madina and Dilnoza study medicine.", ru: "both… and: Both Madina and Dilnoza study medicine.", uz: "both… and: Both Madina and Dilnoza study medicine." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e2", kind: "mc", instr: CHOOSE,
          prompt: "You can pay ___ by card or in cash.",
          options: ["either", "both", "neither"], answer: 0,
          hint: { en: "Look at the word or.", ru: "Посмотрите на слово or.", uz: "or so‘ziga qarang." },
          why: { en: "either… or = one of the two: either by card or in cash.", ru: "either… or = один из двух: either by card or in cash.", uz: "either… or = ikkitadan biri: either by card or in cash." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e3", kind: "mc", instr: CHOOSE,
          prompt: "___ Timur nor his brother can swim.",
          options: ["Neither", "Either", "Both"], answer: 0,
          hint: { en: "Look at the word nor.", ru: "Посмотрите на слово nor.", uz: "nor so‘ziga qarang." },
          why: { en: "neither… nor = not this one and not that one.", ru: "neither… nor = ни тот, ни другой.", uz: "neither… nor = na u, na bu." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e4", kind: "mc", instr: REPLY,
          prompt: "«I don't like horror films.» — «___»",
          options: ["Me neither.", "Me too.", "So do I."], answer: 0,
          wrong: {
            1: { en: "Me too agrees with a positive sentence.", ru: "Me too — согласие с утвердительным предложением.", uz: "Me too bo‘lishli gapga qo‘shilish uchun." },
            2: { en: "So do I = I like them too. That's the opposite!", ru: "So do I = я тоже их люблю. Это противоположный смысл!", uz: "So do I = men ham yaxshi ko‘raman. Bu teskari ma’no!" },
          },
          hint: { en: "The first sentence is negative.", ru: "Первое предложение отрицательное.", uz: "Birinchi gap inkor." },
          why: { en: "Agree with a negative → Me neither.", ru: "Согласие с отрицанием → Me neither.", uz: "Inkor gapga qo‘shilish → Me neither." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e5", kind: "fill", instr: ONE_WORD,
          prompt: "I've got two brothers, but ___ of them lives in Tashkent. They both live in Moscow.",
          answer: ["neither"],
          tr: { ru: "У меня два брата, но ни один из них не живёт в Ташкенте. Они оба живут в Москве.", uz: "Ikki akam bor, lekin ikkalasi ham Toshkentda yashamaydi. Ikkalasi ham Moskvada yashaydi." },
          hint: { en: "Not one and not the other.", ru: "Ни один, ни другой.", uz: "Biri ham emas, ikkinchisi ham emas." },
          why: { en: "neither of them + singular verb (lives).", ru: "neither of them + глагол в ед. ч. (lives).", uz: "neither of them + birlikdagi fe’l (lives)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e6", kind: "fill", instr: ONE_WORD,
          prompt: "Two buses go to the airport. You can take ___ of them — they both stop there.",
          answer: ["either"],
          tr: { ru: "До аэропорта идут два автобуса. Можешь сесть на любой — оба там останавливаются.", uz: "Aeroportga ikkita avtobus boradi. Istalganiga chiqishing mumkin — ikkalasi ham u yerda to‘xtaydi." },
          hint: { en: "One or the other, it doesn't matter.", ru: "Тот или другой, неважно.", uz: "U yoki bu, farqi yo‘q." },
          why: { en: "either of them = one of the two, you choose.", ru: "either of them = любой из двух, на выбор.", uz: "either of them = ikkitadan istalgani, tanlov sizda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e7", kind: "fill", instr: FILL_VERB,
          prompt: "Both Aziz and Sara ___ (be) vegetarians.",
          answer: ["are"],
          tr: { ru: "И Азиз, и Сара — вегетарианцы.", uz: "Aziz ham, Sara ham vegetarian." },
          hint: { en: "Two people → plural.", ru: "Два человека → множественное число.", uz: "Ikki kishi → ko‘plik." },
          why: { en: "both… and + plural verb: are.", ru: "both… and + глагол во мн. ч.: are.", uz: "both… and + ko‘plikdagi fe’l: are." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e8", kind: "fill", instr: ONE_WORD,
          prompt: "Neither my mum ___ my dad can drive.",
          answer: ["nor"],
          tr: { ru: "Ни мама, ни папа не умеют водить.", uz: "Onam ham, dadam ham mashina hayday olmaydi." },
          hint: { en: "neither… ?", ru: "neither… ?", uz: "neither… ?" },
          why: { en: "The pair is neither… nor.", ru: "Пара: neither… nor.", uz: "Juftlik: neither… nor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e9", kind: "match", instr: { en: "Match each sentence with the best way to agree.", ru: "Подберите к каждому предложению лучший способ согласиться.", uz: "Har bir gapga qo‘shilishning eng mos usulini tanlang." },
          pairs: [
            { en: "I love plov.", m: { en: "So do I.", ru: "So do I. (я тоже)", uz: "So do I. (men ham)" } },
            { en: "I don't eat meat.", m: { en: "Neither do I.", ru: "Neither do I. (я тоже не ем)", uz: "Neither do I. (men ham yemayman)" } },
            { en: "I can't swim.", m: { en: "Neither can I.", ru: "Neither can I. (я тоже не умею)", uz: "Neither can I. (men ham bilmayman)" } },
            { en: "I didn't go to the party.", m: { en: "Neither did I.", ru: "Neither did I. (я тоже не ходил)", uz: "Neither did I. (men ham bormadim)" } },
            { en: "I'm not hungry.", m: { en: "Neither am I.", ru: "Neither am I. (я тоже не голоден)", uz: "Neither am I. (men ham och emasman)" } },
          ],
          hint: { en: "Positive → So…; negative → Neither… Copy the auxiliary.", ru: "Утверждение → So…; отрицание → Neither… Повторите вспомогательный глагол.", uz: "Bo‘lishli → So…; inkor → Neither… Yordamchi fe’lni takrorlang." },
          why: { en: "don't → do, can't → can, didn't → did, 'm not → am.", ru: "don't → do, can't → can, didn't → did, 'm not → am.", uz: "don't → do, can't → can, didn't → did, 'm not → am." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e10", kind: "order", instr: ORDER,
          words: ["Neither", "of", "my", "friends", "likes", "football."],
          tr: { ru: "Ни один из двух моих друзей не любит футбол.", uz: "Ikkala do‘stim ham futbolni yoqtirmaydi." },
          hint: { en: "Neither of + my + plural noun + verb.", ru: "Neither of + my + сущ. во мн. ч. + глагол.", uz: "Neither of + my + ko‘plikdagi ot + fe’l." },
          why: { en: "Neither of my friends likes football. (singular verb is best in writing)", ru: "Neither of my friends likes football. (на письме лучше глагол в ед. ч.)", uz: "Neither of my friends likes football. (yozuvda birlikdagi fe’l afzal)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e11", kind: "order", instr: ORDER,
          words: ["We", "both", "work", "in", "the", "same", "office."],
          tr: { ru: "Мы оба работаем в одном офисе.", uz: "Ikkalamiz ham bitta ofisda ishlaymiz." },
          hint: { en: "both goes after the subject and before the main verb.", ru: "both стоит после подлежащего и перед смысловым глаголом.", uz: "both egadan keyin va asosiy fe’ldan oldin keladi." },
          why: { en: "subject + both + verb: We both work in the same office.", ru: "подлежащее + both + глагол: We both work in the same office.", uz: "ega + both + fe’l: We both work in the same office." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e12", kind: "fix", instr: FIX,
          sentence: "Both of my sisters is married.", at: 4, answer: ["are"],
          hint: { en: "Two sisters → ?", ru: "Две сестры → ?", uz: "Ikki opa-singil → ?" },
          why: { en: "both + plural verb: Both of my sisters are married.", ru: "both + глагол во мн. ч.: Both of my sisters are married.", uz: "both + ko‘plikdagi fe’l: Both of my sisters are married." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e13", kind: "fix", instr: FIX,
          sentence: "You can either walk nor take a taxi.", at: 4, answer: ["or"],
          hint: { en: "either goes with…?", ru: "either идёт в паре с…?", uz: "either qaysi so‘z bilan juftlashadi?" },
          why: { en: "either… or: You can either walk or take a taxi.", ru: "either… or: You can either walk or take a taxi.", uz: "either… or: You can either walk or take a taxi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e14", kind: "fix", instr: FIX,
          sentence: "Neither the teacher or the students knew the answer.", at: 3, answer: ["nor"],
          hint: { en: "neither goes with…?", ru: "neither идёт в паре с…?", uz: "neither qaysi so‘z bilan juftlashadi?" },
          why: { en: "neither… nor: Neither the teacher nor the students knew the answer.", ru: "neither… nor: Neither the teacher nor the students knew the answer.", uz: "neither… nor: Neither the teacher nor the students knew the answer." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["Both my parents are teachers.", "Both of my parents are teachers.", "Both of parents are teachers.", "My parents are both teachers.", "My both parents are teachers."], answer: [0, 1, 3],
          hint: { en: "both (of) the / my + noun, or subject + are both.", ru: "both (of) the / my + существительное или подлежащее + are both.", uz: "both (of) the / my + ot yoki ega + are both." },
          why: { en: "«Both of parents» needs my / the; «My both parents» has the wrong word order.", ru: "В «Both of parents» нужно my / the; в «My both parents» неверный порядок слов.", uz: "«Both of parents» da my / the kerak; «My both parents» da so‘z tartibi noto‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e16", kind: "listen", instr: LISTEN,
          say: "I invited Tom and Anna to my birthday party, but neither of them came because they were both ill.",
          prompt: "Who came to the party?",
          options: ["Neither Tom nor Anna", "Only Anna", "Both Tom and Anna"], answer: 0,
          wrong: { 2: { en: "They were both ill — so both of them stayed at home.", ru: "Они оба болели — значит, оба остались дома.", uz: "Ikkalasi ham kasal edi — demak, ikkalasi ham uyda qoldi." } },
          hint: { en: "Listen for neither of them.", ru: "Слушайте neither of them.", uz: "neither of them ga quloq soling." },
          why: { en: "neither of them came = Tom didn't come and Anna didn't come.", ru: "neither of them came = не пришли ни Том, ни Анна.", uz: "neither of them came = na Tom, na Anna keldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e17", kind: "listen", instr: LISTEN,
          say: "You can come either on Saturday or on Sunday. I'm free on both days.",
          prompt: "When can the visitor come?",
          options: ["On Saturday or Sunday, as they prefer", "Only on Saturday", "On neither day"], answer: 0,
          hint: { en: "either… or + I'm free on both days.", ru: "either… or + I'm free on both days.", uz: "either… or + I'm free on both days." },
          why: { en: "either Saturday or Sunday, and the speaker is free on both days, so the visitor can choose.", ru: "either Saturday or Sunday, и говорящий свободен в оба дня, поэтому гость может выбрать.", uz: "either Saturday or Sunday, gapiruvchi esa ikkala kuni ham bo‘sh, demak mehmon tanlashi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e18", kind: "mc", instr: REPLY,
          prompt: "«I can't drive.» — «Neither ___ I.»",
          options: ["can", "do", "am"], answer: 0,
          hint: { en: "Copy the auxiliary from the first sentence.", ru: "Повторите вспомогательный глагол из первого предложения.", uz: "Birinchi gapdagi yordamchi fe’lni takrorlang." },
          why: { en: "can't → Neither can I.", ru: "can't → Neither can I.", uz: "can't → Neither can I." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-both-neither-e19", kind: "dict", instr: DICT,
          say: "Neither of my brothers lives here.",
          answer: ["Neither of my brothers lives here.", "Neither of my brothers lives here", "Neither of my brothers live here."],
          hint: { en: "Six words. Neither of + my + plural.", ru: "Шесть слов. Neither of + my + мн. ч.", uz: "Olti so‘z. Neither of + my + ko‘plik." },
          why: { en: "Neither of my brothers lives here. (singular verb after neither of)", ru: "Neither of my brothers lives here. (после neither of глагол в ед. ч.)", uz: "Neither of my brothers lives here. (neither of dan keyin birlikdagi fe’l)" },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are B. A and B are planning a weekend. Agree and disagree with A using both, either, neither, Me too and Me neither.",
          ru: "Ролевая игра. Вы — B. A и B планируют выходные. Соглашайтесь и не соглашайтесь с A, используя both, either, neither, Me too и Me neither.",
          uz: "Rolli o‘yin. Siz — B. A va B dam olish kunlarini rejalashtirmoqda. both, either, neither, Me too va Me neither yordamida A ga qo‘shiling yoki e’tiroz bildiring.",
        },
        lines: [
          { who: "A", voice: "m", text: "We could either go to the mountains or stay in the city.", tr: { ru: "Мы могли бы либо поехать в горы, либо остаться в городе.", uz: "Yo tog‘ga borishimiz, yo shaharda qolishimiz mumkin." } },
          { who: "B", voice: "f", text: "Both are fine with me, but I'd prefer the mountains.", tr: { ru: "Меня устраивает и то и другое, но я бы предпочла горы.", uz: "Men uchun ikkalasi ham bo‘laveradi, lekin tog‘ni afzal ko‘rardim." } },
          { who: "A", voice: "m", text: "I don't want to drive, though.", tr: { ru: "Только я не хочу вести машину.", uz: "Faqat men mashina haydashni xohlamayman." } },
          { who: "B", voice: "f", text: "Me neither. Let's take the train.", tr: { ru: "Я тоже. Давай поедем на поезде.", uz: "Men ham. Poyezdda boraylik." } },
          { who: "A", voice: "m", text: "Good idea. Should we invite Timur or Aziz?", tr: { ru: "Хорошая идея. Пригласим Тимура или Азиза?", uz: "Yaxshi fikr. Temurni taklif qilamizmi yoki Azizni?" } },
          { who: "B", voice: "f", text: "Let's invite both of them. Neither of them has plans.", tr: { ru: "Давай пригласим обоих. Ни у одного из них нет планов.", uz: "Ikkalasini ham taklif qilaylik. Ikkalasining ham rejasi yo‘q." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Compare two people you know well (for example, two friends, your parents or you and a brother or sister). Write at least 120 words. What do they both do or like? What does neither of them like? Use both… and, either… or, neither… nor, both of / neither of them.",
          ru: "Сравните двух хорошо знакомых вам людей (например, двух друзей, родителей или себя и брата / сестру). Напишите не меньше 120 слов. Что они оба делают или любят? Чего не любит ни один из них? Используйте both… and, either… or, neither… nor, both of / neither of them.",
          uz: "Yaxshi taniydigan ikki kishini solishtiring (masalan, ikki do‘stingiz, ota-onangiz yoki o‘zingiz va aka-ukangiz / opa-singlingiz). Kamida 120 so‘z yozing. Ular ikkalasi nima qiladi yoki nimani yaxshi ko‘radi? Ikkalasi ham nimani yoqtirmaydi? both… and, either… or, neither… nor, both of / neither of them ishlating.",
        },
        tips: [
          { en: "both… and → plural verb; neither… nor → only ONE negative.", ru: "both… and → глагол во мн. ч.; neither… nor → только ОДНО отрицание.", uz: "both… and → ko‘plikdagi fe’l; neither… nor → faqat BITTA inkor." },
          { en: "both of / neither of + them / my / the + plural noun.", ru: "both of / neither of + them / my / the + сущ. во мн. ч.", uz: "both of / neither of + them / my / the + ko‘plikdagi ot." },
          { en: "Finish with a difference: …, but only one of them…", ru: "Закончите различием: …, but only one of them…", uz: "Farq bilan yakunlang: …, but only one of them…" },
        ],
        model: "My two best friends are Aziz and Timur. We met at school in Tashkent, and we have a lot in common. Both Aziz and Timur love football, and they both support the same team. On Saturdays they either play in the park or watch a match at Aziz's flat. Neither of them likes reading, so they always laugh at me because I take a book everywhere. They are similar in other ways too. Both of them are very funny and generous, and neither of them is ever late. However, they are different in one important way. Aziz is a vegetarian, but Timur eats meat every day. When we go to a restaurant, we always choose a place with both meat and vegetable dishes, so neither of them is unhappy.",
        modelTr: {
          ru: "Мои два лучших друга — Азиз и Тимур. Мы познакомились в школе в Ташкенте, и у нас много общего. И Азиз, и Тимур любят футбол, и оба болеют за одну команду. По субботам они либо играют в парке, либо смотрят матч у Азиза дома. Ни один из них не любит читать, поэтому они всегда смеются надо мной, потому что я везде ношу с собой книгу. Они похожи и в другом. Оба очень весёлые и щедрые, и ни один из них никогда не опаздывает. Однако в одном важном они разные. Азиз — вегетарианец, а Тимур ест мясо каждый день. Когда мы идём в ресторан, мы всегда выбираем место, где есть и мясные, и овощные блюда, чтобы никто из них не остался недоволен.",
          uz: "Ikki eng yaqin do‘stim — Aziz va Temur. Biz Toshkentdagi maktabda tanishganmiz va umumiy jihatlarimiz ko‘p. Aziz ham, Temur ham futbolni yaxshi ko‘radi va ikkalasi ham bitta jamoaga muxlislik qiladi. Shanba kunlari ular yo parkda o‘ynashadi, yo Azizning uyida o‘yin tomosha qilishadi. Ikkalasi ham kitob o‘qishni yoqtirmaydi, shuning uchun hamma joyga kitob olib yurganim uchun doim ustimdan kulishadi. Ular boshqa jihatlarda ham o‘xshash. Ikkalasi ham juda quvnoq va saxiy, ikkalasi ham hech qachon kechikmaydi. Biroq ular bitta muhim jihatda farq qiladi. Aziz vegetarian, Temur esa har kuni go‘sht yeydi. Restoranga borganimizda doim ham go‘shtli, ham sabzavotli taomlar bor joyni tanlaymiz, shunda ikkalasi ham xafa bo‘lmaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-both-neither-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ of my parents speaks English, so I translate for them.",
        options: ["Neither", "Both", "Either"], answer: 0,
        hint: { en: "I translate because they don't speak it.", ru: "Я перевожу, потому что они не говорят по-английски.", uz: "Men tarjima qilaman, chunki ular inglizcha gapirmaydi." },
        why: { en: "Neither of my parents speaks English = not my mum and not my dad.", ru: "Neither of my parents speaks English = ни мама, ни папа.", uz: "Neither of my parents speaks English = na onam, na dadam." },
      },
      {
        id: "b1-both-neither-q2", kind: "fill", instr: ONE_WORD,
        prompt: "We can ___ go to the cinema or stay at home. You choose.",
        answer: ["either"],
        tr: { ru: "Мы можем либо пойти в кино, либо остаться дома. Выбирай.", uz: "Yo kinoga boramiz, yo uyda qolamiz. Sen tanla." },
        hint: { en: "… or …", ru: "… or …", uz: "… or …" },
        why: { en: "either… or = one of two options.", ru: "either… or = один из двух вариантов.", uz: "either… or = ikki variantdan biri." },
      },
      {
        id: "b1-both-neither-q3", kind: "fix", instr: FIX,
        sentence: "I don't like tea, and my sister doesn't too.", at: 8, answer: ["either"],
        hint: { en: "Agreeing with a negative: not too.", ru: "Согласие с отрицанием: не too.", uz: "Inkor gapga qo‘shilish: too emas." },
        why: { en: "After a negative use either: my sister doesn't either (= Neither does my sister).", ru: "После отрицания нужно either: my sister doesn't either (= Neither does my sister).", uz: "Inkordan keyin either ishlatiladi: my sister doesn't either (= Neither does my sister)." },
      },
      {
        id: "b1-both-neither-q4", kind: "mc", instr: REPLY,
        prompt: "«I didn't sleep well last night.» — «___»",
        options: ["Neither did I.", "So did I.", "Me too did."], answer: 0,
        hint: { en: "The first sentence is negative.", ru: "Первое предложение отрицательное.", uz: "Birinchi gap inkor." },
        why: { en: "didn't → Neither did I (= I didn't sleep well either).", ru: "didn't → Neither did I (= я тоже плохо спал).", uz: "didn't → Neither did I (= men ham yaxshi uxlamadim)." },
      },
      {
        id: "b1-both-neither-q5", kind: "fill", instr: FILL_VERB,
        prompt: "Both the hotel and the restaurant ___ (be) near the beach.",
        answer: ["are"],
        tr: { ru: "И гостиница, и ресторан находятся рядом с пляжем.", uz: "Mehmonxona ham, restoran ham plyaj yaqinida." },
        hint: { en: "both… and → plural.", ru: "both… and → мн. ч.", uz: "both… and → ko‘plik." },
        why: { en: "both… and + plural verb: are.", ru: "both… and + глагол во мн. ч.: are.", uz: "both… and + ko‘plikdagi fe’l: are." },
      },
    ],
  },
  {
    id: "b1-patterns-rev", level: "b1", unit: "b1-u10", title: "Verb patterns review",
    mins: 15, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will review all the patterns of this unit (stop / remember / try + -ing or to; make, let, allow; so and such… that; both, either, neither) together with the A2 verbs + -ing and verbs + to, and check that you can choose the right one quickly.",
      ru: "Вы повторите все модели этого раздела (stop / remember / try + -ing или to; make, let, allow; so и such… that; both, either, neither) вместе с глаголами уровня A2 + -ing и + to и проверите, что можете быстро выбрать нужную форму.",
      uz: "Siz ushbu bo‘limning barcha qoliplarini (stop / remember / try + -ing yoki to; make, let, allow; so va such… that; both, either, neither) A2 darajasidagi -ing va to bilan keladigan fe’llar bilan birga takrorlaysiz va to‘g‘ri shaklni tez tanlay olishingizni tekshirasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The second verb: -ing, to or the base verb?", ru: "Второй глагол: -ing, to или начальная форма?", uz: "Ikkinchi fe’l: -ing, to yoki asosiy shakl?" },
        body: {
          en: "When two verbs come together, the first verb decides the form of the second. Some verbs always take -ing, some always take to, make and let take the base verb, and a few verbs take both forms with a change in meaning. Learn the groups, not single words.",
          ru: "Когда два глагола стоят рядом, первый определяет форму второго. После одних глаголов всегда -ing, после других всегда to, после make и let — начальная форма без to, а несколько глаголов допускают обе формы, но со сменой смысла. Учите группы, а не отдельные слова.",
          uz: "Ikki fe’l yonma-yon kelganda, birinchisi ikkinchisining shaklini belgilaydi. Ba’zi fe’llardan keyin doim -ing, ba’zilaridan keyin doim to, make va let dan keyin to siz asosiy shakl keladi, bir nechta fe’l esa ikkala shaklni ham oladi, lekin ma’no o‘zgaradi. Alohida so‘zlarni emas, guruhlarni o‘rganing.",
        },
        rules: [
          { en: "+ -ing: enjoy, finish, mind, avoid, practise, keep, give up — I enjoy cooking. Would you mind waiting?", ru: "+ -ing: enjoy, finish, mind, avoid, practise, keep, give up — I enjoy cooking. Would you mind waiting?", uz: "+ -ing: enjoy, finish, mind, avoid, practise, keep, give up — I enjoy cooking. Would you mind waiting?" },
          { en: "+ to: want, decide, hope, plan, learn, need, would like, manage — She decided to stay.", ru: "+ to: want, decide, hope, plan, learn, need, would like, manage — She decided to stay.", uz: "+ to: want, decide, hope, plan, learn, need, would like, manage — She decided to stay." },
          { en: "+ object + base verb: make, let — They made us wait. Let me help. · + object + to: allow — They allowed us to leave.", ru: "+ дополнение + начальная форма: make, let — They made us wait. Let me help. · + дополнение + to: allow — They allowed us to leave.", uz: "+ to‘ldiruvchi + asosiy shakl: make, let — They made us wait. Let me help. · + to‘ldiruvchi + to: allow — They allowed us to leave." },
          { en: "Meaning changes: stop doing (no more) / stop to do (purpose) · remember to do (job) / remember doing (memory) · try to do (effort) / try doing (experiment)", ru: "Смысл меняется: stop doing (больше не) / stop to do (цель) · remember to do (дело) / remember doing (воспоминание) · try to do (усилие) / try doing (эксперимент)", uz: "Ma’no o‘zgaradi: stop doing (endi emas) / stop to do (maqsad) · remember to do (vazifa) / remember doing (xotira) · try to do (urinish) / try doing (tajriba)" },
        ],
        pattern: "enjoy + -ing · want + to · make / let + verb · allow + to",
      },
      {
        t: "explain",
        head: { en: "so / such and both / either / neither", ru: "so / such и both / either / neither", uz: "so / such va both / either / neither" },
        body: {
          en: "So goes before an adjective or adverb (so tired, so fast) and before much / many (so many people). Such goes before a noun: such a long day, such kind people, such good weather (no a with plural and uncountable nouns). Add that for the result: It was so late that the shops were closed. Both, either and neither are always about two: both… and + plural verb, either… or = one of two, neither… nor = not one, not the other (with only one negative).",
          ru: "So ставится перед прилагательным или наречием (so tired, so fast) и перед much / many (so many people). Such — перед существительным: such a long day, such kind people, such good weather (без a во множественном числе и с неисчисляемыми). Добавьте that, чтобы показать результат: It was so late that the shops were closed. Both, either и neither всегда о двух: both… and + глагол во мн. ч., either… or = один из двух, neither… nor = ни тот, ни другой (только одно отрицание).",
          uz: "So sifat yoki ravishdan oldin (so tired, so fast) va much / many dan oldin (so many people) keladi. Such ot oldidan keladi: such a long day, such kind people, such good weather (ko‘plik va sanalmaydigan otlar bilan a yo‘q). Natija uchun that qo‘shing: It was so late that the shops were closed. Both, either va neither doim ikkita haqida: both… and + ko‘plikdagi fe’l, either… or = ikkitadan biri, neither… nor = na u, na bu (faqat bitta inkor bilan).",
        },
        rules: [
          { en: "so + adjective / adverb / much / many · such (a) + adjective + noun · + that + result", ru: "so + прил. / наречие / much / many · such (a) + прил. + сущ. · + that + результат", uz: "so + sifat / ravish / much / many · such (a) + sifat + ot · + that + natija" },
          { en: "both + plural · either / neither + singular · both of / either of / neither of + the / my / them", ru: "both + мн. ч. · either / neither + ед. ч. · both of / either of / neither of + the / my / them", uz: "both + ko‘plik · either / neither + birlik · both of / either of / neither of + the / my / them" },
          { en: "«I don't…» — «Me neither. / Neither do I.» (not Me too)", ru: "«I don't…» — «Me neither. / Neither do I.» (не Me too)", uz: "«I don't…» — «Me neither. / Neither do I.» (Me too emas)" },
        ],
        pattern: "so tired · such a tired child · both / either / neither = two",
      },
      {
        t: "examples",
        items: [
          { en: "I enjoy cooking, and I've decided to learn some Georgian recipes.", tr: { ru: "Я люблю готовить и решил выучить несколько грузинских рецептов.", uz: "Ovqat pishirishni yaxshi ko‘raman va bir nechta gruzin retseptini o‘rganishga qaror qildim." }, hl: "enjoy cooking" },
          { en: "My dad gave up smoking, and now he avoids eating late.", tr: { ru: "Папа бросил курить, а теперь старается не есть поздно.", uz: "Dadam chekishni tashladi, endi esa kech ovqatlanishdan qochadi." }, hl: "gave up smoking" },
          { en: "We stopped to buy some water on the way to Khiva.", tr: { ru: "По дороге в Хиву мы остановились, чтобы купить воды.", uz: "Xivaga ketayotib suv olish uchun to‘xtadik." }, hl: "stopped to buy" },
          { en: "Did you remember to send the photos? I remember taking them.", tr: { ru: "Ты не забыл отправить фотографии? Я помню, как их делал.", uz: "Suratlarni yuborishni unutmadingmi? Ularni olganimni eslayman." }, hl: "remember to send" },
          { en: "If the door won't open, try pushing it harder.", tr: { ru: "Если дверь не открывается, попробуй толкнуть её сильнее.", uz: "Eshik ochilmasa, kuchliroq itarib ko‘r." }, hl: "try pushing" },
          { en: "Our teacher made us read the text twice but let us use dictionaries.", tr: { ru: "Учитель заставил нас прочитать текст дважды, но разрешил пользоваться словарями.", uz: "O‘qituvchi bizni matnni ikki marta o‘qishga majbur qildi, lekin lug‘atdan foydalanishga ruxsat berdi." }, hl: "made us read" },
          { en: "Are we allowed to bring food into the cinema?", tr: { ru: "Нам разрешено проносить еду в кинозал?", uz: "Kinoteatrga ovqat olib kirishimiz mumkinmi?" }, hl: "allowed to bring" },
          { en: "The concert was so loud that my ears hurt.", tr: { ru: "Концерт был таким громким, что у меня заболели уши.", uz: "Konsert shunchalik baland ediki, quloqlarim og‘rib qoldi." }, hl: "so loud that" },
          { en: "It was such a hot day that we went to the lake.", tr: { ru: "Был такой жаркий день, что мы поехали на озеро.", uz: "Shunday issiq kun ediki, ko‘lga bordik." }, hl: "such a hot day" },
          { en: "Neither of my sisters wants to study law, but both of them love history.", tr: { ru: "Ни одна из моих сестёр не хочет изучать право, но обе любят историю.", uz: "Opa-singillarimning hech biri huquqshunoslikni o‘qimoqchi emas, lekin ikkalasi ham tarixni yaxshi ko‘radi." }, hl: "Neither of my sisters wants" },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "Timur, do you remember going on that school trip to Samarkand?", tr: { ru: "Тимур, помнишь, как мы ездили со школой в Самарканд?", uz: "Temur, maktab bilan Samarqandga sayohatga borganimizni eslaysanmi?" } },
          { who: "Timur", voice: "m", text: "Of course! It was such a long journey. The bus was so slow that we arrived after dark.", tr: { ru: "Конечно! Это была такая долгая дорога. Автобус ехал так медленно, что мы приехали затемно.", uz: "Albatta! Shunday uzoq yo‘l edi. Avtobus shunchalik sekin yurdiki, qorong‘ida yetib keldik." } },
          { who: "Anna", voice: "f", text: "And Mrs Karimova made us write a diary every evening.", tr: { ru: "А госпожа Каримова заставляла нас каждый вечер писать дневник.", uz: "Karimova opa esa bizni har kuni kechqurun kundalik yozishga majbur qilardi." } },
          { who: "Timur", voice: "m", text: "Yes, and we weren't allowed to use our phones after ten. I hated that rule.", tr: { ru: "Да, и после десяти нам нельзя было пользоваться телефонами. Я ненавидел это правило.", uz: "Ha, o‘ndan keyin telefondan foydalanishimiz mumkin emas edi. O‘sha qoidani yomon ko‘rardim." } },
          { who: "Anna", voice: "f", text: "Me too! But she let us stay up late on the last night.", tr: { ru: "Я тоже! Но в последний вечер она разрешила нам не ложиться допоздна.", uz: "Men ham! Lekin oxirgi kechasi kech yotishimizga ruxsat berdi." } },
          { who: "Timur", voice: "m", text: "I remember that. We stopped to buy ice cream on the way back to the hotel.", tr: { ru: "Помню. По дороге в гостиницу мы остановились, чтобы купить мороженое.", uz: "Eslayman. Mehmonxonaga qaytayotib muzqaymoq olish uchun to‘xtadik." } },
          { who: "Anna", voice: "f", text: "Did you and Aziz both get lost in the bazaar, or was that only you?", tr: { ru: "Это вы с Азизом оба потерялись на базаре или только ты?", uz: "Bozorda Aziz ikkalang ham adashib qolganmidinglar yoki faqat senmi?" } },
          { who: "Timur", voice: "m", text: "Both of us! Neither of us had a map, and we forgot to charge our phones.", tr: { ru: "Мы оба! Ни у одного из нас не было карты, и мы забыли зарядить телефоны.", uz: "Ikkalamiz ham! Ikkalamizda ham xarita yo‘q edi, telefonlarimizni quvvatlashni ham unutibmiz." } },
          { who: "Anna", voice: "f", text: "What did you do?", tr: { ru: "И что вы сделали?", uz: "Nima qildinglar?" } },
          { who: "Timur", voice: "m", text: "We tried asking a seller for help, and he was so kind that he walked us back to the bus!", tr: { ru: "Мы попробовали попросить помощи у продавца, и он был таким добрым, что проводил нас до автобуса!", uz: "Bir sotuvchidan yordam so‘rab ko‘rdik, u shunchalik mehribon ekanki, bizni avtobusgacha kuzatib qo‘ydi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I enjoy to cook for my family.", right: "I enjoy cooking for my family.",
            why: { en: "enjoy always takes -ing (like finish, avoid, mind, give up).", ru: "После enjoy всегда -ing (как после finish, avoid, mind, give up).", uz: "enjoy dan keyin doim -ing keladi (finish, avoid, mind, give up kabi)." },
          },
          {
            wrong: "My boss made me to stay late.", right: "My boss made me stay late.",
            why: { en: "make + object + base verb, no to (but passive: I was made to stay).", ru: "make + дополнение + глагол без to (но в пассиве: I was made to stay).", uz: "make + to‘ldiruvchi + to siz fe’l (lekin majhul nisbatda: I was made to stay)." },
          },
          {
            wrong: "Remember locking the door when you leave.", right: "Remember to lock the door when you leave.",
            why: { en: "A job for the future → remember + to.", ru: "Дело на будущее → remember + to.", uz: "Kelajakdagi vazifa → remember + to." },
          },
          {
            wrong: "It was so a long day.", right: "It was such a long day.",
            why: { en: "With a noun → such a; without a noun → so (The day was so long).", ru: "С существительным → such a; без существительного → so (The day was so long).", uz: "Ot bilan → such a; otsiz → so (The day was so long)." },
          },
          {
            wrong: "Neither of us didn't call.", right: "Neither of us called.",
            why: { en: "neither is already negative: one negative only.", ru: "neither уже отрицательное: только одно отрицание.", uz: "neither o‘zi inkor: faqat bitta inkor." },
          },
          {
            wrong: "I want go home.", right: "I want to go home.",
            why: { en: "want + to + verb. Russian «хочу пойти» and Uzbek «ketmoqchiman» have no extra word, but English needs to.", ru: "want + to + глагол. В русском «хочу пойти» нет лишнего слова, а в английском нужен to.", uz: "want + to + fe’l. O‘zbekcha «ketmoqchiman» da qo‘shimcha so‘z yo‘q, inglizchada esa to kerak." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e1", kind: "mc", instr: CHOOSE,
          prompt: "I really enjoy ___ in the mountains at weekends.",
          options: ["walking", "to walk", "walk"], answer: 0,
          wrong: { 1: { en: "enjoy never takes to.", ru: "После enjoy никогда не бывает to.", uz: "enjoy dan keyin hech qachon to kelmaydi." } },
          hint: { en: "enjoy + ?", ru: "enjoy + ?", uz: "enjoy + ?" },
          why: { en: "enjoy + -ing: I enjoy walking.", ru: "enjoy + -ing: I enjoy walking.", uz: "enjoy + -ing: I enjoy walking." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e2", kind: "mc", instr: CHOOSE,
          prompt: "We've decided ___ a flat near the university.",
          options: ["to rent", "renting", "rent"], answer: 0,
          hint: { en: "decide + ?", ru: "decide + ?", uz: "decide + ?" },
          why: { en: "decide + to: We've decided to rent a flat.", ru: "decide + to: We've decided to rent a flat.", uz: "decide + to: We've decided to rent a flat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e3", kind: "mc", instr: CHOOSE,
          prompt: "Halfway to Samarkand we stopped ___ petrol.",
          options: ["to buy", "buying", "buy"], answer: 0,
          wrong: { 1: { en: "stopped buying = they don't buy petrol any more!", ru: "stopped buying = они больше не покупают бензин!", uz: "stopped buying = ular endi benzin sotib olmaydi!" } },
          hint: { en: "They stopped in order to…", ru: "Они остановились, чтобы…", uz: "Ular … uchun to‘xtadi." },
          why: { en: "stop + to = purpose: we stopped to buy petrol.", ru: "stop + to = цель: we stopped to buy petrol.", uz: "stop + to = maqsad: we stopped to buy petrol." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e4", kind: "mc", instr: CHOOSE,
          prompt: "My parents never let me ___ my hair green.",
          options: ["dye", "to dye", "dyeing"], answer: 0,
          hint: { en: "let + person + ?", ru: "let + человек + ?", uz: "let + shaxs + ?" },
          why: { en: "let + object + base verb: let me dye.", ru: "let + дополнение + глагол без to: let me dye.", uz: "let + to‘ldiruvchi + to siz fe’l: let me dye." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e5", kind: "mc", instr: CHOOSE,
          prompt: "It was ___ lovely evening that nobody wanted to leave.",
          options: ["such a", "so", "such"], answer: 0,
          hint: { en: "adjective + singular noun.", ru: "прилагательное + сущ. в ед. ч.", uz: "sifat + birlikdagi ot." },
          why: { en: "such a + adjective + singular noun: such a lovely evening.", ru: "such a + прилагательное + сущ. в ед. ч.: such a lovely evening.", uz: "such a + sifat + birlikdagi ot: such a lovely evening." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e6", kind: "mc", instr: CHOOSE,
          prompt: "___ of the two restaurants was open, so we cooked at home.",
          options: ["Neither", "Both", "Either"], answer: 0,
          wrong: { 1: { en: "Both would need were, and then why did they cook at home?", ru: "С both нужен were, и тогда зачем готовить дома?", uz: "both bilan were kerak bo‘lardi, unda nega uyda pishirishdi?" } },
          hint: { en: "They cooked at home — why?", ru: "Они готовили дома — почему?", uz: "Ular uyda ovqat pishirishdi — nega?" },
          why: { en: "Neither of the restaurants was open = both were closed.", ru: "Neither of the restaurants was open = оба были закрыты.", uz: "Neither of the restaurants was open = ikkalasi ham yopiq edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e7", kind: "fill", instr: VERB_FORM,
          prompt: "Would you mind ___ (close) the window? It's cold.",
          answer: ["closing"],
          tr: { ru: "Вы не могли бы закрыть окно? Холодно.", uz: "Derazani yopib qo‘ysangiz maylimi? Sovuq." },
          hint: { en: "mind + ?", ru: "mind + ?", uz: "mind + ?" },
          why: { en: "mind + -ing: Would you mind closing the window?", ru: "mind + -ing: Would you mind closing the window?", uz: "mind + -ing: Would you mind closing the window?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e8", kind: "fill", instr: VERB_FORM,
          prompt: "I remember ___ (meet) you at Olga's wedding in Moscow.",
          answer: ["meeting"],
          tr: { ru: "Я помню, как познакомился с тобой на свадьбе Ольги в Москве.", uz: "Sen bilan Olganing Moskvadagi to‘yida tanishganimni eslayman." },
          hint: { en: "A memory.", ru: "Воспоминание.", uz: "Xotira." },
          why: { en: "remember + -ing = a memory of the past.", ru: "remember + -ing = воспоминание о прошлом.", uz: "remember + -ing = o‘tmish haqidagi xotira." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e9", kind: "fill", instr: VERB_FORM,
          prompt: "Students aren't allowed ___ (use) phones during the exam.",
          answer: ["to use"],
          tr: { ru: "Студентам нельзя пользоваться телефонами во время экзамена.", uz: "Imtihon vaqtida talabalarga telefondan foydalanish mumkin emas." },
          hint: { en: "be allowed + ? Two words.", ru: "be allowed + ? Два слова.", uz: "be allowed + ? Ikki so‘z." },
          why: { en: "be allowed to + verb: aren't allowed to use.", ru: "be allowed to + глагол: aren't allowed to use.", uz: "be allowed to + fe’l: aren't allowed to use." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e10", kind: "fill", instr: ONE_WORD,
          prompt: "There were ___ many mistakes in my essay that I wrote it again.",
          answer: ["so"],
          tr: { ru: "В моём эссе было столько ошибок, что я переписал его.", uz: "Inshoimda shunchalik ko‘p xato bor ediki, uni qaytadan yozdim." },
          hint: { en: "___ many + plural noun.", ru: "___ many + сущ. во мн. ч.", uz: "___ many + ko‘plikdagi ot." },
          why: { en: "so many + plural noun + that: so many mistakes that…", ru: "so many + мн. ч. + that: so many mistakes that…", uz: "so many + ko‘plik + that: so many mistakes that…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e11", kind: "fill", instr: ONE_WORD,
          prompt: "Both Tom ___ Sara were late for the meeting.",
          answer: ["and"],
          tr: { ru: "И Том, и Сара опоздали на встречу.", uz: "Tom ham, Sara ham yig‘ilishga kechikdi." },
          hint: { en: "both… ?", ru: "both… ?", uz: "both… ?" },
          why: { en: "The pair is both… and.", ru: "Пара: both… and.", uz: "Juftlik: both… and." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e12", kind: "match", instr: { en: "Match each verb with the pattern that follows it.", ru: "Соедините каждый глагол с моделью, которая идёт после него.", uz: "Har bir fe’lni undan keyin keladigan qolip bilan moslang." },
          pairs: [
            { en: "enjoy", m: { en: "-ing: enjoy cooking", ru: "-ing: enjoy cooking", uz: "-ing: enjoy cooking" } },
            { en: "decide", m: { en: "to: decide to leave", ru: "to: decide to leave", uz: "to: decide to leave" } },
            { en: "let someone", m: { en: "base verb: let him go", ru: "начальная форма: let him go", uz: "asosiy shakl: let him go" } },
            { en: "allow someone", m: { en: "to: allow her to stay", ru: "to: allow her to stay", uz: "to: allow her to stay" } },
            { en: "avoid", m: { en: "-ing: avoid eating late", ru: "-ing: avoid eating late", uz: "-ing: avoid eating late" } },
            { en: "make someone", m: { en: "base verb: make them wait", ru: "начальная форма: make them wait", uz: "asosiy shakl: make them wait" } },
          ],
          hint: { en: "Think of the three groups: -ing, to, base verb.", ru: "Вспомните три группы: -ing, to, начальная форма.", uz: "Uch guruhni eslang: -ing, to, asosiy shakl." },
          why: { en: "enjoy / avoid + -ing; decide / allow + to; let / make + base verb.", ru: "enjoy / avoid + -ing; decide / allow + to; let / make + начальная форма.", uz: "enjoy / avoid + -ing; decide / allow + to; let / make + asosiy shakl." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e13", kind: "order", instr: ORDER,
          words: ["The", "teacher", "made", "us", "learn", "the", "poem."],
          extra: ["to"],
          tr: { ru: "Учитель заставил нас выучить стихотворение.", uz: "O‘qituvchi bizni she’rni yod olishga majbur qildi." },
          hint: { en: "made + us + base verb.", ru: "made + us + начальная форма.", uz: "made + us + asosiy shakl." },
          why: { en: "make + object + base verb (no to): The teacher made us learn the poem.", ru: "make + дополнение + глагол без to: The teacher made us learn the poem.", uz: "make + to‘ldiruvchi + to siz fe’l: The teacher made us learn the poem." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e14", kind: "order", instr: ORDER,
          words: ["He", "told", "us", "such", "a", "funny", "story", "that", "we", "laughed", "for", "hours."],
          extra: ["so"],
          tr: { ru: "Он рассказал нам такую смешную историю, что мы смеялись несколько часов.", uz: "U bizga shunday kulgili voqea aytib berdiki, soatlab kuldik." },
          hint: { en: "such a + adjective + noun + that…", ru: "such a + прилагательное + существительное + that…", uz: "such a + sifat + ot + that…" },
          why: { en: "story is a noun → such a funny story that…", ru: "story — существительное → such a funny story that…", uz: "story — ot → such a funny story that…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e15", kind: "fix", instr: FIX,
          sentence: "I'm trying to give up eat sugar.", at: 5, answer: ["eating"],
          hint: { en: "give up + ?", ru: "give up + ?", uz: "give up + ?" },
          why: { en: "give up + -ing: I'm trying to give up eating sugar.", ru: "give up + -ing: I'm trying to give up eating sugar.", uz: "give up + -ing: I'm trying to give up eating sugar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e16", kind: "fix", instr: FIX,
          sentence: "She is such kind that everyone loves her.", at: 2, answer: ["so"],
          hint: { en: "Is there a noun after kind?", ru: "Есть ли существительное после kind?", uz: "kind dan keyin ot bormi?" },
          why: { en: "No noun → so: She is so kind that everyone loves her.", ru: "Нет существительного → so: She is so kind that everyone loves her.", uz: "Ot yo‘q → so: She is so kind that everyone loves her." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e17", kind: "fix", instr: FIX,
          sentence: "Please remember to closing the windows before you go.", at: 3, answer: ["close"],
          hint: { en: "After to use the base verb.", ru: "После to нужна начальная форма.", uz: "to dan keyin asosiy shakl keladi." },
          why: { en: "remember to + base verb: remember to close the windows.", ru: "remember to + начальная форма: remember to close the windows.", uz: "remember to + asosiy shakl: remember to close the windows." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I stopped eating meat last year.", "My dad made me to apologise.", "We were allowed to leave early.", "It was such a nice weather.", "Neither of us was hungry.", "I'd like going home now."], answer: [0, 2, 4],
          hint: { en: "Check each pattern: make, such, would like.", ru: "Проверьте каждую модель: make, such, would like.", uz: "Har bir qolipni tekshiring: make, such, would like." },
          why: { en: "made me apologise (no to); such nice weather (no a); I'd like to go (would like + to).", ru: "made me apologise (без to); such nice weather (без a); I'd like to go (would like + to).", uz: "made me apologise (to siz); such nice weather (a siz); I'd like to go (would like + to)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e19", kind: "listen", instr: LISTEN,
          say: "I wanted to study abroad, but my parents didn't let me go, so I decided to study in Tashkent. Now I don't regret staying at home at all.",
          prompt: "How does the speaker feel now?",
          options: ["Happy that she stayed at home", "Sorry that she didn't go abroad", "Angry with her parents"], answer: 0,
          wrong: { 1: { en: "I don't regret staying = I'm not sorry I stayed.", ru: "I don't regret staying = я не жалею, что осталась.", uz: "I don't regret staying = qolganimdan afsuslanmayman." } },
          hint: { en: "Listen to the last sentence: don't regret + -ing.", ru: "Слушайте последнее предложение: don't regret + -ing.", uz: "Oxirgi gapga quloq soling: don't regret + -ing." },
          why: { en: "regret + -ing = be sorry about something you did. She doesn't regret it, so she is happy.", ru: "regret + -ing = жалеть о сделанном. Она не жалеет, значит, довольна.", uz: "regret + -ing = qilgan ishdan afsuslanish. U afsuslanmaydi, demak, xursand." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-patterns-rev-e20", kind: "dict", instr: DICT,
          say: "We stopped to take some photos.",
          answer: ["We stopped to take some photos.", "We stopped to take some photos"],
          hint: { en: "Six words. stop + to = purpose.", ru: "Шесть слов. stop + to = цель.", uz: "Olti so‘z. stop + to = maqsad." },
          why: { en: "We stopped to take some photos = we stopped in order to take photos.", ru: "We stopped to take some photos = мы остановились, чтобы сфотографировать.", uz: "We stopped to take some photos = suratga olish uchun to‘xtadik." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Keep to weak /tə/ and stress the important words.",
          ru: "Послушайте и повторите. Произносите to слабо /tə/ и выделяйте важные слова.",
          uz: "Tinglang va takrorlang. to ni kuchsiz /tə/ talaffuz qiling va muhim so‘zlarni urg‘u bilan ayting.",
        },
        lines: [
          { voice: "f", text: "I've decided to give up eating sugar.", tr: { ru: "Я решила отказаться от сахара.", uz: "Shakar yeyishni tashlashga qaror qildim." } },
          { voice: "m", text: "My parents let me stay up late, but they made me do my homework first.", tr: { ru: "Родители разрешали мне ложиться поздно, но сначала заставляли сделать уроки.", uz: "Ota-onam kech yotishimga ruxsat berishardi, lekin avval uy vazifasini qilishga majbur qilishardi." } },
          { voice: "f2", text: "It was such a long day that I fell asleep at nine.", tr: { ru: "День был такой длинный, что я уснула в девять.", uz: "Kun shunchalik uzun bo‘ldiki, soat to‘qqizda uxlab qoldim." } },
          { voice: "m2", text: "Neither of us remembered to buy bread.", tr: { ru: "Ни один из нас не вспомнил, что надо купить хлеб.", uz: "Ikkalamiz ham non olishni eslamadik." } },
          { voice: "f", text: "If you can't sleep, try switching off your phone.", tr: { ru: "Если не можешь уснуть, попробуй выключить телефон.", uz: "Uxlay olmasang, telefoningni o‘chirib ko‘r." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write an email to a friend (at least 120 words) about your first month at a new school, job or English course. Tell them: what you enjoy doing there, what the rules are (what you are / aren't allowed to do, what they make you do), something you tried doing to make life easier, and a person or day that was so / such… that… Use at least one sentence with both, either or neither.",
          ru: "Напишите письмо другу (не меньше 120 слов) о своём первом месяце в новой школе, на новой работе или на курсах английского. Расскажите: что вам там нравится делать, какие там правила (что вам можно / нельзя, что вас заставляют делать), что вы попробовали сделать, чтобы облегчить жизнь, и о человеке или дне, который был so / such… that… Используйте хотя бы одно предложение с both, either или neither.",
          uz: "Do‘stingizga yangi maktab, ish yoki ingliz tili kursidagi birinchi oyingiz haqida xat yozing (kamida 120 so‘z). Ayting: u yerda nima qilishni yoqtirasiz, qoidalar qanday (nima mumkin / mumkin emas, sizni nimaga majburlashadi), hayotni osonlashtirish uchun nimani sinab ko‘rdingiz va so / such… that… bo‘lgan odam yoki kun haqida. both, either yoki neither bilan kamida bitta gap ishlating.",
        },
        tips: [
          { en: "Check each second verb: enjoy + -ing, decide + to, make / let + base verb, allow + to.", ru: "Проверьте каждый второй глагол: enjoy + -ing, decide + to, make / let + начальная форма, allow + to.", uz: "Har bir ikkinchi fe’lni tekshiring: enjoy + -ing, decide + to, make / let + asosiy shakl, allow + to." },
          { en: "so + adjective, such (a) + adjective + noun, + that + result.", ru: "so + прилагательное, such (a) + прилагательное + существительное, + that + результат.", uz: "so + sifat, such (a) + sifat + ot, + that + natija." },
          { en: "Start with Hi / Dear… and finish with Write soon! or Best wishes.", ru: "Начните с Hi / Dear… и закончите Write soon! или Best wishes.", uz: "Hi / Dear… bilan boshlang va Write soon! yoki Best wishes bilan tugating." },
        ],
        model: "Hi Madina,\n\nI've just finished my first month at my new job in a travel company, and I really enjoy working there. The rules are quite strict. We aren't allowed to use our phones at our desks, and our manager makes everyone arrive at half past eight. But she lets us leave early on Fridays, which is great. At first I kept forgetting to answer emails, so I tried writing a list every morning, and it really helped. My colleagues are such friendly people that I never feel alone. Last Tuesday was so busy that I stopped to have lunch only at four o'clock! Two other new people started with me, and both of them are from Samarkand. Neither of us knew much about tourism, but we are learning fast.\n\nWrite soon!\nDilnoza",
        modelTr: {
          ru: "Привет, Мадина! Я только что закончила свой первый месяц на новой работе в туристической компании, и мне очень нравится там работать. Правила довольно строгие. Нам нельзя пользоваться телефонами за рабочим столом, а менеджер заставляет всех приходить к половине девятого. Но по пятницам она разрешает уходить пораньше, и это здорово. Сначала я всё время забывала отвечать на письма, поэтому попробовала каждое утро составлять список, и это правда помогло. Мои коллеги такие дружелюбные люди, что я никогда не чувствую себя одиноко. Прошлый вторник был таким загруженным, что я остановилась пообедать только в четыре часа! Вместе со мной начали работать ещё двое новичков, и оба они из Самарканда. Никто из нас почти ничего не знал о туризме, но мы быстро учимся. Пиши скорее! Дильноза",
          uz: "Salom, Madina! Sayohat kompaniyasidagi yangi ishimda birinchi oyimni hozirgina tugatdim va u yerda ishlash menga juda yoqyapti. Qoidalar ancha qattiq. Ish stolida telefondan foydalanishimiz mumkin emas, menejerimiz esa hammani sakkiz yarimda kelishga majbur qiladi. Lekin juma kunlari erta ketishimizga ruxsat beradi, bu ajoyib. Avvaliga xatlarga javob berishni doim unutardim, shuning uchun har kuni ertalab ro‘yxat yozib ko‘rdim va bu haqiqatan yordam berdi. Hamkasblarim shunday samimiy odamlarki, hech qachon o‘zimni yolg‘iz his qilmayman. O‘tgan seshanba shunchalik band bo‘ldiki, tushlik qilish uchun faqat soat to‘rtda to‘xtadim! Men bilan birga yana ikki yangi xodim ish boshladi, ikkalasi ham Samarqanddan. Hech birimiz turizm haqida ko‘p narsa bilmasdik, lekin tez o‘rganyapmiz. Tezroq yoz! Dilnoza",
        },
      },
    ],
    quiz: [
      {
        id: "b1-patterns-rev-q1", kind: "mc", instr: CHOOSE,
        prompt: "I'll never forget ___ the sea for the first time.",
        options: ["seeing", "to see", "see"], answer: 0,
        hint: { en: "A memory.", ru: "Воспоминание.", uz: "Xotira." },
        why: { en: "never forget + -ing = a strong memory.", ru: "never forget + -ing = яркое воспоминание.", uz: "never forget + -ing = yorqin xotira." },
      },
      {
        id: "b1-patterns-rev-q2", kind: "mc", instr: CHOOSE,
        prompt: "The museum doesn't allow visitors ___ photos.",
        options: ["to take", "take", "taking"], answer: 0,
        hint: { en: "allow + person + ?", ru: "allow + человек + ?", uz: "allow + shaxs + ?" },
        why: { en: "allow + object + to + verb.", ru: "allow + дополнение + to + глагол.", uz: "allow + to‘ldiruvchi + to + fe’l." },
      },
      {
        id: "b1-patterns-rev-q3", kind: "fill", instr: ONE_WORD,
        prompt: "We had ___ terrible weather that the flight was cancelled.",
        answer: ["such"],
        tr: { ru: "Погода была такой ужасной, что рейс отменили.", uz: "Ob-havo shunchalik yomon ediki, reys bekor qilindi." },
        hint: { en: "adjective + uncountable noun.", ru: "прилагательное + неисчисляемое.", uz: "sifat + sanalmaydigan ot." },
        why: { en: "such + adjective + uncountable noun (no a): such terrible weather.", ru: "such + прилагательное + неисчисляемое (без a): such terrible weather.", uz: "such + sifat + sanalmaydigan ot (a siz): such terrible weather." },
      },
      {
        id: "b1-patterns-rev-q4", kind: "fix", instr: FIX,
        sentence: "Neither Aziz or Timur was at home.", at: 2, answer: ["nor"],
        hint: { en: "neither… ?", ru: "neither… ?", uz: "neither… ?" },
        why: { en: "neither… nor: Neither Aziz nor Timur was at home.", ru: "neither… nor: Neither Aziz nor Timur was at home.", uz: "neither… nor: Neither Aziz nor Timur was at home." },
      },
      {
        id: "b1-patterns-rev-q5", kind: "mc", instr: CHOOSE,
        prompt: "My laptop is very slow. — Have you tried ___ it?",
        options: ["restarting", "to restart", "restart"], answer: 0,
        hint: { en: "A possible solution to test.", ru: "Возможное решение, которое стоит проверить.", uz: "Sinab ko‘rish mumkin bo‘lgan yechim." },
        why: { en: "try + -ing = an experiment: Have you tried restarting it?", ru: "try + -ing = эксперимент: Have you tried restarting it?", uz: "try + -ing = tajriba: Have you tried restarting it?" },
      },
    ],
  },
];
