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
  {
    id: "a2-invite-write", level: "a2", unit: "a2-u18", title: "Writing: an invitation",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write an informal invitation with all the important details, and reply to one: accept, refuse politely with a reason, or suggest another time.",
      ru: "Вы научитесь писать неформальное приглашение со всеми важными деталями и отвечать на него: принимать, вежливо отказываться с объяснением причины или предлагать другое время.",
      uz: "Siz barcha muhim tafsilotlari bor norasmiy taklifnoma yozishni va unga javob berishni o‘rganasiz: taklifni qabul qilish, sababini aytib muloyim rad etish yoki boshqa vaqtni taklif qilish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to write an invitation", ru: "Как написать приглашение", uz: "Taklifnoma qanday yoziladi" },
        body: {
          en: "A good invitation answers the reader's questions before they ask them: What is it? Why? When? Where? What do I bring? When must I reply? Write it in short paragraphs. Use the present continuous for your plan (I'm having a party…), would like / would love for the invitation, and Can you let me know by…? at the end. Don't write only “Come to my party on Saturday!”: without a time and address, your friends can't come.",
          ru: "Хорошее приглашение отвечает на вопросы читателя ещё до того, как он их задаст: Что это? По какому поводу? Когда? Где? Что принести? До какого дня ответить? Пишите короткими абзацами. Для своего плана используйте Present Continuous (I'm having a party…), для самого приглашения — would like / would love, а в конце — Can you let me know by…? Не пишите только «Come to my party on Saturday!»: без времени и адреса друзья не смогут прийти.",
          uz: "Yaxshi taklifnoma o‘quvchining savollariga u so‘ramasdan oldin javob beradi: Bu nima? Nima munosabat bilan? Qachon? Qayerda? Nima olib kelish kerak? Qachongacha javob berish kerak? Qisqa xatboshilar bilan yozing. Rejangiz uchun Present Continuous (I'm having a party…), taklifning o‘zi uchun would like / would love, oxirida esa Can you let me know by…? ishlating. Faqat «Come to my party on Saturday!» deb yozmang: vaqt va manzil bo‘lmasa, do‘stlaringiz kela olmaydi.",
        },
        rules: [
          { en: "1. Greeting + news: Hi everyone! I've got some good news… 2. The event: I'm having a party to celebrate… I'd love you to come.", ru: "1. Приветствие + новость: Hi everyone! I've got some good news… 2. Событие: I'm having a party to celebrate… I'd love you to come.", uz: "1. Salom + yangilik: Hi everyone! I've got some good news… 2. Tadbir: I'm having a party to celebrate… I'd love you to come." },
          { en: "3. Details: It starts at… · The address is… · Please bring… / You don't need to bring…", ru: "3. Детали: It starts at… · The address is… · Please bring… / You don't need to bring…", uz: "3. Tafsilotlar: It starts at… · The address is… · Please bring… / You don't need to bring…" },
          { en: "4. Ask for a reply: Can you let me know by Wednesday? 5. End: Hope to see you there! / See you soon!", ru: "4. Попросите ответить: Can you let me know by Wednesday? 5. Конец: Hope to see you there! / See you soon!", uz: "4. Javob so‘rang: Can you let me know by Wednesday? 5. Yakun: Hope to see you there! / See you soon!" },
          { en: "Would you like + to + verb: Would you like to come? (not Would you like come?) · I'd love you to come.", ru: "Would you like + to + глагол: Would you like to come? (не Would you like come?) · I'd love you to come — я буду очень рад, если ты придёшь.", uz: "Would you like + to + fe’l: Would you like to come? (Would you like come? emas) · I'd love you to come — kelsang juda xursand bo‘laman." },
        ],
        pattern: "news → event → when / where → bring? → Can you let me know by…? → Hope to see you!",
      },
      {
        t: "explain",
        head: { en: "Replying: yes, no, or another time", ru: "Ответ: да, нет или другое время", uz: "Javob: ha, yo‘q yoki boshqa vaqt" },
        body: {
          en: "Always start with thanks: Thanks for inviting me! / Thank you for the invitation. To accept, say I'd love to come and offer help: Can I bring anything? To refuse politely, never write only No or I don't want to. Say sorry, give a reason with because, and show that you are sad to miss it. Then you can suggest another time: How about Friday instead? / Are you free next week?",
          ru: "Всегда начинайте с благодарности: Thanks for inviting me! / Thank you for the invitation. Чтобы согласиться, скажите I'd love to come и предложите помощь: Can I bring anything? Чтобы вежливо отказаться, никогда не пишите просто No или I don't want to. Извинитесь, назовите причину с because и покажите, что вам жаль пропускать. Потом можно предложить другое время: How about Friday instead? / Are you free next week?",
          uz: "Har doim minnatdorchilik bilan boshlang: Thanks for inviting me! / Thank you for the invitation. Rozilik bildirish uchun I'd love to come deng va yordam taklif qiling: Can I bring anything? Muloyim rad etish uchun hech qachon faqat No yoki I don't want to deb yozmang. Uzr so‘rang, because bilan sababini ayting va o‘tkazib yuborayotganingizdan afsuslanayotganingizni ko‘rsating. Keyin boshqa vaqtni taklif qilishingiz mumkin: How about Friday instead? / Are you free next week?",
        },
        rules: [
          { en: "Accept: Thanks for inviting me! I'd love to come. Can I bring anything? See you on Saturday!", ru: "Согласие: Thanks for inviting me! I'd love to come. Can I bring anything? See you on Saturday!", uz: "Rozilik: Thanks for inviting me! I'd love to come. Can I bring anything? See you on Saturday!" },
          { en: "Refuse: I'm really sorry, but I can't come because… · Unfortunately, I'm busy that day. · What a shame!", ru: "Отказ: I'm really sorry, but I can't come because… · Unfortunately, I'm busy that day. · What a shame! (как жаль!)", uz: "Rad etish: I'm really sorry, but I can't come because… · Unfortunately, I'm busy that day. · What a shame! (qanday afsus!)" },
          { en: "Another time: How about + -ing / day: How about meeting on Sunday? · Are you free on…? · Could we meet another day?", ru: "Другое время: How about + -ing / день: How about meeting on Sunday? · Are you free on…? · Could we meet another day?", uz: "Boshqa vaqt: How about + -ing / kun: How about meeting on Sunday? · Are you free on…? · Could we meet another day?" },
          { en: "thanks for + -ing: Thanks for inviting me (not for invite) · look forward to + -ing: I'm looking forward to seeing you.", ru: "thanks for + -ing: Thanks for inviting me (не for invite) · look forward to + -ing: I'm looking forward to seeing you.", uz: "thanks for + -ing: Thanks for inviting me (for invite emas) · look forward to + -ing: I'm looking forward to seeing you." },
        ],
        pattern: "Thanks for inviting me! → I'd love to come / I'm sorry, but I can't… because… → How about…?",
      },
      {
        t: "examples",
        items: [
          { en: "I'm having a small party on Saturday, and I'd love you to come.", tr: { ru: "Я устраиваю небольшую вечеринку в субботу и буду очень рада, если ты придёшь.", uz: "Shanba kuni kichik bazm qilyapman va kelsang juda xursand bo‘laman." }, hl: "I'd love you to come", note: { en: "I'm having… = a fixed plan (present continuous for the future).", ru: "I'm having… — решённый план (Present Continuous о будущем).", uz: "I'm having… — aniq reja (kelasi zamon ma’nosida Present Continuous)." } },
          { en: "Would you like to come to my birthday dinner?", tr: { ru: "Хочешь прийти на мой праздничный ужин?", uz: "Tug‘ilgan kunimdagi kechki ovqatga kelishni xohlaysanmi?" }, hl: "Would you like to come" },
          { en: "The party starts at six and finishes at about ten.", tr: { ru: "Вечеринка начинается в шесть и заканчивается около десяти.", uz: "Bazm oltida boshlanib, taxminan o‘nda tugaydi." }, hl: "starts at six" },
          { en: "You don't need to bring any food, but you can bring some music.", tr: { ru: "Еду приносить не нужно, но можно принести музыку.", uz: "Ovqat olib kelish shart emas, lekin musiqa olib kelishing mumkin." }, hl: "don't need to bring" },
          { en: "Can you let me know by Wednesday?", tr: { ru: "Можешь сообщить мне до среды?", uz: "Chorshanbagacha menga xabar bera olasanmi?" }, hl: "let me know", note: { en: "let me know = tell me; by Wednesday = not later than Wednesday.", ru: "let me know = сообщи мне; by Wednesday = не позже среды.", uz: "let me know = menga xabar ber; by Wednesday = chorshanbadan kechikmay." } },
          { en: "Thanks for inviting me! I'd love to come.", tr: { ru: "Спасибо за приглашение! С удовольствием приду.", uz: "Taklif qilganing uchun rahmat! Albatta kelaman." }, hl: "I'd love to come" },
          { en: "Can I bring anything? I can make a salad.", tr: { ru: "Принести что-нибудь? Я могу сделать салат.", uz: "Biror narsa olib kelaymi? Salat qilishim mumkin." }, hl: "Can I bring anything" },
          { en: "Unfortunately, I can't come because my cousin is getting married that day.", tr: { ru: "К сожалению, я не смогу прийти, потому что в этот день женится мой двоюродный брат.", uz: "Afsuski, kela olmayman, chunki o‘sha kuni amakimning o‘g‘li uylanyapti." }, hl: "Unfortunately, I can't come because" },
          { en: "I'm really sorry to miss it!", tr: { ru: "Мне очень жаль, что я это пропущу!", uz: "Buni o‘tkazib yuborayotganimdan juda afsusdaman!" }, hl: "sorry to miss it" },
          { en: "How about having dinner together next Friday instead?", tr: { ru: "Может, лучше поужинаем вместе в следующую пятницу?", uz: "Uning o‘rniga keyingi juma birga kechki ovqat qilsak-chi?" }, hl: "How about having", note: { en: "How about + -ing, not How about to have.", ru: "How about + -ing, а не How about to have.", uz: "How about + -ing, How about to have emas." } },
          { en: "I'm looking forward to seeing your new flat.", tr: { ru: "С нетерпением жду, когда увижу твою новую квартиру.", uz: "Yangi kvartirangni ko‘rishni intiqlik bilan kutyapman." }, hl: "looking forward to seeing" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "to ask someone to come to a party, a meal or an event", ru: "попросить кого-то прийти на праздник, ужин или мероприятие", uz: "kimnidir bazm, ovqat yoki tadbirga kelishga chaqirmoq" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "I invited all my classmates.", exTr: { ru: "Я пригласил всех одноклассников.", uz: "Barcha sinfdoshlarimni taklif qildim." } },
          { w: "invitation", ipa: "/ˌɪn.vɪˈteɪ.ʃən/", pos: "noun", def: { en: "a message or card that invites someone", ru: "сообщение или открытка с приглашением", uz: "kimnidir taklif qiladigan xabar yoki karta" }, tr: { ru: "приглашение", uz: "taklif, taklifnoma" }, ex: "Thank you for the invitation.", exTr: { ru: "Спасибо за приглашение.", uz: "Taklif uchun rahmat." } },
          { w: "accept", ipa: "/əkˈsept/", pos: "verb", def: { en: "to say yes to an invitation or offer", ru: "сказать «да» на приглашение или предложение", uz: "taklifga «ha» demoq" }, tr: { ru: "принимать", uz: "qabul qilmoq" }, ex: "She accepted the invitation at once.", exTr: { ru: "Она сразу приняла приглашение.", uz: "U taklifni darhol qabul qildi." } },
          { w: "refuse", ipa: "/rɪˈfjuːz/", pos: "verb", def: { en: "to say no to an invitation or offer", ru: "сказать «нет» на приглашение или предложение", uz: "taklifga «yo‘q» demoq" }, tr: { ru: "отказываться", uz: "rad etmoq" }, ex: "It's hard to refuse an invitation from your boss.", exTr: { ru: "Трудно отказаться от приглашения начальника.", uz: "Boshliqning taklifini rad etish qiyin." } },
          { w: "reply", ipa: "/rɪˈplaɪ/", pos: "verb / noun", def: { en: "to answer a message or letter; an answer", ru: "ответить на сообщение или письмо; ответ", uz: "xabar yoki xatga javob bermoq; javob" }, tr: { ru: "отвечать; ответ", uz: "javob bermoq; javob" }, ex: "Please reply by Friday.", exTr: { ru: "Пожалуйста, ответь до пятницы.", uz: "Iltimos, jumagacha javob ber." } },
          { w: "celebrate", ipa: "/ˈsel.ə.breɪt/", pos: "verb", def: { en: "to do something special because of a happy event", ru: "отмечать радостное событие чем-то особенным", uz: "quvonchli voqea munosabati bilan maxsus biror narsa qilmoq" }, tr: { ru: "праздновать", uz: "nishonlamoq" }, ex: "We're celebrating my sister's new job.", exTr: { ru: "Мы празднуем новую работу сестры.", uz: "Opamning yangi ishini nishonlayapmiz." } },
          { w: "housewarming", ipa: "/ˈhaʊsˌwɔː.mɪŋ/", pos: "noun", def: { en: "a party when you move into a new home", ru: "праздник по случаю переезда в новый дом", uz: "yangi uyga ko‘chib o‘tish munosabati bilan bazm" }, tr: { ru: "новоселье", uz: "yangi uy to‘yi" }, ex: "They're having a housewarming on Sunday.", exTr: { ru: "У них новоселье в воскресенье.", uz: "Ularda yakshanba kuni yangi uy to‘yi bor." } },
          { w: "let someone know", ipa: "/ˌlet ˈsʌm.wʌn ˈnəʊ/", pos: "phrase", def: { en: "to tell someone information they need", ru: "сообщить кому-то нужную информацию", uz: "kimgadir kerakli ma’lumotni aytmoq" }, tr: { ru: "сообщить", uz: "xabar bermoq" }, ex: "Let me know if you're free.", exTr: { ru: "Дай мне знать, если будешь свободен.", uz: "Bo‘sh bo‘lsang, menga xabar ber." } },
          { w: "unfortunately", ipa: "/ʌnˈfɔː.tʃən.ət.li/", pos: "adverb", def: { en: "used before bad news, when you are sorry about something", ru: "говорят перед плохой новостью, когда о чём-то жалеют", uz: "yomon xabardan oldin, biror narsadan afsuslanganda ishlatiladi" }, tr: { ru: "к сожалению", uz: "afsuski" }, ex: "Unfortunately, the concert was cancelled.", exTr: { ru: "К сожалению, концерт отменили.", uz: "Afsuski, konsert bekor qilindi." } },
          { w: "look forward to", ipa: "/lʊk ˈfɔː.wəd tuː/", pos: "phrase", def: { en: "to feel happy about something that will happen; after it use a noun or -ing", ru: "радостно ждать чего-то; после него — существительное или -ing", uz: "bo‘ladigan narsani xursandchilik bilan kutmoq; undan keyin ot yoki -ing keladi" }, tr: { ru: "с нетерпением ждать", uz: "intiqlik bilan kutmoq" }, ex: "I'm looking forward to the holidays.", exTr: { ru: "Я с нетерпением жду каникул.", uz: "Ta’tilni intiqlik bilan kutyapman." } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "not busy; with no plans at that time", ru: "не занят, без планов на это время", uz: "band emas, o‘sha vaqtga rejasi yo‘q" }, tr: { ru: "свободен", uz: "bo‘sh" }, ex: "Are you free on Sunday afternoon?", exTr: { ru: "Ты свободен в воскресенье днём?", uz: "Yakshanba kuni tushdan keyin bo‘shmisan?" } },
          { w: "What a shame!", ipa: "/ˌwɒt ə ˈʃeɪm/", pos: "phrase", def: { en: "you say it when you are sorry about something", ru: "так говорят, когда о чём-то жалеют", uz: "biror narsadan afsuslanganda aytiladi" }, tr: { ru: "Как жаль!", uz: "Qanday afsus!" }, ex: "You can't come? What a shame!", exTr: { ru: "Ты не сможешь прийти? Как жаль!", uz: "Kela olmaysanmi? Qanday afsus!" } },
        ],
      },
      {
        t: "reading",
        title: "Sara's invitation",
        text: "Hi everyone,\n\nI hope you're all well! I've got some good news: I passed my driving test last week, and I've finally moved into my new flat. So I'm having a small housewarming party on Saturday 14 June, and I'd love you all to come.\n\nThe party starts at six o'clock and finishes at about ten. My new address is 25 Mustaqillik Street, flat 7, on the third floor. There's a bus stop right outside the building. I'm going to cook plov, and Anna is bringing a cake, so you don't need to bring any food. But you can bring some music if you like!\n\nCan you let me know by Wednesday if you can come? Then I'll know how much rice to buy!\n\nHope to see you there,\nSara",
        tr: {
          ru: "Привет всем! Надеюсь, у вас всё хорошо! У меня хорошие новости: на прошлой неделе я сдала на права и наконец переехала в новую квартиру. Поэтому в субботу, 14 июня, я устраиваю небольшое новоселье и буду очень рада видеть вас всех. Вечеринка начинается в шесть и заканчивается около десяти. Мой новый адрес: улица Мустакиллик, 25, квартира 7, третий этаж. Прямо у дома есть автобусная остановка. Я приготовлю плов, а Анна принесёт торт, так что еду приносить не нужно. Но можете принести музыку, если хотите! Можете сообщить мне до среды, придёте ли вы? Тогда я буду знать, сколько риса покупать! Надеюсь увидеть вас, Сара.",
          uz: "Hammaga salom! Umid qilamanki, hammangiz yaxshisiz! Yaxshi yangiligim bor: o‘tgan hafta haydovchilik imtihonidan o‘tdim va nihoyat yangi kvartiramga ko‘chib o‘tdim. Shuning uchun 14-iyun, shanba kuni kichik yangi uy to‘yi qilyapman va hammangiz kelsangiz juda xursand bo‘laman. Bazm soat oltida boshlanib, taxminan o‘nda tugaydi. Yangi manzilim: Mustaqillik ko‘chasi, 25-uy, 7-xonadon, uchinchi qavat. Binoning ro‘parasida avtobus bekati bor. Men palov pishiraman, Anna esa tort olib keladi, shuning uchun ovqat olib kelish shart emas. Lekin xohlasangiz, musiqa olib kelishingiz mumkin! Kela olasizmi yo‘qmi, chorshanbagacha menga xabar bera olasizmi? Shunda qancha guruch olishni bilaman! Sizlarni ko‘rishga umid qilaman, Sara.",
        },
        note: {
          en: "Look at the order: news → event → time and place → what to bring → ask for a reply → friendly ending.",
          ru: "Обратите внимание на порядок: новость → событие → время и место → что принести → просьба ответить → дружеское завершение.",
          uz: "Tartibga e’tibor bering: yangilik → tadbir → vaqt va joy → nima olib kelish → javob so‘rash → do‘stona yakun.",
        },
      },
      {
        t: "reading",
        title: "Two replies",
        text: "Hi Sara,\nCongratulations on your new flat and on passing your driving test! Thanks for inviting me. I'd love to come. Can I bring anything? I can make a salad or bring some juice. See you on Saturday!\nMadina\n\nDear Sara,\nThank you so much for the invitation. Unfortunately, I can't come on Saturday because my cousin is getting married in Bukhara that weekend, and the whole family is going. I'm really sorry to miss your party! Are you free the following Friday? How about having dinner together? Then you can show me your new flat and tell me all about your driving test.\nBest wishes,\nTimur",
        tr: {
          ru: "Привет, Сара! Поздравляю с новой квартирой и со сдачей экзамена на права! Спасибо за приглашение. С удовольствием приду. Принести что-нибудь? Могу сделать салат или принести сок. Увидимся в субботу! Мадина. — Дорогая Сара! Большое спасибо за приглашение. К сожалению, я не смогу прийти в субботу, потому что в эти выходные в Бухаре женится мой двоюродный брат, и едет вся семья. Мне очень жаль пропускать твою вечеринку! Ты свободна в следующую пятницу? Может, поужинаем вместе? Тогда ты покажешь мне свою новую квартиру и расскажешь всё про экзамен. С наилучшими пожеланиями, Тимур.",
          uz: "Salom, Sara! Yangi kvartirang va haydovchilik imtihonidan o‘tganing bilan tabriklayman! Taklif qilganing uchun rahmat. Albatta kelaman. Biror narsa olib kelaymi? Salat qilishim yoki sharbat olib kelishim mumkin. Shanba kuni ko‘rishamiz! Madina. — Hurmatli Sara! Taklifing uchun katta rahmat. Afsuski, shanba kuni kela olmayman, chunki o‘sha dam olish kunlari Buxoroda amakimning o‘g‘li uylanyapti va butun oila boryapti. Bazmingni o‘tkazib yuborayotganimdan juda afsusdaman! Keyingi juma bo‘shmisan? Birga kechki ovqat qilsak-chi? Shunda menga yangi kvartirangni ko‘rsatib, imtihoning haqida hammasini gapirib berasan. Eng yaxshi tilaklar bilan, Temur.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Would you like come to my party?", right: "Would you like to come to my party?",
            why: { en: "would like + to + verb.", ru: "would like + to + глагол.", uz: "would like + to + fe’l." },
          },
          {
            wrong: "Thanks for invite me!", right: "Thanks for inviting me!",
            why: { en: "After for use verb + -ing.", ru: "После for глагол идёт с -ing.", uz: "for dan keyin fe’l -ing bilan keladi." },
          },
          {
            wrong: "I'm looking forward to see you.", right: "I'm looking forward to seeing you.",
            why: { en: "In look forward to, to is a preposition, so use -ing.", ru: "В look forward to слово to — предлог, поэтому дальше -ing.", uz: "look forward to da to — predlog, shuning uchun -ing keladi." },
          },
          {
            wrong: "No, I don't want. I am busy.", right: "I'm really sorry, but I can't come because I'm busy that day.",
            why: { en: "A short No sounds rude in English. Say sorry and give a reason.", ru: "Короткое No по-английски звучит грубо. Извинитесь и назовите причину.", uz: "Qisqa No ingliz tilida qo‘pol eshitiladi. Uzr so‘rang va sababini ayting." },
          },
          {
            wrong: "How about to meet on Sunday?", right: "How about meeting on Sunday?",
            why: { en: "How about + -ing or a noun: How about Sunday?", ru: "How about + -ing или существительное: How about Sunday?", uz: "How about + -ing yoki ot: How about Sunday?" },
          },
          {
            wrong: "The party is in Saturday at 6.", right: "The party is on Saturday at 6.",
            why: { en: "on + day, at + time.", ru: "on + день недели, at + время.", uz: "on + hafta kuni, at + vaqt." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e1", kind: "mc", instr: READ_Q,
          prompt: "Why is Sara having a party?",
          options: ["She has moved into a new flat.", "It's her birthday.", "She is getting married."], answer: 0,
          hint: { en: "Look at her good news in the first paragraph.", ru: "Найдите её хорошую новость в первом абзаце.", uz: "Birinchi xatboshidagi yaxshi yangilikni toping." },
          why: { en: "I've finally moved into my new flat. So I'm having a housewarming party.", ru: "Она переехала в новую квартиру, поэтому устраивает новоселье.", uz: "U yangi kvartiraga ko‘chib o‘tgan, shuning uchun yangi uy to‘yi qilyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e2", kind: "mc", instr: READ_Q,
          prompt: "What can the guests bring?",
          options: ["some music", "plov", "a cake"], answer: 0,
          wrong: {
            1: { en: "Sara is going to cook the plov herself.", ru: "Плов Сара приготовит сама.", uz: "Palovni Saraning o‘zi pishiradi." },
            2: { en: "Anna is bringing the cake.", ru: "Торт приносит Анна.", uz: "Tortni Anna olib keladi." },
          },
          hint: { en: "Find you can bring.", ru: "Найдите you can bring.", uz: "you can bring ni toping." },
          why: { en: "You don't need to bring any food. But you can bring some music.", ru: "Еду приносить не нужно, но можно принести музыку.", uz: "Ovqat olib kelish shart emas, lekin musiqa olib kelish mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e3", kind: "fill", instr: READ_FILL,
          prompt: "Guests must reply by ___.",
          answer: ["Wednesday"],
          tr: { ru: "Гости должны ответить до …", uz: "Mehmonlar … gacha javob berishlari kerak." },
          hint: { en: "Find let me know by…", ru: "Найдите let me know by…", uz: "let me know by… ni toping." },
          why: { en: "Can you let me know by Wednesday?", ru: "Can you let me know by Wednesday? — до среды.", uz: "Can you let me know by Wednesday? — chorshanbagacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e4", kind: "multi", instr: { en: "Choose all the true sentences about Timur's reply.", ru: "Выберите все верные утверждения об ответе Тимура.", uz: "Temurning javobi haqidagi barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Timur…",
          options: ["thanks Sara for the invitation.", "gives a reason why he can't come.", "suggests another day.", "says he doesn't like parties."], answer: [0, 1, 2],
          hint: { en: "A polite refusal has three or four parts.", ru: "У вежливого отказа три-четыре части.", uz: "Muloyim rad etish uch-to‘rt qismdan iborat." },
          why: { en: "Thank you so much… / because my cousin is getting married… / Are you free the following Friday? He never says he doesn't like parties.", ru: "Спасибо… / потому что женится двоюродный брат… / Ты свободна в следующую пятницу? Он не говорит, что не любит вечеринки.", uz: "Rahmat… / chunki amakisining o‘g‘li uylanyapti… / Keyingi juma bo‘shmisan? U bazmlarni yoqtirmasligini aytmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e5", kind: "match", instr: { en: "Match each phrase to its job.", ru: "Соедините фразу с её функцией.", uz: "Har bir iborani uning vazifasi bilan moslang." },
          pairs: [
            { en: "Would you like to come to…?", m: { en: "inviting", ru: "пригласить", uz: "taklif qilish" } },
            { en: "I'd love to come.", m: { en: "accepting", ru: "согласиться", uz: "rozilik bildirish" } },
            { en: "Unfortunately, I can't come.", m: { en: "refusing", ru: "отказаться", uz: "rad etish" } },
            { en: "…because I'm working that day.", m: { en: "giving a reason", ru: "назвать причину", uz: "sababini aytish" } },
            { en: "How about Sunday instead?", m: { en: "suggesting another time", ru: "предложить другое время", uz: "boshqa vaqtni taklif qilish" } },
            { en: "Can you let me know by Friday?", m: { en: "asking for a reply", ru: "попросить ответить", uz: "javob so‘rash" } },
          ],
          hint: { en: "Think: who writes it, the host or the guest?", ru: "Подумайте: кто это пишет — хозяин или гость?", uz: "O‘ylang: buni kim yozadi — mezbonmi yoki mehmon?" },
          why: { en: "Host: Would you like…? / Can you let me know…? Guest: I'd love to… / Unfortunately… / because… / How about…?", ru: "Хозяин: Would you like…? / Can you let me know…? Гость: I'd love to… / Unfortunately… / because… / How about…?", uz: "Mezbon: Would you like…? / Can you let me know…? Mehmon: I'd love to… / Unfortunately… / because… / How about…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e6", kind: "mc", instr: { en: "Choose the most polite refusal.", ru: "Выберите самый вежливый отказ.", uz: "Eng muloyim rad javobini tanlang." },
          prompt: "Your friend invites you to a picnic, but you have an exam the next day.",
          options: ["No. I have an exam.", "I'm really sorry, but I can't come because I've got an exam the next day.", "I don't want to come to your picnic."], answer: 1,
          wrong: {
            0: { en: "A short No sounds rude. Add sorry and because.", ru: "Короткое No звучит грубо. Добавьте sorry и because.", uz: "Qisqa No qo‘pol eshitiladi. sorry va because qo‘shing." },
            2: { en: "This sounds very rude.", ru: "Это звучит очень грубо.", uz: "Bu juda qo‘pol eshitiladi." },
          },
          hint: { en: "Sorry + but + reason.", ru: "Извинение + but + причина.", uz: "Uzr + but + sabab." },
          why: { en: "I'm really sorry, but I can't come because… — sorry + reason = polite.", ru: "Извинение + причина = вежливо.", uz: "Uzr + sabab = muloyim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e7", kind: "fill", instr: ONE_WORD,
          prompt: "Would you like ___ come to my housewarming party?",
          answer: ["to"],
          tr: { ru: "Хочешь прийти на моё новоселье?", uz: "Yangi uy to‘yimga kelishni xohlaysanmi?" },
          hint: { en: "would like + ? + verb", ru: "would like + ? + глагол", uz: "would like + ? + fe’l" },
          why: { en: "Would you like to come…?", ru: "Would you like to come…? — после would like нужен to.", uz: "Would you like to come…? — would like dan keyin to kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Thanks for ___ me to your wedding! (invite)",
          answer: ["inviting"],
          tr: { ru: "Спасибо, что пригласил меня на свадьбу!", uz: "Meni to‘yingga taklif qilganing uchun rahmat!" },
          hint: { en: "for + verb-ing", ru: "for + глагол с -ing", uz: "for + fe’l -ing" },
          why: { en: "Thanks for inviting me — after for use -ing (invite → inviting, drop the e).", ru: "Thanks for inviting me — после for нужен -ing (invite → inviting, e выпадает).", uz: "Thanks for inviting me — for dan keyin -ing (invite → inviting, e tushib qoladi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e9", kind: "fill", instr: FILL_VERB,
          prompt: "I'm looking forward to ___ you on Saturday! (see)",
          answer: ["seeing"],
          tr: { ru: "С нетерпением жду встречи с тобой в субботу!", uz: "Shanba kuni seni ko‘rishni intiqlik bilan kutyapman!" },
          hint: { en: "look forward to + -ing", ru: "look forward to + -ing", uz: "look forward to + -ing" },
          why: { en: "look forward to seeing — to here is a preposition, so -ing.", ru: "look forward to seeing — здесь to предлог, поэтому -ing.", uz: "look forward to seeing — bu yerda to predlog, shuning uchun -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e10", kind: "fix", instr: FIX,
          sentence: "Thank you for invite me to your party.", at: 3, answer: ["inviting"],
          hint: { en: "Look at the verb after for.", ru: "Посмотрите на глагол после for.", uz: "for dan keyingi fe’lga qarang." },
          why: { en: "Thank you for inviting me…", ru: "Thank you for inviting me… — после for форма -ing.", uz: "Thank you for inviting me… — for dan keyin -ing shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e11", kind: "fix", instr: FIX,
          sentence: "How about meet on Sunday instead?", at: 2, answer: ["meeting"],
          hint: { en: "How about + ?", ru: "How about + ?", uz: "How about + ?" },
          why: { en: "How about meeting on Sunday instead?", ru: "How about meeting…? — после How about глагол с -ing.", uz: "How about meeting…? — How about dan keyin fe’l -ing bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e12", kind: "order", instr: ORDER_Q,
          words: ["Would", "you", "like", "to", "come", "to", "my", "party?"],
          tr: { ru: "Хочешь прийти на мою вечеринку?", uz: "Bazmimga kelishni xohlaysanmi?" },
          hint: { en: "Would + you + like + to + verb…", ru: "Would + you + like + to + глагол…", uz: "Would + you + like + to + fe’l…" },
          why: { en: "Would you like to come to my party?", ru: "Would you like to come to my party? — вежливое приглашение.", uz: "Would you like to come to my party? — muloyim taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e13", kind: "order", instr: ORDER_Q,
          words: ["Can", "you", "let", "me", "know", "by", "Friday?"],
          tr: { ru: "Можешь сообщить мне до пятницы?", uz: "Jumagacha menga xabar bera olasanmi?" },
          hint: { en: "let + me + know", ru: "let + me + know", uz: "let + me + know" },
          why: { en: "Can you let me know by Friday?", ru: "Can you let me know by Friday? — сообщи до пятницы.", uz: "Can you let me know by Friday? — jumagacha xabar ber." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e14", kind: "mc", instr: REPLY,
          prompt: "“Would you like to come to the cinema with us on Sunday?”",
          options: ["Yes, I'd love to!", "Yes, I would like.", "Yes, I'd love."], answer: 0,
          wrong: {
            1: { en: "would like needs something after it: I'd like to.", ru: "После would like что-то должно быть: I'd like to.", uz: "would like dan keyin biror narsa bo‘lishi kerak: I'd like to." },
            2: { en: "Add to: I'd love to.", ru: "Добавьте to: I'd love to.", uz: "to qo‘shing: I'd love to." },
          },
          hint: { en: "Short answer: I'd love + ?", ru: "Краткий ответ: I'd love + ?", uz: "Qisqa javob: I'd love + ?" },
          why: { en: "Yes, I'd love to! — keep to at the end of the short answer.", ru: "Yes, I'd love to! — в кратком ответе to остаётся в конце.", uz: "Yes, I'd love to! — qisqa javobda to oxirida qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I'd love to come.", "I'm afraid I can't make it.", "Unfortunately, I can't come because I have an exam.", "Thanks for invite me.", "How about to meet on Sunday?"], answer: [0, 1, 2],
          hint: { en: "Check the verb forms after for and How about.", ru: "Проверьте формы глагола после for и How about.", uz: "for va How about dan keyingi fe’l shakllarini tekshiring." },
          why: { en: "Wrong: Thanks for inviting me; How about meeting on Sunday? The first three are correct.", ru: "Неверно: нужно Thanks for inviting me; How about meeting on Sunday? Первые три верны.", uz: "Xato: Thanks for inviting me; How about meeting on Sunday? bo‘lishi kerak. Dastlabki uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-invite-write-e16", kind: "order", instr: ORDER_Q,
          words: ["How", "about", "having", "dinner", "together?"],
          tr: { ru: "Может, поужинаем вместе?", uz: "Birga kechki ovqat qilsak-chi?" },
          hint: { en: "How about + -ing…", ru: "How about + -ing…", uz: "How about + -ing…" },
          why: { en: "How about having dinner together? — a friendly way to suggest another plan.", ru: "How about having dinner together? — дружеский способ предложить другой план.", uz: "How about having dinner together? — boshqa rejani do‘stona taklif qilish usuli." },
        },
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Write an invitation (80–110 words) to your friends for a party or event: a birthday, a housewarming, a picnic or a graduation. Give the reason, the day and time, the place, what to bring, and ask for a reply. Then add a short reply from one friend who can't come: thanks, a reason, and another time.",
          ru: "Напишите приглашение (80–110 слов) друзьям на праздник или событие: день рождения, новоселье, пикник или выпускной. Укажите повод, день и время, место, что принести и попросите ответить. Затем добавьте короткий ответ от друга, который не сможет прийти: благодарность, причина и другое время.",
          uz: "Do‘stlaringizga bazm yoki tadbirga taklifnoma yozing (80–110 so‘z): tug‘ilgan kun, yangi uy to‘yi, piknik yoki bitiruv kechasi. Sababini, kun va vaqtni, joyni, nima olib kelishni yozing va javob so‘rang. Keyin kela olmaydigan bir do‘stingizning qisqa javobini qo‘shing: minnatdorchilik, sabab va boshqa vaqt.",
        },
        tips: [
          { en: "Use I'm having… for your plan and on + day, at + time, in + month.", ru: "Для плана — I'm having…; on + день, at + время, in + месяц.", uz: "Reja uchun I'm having…; on + kun, at + vaqt, in + oy." },
          { en: "In the reply: Thanks for inviting me → sorry + because → How about…?", ru: "В ответе: Thanks for inviting me → извинение + because → How about…?", uz: "Javobda: Thanks for inviting me → uzr + because → How about…?" },
          { en: "Check the -ing forms: thanks for inviting, how about meeting, looking forward to seeing.", ru: "Проверьте формы -ing: thanks for inviting, how about meeting, looking forward to seeing.", uz: "-ing shakllarini tekshiring: thanks for inviting, how about meeting, looking forward to seeing." },
        ],
        model: "Hi everyone,\nGreat news: I've finished all my exams! To celebrate, I'm having a picnic in Babur Park on Sunday 22 June, and I'd love you all to come. We're meeting at the main gate at four o'clock, and we'll stay until about eight. I'm bringing fruit and samsa, so you don't need to bring food, but please bring a drink and a ball. Can you let me know by Thursday?\nHope to see you there!\nDilnoza\n\nHi Dilnoza,\nThanks for inviting me! Unfortunately, I can't come because I'm visiting my grandparents in Samarkand that weekend. What a shame! How about having coffee next Tuesday instead?\nAziz",
        modelTr: {
          ru: "Привет всем! Отличная новость: я сдала все экзамены! Чтобы отпраздновать, я устраиваю пикник в парке Бабура в воскресенье, 22 июня, и очень хочу, чтобы вы все пришли. Встречаемся у главного входа в четыре часа и будем там примерно до восьми. Я принесу фрукты и самсу, так что еду брать не нужно, но, пожалуйста, возьмите напиток и мяч. Сообщите мне до четверга? Надеюсь вас увидеть! Дилноза. — Привет, Дилноза! Спасибо за приглашение! К сожалению, я не смогу прийти, потому что в эти выходные навещаю бабушку и дедушку в Самарканде. Как жаль! Может, лучше выпьем кофе в следующий вторник? Азиз.",
          uz: "Hammaga salom! Zo‘r yangilik: barcha imtihonlarimni topshirib bo‘ldim! Shuni nishonlash uchun 22-iyun, yakshanba kuni Bobur bog‘ida piknik qilyapman va hammangiz kelsangiz juda xursand bo‘laman. Soat to‘rtda asosiy darvoza oldida uchrashamiz va taxminan sakkizgacha qolamiz. Men meva va somsa olib kelaman, shuning uchun ovqat olib kelish shart emas, lekin iltimos, ichimlik va to‘p olib keling. Payshanbagacha menga xabar bera olasizmi? Sizlarni ko‘rishga umid qilaman! Dilnoza. — Salom, Dilnoza! Taklif qilganing uchun rahmat! Afsuski, kela olmayman, chunki o‘sha dam olish kunlari Samarqandga buvim va bobomnikiga boraman. Qanday afsus! Uning o‘rniga keyingi seshanba kofe ichsak-chi? Aziz.",
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Sound friendly: your voice goes up on love and down at the end of sorry.",
          ru: "Послушайте и повторите. Говорите дружелюбно: голос поднимается на love и понижается в конце sorry.",
          uz: "Tinglang va takrorlang. Do‘stona gapiring: ovoz love so‘zida ko‘tariladi, sorry oxirida pasayadi.",
        },
        lines: [
          { voice: "f", text: "I'm having a party on Saturday. Would you like to come?", tr: { ru: "У меня вечеринка в субботу. Хочешь прийти?", uz: "Shanba kuni bazm qilyapman. Kelishni xohlaysanmi?" } },
          { voice: "m", text: "Thanks for inviting me! I'd love to come.", tr: { ru: "Спасибо за приглашение! С удовольствием приду.", uz: "Taklif qilganing uchun rahmat! Albatta kelaman." } },
          { voice: "f2", text: "I'm really sorry, but I can't come because I'm working that day.", tr: { ru: "Мне очень жаль, но я не смогу, потому что в этот день работаю.", uz: "Juda afsusdaman, lekin kela olmayman, chunki o‘sha kuni ishlayman." } },
          { voice: "m2", text: "How about meeting next week instead?", tr: { ru: "Может, лучше встретимся на следующей неделе?", uz: "Uning o‘rniga keyingi hafta uchrashsak-chi?" } },
        ],
      },
    ],
    quiz: [
      {
        id: "a2-invite-write-q1", kind: "mc", instr: CHOOSE_SENT,
        prompt: "You can't go to your friend's birthday party. Which reply is best?",
        options: ["Thanks for inviting me! Unfortunately, I can't come because I'm ill. How about lunch next week?", "No, thanks. I'm ill.", "I don't come. Sorry."], answer: 0,
        hint: { en: "Thanks + sorry + reason + another time.", ru: "Благодарность + извинение + причина + другое время.", uz: "Rahmat + uzr + sabab + boshqa vaqt." },
        why: { en: "The first reply thanks, refuses politely, gives a reason and suggests another time.", ru: "Первый ответ благодарит, вежливо отказывает, называет причину и предлагает другое время.", uz: "Birinchi javob minnatdorchilik bildiradi, muloyim rad etadi, sabab aytadi va boshqa vaqt taklif qiladi." },
      },
      {
        id: "a2-invite-write-q2", kind: "fill", instr: ONE_WORD,
        prompt: "Thanks for the invitation! I'd love ___ come.",
        answer: ["to"],
        tr: { ru: "Спасибо за приглашение! С удовольствием приду.", uz: "Taklif uchun rahmat! Albatta kelaman." },
        hint: { en: "I'd love + ? + verb", ru: "I'd love + ? + глагол", uz: "I'd love + ? + fe’l" },
        why: { en: "I'd love to come.", ru: "I'd love to come. — после would love нужен to.", uz: "I'd love to come. — would love dan keyin to kerak." },
      },
      {
        id: "a2-invite-write-q3", kind: "fix", instr: FIX,
        sentence: "Can you let me knowing by Friday?", at: 4, answer: ["know"],
        hint: { en: "let + me + base verb", ru: "let + me + начальная форма глагола", uz: "let + me + fe’lning asosiy shakli" },
        why: { en: "let me know — after let + person use the base verb.", ru: "let me know — после let + человек глагол без окончаний.", uz: "let me know — let + odamdan keyin fe’l qo‘shimchasiz keladi." },
      },
      {
        id: "a2-invite-write-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "time", "does", "the", "party", "start?"],
        tr: { ru: "Во сколько начинается вечеринка?", uz: "Bazm soat nechada boshlanadi?" },
        hint: { en: "What time + does + subject + verb?", ru: "What time + does + подлежащее + глагол?", uz: "What time + does + ega + fe’l?" },
        why: { en: "What time does the party start?", ru: "What time does the party start? — Во сколько начинается вечеринка?", uz: "What time does the party start? — Bazm soat nechada boshlanadi?" },
      },
      {
        id: "a2-invite-write-q5", kind: "multi", instr: { en: "Choose all the things a good invitation should include.", ru: "Выберите всё, что должно быть в хорошем приглашении.", uz: "Yaxshi taklifnomada bo‘lishi kerak bo‘lgan barcha narsalarni tanlang." },
        prompt: "A good invitation includes…",
        options: ["the day and time", "the place or address", "a request for a reply", "your exam results", "the reason for the party"], answer: [0, 1, 2, 4],
        hint: { en: "What does a guest need to know?", ru: "Что нужно знать гостю?", uz: "Mehmon nimani bilishi kerak?" },
        why: { en: "Guests need the reason, day, time, place and when to reply. Exam results are not needed.", ru: "Гостям нужны повод, день, время, место и срок ответа. Результаты экзаменов не нужны.", uz: "Mehmonlarga sabab, kun, vaqt, joy va javob muddati kerak. Imtihon natijalari kerak emas." },
      },
    ],
  },
  {
    id: "a2-photo-speak", level: "a2", unit: "a2-u18", title: "Speaking: describing a photo",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to describe a photo for about a minute: say what it shows, where things are, what people are doing, guess who they are and how they feel, and give your opinion.",
      ru: "Вы научитесь описывать фотографию примерно минуту: говорить, что на ней, где что находится, что делают люди, предполагать, кто они и что чувствуют, и высказывать своё мнение.",
      uz: "Siz suratni taxminan bir daqiqa tasvirlab berishni o‘rganasiz: unda nima borligini, narsalar qayerdaligini, odamlar nima qilayotganini aytish, ular kimligi va o‘zlarini qanday his qilayotganini taxmin qilish va o‘z fikringizni bildirish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A plan for describing a photo", ru: "План описания фотографии", uz: "Suratni tasvirlash rejasi" },
        body: {
          en: "In an exam or in a conversation, don't just list things (a tree, a man, a dog…). Follow a plan: start with the big picture, then go round the photo from place to place, then say what people are doing and guess more. When you are not sure, don't stop: use I think…, maybe… or They might be…. Finish with your opinion.",
          ru: "На экзамене или в разговоре не перечисляйте просто предметы (a tree, a man, a dog…). Следуйте плану: сначала общая картина, потом обойдите фото от места к месту, затем скажите, что делают люди, и сделайте предположения. Если не уверены, не останавливайтесь: говорите I think…, maybe… или They might be…. Закончите своим мнением.",
          uz: "Imtihonda yoki suhbatda narsalarni shunchaki sanab o‘tmang (a tree, a man, a dog…). Rejaga amal qiling: avval umumiy manzara, keyin suratni joydan joyga aylanib chiqing, so‘ng odamlar nima qilayotganini ayting va taxmin qiling. Ishonchingiz komil bo‘lmasa, to‘xtamang: I think…, maybe… yoki They might be… deng. O‘z fikringiz bilan yakunlang.",
        },
        rules: [
          { en: "1. Topic: This photo shows… / In the picture I can see…", ru: "1. Тема: This photo shows… / In the picture I can see…", uz: "1. Mavzu: This photo shows… / In the picture I can see…" },
          { en: "2. Places: on the left · on the right · in the middle · in the background · in the foreground · in the top left corner.", ru: "2. Места: on the left (слева) · on the right (справа) · in the middle (в центре) · in the background (на заднем плане) · in the foreground (на переднем плане) · in the top left corner (в верхнем левом углу).", uz: "2. Joylar: on the left (chapda) · on the right (o‘ngda) · in the middle (o‘rtada) · in the background (orqa fonda) · in the foreground (old planda) · in the top left corner (yuqori chap burchakda)." },
          { en: "3. Actions: present continuous: A man is sitting… Two girls are playing…", ru: "3. Действия — Present Continuous: A man is sitting… Two girls are playing…", uz: "3. Harakatlar — Present Continuous: A man is sitting… Two girls are playing…" },
          { en: "4. Guesses: They look happy. · He looks like a teacher. · They might be a family. · Maybe it's spring.  5. Opinion: I like this photo because…", ru: "4. Догадки: They look happy. · He looks like a teacher. · They might be a family. · Maybe it's spring.  5. Мнение: I like this photo because…", uz: "4. Taxminlar: They look happy. · He looks like a teacher. · They might be a family. · Maybe it's spring.  5. Fikr: I like this photo because…" },
        ],
        pattern: "topic → places → actions (is / are + -ing) → guesses (look, might) → opinion",
      },
      {
        t: "explain",
        head: { en: "Grammar for photos: is -ing, look, look like, might", ru: "Грамматика для фото: is -ing, look, look like, might", uz: "Surat uchun grammatika: is -ing, look, look like, might" },
        body: {
          en: "A photo shows one moment, so use the present continuous for actions: A woman is holding a baby, not A woman holds a baby. Use there is / there are for things: There's a big table in the middle. To say how people seem, use look + adjective (They look tired) but look like + noun (He looks like a doctor). For guesses, use might + base verb, with no to and no -s: She might be his sister.",
          ru: "Фото показывает один момент, поэтому для действий используйте Present Continuous: A woman is holding a baby, а не A woman holds a baby. Для предметов — there is / there are: There's a big table in the middle. Чтобы сказать, как люди выглядят, используйте look + прилагательное (They look tired), но look like + существительное (He looks like a doctor). Для предположений — might + глагол без to и без -s: She might be his sister.",
          uz: "Surat bir lahzani ko‘rsatadi, shuning uchun harakatlar uchun Present Continuous ishlating: A woman is holding a baby, A woman holds a baby emas. Narsalar uchun there is / there are: There's a big table in the middle. Odamlar qanday ko‘rinishini aytish uchun look + sifat (They look tired), lekin look like + ot (He looks like a doctor). Taxmin uchun might + to siz va -s siz fe’l: She might be his sister.",
        },
        rules: [
          { en: "+ He is smiling. · They are playing.  − She isn't looking at the camera.  ? What is the man doing?", ru: "+ He is smiling. · They are playing.  − She isn't looking at the camera.  ? What is the man doing?", uz: "+ He is smiling. · They are playing.  − She isn't looking at the camera.  ? What is the man doing?" },
          { en: "look + adjective: She looks happy / tired / worried.  look like + noun: It looks like a wedding.", ru: "look + прилагательное: She looks happy / tired / worried.  look like + существительное: It looks like a wedding (похоже на свадьбу).", uz: "look + sifat: She looks happy / tired / worried.  look like + ot: It looks like a wedding (to‘yga o‘xshaydi)." },
          { en: "might + base verb: They might be tourists. He might work here. (not might to be, not might is)", ru: "might + начальная форма: They might be tourists. He might work here. (не might to be, не might is)", uz: "might + asosiy fe’l: They might be tourists. He might work here. (might to be emas, might is emas)" },
          { en: "Don't use the present simple for what is happening in the photo: A boy runs → A boy is running.", ru: "Не используйте Present Simple для того, что происходит на фото: A boy runs → A boy is running.", uz: "Suratda bo‘layotgan narsa uchun Present Simple ishlatmang: A boy runs → A boy is running." },
        ],
        pattern: "is / are + -ing · look + adj · look like + noun · might + verb",
      },
      {
        t: "examples",
        items: [
          { en: "This photo shows a family having a picnic in a park.", tr: { ru: "На этой фотографии семья на пикнике в парке.", uz: "Bu suratda bog‘da piknik qilayotgan oila tasvirlangan." }, hl: "This photo shows" },
          { en: "In the picture I can see a big blanket with lots of food on it.", tr: { ru: "На снимке я вижу большое покрывало с кучей еды.", uz: "Suratda ustida ko‘p ovqat bo‘lgan katta dasturxonni ko‘ryapman." }, hl: "In the picture I can see" },
          { en: "On the left, an old man is sitting under a tree.", tr: { ru: "Слева под деревом сидит пожилой мужчина.", uz: "Chapda bir keksa odam daraxt tagida o‘tiribdi." }, hl: "is sitting", note: { en: "is sitting, not sits: the photo shows now.", ru: "is sitting, а не sits: фото показывает «сейчас».", uz: "sits emas, is sitting: surat «hozir»ni ko‘rsatadi." } },
          { en: "On the right, two children are playing football.", tr: { ru: "Справа двое детей играют в футбол.", uz: "O‘ngda ikki bola futbol o‘ynayapti." }, hl: "On the right" },
          { en: "In the background there are some mountains.", tr: { ru: "На заднем плане видны горы.", uz: "Orqa fonda tog‘lar bor." }, hl: "In the background" },
          { en: "In the foreground there's a small dog.", tr: { ru: "На переднем плане маленькая собака.", uz: "Old planda kichkina it bor." }, hl: "In the foreground" },
          { en: "The woman in the middle is holding a baby.", tr: { ru: "Женщина в центре держит на руках малыша.", uz: "O‘rtadagi ayol chaqaloqni ko‘tarib turibdi." }, hl: "in the middle" },
          { en: "They all look happy and relaxed.", tr: { ru: "Все выглядят счастливыми и спокойными.", uz: "Hammasi xursand va xotirjam ko‘rinadi." }, hl: "look happy" },
          { en: "The man with the hat looks like a grandfather.", tr: { ru: "Мужчина в шляпе похож на дедушку.", uz: "Shlyapali odam bobolarga o‘xshaydi." }, hl: "looks like", note: { en: "look like + noun; look + adjective.", ru: "look like + существительное; look + прилагательное.", uz: "look like + ot; look + sifat." } },
          { en: "They might be celebrating Navruz.", tr: { ru: "Возможно, они празднуют Навруз.", uz: "Ular Navro‘zni nishonlayotgan bo‘lishi mumkin." }, hl: "might be" },
          { en: "Maybe it's spring, because the trees are green.", tr: { ru: "Может быть, это весна, потому что деревья зелёные.", uz: "Balki bahordir, chunki daraxtlar yashil." }, hl: "Maybe" },
          { en: "I like this photo because it reminds me of my family.", tr: { ru: "Мне нравится это фото, потому что оно напоминает мне о моей семье.", uz: "Bu surat menga yoqadi, chunki u oilamni eslatadi." }, hl: "reminds me of" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "background", ipa: "/ˈbæk.ɡraʊnd/", pos: "noun", def: { en: "the part of a picture that is far away, behind the main things", ru: "дальняя часть картинки, позади главного", uz: "rasmning uzoqdagi, asosiy narsalar ortidagi qismi" }, tr: { ru: "задний план", uz: "orqa fon" }, ex: "There's a castle in the background.", exTr: { ru: "На заднем плане замок.", uz: "Orqa fonda qal’a bor." } },
          { w: "foreground", ipa: "/ˈfɔː.ɡraʊnd/", pos: "noun", def: { en: "the part of a picture that is nearest to you", ru: "ближняя к вам часть картинки", uz: "rasmning sizga eng yaqin qismi" }, tr: { ru: "передний план", uz: "old plan" }, ex: "In the foreground there are some flowers.", exTr: { ru: "На переднем плане цветы.", uz: "Old planda gullar bor." } },
          { w: "in the middle", ipa: "/ɪn ðə ˈmɪd.əl/", pos: "phrase", def: { en: "in the centre", ru: "в центре, посередине", uz: "markazda, o‘rtada" }, tr: { ru: "посередине", uz: "o‘rtada" }, ex: "The bride is standing in the middle.", exTr: { ru: "Невеста стоит в центре.", uz: "Kelin o‘rtada turibdi." } },
          { w: "corner", ipa: "/ˈkɔː.nə/", pos: "noun", def: { en: "the place where two sides or edges meet", ru: "место, где встречаются две стороны", uz: "ikki tomon uchrashadigan joy" }, tr: { ru: "угол", uz: "burchak" }, ex: "There's a clock in the top right corner.", exTr: { ru: "В правом верхнем углу часы.", uz: "Yuqori o‘ng burchakda soat bor." } },
          { w: "look", ipa: "/lʊk/", pos: "verb", def: { en: "to seem; it goes with an adjective: look happy, look tired", ru: "выглядеть; употребляется с прилагательным: look happy, look tired", uz: "ko‘rinmoq; sifat bilan keladi: look happy, look tired" }, tr: { ru: "выглядеть", uz: "ko‘rinmoq" }, ex: "You look tired today.", exTr: { ru: "Ты сегодня выглядишь уставшим.", uz: "Bugun charchagan ko‘rinasan." } },
          { w: "look like", ipa: "/ˈlʊk laɪk/", pos: "phrase", def: { en: "to be similar to; it goes with a noun: look like a teacher", ru: "быть похожим на; употребляется с существительным: look like a teacher", uz: "o‘xshamoq; ot bilan keladi: look like a teacher" }, tr: { ru: "быть похожим на", uz: "o‘xshamoq" }, ex: "It looks like a birthday party.", exTr: { ru: "Похоже на день рождения.", uz: "Bu tug‘ilgan kun bazmiga o‘xshaydi." } },
          { w: "might", ipa: "/maɪt/", pos: "modal verb", def: { en: "used when something is possible but you are not sure", ru: "используется, когда что-то возможно, но вы не уверены", uz: "biror narsa mumkin, lekin ishonchingiz komil emasligini bildiradi" }, tr: { ru: "может быть, возможно", uz: "…bo‘lishi mumkin" }, ex: "She might be his sister.", exTr: { ru: "Возможно, она его сестра.", uz: "U uning singlisi bo‘lishi mumkin." } },
          { w: "blanket", ipa: "/ˈblæŋ.kɪt/", pos: "noun", def: { en: "a large piece of soft cloth; you sit on it at a picnic or use it on a bed", ru: "большой кусок мягкой ткани; на нём сидят на пикнике или им укрываются", uz: "katta yumshoq mato; piknikda ustida o‘tiriladi yoki ko‘rpa sifatida ishlatiladi" }, tr: { ru: "покрывало, плед", uz: "adyol, yoyma" }, ex: "We put a blanket on the grass.", exTr: { ru: "Мы постелили плед на траву.", uz: "Maysaga yoyma yozdik." } },
          { w: "smile", ipa: "/smaɪl/", pos: "verb", def: { en: "to make a happy face with your mouth", ru: "улыбаться", uz: "jilmaymoq" }, tr: { ru: "улыбаться", uz: "jilmaymoq" }, ex: "Everyone in the photo is smiling.", exTr: { ru: "Все на фото улыбаются.", uz: "Suratdagi hamma jilmayib turibdi." } },
          { w: "relaxed", ipa: "/rɪˈlækst/", pos: "adjective", def: { en: "calm and not worried", ru: "спокойный, расслабленный", uz: "xotirjam, bezovta emas" }, tr: { ru: "расслабленный", uz: "xotirjam" }, ex: "They look very relaxed on the beach.", exTr: { ru: "На пляже они выглядят очень расслабленными.", uz: "Ular plyajda juda xotirjam ko‘rinadi." } },
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей, многолюдный", uz: "odam bilan to‘la" }, tr: { ru: "многолюдный", uz: "gavjum" }, ex: "The bazaar looks very crowded.", exTr: { ru: "Базар выглядит очень многолюдным.", uz: "Bozor juda gavjum ko‘rinadi." } },
          { w: "remind (someone) of", ipa: "/rɪˈmaɪnd əv/", pos: "verb", def: { en: "to make you think of another person, place or time", ru: "напоминать о другом человеке, месте или времени", uz: "boshqa odam, joy yoki vaqtni eslatmoq" }, tr: { ru: "напоминать о", uz: "eslatmoq" }, ex: "This song reminds me of school.", exTr: { ru: "Эта песня напоминает мне о школе.", uz: "Bu qo‘shiq menga maktabni eslatadi." } },
        ],
      },
      {
        t: "listen",
        title: "Madina describes a photo",
        intro: {
          en: "Madina is in a speaking exam. She is describing a photo of a family picnic. Listen and notice her plan: topic, places, actions, guesses and opinion.",
          ru: "Мадина сдаёт устный экзамен. Она описывает фотографию семейного пикника. Послушайте и обратите внимание на её план: тема, места, действия, догадки и мнение.",
          uz: "Madina og‘zaki imtihon topshiryapti. U oilaviy piknik suratini tasvirlayapti. Tinglang va uning rejasiga e’tibor bering: mavzu, joylar, harakatlar, taxminlar va fikr.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "In this photo I can see a family having a picnic in a park.", tr: { ru: "На этой фотографии я вижу семью на пикнике в парке.", uz: "Bu suratda bog‘da piknik qilayotgan oilani ko‘ryapman." } },
          { who: "Madina", voice: "f", text: "I think it's spring, maybe Navruz, because the trees are green and there are flowers everywhere.", tr: { ru: "Думаю, это весна, может быть Навруз, потому что деревья зелёные и повсюду цветы.", uz: "Menimcha, bahor, balki Navro‘zdir, chunki daraxtlar yashil va hamma joyda gullar bor." } },
          { who: "Madina", voice: "f", text: "In the middle of the picture there's a big blanket with lots of food on it: bread, fruit and a big plate of plov.", tr: { ru: "В центре снимка большое покрывало с кучей еды: хлеб, фрукты и большое блюдо плова.", uz: "Suratning o‘rtasida ustida ko‘p ovqat bo‘lgan katta dasturxon bor: non, meva va katta laganda palov." } },
          { who: "Madina", voice: "f", text: "On the left, an old man is sitting under a tree. He's wearing a hat and he's smiling. He might be the grandfather.", tr: { ru: "Слева под деревом сидит пожилой мужчина. Он в шляпе и улыбается. Возможно, это дедушка.", uz: "Chapda bir keksa odam daraxt tagida o‘tiribdi. U shlyapa kiygan va jilmayib turibdi. U bobo bo‘lishi mumkin." } },
          { who: "Madina", voice: "f", text: "On the right, two children are playing football, and a woman is watching them.", tr: { ru: "Справа двое детей играют в футбол, а женщина смотрит на них.", uz: "O‘ngda ikki bola futbol o‘ynayapti, bir ayol esa ularni kuzatyapti." } },
          { who: "Madina", voice: "f", text: "In the background I can see some mountains and a few clouds.", tr: { ru: "На заднем плане я вижу горы и несколько облаков.", uz: "Orqa fonda tog‘lar va bir nechta bulutni ko‘ryapman." } },
          { who: "Madina", voice: "f", text: "Everyone looks happy and relaxed. They might be celebrating something.", tr: { ru: "Все выглядят счастливыми и спокойными. Возможно, они что-то празднуют.", uz: "Hamma xursand va xotirjam ko‘rinadi. Ular nimanidir nishonlayotgan bo‘lishi mumkin." } },
          { who: "Madina", voice: "f", text: "I really like this photo because it reminds me of my family's picnics in the mountains.", tr: { ru: "Мне очень нравится это фото, потому что оно напоминает мне пикники моей семьи в горах.", uz: "Bu surat menga juda yoqadi, chunki u oilamning tog‘dagi pikniklarini eslatadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "In the picture a man sits under a tree.", right: "In the picture a man is sitting under a tree.",
            why: { en: "A photo shows one moment: use the present continuous.", ru: "Фото показывает один момент: нужен Present Continuous.", uz: "Surat bir lahzani ko‘rsatadi: Present Continuous kerak." },
          },
          {
            wrong: "They look like happy.", right: "They look happy.",
            why: { en: "look + adjective (happy, tired); look like + noun (a family).", ru: "look + прилагательное (happy, tired); look like + существительное (a family).", uz: "look + sifat (happy, tired); look like + ot (a family)." },
          },
          {
            wrong: "He looks a doctor.", right: "He looks like a doctor.",
            why: { en: "Before a noun you need look like.", ru: "Перед существительным нужно look like.", uz: "Otdan oldin look like kerak." },
          },
          {
            wrong: "They might to be a family.", right: "They might be a family.",
            why: { en: "might + base verb, no to (like can and must).", ru: "might + глагол без to (как can и must).", uz: "might + to siz fe’l (can va must kabi)." },
          },
          {
            wrong: "In the back plan I can see mountains.", right: "In the background I can see mountains.",
            why: { en: "Russian «на заднем плане» = in the background. There is no back plan in English.", ru: "«На заднем плане» = in the background. Выражения back plan в английском нет.", uz: "«Orqa fonda» = in the background. Ingliz tilida back plan degan ibora yo‘q." },
          },
          {
            wrong: "On the left there are a tree.", right: "On the left there is a tree.",
            why: { en: "One thing → there is; two or more → there are.", ru: "Один предмет → there is; два и больше → there are.", uz: "Bitta narsa → there is; ikki va undan ko‘p → there are." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e1", kind: "listen", instr: LISTEN,
          say: "In this photo I can see a family having a picnic in a park.",
          prompt: "What does the photo show?",
          options: ["a family picnic in a park", "a wedding in a restaurant", "a football match at a stadium"], answer: 0,
          hint: { en: "Listen to the first sentence: the topic.", ru: "Слушайте первое предложение — тему.", uz: "Birinchi gapni tinglang — mavzu." },
          why: { en: "a family having a picnic in a park.", ru: "a family having a picnic in a park — семья на пикнике в парке.", uz: "a family having a picnic in a park — bog‘da piknik qilayotgan oila." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e2", kind: "listen", instr: LISTEN,
          say: "I think it's spring, maybe Navruz, because the trees are green and there are flowers everywhere.",
          prompt: "Why does Madina think it's spring?",
          options: ["The trees are green and there are flowers.", "People are wearing coats.", "It's raining."], answer: 0,
          hint: { en: "Listen after because.", ru: "Слушайте после because.", uz: "because dan keyin tinglang." },
          why: { en: "because the trees are green and there are flowers everywhere.", ru: "because the trees are green and there are flowers — деревья зелёные и повсюду цветы.", uz: "because the trees are green and there are flowers — daraxtlar yashil va hamma joyda gullar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e3", kind: "listen", instr: LISTEN,
          say: "On the left, an old man is sitting under a tree. He's wearing a hat and he's smiling.",
          prompt: "Where is the old man?",
          options: ["on the left, under a tree", "on the right, near the children", "in the middle, on the blanket"], answer: 0,
          hint: { en: "Left or right?", ru: "Слева или справа?", uz: "Chapdami yoki o‘ngdami?" },
          why: { en: "On the left, an old man is sitting under a tree.", ru: "On the left… under a tree — слева, под деревом.", uz: "On the left… under a tree — chapda, daraxt tagida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e4", kind: "listen", instr: LISTEN,
          say: "On the right, two children are playing football, and a woman is watching them.",
          prompt: "What is the woman on the right doing?",
          options: ["watching the children", "playing football", "cooking plov"], answer: 0,
          wrong: { 1: { en: "The children are playing football, not the woman.", ru: "В футбол играют дети, а не женщина.", uz: "Futbolni ayol emas, bolalar o‘ynayapti." } },
          hint: { en: "Listen for a woman is…", ru: "Слушайте a woman is…", uz: "a woman is… ni tinglang." },
          why: { en: "a woman is watching them = she is watching the children.", ru: "a woman is watching them — она смотрит на детей.", uz: "a woman is watching them — u bolalarni kuzatyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e5", kind: "listen", instr: LISTEN,
          say: "In the background I can see some mountains and a few clouds.",
          prompt: "What is in the background?",
          options: ["mountains and clouds", "a river and a bridge", "tall buildings"], answer: 0,
          hint: { en: "background = far away, at the back.", ru: "background = вдали, позади.", uz: "background = uzoqda, orqada." },
          why: { en: "some mountains and a few clouds.", ru: "some mountains and a few clouds — горы и облака.", uz: "some mountains and a few clouds — tog‘lar va bulutlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e6", kind: "listen", instr: LISTEN,
          say: "Everyone looks happy and relaxed. They might be celebrating something.",
          prompt: "Which sentence is a guess, not a fact?",
          options: ["They might be celebrating something.", "Everyone looks happy.", "There's a big blanket."], answer: 0,
          hint: { en: "Which word shows that Madina is not sure?", ru: "Какое слово показывает, что Мадина не уверена?", uz: "Qaysi so‘z Madinaning ishonchi komil emasligini ko‘rsatadi?" },
          why: { en: "might = maybe, it's a guess.", ru: "might = возможно, это предположение.", uz: "might = balki, bu taxmin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e7", kind: "match", instr: MATCH,
          pairs: [
            { en: "in the background", m: { en: "far away, at the back", ru: "на заднем плане", uz: "orqa fonda" } },
            { en: "in the foreground", m: { en: "near you, at the front", ru: "на переднем плане", uz: "old planda" } },
            { en: "on the left", m: { en: "on the side of your left hand", ru: "слева", uz: "chapda" } },
            { en: "in the middle", m: { en: "in the centre", ru: "в центре", uz: "o‘rtada" } },
            { en: "in the top right corner", m: { en: "at the top, on the right side", ru: "в правом верхнем углу", uz: "yuqori o‘ng burchakda" } },
          ],
          hint: { en: "back = задний / orqa, front = передний / old.", ru: "back — задний, front — передний.", uz: "back — orqa, front — old." },
          why: { en: "background — at the back; foreground — at the front; left; middle = centre; top right corner.", ru: "background — задний план; foreground — передний; left — слева; middle — центр; top right corner — правый верхний угол.", uz: "background — orqa fon; foreground — old plan; left — chap; middle — o‘rta; top right corner — yuqori o‘ng burchak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e8", kind: "mc", instr: CHOOSE,
          prompt: "The man in the white coat ___ a doctor.",
          options: ["looks like", "looks", "look like"], answer: 0,
          wrong: {
            1: { en: "Before a noun (a doctor) you need look like.", ru: "Перед существительным (a doctor) нужно look like.", uz: "Otdan (a doctor) oldin look like kerak." },
            2: { en: "The man = he → looks.", ru: "The man = he → looks с -s.", uz: "The man = he → looks, -s bilan." },
          },
          hint: { en: "a doctor is a noun.", ru: "a doctor — существительное.", uz: "a doctor — ot." },
          why: { en: "He looks like a doctor: look like + noun, -s for he.", ru: "He looks like a doctor: look like + существительное, -s для he.", uz: "He looks like a doctor: look like + ot, he uchun -s." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e9", kind: "mc", instr: CHOOSE,
          prompt: "The girl on the left ___ tired.",
          options: ["looks", "looks like", "is look"], answer: 0,
          wrong: { 1: { en: "tired is an adjective: no like.", ru: "tired — прилагательное: like не нужно.", uz: "tired — sifat: like kerak emas." } },
          hint: { en: "tired is an adjective.", ru: "tired — прилагательное.", uz: "tired — sifat." },
          why: { en: "look + adjective: She looks tired.", ru: "look + прилагательное: She looks tired.", uz: "look + sifat: She looks tired." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e10", kind: "fill", instr: FILL_VERB,
          prompt: "In the middle, a young woman ___ a baby. (hold)",
          answer: ["is holding", "'s holding"],
          tr: { ru: "В центре молодая женщина держит малыша.", uz: "O‘rtada yosh ayol chaqaloqni ko‘tarib turibdi." },
          hint: { en: "What is happening in the photo: is + -ing.", ru: "Что происходит на фото: is + -ing.", uz: "Suratda nima bo‘lyapti: is + -ing." },
          why: { en: "a young woman is holding a baby — present continuous for a photo.", ru: "is holding — Present Continuous для описания фото.", uz: "is holding — surat tasviri uchun Present Continuous." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e11", kind: "fill", instr: ONE_WORD,
          prompt: "I'm not sure, but they ___ be tourists.",
          answer: ["might", "may", "could"],
          tr: { ru: "Я не уверен, но, возможно, это туристы.", uz: "Aniq bilmayman, lekin ular sayyohlar bo‘lishi mumkin." },
          hint: { en: "A modal verb for a guess.", ru: "Модальный глагол для догадки.", uz: "Taxmin uchun modal fe’l." },
          why: { en: "They might be tourists — might = maybe.", ru: "They might be tourists — might = возможно.", uz: "They might be tourists — might = balki." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e12", kind: "fix", instr: FIX,
          sentence: "In the backside I can see some mountains.", at: 2, answer: ["background"],
          hint: { en: "«на заднем плане» / «orqa fonda»", ru: "«на заднем плане»", uz: "«orqa fonda»" },
          why: { en: "In the background I can see some mountains.", ru: "In the background — на заднем плане.", uz: "In the background — orqa fonda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e13", kind: "fix", instr: FIX,
          sentence: "They might are brothers, because they look the same.", at: 2, answer: ["be"],
          hint: { en: "might + base verb", ru: "might + начальная форма глагола", uz: "might + fe’lning asosiy shakli" },
          why: { en: "They might be brothers — after might use be, not are.", ru: "They might be brothers — после might нужно be, а не are.", uz: "They might be brothers — might dan keyin are emas, be keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e14", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "you", "think", "they", "look", "happy?"],
          tr: { ru: "Почему ты думаешь, что они выглядят счастливыми?", uz: "Nega ularni xursand ko‘rinadi deb o‘ylaysan?" },
          hint: { en: "Why + do + you + think…", ru: "Why + do + you + think…", uz: "Why + do + you + think…" },
          why: { en: "Why do you think they look happy? — an examiner's question.", ru: "Why do you think they look happy? — типичный вопрос экзаменатора.", uz: "Why do you think they look happy? — imtihon oluvchining odatiy savoli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e15", kind: "order", instr: ORDER,
          words: ["This", "photo", "reminds", "me", "of", "my", "grandparents."],
          tr: { ru: "Это фото напоминает мне о бабушке и дедушке.", uz: "Bu surat menga buvim va bobomni eslatadi." },
          hint: { en: "remind + person + of + …", ru: "remind + человек + of + …", uz: "remind + odam + of + …" },
          why: { en: "This photo reminds me of my grandparents.", ru: "remind me of — напоминать мне о.", uz: "remind me of — menga …ni eslatmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e16", kind: "dict", instr: DICT,
          say: "In the background I can see some mountains.",
          answer: ["In the background I can see some mountains.", "In the background, I can see some mountains."],
          hint: { en: "background: back + ground.", ru: "background: back + ground.", uz: "background: back + ground." },
          why: { en: "In the background I can see some mountains.", ru: "In the background I can see some mountains. — На заднем плане я вижу горы.", uz: "In the background I can see some mountains. — Orqa fonda tog‘larni ko‘ryapman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e17", kind: "dict", instr: DICT,
          say: "They might be on holiday.",
          answer: ["They might be on holiday."],
          hint: { en: "Five words. might + be.", ru: "Пять слов. might + be.", uz: "Besh so‘z. might + be." },
          why: { en: "They might be on holiday.", ru: "They might be on holiday. — Возможно, они в отпуске.", uz: "They might be on holiday. — Ular ta’tilda bo‘lishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-photo-speak-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences describe a photo correctly?",
          options: ["On the left, a man is reading a newspaper.", "In the middle there is a big table.", "They look like happy.", "A girl sits on the right.", "They might be students."], answer: [0, 1, 4],
          hint: { en: "Check: is + -ing, look + adjective.", ru: "Проверьте: is + -ing, look + прилагательное.", uz: "Tekshiring: is + -ing, look + sifat." },
          why: { en: "Wrong: They look happy (no like); A girl is sitting on the right.", ru: "Неверно: They look happy (без like); A girl is sitting on the right.", uz: "Xato: They look happy (like siz); A girl is sitting on the right." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Madina's key sentences. Then find a photo on your phone and describe it in the same way for one minute.",
          ru: "Послушайте и повторите главные фразы Мадины. Затем найдите фото в телефоне и опишите его так же в течение минуты.",
          uz: "Madinaning asosiy gaplarini tinglang va takrorlang. Keyin telefoningizdan bir surat topib, uni xuddi shunday bir daqiqa tasvirlang.",
        },
        lines: [
          { voice: "f", text: "In this photo I can see a family having a picnic.", tr: { ru: "На этой фотографии я вижу семью на пикнике.", uz: "Bu suratda piknik qilayotgan oilani ko‘ryapman." } },
          { voice: "f", text: "On the left, an old man is sitting under a tree.", tr: { ru: "Слева под деревом сидит пожилой мужчина.", uz: "Chapda keksa odam daraxt tagida o‘tiribdi." } },
          { voice: "f", text: "In the background there are some mountains.", tr: { ru: "На заднем плане горы.", uz: "Orqa fonda tog‘lar bor." } },
          { voice: "f", text: "They look happy. They might be celebrating Navruz.", tr: { ru: "Они выглядят счастливыми. Возможно, они празднуют Навруз.", uz: "Ular xursand ko‘rinadi. Navro‘zni nishonlayotgan bo‘lishi mumkin." } },
          { voice: "f", text: "I like this photo because it reminds me of my family.", tr: { ru: "Мне нравится это фото, потому что оно напоминает мне о семье.", uz: "Bu surat menga yoqadi, chunki u oilamni eslatadi." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "A speaking exam. You are the Student: read the Student's answers aloud. Imagine a photo of a busy bazaar.",
          ru: "Устный экзамен. Вы — Student: читайте вслух ответы студента. Представьте фото оживлённого базара.",
          uz: "Og‘zaki imtihon. Siz — Student: talabaning javoblarini ovoz chiqarib o‘qing. Gavjum bozor suratini tasavvur qiling.",
        },
        lines: [
          { who: "Examiner", voice: "m", text: "Please describe the photo. What can you see?", tr: { ru: "Пожалуйста, опишите фото. Что вы видите?", uz: "Iltimos, suratni tasvirlang. Nimani ko‘ryapsiz?" } },
          { who: "Student", voice: "f", text: "This photo shows a busy bazaar. It looks very crowded.", tr: { ru: "На этом фото оживлённый базар. Он выглядит очень многолюдным.", uz: "Bu suratda gavjum bozor tasvirlangan. Juda odam ko‘p ko‘rinadi." } },
          { who: "Examiner", voice: "m", text: "What are the people doing?", tr: { ru: "Что делают люди?", uz: "Odamlar nima qilyapti?" } },
          { who: "Student", voice: "f", text: "On the right, a man is selling melons. In the foreground, a woman is buying bread.", tr: { ru: "Справа мужчина продаёт дыни. На переднем плане женщина покупает хлеб.", uz: "O‘ngda bir kishi qovun sotyapti. Old planda bir ayol non sotib olyapti." } },
          { who: "Examiner", voice: "m", text: "Where do you think it is?", tr: { ru: "Как вы думаете, где это?", uz: "Sizningcha, bu qayerda?" } },
          { who: "Student", voice: "f", text: "It might be Chorsu Bazaar in Tashkent, because I can see a big blue dome in the background.", tr: { ru: "Возможно, это базар Чорсу в Ташкенте, потому что на заднем плане я вижу большой синий купол.", uz: "Bu Toshkentdagi Chorsu bozori bo‘lishi mumkin, chunki orqa fonda katta ko‘k gumbazni ko‘ryapman." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Choose your favourite photo (from a holiday, a celebration or your family) and describe it in 50–80 words. Follow the plan: topic, places, actions, guesses or feelings, opinion.",
          ru: "Выберите любимое фото (с отдыха, праздника или семейное) и опишите его в 50–80 словах. Следуйте плану: тема, места, действия, догадки или чувства, мнение.",
          uz: "Sevimli suratingizni tanlang (ta’tildan, bayramdan yoki oilaviy) va uni 50–80 so‘zda tasvirlang. Rejaga amal qiling: mavzu, joylar, harakatlar, taxminlar yoki his-tuyg‘ular, fikr.",
        },
        tips: [
          { en: "Use at least three place phrases: on the left, in the middle, in the background.", ru: "Используйте минимум три выражения места: on the left, in the middle, in the background.", uz: "Kamida uchta joy iborasini ishlating: on the left, in the middle, in the background." },
          { en: "Actions in the photo: is / are + -ing.", ru: "Действия на фото: is / are + -ing.", uz: "Suratdagi harakatlar: is / are + -ing." },
          { en: "Finish with I like this photo because…", ru: "Закончите фразой I like this photo because…", uz: "I like this photo because… bilan tugating." },
        ],
        model: "This photo shows my cousin's wedding in Samarkand last summer. In the middle, the bride and groom are standing under a beautiful arch of flowers. On the left, my grandmother is smiling and holding my little brother. On the right, some young men are dancing. In the background you can see a lot of lights and tables with food. Everyone looks really happy. I love this photo because the whole family is together.",
        modelTr: {
          ru: "На этой фотографии свадьба моей двоюродной сестры в Самарканде прошлым летом. В центре жених и невеста стоят под красивой аркой из цветов. Слева моя бабушка улыбается и держит на руках моего младшего брата. Справа несколько молодых людей танцуют. На заднем плане видно много огней и столы с едой. Все выглядят очень счастливыми. Я обожаю это фото, потому что вся семья вместе.",
          uz: "Bu suratda o‘tgan yozda Samarqandda bo‘lgan amakimning qizining to‘yi tasvirlangan. O‘rtada kelin va kuyov gullardan yasalgan chiroyli ravoq ostida turibdi. Chapda buvim jilmayib, ukamni ko‘tarib turibdi. O‘ngda bir necha yigit raqsga tushyapti. Orqa fonda ko‘plab chiroqlar va ovqatli stollarni ko‘rish mumkin. Hamma juda xursand ko‘rinadi. Bu surat menga juda yoqadi, chunki butun oila birga.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-photo-speak-q1", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which sentence is correct for describing a photo?",
        options: ["Two boys are playing chess.", "Two boys play chess now.", "Two boys playing chess."], answer: 0,
        hint: { en: "are + -ing", ru: "are + -ing", uz: "are + -ing" },
        why: { en: "Present continuous: Two boys are playing chess.", ru: "Present Continuous: Two boys are playing chess.", uz: "Present Continuous: Two boys are playing chess." },
      },
      {
        id: "a2-photo-speak-q2", kind: "fill", instr: ONE_WORD,
        prompt: "She looks ___ her mother: they have the same eyes.",
        answer: ["like"],
        tr: { ru: "Она похожа на маму: у них одинаковые глаза.", uz: "U onasiga o‘xshaydi: ko‘zlari bir xil." },
        hint: { en: "look + ? + noun", ru: "look + ? + существительное", uz: "look + ? + ot" },
        why: { en: "look like + noun: She looks like her mother.", ru: "look like + существительное: She looks like her mother.", uz: "look like + ot: She looks like her mother." },
      },
      {
        id: "a2-photo-speak-q3", kind: "fix", instr: FIX,
        sentence: "The man on the right might is a tourist.", at: 6, answer: ["be"],
        hint: { en: "might + base verb", ru: "might + начальная форма", uz: "might + asosiy shakl" },
        why: { en: "might be — never might is.", ru: "might be — никогда не might is.", uz: "might be — hech qachon might is emas." },
      },
      {
        id: "a2-photo-speak-q4", kind: "mc", instr: CHOOSE,
        prompt: "The mountains are far away, behind the people. They are…",
        options: ["in the background", "in the foreground", "in the middle"], answer: 0,
        hint: { en: "far away, at the back", ru: "далеко, позади", uz: "uzoqda, orqada" },
        why: { en: "in the background = far away, at the back of the picture.", ru: "in the background — на заднем плане.", uz: "in the background — orqa fonda." },
      },
      {
        id: "a2-photo-speak-q5", kind: "listen", instr: LISTEN,
        say: "On the left, a girl is feeding some ducks. She looks about six years old.",
        prompt: "What is the girl doing?",
        options: ["feeding ducks", "riding a bike", "reading a book"], answer: 0,
        hint: { en: "Listen for is + -ing.", ru: "Слушайте is + -ing.", uz: "is + -ing ni tinglang." },
        why: { en: "a girl is feeding some ducks.", ru: "a girl is feeding some ducks — девочка кормит уток.", uz: "a girl is feeding some ducks — qizcha o‘rdaklarga yem beryapti." },
      },
    ],
  },
  {
    id: "a2-story-speak", level: "a2", unit: "a2-u18", title: "Speaking: telling a past story",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to tell a short story about something that happened to you: set the scene with the past continuous, tell the events with the past simple, use when and while, and put the story in order with first, then, suddenly and in the end.",
      ru: "Вы научитесь рассказывать короткую историю о том, что с вами случилось: описывать обстановку в Past Continuous, излагать события в Past Simple, использовать when и while и выстраивать рассказ словами first, then, suddenly и in the end.",
      uz: "Siz o‘zingiz bilan bo‘lgan voqea haqida qisqa hikoya qilishni o‘rganasiz: vaziyatni Past Continuous bilan tasvirlash, voqealarni Past Simple bilan aytish, when va while ni ishlatish hamda hikoyani first, then, suddenly va in the end so‘zlari bilan tartibga solish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Narrative tenses: past simple and past continuous", ru: "Времена для рассказа: Past Simple и Past Continuous", uz: "Hikoya zamonlari: Past Simple va Past Continuous" },
        body: {
          en: "Stories use two past tenses. The past continuous (was/were + -ing) paints the background: what was happening around you. The past simple tells the main events, one after another. When a short event interrupts a longer one, use when + past simple or while + past continuous. Don't use the past continuous for a list of events, and don't use it with state verbs like know, like or want.",
          ru: "В рассказах используются два прошедших времени. Past Continuous (was/were + -ing) рисует фон: что происходило вокруг. Past Simple передаёт главные события одно за другим. Когда короткое событие прерывает длительное, используйте when + Past Simple или while + Past Continuous. Не используйте Past Continuous для цепочки событий и с глаголами состояния: know, like, want.",
          uz: "Hikoyalarda ikki o‘tgan zamon ishlatiladi. Past Continuous (was/were + -ing) fonni chizadi: atrofda nima bo‘layotgan edi. Past Simple asosiy voqealarni birin-ketin aytadi. Qisqa voqea uzoq davom etayotgan harakatni bo‘lsa, when + Past Simple yoki while + Past Continuous ishlating. Voqealar ketma-ketligi uchun Past Continuous ishlatmang, uni know, like, want kabi holat fe’llari bilan ham ishlatmang.",
        },
        rules: [
          { en: "Past continuous: + I/he/she was walking · we/you/they were walking  − wasn't / weren't walking  ? Were you walking?", ru: "Past Continuous: + I/he/she was walking · we/you/they were walking  − wasn't / weren't walking  ? Were you walking?", uz: "Past Continuous: + I/he/she was walking · we/you/they were walking  − wasn't / weren't walking  ? Were you walking?" },
          { en: "Past simple: regular + -ed (stopped, waited); irregular: go → went, see → saw, give → gave, tell → told.", ru: "Past Simple: правильные + -ed (stopped, waited); неправильные: go → went, see → saw, give → gave, tell → told.", uz: "Past Simple: to‘g‘ri fe’llar + -ed (stopped, waited); noto‘g‘ri: go → went, see → saw, give → gave, tell → told." },
          { en: "Long action + short action: I was reading WHEN the phone rang. · WHILE I was reading, the phone rang.", ru: "Длительное + короткое действие: I was reading WHEN the phone rang. · WHILE I was reading, the phone rang.", uz: "Uzoq + qisqa harakat: I was reading WHEN the phone rang. · WHILE I was reading, the phone rang." },
          { en: "Events in order → past simple: I got up, had breakfast and left. (not I was getting up, I was having…)", ru: "События по порядку → Past Simple: I got up, had breakfast and left. (а не I was getting up, I was having…)", uz: "Ketma-ket voqealar → Past Simple: I got up, had breakfast and left. (I was getting up, I was having… emas)" },
        ],
        pattern: "background: was / were + -ing · events: past simple · while + was -ing · when + past simple",
      },
      {
        t: "explain",
        head: { en: "How to tell a good story", ru: "Как хорошо рассказать историю", uz: "Hikoyani qanday yaxshi aytish kerak" },
        body: {
          en: "A good spoken story has four parts. 1) Set the scene: when, where, who, and what was happening. 2) The problem or surprise: Suddenly… 3) What happened next: Then…, After that…. 4) The ending and your feelings: In the end…, I felt…. Use sequencing words so the listener can follow you. When you listen to a story, show interest: Really? Oh no! What happened next?",
          ru: "У хорошей устной истории четыре части. 1) Обстановка: когда, где, кто и что происходило. 2) Проблема или неожиданность: Suddenly… 3) Что было дальше: Then…, After that…. 4) Конец и ваши чувства: In the end…, I felt…. Используйте слова-связки, чтобы слушателю было легко следить за рассказом. Когда слушаете историю, проявляйте интерес: Really? Oh no! What happened next?",
          uz: "Yaxshi og‘zaki hikoya to‘rt qismdan iborat. 1) Vaziyat: qachon, qayerda, kim va nima bo‘layotgan edi. 2) Muammo yoki kutilmagan voqea: Suddenly… 3) Keyin nima bo‘ldi: Then…, After that…. 4) Yakun va his-tuyg‘ularingiz: In the end…, I felt…. Tinglovchi hikoyani kuzatib borishi uchun bog‘lovchi so‘zlardan foydalaning. Hikoya tinglaganingizda qiziqish bildiring: Really? Oh no! What happened next?",
        },
        rules: [
          { en: "Start: Last summer… · A few years ago… · One day… · It was a hot / rainy day.", ru: "Начало: Last summer… · A few years ago… · One day… · It was a hot / rainy day.", uz: "Boshlanish: Last summer… · A few years ago… · One day… · It was a hot / rainy day." },
          { en: "Order: First / At first → Then / After that → Suddenly → Finally / In the end.", ru: "Порядок: First / At first (сначала) → Then / After that (потом) → Suddenly (вдруг) → Finally / In the end (в конце концов).", uz: "Tartib: First / At first (avvaliga) → Then / After that (keyin) → Suddenly (birdan) → Finally / In the end (oxir-oqibat)." },
          { en: "in the end = finally, after problems. at the end OF something = at the last part: at the end of the film.", ru: "in the end = в конце концов, после трудностей. at the end OF something = в конце чего-то: at the end of the film.", uz: "in the end = oxir-oqibat, qiyinchiliklardan keyin. at the end OF something = biror narsaning oxirida: at the end of the film." },
          { en: "Feelings: I was so scared / surprised / happy. · It was the best day of my life.", ru: "Чувства: I was so scared / surprised / happy. · It was the best day of my life.", uz: "His-tuyg‘ular: I was so scared / surprised / happy. · It was the best day of my life." },
        ],
        pattern: "scene (was -ing) → Suddenly… → Then… → In the end… → feelings",
      },
      {
        t: "examples",
        items: [
          { en: "Last summer I was travelling to Samarkand by train.", tr: { ru: "Прошлым летом я ехал на поезде в Самарканд.", uz: "O‘tgan yozda poyezdda Samarqandga ketayotgan edim." }, hl: "was travelling", note: { en: "The past continuous sets the scene.", ru: "Past Continuous создаёт обстановку.", uz: "Past Continuous vaziyatni tasvirlaydi." } },
          { en: "We were sitting by the window and eating sandwiches.", tr: { ru: "Мы сидели у окна и ели бутерброды.", uz: "Biz deraza yonida o‘tirib, buterbrod yeyayotgan edik." }, hl: "were sitting" },
          { en: "While we were talking, the train suddenly stopped.", tr: { ru: "Пока мы разговаривали, поезд вдруг остановился.", uz: "Biz gaplashayotganimizda poyezd birdan to‘xtadi." }, hl: "While we were talking" },
          { en: "At first nobody knew what was happening.", tr: { ru: "Сначала никто не знал, что происходит.", uz: "Avvaliga hech kim nima bo‘layotganini bilmadi." }, hl: "At first" },
          { en: "Then the driver told us that a cow was standing on the track.", tr: { ru: "Потом машинист сказал нам, что на путях стоит корова.", uz: "Keyin mashinist bizga relsda sigir turganini aytdi." }, hl: "told" },
          { en: "I was reading a book when the lights went out.", tr: { ru: "Я читал книгу, когда погас свет.", uz: "Kitob o‘qiyotgan edim, shu payt chiroq o‘chib qoldi." }, hl: "when the lights went out", note: { en: "when + past simple for the short action.", ru: "when + Past Simple — для короткого действия.", uz: "when + Past Simple — qisqa harakat uchun." } },
          { en: "Suddenly, a big dog ran into the road.", tr: { ru: "Вдруг на дорогу выбежала большая собака.", uz: "Birdan yo‘lga katta it yugurib chiqdi." }, hl: "Suddenly" },
          { en: "After that, we started talking to the other passengers.", tr: { ru: "После этого мы начали разговаривать с другими пассажирами.", uz: "Shundan keyin boshqa yo‘lovchilar bilan gaplasha boshladik." }, hl: "After that" },
          { en: "In the end, we arrived two hours late.", tr: { ru: "В итоге мы приехали на два часа позже.", uz: "Oxir-oqibat ikki soat kechikib yetib keldik." }, hl: "In the end" },
          { en: "I was so surprised that I couldn't say anything.", tr: { ru: "Я был так удивлён, что не мог ничего сказать.", uz: "Shunchalik hayron bo‘ldimki, hech narsa deya olmadim." }, hl: "so surprised" },
          { en: "Really? What happened next?", tr: { ru: "Правда? А что было дальше?", uz: "Rostdanmi? Keyin nima bo‘ldi?" }, hl: "What happened next", note: { en: "A good listener asks questions like this.", ru: "Хороший слушатель задаёт такие вопросы.", uz: "Yaxshi tinglovchi shunday savollar beradi." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "suddenly", ipa: "/ˈsʌd.ən.li/", pos: "adverb", def: { en: "very quickly, when you don't expect it", ru: "очень быстро и неожиданно", uz: "juda tez va kutilmaganda" }, tr: { ru: "вдруг, внезапно", uz: "birdan, to‘satdan" }, ex: "Suddenly it started to rain.", exTr: { ru: "Вдруг пошёл дождь.", uz: "Birdan yomg‘ir yog‘a boshladi." } },
          { w: "at first", ipa: "/ət ˈfɜːst/", pos: "phrase", def: { en: "at the beginning (but later it was different)", ru: "сначала (а потом стало иначе)", uz: "avvaliga (keyin boshqacha bo‘ldi)" }, tr: { ru: "сначала", uz: "avvaliga" }, ex: "At first I was scared, but then I relaxed.", exTr: { ru: "Сначала мне было страшно, но потом я успокоился.", uz: "Avvaliga qo‘rqdim, lekin keyin xotirjam bo‘ldim." } },
          { w: "after that", ipa: "/ˌɑːf.tə ˈðæt/", pos: "phrase", def: { en: "next, later than the thing you just said", ru: "после этого, затем", uz: "shundan keyin" }, tr: { ru: "после этого", uz: "shundan keyin" }, ex: "We had lunch. After that, we went to the museum.", exTr: { ru: "Мы пообедали. После этого пошли в музей.", uz: "Tushlik qildik. Shundan keyin muzeyga bordik." } },
          { w: "in the end", ipa: "/ɪn ði ˈend/", pos: "phrase", def: { en: "finally, after a lot of time or problems", ru: "в конце концов, после долгого времени или трудностей", uz: "oxir-oqibat, uzoq vaqt yoki qiyinchiliklardan keyin" }, tr: { ru: "в конце концов", uz: "oxir-oqibat" }, ex: "In the end, we found our hotel.", exTr: { ru: "В конце концов мы нашли свою гостиницу.", uz: "Oxir-oqibat mehmonxonamizni topdik." } },
          { w: "while", ipa: "/waɪl/", pos: "conjunction", def: { en: "during the time that something was happening", ru: "в то время как, пока", uz: "…ayotgan paytda" }, tr: { ru: "пока, в то время как", uz: "…ayotganda" }, ex: "While I was cooking, my brother called.", exTr: { ru: "Пока я готовил, позвонил брат.", uz: "Ovqat pishirayotganimda akam qo‘ng‘iroq qildi." } },
          { w: "happen", ipa: "/ˈhæp.ən/", pos: "verb", def: { en: "to take place; an event comes", ru: "случаться, происходить", uz: "sodir bo‘lmoq" }, tr: { ru: "случаться", uz: "sodir bo‘lmoq" }, ex: "What happened at the station?", exTr: { ru: "Что случилось на вокзале?", uz: "Vokzalda nima bo‘ldi?" } },
          { w: "journey", ipa: "/ˈdʒɜː.ni/", pos: "noun", def: { en: "travelling from one place to another", ru: "поездка, путь из одного места в другое", uz: "bir joydan boshqa joyga borish, safar" }, tr: { ru: "поездка", uz: "safar, yo‘l" }, ex: "The journey to Bukhara took six hours.", exTr: { ru: "Поездка в Бухару заняла шесть часов.", uz: "Buxoroga yo‘l olti soat davom etdi." } },
          { w: "passenger", ipa: "/ˈpæs.ɪn.dʒə/", pos: "noun", def: { en: "a person who travels on a train, bus or plane but is not the driver", ru: "человек, который едет в транспорте, но не водитель", uz: "transportda ketayotgan, lekin haydovchi bo‘lmagan odam" }, tr: { ru: "пассажир", uz: "yo‘lovchi" }, ex: "The other passengers were very friendly.", exTr: { ru: "Другие пассажиры были очень дружелюбными.", uz: "Boshqa yo‘lovchilar juda samimiy edi." } },
          { w: "track", ipa: "/træk/", pos: "noun", def: { en: "the metal lines that a train runs on", ru: "рельсы, по которым идёт поезд", uz: "poyezd yuradigan temir yo‘l" }, tr: { ru: "пути, рельсы", uz: "rels yo‘li" }, ex: "Never walk on the track.", exTr: { ru: "Никогда не ходите по путям.", uz: "Hech qachon rels ustida yurmang." } },
          { w: "in the middle of nowhere", ipa: "/ɪn ðə ˌmɪd.əl əv ˈnəʊ.weə/", pos: "phrase", def: { en: "in a place far from towns and people", ru: "в глуши, далеко от городов и людей", uz: "shahar va odamlardan uzoq joyda" }, tr: { ru: "в глуши, посреди поля", uz: "cho‘l o‘rtasida" }, ex: "Our car broke down in the middle of nowhere.", exTr: { ru: "Наша машина сломалась посреди глуши.", uz: "Mashinamiz cho‘l o‘rtasida buzilib qoldi." } },
          { w: "share", ipa: "/ʃeə/", pos: "verb", def: { en: "to give part of what you have to other people", ru: "делиться тем, что у вас есть", uz: "bor narsangizni boshqalarga bo‘lib bermoq" }, tr: { ru: "делиться", uz: "baham ko‘rmoq" }, ex: "We shared our bread with the other passengers.", exTr: { ru: "Мы поделились хлебом с другими пассажирами.", uz: "Nonimizni boshqa yo‘lovchilar bilan baham ko‘rdik." } },
          { w: "scared", ipa: "/skeəd/", pos: "adjective", def: { en: "afraid, feeling fear", ru: "испуганный", uz: "qo‘rqqan" }, tr: { ru: "испуганный", uz: "qo‘rqqan" }, ex: "I was really scared when the lights went out.", exTr: { ru: "Мне было очень страшно, когда погас свет.", uz: "Chiroq o‘chganda juda qo‘rqib ketdim." } },
        ],
      },
      {
        t: "listen",
        title: "Timur's train story",
        intro: {
          en: "Timur tells his friend Olga about an unusual train journey. Listen for the background (was / were + -ing), the main events, and the words that put the story in order.",
          ru: "Тимур рассказывает подруге Ольге о необычной поездке на поезде. Слушайте фон (was / were + -ing), главные события и слова, которые выстраивают рассказ по порядку.",
          uz: "Temur dugonasi Olgaga g‘ayrioddiy poyezd safari haqida gapirib beryapti. Fonni (was / were + -ing), asosiy voqealarni va hikoyani tartibga soluvchi so‘zlarni tinglang.",
        },
        lines: [
          { who: "Olga", voice: "f", text: "How was your trip to Samarkand?", tr: { ru: "Как прошла поездка в Самарканд?", uz: "Samarqandga safaring qanday o‘tdi?" } },
          { who: "Timur", voice: "m", text: "Oh, you won't believe it! Last summer I was travelling to Samarkand by train with my friend Aziz. It was a hot day, and we were sitting by the window and eating sandwiches.", tr: { ru: "О, ты не поверишь! Прошлым летом я ехал в Самарканд на поезде с другом Азизом. Был жаркий день, мы сидели у окна и ели бутерброды.", uz: "Oh, ishonmaysan! O‘tgan yozda do‘stim Aziz bilan poyezdda Samarqandga ketayotgan edim. Issiq kun edi, biz deraza yonida o‘tirib, buterbrod yeyayotgan edik." } },
          { who: "Timur", voice: "m", text: "While we were talking, the train suddenly stopped in the middle of nowhere. At first nobody knew what was happening.", tr: { ru: "Пока мы разговаривали, поезд вдруг остановился посреди глуши. Сначала никто не знал, что происходит.", uz: "Gaplashayotganimizda poyezd birdan cho‘l o‘rtasida to‘xtab qoldi. Avvaliga hech kim nima bo‘layotganini bilmadi." } },
          { who: "Olga", voice: "f", text: "Oh no! What happened?", tr: { ru: "Ой! А что случилось?", uz: "Voy! Nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "Then the driver told us that a cow was standing on the track! We waited for about forty minutes.", tr: { ru: "Потом машинист сказал нам, что на путях стоит корова! Мы ждали минут сорок.", uz: "Keyin mashinist bizga relsda sigir turganini aytdi! Taxminan qirq daqiqa kutdik." } },
          { who: "Timur", voice: "m", text: "While we were waiting, an old woman opened a big bag and gave everyone apricots from her garden. After that, we started talking to the other passengers, and soon everyone was laughing and sharing food.", tr: { ru: "Пока мы ждали, пожилая женщина открыла большую сумку и угостила всех абрикосами из своего сада. После этого мы начали разговаривать с другими пассажирами, и скоро все смеялись и делились едой.", uz: "Kutayotganimizda bir keksa ayol katta sumkasini ochib, hammaga bog‘idan uzilgan o‘rik ulashdi. Shundan keyin boshqa yo‘lovchilar bilan gaplasha boshladik va tez orada hamma kulib, ovqatini baham ko‘rayotgan edi." } },
          { who: "Olga", voice: "f", text: "That's lovely! How did it end?", tr: { ru: "Как мило! А чем всё закончилось?", uz: "Qanday yoqimli! Qanday tugadi?" } },
          { who: "Timur", voice: "m", text: "In the end, the cow walked away and the train started again. We arrived in Samarkand two hours late, but it was the best train journey of my life.", tr: { ru: "В конце концов корова ушла, и поезд снова поехал. Мы приехали в Самарканд на два часа позже, но это была лучшая поездка на поезде в моей жизни.", uz: "Oxir-oqibat sigir ketib qoldi va poyezd yana yurdi. Samarqandga ikki soat kechikib yetib keldik, lekin bu hayotimdagi eng yaxshi poyezd safari bo‘ldi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I was walk to school when it started to rain.", right: "I was walking to school when it started to rain.",
            why: { en: "Past continuous = was / were + verb-ing.", ru: "Past Continuous = was / were + глагол с -ing.", uz: "Past Continuous = was / were + fe’l -ing." },
          },
          {
            wrong: "We was waiting for the bus.", right: "We were waiting for the bus.",
            why: { en: "we / you / they → were; I / he / she / it → was.", ru: "we / you / they → were; I / he / she / it → was.", uz: "we / you / they → were; I / he / she / it → was." },
          },
          {
            wrong: "While I was sleeping, my phone was ringing.", right: "While I was sleeping, my phone rang.",
            why: { en: "The short action that interrupts is past simple.", ru: "Короткое действие, которое прерывает, — в Past Simple.", uz: "Bo‘luvchi qisqa harakat Past Simple da bo‘ladi." },
          },
          {
            wrong: "I was knowing the answer.", right: "I knew the answer.",
            why: { en: "know, like, want, understand are state verbs: no -ing.", ru: "know, like, want, understand — глаголы состояния: без -ing.", uz: "know, like, want, understand — holat fe’llari: -ing olmaydi." },
          },
          {
            wrong: "At the end we found the hotel.", right: "In the end we found the hotel.",
            why: { en: "«в конце концов» / «oxir-oqibat» = in the end. Use at the end + of: at the end of the street.", ru: "«В конце концов» = in the end. At the end употребляется с of: at the end of the street.", uz: "«Oxir-oqibat» = in the end. At the end of bilan ishlatiladi: at the end of the street." },
          },
          {
            wrong: "Yesterday I go to the cinema and see a great film.", right: "Yesterday I went to the cinema and saw a great film.",
            why: { en: "Uzbek and Russian speakers sometimes tell stories in the present. In English, keep the past: went, saw.", ru: "Иногда рассказывают в настоящем времени. В английском держите прошедшее: went, saw.", uz: "Ba’zan hikoya hozirgi zamonda aytiladi. Ingliz tilida o‘tgan zamonni saqlang: went, saw." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e1", kind: "listen", instr: LISTEN,
          say: "Last summer I was travelling to Samarkand by train with my friend Aziz.",
          prompt: "How was Timur travelling?",
          options: ["to Samarkand by train", "to Bukhara by bus", "to Samarkand by plane"], answer: 0,
          hint: { en: "Where to, and how?", ru: "Куда и на чём?", uz: "Qayerga va nimada?" },
          why: { en: "travelling to Samarkand by train.", ru: "travelling to Samarkand by train — на поезде в Самарканд.", uz: "travelling to Samarkand by train — poyezdda Samarqandga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e2", kind: "listen", instr: LISTEN,
          say: "While we were talking, the train suddenly stopped in the middle of nowhere.",
          prompt: "What were Timur and Aziz doing when the train stopped?",
          options: ["talking", "sleeping", "reading"], answer: 0,
          hint: { en: "Listen after while.", ru: "Слушайте после while.", uz: "while dan keyin tinglang." },
          why: { en: "While we were talking, the train stopped.", ru: "While we were talking — пока мы разговаривали.", uz: "While we were talking — biz gaplashayotganimizda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e3", kind: "listen", instr: LISTEN,
          say: "Then the driver told us that a cow was standing on the track!",
          prompt: "Why did the train stop?",
          options: ["A cow was on the track.", "The train was broken.", "The driver was ill."], answer: 0,
          hint: { en: "An animal…", ru: "Животное…", uz: "Hayvon…" },
          why: { en: "a cow was standing on the track.", ru: "На путях стояла корова.", uz: "Relsda sigir turgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e4", kind: "listen", instr: LISTEN,
          say: "We waited for about forty minutes.",
          prompt: "How long did they wait?",
          options: ["about 40 minutes", "about 14 minutes", "about 4 hours"], answer: 0,
          wrong: { 1: { en: "fourTEEN has the stress at the end. You heard FORty.", ru: "В fourTEEN ударение в конце. Вы слышали FORty.", uz: "fourTEEN da urg‘u oxirida. Siz FORty ni eshitdingiz." } },
          hint: { en: "FORty or fourTEEN?", ru: "FORty или fourTEEN?", uz: "FORty yoki fourTEEN?" },
          why: { en: "about forty minutes = 40.", ru: "about forty minutes — около 40 минут.", uz: "about forty minutes — taxminan 40 daqiqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e5", kind: "listen", instr: LISTEN,
          say: "While we were waiting, an old woman opened a big bag and gave everyone apricots from her garden.",
          prompt: "What did the old woman do?",
          options: ["She gave everyone apricots.", "She called the driver.", "She sold sandwiches."], answer: 0,
          wrong: { 2: { en: "Timur and Aziz were eating sandwiches. The woman gave apricots.", ru: "Бутерброды ели Тимур и Азиз. Женщина дала абрикосы.", uz: "Buterbrodni Temur va Aziz yeyayotgan edi. Ayol o‘rik berdi." } },
          hint: { en: "Listen for gave.", ru: "Слушайте gave.", uz: "gave ni tinglang." },
          why: { en: "gave everyone apricots from her garden.", ru: "Угостила всех абрикосами из своего сада.", uz: "Hammaga bog‘idan uzilgan o‘rik ulashdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e6", kind: "listen", instr: LISTEN,
          say: "We arrived in Samarkand two hours late, but it was the best train journey of my life.",
          prompt: "How does Timur feel about the journey?",
          options: ["It was the best journey of his life.", "It was boring.", "He was angry because they were late."], answer: 0,
          hint: { en: "Listen after but.", ru: "Слушайте после but.", uz: "but dan keyin tinglang." },
          why: { en: "…but it was the best train journey of my life.", ru: "Это была лучшая поездка в его жизни.", uz: "Bu hayotidagi eng yaxshi safar bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e7", kind: "match", instr: MATCH,
          pairs: [
            { en: "At first", m: { en: "at the beginning", ru: "сначала", uz: "avvaliga" } },
            { en: "After that", m: { en: "next", ru: "после этого", uz: "shundan keyin" } },
            { en: "Suddenly", m: { en: "quickly and when you don't expect it", ru: "вдруг", uz: "birdan" } },
            { en: "While", m: { en: "during the time that", ru: "пока, в то время как", uz: "…ayotganda" } },
            { en: "In the end", m: { en: "finally, after problems", ru: "в конце концов", uz: "oxir-oqibat" } },
          ],
          hint: { en: "These words put a story in order.", ru: "Эти слова выстраивают историю по порядку.", uz: "Bu so‘zlar hikoyani tartibga soladi." },
          why: { en: "At first → After that → Suddenly → In the end; while = during the time that.", ru: "At first — сначала; After that — потом; Suddenly — вдруг; In the end — в конце концов; while — пока.", uz: "At first — avvaliga; After that — keyin; Suddenly — birdan; In the end — oxir-oqibat; while — …ayotganda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e8", kind: "mc", instr: CHOOSE,
          prompt: "___ I was walking home, it started to rain.",
          options: ["While", "During", "Suddenly"], answer: 0,
          wrong: { 1: { en: "during + noun: during the night. Before a subject and verb use while.", ru: "during + существительное: during the night. Перед подлежащим и глаголом — while.", uz: "during + ot: during the night. Ega va fe’ldan oldin while keladi." } },
          hint: { en: "A word before subject + was + -ing.", ru: "Слово перед подлежащим + was + -ing.", uz: "Ega + was + -ing dan oldingi so‘z." },
          why: { en: "While + past continuous: While I was walking home…", ru: "While + Past Continuous: While I was walking home…", uz: "While + Past Continuous: While I was walking home…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e9", kind: "mc", instr: CHOOSE,
          prompt: "I was having a shower when the doorbell ___.",
          options: ["rang", "was ringing", "rings"], answer: 0,
          wrong: { 1: { en: "The doorbell is the short action that interrupts: past simple.", ru: "Звонок — короткое действие, которое прерывает: Past Simple.", uz: "Qo‘ng‘iroq — bo‘luvchi qisqa harakat: Past Simple." } },
          hint: { en: "when + short action", ru: "when + короткое действие", uz: "when + qisqa harakat" },
          why: { en: "long action (was having) + when + short action (rang).", ru: "Длительное (was having) + when + короткое (rang).", uz: "Uzoq harakat (was having) + when + qisqa harakat (rang)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e10", kind: "fill", instr: FILL_VERB,
          prompt: "We ___ in the park when we saw a famous singer. (walk)",
          answer: ["were walking"],
          tr: { ru: "Мы гуляли в парке, когда увидели известную певицу.", uz: "Bog‘da sayr qilayotgan edik, shu payt mashhur xonandani ko‘rdik." },
          hint: { en: "The background action: we + were + -ing.", ru: "Фоновое действие: we + were + -ing.", uz: "Fon harakati: we + were + -ing." },
          why: { en: "We were walking (background) when we saw (event).", ru: "We were walking (фон), when we saw (событие).", uz: "We were walking (fon), when we saw (voqea)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e11", kind: "fill", instr: FILL_VERB,
          prompt: "While Olga was cooking dinner, the lights suddenly ___ out. (go)",
          answer: ["went"],
          tr: { ru: "Пока Ольга готовила ужин, вдруг погас свет.", uz: "Olga kechki ovqat pishirayotganda chiroqlar birdan o‘chib qoldi." },
          hint: { en: "The short action. go is irregular.", ru: "Короткое действие. go — неправильный глагол.", uz: "Qisqa harakat. go — noto‘g‘ri fe’l." },
          why: { en: "go → went (past simple for the event).", ru: "go → went (Past Simple для события).", uz: "go → went (voqea uchun Past Simple)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e12", kind: "fix", instr: FIX,
          sentence: "While we was waiting, the old woman opened her bag.", at: 2, answer: ["were"],
          hint: { en: "we + was or were?", ru: "we + was или were?", uz: "we + was yoki were?" },
          why: { en: "we were waiting.", ru: "we were waiting — с we нужно were.", uz: "we were waiting — we bilan were keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e13", kind: "fix", instr: FIX,
          sentence: "Last week we arrive in Bukhara very late at night.", at: 3, answer: ["arrived"],
          hint: { en: "Last week = past.", ru: "Last week — прошлое.", uz: "Last week — o‘tgan zamon." },
          why: { en: "Last week we arrived…", ru: "Last week we arrived… — Past Simple.", uz: "Last week we arrived… — Past Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "were", "you", "doing", "when", "it", "happened?"],
          tr: { ru: "Что ты делал, когда это случилось?", uz: "Bu sodir bo‘lganda nima qilayotgan eding?" },
          hint: { en: "What + were + you + -ing + when…", ru: "What + were + you + -ing + when…", uz: "What + were + you + -ing + when…" },
          why: { en: "What were you doing when it happened?", ru: "What were you doing when it happened? — вопрос о фоне истории.", uz: "What were you doing when it happened? — hikoya foni haqida savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e15", kind: "order", instr: ORDER,
          words: ["In", "the", "end,", "the", "cow", "walked", "away."],
          tr: { ru: "В конце концов корова ушла.", uz: "Oxir-oqibat sigir ketib qoldi." },
          hint: { en: "Start with the sequencing phrase.", ru: "Начните со слов-связки.", uz: "Bog‘lovchi ibora bilan boshlang." },
          why: { en: "In the end, the cow walked away.", ru: "In the end, the cow walked away. — финал истории.", uz: "In the end, the cow walked away. — hikoya yakuni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e16", kind: "dict", instr: DICT,
          say: "While we were waiting, the phone rang.",
          answer: ["While we were waiting, the phone rang.", "While we were waiting the phone rang."],
          hint: { en: "were + -ing, then rang.", ru: "were + -ing, потом rang.", uz: "were + -ing, keyin rang." },
          why: { en: "While we were waiting, the phone rang.", ru: "While we were waiting, the phone rang. — Пока мы ждали, зазвонил телефон.", uz: "While we were waiting, the phone rang. — Kutayotganimizda telefon jiringladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e17", kind: "dict", instr: DICT,
          say: "Suddenly the train stopped.",
          answer: ["Suddenly the train stopped.", "Suddenly, the train stopped."],
          hint: { en: "Four words. stopped: double p.", ru: "Четыре слова. stopped — с двумя p.", uz: "To‘rt so‘z. stopped — ikkita p bilan." },
          why: { en: "Suddenly the train stopped. — stop → stopped.", ru: "Suddenly the train stopped. — Вдруг поезд остановился.", uz: "Suddenly the train stopped. — Birdan poyezd to‘xtadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-story-speak-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I was reading when the lights went out.", "While I was cooking, my friend called.", "We was sitting by the window.", "I was knowing his name.", "It was raining, so we stayed at home."], answer: [0, 1, 4],
          hint: { en: "Check was / were and state verbs.", ru: "Проверьте was / were и глаголы состояния.", uz: "was / were va holat fe’llarini tekshiring." },
          why: { en: "Wrong: We were sitting…; I knew his name (know has no -ing).", ru: "Неверно: We were sitting…; I knew his name (know не бывает с -ing).", uz: "Xato: We were sitting…; I knew his name (know -ing olmaydi)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make your voice interesting: slow down before Suddenly and stress the surprise.",
          ru: "Послушайте и повторите. Говорите выразительно: замедлитесь перед Suddenly и выделите неожиданность голосом.",
          uz: "Tinglang va takrorlang. Ifodali gapiring: Suddenly dan oldin sekinlashing va kutilmagan voqeani ovoz bilan ajrating.",
        },
        lines: [
          { voice: "m", text: "Last summer I was travelling to Samarkand by train.", tr: { ru: "Прошлым летом я ехал в Самарканд на поезде.", uz: "O‘tgan yozda poyezdda Samarqandga ketayotgan edim." } },
          { voice: "m", text: "We were sitting by the window and eating sandwiches.", tr: { ru: "Мы сидели у окна и ели бутерброды.", uz: "Deraza yonida o‘tirib, buterbrod yeyayotgan edik." } },
          { voice: "m", text: "Suddenly, the train stopped in the middle of nowhere.", tr: { ru: "Вдруг поезд остановился посреди глуши.", uz: "Birdan poyezd cho‘l o‘rtasida to‘xtab qoldi." } },
          { voice: "m", text: "While we were waiting, an old woman gave everyone apricots.", tr: { ru: "Пока мы ждали, пожилая женщина угостила всех абрикосами.", uz: "Kutayotganimizda bir keksa ayol hammaga o‘rik ulashdi." } },
          { voice: "m", text: "In the end, we arrived two hours late, but it was the best journey of my life.", tr: { ru: "В итоге мы приехали на два часа позже, но это была лучшая поездка в моей жизни.", uz: "Oxir-oqibat ikki soat kechikib keldik, lekin bu hayotimdagi eng yaxshi safar bo‘ldi." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Tell your story to a friend. You are Madina: read her lines aloud. Then tell a true story of your own and let your partner ask the questions.",
          ru: "Расскажите историю другу. Вы — Мадина: читайте её реплики вслух. Затем расскажите свою настоящую историю, а партнёр пусть задаёт вопросы.",
          uz: "Do‘stingizga hikoya qilib bering. Siz — Madinasiz: uning gaplarini ovoz chiqarib o‘qing. Keyin o‘zingizning haqiqiy hikoyangizni aytib bering, sherigingiz esa savollar bersin.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "You look tired. What happened?", tr: { ru: "Ты выглядишь уставшей. Что случилось?", uz: "Charchagan ko‘rinasan. Nima bo‘ldi?" } },
          { who: "Madina", voice: "f", text: "Last night I was studying for my exam when the lights went out.", tr: { ru: "Вчера вечером я готовилась к экзамену, когда погас свет.", uz: "Kecha kechqurun imtihonga tayyorlanayotgan edim, shu payt chiroq o‘chib qoldi." } },
          { who: "Tom", voice: "m", text: "Oh no! What did you do?", tr: { ru: "Ой! И что ты сделала?", uz: "Voy! Nima qilding?" } },
          { who: "Madina", voice: "f", text: "At first I was scared. Then I found a candle and continued reading.", tr: { ru: "Сначала мне было страшно. Потом я нашла свечу и продолжила читать.", uz: "Avvaliga qo‘rqdim. Keyin sham topib, o‘qishni davom ettirdim." } },
          { who: "Tom", voice: "m", text: "Really? How did it end?", tr: { ru: "Правда? И чем всё закончилось?", uz: "Rostdanmi? Qanday tugadi?" } },
          { who: "Madina", voice: "f", text: "In the end, the lights came back at two in the morning, so I didn't sleep much!", tr: { ru: "В итоге свет дали в два часа ночи, так что я почти не спала!", uz: "Oxir-oqibat chiroq tungi soat ikkida qaytib keldi, shuning uchun deyarli uxlamadim!" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write the story you would tell a friend (60–90 words): a day when something unexpected happened. Set the scene, say what happened, and finish with the ending and your feelings.",
          ru: "Напишите историю, которую вы рассказали бы другу (60–90 слов): о дне, когда случилось что-то неожиданное. Опишите обстановку, расскажите, что случилось, и закончите финалом и своими чувствами.",
          uz: "Do‘stingizga aytib beradigan hikoyangizni yozing (60–90 so‘z): kutilmagan voqea sodir bo‘lgan kun haqida. Vaziyatni tasvirlang, nima bo‘lganini ayting va yakun hamda his-tuyg‘ularingiz bilan tugating.",
        },
        tips: [
          { en: "Use at least two past continuous verbs for the background.", ru: "Используйте минимум два глагола в Past Continuous для фона.", uz: "Fon uchun kamida ikkita Past Continuous fe’lini ishlating." },
          { en: "Use when or while at least once.", ru: "Хотя бы раз используйте when или while.", uz: "Kamida bir marta when yoki while ishlating." },
          { en: "Put the story in order: At first, Then, Suddenly, In the end.", ru: "Выстройте историю: At first, Then, Suddenly, In the end.", uz: "Hikoyani tartibga soling: At first, Then, Suddenly, In the end." },
        ],
        model: "Two years ago I was visiting my aunt in Bukhara. One evening we were walking in the old city and taking photos. Suddenly, I realised that my phone wasn't in my pocket! At first I was really scared, because all my photos were on it. Then we went back to the café where we had dinner. While we were asking the waiter, a little boy ran to us with my phone. In the end, I gave him some sweets and felt so happy.",
        modelTr: {
          ru: "Два года назад я гостил у тёти в Бухаре. Однажды вечером мы гуляли по старому городу и фотографировали. Вдруг я понял, что телефона в кармане нет! Сначала мне было очень страшно, потому что на нём были все мои фото. Потом мы вернулись в кафе, где ужинали. Пока мы спрашивали официанта, к нам подбежал маленький мальчик с моим телефоном. В итоге я дал ему конфет и был очень счастлив.",
          uz: "Ikki yil oldin Buxoroda xolamnikida mehmon bo‘lgan edim. Bir kuni kechqurun eski shaharda sayr qilib, suratga olayotgan edik. Birdan telefonim cho‘ntagimda yo‘qligini sezib qoldim! Avvaliga juda qo‘rqdim, chunki barcha suratlarim unda edi. Keyin kechki ovqat qilgan kafemizga qaytdik. Ofitsiantdan so‘rayotganimizda kichkina bir bola telefonimni olib yugurib keldi. Oxir-oqibat unga shirinlik berdim va juda xursand bo‘ldim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-story-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "It ___ when we left the house, so we took an umbrella.",
        options: ["was raining", "rained", "is raining"], answer: 0,
        wrong: { 1: { en: "This is the background, so use the past continuous.", ru: "Это фон, поэтому нужен Past Continuous.", uz: "Bu fon, shuning uchun Past Continuous kerak." } },
        hint: { en: "Background → was + -ing.", ru: "Фон → was + -ing.", uz: "Fon → was + -ing." },
        why: { en: "It was raining (background) when we left (event).", ru: "It was raining (фон), when we left (событие).", uz: "It was raining (fon), when we left (voqea)." },
      },
      {
        id: "a2-story-speak-q2", kind: "fill", instr: FILL_VERB,
        prompt: "While I was waiting for the bus, I ___ my old teacher. (see)",
        answer: ["saw"],
        tr: { ru: "Пока я ждал автобус, я увидел своего старого учителя.", uz: "Avtobus kutayotganimda eski o‘qituvchimni ko‘rdim." },
        hint: { en: "Short event; see is irregular.", ru: "Короткое событие; see — неправильный глагол.", uz: "Qisqa voqea; see — noto‘g‘ri fe’l." },
        why: { en: "see → saw.", ru: "see → saw (Past Simple).", uz: "see → saw (Past Simple)." },
      },
      {
        id: "a2-story-speak-q3", kind: "mc", instr: CHOOSE,
        prompt: "We got lost three times, but ___ we found the hotel.",
        options: ["in the end", "at first", "suddenly"], answer: 0,
        hint: { en: "finally, after problems", ru: "в конце концов, после трудностей", uz: "oxir-oqibat, qiyinchiliklardan keyin" },
        why: { en: "in the end = finally, after problems.", ru: "in the end — в конце концов.", uz: "in the end — oxir-oqibat." },
      },
      {
        id: "a2-story-speak-q4", kind: "fix", instr: FIX,
        sentence: "When I was a child, I know all the songs from that film.", at: 6, answer: ["knew"],
        hint: { en: "When I was a child = the past. know is irregular and a state verb.", ru: "When I was a child — это прошлое. know — неправильный глагол и глагол состояния.", uz: "When I was a child — o‘tgan zamon. know — noto‘g‘ri fe’l va holat fe’li." },
        why: { en: "I knew all the songs — past simple (not was knowing: know has no -ing).", ru: "I knew all the songs — Past Simple (не was knowing: know не бывает с -ing).", uz: "I knew all the songs — Past Simple (was knowing emas: know -ing olmaydi)." },
      },
      {
        id: "a2-story-speak-q5", kind: "listen", instr: LISTEN,
        say: "I was riding my bike to school when a big dog ran into the road. I fell off, but I wasn't hurt.",
        prompt: "What happened?",
        options: ["A dog ran into the road and the speaker fell off the bike.", "The speaker hit a dog with the bike.", "The speaker was late for school because of rain."], answer: 0,
        hint: { en: "Listen for the short event after when.", ru: "Слушайте короткое событие после when.", uz: "when dan keyingi qisqa voqeani tinglang." },
        why: { en: "…when a big dog ran into the road. I fell off, but I wasn't hurt.", ru: "На дорогу выбежала собака, говорящий упал с велосипеда, но не ушибся.", uz: "Yo‘lga it yugurib chiqdi, gapiruvchi velosipeddan yiqildi, lekin jarohat olmadi." },
      },
    ],
  },
  {
    id: "a2-review", level: "a2", unit: "a2-u18", title: "A2 review",
    mins: 15, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will review the key grammar of the whole A2 level (past and perfect tenses, the future, comparisons, modals, conditionals, -ing and to, quantifiers, relative clauses and question tags) and check that you are ready for B1.",
      ru: "Вы повторите ключевую грамматику всего уровня A2 (прошедшие времена и Present Perfect, будущее, сравнения, модальные глаголы, условные предложения, -ing и to, слова количества, относительные придаточные и разделительные вопросы) и проверите, готовы ли вы к B1.",
      uz: "Siz butun A2 darajasining asosiy grammatikasini takrorlaysiz (o‘tgan zamonlar va Present Perfect, kelasi zamon, qiyoslash, modal fe’llar, shart gaplar, -ing va to, miqdor so‘zlari, nisbiy ergash gaplar va so‘roq qo‘shimchalari) va B1 ga tayyorligingizni tekshirasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Talking about the past", ru: "Говорим о прошлом", uz: "O‘tmish haqida gapirish" },
        body: {
          en: "At A2 you learned four ways to talk about the past. The past simple is for finished actions at a known time (yesterday, last year, in 2020). The past continuous is for the background of a story. Used to is for old habits and states that are not true now. The present perfect connects the past with now: experiences (ever, never), news (just, already, yet), and actions with no time given. If you say when, use the past simple.",
          ru: "На уровне A2 вы изучили четыре способа говорить о прошлом. Past Simple — законченные действия в известное время (yesterday, last year, in 2020). Past Continuous — фон истории. Used to — старые привычки и состояния, которых сейчас нет. Present Perfect связывает прошлое с настоящим: опыт (ever, never), новости (just, already, yet) и действия без указания времени. Если вы называете, когда это было, — Past Simple.",
          uz: "A2 darajasida o‘tmish haqida gapirishning to‘rt usulini o‘rgandingiz. Past Simple — ma’lum vaqtda tugagan harakatlar (yesterday, last year, in 2020). Past Continuous — hikoya foni. Used to — hozir mavjud bo‘lmagan eski odatlar va holatlar. Present Perfect o‘tmishni hozirgi bilan bog‘laydi: tajriba (ever, never), yangiliklar (just, already, yet) va vaqti aytilmagan harakatlar. Qachonligini aytsangiz — Past Simple.",
        },
        rules: [
          { en: "Past simple: I visited / went · I didn't go · Did you go? — with yesterday, ago, last…, in 2019.", ru: "Past Simple: I visited / went · I didn't go · Did you go? — с yesterday, ago, last…, in 2019.", uz: "Past Simple: I visited / went · I didn't go · Did you go? — yesterday, ago, last…, in 2019 bilan." },
          { en: "Past continuous: I was reading when the phone rang. · While we were waiting, it started to rain.", ru: "Past Continuous: I was reading when the phone rang. · While we were waiting, it started to rain.", uz: "Past Continuous: I was reading when the phone rang. · While we were waiting, it started to rain." },
          { en: "used to + base verb: I used to live in Bukhara (but not now). · Did you use to…? · I didn't use to…", ru: "used to + начальная форма: I used to live in Bukhara (а сейчас нет). · Did you use to…? · I didn't use to…", uz: "used to + asosiy fe’l: I used to live in Bukhara (hozir emas). · Did you use to…? · I didn't use to…" },
          { en: "Present perfect: have/has + past participle: I've been to Moscow. She has just left. Have you ever tried plov? — but I went to Moscow in 2022 (time given → past simple).", ru: "Present Perfect: have/has + третья форма: I've been to Moscow. She has just left. Have you ever tried plov? — но I went to Moscow in 2022 (время указано → Past Simple).", uz: "Present Perfect: have/has + uchinchi shakl: I've been to Moscow. She has just left. Have you ever tried plov? — lekin I went to Moscow in 2022 (vaqt aytilgan → Past Simple)." },
        ],
        pattern: "when? → past simple · background → was -ing · not now → used to · experience / news → have + V3",
      },
      {
        t: "explain",
        head: { en: "The future, modals and conditionals", ru: "Будущее, модальные глаголы и условные предложения", uz: "Kelasi zamon, modal fe’llar va shart gaplar" },
        body: {
          en: "For the future, use will for decisions you make now, promises and predictions; be going to for plans and for things you can see coming; the present continuous for fixed arrangements. Modals are followed by the base verb, with no to and no -s. In conditionals, the if-part uses the present simple, even about the future.",
          ru: "О будущем: will — решения, принятые сейчас, обещания и прогнозы; be going to — планы и то, что явно вот-вот случится; Present Continuous — твёрдые договорённости. После модальных глаголов идёт начальная форма без to и без -s. В условных предложениях в части с if — Present Simple, даже когда речь о будущем.",
          uz: "Kelasi zamon uchun: will — hozir qabul qilingan qarorlar, va’dalar va bashoratlar; be going to — rejalar va aniq yuz beradigan narsalar; Present Continuous — qat’iy kelishuvlar. Modal fe’llardan keyin to siz va -s siz asosiy fe’l keladi. Shart gaplarda if qismida, hatto kelajak haqida bo‘lsa ham, Present Simple ishlatiladi.",
        },
        rules: [
          { en: "I'll help you! (decision now) · I'm going to study medicine. (plan) · Look at the clouds — it's going to rain. · I'm meeting Anna at six. (arrangement)", ru: "I'll help you! (решение сейчас) · I'm going to study medicine. (план) · Look at the clouds — it's going to rain. · I'm meeting Anna at six. (договорённость)", uz: "I'll help you! (hozirgi qaror) · I'm going to study medicine. (reja) · Look at the clouds — it's going to rain. · I'm meeting Anna at six. (kelishuv)" },
          { en: "must = it's necessary · mustn't = it's not allowed · have to = a rule · don't have to = it's not necessary · should = good advice · might = maybe.", ru: "must — необходимо · mustn't — нельзя · have to — правило, приходится · don't have to — не обязательно · should — совет · might — возможно.", uz: "must — zarur · mustn't — mumkin emas · have to — qoida, majbur · don't have to — shart emas · should — maslahat · might — balki." },
          { en: "Zero conditional (always true): If you heat ice, it melts. · First conditional (real future): If it rains, we'll stay at home. (not If it will rain)", ru: "Нулевой тип (всегда верно): If you heat ice, it melts. · Первый тип (реальное будущее): If it rains, we'll stay at home. (не If it will rain)", uz: "Nolinchi tur (doim to‘g‘ri): If you heat ice, it melts. · Birinchi tur (real kelajak): If it rains, we'll stay at home. (If it will rain emas)" },
        ],
        pattern: "will / going to / am -ing · modal + base verb · If + present, will + verb",
      },
      {
        t: "explain",
        head: { en: "Building sentences: comparisons, -ing / to, quantity, who / which, tags", ru: "Строим предложения: сравнения, -ing / to, количество, who / which, разделительные вопросы", uz: "Gap tuzish: qiyoslash, -ing / to, miqdor, who / which, so‘roq qo‘shimchalari" },
        body: {
          en: "Short adjectives take -er / -est; long ones take more / most. Some verbs are followed by -ing (enjoy, finish, mind), others by to (want, decide, hope). Use much with uncountable nouns and many with plurals; a few / a little mean «some, not many». Who is for people, which for things, that for both. A question tag repeats the auxiliary: a positive sentence gets a negative tag and a negative sentence gets a positive tag.",
          ru: "Короткие прилагательные получают -er / -est, длинные — more / most. После одних глаголов идёт -ing (enjoy, finish, mind), после других — to (want, decide, hope). Much — с неисчисляемыми, many — с множественным числом; a few / a little — «несколько, немного». Who — для людей, which — для предметов, that — для обоих. Разделительный вопрос повторяет вспомогательный глагол: после утверждения — отрицательный хвостик, после отрицания — положительный.",
          uz: "Qisqa sifatlar -er / -est oladi, uzunlari — more / most. Ba’zi fe’llardan keyin -ing (enjoy, finish, mind), boshqalaridan keyin to (want, decide, hope) keladi. Much — sanalmaydigan otlar bilan, many — ko‘plikdagi otlar bilan; a few / a little — «bir nechta, ozgina». Who — odamlar uchun, which — narsalar uchun, that — ikkalasi uchun. So‘roq qo‘shimchasi yordamchi fe’lni takrorlaydi: tasdiq gapdan keyin inkor qo‘shimcha, inkor gapdan keyin tasdiq qo‘shimcha keladi.",
        },
        rules: [
          { en: "old → older → the oldest · big → bigger · easy → easier · beautiful → more beautiful → the most beautiful · good → better → the best · bad → worse → the worst.", ru: "old → older → the oldest · big → bigger · easy → easier · beautiful → more beautiful → the most beautiful · good → better → the best · bad → worse → the worst.", uz: "old → older → the oldest · big → bigger · easy → easier · beautiful → more beautiful → the most beautiful · good → better → the best · bad → worse → the worst." },
          { en: "enjoy / finish / don't mind + -ing: I enjoy reading. · want / decide / hope / promise + to: She decided to stay. · good at + -ing: I'm good at swimming.", ru: "enjoy / finish / don't mind + -ing: I enjoy reading. · want / decide / hope / promise + to: She decided to stay. · good at + -ing: I'm good at swimming.", uz: "enjoy / finish / don't mind + -ing: I enjoy reading. · want / decide / hope / promise + to: She decided to stay. · good at + -ing: I'm good at swimming." },
          { en: "How much water / money? · How many people / books? · a little sugar · a few friends · too much / not enough.", ru: "How much water / money? · How many people / books? · a little sugar · a few friends · too much / not enough.", uz: "How much water / money? · How many people / books? · a little sugar · a few friends · too much / not enough." },
          { en: "The man who lives next door… · The book which / that I bought… · You're a student, aren't you? · She can't drive, can she? · They live here, don't they?", ru: "The man who lives next door… · The book which / that I bought… · You're a student, aren't you? · She can't drive, can she? · They live here, don't they?", uz: "The man who lives next door… · The book which / that I bought… · You're a student, aren't you? · She can't drive, can she? · They live here, don't they?" },
        ],
        pattern: "-er / more · enjoy + -ing / want + to · much / many · who / which · …, aren't you?",
      },
      {
        t: "examples",
        items: [
          { en: "I was watching TV when you called me.", tr: { ru: "Я смотрел телевизор, когда ты мне позвонил.", uz: "Sen qo‘ng‘iroq qilganingda televizor ko‘rayotgan edim." }, hl: "was watching" },
          { en: "We used to live in Bukhara, but now we live in Tashkent.", tr: { ru: "Раньше мы жили в Бухаре, а теперь живём в Ташкенте.", uz: "Ilgari Buxoroda yashardik, hozir esa Toshkentda yashaymiz." }, hl: "used to live" },
          { en: "Have you ever been to London? — Yes, I went there in 2023.", tr: { ru: "Ты когда-нибудь был в Лондоне? — Да, я ездил туда в 2023 году.", uz: "Hech Londonda bo‘lganmisan? — Ha, 2023-yilda borganman." }, hl: "Have you ever been", note: { en: "The question asks about experience (present perfect); the answer gives a time (past simple).", ru: "Вопрос — об опыте (Present Perfect), ответ называет время (Past Simple).", uz: "Savol tajriba haqida (Present Perfect), javobda vaqt aytilgan (Past Simple)." } },
          { en: "I'm going to study medicine after school.", tr: { ru: "После школы я собираюсь изучать медицину.", uz: "Maktabdan keyin tibbiyotni o‘qimoqchiman." }, hl: "going to study" },
          { en: "Samarkand is older than Tashkent, and it's the most beautiful city I know.", tr: { ru: "Самарканд старше Ташкента, и это самый красивый город, который я знаю.", uz: "Samarqand Toshkentdan qadimiyroq va u men bilgan eng go‘zal shahar." }, hl: "the most beautiful" },
          { en: "You mustn't use your phone in the exam, but you don't have to bring a pen.", tr: { ru: "На экзамене нельзя пользоваться телефоном, но ручку приносить не обязательно.", uz: "Imtihonda telefondan foydalanish mumkin emas, lekin ruchka olib kelish shart emas." }, hl: "mustn't", note: { en: "mustn't = not allowed; don't have to = not necessary.", ru: "mustn't — нельзя; don't have to — не обязательно.", uz: "mustn't — mumkin emas; don't have to — shart emas." } },
          { en: "If it rains tomorrow, we'll stay at home.", tr: { ru: "Если завтра будет дождь, мы останемся дома.", uz: "Ertaga yomg‘ir yog‘sa, uyda qolamiz." }, hl: "If it rains" },
          { en: "I enjoy cooking, and I want to learn some new recipes.", tr: { ru: "Я люблю готовить и хочу выучить несколько новых рецептов.", uz: "Ovqat pishirishni yaxshi ko‘raman va yangi retseptlarni o‘rganmoqchiman." }, hl: "enjoy cooking" },
          { en: "There isn't much milk, but there are a few eggs.", tr: { ru: "Молока немного, но есть несколько яиц.", uz: "Sut ko‘p emas, lekin bir nechta tuxum bor." }, hl: "a few eggs" },
          { en: "The woman who teaches us English is from Moscow.", tr: { ru: "Женщина, которая преподаёт нам английский, из Москвы.", uz: "Bizga ingliz tilidan dars beradigan ayol Moskvadan." }, hl: "who teaches" },
          { en: "You're coming to the party, aren't you?", tr: { ru: "Ты ведь придёшь на вечеринку?", uz: "Bazmga kelasan, to‘g‘rimi?" }, hl: "aren't you" },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Madina! I haven't seen you for ages. What have you been doing?", tr: { ru: "Мадина! Сто лет тебя не видел. Чем ты занималась?", uz: "Madina! Seni ko‘rmaganimga ancha bo‘ldi. Nimalar qilding?" } },
          { who: "Madina", voice: "f", text: "Hi, Tom! I've just finished my exams. I passed them all!", tr: { ru: "Привет, Том! Я только что сдала экзамены. Все сдала!", uz: "Salom, Tom! Hozirgina imtihonlarimni tugatdim. Hammasidan o‘tdim!" } },
          { who: "Tom", voice: "m", text: "Congratulations! You used to hate exams, didn't you?", tr: { ru: "Поздравляю! Ты ведь раньше ненавидела экзамены?", uz: "Tabriklayman! Ilgari imtihonlarni yomon ko‘rarding, to‘g‘rimi?" } },
          { who: "Madina", voice: "f", text: "Yes, but this year I studied harder than before. What are you going to do this summer?", tr: { ru: "Да, но в этом году я занималась больше, чем раньше. А что ты собираешься делать летом?", uz: "Ha, lekin bu yil avvalgidan ko‘proq o‘qidim. Bu yoz nima qilmoqchisan?" } },
          { who: "Tom", voice: "m", text: "I'm flying to Moscow on Monday to visit my cousin. If I have time, I'll go to the Bolshoi Theatre.", tr: { ru: "В понедельник лечу в Москву к двоюродному брату. Если будет время, схожу в Большой театр.", uz: "Dushanba kuni amakivachchamni ko‘rgani Moskvaga uchaman. Vaqtim bo‘lsa, Katta teatrga boraman." } },
          { who: "Madina", voice: "f", text: "Lucky you! It's one of the most famous theatres in the world. You should buy tickets early.", tr: { ru: "Везёт тебе! Это один из самых известных театров в мире. Тебе стоит купить билеты заранее.", uz: "Omading bor ekan! Bu dunyodagi eng mashhur teatrlardan biri. Chiptalarni oldindan olishing kerak." } },
          { who: "Tom", voice: "m", text: "Good idea. I don't have much money, but a few tickets are cheap. Do you know anyone who has been there?", tr: { ru: "Хорошая идея. Денег у меня немного, но несколько билетов недорогие. Ты знаешь кого-нибудь, кто там был?", uz: "Yaxshi fikr. Pulim ko‘p emas, lekin bir nechta chipta arzon. U yerda bo‘lgan birorta odamni bilasanmi?" } },
          { who: "Madina", voice: "f", text: "Yes, my aunt, who lives in Moscow! I'll send you her number.", tr: { ru: "Да, моя тётя, которая живёт в Москве! Я пришлю тебе её номер.", uz: "Ha, Moskvada yashaydigan xolam! Senga uning raqamini yuboraman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have seen him yesterday.", right: "I saw him yesterday.",
            why: { en: "yesterday is a finished time → past simple, not present perfect.", ru: "yesterday — законченное время → Past Simple, а не Present Perfect.", uz: "yesterday — tugagan vaqt → Present Perfect emas, Past Simple." },
          },
          {
            wrong: "She is more tall than her brother.", right: "She is taller than her brother.",
            why: { en: "Short adjectives take -er: taller, older, bigger.", ru: "Короткие прилагательные получают -er: taller, older, bigger.", uz: "Qisqa sifatlar -er oladi: taller, older, bigger." },
          },
          {
            wrong: "If it will rain, we will stay at home.", right: "If it rains, we will stay at home.",
            why: { en: "After if use the present simple, even for the future. Russian «если будет дождь» makes people add will.", ru: "После if — Present Simple, даже о будущем. Русское «если будет дождь» подталкивает добавить will.", uz: "if dan keyin, kelajak haqida bo‘lsa ham, Present Simple keladi. O‘zbekcha «yomg‘ir yog‘sa» ham hozirgi shaklga o‘xshaydi — will qo‘shmang." },
          },
          {
            wrong: "I enjoy to read books.", right: "I enjoy reading books.",
            why: { en: "enjoy + -ing (also finish, don't mind).", ru: "enjoy + -ing (так же finish, don't mind).", uz: "enjoy + -ing (finish, don't mind ham shunday)." },
          },
          {
            wrong: "How many money do you have?", right: "How much money do you have?",
            why: { en: "money is uncountable → much.", ru: "money — неисчисляемое → much.", uz: "money — sanalmaydigan ot → much." },
          },
          {
            wrong: "The man which lives next door is a doctor.", right: "The man who lives next door is a doctor.",
            why: { en: "People → who (or that); things → which.", ru: "Люди → who (или that); предметы → which.", uz: "Odamlar → who (yoki that); narsalar → which." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-review-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ TV when you called me last night.",
          options: ["was watching", "watched", "am watching"], answer: 0,
          wrong: { 1: { en: "Watching TV is the longer background action → was watching.", ru: "Смотреть телевизор — длительное фоновое действие → was watching.", uz: "Televizor ko‘rish — uzoq davom etgan fon harakati → was watching." } },
          hint: { en: "A long action interrupted by a short one.", ru: "Длительное действие, прерванное коротким.", uz: "Qisqa harakat bo‘lgan uzoq harakat." },
          why: { en: "was watching (background) + when you called (short action).", ru: "was watching (фон) + when you called (короткое действие).", uz: "was watching (fon) + when you called (qisqa harakat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e2", kind: "fill", instr: WORDS,
          prompt: "I ___ live in Bukhara, but now I live in Tashkent.",
          answer: ["used to"],
          tr: { ru: "Раньше я жил в Бухаре, а теперь живу в Ташкенте.", uz: "Ilgari Buxoroda yashardim, hozir esa Toshkentda yashayman." },
          hint: { en: "A past state that is not true now. Two words.", ru: "Состояние в прошлом, которого сейчас нет. Два слова.", uz: "Hozir mavjud bo‘lmagan o‘tmishdagi holat. Ikki so‘z." },
          why: { en: "used to + base verb = it was true before, not now.", ru: "used to + глагол — так было раньше, а сейчас нет.", uz: "used to + fe’l — ilgari shunday edi, hozir emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e3", kind: "mc", instr: CHOOSE,
          prompt: "We ___ to London last year.",
          options: ["went", "have been", "have gone"], answer: 0,
          wrong: { 1: { en: "last year = a finished time → past simple.", ru: "last year — законченное время → Past Simple.", uz: "last year — tugagan vaqt → Past Simple." } },
          hint: { en: "Look at the time phrase.", ru: "Посмотрите на указание времени.", uz: "Vaqt iborasiga qarang." },
          why: { en: "We went to London last year.", ru: "We went to London last year — время указано, значит Past Simple.", uz: "We went to London last year — vaqt aytilgan, demak Past Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e4", kind: "fill", instr: FILL_VERB,
          prompt: "Have you ever ___ plov for your family? (cook)",
          answer: ["cooked"],
          tr: { ru: "Ты когда-нибудь готовил плов для своей семьи?", uz: "Hech oilang uchun palov pishirganmisan?" },
          hint: { en: "have + past participle", ru: "have + третья форма глагола", uz: "have + fe’lning uchinchi shakli" },
          why: { en: "Have you ever cooked…? — present perfect for experience.", ru: "Have you ever cooked…? — Present Perfect для опыта.", uz: "Have you ever cooked…? — tajriba uchun Present Perfect." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e5", kind: "mc", instr: CHOOSE,
          prompt: "“The phone is ringing!” — “Don't worry, ___ answer it.”",
          options: ["I'll", "I'm going", "I"], answer: 0,
          wrong: { 1: { en: "going needs to: I'm going to. And for a quick decision now, will is better.", ru: "После going нужен to. А для решения, принятого сейчас, лучше will.", uz: "going dan keyin to kerak. Hozir qabul qilingan qaror uchun esa will yaxshiroq." } },
          hint: { en: "A decision you make at this moment.", ru: "Решение, принятое в эту секунду.", uz: "Shu lahzada qabul qilingan qaror." },
          why: { en: "I'll answer it — will for a decision made now.", ru: "I'll answer it — will для решения в момент речи.", uz: "I'll answer it — gapirayotgan paytdagi qaror uchun will." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e6", kind: "mc", instr: CHOOSE,
          prompt: "Look at those black clouds! It ___ rain.",
          options: ["is going to", "will be", "rains"], answer: 0,
          hint: { en: "You can see it coming.", ru: "Вы видите, что это вот-вот случится.", uz: "Bu yuz berishini ko‘rib turibsiz." },
          why: { en: "going to for something we can see is coming: It's going to rain.", ru: "going to — когда видно, что это сейчас случится: It's going to rain.", uz: "going to — yuz berishi ko‘rinib turganda: It's going to rain." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e7", kind: "fill", instr: { en: "Write the correct form of the adjective.", ru: "Напишите правильную форму прилагательного.", uz: "Sifatning to‘g‘ri shaklini yozing." },
          prompt: "Samarkand is ___ than Tashkent. (old)",
          answer: ["older"],
          tr: { ru: "Самарканд старше Ташкента.", uz: "Samarqand Toshkentdan qadimiyroq." },
          hint: { en: "Short adjective + than.", ru: "Короткое прилагательное + than.", uz: "Qisqa sifat + than." },
          why: { en: "old → older than.", ru: "old → older than.", uz: "old → older than." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e8", kind: "mc", instr: CHOOSE,
          prompt: "The Registan is the ___ place I have ever seen.",
          options: ["most beautiful", "beautifullest", "more beautiful"], answer: 0,
          wrong: { 1: { en: "Long adjectives don't take -est: the most beautiful.", ru: "Длинные прилагательные не получают -est: the most beautiful.", uz: "Uzun sifatlar -est olmaydi: the most beautiful." } },
          hint: { en: "the + superlative of a long adjective.", ru: "the + превосходная степень длинного прилагательного.", uz: "the + uzun sifatning orttirma darajasi." },
          why: { en: "the most beautiful — long adjective → most.", ru: "the most beautiful — длинное прилагательное → most.", uz: "the most beautiful — uzun sifat → most." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e9", kind: "match", instr: MATCH,
          pairs: [
            { en: "You must…", m: { en: "it's necessary", ru: "необходимо", uz: "zarur" } },
            { en: "You mustn't…", m: { en: "it's not allowed", ru: "нельзя, запрещено", uz: "mumkin emas" } },
            { en: "You don't have to…", m: { en: "it's not necessary", ru: "не обязательно", uz: "shart emas" } },
            { en: "You should…", m: { en: "it's a good idea", ru: "советую, стоит", uz: "maslahat beraman" } },
            { en: "You might…", m: { en: "it's possible", ru: "возможно", uz: "balki" } },
          ],
          hint: { en: "mustn't and don't have to are very different.", ru: "mustn't и don't have to — совсем разные.", uz: "mustn't va don't have to — butunlay boshqa-boshqa." },
          why: { en: "must — necessary; mustn't — not allowed; don't have to — not necessary; should — advice; might — possible.", ru: "must — надо; mustn't — нельзя; don't have to — не обязательно; should — совет; might — возможно.", uz: "must — kerak; mustn't — mumkin emas; don't have to — shart emas; should — maslahat; might — balki." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e10", kind: "mc", instr: CHOOSE,
          prompt: "If it ___ tomorrow, we'll stay at home.",
          options: ["rains", "will rain", "rained"], answer: 0,
          wrong: { 1: { en: "No will after if: If it rains…", ru: "После if не бывает will: If it rains…", uz: "if dan keyin will kelmaydi: If it rains…" } },
          hint: { en: "If + present, will + verb.", ru: "If + настоящее, will + глагол.", uz: "If + hozirgi zamon, will + fe’l." },
          why: { en: "First conditional: If it rains, we'll stay at home.", ru: "Первый тип: If it rains, we'll stay at home.", uz: "Birinchi tur: If it rains, we'll stay at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e11", kind: "fill", instr: FILL_VERB,
          prompt: "If you heat ice, it ___. (melt)",
          answer: ["melts"],
          tr: { ru: "Если нагреть лёд, он тает.", uz: "Muzni isitsangiz, u eriydi." },
          hint: { en: "A fact that is always true: present simple in both parts.", ru: "Факт, который верен всегда: Present Simple в обеих частях.", uz: "Doim to‘g‘ri fakt: ikkala qismda ham Present Simple." },
          why: { en: "Zero conditional: it melts (it → -s).", ru: "Нулевой тип: it melts (it → -s).", uz: "Nolinchi tur: it melts (it → -s)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I enjoy reading in bed.", "She decided to stay at home.", "We want to learn Spanish.", "He promised calling me.", "I'm good at swim."], answer: [0, 1, 2],
          hint: { en: "enjoy + -ing; decide, want, promise + to; at + -ing.", ru: "enjoy + -ing; decide, want, promise + to; at + -ing.", uz: "enjoy + -ing; decide, want, promise + to; at + -ing." },
          why: { en: "Correct forms: He promised to call me. I'm good at swimming.", ru: "Правильно: He promised to call me. I'm good at swimming.", uz: "To‘g‘risi: He promised to call me. I'm good at swimming." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e13", kind: "fill", instr: ONE_WORD,
          prompt: "The woman ___ lives next door is a doctor.",
          answer: ["who", "that"],
          tr: { ru: "Женщина, которая живёт по соседству, — врач.", uz: "Qo‘shnimizda yashaydigan ayol shifokor." },
          hint: { en: "A relative pronoun for a person.", ru: "Относительное местоимение для человека.", uz: "Odam uchun nisbiy olmosh." },
          why: { en: "People → who (or that).", ru: "Для людей → who (или that).", uz: "Odamlar uchun → who (yoki that)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e14", kind: "fill", instr: ONE_WORD,
          prompt: "You're from Tashkent, ___ you?",
          answer: ["aren't"],
          tr: { ru: "Ты ведь из Ташкента?", uz: "Sen Toshkentdansan, shundaymi?" },
          hint: { en: "Positive sentence → negative tag with the same verb.", ru: "Утверждение → отрицательный хвостик с тем же глаголом.", uz: "Tasdiq gap → o‘sha fe’l bilan inkor qo‘shimcha." },
          why: { en: "You are… → aren't you?", ru: "You are… → aren't you?", uz: "You are… → aren't you?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e15", kind: "fix", instr: FIX,
          sentence: "She used to living in Moscow, but now she lives in Samarkand.", at: 3, answer: ["live"],
          hint: { en: "used to + ?", ru: "used to + ?", uz: "used to + ?" },
          why: { en: "used to + base verb: She used to live in Moscow.", ru: "used to + начальная форма: She used to live in Moscow.", uz: "used to + asosiy fe’l: She used to live in Moscow." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e16", kind: "fix", instr: FIX,
          sentence: "This is the best film I have ever see.", at: 8, answer: ["seen"],
          hint: { en: "have + past participle", ru: "have + третья форма", uz: "have + uchinchi shakl" },
          why: { en: "I have ever seen — see, saw, seen.", ru: "I have ever seen — see, saw, seen.", uz: "I have ever seen — see, saw, seen." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e17", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "use", "to", "live?"],
          tr: { ru: "Где ты раньше жил?", uz: "Ilgari qayerda yashagansan?" },
          hint: { en: "In questions: did + use to (no d).", ru: "В вопросе: did + use to (без d).", uz: "So‘roq gapda: did + use to (d siz)." },
          why: { en: "Where did you use to live? — after did, use, not used.", ru: "Where did you use to live? — после did пишется use, а не used.", uz: "Where did you use to live? — did dan keyin used emas, use yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e18", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "brothers", "have", "you", "got?"],
          extra: ["much"],
          tr: { ru: "Сколько у тебя братьев?", uz: "Nechta aka-ukang bor?" },
          hint: { en: "brothers is plural.", ru: "brothers — множественное число.", uz: "brothers — ko‘plik." },
          why: { en: "How many + plural noun: How many brothers have you got?", ru: "How many + существительное во множественном числе.", uz: "How many + ko‘plikdagi ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e19", kind: "listen", instr: LISTEN,
          say: "I used to play football every day, but now I prefer tennis. I've played tennis for three years.",
          prompt: "What does the speaker play now?",
          options: ["tennis", "football", "football and tennis"], answer: 0,
          wrong: { 1: { en: "used to play football = in the past, not now.", ru: "used to play football — так было раньше, а не сейчас.", uz: "used to play football — ilgari shunday edi, hozir emas." } },
          hint: { en: "used to = not now.", ru: "used to = не сейчас.", uz: "used to = hozir emas." },
          why: { en: "…but now I prefer tennis.", ru: "…but now I prefer tennis — сейчас теннис.", uz: "…but now I prefer tennis — hozir tennis." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-review-e20", kind: "dict", instr: DICT,
          say: "If I have time, I'll call you tonight.",
          answer: ["If I have time, I'll call you tonight.", "If I have time, I will call you tonight.", "If I have time I'll call you tonight."],
          hint: { en: "If + present, will + verb.", ru: "If + настоящее, will + глагол.", uz: "If + hozirgi zamon, will + fe’l." },
          why: { en: "If I have time, I'll call you tonight.", ru: "If I have time, I'll call you tonight. — Если будет время, позвоню тебе вечером.", uz: "If I have time, I'll call you tonight. — Vaqtim bo‘lsa, kechqurun senga qo‘ng‘iroq qilaman." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Each sentence uses a different part of A2 grammar. Then change each sentence so it is true for you.",
          ru: "Послушайте и повторите. В каждом предложении — своя тема грамматики A2. Затем измените каждое предложение так, чтобы оно было правдой о вас.",
          uz: "Tinglang va takrorlang. Har bir gapda A2 grammatikasining boshqa mavzusi bor. Keyin har bir gapni o‘zingiz haqingizda to‘g‘ri bo‘ladigan qilib o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "When I was a child, I used to play in the street every evening.", tr: { ru: "В детстве я каждый вечер играла на улице.", uz: "Bolaligimda har kuni kechqurun ko‘chada o‘ynardim." } },
          { voice: "m", text: "I've never been to London, but I'd love to go.", tr: { ru: "Я никогда не был в Лондоне, но очень хотел бы поехать.", uz: "Men hech qachon Londonda bo‘lmaganman, lekin borishni juda xohlardim." } },
          { voice: "f2", text: "Next year I'm going to study harder than this year.", tr: { ru: "В следующем году я собираюсь заниматься усерднее, чем в этом.", uz: "Kelasi yil bu yilgidan ko‘proq o‘qimoqchiman." } },
          { voice: "m2", text: "If I pass my exams, my parents will be very happy.", tr: { ru: "Если я сдам экзамены, родители будут очень рады.", uz: "Imtihonlardan o‘tsam, ota-onam juda xursand bo‘ladi." } },
          { voice: "f", text: "You're the friend who always makes me laugh, aren't you?", tr: { ru: "Ты ведь тот самый друг, который всегда меня смешит?", uz: "Sen meni doim kuldiradigan do‘stsan, shunday emasmi?" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about your English journey (60–90 words). Say what you used to find difficult, what you have learned this year, what you are going to do next, and one condition (If I…, I'll…). Try to use at least five A2 grammar points.",
          ru: "Напишите о своём пути в английском (60–90 слов). Расскажите, что раньше было трудным, чему вы научились в этом году, что собираетесь делать дальше, и добавьте одно условие (If I…, I'll…). Постарайтесь использовать минимум пять тем грамматики A2.",
          uz: "Ingliz tilidagi yo‘lingiz haqida yozing (60–90 so‘z). Ilgari nima qiyin bo‘lganini, bu yil nimalarni o‘rganganingizni, keyin nima qilmoqchi ekaningizni yozing va bitta shart qo‘shing (If I…, I'll…). Kamida beshta A2 grammatika mavzusini ishlatishga harakat qiling.",
        },
        tips: [
          { en: "used to for the past, have learned for this year, going to for plans.", ru: "used to — о прошлом, have learned — об этом годе, going to — о планах.", uz: "O‘tmish uchun used to, bu yil uchun have learned, rejalar uchun going to." },
          { en: "Add a comparison: English is easier for me now than…", ru: "Добавьте сравнение: English is easier for me now than…", uz: "Qiyoslash qo‘shing: English is easier for me now than…" },
          { en: "Check: no will after if; enjoy + -ing.", ru: "Проверьте: после if нет will; enjoy + -ing.", uz: "Tekshiring: if dan keyin will yo‘q; enjoy + -ing." },
        ],
        model: "When I started learning English, I used to be very shy, and I didn't understand people who spoke fast. This year I have learned a lot. I can tell stories about the past, and I have read my first English book. Now listening is easier for me than before, and I really enjoy watching films in English. Next year I'm going to start B1. If I practise every day, I'll be ready for my exam in June.",
        modelTr: {
          ru: "Когда я начал учить английский, я очень стеснялся и не понимал людей, которые говорили быстро. В этом году я многому научился. Я умею рассказывать истории о прошлом и прочитал свою первую книгу на английском. Теперь слушать мне легче, чем раньше, и я очень люблю смотреть фильмы на английском. В следующем году я собираюсь начать B1. Если я буду заниматься каждый день, то буду готов к экзамену в июне.",
          uz: "Ingliz tilini o‘rganishni boshlaganimda juda uyatchan edim va tez gapiradigan odamlarni tushunmasdim. Bu yil ko‘p narsa o‘rgandim. O‘tmish haqida hikoya qila olaman va birinchi inglizcha kitobimni o‘qidim. Endi tinglash men uchun avvalgidan osonroq va inglizcha film ko‘rishni juda yaxshi ko‘raman. Kelasi yil B1 ni boshlamoqchiman. Har kuni mashq qilsam, iyundagi imtihonga tayyor bo‘laman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-review-q1", kind: "mc", instr: CHOOSE,
        prompt: "While I ___ dinner, I burnt my finger.",
        options: ["was cooking", "cooked", "am cooking"], answer: 0,
        hint: { en: "while + background action.", ru: "while + фоновое действие.", uz: "while + fon harakati." },
        why: { en: "While I was cooking dinner, I burnt my finger.", ru: "While + Past Continuous: While I was cooking…", uz: "While + Past Continuous: While I was cooking…" },
      },
      {
        id: "a2-review-q2", kind: "mc", instr: CHOOSE,
        prompt: "There are only ___ apples in the bowl: three, I think.",
        options: ["a few", "a little", "much"], answer: 0,
        wrong: {
          1: { en: "a little is for uncountable nouns (a little milk).", ru: "a little — для неисчисляемых (a little milk).", uz: "a little — sanalmaydigan otlar uchun (a little milk)." },
          2: { en: "much is for uncountable nouns.", ru: "much — для неисчисляемых.", uz: "much — sanalmaydigan otlar uchun." },
        },
        hint: { en: "apples is a plural countable noun.", ru: "apples — исчисляемое во множественном числе.", uz: "apples — ko‘plikdagi sanaladigan ot." },
        why: { en: "a few + plural noun: a few apples.", ru: "a few + множественное число: a few apples.", uz: "a few + ko‘plik: a few apples." },
      },
      {
        id: "a2-review-q3", kind: "mc", instr: CHOOSE,
        prompt: "My brother is ___ than me.",
        options: ["taller", "more tall", "tallest"], answer: 0,
        hint: { en: "Short adjective + than.", ru: "Короткое прилагательное + than.", uz: "Qisqa sifat + than." },
        why: { en: "tall → taller than.", ru: "tall → taller than.", uz: "tall → taller than." },
      },
      {
        id: "a2-review-q4", kind: "fill", instr: ONE_WORD,
        prompt: "He can swim, ___ he?",
        answer: ["can't", "cannot"],
        tr: { ru: "Он ведь умеет плавать?", uz: "U suza oladi, to‘g‘rimi?" },
        hint: { en: "Positive sentence with can → negative tag.", ru: "Утверждение с can → отрицательный хвостик.", uz: "can bilan tasdiq gap → inkor qo‘shimcha." },
        why: { en: "He can… → can't he?", ru: "He can… → can't he?", uz: "He can… → can't he?" },
      },
      {
        id: "a2-review-q5", kind: "fix", instr: FIX,
        sentence: "My sister have to work on Saturdays.", at: 2, answer: ["has"],
        hint: { en: "My sister = she.", ru: "My sister = she.", uz: "My sister = she." },
        why: { en: "she → has to: My sister has to work on Saturdays.", ru: "she → has to: My sister has to work on Saturdays.", uz: "she → has to: My sister has to work on Saturdays." },
      },
    ],
  },
];
