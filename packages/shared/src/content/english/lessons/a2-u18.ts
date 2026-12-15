/* English Academy · unit a2-u18 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

const MATCH: L3 = { en: "Match the two parts.", ru: "Соедините пары.", uz: "Juftliklarni moslang." };
const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const CHOOSE_SENT: L3 = { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." };
const REPLY: L3 = { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng mos javobni tanlang." };
const READ_Q: L3 = { en: "Read the texts again and choose the answer.", ru: "Прочитайте тексты ещё раз и выберите ответ.", uz: "Matnlarni yana o‘qing va javobni tanlang." };
const READ_FILL: L3 = { en: "Find the answer in the text and write it.", ru: "Найдите ответ в тексте и впишите его.", uz: "Javobni matndan toping va yozing." };
const WORDS: L3 = { en: "Write the missing word or words.", ru: "Впишите пропущенное слово или слова.", uz: "Tushib qolgan so‘z yoki so‘zlarni yozing." };

export const LESSONS: ELesson[] = [
  {
    id: "a2-phone-msg", level: "a2", unit: "a2-u18", title: "Listening: phone messages",
    mins: 15, skills: ["listening", "vocabulary", "writing"],
    goal: {
      en: "You will be able to understand phone and voicemail messages (a friend changing plans, a delivery company, a clinic) and take down the important information: who called, why, names, phone numbers, times and what you need to do.",
      ru: "Вы научитесь понимать сообщения по телефону и на автоответчике (друг меняет планы, служба доставки, клиника) и записывать главное: кто звонил, зачем, имена, номера телефонов, время и что нужно сделать.",
      uz: "Siz telefon va ovozli pochta xabarlarini (do‘st rejani o‘zgartiradi, yetkazib berish xizmati, klinika) tushunishni va asosiy ma’lumotni yozib olishni o‘rganasiz: kim qo‘ng‘iroq qildi, nima uchun, ismlar, telefon raqamlari, vaqt va nima qilish kerakligi.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Strategy: take down a message", ru: "Стратегия: как записать сообщение", uz: "Strategiya: xabarni qanday yozib olish kerak" },
        body: {
          en: "A phone message is short, and you usually hear it only once or twice. You don't need every word. Before you listen, prepare four questions: Who is calling? Why? What do I need to do? Which number or time? Write only key words, not full sentences: Anna – dinner Fri – 7:30 not 6 – call back 90 447 1283. In English, phone numbers are read digit by digit, and people pause between groups of numbers.",
          ru: "Телефонное сообщение короткое, и обычно его слышишь один-два раза. Не нужно понимать каждое слово. Перед прослушиванием приготовьте четыре вопроса: Кто звонит? Зачем? Что мне нужно сделать? Какой номер или какое время? Записывайте только ключевые слова, а не целые предложения: Anna – dinner Fri – 7:30 not 6 – call back 90 447 1283. По-английски номера телефонов читают по одной цифре, с паузами между группами цифр.",
          uz: "Telefon xabari qisqa bo‘ladi va odatda uni bir-ikki marta eshitasiz. Har bir so‘zni tushunish shart emas. Tinglashdan oldin to‘rtta savol tayyorlang: Kim qo‘ng‘iroq qilyapti? Nima uchun? Men nima qilishim kerak? Qaysi raqam yoki qaysi vaqt? To‘liq gaplarni emas, faqat kalit so‘zlarni yozing: Anna – dinner Fri – 7:30 not 6 – call back 90 447 1283. Ingliz tilida telefon raqamlari bittadan raqam qilib o‘qiladi, raqam guruhlari orasida pauza qilinadi.",
        },
        rules: [
          { en: "Who? → Hi, it's… / This is… · Why? → I'm calling about… · What to do? → Can you call me back? · Number / time? → My number is… / at half past seven.", ru: "Кто? → Hi, it's… / This is… · Зачем? → I'm calling about… · Что сделать? → Can you call me back? · Номер / время? → My number is… / at half past seven.", uz: "Kim? → Hi, it's… / This is… · Nima uchun? → I'm calling about… · Nima qilish kerak? → Can you call me back? · Raqam / vaqt? → My number is… / at half past seven." },
          { en: "0 in a phone number = oh (or zero). Two same digits = double: 447 = four double four seven, or four four seven.", ru: "0 в номере телефона читают oh (или zero). Две одинаковые цифры подряд — double: 447 = four double four seven или four four seven.", uz: "Telefon raqamidagi 0 oh (yoki zero) deb o‘qiladi. Ketma-ket ikki bir xil raqam — double: 447 = four double four seven yoki four four seven." },
          { en: "Names are often spelled: That's Baker, B-A-K-E-R. Write the letters as you hear them.", ru: "Имена часто произносят по буквам: That's Baker, B-A-K-E-R. Записывайте буквы сразу, как слышите.", uz: "Ismlar ko‘pincha harfma-harf aytiladi: That's Baker, B-A-K-E-R. Harflarni eshitishingiz bilan yozing." },
          { en: "Listen for correction words: not, instead, the new time is… The second time or number is usually the important one.", ru: "Слушайте слова-поправки: not, instead, the new time is… Важным обычно бывает второе время или число.", uz: "Tuzatish so‘zlariga quloq soling: not, instead, the new time is… Odatda ikkinchi vaqt yoki raqam muhim bo‘ladi." },
        ],
        pattern: "Who? → Why? → What to do? → Number / time?",
      },
      {
        t: "explain",
        head: { en: "Phrases in phone messages", ru: "Фразы в телефонных сообщениях", uz: "Telefon xabarlaridagi iboralar" },
        body: {
          en: "Messages have a clear order: greeting and name, the reason, the details, what to do, goodbye. Friends say Hi, it's Anna. Companies say Hello, this is a message for… from…. To change plans, people use I'm afraid I can't make it (= I can't come) and Can we make it… instead? A delivery message usually says what happened in the past simple (We tried to deliver…, there was nobody at home) and what will happen next with will (We'll try again tomorrow). Note: on the phone we say It's Anna or This is Anna, not I am Anna.",
          ru: "У сообщения чёткий порядок: приветствие и имя, причина звонка, детали, что нужно сделать, прощание. Друзья говорят Hi, it's Anna. Компании — Hello, this is a message for… from…. Чтобы изменить планы, говорят I'm afraid I can't make it (= не смогу прийти) и Can we make it… instead? (= давай лучше в…). Служба доставки обычно сообщает, что случилось, в Past Simple (We tried to deliver…, there was nobody at home), а что будет дальше — с will (We'll try again tomorrow). Важно: по телефону говорят It's Anna или This is Anna, а не I am Anna.",
          uz: "Xabarning aniq tartibi bor: salom va ism, qo‘ng‘iroq sababi, tafsilotlar, nima qilish kerakligi, xayrlashuv. Do‘stlar Hi, it's Anna deydi. Kompaniyalar — Hello, this is a message for… from…. Rejani o‘zgartirish uchun I'm afraid I can't make it (= kela olmayman) va Can we make it… instead? (= …ga o‘tkazsak bo‘ladimi?) deyiladi. Yetkazib berish xabari nima bo‘lganini Past Simple da (We tried to deliver…, there was nobody at home), keyin nima bo‘lishini will bilan aytadi (We'll try again tomorrow). Diqqat: telefonda I am Anna emas, It's Anna yoki This is Anna deyiladi.",
        },
        rules: [
          { en: "Start: Hi, it's Dilnoza. · Hello, this is Olga from the dental clinic. · This is a message for Mr Baker.", ru: "Начало: Hi, it's Dilnoza. · Hello, this is Olga from the dental clinic. · This is a message for Mr Baker.", uz: "Boshlanish: Hi, it's Dilnoza. · Hello, this is Olga from the dental clinic. · This is a message for Mr Baker." },
          { en: "Reason: I'm calling about Friday. · I'm afraid I can't make it. · Can we make it seven instead?", ru: "Причина: I'm calling about Friday. · I'm afraid I can't make it. · Can we make it seven instead?", uz: "Sabab: I'm calling about Friday. · I'm afraid I can't make it. · Can we make it seven instead?" },
          { en: "Action: Can you call me back? · Please call us on 233 8050. · You can collect it from our office.", ru: "Действие: Can you call me back? · Please call us on 233 8050. · You can collect it from our office.", uz: "Harakat: Can you call me back? · Please call us on 233 8050. · You can collect it from our office." },
          { en: "Prepositions: call me ON this number · BETWEEN two AND five · nobody AT home · I'll be there IN twenty minutes.", ru: "Предлоги: call me ON this number · BETWEEN two AND five · nobody AT home · I'll be there IN twenty minutes (через двадцать минут).", uz: "Predloglar: call me ON this number · BETWEEN two AND five · nobody AT home · I'll be there IN twenty minutes (yigirma daqiqadan keyin)." },
        ],
        pattern: "Hi, it's… · I'm calling about… · Can you call me back on…? · Speak soon!",
      },
      {
        t: "examples",
        items: [
          { en: "Hi Timur, it's Anna. I'm calling about dinner on Friday.", tr: { ru: "Привет, Тимур, это Анна. Звоню насчёт ужина в пятницу.", uz: "Salom, Temur, bu Anna. Juma kungi kechki ovqat haqida qo‘ng‘iroq qilyapman." }, hl: "I'm calling about", note: { en: "about = the topic of your call. Not for: I'm calling for dinner.", ru: "about = тема звонка. Не for: I'm calling for dinner — ошибка.", uz: "about = qo‘ng‘iroq mavzusi. for emas: I'm calling for dinner — xato." } },
          { en: "I'm afraid I can't make it at six.", tr: { ru: "Боюсь, в шесть я не смогу.", uz: "Afsuski, oltida kela olmayman." }, hl: "can't make it" },
          { en: "Can we make it half past seven instead?", tr: { ru: "Давай лучше в половине восьмого?", uz: "Uni yetti yarimga o‘tkazsak bo‘ladimi?" }, hl: "instead" },
          { en: "Can you call me back when you get this message?", tr: { ru: "Перезвони мне, когда получишь это сообщение.", uz: "Bu xabarni olganingda menga qayta qo‘ng‘iroq qila olasanmi?" }, hl: "call me back", note: { en: "call me back, not call to me back: no to after call.", ru: "call me back, а не call to me back: после call нет to.", uz: "call to me back emas, call me back: call dan keyin to yo‘q." } },
          { en: "My number is nine oh, four four seven, one two eight three.", tr: { ru: "Мой номер: 90 447 12 83.", uz: "Mening raqamim: 90 447 12 83." }, hl: "nine oh" },
          { en: "This is a message for Madina Yusupova from Express Post.", tr: { ru: "Это сообщение для Мадины Юсуповой от службы Express Post.", uz: "Bu Express Post xizmatidan Madina Yusupova uchun xabar." }, hl: "a message for" },
          { en: "We tried to deliver your parcel, but there was nobody at home.", tr: { ru: "Мы пытались доставить вашу посылку, но никого не было дома.", uz: "Posilkangizni yetkazib berishga urindik, lekin uyda hech kim yo‘q edi." }, hl: "tried to deliver" },
          { en: "We'll try again tomorrow between two and five.", tr: { ru: "Мы попробуем ещё раз завтра с двух до пяти.", uz: "Ertaga soat ikkidan beshgacha yana urinib ko‘ramiz." }, hl: "between two and five" },
          { en: "You can collect it from our office on Amir Temur Street.", tr: { ru: "Вы можете забрать её в нашем офисе на улице Амира Темура.", uz: "Uni Amir Temur ko‘chasidagi ofisimizdan olib ketishingiz mumkin." }, hl: "collect it" },
          { en: "Your appointment is on Thursday at nine forty-five, not ten fifteen.", tr: { ru: "Ваш приём в четверг в 9:45, а не в 10:15.", uz: "Qabulingiz payshanba kuni soat 9:45 da, 10:15 da emas." }, hl: "not ten fifteen", note: { en: "Listen for not: the first time is the right one, the second is wrong.", ru: "Слушайте not: правильное время — первое, а после not идёт неверное.", uz: "not ga quloq soling: to‘g‘ri vaqt birinchisi, not dan keyingisi noto‘g‘ri." } },
          { en: "Sorry, my bus is stuck in traffic. I'll be there in twenty minutes.", tr: { ru: "Извини, мой автобус застрял в пробке. Буду через двадцать минут.", uz: "Kechirasan, avtobusim tirbandlikda qolib ketdi. Yigirma daqiqadan keyin yetib boraman." }, hl: "in twenty minutes" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "voicemail", ipa: "/ˈvɔɪs.meɪl/", pos: "noun", def: { en: "a spoken message that you leave on someone's phone when they don't answer", ru: "голосовое сообщение, которое оставляют на телефоне, если человек не отвечает", uz: "odam javob bermaganda uning telefoniga qoldiriladigan ovozli xabar" }, tr: { ru: "голосовая почта", uz: "ovozli pochta" }, ex: "I listened to my voicemail after the lesson.", exTr: { ru: "После урока я прослушал голосовую почту.", uz: "Darsdan keyin ovozli pochtamni tingladim." } },
          { w: "leave a message", ipa: "/ˌliːv ə ˈmes.ɪdʒ/", pos: "phrase", def: { en: "to say or write information for someone who is not there", ru: "оставить информацию для человека, которого сейчас нет", uz: "hozir yo‘q odam uchun ma’lumot qoldirish" }, tr: { ru: "оставить сообщение", uz: "xabar qoldirmoq" }, ex: "Please leave a message after the beep.", exTr: { ru: "Пожалуйста, оставьте сообщение после сигнала.", uz: "Iltimos, signaldan keyin xabar qoldiring." } },
          { w: "call back", ipa: "/ˌkɔːl ˈbæk/", pos: "phrasal verb", def: { en: "to phone someone again, or to phone someone who called you", ru: "перезвонить: позвонить снова или тому, кто вам звонил", uz: "qayta qo‘ng‘iroq qilmoq: sizga qo‘ng‘iroq qilgan odamga telefon qilmoq" }, tr: { ru: "перезвонить", uz: "qayta qo‘ng‘iroq qilmoq" }, ex: "Can you call me back after six?", exTr: { ru: "Можешь перезвонить мне после шести?", uz: "Oltidan keyin menga qayta qo‘ng‘iroq qila olasanmi?" } },
          { w: "make it", ipa: "/ˈmeɪk ɪt/", pos: "phrase", def: { en: "1) to be able to come; 2) to choose a time: Let's make it seven.", ru: "1) суметь прийти; 2) назначить время: Let's make it seven — давай в семь.", uz: "1) kela olmoq; 2) vaqt belgilamoq: Let's make it seven — yettida qilaylik." }, tr: { ru: "успеть, прийти; договориться на", uz: "kela olmoq; belgilamoq" }, ex: "Sorry, I can't make it tonight.", exTr: { ru: "Извини, сегодня вечером я не смогу.", uz: "Kechirasan, bugun kechqurun kela olmayman." } },
          { w: "instead", ipa: "/ɪnˈsted/", pos: "adverb", def: { en: "in the place of another thing or time", ru: "вместо этого, взамен", uz: "uning o‘rniga" }, tr: { ru: "вместо (этого)", uz: "o‘rniga" }, ex: "Let's meet on Sunday instead.", exTr: { ru: "Давай лучше встретимся в воскресенье.", uz: "Yaxshisi, yakshanba kuni uchrashaylik." } },
          { w: "I'm afraid", ipa: "/aɪm əˈfreɪd/", pos: "phrase", def: { en: "a polite way to start bad news; it does not mean fear here", ru: "вежливое начало плохой новости («к сожалению»); здесь это не страх", uz: "yomon xabarni muloyim boshlash usuli («afsuski»); bu yerda qo‘rquv ma’nosida emas" }, tr: { ru: "боюсь, что; к сожалению", uz: "afsuski" }, ex: "I'm afraid the doctor is busy today.", exTr: { ru: "К сожалению, врач сегодня занят.", uz: "Afsuski, shifokor bugun band." } },
          { w: "parcel", ipa: "/ˈpɑː.səl/", pos: "noun", def: { en: "a box or package that you send or receive by post", ru: "коробка или пакет, которые отправляют или получают по почте", uz: "pochta orqali yuboriladigan yoki olinadigan quti yoki o‘ram" }, tr: { ru: "посылка", uz: "posilka" }, ex: "A parcel from my aunt arrived today.", exTr: { ru: "Сегодня пришла посылка от тёти.", uz: "Bugun xolamdan posilka keldi." } },
          { w: "deliver", ipa: "/dɪˈlɪv.ə/", pos: "verb", def: { en: "to take something to a person's home or office", ru: "привезти что-то человеку домой или в офис", uz: "biror narsani odamning uyiga yoki ofisiga olib bormoq" }, tr: { ru: "доставлять", uz: "yetkazib bermoq" }, ex: "They deliver pizza until midnight.", exTr: { ru: "Они доставляют пиццу до полуночи.", uz: "Ular yarim tungacha pitsa yetkazib berishadi." } },
          { w: "collect", ipa: "/kəˈlekt/", pos: "verb", def: { en: "to go to a place and take something that is waiting for you", ru: "прийти куда-то и забрать то, что вас ждёт", uz: "biror joyga borib, sizni kutayotgan narsani olib ketmoq" }, tr: { ru: "забрать", uz: "olib ketmoq" }, ex: "I collected my passport from the office.", exTr: { ru: "Я забрал паспорт в офисе.", uz: "Pasportimni ofisdan olib ketdim." } },
          { w: "available", ipa: "/əˈveɪ.lə.bəl/", pos: "adjective", def: { en: "free to do something or to meet someone; ready to use", ru: "свободный, доступный; может встретиться или сделать что-то", uz: "bo‘sh, mavjud; biror ish qilishga yoki uchrashishga imkoni bor" }, tr: { ru: "свободен, доступен", uz: "bo‘sh, mavjud" }, ex: "Are you available on Monday morning?", exTr: { ru: "Ты свободен в понедельник утром?", uz: "Dushanba kuni ertalab bo‘shmisan?" } },
          { w: "appointment", ipa: "/əˈpɔɪnt.mənt/", pos: "noun", def: { en: "a time that you arrange to see a doctor, dentist or other person", ru: "назначенное время встречи с врачом, стоматологом и т. п.", uz: "shifokor, tish doktori yoki boshqa odam bilan belgilangan uchrashuv vaqti" }, tr: { ru: "приём, запись", uz: "qabul, uchrashuv" }, ex: "I've got a dentist appointment at ten.", exTr: { ru: "У меня запись к стоматологу на десять.", uz: "Soat o‘nda tish doktorida qabulim bor." } },
          { w: "reference number", ipa: "/ˈref.ər.əns ˌnʌm.bə/", pos: "noun", def: { en: "a number that a company gives you so they can find your order", ru: "номер, который дают в компании, чтобы найти ваш заказ", uz: "kompaniya buyurtmangizni topishi uchun beradigan raqam" }, tr: { ru: "номер заказа", uz: "buyurtma raqami" }, ex: "Please tell me your reference number.", exTr: { ru: "Пожалуйста, назовите номер заказа.", uz: "Iltimos, buyurtma raqamingizni ayting." } },
          { w: "stuck in traffic", ipa: "/ˌstʌk ɪn ˈtræf.ɪk/", pos: "phrase", def: { en: "not able to move because there are too many cars on the road", ru: "не можешь ехать, потому что на дороге слишком много машин", uz: "yo‘lda mashina juda ko‘p bo‘lgani uchun yurolmaslik" }, tr: { ru: "застрять в пробке", uz: "tirbandlikda qolmoq" }, ex: "Sorry I'm late. I was stuck in traffic.", exTr: { ru: "Извини за опоздание. Я застрял в пробке.", uz: "Kechikkanim uchun uzr. Tirbandlikda qolib ketdim." } },
        ],
      },
      {
        t: "listen",
        title: "Four phone messages",
        intro: {
          en: "You will hear four voicemail messages: Anna to her friend Timur, a delivery company, a dental clinic and Dilnoza to her friend Aziz. First listen for who is calling and why. Then listen again and take down numbers and times. Don't open the transcript before the exercises.",
          ru: "Вы услышите четыре голосовых сообщения: Анна — другу Тимуру, служба доставки, стоматологическая клиника и Дилноза — другу Азизу. Сначала слушайте, кто звонит и зачем. Потом прослушайте ещё раз и запишите номера и время. Не открывайте текст до выполнения упражнений.",
          uz: "Siz to‘rtta ovozli xabarni eshitasiz: Anna do‘sti Temurga, yetkazib berish xizmati, tish klinikasi va Dilnoza do‘sti Azizga. Avval kim va nima uchun qo‘ng‘iroq qilayotganini tinglang. Keyin yana tinglab, raqam va vaqtlarni yozib oling. Mashqlardan oldin matnni ochmang.",
        },
        lines: [
          { who: "Anna", voice: "f", text: "Hi Timur, it's Anna. I'm calling about dinner on Friday. I'm afraid I can't make it at six, because I have to work late. Can we make it half past seven instead? We could still meet at the Italian restaurant on Navoi Street. Can you call me back when you get this message? My number is nine oh, four four seven, one two eight three. Speak soon. Bye!", tr: { ru: "Привет, Тимур, это Анна. Звоню насчёт ужина в пятницу. Боюсь, в шесть я не смогу, потому что мне нужно задержаться на работе. Давай лучше в половине восьмого? Можем всё равно встретиться в итальянском ресторане на улице Навои. Перезвони мне, когда получишь это сообщение. Мой номер: 90 447 12 83. До связи. Пока!", uz: "Salom, Temur, bu Anna. Juma kungi kechki ovqat haqida qo‘ng‘iroq qilyapman. Afsuski, oltida kela olmayman, chunki ishda kech qolishim kerak. Yetti yarimga o‘tkazsak bo‘ladimi? Baribir Navoiy ko‘chasidagi italyan restoranida uchrashishimiz mumkin. Bu xabarni olganingda menga qayta qo‘ng‘iroq qil. Raqamim: 90 447 12 83. Gaplashamiz. Xayr!" } },
          { who: "Express Post", voice: "m", text: "Hello, this is a message for Madina Yusupova from Express Post. We tried to deliver your parcel at eleven fifteen this morning, but there was nobody at home. We'll try again tomorrow between two and five pm. If you are not available, you can collect it from our office on Amir Temur Street. Please bring your passport and your reference number: four seven nine two. Thank you.", tr: { ru: "Здравствуйте, это сообщение для Мадины Юсуповой от службы Express Post. Мы пытались доставить вашу посылку сегодня в 11:15, но никого не было дома. Мы попробуем ещё раз завтра с двух до пяти часов дня. Если вас не будет, вы можете забрать её в нашем офисе на улице Амира Темура. Пожалуйста, возьмите паспорт и номер заказа: 4792. Спасибо.", uz: "Assalomu alaykum, bu Express Post xizmatidan Madina Yusupova uchun xabar. Bugun ertalab soat 11:15 da posilkangizni yetkazib berishga urindik, lekin uyda hech kim yo‘q edi. Ertaga soat 14:00 dan 17:00 gacha yana urinib ko‘ramiz. Agar uyda bo‘lmasangiz, uni Amir Temur ko‘chasidagi ofisimizdan olib ketishingiz mumkin. Iltimos, pasportingiz va buyurtma raqamingizni olib keling: 4792. Rahmat." } },
          { who: "Dental clinic", voice: "f2", text: "Good afternoon, this is Olga from the Smile Dental Clinic. This is a message for Mr Tom Baker. That's Baker, B-A-K-E-R. Your appointment is on Thursday at nine forty-five, not ten fifteen. If this time is not good for you, please call us on two three three, eight oh five oh. Thank you, goodbye.", tr: { ru: "Добрый день, это Ольга из стоматологической клиники Smile. Сообщение для господина Тома Бейкера, Baker: B-A-K-E-R. Ваш приём в четверг в 9:45, а не в 10:15. Если это время вам не подходит, пожалуйста, позвоните нам по номеру 233 80 50. Спасибо, до свидания.", uz: "Xayrli kun, bu Smile tish klinikasidan Olga. Bu janob Tom Beyker uchun xabar, Baker: B-A-K-E-R. Qabulingiz payshanba kuni soat 9:45 da, 10:15 da emas. Agar bu vaqt sizga to‘g‘ri kelmasa, iltimos, 233 80 50 raqamiga qo‘ng‘iroq qiling. Rahmat, xayr." } },
          { who: "Dilnoza", voice: "f", text: "Hey Aziz, it's Dilnoza. Sorry, I'm going to be late. My bus is stuck in traffic. I'll be there in twenty minutes. Can you buy the tickets for the film? I'll pay you back at the cinema. See you soon!", tr: { ru: "Привет, Азиз, это Дилноза. Извини, я опоздаю. Мой автобус застрял в пробке. Буду через двадцать минут. Можешь купить билеты на фильм? Я верну тебе деньги в кинотеатре. До встречи!", uz: "Salom, Aziz, bu Dilnoza. Kechirasan, kechikaman. Avtobusim tirbandlikda qolib ketdi. Yigirma daqiqadan keyin yetib boraman. Film uchun chiptalarni olib qo‘ya olasanmi? Pulini kinoteatrda qaytaraman. Ko‘rishguncha!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Hello, I am Anna. Can I speak to Timur?", right: "Hello, it's Anna. Can I speak to Timur?",
            why: { en: "On the phone we say It's Anna or This is Anna, not I am Anna.", ru: "По телефону говорят It's Anna или This is Anna, а не I am Anna.", uz: "Telefonda I am Anna emas, It's Anna yoki This is Anna deyiladi." },
          },
          {
            wrong: "Please call to me back.", right: "Please call me back.",
            why: { en: "call + person, no to: call me, call your mum. Russian «позвони мне» and Uzbek «menga qo‘ng‘iroq qil» make people add to.", ru: "call + человек без to: call me, call your mum. Русское «позвонить кому» подталкивает добавить to.", uz: "call + odam, to siz: call me, call your mum. O‘zbekcha «menga qo‘ng‘iroq qil» to qo‘shishga undaydi." },
          },
          {
            wrong: "I'm calling for the dinner on Friday.", right: "I'm calling about the dinner on Friday.",
            why: { en: "The topic of a call is about: I'm calling about…", ru: "Тема звонка вводится словом about: I'm calling about… («звоню насчёт…»).", uz: "Qo‘ng‘iroq mavzusi about bilan aytiladi: I'm calling about… («…haqida qo‘ng‘iroq qilyapman»)." },
          },
          {
            wrong: "I can't to come at six.", right: "I can't come at six.",
            why: { en: "After can / can't use the verb without to.", ru: "После can / can't глагол идёт без to.", uz: "can / can't dan keyin fe’l to siz keladi." },
          },
          {
            wrong: "We'll try again between two till five.", right: "We'll try again between two and five.",
            why: { en: "between … and … · from … till/to …. Don't mix them.", ru: "between … and … или from … till/to …. Не смешивайте.", uz: "between … and … yoki from … till/to …. Ularni aralashtirmang." },
          },
          {
            wrong: "There was nobody in home.", right: "There was nobody at home.",
            why: { en: "at home, not in home: «дома» = at home.", ru: "«Дома» = at home, а не in home.", uz: "«Uyda» = at home, in home emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e1", kind: "listen", instr: LISTEN,
          say: "Hi Timur, it's Anna. I'm calling about dinner on Friday.",
          prompt: "Why is Anna calling?",
          options: ["about dinner on Friday", "about lunch on Friday", "about a film on Saturday"], answer: 0,
          hint: { en: "Listen for the words after I'm calling about.", ru: "Слушайте слова после I'm calling about.", uz: "I'm calling about dan keyingi so‘zlarni tinglang." },
          why: { en: "I'm calling about dinner on Friday.", ru: "I'm calling about dinner on Friday — насчёт ужина в пятницу.", uz: "I'm calling about dinner on Friday — juma kungi kechki ovqat haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e2", kind: "listen", instr: LISTEN,
          say: "I'm afraid I can't make it at six, because I have to work late. Can we make it half past seven instead?",
          prompt: "What time does Anna want to meet now?",
          options: ["6:00", "6:30", "7:30"], answer: 2,
          wrong: { 0: { en: "Six is the old time. Listen for instead.", ru: "Шесть — это старое время. Слушайте instead.", uz: "Olti — eski vaqt. instead so‘ziga quloq soling." } },
          hint: { en: "The new time comes before instead.", ru: "Новое время стоит перед instead.", uz: "Yangi vaqt instead dan oldin keladi." },
          why: { en: "half past seven instead = 7:30, not 6:00.", ru: "half past seven instead — в 7:30, а не в 6:00.", uz: "half past seven instead — 6:00 emas, 7:30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e3", kind: "listen", instr: LISTEN,
          say: "My number is nine oh, four four seven, one two eight three.",
          prompt: "Write down Anna's number. Which is it?",
          options: ["90 447 1283", "90 474 1283", "90 447 1238"], answer: 0,
          hint: { en: "Oh = 0. Listen to each group of numbers.", ru: "Oh = 0. Слушайте каждую группу цифр.", uz: "Oh = 0. Har bir raqamlar guruhini tinglang." },
          why: { en: "nine oh = 90, four four seven = 447, one two eight three = 1283.", ru: "nine oh = 90, four four seven = 447, one two eight three = 1283.", uz: "nine oh = 90, four four seven = 447, one two eight three = 1283." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e4", kind: "listen", instr: LISTEN,
          say: "We tried to deliver your parcel at eleven fifteen this morning, but there was nobody at home.",
          prompt: "Why didn't Madina get her parcel?",
          options: ["Nobody was at home.", "The address was wrong.", "The parcel was too big."], answer: 0,
          hint: { en: "Listen to the part after but.", ru: "Слушайте часть после but.", uz: "but dan keyingi qismni tinglang." },
          why: { en: "…but there was nobody at home.", ru: "…but there was nobody at home — никого не было дома.", uz: "…but there was nobody at home — uyda hech kim yo‘q edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e5", kind: "listen", instr: LISTEN,
          say: "We'll try again tomorrow between two and five pm.",
          prompt: "When will Express Post try again?",
          options: ["today, 2–5 pm", "tomorrow, 2–5 pm", "tomorrow, 11:15 am"], answer: 1,
          wrong: { 2: { en: "11:15 was the first time, this morning.", ru: "11:15 — это первая попытка, сегодня утром.", uz: "11:15 — birinchi urinish, bugun ertalab edi." } },
          hint: { en: "Two pieces of information: the day and the times.", ru: "Две детали: день и время.", uz: "Ikki ma’lumot: kun va vaqt." },
          why: { en: "tomorrow between two and five pm.", ru: "tomorrow between two and five pm — завтра с 14:00 до 17:00.", uz: "tomorrow between two and five pm — ertaga 14:00 dan 17:00 gacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e6", kind: "listen", instr: LISTEN,
          say: "Please bring your passport and your reference number: four seven nine two.",
          prompt: "What must Madina bring to the office?",
          options: ["her passport and the number 4792", "her phone and the number 4792", "her passport and the number 4729"], answer: 0,
          wrong: { 2: { en: "Listen to the order of the last two numbers: nine two.", ru: "Обратите внимание на порядок последних цифр: nine two.", uz: "Oxirgi ikki raqam tartibiga e’tibor bering: nine two." } },
          hint: { en: "A document and a number.", ru: "Документ и номер.", uz: "Hujjat va raqam." },
          why: { en: "passport + reference number four seven nine two = 4792.", ru: "Паспорт и номер заказа four seven nine two = 4792.", uz: "Pasport va buyurtma raqami four seven nine two = 4792." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e7", kind: "listen", instr: LISTEN,
          say: "This is a message for Mr Tom Baker. Your appointment is on Thursday at nine forty-five, not ten fifteen.",
          prompt: "When is Mr Baker's appointment?",
          options: ["Thursday, 9:45", "Thursday, 10:15", "Tuesday, 9:45"], answer: 0,
          wrong: { 1: { en: "Ten fifteen comes after not: it is the wrong time.", ru: "Ten fifteen стоит после not — это неверное время.", uz: "Ten fifteen not dan keyin keladi — bu noto‘g‘ri vaqt." } },
          hint: { en: "Listen for not.", ru: "Слушайте слово not.", uz: "not so‘ziga quloq soling." },
          why: { en: "on Thursday at nine forty-five, not ten fifteen → 9:45.", ru: "on Thursday at nine forty-five, not ten fifteen → четверг, 9:45.", uz: "on Thursday at nine forty-five, not ten fifteen → payshanba, 9:45." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e8", kind: "listen", instr: LISTEN,
          say: "If this time is not good for you, please call us on two three three, eight oh five oh.",
          prompt: "What is the clinic's number?",
          options: ["233 8050", "233 8505", "223 8050"], answer: 0,
          hint: { en: "Oh = 0. Write each digit as you hear it.", ru: "Oh = 0. Записывайте каждую цифру сразу.", uz: "Oh = 0. Har bir raqamni eshitishingiz bilan yozing." },
          why: { en: "two three three = 233, eight oh five oh = 8050.", ru: "two three three = 233, eight oh five oh = 8050.", uz: "two three three = 233, eight oh five oh = 8050." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e9", kind: "listen", instr: LISTEN,
          say: "Hey Aziz, it's Dilnoza. Sorry, I'm going to be late. My bus is stuck in traffic. I'll be there in twenty minutes. Can you buy the tickets for the film?",
          prompt: "What does Dilnoza ask Aziz to do?",
          options: ["buy the tickets", "wait at the bus stop", "call her back"], answer: 0,
          hint: { en: "Listen for the question Can you…?", ru: "Слушайте вопрос Can you…?", uz: "Can you…? savoliga quloq soling." },
          why: { en: "Can you buy the tickets for the film?", ru: "Can you buy the tickets for the film? — купить билеты.", uz: "Can you buy the tickets for the film? — chiptalarni olish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e10", kind: "match", instr: MATCH,
          pairs: [
            { en: "call back", m: { en: "phone someone again", ru: "перезвонить", uz: "qayta qo‘ng‘iroq qilmoq" } },
            { en: "I can't make it", m: { en: "I can't come", ru: "я не смогу прийти", uz: "kela olmayman" } },
            { en: "instead", m: { en: "in the place of another thing", ru: "вместо этого", uz: "o‘rniga" } },
            { en: "collect", m: { en: "go and take something that is waiting", ru: "забрать", uz: "borib olib ketmoq" } },
            { en: "available", m: { en: "free, not busy", ru: "свободен, не занят", uz: "bo‘sh, band emas" } },
            { en: "I'm afraid", m: { en: "sorry, but (bad news)", ru: "к сожалению", uz: "afsuski" } },
          ],
          hint: { en: "Think of the messages you heard.", ru: "Вспомните сообщения, которые вы слышали.", uz: "Eshitgan xabarlaringizni eslang." },
          why: { en: "call back — phone again; can't make it — can't come; instead — in its place; collect — go and take; available — free; I'm afraid — sorry, but.", ru: "call back — перезвонить; can't make it — не смогу; instead — вместо; collect — забрать; available — свободен; I'm afraid — к сожалению.", uz: "call back — qayta qo‘ng‘iroq; can't make it — kela olmayman; instead — o‘rniga; collect — olib ketmoq; available — bo‘sh; I'm afraid — afsuski." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e11", kind: "mc", instr: CHOOSE,
          prompt: "You hear: “This is Olga from the clinic…” Which question does this answer in your notes?",
          options: ["Who is calling?", "What do I need to do?", "What time is it?"], answer: 0,
          hint: { en: "This is… gives a name.", ru: "This is… называет имя.", uz: "This is… ismni aytadi." },
          why: { en: "This is Olga from the clinic → Who? Olga, clinic.", ru: "This is Olga from the clinic → Кто? Ольга из клиники.", uz: "This is Olga from the clinic → Kim? Klinikadan Olga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e12", kind: "fill", instr: ONE_WORD,
          prompt: "Could you call me ___ when you get this message?",
          answer: ["back"],
          tr: { ru: "Не мог бы ты перезвонить мне, когда получишь это сообщение?", uz: "Bu xabarni olganingda menga qayta qo‘ng‘iroq qila olasanmi?" },
          hint: { en: "call + me + ? = перезвонить / qayta qo‘ng‘iroq qilmoq", ru: "call + me + ? = перезвонить", uz: "call + me + ? = qayta qo‘ng‘iroq qilmoq" },
          why: { en: "call me back = phone me again.", ru: "call me back — перезвони мне.", uz: "call me back — menga qayta qo‘ng‘iroq qil." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e13", kind: "fill", instr: ONE_WORD,
          prompt: "I can't come on Friday. Can we make it Saturday ___?",
          answer: ["instead"],
          tr: { ru: "Я не могу в пятницу. Давай лучше в субботу?", uz: "Juma kuni kela olmayman. Shanbaga o‘tkazsak bo‘ladimi?" },
          hint: { en: "A word that means «вместо этого» / «o‘rniga».", ru: "Слово со значением «вместо этого».", uz: "«O‘rniga» ma’nosidagi so‘z." },
          why: { en: "Can we make it Saturday instead? — Saturday in the place of Friday.", ru: "Can we make it Saturday instead? — суббота вместо пятницы.", uz: "Can we make it Saturday instead? — juma o‘rniga shanba." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e14", kind: "fix", instr: FIX,
          sentence: "We will try again tomorrow between two or five.", at: 7, answer: ["and"],
          hint: { en: "between … ? …", ru: "between … ? …", uz: "between … ? …" },
          why: { en: "between two and five — between always goes with and.", ru: "between two and five — с between всегда and.", uz: "between two and five — between doim and bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e15", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "can", "you", "call", "me", "back?"],
          tr: { ru: "Во сколько ты можешь мне перезвонить?", uz: "Menga soat nechada qayta qo‘ng‘iroq qila olasan?" },
          hint: { en: "Question word + can + you + verb + me + back.", ru: "Вопросительное слово + can + you + глагол + me + back.", uz: "So‘roq so‘z + can + you + fe’l + me + back." },
          why: { en: "What time can you call me back? — the pronoun goes between call and back.", ru: "What time can you call me back? — местоимение стоит между call и back.", uz: "What time can you call me back? — olmosh call va back orasida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e16", kind: "dict", instr: DICT,
          say: "I'm calling about the dinner on Friday.",
          answer: ["I'm calling about the dinner on Friday.", "I am calling about the dinner on Friday."],
          hint: { en: "Present continuous + about.", ru: "Present Continuous + about.", uz: "Present Continuous + about." },
          why: { en: "I'm calling about the dinner on Friday.", ru: "I'm calling about the dinner on Friday. — Звоню насчёт ужина в пятницу.", uz: "I'm calling about the dinner on Friday. — Juma kungi kechki ovqat haqida qo‘ng‘iroq qilyapman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e17", kind: "dict", instr: DICT,
          say: "Can we make it half past seven instead?",
          answer: ["Can we make it half past seven instead?", "Can we make it 7:30 instead?", "Can we make it half past 7 instead?"],
          hint: { en: "Seven words. It's a question.", ru: "Семь слов. Это вопрос.", uz: "Yetti so‘z. Bu so‘roq gap." },
          why: { en: "Can we make it half past seven instead?", ru: "Can we make it half past seven instead? — Давай лучше в половине восьмого?", uz: "Can we make it half past seven instead? — Yetti yarimga o‘tkazsak bo‘ladimi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phone-msg-e18", kind: "dict", instr: DICT,
          say: "There was nobody at home this morning.",
          answer: ["There was nobody at home this morning."],
          hint: { en: "at home, not in home.", ru: "at home, а не in home.", uz: "in home emas, at home." },
          why: { en: "There was nobody at home this morning.", ru: "There was nobody at home this morning. — Сегодня утром никого не было дома.", uz: "There was nobody at home this morning. — Bugun ertalab uyda hech kim yo‘q edi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Leave a voicemail. You are Timur: read Timur's lines aloud as a message for Anna. Then leave a message for a friend with your own news, a new time and your number.",
          ru: "Оставьте голосовое сообщение. Вы — Тимур: прочитайте его реплики вслух как сообщение для Анны. Потом оставьте сообщение другу со своей новостью, новым временем и своим номером.",
          uz: "Ovozli xabar qoldiring. Siz — Temursiz: uning gaplarini Anna uchun xabar sifatida ovoz chiqarib o‘qing. Keyin do‘stingizga o‘z yangiligingiz, yangi vaqt va raqamingiz bilan xabar qoldiring.",
        },
        lines: [
          { who: "Voicemail", voice: "f2", text: "Hi, this is Anna. I can't answer the phone right now. Please leave a message after the beep.", tr: { ru: "Привет, это Анна. Я сейчас не могу ответить. Пожалуйста, оставьте сообщение после сигнала.", uz: "Salom, bu Anna. Hozir telefonga javob bera olmayman. Iltimos, signaldan keyin xabar qoldiring." } },
          { who: "Timur", voice: "m", text: "Hi Anna, it's Timur. I got your message about Friday.", tr: { ru: "Привет, Анна, это Тимур. Я получил твоё сообщение насчёт пятницы.", uz: "Salom, Anna, bu Temur. Juma haqidagi xabaringni oldim." } },
          { who: "Timur", voice: "m", text: "Half past seven is fine for me. See you at the Italian restaurant.", tr: { ru: "Половина восьмого мне подходит. Увидимся в итальянском ресторане.", uz: "Yetti yarim menga to‘g‘ri keladi. Italyan restoranida ko‘rishamiz." } },
          { who: "Timur", voice: "m", text: "If you're late again, just send me a text. My number is nine one, five oh two, three six six four.", tr: { ru: "Если снова задержишься, просто напиши мне. Мой номер: 91 502 36 64.", uz: "Yana kechiksang, shunchaki SMS yoz. Raqamim: 91 502 36 64." } },
          { who: "Timur", voice: "m", text: "Speak soon. Bye!", tr: { ru: "До связи. Пока!", uz: "Gaplashamiz. Xayr!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "You answered the phone for your brother Aziz. Write a note for him (50–70 words) about a message from his friend. Say who called, why, the new plan (day, time, place), the friend's phone number and what Aziz needs to do.",
          ru: "Вы ответили на звонок вместо брата Азиза. Напишите ему записку (50–70 слов) о сообщении от его друга. Укажите, кто звонил и зачем, новый план (день, время, место), номер телефона друга и что Азизу нужно сделать.",
          uz: "Akangiz Aziz o‘rniga telefonga javob berdingiz. Unga do‘stidan kelgan xabar haqida yozma eslatma qoldiring (50–70 so‘z). Kim va nima uchun qo‘ng‘iroq qilganini, yangi rejani (kun, vaqt, joy), do‘stining telefon raqamini va Aziz nima qilishi kerakligini yozing.",
        },
        tips: [
          { en: "Use the past simple for the call: Timur called… He said…", ru: "О звонке — в Past Simple: Timur called… He said…", uz: "Qo‘ng‘iroq haqida Past Simple da yozing: Timur called… He said…" },
          { en: "Write numbers clearly and check the time twice.", ru: "Пишите номера чётко и дважды проверьте время.", uz: "Raqamlarni aniq yozing va vaqtni ikki marta tekshiring." },
          { en: "End with the action: Please call him back before…", ru: "Закончите действием: Please call him back before…", uz: "Harakat bilan tugating: Please call him back before…" },
        ],
        model: "Aziz, your friend Timur called at about four o'clock. He's calling about the football match on Saturday. He can't make it at ten in the morning because he has to help his dad. He wants to make it three o'clock instead, at the same stadium. Please call him back tonight before nine. His number is 91 502 3664. Mum also says dinner is at seven!",
        modelTr: {
          ru: "Азиз, около четырёх звонил твой друг Тимур. Он звонил насчёт футбольного матча в субботу. Он не сможет в десять утра, потому что должен помочь папе. Он предлагает лучше в три часа, на том же стадионе. Пожалуйста, перезвони ему сегодня до девяти. Его номер: 91 502 36 64. И мама говорит, что ужин в семь!",
          uz: "Aziz, soat to‘rtlarda do‘sting Temur qo‘ng‘iroq qildi. U shanba kungi futbol o‘yini haqida qo‘ng‘iroq qilgan. Ertalab soat o‘nda kela olmaydi, chunki dadasiga yordam berishi kerak. Uning o‘rniga soat uchda, o‘sha stadionda uchrashishni taklif qilyapti. Iltimos, bugun soat to‘qqizgacha unga qayta qo‘ng‘iroq qil. Raqami: 91 502 36 64. Oyim ham kechki ovqat soat yettida, deyaptilar!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-phone-msg-q1", kind: "listen", instr: LISTEN,
        say: "Hi, it's Olga. I'm afraid I can't come to the cinema tonight because I'm ill. Let's go next week instead.",
        prompt: "Why is Olga calling?",
        options: ["to say she can't come tonight", "to buy the cinema tickets", "to change the cinema"], answer: 0,
        hint: { en: "I'm afraid I can't… = bad news.", ru: "I'm afraid I can't… — плохая новость.", uz: "I'm afraid I can't… — yomon xabar." },
        why: { en: "I'm afraid I can't come to the cinema tonight — she is ill.", ru: "Она не сможет пойти в кино сегодня — она болеет.", uz: "U bugun kinoga bora olmaydi — kasal." },
      },
      {
        id: "a2-phone-msg-q2", kind: "listen", instr: LISTEN,
        say: "Please call me back on nine nine, double three five, six two oh one.",
        prompt: "Which number do you write down?",
        options: ["99 335 6201", "99 355 6201", "99 335 6210"], answer: 0,
        wrong: { 1: { en: "double three = 33, then five: 335.", ru: "double three = 33, потом five: 335.", uz: "double three = 33, keyin five: 335." } },
        hint: { en: "double = two of the same digit.", ru: "double = две одинаковые цифры.", uz: "double = ikkita bir xil raqam." },
        why: { en: "nine nine = 99, double three five = 335, six two oh one = 6201.", ru: "nine nine = 99, double three five = 335, six two oh one = 6201.", uz: "nine nine = 99, double three five = 335, six two oh one = 6201." },
      },
      {
        id: "a2-phone-msg-q3", kind: "fill", instr: ONE_WORD,
        prompt: "Hello, I'm calling ___ my order. It didn't arrive.",
        answer: ["about"],
        tr: { ru: "Здравствуйте, я звоню насчёт моего заказа. Он не пришёл.", uz: "Assalomu alaykum, buyurtmam haqida qo‘ng‘iroq qilyapman. U kelmadi." },
        hint: { en: "«насчёт» / «haqida»", ru: "«насчёт»", uz: "«haqida»" },
        why: { en: "I'm calling about… gives the topic of the call.", ru: "I'm calling about… — тема звонка.", uz: "I'm calling about… — qo‘ng‘iroq mavzusi." },
      },
      {
        id: "a2-phone-msg-q4", kind: "dict", instr: DICT,
        say: "We will try again tomorrow.",
        answer: ["We will try again tomorrow.", "We'll try again tomorrow."],
        hint: { en: "Future with will. Five words.", ru: "Будущее с will. Пять слов.", uz: "will bilan kelasi zamon. Besh so‘z." },
        why: { en: "We will try again tomorrow.", ru: "We will try again tomorrow. — Мы попробуем ещё раз завтра.", uz: "We will try again tomorrow. — Ertaga yana urinib ko‘ramiz." },
      },
      {
        id: "a2-phone-msg-q5", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which is the correct start of a phone message?",
        options: ["Hi Sara, it's Madina.", "Hi Sara, I am Madina.", "Hi Sara, here Madina is."], answer: 0,
        wrong: { 1: { en: "On the phone we don't say I am… — say It's… or This is….", ru: "По телефону не говорят I am… — говорят It's… или This is….", uz: "Telefonda I am… demaymiz — It's… yoki This is… deymiz." } },
        hint: { en: "How do you say your name on the phone?", ru: "Как назвать себя по телефону?", uz: "Telefonda o‘zingizni qanday tanishtirasiz?" },
        why: { en: "On the phone: It's Madina / This is Madina.", ru: "По телефону: It's Madina / This is Madina.", uz: "Telefonda: It's Madina / This is Madina." },
      },
    ],
  },
];
