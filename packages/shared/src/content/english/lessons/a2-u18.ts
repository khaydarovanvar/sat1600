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
];
