/* English Academy · unit a2-u8 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-hotel", level: "a2", unit: "a2-u8", title: "Booking a hotel or a table",
    mins: 15, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to book a hotel room or a table in a restaurant by phone or online, ask about the price and breakfast, spell your name and confirm the details.",
      ru: "Вы сможете забронировать номер в гостинице или столик в ресторане по телефону или онлайн, спросить о цене и завтраке, продиктовать своё имя по буквам и подтвердить детали брони.",
      uz: "Siz telefon orqali yoki internetda mehmonxonadan xona yoki restorandan stol bron qila olasiz, narx va nonushta haqida so‘ray olasiz, ismingizni harflab ayta olasiz va bron tafsilotlarini tasdiqlay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Making a booking", ru: "Как сделать бронь", uz: "Qanday bron qilinadi" },
        body: {
          en: "To book politely, start with I'd like to book… (I'd = I would). Then give the details: what (a single room, a double room, a table), for how many nights or people, and when. The hotel will ask you questions like How many nights? and For how many people? You can ask: How much is it per night? Is breakfast included? Is there free Wi-Fi?",
          ru: "Чтобы вежливо забронировать, начните с I'd like to book… (I'd = I would — «я хотел бы»). Затем назовите детали: что (a single room — одноместный номер, a double room — двухместный номер с одной кроватью, a table — столик), на сколько ночей или человек и когда. В гостинице вас спросят: How many nights? (Сколько ночей?), For how many people? (На сколько человек?). Вы можете спросить: How much is it per night? (Сколько стоит за ночь?), Is breakfast included? (Завтрак включён?), Is there free Wi-Fi?",
          uz: "Xushmuomalalik bilan bron qilish uchun I'd like to book… bilan boshlang (I'd = I would — «…moqchi edim»). Keyin tafsilotlarni ayting: nima (a single room — bir kishilik xona, a double room — ikki kishilik xona, a table — stol), necha kecha yoki necha kishi uchun va qachon. Mehmonxonada sizdan How many nights? (Necha kecha?), For how many people? (Necha kishi uchun?) deb so‘rashadi. Siz esa so‘rashingiz mumkin: How much is it per night? (Bir kechasi qancha turadi?), Is breakfast included? (Nonushta narxga kiradimi?), Is there free Wi-Fi?",
        },
        rules: [
          { en: "I'd like to book a double room for three nights. / I'd like to book a table for four.", ru: "I'd like to book a double room for three nights. / I'd like to book a table for four.", uz: "I'd like to book a double room for three nights. / I'd like to book a table for four." },
          { en: "for + number: for two nights, for five people. Dates: from the 12th to the 14th of May.", ru: "for + число: for two nights (на две ночи), for five people (на пятерых). Даты: from the 12th to the 14th of May (с 12 по 14 мая).", uz: "for + son: for two nights (ikki kechaga), for five people (besh kishiga). Sanalar: from the 12th to the 14th of May (12-maydan 14-maygacha)." },
          { en: "A table: for + people + at + time + on + day: a table for two at eight o'clock on Friday.", ru: "Столик: for + сколько человек + at + время + on + день: a table for two at eight o'clock on Friday.", uz: "Stol: for + necha kishi + at + vaqt + on + kun: a table for two at eight o'clock on Friday." },
          { en: "Not: I want a room. It sounds rude to a receptionist. Say I'd like… or Could I book…?", ru: "Не говорите I want a room — для администратора это звучит грубо. Говорите I'd like… или Could I book…?", uz: "I want a room demang — administrator uchun bu qo‘pol eshitiladi. I'd like… yoki Could I book…? deng." },
        ],
        pattern: "I'd like to book + a room / a table + for + number + nights / people",
      },
      {
        t: "explain",
        head: { en: "Spelling, phone numbers and confirming", ru: "Имя по буквам, номер телефона и подтверждение", uz: "Harflab aytish, telefon raqami va tasdiqlash" },
        body: {
          en: "Names from Uzbekistan and Russia are new for English speakers, so they will ask: Could you spell that, please? Know the English alphabet well: A /eɪ/, E /iː/, I /aɪ/, J /dʒeɪ/, G /dʒiː/, R /ɑː/, Y /waɪ/. Say phone numbers digit by digit: nine-nine-eight… At the end, the receptionist repeats the booking: So that's a double room for two nights. Strategy: always repeat the key details (date, number of nights or people, time, price) to check them. Online, look for the words check-in date, check-out date, guests and Book now.",
          ru: "Узбекские и русские имена непривычны для англоговорящих, поэтому вас спросят: Could you spell that, please? (Продиктуйте по буквам, пожалуйста). Хорошо выучите английский алфавит: A /eɪ/, E /iː/, I /aɪ/, J /dʒeɪ/, G /dʒiː/, R /ɑː/, Y /waɪ/ — эти буквы русскоязычные путают чаще всего. Телефон называют по одной цифре: nine-nine-eight… В конце администратор повторяет бронь: So that's a double room for two nights. Стратегия: всегда повторяйте главное (дату, количество ночей или людей, время, цену), чтобы проверить. На сайтах ищите слова check-in date (дата заезда), check-out date (дата выезда), guests (гости) и Book now (забронировать).",
          uz: "O‘zbek va rus ismlari ingliz tilida so‘zlashuvchilar uchun notanish, shuning uchun sizdan Could you spell that, please? (Harflab aytib bering, iltimos) deb so‘rashadi. Ingliz alifbosini yaxshi o‘rganing: A /eɪ/, E /iː/, I /aɪ/, J /dʒeɪ/, G /dʒiː/, R /ɑː/, Y /waɪ/ — aynan shu harflarda ko‘p adashiladi. Telefon raqami bittadan raqam qilib aytiladi: nine-nine-eight… Oxirida administrator bronni takrorlaydi: So that's a double room for two nights. Strategiya: asosiy ma’lumotni (sana, kechalar yoki odamlar soni, vaqt, narx) doim takrorlab tekshiring. Saytlarda check-in date (kelish sanasi), check-out date (ketish sanasi), guests (mehmonlar) va Book now (bron qilish) so‘zlarini qidiring.",
        },
        rules: [
          { en: "Could you spell that, please? — Sure. K-A-R-I-M-O-V-A.", ru: "Could you spell that, please? — Sure. K-A-R-I-M-O-V-A.", uz: "Could you spell that, please? — Sure. K-A-R-I-M-O-V-A." },
          { en: "Confirming: So that's… / Let me check: … / Is that right? — Yes, that's right.", ru: "Подтверждение: So that's… (Итак…) / Let me check: … (Давайте проверим) / Is that right? (Верно?) — Yes, that's right.", uz: "Tasdiqlash: So that's… (Demak…) / Let me check: … (Tekshirib olay) / Is that right? (To‘g‘rimi?) — Yes, that's right." },
          { en: "Dates: write 12 May, say the twelfth of May or May the twelfth.", ru: "Даты: пишем 12 May, а говорим the twelfth of May или May the twelfth (порядковое числительное).", uz: "Sanalar: 12 May deb yoziladi, lekin the twelfth of May yoki May the twelfth deb aytiladi (tartib son)." },
        ],
        pattern: "So that's + room/table + for … + on/from … · Is that right?",
      },
      {
        t: "examples",
        items: [
          { en: "I'd like to book a double room for two nights, please.", tr: { ru: "Я бы хотел забронировать двухместный номер на две ночи, пожалуйста.", uz: "Ikki kechaga ikki kishilik xona bron qilmoqchi edim, iltimos." }, hl: "I'd like to book" },
          { en: "Do you have a single room from the fifth to the seventh of June?", tr: { ru: "У вас есть одноместный номер с пятого по седьмое июня?", uz: "Sizda 5-iyundan 7-iyungacha bir kishilik xona bormi?" }, hl: "from the fifth to the seventh" },
          { en: "How much is it per night?", tr: { ru: "Сколько это стоит за ночь?", uz: "Bir kechasi qancha turadi?" }, hl: "per night" },
          {
            en: "Is breakfast included?", tr: { ru: "Завтрак включён (в стоимость)?", uz: "Nonushta narxga kiradimi?" }, hl: "included",
            note: { en: "included is a past participle: Is breakfast included? — not “Is breakfast include?”", ru: "included — причастие, обязательно с -ed: Is breakfast included? — а не «Is breakfast include?»", uz: "included — sifatdosh, -ed bilan keladi: Is breakfast included? — “Is breakfast include?” emas." },
          },
          { en: "I'd like to book a table for four at eight o'clock on Saturday.", tr: { ru: "Я бы хотел заказать столик на четверых на восемь часов в субботу.", uz: "Shanba kuni soat sakkizga to‘rt kishilik stol bron qilmoqchi edim." }, hl: "a table for four" },
          { en: "Can I have your name, please?", tr: { ru: "Как вас зовут? (Можно ваше имя?)", uz: "Ismingizni aytib yubora olasizmi?" }, hl: "Can I have your name" },
          {
            en: "Could you spell that, please? — Yes, it's A-Z-I-Z.", tr: { ru: "Не могли бы вы продиктовать по буквам? — Да: A-Z-I-Z.", uz: "Harflab aytib bera olasizmi? — Ha: A-Z-I-Z." }, hl: "spell",
            note: { en: "Z is /zed/ in British English and /ziː/ in American English.", ru: "Букву Z в британском английском называют /zed/, в американском — /ziː/.", uz: "Z harfi Britaniya ingliz tilida /zed/, Amerika ingliz tilida /ziː/ deb aytiladi." },
          },
          { en: "So that's a double room for two nights, from Friday to Sunday. Is that right?", tr: { ru: "Итак, двухместный номер на две ночи, с пятницы по воскресенье. Верно?", uz: "Demak, ikki kechaga ikki kishilik xona, jumadan yakshanbagacha. To‘g‘rimi?" }, hl: "So that's" },
          { en: "Your booking is confirmed. We'll send you an email.", tr: { ru: "Ваша бронь подтверждена. Мы отправим вам письмо.", uz: "Broningiz tasdiqlandi. Sizga elektron xat yuboramiz." }, hl: "confirmed" },
          {
            en: "I'm sorry, we're fully booked on Saturday.", tr: { ru: "Извините, в субботу у нас всё занято.", uz: "Kechirasiz, shanba kuni bizda bo‘sh joy yo‘q." }, hl: "fully booked",
            note: { en: "fully booked = there are no free rooms or tables.", ru: "fully booked = свободных номеров или столиков нет.", uz: "fully booked = bo‘sh xona yoki stol qolmagan." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "book", ipa: "/bʊk/", pos: "verb", def: { en: "to ask for a room, table or ticket for later", ru: "заранее заказать номер, столик или билет", uz: "xona, stol yoki chiptani oldindan buyurtma qilmoq" }, tr: { ru: "бронировать", uz: "bron qilmoq" }, ex: "We booked a hotel in Bukhara.", exTr: { ru: "Мы забронировали гостиницу в Бухаре.", uz: "Biz Buxorodan mehmonxona bron qildik." } },
          { w: "booking", ipa: "/ˈbʊk.ɪŋ/", pos: "noun", def: { en: "an arrangement to have a room or table at a certain time (also reservation)", ru: "договорённость о номере или столике на определённое время (также reservation)", uz: "ma’lum vaqtga xona yoki stol olish kelishuvi (reservation ham deyiladi)" }, tr: { ru: "бронь", uz: "bron" }, ex: "I'd like to change my booking.", exTr: { ru: "Я бы хотел изменить свою бронь.", uz: "Bronimni o‘zgartirmoqchi edim." } },
          { w: "single room", ipa: "/ˌsɪŋ.ɡəl ˈruːm/", pos: "noun", def: { en: "a hotel room for one person", ru: "гостиничный номер для одного человека", uz: "bir kishi uchun mehmonxona xonasi" }, tr: { ru: "одноместный номер", uz: "bir kishilik xona" }, ex: "A single room is forty dollars.", exTr: { ru: "Одноместный номер стоит сорок долларов.", uz: "Bir kishilik xona qirq dollar turadi." } },
          { w: "double room", ipa: "/ˌdʌb.əl ˈruːm/", pos: "noun", def: { en: "a hotel room for two people, usually with one big bed", ru: "номер для двоих, обычно с одной большой кроватью", uz: "ikki kishi uchun xona, odatda bitta katta karavot bilan" }, tr: { ru: "двухместный номер", uz: "ikki kishilik xona" }, ex: "They booked a double room for their holiday.", exTr: { ru: "Они забронировали двухместный номер на отпуск.", uz: "Ular ta’til uchun ikki kishilik xona bron qilishdi." } },
          { w: "night", ipa: "/naɪt/", pos: "noun", def: { en: "hotels count your stay in nights", ru: "в гостиницах срок проживания считают в ночах", uz: "mehmonxonada qolish muddati kechalar bilan hisoblanadi" }, tr: { ru: "ночь (сутки)", uz: "kecha (sutka)" }, ex: "I'm staying for three nights.", exTr: { ru: "Я остаюсь на три ночи.", uz: "Men uch kecha qolaman." } },
          { w: "per", ipa: "/pɜː/", pos: "preposition", def: { en: "for each", ru: "за каждый, на каждого", uz: "har biri uchun" }, tr: { ru: "за (каждый)", uz: "har … uchun" }, ex: "It's fifty dollars per night.", exTr: { ru: "Это пятьдесят долларов за ночь.", uz: "Bir kechasi ellik dollar." } },
          { w: "included", ipa: "/ɪnˈkluː.dɪd/", pos: "adjective", def: { en: "part of the price; you don't pay extra", ru: "входит в цену, доплачивать не нужно", uz: "narxga kiradi, qo‘shimcha to‘lanmaydi" }, tr: { ru: "включён", uz: "kiritilgan" }, ex: "Breakfast is included in the price.", exTr: { ru: "Завтрак включён в стоимость.", uz: "Nonushta narxga kiritilgan." } },
          { w: "available", ipa: "/əˈveɪ.lə.bəl/", pos: "adjective", def: { en: "free, you can have it", ru: "свободный, его можно получить", uz: "bo‘sh, olish mumkin" }, tr: { ru: "свободный, доступный", uz: "bo‘sh, mavjud" }, ex: "Is a table available at seven?", exTr: { ru: "Есть свободный столик на семь?", uz: "Soat yettiga bo‘sh stol bormi?" } },
          { w: "spell", ipa: "/spel/", pos: "verb", def: { en: "to say the letters of a word one by one", ru: "назвать буквы слова по порядку", uz: "so‘zning harflarini birma-bir aytmoq" }, tr: { ru: "произносить по буквам", uz: "harflab aytmoq" }, ex: "Could you spell your surname?", exTr: { ru: "Не могли бы вы продиктовать фамилию по буквам?", uz: "Familiyangizni harflab aytib bera olasizmi?" } },
          { w: "confirm", ipa: "/kənˈfɜːm/", pos: "verb", def: { en: "to say that something is definitely true or will happen", ru: "подтвердить, что всё точно так", uz: "aniq ekanini tasdiqlamoq" }, tr: { ru: "подтверждать", uz: "tasdiqlamoq" }, ex: "Please confirm your booking by email.", exTr: { ru: "Пожалуйста, подтвердите бронь по электронной почте.", uz: "Iltimos, bronni elektron pochta orqali tasdiqlang." } },
          { w: "check in", ipa: "/ˌtʃek ˈɪn/", pos: "phrasal verb", def: { en: "to arrive at a hotel and get your key", ru: "заселиться в гостиницу и получить ключ", uz: "mehmonxonaga kelib, kalit olmoq" }, tr: { ru: "заселяться", uz: "joylashmoq (ro‘yxatdan o‘tmoq)" }, ex: "You can check in after two o'clock.", exTr: { ru: "Заселиться можно после двух часов.", uz: "Soat ikkidan keyin joylashishingiz mumkin." } },
          { w: "check out", ipa: "/ˌtʃek ˈaʊt/", pos: "phrasal verb", def: { en: "to pay and leave a hotel", ru: "оплатить и выехать из гостиницы", uz: "to‘lab, mehmonxonadan chiqib ketmoq" }, tr: { ru: "выезжать", uz: "chiqib ketmoq" }, ex: "We check out at twelve o'clock.", exTr: { ru: "Мы выезжаем в двенадцать часов.", uz: "Biz soat o‘n ikkida chiqib ketamiz." } },
          { w: "fully booked", ipa: "/ˌfʊl.i ˈbʊkt/", pos: "phrase", def: { en: "with no free rooms or tables", ru: "без свободных мест", uz: "bo‘sh joy qolmagan" }, tr: { ru: "всё занято", uz: "joy qolmagan" }, ex: "The restaurant is fully booked tonight.", exTr: { ru: "Сегодня вечером в ресторане всё занято.", uz: "Bugun kechqurun restoranda bo‘sh joy yo‘q." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Receptionist", voice: "f", text: "Good afternoon, Hotel Bahor, Samarkand. How can I help you?", tr: { ru: "Добрый день, гостиница «Бахор», Самарканд. Чем могу помочь?", uz: "Xayrli kun, «Bahor» mehmonxonasi, Samarqand. Sizga qanday yordam bera olaman?" } },
          { who: "Timur", voice: "m", text: "Hello. I'd like to book a double room for two nights, please.", tr: { ru: "Здравствуйте. Я бы хотел забронировать двухместный номер на две ночи.", uz: "Assalomu alaykum. Ikki kechaga ikki kishilik xona bron qilmoqchi edim." } },
          { who: "Receptionist", voice: "f", text: "Of course. For which dates?", tr: { ru: "Конечно. На какие даты?", uz: "Albatta. Qaysi sanalarga?" } },
          { who: "Timur", voice: "m", text: "From the twelfth to the fourteenth of May.", tr: { ru: "С двенадцатого по четырнадцатое мая.", uz: "12-maydan 14-maygacha." } },
          { who: "Receptionist", voice: "f", text: "Let me check… Yes, we have a room available. It's sixty dollars per night.", tr: { ru: "Сейчас проверю… Да, у нас есть свободный номер. Шестьдесят долларов за ночь.", uz: "Tekshirib ko‘ray… Ha, bo‘sh xona bor. Bir kechasi oltmish dollar." } },
          { who: "Timur", voice: "m", text: "Is breakfast included?", tr: { ru: "Завтрак включён?", uz: "Nonushta narxga kiradimi?" } },
          { who: "Receptionist", voice: "f", text: "Yes, it is. Can I have your name, please?", tr: { ru: "Да. Как вас зовут, пожалуйста?", uz: "Ha, kiradi. Ismingizni aytib yuborasizmi?" } },
          { who: "Timur", voice: "m", text: "Timur Rakhimov.", tr: { ru: "Тимур Рахимов.", uz: "Timur Rahimov." } },
          { who: "Receptionist", voice: "f", text: "Could you spell your surname, please?", tr: { ru: "Продиктуйте, пожалуйста, фамилию по буквам.", uz: "Familiyangizni harflab aytib bera olasizmi?" } },
          { who: "Timur", voice: "m", text: "R-A-K-H-I-M-O-V.", tr: { ru: "R-A-K-H-I-M-O-V.", uz: "R-A-K-H-I-M-O-V." } },
          { who: "Receptionist", voice: "f", text: "Thank you. So that's a double room for two nights, from the twelfth to the fourteenth of May. Is that right?", tr: { ru: "Спасибо. Итак, двухместный номер на две ночи, с двенадцатого по четырнадцатое мая. Верно?", uz: "Rahmat. Demak, ikki kechaga ikki kishilik xona, 12-maydan 14-maygacha. To‘g‘rimi?" } },
          { who: "Timur", voice: "m", text: "Yes, that's right. Thank you very much.", tr: { ru: "Да, верно. Большое спасибо.", uz: "Ha, to‘g‘ri. Katta rahmat." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want a room for two nights.", right: "I'd like to book a room for two nights.",
            why: { en: "I want sounds too direct and a little rude to a receptionist. Use I'd like to… or Could I…?", ru: "I want звучит слишком прямо и немного грубо. С администратором говорите I'd like to… или Could I…?", uz: "I want juda to‘g‘ridan-to‘g‘ri va biroz qo‘pol eshitiladi. Administrator bilan I'd like to… yoki Could I…? deng." },
          },
          {
            wrong: "I'd like book a table.", right: "I'd like to book a table.",
            why: { en: "After would like we need to + verb: I'd like to book.", ru: "После would like нужен to + глагол: I'd like to book.", uz: "would like dan keyin to + fe’l keladi: I'd like to book." },
          },
          {
            wrong: "Is breakfast include?", right: "Is breakfast included?",
            why: { en: "Use the -ed form here: included means “part of the price”.", ru: "Здесь нужна форма на -ed: included значит «входит в цену».", uz: "Bu yerda -ed shakli kerak: included — «narxga kiritilgan» degani." },
          },
          {
            wrong: "A table for four persons.", right: "A table for four (people).",
            why: { en: "In everyday English we say people, not persons. You can also just say a table for four.", ru: "В обычной речи говорят people, а не persons. Можно и просто: a table for four.", uz: "Kundalik nutqda persons emas, people deyiladi. Shunchaki a table for four deyish ham mumkin." },
          },
          {
            wrong: "I'd like to reservate a room.", right: "I'd like to book (reserve) a room.",
            why: { en: "There is no verb “reservate” in English. Russian «резервировать» and Uzbek “rezerv qilish” confuse learners. Use book or reserve.", ru: "Глагола «reservate» в английском нет — его путают с русским «резервировать». Говорите book или reserve.", uz: "Ingliz tilida “reservate” fe’li yo‘q — u “rezerv qilish” bilan aralashib ketadi. book yoki reserve deng." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which is the most polite way to start a booking?",
          options: ["I want a room.", "Give me a room.", "I'd like to book a room, please.", "Room for me."], answer: 2,
          wrong: {
            0: { en: "Grammatically correct, but it sounds too direct.", ru: "Грамматически верно, но звучит слишком прямо.", uz: "Grammatik jihatdan to‘g‘ri, lekin juda to‘g‘ridan-to‘g‘ri eshitiladi." },
            1: { en: "This is an order, not a polite request.", ru: "Это приказ, а не вежливая просьба.", uz: "Bu buyruq, xushmuomala iltimos emas." },
          },
          hint: { en: "Look for would like and please.", ru: "Ищите would like и please.", uz: "would like va please ni qidiring." },
          why: { en: "I'd like to book… + please is polite and normal in hotels and restaurants.", ru: "I'd like to book… + please — вежливо и привычно в гостиницах и ресторанах.", uz: "I'd like to book… + please — mehmonxona va restoranlarda xushmuomala va odatiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e2", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "single room", m: { en: "a room for one person", ru: "номер для одного человека", uz: "bir kishilik xona" } },
            { en: "double room", m: { en: "a room for two people", ru: "номер для двоих", uz: "ikki kishilik xona" } },
            { en: "check in", m: { en: "arrive and get your key", ru: "заселиться и получить ключ", uz: "kelib, kalit olmoq" } },
            { en: "check out", m: { en: "pay and leave the hotel", ru: "оплатить и выехать", uz: "to‘lab, chiqib ketmoq" } },
            { en: "fully booked", m: { en: "no free rooms or tables", ru: "свободных мест нет", uz: "bo‘sh joy yo‘q" } },
          ],
          hint: { en: "single = one; double = two.", ru: "single — один; double — два.", uz: "single — bitta; double — ikkita." },
          why: { en: "You check in when you arrive and check out when you leave. Fully booked means everything is taken.", ru: "Check in — при заезде, check out — при выезде. Fully booked — всё занято.", uz: "Check in — kelganda, check out — ketayotganda. Fully booked — hamma joy band." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e3", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'd like to book a room ___ three nights.",
          answer: ["for"],
          tr: { ru: "Я бы хотел забронировать номер на три ночи.", uz: "Uch kechaga xona bron qilmoqchi edim." },
          hint: { en: "Which preposition goes with a number of nights?", ru: "Какой предлог ставится перед количеством ночей?", uz: "Kechalar soni oldidan qaysi predlog keladi?" },
          why: { en: "for + period: for three nights, for a week.", ru: "for + срок: for three nights, for a week.", uz: "for + muddat: for three nights, for a week." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e4", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushirib qoldirilgan so‘zni yozing." },
          prompt: "How much is the room ___ night?",
          answer: ["per", "a"],
          tr: { ru: "Сколько стоит номер за ночь?", uz: "Xona bir kechasi qancha turadi?" },
          hint: { en: "It means “for each”.", ru: "Слово значит «за каждую».", uz: "Bu so‘z «har biri uchun» degani." },
          why: { en: "per night (or a night) = for each night.", ru: "per night (или a night) = за каждую ночь.", uz: "per night (yoki a night) = har bir kecha uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e5", kind: "order", instr: ORDER,
          words: ["I'd", "like", "to", "book", "a", "table", "for", "six."],
          tr: { ru: "Я бы хотел заказать столик на шестерых.", uz: "Olti kishilik stol bron qilmoqchi edim." },
          hint: { en: "I'd like to + verb + what + for + number.", ru: "I'd like to + глагол + что + for + число.", uz: "I'd like to + fe’l + nima + for + son." },
          why: { en: "I'd like to book a table for six. — for six = for six people.", ru: "I'd like to book a table for six. — for six = на шесть человек.", uz: "I'd like to book a table for six. — for six = olti kishi uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e6", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "nights", "would", "you", "like", "to", "stay?"],
          tr: { ru: "Сколько ночей вы хотели бы остаться?", uz: "Necha kecha qolmoqchisiz?" },
          hint: { en: "How many + noun + would you like to…?", ru: "How many + существительное + would you like to…?", uz: "How many + ot + would you like to…?" },
          why: { en: "How many nights would you like to stay? — the receptionist's typical question.", ru: "How many nights would you like to stay? — типичный вопрос администратора.", uz: "How many nights would you like to stay? — administratorning odatiy savoli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e7", kind: "fix", instr: FIX,
          sentence: "Is breakfast include in the price?", at: 2, answer: ["included"],
          hint: { en: "The word means “part of the price”.", ru: "Слово значит «входит в цену».", uz: "So‘z «narxga kiradi» ma’nosini beradi." },
          why: { en: "Is breakfast included in the price? — we need the -ed form.", ru: "Is breakfast included in the price? — нужна форма на -ed.", uz: "Is breakfast included in the price? — -ed shakli kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e8", kind: "fix", instr: FIX,
          sentence: "We'd like to book a table for four persons.", at: 8, answer: ["people"],
          hint: { en: "Look at the last word. What do we usually say after a number?", ru: "Посмотрите на последнее слово. Как обычно говорят после числа?", uz: "Oxirgi so‘zga qarang. Sondan keyin odatda nima deyiladi?" },
          why: { en: "In everyday English: a table for four people (or just a table for four). Persons is very formal.", ru: "В обычной речи: a table for four people (или просто a table for four). Persons — очень официально.", uz: "Kundalik nutqda: a table for four people (yoki shunchaki a table for four). Persons — juda rasmiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e9", kind: "mc", instr: CHOOSE,
          prompt: "The receptionist says: “Could you spell that, please?” What do you do?",
          options: ["Say your name again more slowly.", "Say the letters of your name one by one.", "Give your phone number.", "Say the date of your booking."], answer: 1,
          wrong: { 0: { en: "Spell means letters, not the whole word again.", ru: "Spell — это буквы, а не всё слово ещё раз.", uz: "Spell — harflar, butun so‘zni qayta aytish emas." } },
          hint: { en: "spell = letters.", ru: "spell = буквы.", uz: "spell = harflar." },
          why: { en: "To spell is to say the letters: K-A-R-I-M-O-V.", ru: "Spell — назвать буквы по порядку: K-A-R-I-M-O-V.", uz: "Spell — harflarni ketma-ket aytish: K-A-R-I-M-O-V." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e10", kind: "listen", instr: LISTEN,
          say: "My surname is Yusupova. Y, U, S, U, P, O, V, A.",
          prompt: "Which letter does the surname start with?",
          options: ["J", "Y", "I", "U"], answer: 1,
          wrong: { 0: { en: "J is /dʒeɪ/. You heard /waɪ/.", ru: "J читается /dʒeɪ/, а вы слышали /waɪ/.", uz: "J /dʒeɪ/ deb o‘qiladi, siz esa /waɪ/ ni eshitdingiz." }, 2: { en: "I is /aɪ/. The first letter was /waɪ/.", ru: "I — это /aɪ/. Первая буква была /waɪ/.", uz: "I — /aɪ/. Birinchi harf /waɪ/ edi." } },
          hint: { en: "Listen to the first letter: it sounds like the word why.", ru: "Первая буква звучит как слово why.", uz: "Birinchi harf why so‘ziga o‘xshab eshitiladi." },
          why: { en: "Y is pronounced /waɪ/, like why. Yusupova starts with Y.", ru: "Y произносится /waɪ/, как why. Yusupova начинается с Y.", uz: "Y /waɪ/ deb aytiladi, xuddi why kabi. Yusupova Y bilan boshlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e11", kind: "listen", instr: LISTEN,
          say: "Good evening, Silk Road Restaurant. Yes, we have a table for five at half past seven on Friday.",
          prompt: "What did the restaurant offer?",
          options: ["A table for five at 7:30 on Friday", "A table for five at 7:30 on Thursday", "A table for four at 5:30 on Friday", "A table for five at 6:30 on Friday"], answer: 0,
          hint: { en: "Listen for three things: people, time, day.", ru: "Слушайте три вещи: сколько человек, время, день.", uz: "Uch narsani tinglang: necha kishi, vaqt, kun." },
          why: { en: "a table for five · at half past seven (7:30) · on Friday.", ru: "a table for five (на пятерых) · at half past seven (7:30) · on Friday (в пятницу).", uz: "a table for five (besh kishilik) · at half past seven (7:30) · on Friday (juma kuni)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e12", kind: "dict", instr: DICT,
          say: "Is breakfast included in the price?",
          answer: ["Is breakfast included in the price?"],
          hint: { en: "Six words. A question about the morning meal.", ru: "Шесть слов. Вопрос об утренней еде.", uz: "Olti so‘z. Ertalabki ovqat haqidagi savol." },
          why: { en: "Is breakfast included in the price? — remember -ed on included.", ru: "Is breakfast included in the price? — не забудьте -ed в included.", uz: "Is breakfast included in the price? — included dagi -ed ni unutmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences can a receptionist use to confirm a booking?",
          options: ["So that's a single room for one night.", "Let me check: a table for two at eight.", "Is that right?", "Give me your money now.", "I want your name."], answer: [0, 1, 2],
          hint: { en: "Confirming = repeating the details politely.", ru: "Подтверждение = вежливо повторить детали.", uz: "Tasdiqlash = tafsilotlarni xushmuomala takrorlash." },
          why: { en: "So that's…, Let me check… and Is that right? are polite ways to confirm. The other two are rude.", ru: "So that's…, Let me check… и Is that right? — вежливые способы подтвердить. Два других варианта грубые.", uz: "So that's…, Let me check… va Is that right? — tasdiqlashning xushmuomala usullari. Qolgan ikkitasi qo‘pol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e14", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "Do you have a double room ___ for next weekend?",
          answer: ["available", "free"],
          tr: { ru: "У вас есть свободный двухместный номер на следующие выходные?", uz: "Keyingi dam olish kunlari uchun bo‘sh ikki kishilik xonangiz bormi?" },
          hint: { en: "It means “free, not taken”.", ru: "Значит «свободный, не занятый».", uz: "«Bo‘sh, band emas» degani." },
          why: { en: "available = free: Do you have a room available?", ru: "available = свободный: Do you have a room available?", uz: "available = bo‘sh: Do you have a room available?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-hotel-e15", kind: "mc", instr: CHOOSE,
          prompt: "You are booking online. Which box is for the day you leave the hotel?",
          options: ["Check-in date", "Check-out date", "Guests", "Room type"], answer: 1,
          wrong: { 0: { en: "Check-in is the day you arrive.", ru: "Check-in — день заезда.", uz: "Check-in — kelish kuni." } },
          hint: { en: "out = leave.", ru: "out = уйти, выехать.", uz: "out = chiqib ketish." },
          why: { en: "Check-out date = the day you leave. Check-in date = the day you arrive.", ru: "Check-out date — дата выезда, check-in date — дата заезда.", uz: "Check-out date — ketish sanasi, check-in date — kelish sanasi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are calling a restaurant to book a table. Read the Guest's lines aloud. Then do it again with your own details (number of people, day, time, name).",
          ru: "Ролевая игра: вы звоните в ресторан, чтобы заказать столик. Прочитайте вслух реплики гостя (Guest). Затем повторите со своими данными (сколько человек, день, время, имя).",
          uz: "Rolli o‘yin: siz stol bron qilish uchun restoranga qo‘ng‘iroq qilyapsiz. Mehmon (Guest) gaplarini ovoz chiqarib o‘qing. Keyin o‘z ma’lumotlaringiz bilan (necha kishi, kun, vaqt, ism) qaytadan bajaring.",
        },
        lines: [
          { who: "Waiter", voice: "m", text: "Good evening, Café Lola. How can I help you?", tr: { ru: "Добрый вечер, кафе «Лола». Чем могу помочь?", uz: "Xayrli kech, «Lola» kafesi. Qanday yordam bera olaman?" } },
          { who: "Guest", voice: "f", text: "Hello. I'd like to book a table for four on Saturday, please.", tr: { ru: "Здравствуйте. Я бы хотела заказать столик на четверых на субботу.", uz: "Assalomu alaykum. Shanba kuniga to‘rt kishilik stol bron qilmoqchi edim." } },
          { who: "Waiter", voice: "m", text: "What time would you like?", tr: { ru: "На какое время?", uz: "Soat nechaga?" } },
          { who: "Guest", voice: "f", text: "At seven o'clock, if possible.", tr: { ru: "На семь часов, если можно.", uz: "Iloji bo‘lsa, soat yettiga." } },
          { who: "Waiter", voice: "m", text: "Yes, that's fine. Can I have your name, please?", tr: { ru: "Да, хорошо. Как вас зовут?", uz: "Ha, bo‘ladi. Ismingizni aytasizmi?" } },
          { who: "Guest", voice: "f", text: "Dilnoza Karimova. That's K-A-R-I-M-O-V-A.", tr: { ru: "Дильноза Каримова. По буквам: K-A-R-I-M-O-V-A.", uz: "Dilnoza Karimova. Harflab: K-A-R-I-M-O-V-A." } },
          { who: "Waiter", voice: "m", text: "So that's a table for four at seven o'clock on Saturday. Is that right?", tr: { ru: "Итак, столик на четверых на семь часов в субботу. Верно?", uz: "Demak, shanba kuni soat yettiga to‘rt kishilik stol. To‘g‘rimi?" } },
          { who: "Guest", voice: "f", text: "Yes, that's right. Thank you!", tr: { ru: "Да, верно. Спасибо!", uz: "Ha, to‘g‘ri. Rahmat!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write an email to a hotel to book a room. Say who you are, what room you want, the dates and how many people. Ask one or two questions (price, breakfast, Wi-Fi, parking).",
          ru: "Напишите письмо в гостиницу, чтобы забронировать номер. Представьтесь, напишите, какой номер вам нужен, даты и сколько человек. Задайте один-два вопроса (цена, завтрак, Wi-Fi, парковка).",
          uz: "Xona bron qilish uchun mehmonxonaga elektron xat yozing. O‘zingizni tanishtiring, qanday xona kerakligini, sanalarni va necha kishi ekanini yozing. Bir-ikki savol bering (narx, nonushta, Wi-Fi, avtoturargoh).",
        },
        tips: [
          { en: "Start with Dear Sir or Madam, and finish with Best regards, + your name.", ru: "Начните с Dear Sir or Madam, а закончите Best regards, + ваше имя.", uz: "Dear Sir or Madam, bilan boshlang va Best regards, + ismingiz bilan tugating." },
          { en: "Use I'd like to book… and Could you tell me…?", ru: "Используйте I'd like to book… и Could you tell me…?", uz: "I'd like to book… va Could you tell me…? iboralarini ishlating." },
          { en: "Write the dates clearly: from 3 to 6 July (three nights).", ru: "Пишите даты чётко: from 3 to 6 July (three nights).", uz: "Sanalarni aniq yozing: from 3 to 6 July (three nights)." },
        ],
        model: "Dear Sir or Madam,\nMy name is Olga Petrova. I'd like to book a double room for my husband and me from 3 to 6 July (three nights). Could you tell me the price per night? Is breakfast included? We are arriving by car, so is there a car park at the hotel? Please confirm my booking by email.\nBest regards,\nOlga Petrova",
        modelTr: {
          ru: "Уважаемые господа! Меня зовут Ольга Петрова. Я бы хотела забронировать двухместный номер для мужа и меня с 3 по 6 июля (три ночи). Не могли бы вы сообщить цену за ночь? Завтрак включён? Мы приедем на машине — есть ли при гостинице парковка? Пожалуйста, подтвердите бронь по электронной почте. С уважением, Ольга Петрова",
          uz: "Hurmatli janoblar! Mening ismim Olga Petrova. Erim va men uchun 3-iyuldan 6-iyulgacha (uch kecha) ikki kishilik xona bron qilmoqchi edim. Bir kechalik narxni aytib bera olasizmi? Nonushta narxga kiradimi? Biz mashinada kelamiz, mehmonxonada avtoturargoh bormi? Iltimos, bronimni elektron pochta orqali tasdiqlang. Hurmat bilan, Olga Petrova",
        },
      },
    ],
    quiz: [
      {
        id: "a2-hotel-q1", kind: "mc", instr: CHOOSE,
        prompt: "I'd like ___ a table for two, please.",
        options: ["book", "to book", "booking", "booked"], answer: 1,
        hint: { en: "would like + ?", ru: "would like + ?", uz: "would like + ?" },
        why: { en: "would like + to + verb: I'd like to book a table.", ru: "would like + to + глагол: I'd like to book a table.", uz: "would like + to + fe’l: I'd like to book a table." },
      },
      {
        id: "a2-hotel-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Is breakfast ___ in the price?",
        answer: ["included"],
        tr: { ru: "Завтрак включён в стоимость?", uz: "Nonushta narxga kiradimi?" },
        hint: { en: "include + -d", ru: "include + -d", uz: "include + -d" },
        why: { en: "Is breakfast included? = Do I pay extra for breakfast or not?", ru: "Is breakfast included? = Нужно ли отдельно платить за завтрак?", uz: "Is breakfast included? = Nonushta uchun alohida to‘lash kerakmi?" },
      },
      {
        id: "a2-hotel-q3", kind: "mc", instr: CHOOSE,
        prompt: "A hotel room for one person is a …",
        options: ["double room", "single room", "twin room", "full room"], answer: 1,
        hint: { en: "single = one.", ru: "single = один.", uz: "single = bitta." },
        why: { en: "A single room is for one person; a double room is for two.", ru: "Single room — для одного, double room — для двоих.", uz: "Single room — bir kishi uchun, double room — ikki kishi uchun." },
      },
      {
        id: "a2-hotel-q4", kind: "order", instr: ORDER_Q,
        words: ["Could", "you", "spell", "your", "surname,", "please?"],
        tr: { ru: "Не могли бы вы продиктовать фамилию по буквам?", uz: "Familiyangizni harflab aytib bera olasizmi?" },
        hint: { en: "Could you + verb…?", ru: "Could you + глагол…?", uz: "Could you + fe’l…?" },
        why: { en: "Could you spell your surname, please? — a polite request.", ru: "Could you spell your surname, please? — вежливая просьба.", uz: "Could you spell your surname, please? — xushmuomala iltimos." },
      },
      {
        id: "a2-hotel-q5", kind: "mc", instr: CHOOSE,
        prompt: "“I'm sorry, we're fully booked on Friday.” This means…",
        options: ["The hotel is closed on Friday.", "There are no free rooms on Friday.", "Friday is cheaper.", "Your booking is confirmed."], answer: 1,
        hint: { en: "fully = completely; booked = taken.", ru: "fully = полностью; booked = занято.", uz: "fully = to‘liq; booked = band." },
        why: { en: "Fully booked = every room or table is taken.", ru: "Fully booked — все номера или столики заняты.", uz: "Fully booked — barcha xona yoki stollar band." },
      },
    ],
  },
  {
    id: "a2-airport", level: "a2", unit: "a2-u8", title: "At the airport and the station",
    mins: 15, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to go through an airport (check-in, security, gate, boarding), buy a train ticket, understand delayed and cancelled, and ask for help when something changes.",
      ru: "Вы сможете пройти все этапы в аэропорту (регистрация, досмотр, выход на посадку, посадка), купить билет на поезд, понимать слова delayed и cancelled и попросить о помощи, если что-то изменилось.",
      uz: "Siz aeroportdagi barcha bosqichlardan (ro‘yxatdan o‘tish, xavfsizlik nazorati, chiqish eshigi, bortga chiqish) o‘ta olasiz, poyezdga chipta sotib olasiz, delayed va cancelled so‘zlarini tushunasiz hamda biror narsa o‘zgarsa, yordam so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "At the airport: step by step", ru: "В аэропорту: шаг за шагом", uz: "Aeroportda: qadamma-qadam" },
        body: {
          en: "Your journey through an airport has the same steps every time. 1) Check in at the check-in desk (or online): show your passport, drop your suitcase and get a boarding pass. 2) Go through security: put your hand luggage, phone and liquids in a tray. 3) Passport control. 4) Find your gate on the departures board. 5) Boarding: show your boarding pass and get on the plane. On the board you may see delayed (late) or cancelled (it will not happen). If you change planes in another city, you have a connecting flight.",
          ru: "Путь через аэропорт каждый раз одинаковый. 1) Регистрация (check in) у стойки check-in desk или онлайн: показываете паспорт, сдаёте чемодан и получаете посадочный талон (boarding pass). 2) Досмотр (security): ручную кладь (hand luggage), телефон и жидкости кладёте в лоток. 3) Паспортный контроль (passport control). 4) Находите свой выход (gate) на табло вылетов (departures board). 5) Посадка (boarding): показываете посадочный талон и садитесь в самолёт. На табло может быть написано delayed (задерживается) или cancelled (отменён). Если вы пересаживаетесь в другом городе, у вас connecting flight — стыковочный рейс.",
          uz: "Aeroportdagi yo‘l har safar bir xil bosqichlardan iborat. 1) Ro‘yxatdan o‘tish (check in) — check-in desk yonida yoki onlayn: pasportni ko‘rsatasiz, chamadonni topshirasiz va bortga chiqish talonini (boarding pass) olasiz. 2) Xavfsizlik nazorati (security): qo‘l yukini (hand luggage), telefon va suyuqliklarni lotokka qo‘yasiz. 3) Pasport nazorati (passport control). 4) Jo‘nash jadvalidan (departures board) chiqish eshigingizni (gate) topasiz. 5) Bortga chiqish (boarding): talonni ko‘rsatib, samolyotga chiqasiz. Jadvalda delayed (kechikmoqda) yoki cancelled (bekor qilindi) yozuvini ko‘rishingiz mumkin. Agar boshqa shaharda samolyot almashtirsangiz, bu connecting flight — ulanadigan (tranzit) reys.",
        },
        rules: [
          { en: "check in → security → passport control → gate → boarding", ru: "регистрация → досмотр → паспортный контроль → выход → посадка", uz: "ro‘yxatdan o‘tish → xavfsizlik → pasport nazorati → chiqish eshigi → bortga chiqish" },
          { en: "My flight is delayed. (= late) · My flight is cancelled. (= there is no flight)", ru: "My flight is delayed. (= задерживается) · My flight is cancelled. (= рейса не будет)", uz: "My flight is delayed. (= kechikmoqda) · My flight is cancelled. (= reys bo‘lmaydi)" },
          { en: "gate + number: Go to gate 12. (no the before the number)", ru: "gate + номер: Go to gate 12. (без артикля the перед номером)", uz: "gate + raqam: Go to gate 12. (raqamdan oldin the qo‘yilmaydi)" },
        ],
        pattern: "Where is gate 12? · What time does boarding start? · My flight is delayed / cancelled.",
      },
      {
        t: "explain",
        head: { en: "At the station and asking for help", ru: "На вокзале и как попросить о помощи", uz: "Vokzalda va yordam so‘rash" },
        body: {
          en: "At a train station you buy a ticket at the ticket office or a machine. A single ticket is for one way only; a return ticket is there and back. Trains leave from a platform: The train to Bukhara leaves from platform 3. To ask for help, start politely with Excuse me, then ask a short question: Could you help me, please? Which platform does the train to Samarkand leave from? I've missed my flight. What should I do? Strategy: show your ticket or boarding pass when you ask, and repeat the important number (gate, platform, time) to check it.",
          ru: "На вокзале билет покупают в кассе (ticket office) или в автомате. Single ticket — билет в одну сторону, return ticket — туда и обратно. Поезда отправляются с платформы: The train to Bukhara leaves from platform 3. Чтобы попросить о помощи, начните вежливо с Excuse me, а потом задайте короткий вопрос: Could you help me, please? Which platform does the train to Samarkand leave from? I've missed my flight. What should I do? (Я опоздал на рейс. Что мне делать?) Стратегия: когда спрашиваете, покажите билет или посадочный талон и повторите важное число (выход, платформа, время), чтобы проверить.",
          uz: "Vokzalda chipta kassada (ticket office) yoki avtomatdan olinadi. Single ticket — bir tomonga chipta, return ticket — borish-qaytish chiptasi. Poyezdlar platformadan jo‘naydi: The train to Bukhara leaves from platform 3. Yordam so‘rash uchun avval xushmuomala Excuse me deng, keyin qisqa savol bering: Could you help me, please? Which platform does the train to Samarkand leave from? I've missed my flight. What should I do? (Reysga ulgurmadim. Nima qilishim kerak?) Strategiya: so‘rayotganda chiptangiz yoki talonni ko‘rsating va muhim raqamni (eshik, platforma, vaqt) takrorlab tekshiring.",
        },
        rules: [
          { en: "A single to Samarkand, please. / A return ticket to Bukhara, please.", ru: "A single to Samarkand, please. (В одну сторону до Самарканда) / A return ticket to Bukhara, please. (Туда и обратно до Бухары)", uz: "A single to Samarkand, please. (Samarqandga bir tomonga) / A return ticket to Bukhara, please. (Buxoroga borish-qaytish)" },
          { en: "leave from platform 3 · arrive at platform 5 (no the before the number)", ru: "leave from platform 3 · arrive at platform 5 (без the перед номером)", uz: "leave from platform 3 · arrive at platform 5 (raqamdan oldin the yo‘q)" },
          { en: "Excuse me + polite question. Not: Hey! Where is gate?", ru: "Excuse me + вежливый вопрос. Не: Hey! Where is gate?", uz: "Excuse me + xushmuomala savol. Hey! Where is gate? emas." },
        ],
        pattern: "Excuse me, could you help me? · Which platform…? · What time does … leave?",
      },
      {
        t: "examples",
        items: [
          { en: "Can I see your passport, please?", tr: { ru: "Можно ваш паспорт, пожалуйста?", uz: "Pasportingizni ko‘rsam bo‘ladimi?" }, hl: "passport" },
          { en: "How many bags are you checking in?", tr: { ru: "Сколько сумок вы сдаёте в багаж?", uz: "Nechta sumka topshirasiz?" }, hl: "checking in" },
          { en: "Here's your boarding pass. You're in seat 14A.", tr: { ru: "Вот ваш посадочный талон. Ваше место 14A.", uz: "Mana bortga chiqish taloningiz. O‘rningiz 14A." }, hl: "boarding pass" },
          { en: "Boarding starts at ten fifteen at gate 7.", tr: { ru: "Посадка начинается в 10:15 у выхода 7.", uz: "Bortga chiqish soat 10:15 da 7-eshikda boshlanadi." }, hl: "Boarding starts" },
          { en: "Please put your phone and liquids in the tray.", tr: { ru: "Пожалуйста, положите телефон и жидкости в лоток.", uz: "Iltimos, telefon va suyuqliklarni lotokka qo‘ying." }, hl: "in the tray" },
          {
            en: "Our flight to London is delayed by two hours.", tr: { ru: "Наш рейс в Лондон задерживается на два часа.", uz: "Londonga reysimiz ikki soatga kechikmoqda." }, hl: "delayed by two hours",
            note: { en: "delayed + by + time: delayed by forty minutes.", ru: "delayed + by + время: delayed by forty minutes — задерживается на сорок минут.", uz: "delayed + by + vaqt: delayed by forty minutes — qirq daqiqaga kechikmoqda." },
          },
          { en: "I'm sorry, the flight to Moscow is cancelled.", tr: { ru: "Извините, рейс в Москву отменён.", uz: "Kechirasiz, Moskvaga reys bekor qilindi." }, hl: "cancelled" },
          { en: "I have a connecting flight in Istanbul.", tr: { ru: "У меня пересадка (стыковочный рейс) в Стамбуле.", uz: "Istanbulda ulanadigan reysim bor." }, hl: "connecting flight" },
          {
            en: "A return ticket to Samarkand, please.", tr: { ru: "Билет до Самарканда туда и обратно, пожалуйста.", uz: "Samarqandga borish-qaytish chiptasi, iltimos." }, hl: "return ticket",
            note: { en: "return = there and back. single (one-way) = only there.", ru: "return — туда и обратно, single (one-way) — только в одну сторону.", uz: "return — borish va qaytish, single (one-way) — faqat bir tomonga." },
          },
          { en: "Excuse me, which platform does the train to Bukhara leave from?", tr: { ru: "Извините, с какой платформы отправляется поезд в Бухару?", uz: "Kechirasiz, Buxoroga poyezd qaysi platformadan jo‘naydi?" }, hl: "which platform" },
          { en: "Could you help me, please? I've missed my train.", tr: { ru: "Не могли бы вы мне помочь? Я опоздал на поезд.", uz: "Yordam bera olasizmi? Poyezdga ulgurmay qoldim." }, hl: "Could you help me" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "check-in desk", ipa: "/ˈtʃek.ɪn ˌdesk/", pos: "noun", def: { en: "the place where you show your ticket and leave your suitcase", ru: "стойка, где показывают билет и сдают чемодан", uz: "chipta ko‘rsatiladigan va chamadon topshiriladigan joy" }, tr: { ru: "стойка регистрации", uz: "ro‘yxatdan o‘tish joyi" }, ex: "The check-in desk opens three hours before the flight.", exTr: { ru: "Стойка регистрации открывается за три часа до вылета.", uz: "Ro‘yxatdan o‘tish joyi reysdan uch soat oldin ochiladi." } },
          { w: "boarding pass", ipa: "/ˈbɔː.dɪŋ ˌpɑːs/", pos: "noun", def: { en: "a card or paper that lets you get on the plane", ru: "документ, по которому вас пускают в самолёт", uz: "samolyotga chiqishga ruxsat beruvchi qog‘oz" }, tr: { ru: "посадочный талон", uz: "bortga chiqish taloni" }, ex: "My boarding pass is on my phone.", exTr: { ru: "Мой посадочный талон в телефоне.", uz: "Bortga chiqish talonim telefonimda." } },
          { w: "security", ipa: "/sɪˈkjʊə.rə.ti/", pos: "noun", def: { en: "the place where they check you and your bags", ru: "место, где проверяют вас и ваши вещи", uz: "sizni va yukingizni tekshiradigan joy" }, tr: { ru: "досмотр", uz: "xavfsizlik nazorati" }, ex: "There was a long queue at security.", exTr: { ru: "На досмотре была длинная очередь.", uz: "Xavfsizlik nazoratida uzun navbat bor edi." } },
          { w: "gate", ipa: "/ɡeɪt/", pos: "noun", def: { en: "the door where you get on your plane", ru: "выход, через который садятся в самолёт", uz: "samolyotga chiqiladigan eshik" }, tr: { ru: "выход на посадку", uz: "chiqish eshigi" }, ex: "Our flight leaves from gate 21.", exTr: { ru: "Наш рейс вылетает от выхода 21.", uz: "Reysimiz 21-eshikdan jo‘naydi." } },
          { w: "boarding", ipa: "/ˈbɔː.dɪŋ/", pos: "noun", def: { en: "the time when passengers get on the plane", ru: "время, когда пассажиры садятся в самолёт", uz: "yo‘lovchilar samolyotga chiqadigan vaqt" }, tr: { ru: "посадка", uz: "bortga chiqish" }, ex: "Boarding closes twenty minutes before departure.", exTr: { ru: "Посадка заканчивается за двадцать минут до вылета.", uz: "Bortga chiqish jo‘nashdan yigirma daqiqa oldin tugaydi." } },
          { w: "hand luggage", ipa: "/ˈhænd ˌlʌɡ.ɪdʒ/", pos: "noun", def: { en: "a small bag you take on the plane with you", ru: "небольшая сумка, которую берут с собой в салон", uz: "samolyot saloniga o‘zingiz bilan olib chiqadigan kichik sumka" }, tr: { ru: "ручная кладь", uz: "qo‘l yuki" }, ex: "I only have hand luggage.", exTr: { ru: "У меня только ручная кладь.", uz: "Menda faqat qo‘l yuki bor." } },
          { w: "delayed", ipa: "/dɪˈleɪd/", pos: "adjective", def: { en: "later than planned", ru: "позже, чем планировалось", uz: "rejalashtirilganidan kechroq" }, tr: { ru: "задерживается", uz: "kechikkan" }, ex: "The train is delayed because of the snow.", exTr: { ru: "Поезд задерживается из-за снега.", uz: "Poyezd qor tufayli kechikmoqda." } },
          { w: "cancelled", ipa: "/ˈkæn.səld/", pos: "adjective", def: { en: "stopped; it will not happen", ru: "отменён, не состоится", uz: "bekor qilingan, bo‘lmaydi" }, tr: { ru: "отменён", uz: "bekor qilingan" }, ex: "All flights are cancelled today.", exTr: { ru: "Сегодня все рейсы отменены.", uz: "Bugun barcha reyslar bekor qilingan." } },
          { w: "connecting flight", ipa: "/kəˌnek.tɪŋ ˈflaɪt/", pos: "noun", def: { en: "a second flight you take to finish your journey", ru: "второй рейс, на который пересаживаются по пути", uz: "yo‘lni davom ettirish uchun almashtiriladigan ikkinchi reys" }, tr: { ru: "стыковочный рейс", uz: "ulanadigan reys" }, ex: "My connecting flight leaves in one hour.", exTr: { ru: "Мой стыковочный рейс вылетает через час.", uz: "Ulanadigan reysim bir soatdan keyin uchadi." } },
          { w: "return ticket", ipa: "/rɪˈtɜːn ˌtɪk.ɪt/", pos: "noun", def: { en: "a ticket to go somewhere and come back", ru: "билет туда и обратно", uz: "borib-qaytish uchun chipta" }, tr: { ru: "билет туда и обратно", uz: "borish-qaytish chiptasi" }, ex: "A return ticket is cheaper than two singles.", exTr: { ru: "Билет туда и обратно дешевле двух билетов в одну сторону.", uz: "Borish-qaytish chiptasi ikkita bir tomonlama chiptadan arzonroq." } },
          { w: "platform", ipa: "/ˈplæt.fɔːm/", pos: "noun", def: { en: "the place in a station where you get on a train", ru: "место на вокзале, где садятся в поезд", uz: "vokzalda poyezdga chiqiladigan joy" }, tr: { ru: "платформа", uz: "platforma" }, ex: "The train to Tashkent is on platform 2.", exTr: { ru: "Поезд в Ташкент на второй платформе.", uz: "Toshkentga poyezd 2-platformada." } },
          { w: "departures", ipa: "/dɪˈpɑː.tʃəz/", pos: "noun", def: { en: "the part of the airport or board for flights that are leaving", ru: "зона или табло вылетов", uz: "uchib ketadigan reyslar zonasi yoki jadvali" }, tr: { ru: "вылет, отправление", uz: "jo‘nash" }, ex: "Check the departures board for your gate.", exTr: { ru: "Посмотрите номер выхода на табло вылетов.", uz: "Eshigingizni jo‘nash jadvalidan qarang." } },
          { w: "miss", ipa: "/mɪs/", pos: "verb", def: { en: "to be too late for a plane, train or bus", ru: "опоздать на самолёт, поезд или автобус", uz: "samolyot, poyezd yoki avtobusga ulgurmaslik" }, tr: { ru: "опоздать (на рейс)", uz: "ulgurmay qolmoq" }, ex: "Hurry up, or we'll miss the train!", exTr: { ru: "Быстрее, а то опоздаем на поезд!", uz: "Tezroq, aks holda poyezdga ulgurmaymiz!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Agent", voice: "f", text: "Good morning. Where are you flying to today?", tr: { ru: "Доброе утро. Куда вы сегодня летите?", uz: "Xayrli tong. Bugun qayerga uchyapsiz?" } },
          { who: "Aziz", voice: "m", text: "To London, with a connecting flight in Istanbul.", tr: { ru: "В Лондон, с пересадкой в Стамбуле.", uz: "Londonga, Istanbulda ulanadigan reys bilan." } },
          { who: "Agent", voice: "f", text: "Can I see your passport, please? How many bags are you checking in?", tr: { ru: "Можно ваш паспорт? Сколько сумок вы сдаёте?", uz: "Pasportingizni ko‘rsam bo‘ladimi? Nechta sumka topshirasiz?" } },
          { who: "Aziz", voice: "m", text: "Just one suitcase. And this bag is my hand luggage.", tr: { ru: "Только один чемодан. А эта сумка — ручная кладь.", uz: "Faqat bitta chamadon. Bu sumka esa qo‘l yukim." } },
          { who: "Agent", voice: "f", text: "Thank you. Here's your boarding pass. Boarding starts at ten fifteen at gate 7.", tr: { ru: "Спасибо. Вот ваш посадочный талон. Посадка начинается в 10:15 у выхода 7.", uz: "Rahmat. Mana talongiz. Bortga chiqish 10:15 da 7-eshikda boshlanadi." } },
          { who: "Aziz", voice: "m", text: "Gate 7 at ten fifteen. Is the flight on time?", tr: { ru: "Выход 7 в 10:15. Рейс по расписанию?", uz: "7-eshik, 10:15. Reys o‘z vaqtidami?" } },
          { who: "Agent", voice: "f", text: "I'm afraid it's delayed by thirty minutes, but you have time for your connection.", tr: { ru: "К сожалению, он задерживается на тридцать минут, но на пересадку вы успеете.", uz: "Afsuski, u o‘ttiz daqiqaga kechikmoqda, lekin ulanadigan reysga ulgurasiz." } },
          { who: "Aziz", voice: "m", text: "OK, great. Where is security?", tr: { ru: "Хорошо, отлично. Где досмотр?", uz: "Yaxshi, zo‘r. Xavfsizlik nazorati qayerda?" } },
          { who: "Agent", voice: "f", text: "Go straight on and turn left. Have a good flight!", tr: { ru: "Идите прямо и поверните налево. Хорошего полёта!", uz: "To‘g‘riga yuring va chapga buriling. Oq yo‘l!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The train leaves from the platform 3.", right: "The train leaves from platform 3.",
            why: { en: "No the before a name with a number: platform 3, gate 12, room 214.", ru: "Перед названием с номером артикль не нужен: platform 3, gate 12, room 214.", uz: "Raqamli nom oldidan the qo‘yilmaydi: platform 3, gate 12, room 214." },
          },
          {
            wrong: "My flight is delay.", right: "My flight is delayed.",
            why: { en: "We need the -ed form after is: delayed, cancelled.", ru: "После is нужна форма на -ed: delayed, cancelled.", uz: "is dan keyin -ed shakli kerak: delayed, cancelled." },
          },
          {
            wrong: "I was late on my flight.", right: "I missed my flight.",
            why: { en: "In English we say miss a flight / train / bus. Russian «опоздать на» is not late on.", ru: "По-английски говорят miss a flight / train / bus. Русское «опоздать на» — это не late on.", uz: "Inglizchada miss a flight / train / bus deyiladi. “…ga kechikdim” deb so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "Two tickets to Samarkand and back.", right: "Two return tickets to Samarkand, please.",
            why: { en: "Use return ticket for there and back, and add please.", ru: "Билет туда и обратно — return ticket; и не забудьте please.", uz: "Borish-qaytish chiptasi — return ticket; please ni ham unutmang." },
          },
          {
            wrong: "Where is my exit to the plane?", right: "Where is my gate?",
            why: { en: "At an airport the door to the plane is the gate. Exit is the way out of a building.", ru: "В аэропорту выход на посадку — gate. Exit — это выход из здания.", uz: "Aeroportda samolyotga chiqish eshigi — gate. Exit — binodan chiqish yo‘li." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e1", kind: "order", instr: ORDER_Q,
          words: ["Can", "I", "see", "your", "boarding", "pass,", "please?"],
          tr: { ru: "Можно ваш посадочный талон, пожалуйста?", uz: "Bortga chiqish taloningizni ko‘rsam bo‘ladimi?" },
          hint: { en: "Can I + verb + …, please?", ru: "Can I + глагол + …, please?", uz: "Can I + fe’l + …, please?" },
          why: { en: "Can I see your boarding pass, please? — a question staff ask at the gate.", ru: "Can I see your boarding pass, please? — так спрашивают у выхода на посадку.", uz: "Can I see your boarding pass, please? — chiqish eshigida shunday so‘rashadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e2", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "delayed", m: { en: "late", ru: "задерживается", uz: "kechikmoqda" } },
            { en: "cancelled", m: { en: "it will not happen", ru: "не состоится", uz: "bo‘lmaydi" } },
            { en: "gate", m: { en: "the door to the plane", ru: "выход к самолёту", uz: "samolyotga chiqish eshigi" } },
            { en: "platform", m: { en: "where you get on a train", ru: "где садятся в поезд", uz: "poyezdga chiqiladigan joy" } },
            { en: "return ticket", m: { en: "there and back", ru: "туда и обратно", uz: "borish va qaytish" } },
          ],
          hint: { en: "Planes have gates; trains have platforms.", ru: "У самолётов — gate, у поездов — platform.", uz: "Samolyotlarda — gate, poyezdlarda — platform." },
          why: { en: "delayed = late, cancelled = no flight, gate = for planes, platform = for trains, return = there and back.", ru: "delayed — задерживается, cancelled — отменён, gate — для самолётов, platform — для поездов, return — туда и обратно.", uz: "delayed — kechikmoqda, cancelled — bekor qilingan, gate — samolyot uchun, platform — poyezd uchun, return — borish-qaytish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e3", kind: "mc", instr: CHOOSE,
          prompt: "The board says CANCELLED next to your flight. What does it mean?",
          options: ["The flight is late.", "The flight will not go today.", "The flight is boarding now.", "The gate has changed."], answer: 1,
          wrong: { 0: { en: "Late is delayed, not cancelled.", ru: "«Опаздывает» — это delayed, а не cancelled.", uz: "Kechikish — delayed, cancelled emas." } },
          hint: { en: "cancelled = stopped completely.", ru: "cancelled = полностью отменён.", uz: "cancelled = butunlay bekor qilingan." },
          why: { en: "Cancelled means the flight will not happen. Go to the airline desk to ask for another flight.", ru: "Cancelled — рейса не будет. Подойдите к стойке авиакомпании и спросите о другом рейсе.", uz: "Cancelled — reys bo‘lmaydi. Aviakompaniya stoykasiga borib, boshqa reys haqida so‘rang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Our flight is delayed ___ two hours.",
          answer: ["by"],
          tr: { ru: "Наш рейс задерживается на два часа.", uz: "Reysimiz ikki soatga kechikmoqda." },
          hint: { en: "delayed + ? + time", ru: "delayed + ? + время", uz: "delayed + ? + vaqt" },
          why: { en: "delayed by + time: delayed by two hours.", ru: "delayed by + время: delayed by two hours — на два часа.", uz: "delayed by + vaqt: delayed by two hours — ikki soatga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'd like a ___ ticket to Bukhara. I'm coming back on Sunday.",
          answer: ["return", "round-trip"],
          tr: { ru: "Мне билет до Бухары туда и обратно. Я возвращаюсь в воскресенье.", uz: "Buxoroga borish-qaytish chiptasi kerak. Yakshanba kuni qaytaman." },
          hint: { en: "You go and you come back.", ru: "Вы едете туда и возвращаетесь.", uz: "Borasiz va qaytasiz." },
          why: { en: "There and back = a return ticket (American English: round-trip).", ru: "Туда и обратно = return ticket (в американском английском — round-trip).", uz: "Borish-qaytish = return ticket (Amerika ingliz tilida — round-trip)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e6", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "boarding", "start?"],
          tr: { ru: "Во сколько начинается посадка?", uz: "Bortga chiqish soat nechada boshlanadi?" },
          hint: { en: "What time + does + subject + verb?", ru: "What time + does + подлежащее + глагол?", uz: "What time + does + ega + fe’l?" },
          why: { en: "What time does boarding start? — boarding is the subject, so we use does.", ru: "What time does boarding start? — boarding здесь подлежащее, поэтому does.", uz: "What time does boarding start? — boarding bu yerda ega, shuning uchun does." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e7", kind: "order", instr: ORDER_Q,
          words: ["Where", "can", "I", "buy", "a", "return", "ticket?"], extra: ["do"],
          tr: { ru: "Где я могу купить билет туда и обратно?", uz: "Borish-qaytish chiptasini qayerdan olsam bo‘ladi?" },
          hint: { en: "Where + can + I + verb…? One word is extra.", ru: "Where + can + I + глагол…? Одно слово лишнее.", uz: "Where + can + I + fe’l…? Bitta so‘z ortiqcha." },
          why: { en: "Where can I buy a return ticket? — with can we don't need do.", ru: "Where can I buy a return ticket? — с can вспомогательный do не нужен.", uz: "Where can I buy a return ticket? — can bilan do kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e8", kind: "fix", instr: FIX,
          sentence: "My flight is delay by two hours.", at: 3, answer: ["delayed"],
          hint: { en: "After is we need an -ed word.", ru: "После is нужно слово на -ed.", uz: "is dan keyin -ed bilan tugaydigan so‘z kerak." },
          why: { en: "My flight is delayed by two hours.", ru: "My flight is delayed by two hours. — рейс задерживается на два часа.", uz: "My flight is delayed by two hours. — reys ikki soatga kechikmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e9", kind: "fix", instr: FIX,
          sentence: "Where is the gate for my connecting fly?", at: 7, answer: ["flight"],
          hint: { en: "We need a noun, not a verb.", ru: "Нужно существительное, а не глагол.", uz: "Fe’l emas, ot kerak." },
          why: { en: "fly is a verb; the noun is flight: my connecting flight.", ru: "fly — глагол, существительное — flight: my connecting flight.", uz: "fly — fe’l, ot esa flight: my connecting flight." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e10", kind: "mc", instr: CHOOSE,
          prompt: "You were too late and the plane left without you. What do you say at the airline desk?",
          options: ["I was late on my flight.", "I missed my flight.", "I lost my flight.", "My flight forgot me."], answer: 1,
          wrong: {
            0: { en: "This is a word-for-word translation of «опоздал на». In English: miss.", ru: "Это дословный перевод «опоздал на». По-английски — miss.", uz: "Bu so‘zma-so‘z tarjima. Inglizchada — miss." },
            2: { en: "You lose things like keys, not flights.", ru: "Lose — терять вещи (ключи), а не рейсы.", uz: "Lose — kalit kabi narsalarni yo‘qotish, reysni emas." },
          },
          hint: { en: "miss a plane / a train / a bus", ru: "miss a plane / a train / a bus", uz: "miss a plane / a train / a bus" },
          why: { en: "I missed my flight = I was too late for it.", ru: "I missed my flight = я опоздал на свой рейс.", uz: "I missed my flight = reysimga ulgurmadim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e11", kind: "listen", instr: LISTEN,
          say: "Here's your boarding pass. Boarding starts at ten fifteen at gate seven.",
          prompt: "Where and when does boarding start?",
          options: ["Gate 7 at 10:15", "Gate 11 at 10:50", "Gate 7 at 10:50", "Gate 17 at 10:15"], answer: 0,
          hint: { en: "Listen for two numbers: the time and the gate.", ru: "Слушайте два числа: время и номер выхода.", uz: "Ikki raqamni tinglang: vaqt va eshik raqami." },
          why: { en: "ten fifteen = 10:15; gate seven = gate 7.", ru: "ten fifteen = 10:15; gate seven = выход 7.", uz: "ten fifteen = 10:15; gate seven = 7-eshik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e12", kind: "listen", instr: LISTEN,
          say: "Excuse me, the train to Samarkand leaves from platform four, not platform two.",
          prompt: "Which platform should you go to?",
          options: ["Platform 2", "Platform 4", "Platform 14", "Platform 40"], answer: 1,
          wrong: { 0: { en: "The speaker says not platform two.", ru: "Говорящий сказал: not platform two — не вторая.", uz: "So‘zlovchi not platform two — 2-platforma emas, dedi." } },
          hint: { en: "Listen for the word not.", ru: "Обратите внимание на слово not.", uz: "not so‘ziga e’tibor bering." },
          why: { en: "The train leaves from platform 4. Platform 2 is wrong (not platform two).", ru: "Поезд отправляется с платформы 4. Платформа 2 — неверно (not platform two).", uz: "Poyezd 4-platformadan jo‘naydi. 2-platforma — noto‘g‘ri (not platform two)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e13", kind: "dict", instr: DICT,
          say: "I have a connecting flight in Istanbul.",
          answer: ["I have a connecting flight in Istanbul.", "I've got a connecting flight in Istanbul."],
          hint: { en: "Seven words. A city in Turkey at the end.", ru: "Семь слов. В конце — город в Турции.", uz: "Yetti so‘z. Oxirida Turkiyadagi shahar." },
          why: { en: "I have a connecting flight in Istanbul. — connecting has double n.", ru: "I have a connecting flight in Istanbul. — в connecting двойная n.", uz: "I have a connecting flight in Istanbul. — connecting da ikkita n." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which are polite ways to ask for help at a station?",
          options: ["Excuse me, could you help me, please?", "Hey! Platform?", "Excuse me, which platform does the train to Bukhara leave from?", "Tell me the platform now.", "Sorry, is this the train to Tashkent?"], answer: [0, 2, 4],
          hint: { en: "Look for Excuse me / Sorry and full questions.", ru: "Ищите Excuse me / Sorry и полные вопросы.", uz: "Excuse me / Sorry va to‘liq savollarni qidiring." },
          why: { en: "Start with Excuse me or Sorry and ask a full question. Hey! Platform? and Tell me… now sound rude.", ru: "Начните с Excuse me или Sorry и задайте полный вопрос. Hey! Platform? и Tell me… now звучат грубо.", uz: "Excuse me yoki Sorry bilan boshlang va to‘liq savol bering. Hey! Platform? va Tell me… now qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-airport-e15", kind: "mc", instr: CHOOSE,
          prompt: "At security, the officer says: “Please put your liquids in the tray.” What do you do?",
          options: ["Drink your water.", "Put bottles and creams in the plastic box.", "Show your boarding pass.", "Go to the gate."], answer: 1,
          hint: { en: "liquids = water, shampoo, cream; tray = plastic box.", ru: "liquids — вода, шампунь, крем; tray — пластиковый лоток.", uz: "liquids — suv, shampun, krem; tray — plastik lotok." },
          why: { en: "You put liquids (bottles, creams) in the tray so they can be checked.", ru: "Жидкости (бутылки, кремы) кладут в лоток для проверки.", uz: "Suyuqliklar (shisha, krem) tekshirish uchun lotokka qo‘yiladi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are at the ticket office in Tashkent station. Read the Passenger's lines aloud. Then try again with a different city and day.",
          ru: "Ролевая игра: вы в кассе ташкентского вокзала. Прочитайте вслух реплики пассажира (Passenger). Затем попробуйте с другим городом и днём.",
          uz: "Rolli o‘yin: siz Toshkent vokzali kassasidasiz. Yo‘lovchi (Passenger) gaplarini ovoz chiqarib o‘qing. Keyin boshqa shahar va kun bilan qaytadan bajaring.",
        },
        lines: [
          { who: "Clerk", voice: "f", text: "Hello. Where would you like to go?", tr: { ru: "Здравствуйте. Куда вы хотите поехать?", uz: "Assalomu alaykum. Qayerga bormoqchisiz?" } },
          { who: "Passenger", voice: "m", text: "A return ticket to Samarkand, please. For tomorrow morning.", tr: { ru: "Билет до Самарканда туда и обратно, пожалуйста. На завтра утром.", uz: "Samarqandga borish-qaytish chiptasi, iltimos. Ertaga ertalabga." } },
          { who: "Clerk", voice: "f", text: "There's a train at eight o'clock. When are you coming back?", tr: { ru: "Есть поезд в восемь часов. Когда вы возвращаетесь?", uz: "Soat sakkizda poyezd bor. Qachon qaytasiz?" } },
          { who: "Passenger", voice: "m", text: "On Sunday evening, please.", tr: { ru: "В воскресенье вечером, пожалуйста.", uz: "Yakshanba kuni kechqurun, iltimos." } },
          { who: "Clerk", voice: "f", text: "That's fine. Here's your ticket. The train leaves from platform 3.", tr: { ru: "Хорошо. Вот ваш билет. Поезд отправляется с третьей платформы.", uz: "Bo‘ladi. Mana chiptangiz. Poyezd 3-platformadan jo‘naydi." } },
          { who: "Passenger", voice: "m", text: "Platform 3 at eight. Thank you very much!", tr: { ru: "Третья платформа в восемь. Большое спасибо!", uz: "3-platforma, soat sakkiz. Katta rahmat!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Your flight is delayed and you will miss your connecting flight. Write a message to a friend who is meeting you. Say where you are, what happened, and your new plan.",
          ru: "Ваш рейс задерживается, и вы не успеете на стыковочный рейс. Напишите сообщение другу, который вас встречает: где вы, что случилось и какой у вас новый план.",
          uz: "Reysingiz kechikmoqda va ulanadigan reysga ulgurmaysiz. Sizni kutib oladigan do‘stingizga xabar yozing: qayerdasiz, nima bo‘ldi va yangi rejangiz qanday.",
        },
        tips: [
          { en: "Use delayed by…, I'm going to miss… and the new time.", ru: "Используйте delayed by…, I'm going to miss… и новое время.", uz: "delayed by…, I'm going to miss… va yangi vaqtni ishlating." },
          { en: "Finish with a friendly question: Can you meet me at…?", ru: "Закончите дружеским вопросом: Can you meet me at…?", uz: "Do‘stona savol bilan yakunlang: Can you meet me at…?" },
        ],
        model: "Hi Sara! I'm at Tashkent airport. My flight to Istanbul is delayed by three hours, so I'm going to miss my connecting flight to London. The woman at the airline desk says I can take the next flight. It arrives at Heathrow at ten o'clock tomorrow morning, not tonight. Can you meet me at the airport then? Sorry! Madina",
        modelTr: {
          ru: "Привет, Сара! Я в ташкентском аэропорту. Мой рейс в Стамбул задерживается на три часа, поэтому я не успею на стыковочный рейс в Лондон. Сотрудница авиакомпании говорит, что я могу полететь следующим рейсом. Он прилетает в Хитроу завтра в десять утра, а не сегодня вечером. Сможешь встретить меня в аэропорту? Извини! Мадина",
          uz: "Salom, Sara! Men Toshkent aeroportidaman. Istanbulga reysim uch soatga kechikmoqda, shuning uchun Londonga ulanadigan reysga ulgurmayman. Aviakompaniya xodimi keyingi reysga chiqishim mumkinligini aytdi. U Xitrouga bugun kechqurun emas, ertaga ertalab soat o‘nda yetib keladi. O‘sha vaqtda aeroportda kutib ola olasanmi? Kechirasan! Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a2-airport-q1", kind: "mc", instr: CHOOSE,
        prompt: "You get on the plane at the …",
        options: ["platform", "gate", "check-in desk", "ticket office"], answer: 1,
        hint: { en: "Planes: gate. Trains: platform.", ru: "Самолёты — gate, поезда — platform.", uz: "Samolyot — gate, poyezd — platform." },
        why: { en: "Passengers board the plane at the gate.", ru: "Посадка в самолёт происходит у выхода — gate.", uz: "Yo‘lovchilar samolyotga gate orqali chiqadi." },
      },
      {
        id: "a2-airport-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Hurry up! We don't want to ___ the train.",
        answer: ["miss"],
        tr: { ru: "Быстрее! Мы же не хотим опоздать на поезд.", uz: "Tezroq! Poyezdga ulgurmay qolishni istamaymiz." },
        hint: { en: "be too late for = ?", ru: "опоздать на = ?", uz: "ulgurmay qolmoq = ?" },
        why: { en: "miss the train = be too late for it.", ru: "miss the train — опоздать на поезд.", uz: "miss the train — poyezdga ulgurmay qolish." },
      },
      {
        id: "a2-airport-q3", kind: "fix", instr: FIX,
        sentence: "The flight to Moscow is cancel because of the snow.", at: 5, answer: ["cancelled", "canceled"],
        hint: { en: "After is: -ed form.", ru: "После is — форма на -ed.", uz: "is dan keyin — -ed shakli." },
        why: { en: "The flight is cancelled (British spelling; American: canceled).", ru: "The flight is cancelled (британское написание; американское — canceled).", uz: "The flight is cancelled (Britaniya imlosi; Amerika imlosi — canceled)." },
      },
      {
        id: "a2-airport-q4", kind: "listen", instr: LISTEN,
        say: "I'm sorry, your flight is delayed by forty minutes.",
        prompt: "How long is the delay?",
        options: ["14 minutes", "40 minutes", "4 hours", "40 hours"], answer: 1,
        wrong: { 0: { en: "fourteen has stress at the end: four-TEEN. You heard FOR-ty.", ru: "В fourteen ударение в конце: four-TEEN. Вы слышали FOR-ty.", uz: "fourteen da urg‘u oxirida: four-TEEN. Siz FOR-ty ni eshitdingiz." } },
        hint: { en: "forty or fourteen? Listen to the stress.", ru: "forty или fourteen? Слушайте ударение.", uz: "forty yoki fourteen? Urg‘uni tinglang." },
        why: { en: "delayed by forty minutes = 40 minutes late.", ru: "delayed by forty minutes — задержка 40 минут.", uz: "delayed by forty minutes — 40 daqiqa kechikish." },
      },
      {
        id: "a2-airport-q5", kind: "mc", instr: CHOOSE,
        prompt: "You want to go to Bukhara and come back next week. You ask for …",
        options: ["a single ticket", "a return ticket", "a boarding pass", "a connecting flight"], answer: 1,
        hint: { en: "there and back", ru: "туда и обратно", uz: "borish va qaytish" },
        why: { en: "A return ticket is for the journey there and back.", ru: "Return ticket — билет туда и обратно.", uz: "Return ticket — borish-qaytish chiptasi." },
      },
    ],
  },
  {
    id: "a2-travel-listen", level: "a2", unit: "a2-u8", title: "Listening: travel announcements",
    mins: 15, skills: ["listening", "vocabulary"],
    goal: {
      en: "You will be able to understand the key information in airport and station announcements (flight or train, gate or platform, time, delays and cancellations) and write quick notes while you listen.",
      ru: "Вы сможете понимать главное в объявлениях в аэропорту и на вокзале (рейс или поезд, выход или платформа, время, задержки и отмены) и быстро записывать это во время прослушивания.",
      uz: "Siz aeroport va vokzaldagi e’lonlarning asosiy ma’lumotini (reys yoki poyezd, eshik yoki platforma, vaqt, kechikish va bekor qilinish) tushuna olasiz hamda tinglayotib tezda qayd yoza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen to an announcement", ru: "Как слушать объявления", uz: "E’lonlarni qanday tinglash kerak" },
        body: {
          en: "Announcements are fast, and the sound in airports is often bad. Good news: they always follow the same pattern, and you don't need every word. Before you listen, know your own details: flight or train number and destination. Then listen only for the key words: gate / platform + number, time, and a status word — now boarding, delayed, cancelled, final call, gate change. Note-taking strategy: don't write sentences. Write numbers and short words with arrows: 271 London → gate 12, boarding now. Most announcements say the important information twice, so you get a second chance.",
          ru: "Объявления звучат быстро, а слышимость в аэропортах часто плохая. Хорошая новость: они всегда построены одинаково, и понимать каждое слово не нужно. Перед прослушиванием вспомните свои данные: номер рейса или поезда и пункт назначения. Затем слушайте только ключевые слова: gate / platform + номер, время и слово-статус — now boarding (идёт посадка), delayed (задерживается), cancelled (отменён), final call (последний вызов), gate change (смена выхода). Стратегия записи: не пишите предложения. Записывайте числа и короткие слова со стрелками: 271 London → gate 12, boarding now. Важное в объявлениях обычно повторяют дважды, так что у вас есть второй шанс.",
          uz: "E’lonlar tez aytiladi, aeroportlarda esa ovoz ko‘pincha yaxshi eshitilmaydi. Yaxshi tomoni: ular doim bir xil tuzilishda bo‘ladi va har bir so‘zni tushunish shart emas. Tinglashdan oldin o‘z ma’lumotlaringizni eslang: reys yoki poyezd raqami va boradigan joy. Keyin faqat kalit so‘zlarni tinglang: gate / platform + raqam, vaqt va holat so‘zi — now boarding (bortga chiqish boshlandi), delayed (kechikmoqda), cancelled (bekor qilindi), final call (oxirgi chaqiruv), gate change (eshik o‘zgardi). Qayd yozish strategiyasi: gap yozmang. Raqamlar va qisqa so‘zlarni strelkalar bilan yozing: 271 London → gate 12, boarding now. Muhim ma’lumot odatda ikki marta aytiladi, demak sizda ikkinchi imkoniyat bor.",
        },
        rules: [
          { en: "Before: know your flight / train number and city.", ru: "До прослушивания: знайте номер своего рейса / поезда и город.", uz: "Tinglashdan oldin: reys / poyezd raqamingiz va shaharni biling." },
          { en: "While: listen for gate / platform, time and status (boarding, delayed, cancelled, final call).", ru: "Во время: слушайте выход / платформу, время и статус (boarding, delayed, cancelled, final call).", uz: "Tinglash paytida: eshik / platforma, vaqt va holatni tinglang (boarding, delayed, cancelled, final call)." },
          { en: "Notes: numbers + short words + arrows. 508 Moscow → +40 min, 11:15.", ru: "Заметки: числа + короткие слова + стрелки. 508 Moscow → +40 min, 11:15.", uz: "Qaydlar: raqamlar + qisqa so‘zlar + strelkalar. 508 Moscow → +40 min, 11:15." },
          { en: "Listen for not: “gate 30, not gate 13” — the number after not is the OLD one.", ru: "Ловите слово not: «gate 30, not gate 13» — число после not — СТАРОЕ.", uz: "not so‘ziga e’tibor bering: «gate 30, not gate 13» — not dan keyingi raqam ESKI raqam." },
        ],
        pattern: "flight / train + number + to + city → gate / platform + number → time → status",
      },
      {
        t: "explain",
        head: { en: "Numbers in announcements", ru: "Числа в объявлениях", uz: "E’lonlardagi raqamlar" },
        body: {
          en: "Flight numbers are said digit by digit: 271 = two seven one; 0 is zero or oh. Times are said as two numbers: eleven fifteen = 11:15, nine forty = 9:40. The biggest trap is -teen and -ty: thirteen /θɜːˈtiːn/ has stress at the END, thirty /ˈθɜː.ti/ has stress at the START. The same with fourteen / forty, fifteen / fifty and so on. If you are not sure, check the departures board or ask: Sorry, was that gate thirteen or thirty?",
          ru: "Номера рейсов называют по одной цифре: 271 = two seven one; 0 — zero или oh. Время называют двумя числами: eleven fifteen = 11:15, nine forty = 9:40. Главная ловушка — -teen и -ty: в thirteen /θɜːˈtiːn/ ударение в КОНЦЕ, в thirty /ˈθɜː.ti/ — в НАЧАЛЕ. То же самое с fourteen / forty, fifteen / fifty и т. д. Если не уверены, посмотрите на табло или спросите: Sorry, was that gate thirteen or thirty?",
          uz: "Reys raqamlari bittadan raqam qilib aytiladi: 271 = two seven one; 0 — zero yoki oh. Vaqt ikki son bilan aytiladi: eleven fifteen = 11:15, nine forty = 9:40. Eng katta tuzoq — -teen va -ty: thirteen /θɜːˈtiːn/ da urg‘u OXIRIDA, thirty /ˈθɜː.ti/ da esa BOSHIDA. fourteen / forty, fifteen / fifty va boshqalar ham shunday. Ishonchingiz komil bo‘lmasa, jadvalga qarang yoki so‘rang: Sorry, was that gate thirteen or thirty?",
        },
        rules: [
          { en: "thir-TEEN (13) · THIR-ty (30) · four-TEEN (14) · FOR-ty (40) · fif-TEEN (15) · FIF-ty (50)", ru: "thir-TEEN (13) · THIR-ty (30) · four-TEEN (14) · FOR-ty (40) · fif-TEEN (15) · FIF-ty (50)", uz: "thir-TEEN (13) · THIR-ty (30) · four-TEEN (14) · FOR-ty (40) · fif-TEEN (15) · FIF-ty (50)" },
          { en: "Times: ten forty-five = 10:45 · two o'clock = 2:00 · half past six = 6:30.", ru: "Время: ten forty-five = 10:45 · two o'clock = 2:00 · half past six = 6:30.", uz: "Vaqt: ten forty-five = 10:45 · two o'clock = 2:00 · half past six = 6:30." },
          { en: "Flight numbers: five oh eight / five zero eight = 508.", ru: "Номера рейсов: five oh eight / five zero eight = 508.", uz: "Reys raqamlari: five oh eight / five zero eight = 508." },
        ],
        pattern: "-teen = stress at the end · -ty = stress at the start",
      },
      {
        t: "examples",
        items: [
          { en: "Passengers on flight two seven one to London, please go to gate twelve.", tr: { ru: "Пассажиров рейса 271 в Лондон просят пройти к выходу 12.", uz: "Londonga 271-reys yo‘lovchilari, iltimos, 12-eshikka boring." }, hl: "please go to gate twelve" },
          { en: "This flight is now boarding.", tr: { ru: "На этот рейс идёт посадка.", uz: "Bu reysga bortga chiqish boshlandi." }, hl: "now boarding" },
          { en: "We are sorry, but this flight is delayed by forty minutes.", tr: { ru: "Приносим извинения, рейс задерживается на сорок минут.", uz: "Uzr so‘raymiz, bu reys qirq daqiqaga kechikmoqda." }, hl: "delayed by forty minutes" },
          { en: "The new departure time is eleven fifteen.", tr: { ru: "Новое время вылета — 11:15.", uz: "Yangi jo‘nash vaqti — 11:15." }, hl: "departure time" },
          {
            en: "This flight will now leave from gate thirty, not gate thirteen.", tr: { ru: "Теперь этот рейс вылетает от выхода 30, а не 13.", uz: "Endi bu reys 13-eshikdan emas, 30-eshikdan jo‘naydi." }, hl: "not gate thirteen",
            note: { en: "The new information comes first; the old number comes after not.", ru: "Новая информация идёт первой; старый номер — после not.", uz: "Yangi ma’lumot birinchi keladi; eski raqam — not dan keyin." },
          },
          {
            en: "This is the final call for passenger Anna Smirnova.", tr: { ru: "Последний вызов для пассажирки Анны Смирновой.", uz: "Yo‘lovchi Anna Smirnova uchun oxirgi chaqiruv." }, hl: "final call",
            note: { en: "final call = the last chance to get on the plane. Run!", ru: "final call — последний шанс сесть в самолёт. Бегите!", uz: "final call — samolyotga chiqish uchun oxirgi imkoniyat. Shoshiling!" },
          },
          { en: "Please go to gate five immediately.", tr: { ru: "Пожалуйста, немедленно пройдите к выходу 5.", uz: "Iltimos, darhol 5-eshikka boring." }, hl: "immediately" },
          { en: "The nine forty train to Samarkand will leave from platform four.", tr: { ru: "Поезд в Самарканд в 9:40 отправится с платформы 4.", uz: "Samarqandga soat 9:40 dagi poyezd 4-platformadan jo‘naydi." }, hl: "from platform four" },
          { en: "We are sorry to announce that the eleven twenty train to Bukhara is cancelled.", tr: { ru: "С сожалением сообщаем, что поезд в Бухару в 11:20 отменён.", uz: "Afsus bilan ma’lum qilamizki, Buxoroga 11:20 dagi poyezd bekor qilindi." }, hl: "is cancelled" },
          { en: "The train to Tashkent is on time.", tr: { ru: "Поезд в Ташкент идёт по расписанию.", uz: "Toshkentga poyezd o‘z vaqtida." }, hl: "on time" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "announcement", ipa: "/əˈnaʊns.mənt/", pos: "noun", def: { en: "important information that someone says to everyone, often through a loudspeaker", ru: "важная информация для всех, часто через громкоговоритель", uz: "hammaga aytiladigan muhim xabar, ko‘pincha karnay orqali" }, tr: { ru: "объявление", uz: "e’lon" }, ex: "Listen! There's an announcement about our train.", exTr: { ru: "Слушай! Объявляют про наш поезд.", uz: "Quloq sol! Poyezdimiz haqida e’lon bo‘lyapti." } },
          { w: "passenger", ipa: "/ˈpæs.ɪn.dʒə/", pos: "noun", def: { en: "a person who travels on a plane, train or bus (not the driver)", ru: "человек, который едет в самолёте, поезде или автобусе (не водитель)", uz: "samolyot, poyezd yoki avtobusda ketayotgan odam (haydovchi emas)" }, tr: { ru: "пассажир", uz: "yo‘lovchi" }, ex: "All passengers must show their tickets.", exTr: { ru: "Все пассажиры должны показать билеты.", uz: "Barcha yo‘lovchilar chiptalarini ko‘rsatishi shart." } },
          { w: "attention", ipa: "/əˈten.ʃən/", pos: "noun", def: { en: "Attention, please = listen carefully", ru: "Attention, please = внимание, слушайте", uz: "Attention, please = diqqat, quloq soling" }, tr: { ru: "внимание", uz: "diqqat" }, ex: "Attention, please. The train is late.", exTr: { ru: "Внимание. Поезд опаздывает.", uz: "Diqqat. Poyezd kechikmoqda." } },
          { w: "departure", ipa: "/dɪˈpɑː.tʃə/", pos: "noun", def: { en: "the moment when a plane or train leaves", ru: "момент, когда самолёт или поезд отправляется", uz: "samolyot yoki poyezd jo‘nab ketadigan payt" }, tr: { ru: "отправление, вылет", uz: "jo‘nash" }, ex: "Departure is at six in the morning.", exTr: { ru: "Отправление в шесть утра.", uz: "Jo‘nash ertalab soat oltida." } },
          { w: "final call", ipa: "/ˌfaɪ.nəl ˈkɔːl/", pos: "noun", def: { en: "the last announcement before the gate closes", ru: "последнее объявление перед закрытием выхода", uz: "eshik yopilishidan oldingi oxirgi e’lon" }, tr: { ru: "последний вызов", uz: "oxirgi chaqiruv" }, ex: "This is the final call for flight 702.", exTr: { ru: "Это последний вызов на рейс 702.", uz: "Bu 702-reys uchun oxirgi chaqiruv." } },
          { w: "immediately", ipa: "/ɪˈmiː.di.ət.li/", pos: "adverb", def: { en: "now, without waiting", ru: "сейчас же, без промедления", uz: "hozir, kutmasdan" }, tr: { ru: "немедленно", uz: "darhol" }, ex: "Please come to the desk immediately.", exTr: { ru: "Пожалуйста, немедленно подойдите к стойке.", uz: "Iltimos, darhol stoykaga keling." } },
          { w: "gate change", ipa: "/ˈɡeɪt ˌtʃeɪndʒ/", pos: "noun", def: { en: "when your flight leaves from a different gate", ru: "когда рейс вылетает от другого выхода", uz: "reys boshqa eshikdan jo‘naganda" }, tr: { ru: "смена выхода", uz: "eshik o‘zgarishi" }, ex: "There is a gate change for flight 315.", exTr: { ru: "Для рейса 315 изменён выход.", uz: "315-reys uchun eshik o‘zgardi." } },
          { w: "on time", ipa: "/ɒn ˈtaɪm/", pos: "phrase", def: { en: "at the planned time, not late", ru: "в запланированное время, без опоздания", uz: "rejalashtirilgan vaqtda, kechikmasdan" }, tr: { ru: "по расписанию, вовремя", uz: "o‘z vaqtida" }, ex: "Is the flight on time?", exTr: { ru: "Рейс по расписанию?", uz: "Reys o‘z vaqtidami?" } },
          { w: "announce", ipa: "/əˈnaʊns/", pos: "verb", def: { en: "to tell everyone officially", ru: "официально сообщить всем", uz: "hammaga rasman xabar bermoq" }, tr: { ru: "объявлять", uz: "e’lon qilmoq" }, ex: "We are sorry to announce a delay.", exTr: { ru: "С сожалением сообщаем о задержке.", uz: "Kechikish haqida afsus bilan e’lon qilamiz." } },
          { w: "next", ipa: "/nekst/", pos: "adjective", def: { en: "the one after this one", ru: "следующий после этого", uz: "bundan keyingisi" }, tr: { ru: "следующий", uz: "keyingi" }, ex: "The next train leaves at one o'clock.", exTr: { ru: "Следующий поезд отправляется в час.", uz: "Keyingi poyezd soat birda jo‘naydi." } },
        ],
      },
      {
        t: "listen",
        title: "Announcements at Tashkent airport and station",
        intro: {
          en: "You will hear six announcements: four at the airport and two at the train station. Listen first without reading. Write short notes: number, city, gate or platform, time, status.",
          ru: "Вы услышите шесть объявлений: четыре в аэропорту и два на вокзале. Сначала слушайте, не читая. Делайте короткие заметки: номер, город, выход или платформа, время, статус.",
          uz: "Siz oltita e’lonni eshitasiz: to‘rttasi aeroportda va ikkitasi vokzalda. Avval o‘qimasdan tinglang. Qisqa qayd yozing: raqam, shahar, eshik yoki platforma, vaqt, holat.",
        },
        lines: [
          { who: "Airport 1", voice: "f", text: "Good morning, ladies and gentlemen. Passengers on flight two seven one to London, please go to gate twelve. This flight is now boarding. Gate twelve for London.", tr: { ru: "Доброе утро, дамы и господа. Пассажиров рейса 271 в Лондон просят пройти к выходу 12. Идёт посадка. Выход 12, Лондон.", uz: "Xayrli tong, xonimlar va janoblar. Londonga 271-reys yo‘lovchilari, iltimos, 12-eshikka boring. Bortga chiqish boshlandi. London uchun 12-eshik." } },
          { who: "Airport 2", voice: "m", text: "This is an announcement for passengers on flight five zero eight to Moscow. We are sorry, but this flight is delayed by forty minutes. The new departure time is eleven fifteen.", tr: { ru: "Объявление для пассажиров рейса 508 в Москву. Приносим извинения, рейс задерживается на сорок минут. Новое время вылета — 11:15.", uz: "Moskvaga 508-reys yo‘lovchilari uchun e’lon. Uzr so‘raymiz, reys qirq daqiqaga kechikmoqda. Yangi jo‘nash vaqti — 11:15." } },
          { who: "Airport 3", voice: "f", text: "Attention, please. There is a gate change for flight three one five to Istanbul. This flight will now leave from gate thirty, not gate thirteen. Gate thirty for Istanbul.", tr: { ru: "Внимание. Изменён выход на рейс 315 в Стамбул. Теперь рейс вылетает от выхода 30, а не 13. Выход 30, Стамбул.", uz: "Diqqat. Istanbulga 315-reys uchun eshik o‘zgardi. Endi reys 13-eshikdan emas, 30-eshikdan jo‘naydi. Istanbul uchun 30-eshik." } },
          { who: "Airport 4", voice: "f2", text: "This is the final call for passenger Anna Smirnova, flying to Dubai on flight seven zero two. Please go to gate five immediately. The gate is now closing.", tr: { ru: "Последний вызов для пассажирки Анны Смирновой, летящей в Дубай рейсом 702. Пожалуйста, немедленно пройдите к выходу 5. Выход закрывается.", uz: "Dubayga 702-reysda uchayotgan yo‘lovchi Anna Smirnova uchun oxirgi chaqiruv. Iltimos, darhol 5-eshikka boring. Eshik yopilmoqda." } },
          { who: "Station 1", voice: "m2", text: "The nine forty train to Samarkand will leave from platform four, not platform two. Platform four for the nine forty train to Samarkand.", tr: { ru: "Поезд в Самарканд в 9:40 отправится с платформы 4, а не 2. Платформа 4, поезд в Самарканд в 9:40.", uz: "Samarqandga 9:40 dagi poyezd 2-platformadan emas, 4-platformadan jo‘naydi. Samarqandga 9:40 dagi poyezd uchun 4-platforma." } },
          { who: "Station 2", voice: "m", text: "We are sorry to announce that the eleven twenty train to Bukhara is cancelled. The next train to Bukhara leaves at one o'clock from platform six.", tr: { ru: "С сожалением сообщаем, что поезд в Бухару в 11:20 отменён. Следующий поезд в Бухару отправляется в час дня с платформы 6.", uz: "Afsus bilan ma’lum qilamizki, Buxoroga 11:20 dagi poyezd bekor qilindi. Buxoroga keyingi poyezd soat birda 6-platformadan jo‘naydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "gate thirty → I wrote 13", right: "gate thirty = 30 (THIR-ty)",
            why: { en: "-ty numbers have stress at the start: THIR-ty. -teen numbers have stress at the end: thir-TEEN. Listen to the stress, not only the sounds.", ru: "В числах на -ty ударение в начале: THIR-ty. В числах на -teen — в конце: thir-TEEN. Слушайте ударение, а не только звуки.", uz: "-ty bilan tugaydigan sonlarda urg‘u boshida: THIR-ty. -teen da esa oxirida: thir-TEEN. Faqat tovushlarni emas, urg‘uni ham tinglang." },
          },
          {
            wrong: "The train leaves to platform 4.", right: "The train leaves from platform 4.",
            why: { en: "A train leaves FROM a platform and goes TO a city: leaves from platform 4 to Samarkand.", ru: "Поезд отправляется С платформы (from) В город (to): leaves from platform 4 to Samarkand.", uz: "Poyezd platformaDAN (from) shaharGA (to) jo‘naydi: leaves from platform 4 to Samarkand." },
          },
          {
            wrong: "The flight is delayed on forty minutes.", right: "The flight is delayed by forty minutes.",
            why: { en: "Use by with the length of a delay. Russian «на сорок минут» makes learners say on.", ru: "С продолжительностью задержки используется by. Русское «на сорок минут» подталкивает к on — это ошибка.", uz: "Kechikish muddati bilan by ishlatiladi. “qirq daqiqaga” so‘zma-so‘z on deb tarjima qilinmaydi." },
          },
          {
            wrong: "Notes: “The flight to London is now boarding at gate twelve.”", right: "Notes: “271 London → gate 12, boarding”",
            why: { en: "While you listen there is no time for full sentences. Write numbers and key words only.", ru: "Во время прослушивания нет времени на полные предложения. Пишите только числа и ключевые слова.", uz: "Tinglash paytida to‘liq gap yozishga vaqt yo‘q. Faqat raqamlar va kalit so‘zlarni yozing." },
          },
          {
            wrong: "Is the train in time?", right: "Is the train on time?",
            why: { en: "on time = at the planned time (timetables). in time = early enough to do something: We arrived in time for dinner.", ru: "on time — по расписанию. in time — достаточно рано, чтобы успеть: We arrived in time for dinner.", uz: "on time — jadval bo‘yicha o‘z vaqtida. in time — biror narsaga ulgurish uchun yetarlicha erta: We arrived in time for dinner." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e1", kind: "listen", instr: LISTEN,
          say: "Good morning, ladies and gentlemen. Passengers on flight two seven one to London, please go to gate twelve. This flight is now boarding. Gate twelve for London.",
          prompt: "Which gate is the flight to London at?",
          options: ["Gate 2", "Gate 12", "Gate 20", "Gate 21"], answer: 1,
          hint: { en: "The gate number is said twice.", ru: "Номер выхода звучит дважды.", uz: "Eshik raqami ikki marta aytiladi." },
          why: { en: "gate twelve = gate 12, for flight 271 to London.", ru: "gate twelve = выход 12, рейс 271 в Лондон.", uz: "gate twelve = 12-eshik, Londonga 271-reys." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e2", kind: "listen", instr: LISTEN,
          say: "Good morning, ladies and gentlemen. Passengers on flight two seven one to London, please go to gate twelve. This flight is now boarding. Gate twelve for London.",
          prompt: "What is happening with flight 271?",
          options: ["It is delayed.", "It is cancelled.", "Passengers are getting on the plane now.", "The gate is closed."], answer: 2,
          hint: { en: "Listen for the status word.", ru: "Слушайте слово-статус.", uz: "Holat so‘zini tinglang." },
          why: { en: "now boarding = passengers are getting on the plane now.", ru: "now boarding — пассажиры сейчас садятся в самолёт.", uz: "now boarding — yo‘lovchilar hozir samolyotga chiqmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e3", kind: "listen", instr: LISTEN,
          say: "This is an announcement for passengers on flight five zero eight to Moscow. We are sorry, but this flight is delayed by forty minutes. The new departure time is eleven fifteen.",
          prompt: "How long is the delay?",
          options: ["14 minutes", "40 minutes", "4 hours", "50 minutes"], answer: 1,
          wrong: { 0: { en: "fourteen = four-TEEN. You heard FOR-ty, with stress at the start.", ru: "fourteen = four-TEEN. Вы слышали FOR-ty — с ударением в начале.", uz: "fourteen = four-TEEN. Siz boshida urg‘u bilan FOR-ty ni eshitdingiz." } },
          hint: { en: "Where is the stress: FOR-ty or four-TEEN?", ru: "Где ударение: FOR-ty или four-TEEN?", uz: "Urg‘u qayerda: FOR-ty yoki four-TEEN?" },
          why: { en: "delayed by forty minutes = 40 minutes late.", ru: "delayed by forty minutes — задержка 40 минут.", uz: "delayed by forty minutes — 40 daqiqa kechikish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e4", kind: "listen", instr: LISTEN,
          say: "This is an announcement for passengers on flight five zero eight to Moscow. We are sorry, but this flight is delayed by forty minutes. The new departure time is eleven fifteen.",
          prompt: "What is the new departure time?",
          options: ["10:15", "11:15", "11:50", "11:40"], answer: 1,
          hint: { en: "eleven + fifteen", ru: "eleven + fifteen", uz: "eleven + fifteen" },
          why: { en: "eleven fifteen = 11:15.", ru: "eleven fifteen = 11:15.", uz: "eleven fifteen = 11:15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e5", kind: "listen", instr: LISTEN,
          say: "Attention, please. There is a gate change for flight three one five to Istanbul. This flight will now leave from gate thirty, not gate thirteen. Gate thirty for Istanbul.",
          prompt: "Which gate should passengers to Istanbul go to now?",
          options: ["Gate 13", "Gate 30", "Gate 3", "Gate 315"], answer: 1,
          wrong: {
            0: { en: "13 is the old gate: “not gate thirteen”.", ru: "13 — старый выход: «not gate thirteen».", uz: "13 — eski eshik: «not gate thirteen»." },
            3: { en: "315 is the flight number, not the gate.", ru: "315 — номер рейса, а не выхода.", uz: "315 — reys raqami, eshik emas." },
          },
          hint: { en: "The new gate comes before not.", ru: "Новый выход называют перед not.", uz: "Yangi eshik not dan oldin aytiladi." },
          why: { en: "leave from gate thirty, not gate thirteen → the new gate is 30.", ru: "leave from gate thirty, not gate thirteen → новый выход 30.", uz: "leave from gate thirty, not gate thirteen → yangi eshik 30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e6", kind: "listen", instr: LISTEN,
          say: "This is the final call for passenger Anna Smirnova, flying to Dubai on flight seven zero two. Please go to gate five immediately. The gate is now closing.",
          prompt: "What must Anna Smirnova do?",
          options: ["Go to the check-in desk.", "Wait for a new flight.", "Go to gate 5 now.", "Go to gate 9 at seven."], answer: 2,
          hint: { en: "final call + immediately = hurry!", ru: "final call + immediately = спешите!", uz: "final call + immediately = shoshiling!" },
          why: { en: "It's the final call: she must go to gate five immediately, because the gate is closing.", ru: "Это последний вызов: ей нужно немедленно идти к выходу 5, выход закрывается.", uz: "Bu oxirgi chaqiruv: u darhol 5-eshikka borishi kerak, eshik yopilmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e7", kind: "listen", instr: LISTEN,
          say: "The nine forty train to Samarkand will leave from platform four, not platform two. Platform four for the nine forty train to Samarkand.",
          prompt: "Write in your notes: the Samarkand train leaves at … from platform …",
          options: ["9:14 · platform 2", "9:40 · platform 4", "9:40 · platform 2", "4:40 · platform 9"], answer: 1,
          hint: { en: "Two numbers: time and platform. Remember not.", ru: "Два числа: время и платформа. Помните про not.", uz: "Ikki raqam: vaqt va platforma. not ni unutmang." },
          why: { en: "nine forty = 9:40; platform four (not two) = platform 4.", ru: "nine forty = 9:40; platform four (not two) = платформа 4.", uz: "nine forty = 9:40; platform four (not two) = 4-platforma." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e8", kind: "listen", instr: LISTEN,
          say: "We are sorry to announce that the eleven twenty train to Bukhara is cancelled. The next train to Bukhara leaves at one o'clock from platform six.",
          prompt: "What happened to the 11:20 train to Bukhara?",
          options: ["It is late.", "It is cancelled.", "It is leaving from platform 6.", "It is on time."], answer: 1,
          wrong: { 2: { en: "Platform 6 is for the NEXT train at one o'clock.", ru: "Платформа 6 — для СЛЕДУЮЩЕГО поезда в час.", uz: "6-platforma — soat birdagi KEYINGI poyezd uchun." } },
          hint: { en: "We are sorry to announce… = bad news.", ru: "We are sorry to announce… = плохая новость.", uz: "We are sorry to announce… = yomon xabar." },
          why: { en: "The 11:20 train is cancelled. The next one leaves at 1:00 from platform 6.", ru: "Поезд в 11:20 отменён. Следующий — в 13:00 с платформы 6.", uz: "11:20 dagi poyezd bekor qilindi. Keyingisi soat 13:00 da 6-platformadan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e9", kind: "listen", instr: LISTEN,
          say: "We are sorry to announce that the eleven twenty train to Bukhara is cancelled. The next train to Bukhara leaves at one o'clock from platform six.",
          prompt: "When and where does the next train to Bukhara leave?",
          options: ["1:00, platform 6", "11:20, platform 6", "1:00, platform 1", "6:00, platform 1"], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapni tinglang." },
          why: { en: "The next train leaves at one o'clock from platform six.", ru: "Следующий поезд отправляется в час дня с платформы 6.", uz: "Keyingi poyezd soat birda 6-platformadan jo‘naydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e10", kind: "dict", instr: DICT,
          say: "This flight is now boarding.",
          answer: ["This flight is now boarding."],
          hint: { en: "Five words.", ru: "Пять слов.", uz: "Besh so‘z." },
          why: { en: "This flight is now boarding. — boarding ends in -ing.", ru: "This flight is now boarding. — boarding оканчивается на -ing.", uz: "This flight is now boarding. — boarding -ing bilan tugaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e11", kind: "dict", instr: DICT,
          say: "The flight is delayed by forty minutes.",
          answer: ["The flight is delayed by forty minutes.", "The flight is delayed by 40 minutes."],
          hint: { en: "Seven words. forty has no u.", ru: "Семь слов. В forty нет буквы u.", uz: "Yetti so‘z. forty da u harfi yo‘q." },
          why: { en: "The flight is delayed by forty minutes. — spelling: forty (not fourty).", ru: "The flight is delayed by forty minutes. — пишется forty (не fourty).", uz: "The flight is delayed by forty minutes. — forty deb yoziladi (fourty emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e12", kind: "dict", instr: DICT,
          say: "Please go to gate five immediately.",
          answer: ["Please go to gate five immediately.", "Please go to gate 5 immediately."],
          hint: { en: "Six words. The last word means “now”.", ru: "Шесть слов. Последнее слово значит «сейчас же».", uz: "Olti so‘z. Oxirgi so‘z «hozir, darhol» degani." },
          why: { en: "Please go to gate five immediately. — immediately has double m.", ru: "Please go to gate five immediately. — в immediately двойная m.", uz: "Please go to gate five immediately. — immediately da ikkita m." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e13", kind: "match",
          instr: { en: "Match the announcement words with their meanings.", ru: "Соедините слова из объявлений с их значениями.", uz: "E’londagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "now boarding", m: { en: "get on the plane now", ru: "садитесь в самолёт сейчас", uz: "hozir samolyotga chiqing" } },
            { en: "final call", m: { en: "the last chance", ru: "последний шанс", uz: "oxirgi imkoniyat" } },
            { en: "gate change", m: { en: "a different gate", ru: "другой выход", uz: "boshqa eshik" } },
            { en: "on time", m: { en: "not late", ru: "без опоздания", uz: "kechikmasdan" } },
            { en: "immediately", m: { en: "now, without waiting", ru: "сейчас же", uz: "darhol" } },
          ],
          hint: { en: "final = last.", ru: "final = последний.", uz: "final = oxirgi." },
          why: { en: "These five phrases are in almost every airport announcement.", ru: "Эти пять выражений есть почти в каждом объявлении в аэропорту.", uz: "Bu besh ibora deyarli har bir aeroport e’lonida uchraydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e14", kind: "mc",
          instr: { en: "Choose the best notes.", ru: "Выберите лучшие заметки.", uz: "Eng yaxshi qaydni tanlang." },
          prompt: "Announcement: “There is a gate change for flight three one five to Istanbul. This flight will now leave from gate thirty, not gate thirteen.” Which notes are best?",
          options: ["Istanbul flight, gate change, the flight will now leave from a different gate", "315 Istanbul → gate 30 (not 13)", "315 Istanbul → gate 13", "gate change"], answer: 1,
          wrong: {
            0: { en: "Too long, and there is no number. Numbers are the most important part.", ru: "Слишком длинно, и нет ни одного числа. Числа — самое важное.", uz: "Juda uzun va birorta raqam yo‘q. Raqamlar — eng muhim qism." },
            2: { en: "13 is the old gate.", ru: "13 — старый выход.", uz: "13 — eski eshik." },
          },
          hint: { en: "Good notes = short + all the numbers.", ru: "Хорошие заметки = коротко + все числа.", uz: "Yaxshi qayd = qisqa + barcha raqamlar." },
          why: { en: "315 Istanbul → gate 30 (not 13): short, with the flight, city and the NEW gate.", ru: "315 Istanbul → gate 30 (not 13): коротко, есть рейс, город и НОВЫЙ выход.", uz: "315 Istanbul → gate 30 (not 13): qisqa, reys, shahar va YANGI eshik bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e15", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "The train to Samarkand will leave ___ platform four.",
          answer: ["from"],
          tr: { ru: "Поезд в Самарканд отправится с платформы 4.", uz: "Samarqandga poyezd 4-platformadan jo‘naydi." },
          hint: { en: "leave ___ a place", ru: "leave ___ место", uz: "leave ___ joy" },
          why: { en: "A train leaves from a platform and goes to a city.", ru: "Поезд отправляется с платформы (from) и едет в город (to).", uz: "Poyezd platformadan (from) jo‘naydi va shaharga (to) boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e16", kind: "fix", instr: FIX,
          sentence: "Passengers on flight 271, please go at gate 12.", at: 6, answer: ["to"],
          hint: { en: "go + preposition + place", ru: "go + предлог + место", uz: "go + predlog + joy" },
          why: { en: "We go to a place: please go to gate 12.", ru: "Идут куда-то — go to: please go to gate 12.", uz: "Biror joyga borish — go to: please go to gate 12." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e17", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "next", "train", "leave?"],
          tr: { ru: "Во сколько отправляется следующий поезд?", uz: "Keyingi poyezd soat nechada jo‘naydi?" },
          hint: { en: "What time + does + the next train + verb?", ru: "What time + does + the next train + глагол?", uz: "What time + does + the next train + fe’l?" },
          why: { en: "What time does the next train leave? — a useful question when your train is cancelled.", ru: "What time does the next train leave? — полезный вопрос, если ваш поезд отменили.", uz: "What time does the next train leave? — poyezdingiz bekor qilinganda foydali savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-travel-listen-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which words tell you that your flight or train will NOT leave at the planned time?",
          options: ["delayed", "now boarding", "cancelled", "on time", "final call"], answer: [0, 2],
          hint: { en: "Two words: late, or not at all.", ru: "Два слова: опоздание или отмена.", uz: "Ikki so‘z: kechikish yoki bekor bo‘lish." },
          why: { en: "delayed = later; cancelled = not at all. Now boarding, on time and final call mean it is leaving as planned.", ru: "delayed — позже, cancelled — вообще не будет. Now boarding, on time и final call значат, что всё идёт по плану.", uz: "delayed — kechroq, cancelled — umuman bo‘lmaydi. Now boarding, on time va final call — reja bo‘yicha jo‘nashini bildiradi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Be the announcer! Listen and repeat each announcement. Say the numbers clearly and stress -teen at the end and -ty at the start.",
          ru: "Побудьте диктором! Послушайте и повторите каждое объявление. Чётко произносите числа: ударение в -teen — в конце, в -ty — в начале.",
          uz: "E’lon qiluvchi bo‘ling! Har bir e’lonni tinglang va takrorlang. Raqamlarni aniq ayting: -teen da urg‘u oxirida, -ty da boshida.",
        },
        lines: [
          { voice: "f", text: "Flight two seven one to London is now boarding at gate twelve.", tr: { ru: "На рейс 271 в Лондон идёт посадка у выхода 12.", uz: "Londonga 271-reysga 12-eshikda bortga chiqish boshlandi." } },
          { voice: "m", text: "Flight five zero eight to Moscow is delayed by forty minutes.", tr: { ru: "Рейс 508 в Москву задерживается на сорок минут.", uz: "Moskvaga 508-reys qirq daqiqaga kechikmoqda." } },
          { voice: "f2", text: "Gate thirty, not gate thirteen, for flight three one five.", tr: { ru: "Выход 30, а не 13, для рейса 315.", uz: "315-reys uchun 13-eshik emas, 30-eshik." } },
          { voice: "m2", text: "The next train to Bukhara leaves at one o'clock from platform six.", tr: { ru: "Следующий поезд в Бухару отправляется в час с платформы 6.", uz: "Buxoroga keyingi poyezd soat birda 6-platformadan jo‘naydi." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "You are at the station. You heard: “The eleven twenty train to Bukhara is cancelled. The next train leaves at one o'clock from platform six.” Write a message to the friend who is meeting you in Bukhara. Explain what happened and your new plan.",
          ru: "Вы на вокзале и услышали: «The eleven twenty train to Bukhara is cancelled. The next train leaves at one o'clock from platform six.» Напишите сообщение другу, который встречает вас в Бухаре: что случилось и какой у вас новый план.",
          uz: "Siz vokzaldasiz va shuni eshitdingiz: «The eleven twenty train to Bukhara is cancelled. The next train leaves at one o'clock from platform six.» Sizni Buxoroda kutib oladigan do‘stingizga xabar yozing: nima bo‘ldi va yangi rejangiz qanday.",
        },
        tips: [
          { en: "Use your notes: 11:20 Bukhara → cancelled; next 1:00, platform 6.", ru: "Используйте заметки: 11:20 Bukhara → cancelled; next 1:00, platform 6.", uz: "Qaydlaringizdan foydalaning: 11:20 Bukhara → cancelled; next 1:00, platform 6." },
          { en: "Say when you will arrive and ask a question: Can you…?", ru: "Напишите, когда приедете, и задайте вопрос: Can you…?", uz: "Qachon yetib borishingizni yozing va savol bering: Can you…?" },
        ],
        model: "Hi Aziz, I'm at the station in Tashkent. I just heard an announcement: my eleven twenty train to Bukhara is cancelled! The next train leaves at one o'clock from platform six, so I will arrive about two hours later than planned, at around six. Can you meet me at the station then? See you soon, Olga",
        modelTr: {
          ru: "Привет, Азиз! Я на вокзале в Ташкенте. Только что услышала объявление: мой поезд в Бухару в 11:20 отменили! Следующий поезд отправляется в час с шестой платформы, так что я приеду примерно на два часа позже, около шести. Сможешь встретить меня на вокзале? До встречи, Ольга",
          uz: "Salom, Aziz! Men Toshkent vokzalidaman. Hozirgina e’lon eshitdim: Buxoroga 11:20 dagi poyezdim bekor qilindi! Keyingi poyezd soat birda 6-platformadan jo‘naydi, shuning uchun rejadagidan taxminan ikki soat kech, soat oltilarda yetib boraman. O‘sha paytda vokzalda kutib ola olasanmi? Ko‘rishguncha, Olga",
        },
      },
    ],
    quiz: [
      {
        id: "a2-travel-listen-q1", kind: "listen", instr: LISTEN,
        say: "Attention, please. Flight four one six to Samarkand will now leave from gate fifteen, not gate fifty.",
        prompt: "Which gate does flight 416 leave from now?",
        options: ["Gate 50", "Gate 15", "Gate 16", "Gate 5"], answer: 1,
        wrong: { 0: { en: "50 is the old gate (not gate fifty).", ru: "50 — старый выход (not gate fifty).", uz: "50 — eski eshik (not gate fifty)." } },
        hint: { en: "fif-TEEN or FIF-ty? And remember not.", ru: "fif-TEEN или FIF-ty? И помните про not.", uz: "fif-TEEN yoki FIF-ty? not ni ham unutmang." },
        why: { en: "gate fifteen, not gate fifty → gate 15.", ru: "gate fifteen, not gate fifty → выход 15.", uz: "gate fifteen, not gate fifty → 15-eshik." },
      },
      {
        id: "a2-travel-listen-q2", kind: "listen", instr: LISTEN,
        say: "We are sorry to announce that flight two zero three to Moscow is cancelled.",
        prompt: "What is the problem with flight 203?",
        options: ["It is delayed.", "It is cancelled.", "There is a gate change.", "It is boarding."], answer: 1,
        hint: { en: "Listen for the status word at the end.", ru: "Слушайте слово-статус в конце.", uz: "Oxiridagi holat so‘zini tinglang." },
        why: { en: "Flight 203 is cancelled: it will not fly.", ru: "Рейс 203 отменён — он не полетит.", uz: "203-reys bekor qilindi — u uchmaydi." },
      },
      {
        id: "a2-travel-listen-q3", kind: "mc", instr: CHOOSE,
        prompt: "“This is the final call for flight 702.” This means …",
        options: ["The flight is delayed.", "This is the last chance to get on the plane.", "The flight is the last one today.", "Please call the airline."], answer: 1,
        hint: { en: "final = last; call = announcement.", ru: "final = последний; call = вызов.", uz: "final = oxirgi; call = chaqiruv." },
        why: { en: "Final call = the last announcement before the gate closes. Hurry!", ru: "Final call — последнее объявление перед закрытием выхода. Спешите!", uz: "Final call — eshik yopilishidan oldingi oxirgi e’lon. Shoshiling!" },
      },
      {
        id: "a2-travel-listen-q4", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "The train to Tashkent is delayed ___ twenty minutes.",
        answer: ["by"],
        tr: { ru: "Поезд в Ташкент задерживается на двадцать минут.", uz: "Toshkentga poyezd yigirma daqiqaga kechikmoqda." },
        hint: { en: "Not on!", ru: "Не on!", uz: "on emas!" },
        why: { en: "delayed by + time: delayed by twenty minutes.", ru: "delayed by + время: delayed by twenty minutes.", uz: "delayed by + vaqt: delayed by twenty minutes." },
      },
      {
        id: "a2-travel-listen-q5", kind: "dict", instr: DICT,
        say: "The next train leaves from platform six.",
        answer: ["The next train leaves from platform six.", "The next train leaves from platform 6."],
        hint: { en: "Seven words.", ru: "Семь слов.", uz: "Yetti so‘z." },
        why: { en: "The next train leaves from platform six. — leaves has -s (the train = it).", ru: "The next train leaves from platform six. — leaves с -s (the train = it).", uz: "The next train leaves from platform six. — leaves da -s bor (the train = it)." },
      },
    ],
  },
  {
    id: "a2-problems", level: "a2", unit: "a2-u8", title: "Describing a problem",
    mins: 15, skills: ["speaking", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to explain a problem in a hotel or when travelling (something doesn't work, there's no…, it's too…, I've lost…) and ask for help politely.",
      ru: "Вы сможете объяснить проблему в гостинице или в поездке (что-то не работает, нет…, слишком…, я потерял…) и вежливо попросить о помощи.",
      uz: "Siz mehmonxonada yoki safarda yuz bergan muammoni tushuntira olasiz (biror narsa ishlamayapti, … yo‘q, juda …, …ni yo‘qotib qo‘ydim) va xushmuomalalik bilan yordam so‘ray olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Five ways to describe a problem", ru: "Пять способов описать проблему", uz: "Muammoni tasvirlashning besh usuli" },
        body: {
          en: "Most travel problems can be explained with five simple patterns. Something doesn't work or isn't working (it is broken). Something is missing: There's no… / There isn't any… / There are no… Something is not OK: too + adjective (too noisy, too cold). You can't do something: I can't open the door. You have lost something: I've lost my key — we use the Present Perfect because the result is a problem NOW. But if you say when, use the Past Simple: I lost it yesterday.",
          ru: "Большинство проблем в поездке можно объяснить пятью простыми моделями. Что-то не работает: doesn't work / isn't working (сломано: is broken). Чего-то нет: There's no… / There isn't any… / There are no… Что-то не так: too + прилагательное (too noisy — слишком шумно, too cold — слишком холодно). Вы не можете что-то сделать: I can't open the door. Вы что-то потеряли: I've lost my key — здесь Present Perfect, потому что результат — проблема СЕЙЧАС. Но если называете время, нужен Past Simple: I lost it yesterday.",
          uz: "Safardagi ko‘p muammolarni beshta oddiy qolip bilan tushuntirish mumkin. Biror narsa ishlamayapti: doesn't work / isn't working (buzilgan: is broken). Biror narsa yo‘q: There's no… / There isn't any… / There are no… Biror narsa yoqmaydi: too + sifat (too noisy — juda shovqinli, too cold — juda sovuq). Biror ishni qila olmayapsiz: I can't open the door. Biror narsani yo‘qotdingiz: I've lost my key — bu yerda Present Perfect, chunki natija HOZIR muammo. Lekin vaqtini aytsangiz, Past Simple kerak: I lost it yesterday.",
        },
        rules: [
          { en: "The air conditioner doesn't work. / The shower isn't working. / The window is broken.", ru: "The air conditioner doesn't work. / The shower isn't working. / The window is broken.", uz: "The air conditioner doesn't work. / The shower isn't working. / The window is broken." },
          { en: "There's no hot water. = There isn't any hot water. · There are no towels.", ru: "There's no hot water. = There isn't any hot water. · There are no towels. (Не смешивайте: isn't + no — двойное отрицание.)", uz: "There's no hot water. = There isn't any hot water. · There are no towels. (isn't + no — ikki marta inkor, xato.)" },
          { en: "too + adjective = more than is OK: The room is too noisy. (very = a lot, not always a problem)", ru: "too + прилагательное = больше, чем нормально: The room is too noisy. (very — «очень», не обязательно проблема)", uz: "too + sifat = me’yordan ortiq: The room is too noisy. (very — «juda», har doim ham muammo emas)" },
          { en: "I've lost my passport. (now) · I lost my passport at the airport yesterday. (when)", ru: "I've lost my passport. (сейчас) · I lost my passport at the airport yesterday. (когда)", uz: "I've lost my passport. (hozir) · I lost my passport at the airport yesterday. (qachon)" },
        ],
        pattern: "X doesn't work · There's no X · X is too + adj · I can't + verb · I've lost my X",
      },
      {
        t: "explain",
        head: { en: "Asking for help politely", ru: "Как вежливо попросить о помощи", uz: "Xushmuomalalik bilan yordam so‘rash" },
        body: {
          en: "Use three steps. 1) Start politely: Excuse me… / Sorry to bother you, but… 2) Say the problem and where: The heating isn't working in room 214. 3) Ask for what you want with Could you…? / Could I…? / Is it possible to…?: Could you send someone to fix it? Could I change rooms, please? Don't give orders like Repair it! or Give me another room! — in English they sound very rude, even with a smile.",
          ru: "Действуйте в три шага. 1) Вежливое начало: Excuse me… / Sorry to bother you, but… (Извините за беспокойство, но…) 2) Проблема и место: The heating isn't working in room 214. 3) Просьба с Could you…? / Could I…? / Is it possible to…?: Could you send someone to fix it? (Не могли бы вы прислать кого-нибудь починить?) Could I change rooms, please? (Можно мне поменять номер?) Не отдавайте приказы вроде Repair it! или Give me another room! — по-английски это звучит очень грубо, даже с улыбкой.",
          uz: "Uch qadamda harakat qiling. 1) Xushmuomala boshlanish: Excuse me… / Sorry to bother you, but… (Bezovta qilganim uchun uzr, lekin…) 2) Muammo va joy: The heating isn't working in room 214. 3) Iltimosni Could you…? / Could I…? / Is it possible to…? bilan ayting: Could you send someone to fix it? (Tuzatish uchun birovni yubora olasizmi?) Could I change rooms, please? (Xonamni almashtirsam bo‘ladimi?) Repair it! yoki Give me another room! kabi buyruq bermang — ingliz tilida bu, hatto tabassum bilan aytilsa ham, juda qo‘pol eshitiladi.",
        },
        rules: [
          { en: "Excuse me + problem + where + Could you…?", ru: "Excuse me + проблема + где + Could you…?", uz: "Excuse me + muammo + qayerda + Could you…?" },
          { en: "Could you send someone to look at it? / Could you bring some towels, please?", ru: "Could you send someone to look at it? (…посмотреть) / Could you bring some towels, please? (…принести полотенца)", uz: "Could you send someone to look at it? (…ko‘rib chiqish uchun) / Could you bring some towels, please? (…sochiq olib kelish)" },
          { en: "Could I change rooms? / Is it possible to have a quieter room?", ru: "Could I change rooms? / Is it possible to have a quieter room? (Можно номер потише?)", uz: "Could I change rooms? / Is it possible to have a quieter room? (Tinchroq xona bo‘ladimi?)" },
        ],
        pattern: "Excuse me, the … isn't working in room … Could you …, please?",
      },
      {
        t: "examples",
        items: [
          { en: "The air conditioner in my room doesn't work.", tr: { ru: "Кондиционер в моём номере не работает.", uz: "Xonamdagi konditsioner ishlamayapti." }, hl: "doesn't work" },
          { en: "There's no hot water in the shower.", tr: { ru: "В душе нет горячей воды.", uz: "Dushda issiq suv yo‘q." }, hl: "There's no hot water" },
          { en: "There aren't any towels in the bathroom.", tr: { ru: "В ванной нет полотенец.", uz: "Hammomda sochiq yo‘q." }, hl: "aren't any towels" },
          {
            en: "My room is too noisy. I can't sleep.", tr: { ru: "В моём номере слишком шумно. Я не могу спать.", uz: "Xonam juda shovqinli. Uxlay olmayapman." }, hl: "too noisy",
            note: { en: "too = a problem. Compare: The room is very big. (good!)", ru: "too = проблема. Сравните: The room is very big. — Номер очень большой (это хорошо!).", uz: "too = muammo. Solishtiring: The room is very big. — Xona juda katta (bu yaxshi!)." },
          },
          { en: "The window is broken and it's very cold.", tr: { ru: "Окно разбито, и очень холодно.", uz: "Deraza singan va juda sovuq." }, hl: "is broken" },
          {
            en: "I've lost my key card.", tr: { ru: "Я потерял ключ-карту.", uz: "Kalit-kartamni yo‘qotib qo‘ydim." }, hl: "I've lost",
            note: { en: "Present Perfect: it happened, and it is a problem now.", ru: "Present Perfect: это произошло, и сейчас из-за этого проблема.", uz: "Present Perfect: bu sodir bo‘ldi va hozir muammo." },
          },
          { en: "I can't connect to the Wi-Fi.", tr: { ru: "Я не могу подключиться к Wi-Fi.", uz: "Wi-Fi ga ulana olmayapman." }, hl: "can't connect" },
          { en: "Excuse me, the heating isn't working in room 214.", tr: { ru: "Извините, в номере 214 не работает отопление.", uz: "Kechirasiz, 214-xonada isitish ishlamayapti." }, hl: "isn't working" },
          { en: "Could you send someone to fix it, please?", tr: { ru: "Не могли бы вы прислать кого-нибудь, чтобы починить?", uz: "Uni tuzatish uchun birovni yubora olasizmi?" }, hl: "Could you send someone" },
          { en: "Sorry to bother you, but could I change rooms?", tr: { ru: "Извините за беспокойство, но можно мне поменять номер?", uz: "Bezovta qilganim uchun uzr, xonamni almashtirsam bo‘ladimi?" }, hl: "Sorry to bother you" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "air conditioner", ipa: "/ˈeə kənˌdɪʃ.ən.ə/", pos: "noun", def: { en: "a machine that makes a room cool", ru: "прибор, который охлаждает комнату", uz: "xonani salqinlashtiradigan qurilma" }, tr: { ru: "кондиционер", uz: "konditsioner" }, ex: "It's forty degrees and the air conditioner doesn't work!", exTr: { ru: "Сорок градусов, а кондиционер не работает!", uz: "Qirq daraja issiq, konditsioner esa ishlamayapti!" } },
          { w: "heating", ipa: "/ˈhiː.tɪŋ/", pos: "noun", def: { en: "the system that makes a building warm", ru: "система, которая обогревает здание", uz: "binoni isitadigan tizim" }, tr: { ru: "отопление", uz: "isitish" }, ex: "Can you turn on the heating?", exTr: { ru: "Можешь включить отопление?", uz: "Isitishni yoqib bera olasanmi?" } },
          { w: "work", ipa: "/wɜːk/", pos: "verb", def: { en: "(for machines) to do what it should do", ru: "(о технике) работать, действовать", uz: "(texnika haqida) ishlamoq, ishlab turmoq" }, tr: { ru: "работать (о приборе)", uz: "ishlamoq" }, ex: "My phone doesn't work.", exTr: { ru: "Мой телефон не работает.", uz: "Telefonim ishlamayapti." } },
          { w: "broken", ipa: "/ˈbrəʊ.kən/", pos: "adjective", def: { en: "damaged, in pieces, not working", ru: "повреждённый, разбитый, неисправный", uz: "shikastlangan, singan, ishlamaydigan" }, tr: { ru: "сломанный", uz: "buzilgan, singan" }, ex: "The lift is broken, so we took the stairs.", exTr: { ru: "Лифт сломан, поэтому мы пошли по лестнице.", uz: "Lift buzilgan, shuning uchun zinadan chiqdik." } },
          { w: "noisy", ipa: "/ˈnɔɪ.zi/", pos: "adjective", def: { en: "with a lot of loud sound", ru: "с большим количеством громких звуков", uz: "baland ovozlar ko‘p" }, tr: { ru: "шумный", uz: "shovqinli" }, ex: "Our room is next to the road, so it's noisy.", exTr: { ru: "Наш номер рядом с дорогой, поэтому шумно.", uz: "Xonamiz yo‘l yonida, shuning uchun shovqinli." } },
          { w: "lose", ipa: "/luːz/", pos: "verb", def: { en: "to not have something any more because you can't find it (past: lost)", ru: "перестать иметь что-то, потому что не можешь найти (прош.: lost)", uz: "topa olmay qolib, biror narsadan ayrilmoq (o‘tgan zamon: lost)" }, tr: { ru: "терять", uz: "yo‘qotmoq" }, ex: "Don't lose your passport!", exTr: { ru: "Не потеряй паспорт!", uz: "Pasportingni yo‘qotib qo‘yma!" } },
          { w: "key card", ipa: "/ˈkiː ˌkɑːd/", pos: "noun", def: { en: "a plastic card that opens a hotel room door", ru: "пластиковая карта, которая открывает дверь номера", uz: "mehmonxona xonasi eshigini ochadigan plastik karta" }, tr: { ru: "ключ-карта", uz: "kalit-karta" }, ex: "My key card doesn't open the door.", exTr: { ru: "Моя ключ-карта не открывает дверь.", uz: "Kalit-kartam eshikni ochmayapti." } },
          { w: "towel", ipa: "/ˈtaʊ.əl/", pos: "noun", def: { en: "a piece of cloth you use to dry yourself", ru: "ткань, которой вытираются", uz: "badanni artish uchun mato" }, tr: { ru: "полотенце", uz: "sochiq" }, ex: "Could I have two more towels, please?", exTr: { ru: "Можно мне ещё два полотенца?", uz: "Yana ikkita sochiq bera olasizmi?" } },
          { w: "tap", ipa: "/tæp/", pos: "noun", def: { en: "the thing you turn to get water", ru: "то, что открывают, чтобы пошла вода", uz: "suv chiqishi uchun buraladigan narsa" }, tr: { ru: "кран", uz: "jo‘mrak" }, ex: "The tap in the bathroom is dripping.", exTr: { ru: "Кран в ванной капает.", uz: "Hammomdagi jo‘mrakdan suv tomchilayapti." } },
          { w: "fix", ipa: "/fɪks/", pos: "verb", def: { en: "to make something work again", ru: "сделать так, чтобы снова работало", uz: "qayta ishlaydigan qilmoq" }, tr: { ru: "чинить", uz: "tuzatmoq" }, ex: "Someone will fix the shower this afternoon.", exTr: { ru: "Душ починят сегодня днём.", uz: "Dushni bugun tushdan keyin tuzatishadi." } },
          { w: "lift", ipa: "/lɪft/", pos: "noun", def: { en: "a machine that takes people up and down in a building (US: elevator)", ru: "кабина, которая поднимает людей по этажам (амер.: elevator)", uz: "odamlarni qavatlarga olib chiqadigan qurilma (AQSh: elevator)" }, tr: { ru: "лифт", uz: "lift" }, ex: "The lift isn't working today.", exTr: { ru: "Лифт сегодня не работает.", uz: "Bugun lift ishlamayapti." } },
          { w: "bother", ipa: "/ˈbɒð.ə/", pos: "verb", def: { en: "to make someone stop what they are doing to help you", ru: "беспокоить, отвлекать", uz: "bezovta qilmoq" }, tr: { ru: "беспокоить", uz: "bezovta qilmoq" }, ex: "Sorry to bother you, but I have a problem.", exTr: { ru: "Извините за беспокойство, но у меня проблема.", uz: "Bezovta qilganim uchun uzr, lekin muammom bor." } },
          { w: "change rooms", ipa: "/ˌtʃeɪndʒ ˈruːmz/", pos: "phrase", def: { en: "to move to a different hotel room", ru: "переехать в другой номер", uz: "boshqa xonaga ko‘chmoq" }, tr: { ru: "поменять номер", uz: "xonani almashtirmoq" }, ex: "Could we change rooms, please?", exTr: { ru: "Можно нам поменять номер?", uz: "Xonamizni almashtirsak bo‘ladimi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Receptionist", voice: "m", text: "Good evening. How can I help you?", tr: { ru: "Добрый вечер. Чем могу помочь?", uz: "Xayrli kech. Qanday yordam bera olaman?" } },
          { who: "Olga", voice: "f", text: "Sorry to bother you, but I have a problem with my room. It's room 305.", tr: { ru: "Извините за беспокойство, но у меня проблема с номером. Номер 305.", uz: "Bezovta qilganim uchun uzr, xonamda muammo bor. 305-xona." } },
          { who: "Receptionist", voice: "m", text: "I'm sorry to hear that. What's wrong?", tr: { ru: "Очень жаль. Что случилось?", uz: "Afsus. Nima bo‘ldi?" } },
          { who: "Olga", voice: "f", text: "The air conditioner doesn't work, and the room is too hot. I can't sleep.", tr: { ru: "Кондиционер не работает, и в номере слишком жарко. Я не могу спать.", uz: "Konditsioner ishlamayapti, xona juda issiq. Uxlay olmayapman." } },
          { who: "Receptionist", voice: "m", text: "Oh dear. I'll send someone to look at it right away.", tr: { ru: "Ой. Я сейчас же пришлю кого-нибудь посмотреть.", uz: "Voy. Hozir ko‘rib chiqish uchun odam yuboraman." } },
          { who: "Olga", voice: "f", text: "Thank you. Also, there are no towels in the bathroom.", tr: { ru: "Спасибо. И ещё: в ванной нет полотенец.", uz: "Rahmat. Yana, hammomda sochiq yo‘q." } },
          { who: "Receptionist", voice: "m", text: "I'm so sorry. We'll bring some towels now. And if the air conditioner can't be fixed, you can change rooms.", tr: { ru: "Прошу прощения. Сейчас принесём полотенца. А если кондиционер не получится починить, вы сможете поменять номер.", uz: "Uzr so‘rayman. Hozir sochiq olib chiqamiz. Agar konditsionerni tuzatib bo‘lmasa, xonangizni almashtirishingiz mumkin." } },
          { who: "Olga", voice: "f", text: "That's great. Thanks for your help.", tr: { ru: "Отлично. Спасибо за помощь.", uz: "Zo‘r. Yordamingiz uchun rahmat." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The air conditioner don't work.", right: "The air conditioner doesn't work.",
            why: { en: "The air conditioner = it, so we need doesn't (or isn't working).", ru: "The air conditioner = it, поэтому нужно doesn't (или isn't working).", uz: "The air conditioner = it, shuning uchun doesn't kerak (yoki isn't working)." },
          },
          {
            wrong: "The TV not working.", right: "The TV isn't working. / The TV doesn't work.",
            why: { en: "English needs a verb: isn't working or doesn't work. Russian «Телевизор не работает» has no auxiliary, but English does.", ru: "В английском нужен глагол: isn't working или doesn't work. В русском «не работает» вспомогательного глагола нет, а в английском он обязателен.", uz: "Ingliz tilida fe’l kerak: isn't working yoki doesn't work. O‘zbekchadagi “ishlamayapti” da yordamchi fe’l yo‘q, inglizchada esa u shart." },
          },
          {
            wrong: "There isn't no hot water.", right: "There's no hot water. / There isn't any hot water.",
            why: { en: "Only one negative in English: no OR isn't + any. Russian «нет никакой» uses two negatives — English doesn't.", ru: "В английском только одно отрицание: no ИЛИ isn't + any. В русском «нет никакой» — два отрицания, в английском так нельзя.", uz: "Ingliz tilida faqat bitta inkor: no YOKI isn't + any. Ikkita inkor ishlatib bo‘lmaydi." },
          },
          {
            wrong: "My room is too much noisy.", right: "My room is too noisy.",
            why: { en: "too + adjective, no much: too noisy, too cold. (too much + noun: too much noise.)", ru: "too + прилагательное, без much: too noisy, too cold. (too much + существительное: too much noise.)", uz: "too + sifat, much siz: too noisy, too cold. (too much + ot: too much noise.)" },
          },
          {
            wrong: "I have lost my passport yesterday.", right: "I lost my passport yesterday. / I've lost my passport.",
            why: { en: "With a finished time (yesterday, last night) use the Past Simple. Use I've lost… when you don't say when.", ru: "С законченным временем (yesterday, last night) нужен Past Simple. I've lost… — когда время не называете.", uz: "Tugagan vaqt bilan (yesterday, last night) Past Simple ishlatiladi. I've lost… — vaqt aytilmaganda." },
          },
          {
            wrong: "Repair my shower now!", right: "Could you send someone to fix the shower, please?",
            why: { en: "An order sounds rude. Use Could you…, please?", ru: "Приказ звучит грубо. Используйте Could you…, please?", uz: "Buyruq qo‘pol eshitiladi. Could you…, please? ni ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e1", kind: "mc", instr: CHOOSE,
          prompt: "The shower ___ work.",
          options: ["don't", "doesn't", "isn't", "not"], answer: 1,
          wrong: {
            0: { en: "The shower = it → doesn't.", ru: "The shower = it → doesn't.", uz: "The shower = it → doesn't." },
            2: { en: "isn't goes with working: The shower isn't working.", ru: "isn't сочетается с working: The shower isn't working.", uz: "isn't working bilan keladi: The shower isn't working." },
          },
          hint: { en: "it + ? + work", ru: "it + ? + work", uz: "it + ? + work" },
          why: { en: "The shower doesn't work. (= The shower isn't working.)", ru: "The shower doesn't work. (= The shower isn't working.) — душ не работает.", uz: "The shower doesn't work. (= The shower isn't working.) — dush ishlamayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e2", kind: "match",
          instr: { en: "Match the things in a hotel room with what they do.", ru: "Соедините предметы в номере с их назначением.", uz: "Xonadagi narsalarni vazifasi bilan moslang." },
          pairs: [
            { en: "air conditioner", m: { en: "makes the room cool", ru: "охлаждает комнату", uz: "xonani salqinlashtiradi" } },
            { en: "heating", m: { en: "makes the room warm", ru: "обогревает комнату", uz: "xonani isitadi" } },
            { en: "key card", m: { en: "opens the door", ru: "открывает дверь", uz: "eshikni ochadi" } },
            { en: "towel", m: { en: "you dry yourself with it", ru: "им вытираются", uz: "u bilan artinasiz" } },
            { en: "tap", m: { en: "water comes out of it", ru: "из него течёт вода", uz: "undan suv chiqadi" } },
          ],
          hint: { en: "heat = warm; air conditioner = cool.", ru: "heat — тепло; air conditioner — прохлада.", uz: "heat — issiqlik; air conditioner — salqinlik." },
          why: { en: "air conditioner → cool, heating → warm, key card → door, towel → dry, tap → water.", ru: "кондиционер → прохлада, отопление → тепло, ключ-карта → дверь, полотенце → вытереться, кран → вода.", uz: "konditsioner → salqin, isitish → iliq, kalit-karta → eshik, sochiq → artinish, jo‘mrak → suv." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e3", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "There's ___ hot water in my bathroom.",
          answer: ["no"],
          tr: { ru: "В моей ванной нет горячей воды.", uz: "Hammomimda issiq suv yo‘q." },
          hint: { en: "There's + ? + noun = there isn't any.", ru: "There's + ? + существительное = there isn't any.", uz: "There's + ? + ot = there isn't any." },
          why: { en: "There's no hot water. = There isn't any hot water.", ru: "There's no hot water. = There isn't any hot water. — горячей воды нет.", uz: "There's no hot water. = There isn't any hot water. — issiq suv yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "My room is ___ noisy. I can't sleep at all.",
          answer: ["too"],
          tr: { ru: "В моём номере слишком шумно. Я совсем не могу спать.", uz: "Xonam juda shovqinli. Umuman uxlay olmayapman." },
          hint: { en: "It's a problem → more than OK.", ru: "Это проблема → больше, чем нормально.", uz: "Bu muammo → me’yordan ortiq." },
          why: { en: "too noisy = so noisy that it's a problem.", ru: "too noisy — настолько шумно, что это проблема.", uz: "too noisy — shunchalik shovqinliki, bu muammo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e5", kind: "fill",
          instr: { en: "Write the correct form of lose.", ru: "Напишите правильную форму глагола lose.", uz: "lose fe’lining to‘g‘ri shaklini yozing." },
          prompt: "Excuse me, I've ___ my key card. Can I have a new one?",
          answer: ["lost"],
          tr: { ru: "Извините, я потерял ключ-карту. Можно мне новую?", uz: "Kechirasiz, kalit-kartamni yo‘qotib qo‘ydim. Yangisini bera olasizmi?" },
          hint: { en: "have + third form: lose – lost – lost", ru: "have + третья форма: lose – lost – lost", uz: "have + uchinchi shakl: lose – lost – lost" },
          why: { en: "I've lost (Present Perfect): it happened and it's a problem now.", ru: "I've lost (Present Perfect): это случилось, и сейчас это проблема.", uz: "I've lost (Present Perfect): bu sodir bo‘ldi va hozir muammo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e6", kind: "order", instr: ORDER_Q,
          words: ["Could", "you", "bring", "me", "some", "towels,", "please?"],
          tr: { ru: "Не могли бы вы принести мне полотенца?", uz: "Menga sochiq olib kela olasizmi?" },
          hint: { en: "Could you + verb + me + something, please?", ru: "Could you + глагол + me + что-то, please?", uz: "Could you + fe’l + me + nimadir, please?" },
          why: { en: "Could you bring me some towels, please? — a polite request.", ru: "Could you bring me some towels, please? — вежливая просьба.", uz: "Could you bring me some towels, please? — xushmuomala iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e7", kind: "order", instr: ORDER_Q,
          words: ["What's", "wrong", "with", "your", "room?"],
          tr: { ru: "Что не так с вашим номером?", uz: "Xonangizda nima muammo bor?" },
          hint: { en: "What's wrong + with + …?", ru: "What's wrong + with + …?", uz: "What's wrong + with + …?" },
          why: { en: "What's wrong with your room? — the receptionist asks about the problem.", ru: "What's wrong with your room? — так администратор спрашивает о проблеме.", uz: "What's wrong with your room? — administrator muammo haqida shunday so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e8", kind: "fix", instr: FIX,
          sentence: "The heating don't work in room 214.", at: 2, answer: ["doesn't"],
          hint: { en: "The heating = it.", ru: "The heating = it.", uz: "The heating = it." },
          why: { en: "it → doesn't: The heating doesn't work in room 214.", ru: "it → doesn't: The heating doesn't work in room 214.", uz: "it → doesn't: The heating doesn't work in room 214." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e9", kind: "fix", instr: FIX,
          sentence: "There isn't no soap in the bathroom.", at: 2, answer: ["any"],
          hint: { en: "isn't is already negative.", ru: "isn't — уже отрицание.", uz: "isn't o‘zi inkor." },
          why: { en: "One negative only: There isn't any soap. (or There's no soap.)", ru: "Только одно отрицание: There isn't any soap. (или There's no soap.)", uz: "Faqat bitta inkor: There isn't any soap. (yoki There's no soap.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e10", kind: "mc", instr: CHOOSE,
          prompt: "Your TV doesn't work. What do you say at reception?",
          options: ["Repair my TV!", "My TV. Broken. Do something.", "Excuse me, the TV in room 112 isn't working. Could you send someone to look at it?", "I want new TV now."], answer: 2,
          hint: { en: "Polite start + problem + where + Could you…?", ru: "Вежливое начало + проблема + где + Could you…?", uz: "Xushmuomala boshlanish + muammo + qayerda + Could you…?" },
          why: { en: "The third answer follows the three steps: Excuse me → problem and room → polite request.", ru: "Третий вариант следует трём шагам: Excuse me → проблема и номер → вежливая просьба.", uz: "Uchinchi javob uch qadamga mos: Excuse me → muammo va xona → xushmuomala iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["The window is broken.", "The lift doesn't work.", "My room is too much hot.", "There are no towels in my bathroom.", "The Wi-Fi not working."], answer: [0, 1, 3],
          hint: { en: "Check: too + adjective; every sentence needs a verb.", ru: "Проверьте: too + прилагательное; в каждом предложении нужен глагол.", uz: "Tekshiring: too + sifat; har bir gapda fe’l bo‘lishi kerak." },
          why: { en: "Wrong: too much hot (→ too hot) and The Wi-Fi not working (→ isn't working).", ru: "Ошибки: too much hot (→ too hot) и The Wi-Fi not working (→ isn't working).", uz: "Xatolar: too much hot (→ too hot) va The Wi-Fi not working (→ isn't working)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e12", kind: "mc", instr: CHOOSE,
          prompt: "We love our room! It's ___ big, and the view is beautiful.",
          options: ["too", "very", "too much"], answer: 1,
          wrong: { 0: { en: "too means it's a problem — but they love the room.", ru: "too значит «это проблема», а им номер нравится.", uz: "too — muammo degani, ular esa xonani yoqtirishyapti." } },
          hint: { en: "Is it good or bad?", ru: "Это хорошо или плохо?", uz: "Bu yaxshimi yoki yomonmi?" },
          why: { en: "very = a lot (can be good). too = more than you want (a problem).", ru: "very — очень (может быть хорошо). too — слишком (проблема).", uz: "very — juda (yaxshi bo‘lishi mumkin). too — haddan tashqari (muammo)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e13", kind: "mc", instr: CHOOSE,
          prompt: "Oh no! I ___ my phone. I can't find it anywhere!",
          options: ["lose", "'ve lost", "am losing", "have lose"], answer: 1,
          wrong: { 3: { en: "After have, use the third form: lost.", ru: "После have нужна третья форма: lost.", uz: "have dan keyin uchinchi shakl keladi: lost." } },
          hint: { en: "It happened, and it's a problem now.", ru: "Это случилось, и это проблема сейчас.", uz: "Bu sodir bo‘ldi va hozir muammo." },
          why: { en: "I've lost my phone — Present Perfect, because the result (no phone) is now.", ru: "I've lost my phone — Present Perfect, потому что результат (телефона нет) — сейчас.", uz: "I've lost my phone — Present Perfect, chunki natija (telefon yo‘q) hozir." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e14", kind: "listen", instr: LISTEN,
          say: "Hello, this is room three one four. There's no hot water in the shower, and the TV doesn't work.",
          prompt: "What are the two problems in room 314?",
          options: ["No hot water and the TV doesn't work", "No towels and the TV doesn't work", "No hot water and the room is noisy", "The shower is broken and there's no Wi-Fi"], answer: 0,
          hint: { en: "Listen for There's no… and doesn't work.", ru: "Слушайте There's no… и doesn't work.", uz: "There's no… va doesn't work ni tinglang." },
          why: { en: "There's no hot water in the shower, and the TV doesn't work.", ru: "В душе нет горячей воды, и телевизор не работает.", uz: "Dushda issiq suv yo‘q va televizor ishlamayapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e15", kind: "listen", instr: LISTEN,
          say: "Sorry to bother you. I've lost my key card, and I can't get into my room. It's room two oh five.",
          prompt: "What has the guest lost, and what is the room number?",
          options: ["Passport · 205", "Key card · 205", "Key card · 250", "Phone · 25"], answer: 1,
          wrong: { 2: { en: "two oh five = 2-0-5 = 205. oh means zero.", ru: "two oh five = 2-0-5 = 205. oh значит ноль.", uz: "two oh five = 2-0-5 = 205. oh — nol degani." } },
          hint: { en: "oh = 0", ru: "oh = 0", uz: "oh = 0" },
          why: { en: "I've lost my key card… room two oh five (205).", ru: "I've lost my key card… номер two oh five (205).", uz: "I've lost my key card… two oh five (205)-xona." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-problems-e16", kind: "dict", instr: DICT,
          say: "The air conditioner doesn't work.",
          answer: ["The air conditioner doesn't work.", "The air conditioner does not work."],
          hint: { en: "Five words. it → doesn't.", ru: "Пять слов. it → doesn't.", uz: "Besh so‘z. it → doesn't." },
          why: { en: "The air conditioner doesn't work. — conditioner: c-o-n-d-i-t-i-o-n-e-r.", ru: "The air conditioner doesn't work. — conditioner пишется c-o-n-d-i-t-i-o-n-e-r.", uz: "The air conditioner doesn't work. — conditioner: c-o-n-d-i-t-i-o-n-e-r." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you call reception from your hotel room. Read the Guest's lines aloud. Then change the problems (no Wi-Fi, a broken window, a noisy room…) and do it again.",
          ru: "Ролевая игра: вы звоните на ресепшн из номера. Прочитайте вслух реплики гостя (Guest). Затем замените проблемы (нет Wi-Fi, разбито окно, шумный номер…) и повторите.",
          uz: "Rolli o‘yin: siz xonangizdan qabulxonaga qo‘ng‘iroq qilyapsiz. Mehmon (Guest) gaplarini ovoz chiqarib o‘qing. Keyin muammolarni almashtiring (Wi-Fi yo‘q, deraza singan, xona shovqinli…) va qaytadan bajaring.",
        },
        lines: [
          { who: "Receptionist", voice: "f", text: "Reception. How can I help?", tr: { ru: "Ресепшн. Чем могу помочь?", uz: "Qabulxona. Qanday yordam bera olaman?" } },
          { who: "Guest", voice: "m", text: "Hello, this is room 418. Sorry to bother you, but the heating isn't working.", tr: { ru: "Здравствуйте, это номер 418. Извините за беспокойство, но не работает отопление.", uz: "Assalomu alaykum, bu 418-xona. Bezovta qilganim uchun uzr, isitish ishlamayapti." } },
          { who: "Receptionist", voice: "f", text: "Oh, I'm sorry. Is it very cold?", tr: { ru: "Ой, извините. Очень холодно?", uz: "Voy, uzr. Juda sovuqmi?" } },
          { who: "Guest", voice: "m", text: "Yes, it's too cold to sleep. Could you send someone to fix it?", tr: { ru: "Да, слишком холодно, чтобы спать. Не могли бы вы прислать кого-нибудь починить?", uz: "Ha, uxlab bo‘lmaydigan darajada sovuq. Tuzatish uchun birovni yubora olasizmi?" } },
          { who: "Receptionist", voice: "f", text: "Of course. Someone will come in ten minutes.", tr: { ru: "Конечно. Мастер придёт через десять минут.", uz: "Albatta. O‘n daqiqada usta boradi." } },
          { who: "Guest", voice: "m", text: "Thank you. And could I have an extra blanket, please?", tr: { ru: "Спасибо. И можно мне ещё одно одеяло?", uz: "Rahmat. Yana bitta ko‘rpa bera olasizmi?" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "You are in a hotel and there are two problems in your room. Write a note to reception. Say your room number, describe both problems and ask politely for help.",
          ru: "Вы в гостинице, и в номере две проблемы. Напишите записку на ресепшн: укажите номер комнаты, опишите обе проблемы и вежливо попросите о помощи.",
          uz: "Siz mehmonxonadasiz va xonangizda ikkita muammo bor. Qabulxonaga xat yozing: xona raqamini ayting, ikkala muammoni tasvirlang va xushmuomalalik bilan yordam so‘rang.",
        },
        tips: [
          { en: "Use two different patterns: doesn't work / There's no… / too… / I've lost…", ru: "Используйте две разные модели: doesn't work / There's no… / too… / I've lost…", uz: "Ikki xil qolipdan foydalaning: doesn't work / There's no… / too… / I've lost…" },
          { en: "Ask with Could you…? or Is it possible to…?", ru: "Просите с помощью Could you…? или Is it possible to…?", uz: "Could you…? yoki Is it possible to…? bilan so‘rang." },
          { en: "End with Thank you for your help.", ru: "Закончите фразой Thank you for your help.", uz: "Thank you for your help. bilan yakunlang." },
        ],
        model: "Dear Reception,\nI'm sorry to bother you, but there are two problems in room 507. First, the shower doesn't work, so I can't wash. Second, the room is next to the lift, and it is too noisy at night. Could you send someone to fix the shower? And is it possible to change rooms tomorrow?\nThank you for your help.\nTimur Rakhimov",
        modelTr: {
          ru: "Уважаемый ресепшн! Извините за беспокойство, но в номере 507 две проблемы. Во-первых, не работает душ, и я не могу помыться. Во-вторых, номер рядом с лифтом, и ночью там слишком шумно. Не могли бы вы прислать кого-нибудь починить душ? И можно ли завтра поменять номер? Спасибо за помощь. Тимур Рахимов",
          uz: "Hurmatli qabulxona! Bezovta qilganim uchun uzr, 507-xonada ikkita muammo bor. Birinchidan, dush ishlamayapti, shuning uchun yuvina olmayapman. Ikkinchidan, xona lift yonida va kechasi juda shovqinli. Dushni tuzatish uchun birovni yubora olasizmi? Ertaga xonani almashtirish mumkinmi? Yordamingiz uchun rahmat. Timur Rahimov",
        },
      },
    ],
    quiz: [
      {
        id: "a2-problems-q1", kind: "mc", instr: CHOOSE,
        prompt: "The Wi-Fi in my room ___.",
        options: ["not working", "doesn't work", "don't work", "no work"], answer: 1,
        hint: { en: "it + doesn't + verb", ru: "it + doesn't + глагол", uz: "it + doesn't + fe’l" },
        why: { en: "The Wi-Fi doesn't work. (= isn't working.)", ru: "The Wi-Fi doesn't work. (= isn't working.)", uz: "The Wi-Fi doesn't work. (= isn't working.)" },
      },
      {
        id: "a2-problems-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "There aren't ___ towels in the bathroom.",
        answer: ["any"],
        tr: { ru: "В ванной нет полотенец.", uz: "Hammomda sochiq yo‘q." },
        hint: { en: "aren't + ? + plural noun", ru: "aren't + ? + существительное во мн. ч.", uz: "aren't + ? + ko‘plikdagi ot" },
        why: { en: "There aren't any towels. = There are no towels.", ru: "There aren't any towels. = There are no towels.", uz: "There aren't any towels. = There are no towels." },
      },
      {
        id: "a2-problems-q3", kind: "fix", instr: FIX,
        sentence: "The lift are broken, so we took the stairs.", at: 2, answer: ["is"],
        hint: { en: "The lift = it.", ru: "The lift = it.", uz: "The lift = it." },
        why: { en: "The lift is broken. — one lift → is.", ru: "The lift is broken. — один лифт → is.", uz: "The lift is broken. — bitta lift → is." },
      },
      {
        id: "a2-problems-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which is the most polite?",
        options: ["Give me another room.", "Could I change rooms, please?", "I want change room.", "Change my room!"], answer: 1,
        hint: { en: "Look for Could I… please?", ru: "Ищите Could I… please?", uz: "Could I… please? ni qidiring." },
        why: { en: "Could I change rooms, please? is a polite request. The others are orders.", ru: "Could I change rooms, please? — вежливая просьба. Остальные — приказы.", uz: "Could I change rooms, please? — xushmuomala iltimos. Qolganlari buyruq." },
      },
      {
        id: "a2-problems-q5", kind: "listen", instr: LISTEN,
        say: "Excuse me, my room is too noisy. Is it possible to have a quieter room?",
        prompt: "What does the guest want?",
        options: ["A bigger room", "A quieter room", "A cheaper room", "Some towels"], answer: 1,
        hint: { en: "The problem is noise.", ru: "Проблема — шум.", uz: "Muammo — shovqin." },
        why: { en: "The room is too noisy, so the guest asks for a quieter room.", ru: "В номере слишком шумно, поэтому гость просит номер потише.", uz: "Xona juda shovqinli, shuning uchun mehmon tinchroq xona so‘rayapti." },
      },
    ],
  },
  {
    id: "a2-complaint", level: "a2", unit: "a2-u8", title: "Apologising and simple complaints",
    mins: 15, skills: ["speaking", "listening", "writing"],
    goal: {
      en: "You will be able to say sorry and give bad news politely (I'm sorry…, I'm afraid…), accept an apology, make a simple polite complaint and answer a complaint with an apology and a promise.",
      ru: "Вы сможете извиняться и вежливо сообщать плохие новости (I'm sorry…, I'm afraid…), принимать извинения, вежливо высказывать простую жалобу и отвечать на жалобу извинением и обещанием.",
      uz: "Siz uzr so‘ray olasiz va yomon xabarni xushmuomalalik bilan yetkaza olasiz (I'm sorry…, I'm afraid…), uzrni qabul qila olasiz, oddiy xushmuomala shikoyat qila olasiz hamda shikoyatga uzr va va’da bilan javob bera olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Saying sorry and accepting an apology", ru: "Как извиниться и принять извинения", uz: "Qanday uzr so‘rash va uzrni qabul qilish" },
        body: {
          en: "To apologise, say I'm sorry + what happened: I'm sorry I'm late. I'm sorry about the noise. I'm sorry for being late (for + -ing). Make it stronger with so or really: I'm so sorry! Add a reason if you can: The bus was delayed. To give bad news politely, use I'm afraid…: I'm afraid I can't come tomorrow. I'm afraid the restaurant is full. To accept an apology, say: That's OK. / No problem. / Don't worry about it. / Never mind. Remember: Excuse me is BEFORE you bother someone (to get attention); Sorry is AFTER you did something wrong.",
          ru: "Чтобы извиниться, скажите I'm sorry + что случилось: I'm sorry I'm late. (Извините, что опоздал.) I'm sorry about the noise. (Простите за шум.) I'm sorry for being late (for + -ing). Усилить можно словами so или really: I'm so sorry! По возможности объясните причину: The bus was delayed. Чтобы вежливо сообщить плохую новость, используйте I'm afraid… («боюсь, что…», «к сожалению»): I'm afraid I can't come tomorrow. I'm afraid the restaurant is full. Чтобы принять извинения: That's OK. / No problem. / Don't worry about it. / Never mind. Помните: Excuse me — ДО того, как вы побеспокоите человека (привлечь внимание); Sorry — ПОСЛЕ того, как вы что-то сделали не так.",
          uz: "Uzr so‘rash uchun I'm sorry + nima bo‘lganini ayting: I'm sorry I'm late. (Kechikkanim uchun uzr.) I'm sorry about the noise. (Shovqin uchun uzr.) I'm sorry for being late (for + -ing). Kuchaytirish uchun so yoki really qo‘shing: I'm so sorry! Iloji bo‘lsa, sababini ayting: The bus was delayed. Yomon xabarni xushmuomalalik bilan aytish uchun I'm afraid… («afsuski…») ishlatiladi: I'm afraid I can't come tomorrow. I'm afraid the restaurant is full. Uzrni qabul qilish uchun: That's OK. / No problem. / Don't worry about it. / Never mind. Esda tuting: Excuse me — birovni bezovta qilishdan OLDIN (e’tiborni tortish uchun); Sorry — biror xato qilganingizdan KEYIN.",
        },
        rules: [
          { en: "I'm sorry I'm late. = I'm sorry for being late. (NOT Sorry for I'm late.)", ru: "I'm sorry I'm late. = I'm sorry for being late. (НЕ Sorry for I'm late.)", uz: "I'm sorry I'm late. = I'm sorry for being late. (Sorry for I'm late — XATO.)" },
          { en: "I'm afraid + bad news: I'm afraid we're closed. (= Sorry, but…; it's not about fear!)", ru: "I'm afraid + плохая новость: I'm afraid we're closed. (= «К сожалению…»; страх здесь ни при чём!)", uz: "I'm afraid + yomon xabar: I'm afraid we're closed. (= «Afsuski…»; bu yerda qo‘rquv haqida gap yo‘q!)" },
          { en: "Accepting: That's OK. · No problem. · Don't worry about it. · Never mind. (NOT Nothing.)", ru: "Принять извинения: That's OK. · No problem. · Don't worry about it. · Never mind. (НЕ Nothing — это калька с «ничего».)", uz: "Uzrni qabul qilish: That's OK. · No problem. · Don't worry about it. · Never mind. (Nothing emas — bu “hechqisi yo‘q” ning so‘zma-so‘z tarjimasi.)" },
        ],
        pattern: "I'm (so) sorry + I'm late / about + noun / for + -ing · I'm afraid + bad news",
      },
      {
        t: "explain",
        head: { en: "Making and answering a polite complaint", ru: "Как вежливо пожаловаться и ответить на жалобу", uz: "Xushmuomala shikoyat qilish va unga javob berish" },
        body: {
          en: "A polite complaint has three parts. 1) A soft start: Excuse me… / I'm sorry, but… / I'm afraid there's a problem with… 2) The problem: I ordered the chicken, but this is fish. My soup is cold. I think there's a mistake in the bill. 3) What you want: Could I have another one, please? Could you check the bill? If nothing helps: Could I speak to the manager, please? When you work in a hotel or café, answer a complaint with an apology + an action. Use will ('ll) for a promise or offer you make now: I'm so sorry about that. I'll bring you a new one right away. We'll change your room. Don't say You are wrong or It's not my problem.",
          ru: "Вежливая жалоба состоит из трёх частей. 1) Мягкое начало: Excuse me… / I'm sorry, but… / I'm afraid there's a problem with… 2) Проблема: I ordered the chicken, but this is fish. (Я заказывал курицу, а это рыба.) My soup is cold. I think there's a mistake in the bill. (Кажется, в счёте ошибка.) 3) Чего вы хотите: Could I have another one, please? Could you check the bill? Если ничего не помогает: Could I speak to the manager, please? Если вы работаете в гостинице или кафе, отвечайте на жалобу так: извинение + действие. Для обещания или предложения, которое вы делаете прямо сейчас, используйте will ('ll): I'm so sorry about that. I'll bring you a new one right away. (Сейчас же принесу новый.) We'll change your room. Не говорите You are wrong или It's not my problem.",
          uz: "Xushmuomala shikoyat uch qismdan iborat. 1) Yumshoq boshlanish: Excuse me… / I'm sorry, but… / I'm afraid there's a problem with… 2) Muammo: I ordered the chicken, but this is fish. (Men tovuq buyurgandim, bu esa baliq.) My soup is cold. I think there's a mistake in the bill. (Hisobda xato bor shekilli.) 3) Nima xohlaysiz: Could I have another one, please? Could you check the bill? Hech narsa yordam bermasa: Could I speak to the manager, please? Agar siz mehmonxona yoki kafeda ishlasangiz, shikoyatga uzr + harakat bilan javob bering. Hozir berilayotgan va’da yoki taklif uchun will ('ll) ishlatiladi: I'm so sorry about that. I'll bring you a new one right away. (Hozir yangisini olib kelaman.) We'll change your room. You are wrong yoki It's not my problem demang.",
        },
        rules: [
          { en: "Complaint: soft start + problem + Could I / Could you…?", ru: "Жалоба: мягкое начало + проблема + Could I / Could you…?", uz: "Shikoyat: yumshoq boshlanish + muammo + Could I / Could you…?" },
          { en: "Answer: I'm so sorry (about that). + I'll / We'll + action.", ru: "Ответ: I'm so sorry (about that). + I'll / We'll + действие.", uz: "Javob: I'm so sorry (about that). + I'll / We'll + harakat." },
          { en: "Not: Bring me other soup! → Could I have another soup, please?", ru: "Не: Bring me other soup! → Could I have another soup, please?", uz: "Bring me other soup! emas → Could I have another soup, please?" },
        ],
        pattern: "Excuse me, I'm afraid … Could I …? → I'm so sorry. I'll …",
      },
      {
        t: "examples",
        items: [
          { en: "I'm sorry I'm late. The bus was delayed.", tr: { ru: "Извини, что опоздал. Автобус задержался.", uz: "Kechikkanim uchun uzr. Avtobus kechikdi." }, hl: "I'm sorry I'm late" },
          { en: "I'm so sorry about the noise last night.", tr: { ru: "Простите, пожалуйста, за шум вчера вечером.", uz: "Kecha kechqurungi shovqin uchun juda uzr so‘rayman." }, hl: "sorry about the noise" },
          { en: "Sorry for not calling you back.", tr: { ru: "Прости, что не перезвонил.", uz: "Qayta qo‘ng‘iroq qilmaganim uchun uzr." }, hl: "for not calling" },
          {
            en: "I'm afraid I can't come to the meeting tomorrow.", tr: { ru: "К сожалению, я не смогу прийти на встречу завтра.", uz: "Afsuski, ertaga uchrashuvga kela olmayman." }, hl: "I'm afraid",
            note: { en: "I'm afraid here = “I'm sorry to tell you”, not fear.", ru: "I'm afraid здесь = «к сожалению», а не «я боюсь».", uz: "Bu yerda I'm afraid = «afsuski», «qo‘rqaman» emas." },
          },
          { en: "Don't worry about it. It's not a problem.", tr: { ru: "Не переживай. Ничего страшного.", uz: "Xavotir olma. Hechqisi yo‘q." }, hl: "Don't worry about it" },
          { en: "Never mind. We can try again next week.", tr: { ru: "Ничего. Можем попробовать на следующей неделе.", uz: "Mayli. Keyingi hafta yana urinib ko‘ramiz." }, hl: "Never mind" },
          { en: "Excuse me, I ordered the chicken, but this is fish.", tr: { ru: "Извините, я заказывал курицу, а это рыба.", uz: "Kechirasiz, men tovuq buyurgandim, bu esa baliq." }, hl: "I ordered the chicken, but" },
          { en: "I'm afraid my soup is cold. Could I have another one?", tr: { ru: "Боюсь, мой суп холодный. Можно мне другой?", uz: "Afsuski, sho‘rvam sovuq. Boshqasini bera olasizmi?" }, hl: "Could I have another one" },
          { en: "I think there's a mistake in the bill.", tr: { ru: "Кажется, в счёте ошибка.", uz: "Hisobda xato bor shekilli." }, hl: "a mistake in the bill" },
          {
            en: "I'm so sorry about that. I'll bring you a new one right away.", tr: { ru: "Прошу прощения. Сейчас же принесу вам новый.", uz: "Juda uzr. Hozir sizga yangisini olib kelaman." }, hl: "I'll bring",
            note: { en: "will ('ll) = a promise or offer you decide now.", ru: "will ('ll) = обещание или предложение, решённое прямо сейчас.", uz: "will ('ll) = hozir qaror qilingan va’da yoki taklif." },
          },
          { en: "Could I speak to the manager, please?", tr: { ru: "Можно мне поговорить с менеджером?", uz: "Menejer bilan gaplashsam bo‘ladimi?" }, hl: "speak to the manager" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "apologise", ipa: "/əˈpɒl.ə.dʒaɪz/", pos: "verb", def: { en: "to say sorry", ru: "попросить прощения, извиниться", uz: "uzr so‘ramoq" }, tr: { ru: "извиняться", uz: "uzr so‘ramoq" }, ex: "He apologised for the mistake.", exTr: { ru: "Он извинился за ошибку.", uz: "U xatosi uchun uzr so‘radi." } },
          { w: "apology", ipa: "/əˈpɒl.ə.dʒi/", pos: "noun", def: { en: "words that say sorry", ru: "слова извинения", uz: "uzr so‘zlari" }, tr: { ru: "извинение", uz: "uzr" }, ex: "Please accept our apology.", exTr: { ru: "Пожалуйста, примите наши извинения.", uz: "Iltimos, uzrimizni qabul qiling." } },
          { w: "complain", ipa: "/kəmˈpleɪn/", pos: "verb", def: { en: "to say that something is wrong and you are not happy", ru: "сказать, что что-то не так и вы недовольны", uz: "biror narsa noto‘g‘ri va norozi ekaningizni aytmoq" }, tr: { ru: "жаловаться", uz: "shikoyat qilmoq" }, ex: "We complained about the cold room.", exTr: { ru: "Мы пожаловались на холодный номер.", uz: "Biz sovuq xonadan shikoyat qildik." } },
          { w: "complaint", ipa: "/kəmˈpleɪnt/", pos: "noun", def: { en: "words that say you are not happy with something", ru: "высказанное недовольство", uz: "norozilik bildirish" }, tr: { ru: "жалоба", uz: "shikoyat" }, ex: "I'd like to make a complaint.", exTr: { ru: "Я хотел бы подать жалобу.", uz: "Shikoyat qilmoqchi edim." } },
          { w: "I'm afraid", ipa: "/aɪm əˈfreɪd/", pos: "phrase", def: { en: "a polite way to start bad news", ru: "вежливое начало плохой новости: «к сожалению»", uz: "yomon xabarni xushmuomala boshlash: «afsuski»" }, tr: { ru: "к сожалению, боюсь что", uz: "afsuski" }, ex: "I'm afraid the shop is closed.", exTr: { ru: "К сожалению, магазин закрыт.", uz: "Afsuski, do‘kon yopiq." } },
          { w: "never mind", ipa: "/ˌnev.ə ˈmaɪnd/", pos: "phrase", def: { en: "it's not important, don't worry", ru: "ничего, не важно", uz: "mayli, muhim emas" }, tr: { ru: "ничего страшного", uz: "mayli, hechqisi yo‘q" }, ex: "You forgot the bread? Never mind.", exTr: { ru: "Ты забыл хлеб? Ничего страшного.", uz: "Nonni unutdingmi? Mayli." } },
          { w: "order", ipa: "/ˈɔː.də/", pos: "verb", def: { en: "to ask for food or drink in a café or restaurant", ru: "попросить еду или напиток в кафе или ресторане", uz: "kafe yoki restoranda ovqat yoki ichimlik so‘ramoq" }, tr: { ru: "заказывать", uz: "buyurtma bermoq" }, ex: "I ordered a green tea.", exTr: { ru: "Я заказал зелёный чай.", uz: "Men ko‘k choy buyurdim." } },
          { w: "bill", ipa: "/bɪl/", pos: "noun", def: { en: "the paper that shows how much you must pay in a restaurant", ru: "бумага в ресторане, где написано, сколько платить", uz: "restoranda qancha to‘lash kerakligi yozilgan qog‘oz" }, tr: { ru: "счёт", uz: "hisob" }, ex: "Could we have the bill, please?", exTr: { ru: "Можно нам счёт, пожалуйста?", uz: "Hisobni olib kelasizmi, iltimos?" } },
          { w: "mistake", ipa: "/mɪˈsteɪk/", pos: "noun", def: { en: "something that is wrong", ru: "что-то неправильное", uz: "noto‘g‘ri narsa" }, tr: { ru: "ошибка", uz: "xato" }, ex: "Sorry, it was my mistake.", exTr: { ru: "Извините, это моя ошибка.", uz: "Kechirasiz, bu mening xatoyim." } },
          { w: "manager", ipa: "/ˈmæn.ɪ.dʒə/", pos: "noun", def: { en: "the person in charge of a shop, hotel or restaurant", ru: "человек, который руководит магазином, гостиницей или рестораном", uz: "do‘kon, mehmonxona yoki restoranga mas’ul shaxs" }, tr: { ru: "менеджер, управляющий", uz: "menejer, boshqaruvchi" }, ex: "The manager gave us free dessert.", exTr: { ru: "Управляющий угостил нас бесплатным десертом.", uz: "Menejer bizga bepul shirinlik berdi." } },
          { w: "right away", ipa: "/ˌraɪt əˈweɪ/", pos: "phrase", def: { en: "immediately, now", ru: "сразу же, немедленно", uz: "darhol, hoziroq" }, tr: { ru: "сейчас же", uz: "darhol" }, ex: "I'll fix it right away.", exTr: { ru: "Я сейчас же это исправлю.", uz: "Hoziroq tuzataman." } },
          { w: "refund", ipa: "/ˈriː.fʌnd/", pos: "noun", def: { en: "money that is given back to you", ru: "деньги, которые вам возвращают", uz: "sizga qaytarib beriladigan pul" }, tr: { ru: "возврат денег", uz: "pulni qaytarish" }, ex: "The flight was cancelled, so we got a refund.", exTr: { ru: "Рейс отменили, и нам вернули деньги.", uz: "Reys bekor qilindi, shuning uchun pulimiz qaytarildi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Excuse me. I'm sorry, but I think there's a problem with my order.", tr: { ru: "Извините. Простите, но, кажется, с моим заказом проблема.", uz: "Kechirasiz. Uzr, lekin buyurtmamda muammo bor shekilli." } },
          { who: "Waiter", voice: "m", text: "Oh, I'm sorry. What's the problem?", tr: { ru: "Ой, извините. В чём проблема?", uz: "Voy, uzr. Qanday muammo?" } },
          { who: "Madina", voice: "f", text: "I ordered the lamb kebab, but this is chicken.", tr: { ru: "Я заказывала шашлык из баранины, а это курица.", uz: "Men qo‘y go‘shtidan kabob buyurgandim, bu esa tovuq." } },
          { who: "Waiter", voice: "m", text: "I'm so sorry about that. I'll bring you the lamb kebab right away.", tr: { ru: "Прошу прощения. Сейчас же принесу вам шашлык из баранины.", uz: "Juda uzr. Hozir sizga qo‘y go‘shtidan kabob olib kelaman." } },
          { who: "Madina", voice: "f", text: "Thank you. And I'm afraid this tea is cold. Could I have a hot one, please?", tr: { ru: "Спасибо. И, боюсь, этот чай холодный. Можно мне горячий?", uz: "Rahmat. Afsuski, bu choy ham sovuq. Issig‘ini bera olasizmi?" } },
          { who: "Waiter", voice: "m", text: "Of course. We'll make you a fresh pot. And the tea is free today, to say sorry.", tr: { ru: "Конечно. Мы заварим вам свежий чайник. И чай сегодня бесплатно — в качестве извинения.", uz: "Albatta. Sizga yangi choy damlab beramiz. Uzr sifatida bugun choy bepul." } },
          { who: "Madina", voice: "f", text: "Oh, that's very kind. No problem, these things happen.", tr: { ru: "О, как мило. Ничего страшного, такое бывает.", uz: "Voy, juda yaxshi. Hechqisi yo‘q, bunday bo‘lib turadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Sorry for I'm late.", right: "I'm sorry I'm late. / Sorry for being late.",
            why: { en: "After for we need a noun or -ing: for being late. Or don't use for: I'm sorry I'm late.", ru: "После for нужно существительное или -ing: for being late. Или без for: I'm sorry I'm late.", uz: "for dan keyin ot yoki -ing kerak: for being late. Yoki for siz: I'm sorry I'm late." },
          },
          {
            wrong: "— Sorry! — Nothing.", right: "— Sorry! — That's OK. / No problem.",
            why: { en: "Nothing is a word-for-word translation of «ничего» / “hechqisi yo‘q”. In English say That's OK, No problem or Don't worry.", ru: "Nothing — дословный перевод «ничего». По-английски отвечают That's OK, No problem или Don't worry.", uz: "Nothing — “hechqisi yo‘q” ning so‘zma-so‘z tarjimasi. Inglizchada That's OK, No problem yoki Don't worry deyiladi." },
          },
          {
            wrong: "Excuse me, I broke your cup.", right: "Sorry, I broke your cup.",
            why: { en: "Excuse me is before (to get attention). After a mistake, say Sorry. Russian «извините» covers both, but English doesn't.", ru: "Excuse me — до (привлечь внимание). После ошибки говорят Sorry. Русское «извините» покрывает оба случая, а в английском это разные слова.", uz: "Excuse me — oldin (e’tiborni tortish uchun). Xatodan keyin Sorry deyiladi. O‘zbekchadagi “kechirasiz” ikkalasiga ham ishlatiladi, inglizchada esa ular har xil." },
          },
          {
            wrong: "I'm afraid of I can't come.", right: "I'm afraid I can't come.",
            why: { en: "For bad news: I'm afraid + sentence, no of. (I'm afraid of dogs = fear.)", ru: "Для плохой новости: I'm afraid + предложение, без of. (I'm afraid of dogs — это уже страх.)", uz: "Yomon xabar uchun: I'm afraid + gap, of siz. (I'm afraid of dogs — bu qo‘rquv.)" },
          },
          {
            wrong: "Bring me other soup!", right: "Could I have another soup, please?",
            why: { en: "A complaint is still a request: Could I have…, please? And one more = another, not other.", ru: "Жалоба — всё равно просьба: Could I have…, please? И «ещё один / другой» — another, а не other.", uz: "Shikoyat ham iltimos: Could I have…, please? «Boshqa bitta» — another, other emas." },
          },
          {
            wrong: "I'm sorry. I bring you a new one.", right: "I'm sorry. I'll bring you a new one.",
            why: { en: "For a promise you make now, use will ('ll).", ru: "Для обещания, данного прямо сейчас, нужен will ('ll).", uz: "Hozir berilgan va’da uchun will ('ll) kerak." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e1", kind: "mc", instr: CHOOSE,
          prompt: "Your friend says: “I'm so sorry I'm late!” What is a good answer?",
          options: ["Nothing.", "That's OK, don't worry.", "Yes, you are.", "I'm afraid."], answer: 1,
          wrong: { 0: { en: "Nothing is a translation of «ничего» / “hechqisi yo‘q”. It sounds strange in English.", ru: "Nothing — калька с «ничего». По-английски так не отвечают.", uz: "Nothing — “hechqisi yo‘q” ning tarjimasi. Inglizchada g‘alati eshitiladi." } },
          hint: { en: "Accept the apology kindly.", ru: "Примите извинения доброжелательно.", uz: "Uzrni xushmuomalalik bilan qabul qiling." },
          why: { en: "That's OK, don't worry. — a friendly way to accept an apology.", ru: "That's OK, don't worry. — дружелюбно принять извинения.", uz: "That's OK, don't worry. — uzrni do‘stona qabul qilish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e2", kind: "match",
          instr: { en: "Match the situation with the best phrase.", ru: "Соедините ситуацию с подходящей фразой.", uz: "Vaziyatni eng mos ibora bilan moslang." },
          pairs: [
            { en: "I'm sorry I'm late.", m: { en: "You arrive after the start.", ru: "Вы пришли после начала.", uz: "Boshlanganidan keyin keldingiz." } },
            { en: "I'm afraid I can't come.", m: { en: "You give bad news politely.", ru: "Вы вежливо сообщаете плохую новость.", uz: "Yomon xabarni xushmuomala aytasiz." } },
            { en: "Never mind.", m: { en: "You accept an apology.", ru: "Вы принимаете извинения.", uz: "Uzrni qabul qilasiz." } },
            { en: "We'll change it right away.", m: { en: "You promise to fix a problem.", ru: "Вы обещаете решить проблему.", uz: "Muammoni hal qilishga va’da berasiz." } },
            { en: "Excuse me…", m: { en: "You want a waiter's attention.", ru: "Вы хотите привлечь внимание официанта.", uz: "Ofitsiantning e’tiborini tortmoqchisiz." } },
          ],
          hint: { en: "'ll = a promise; Excuse me = before.", ru: "'ll — обещание; Excuse me — до.", uz: "'ll — va’da; Excuse me — oldin." },
          why: { en: "Each phrase has its own job: apologise, bad news, accept, promise, get attention.", ru: "У каждой фразы своя роль: извиниться, плохая новость, принять извинения, пообещать, привлечь внимание.", uz: "Har bir iboraning o‘z vazifasi bor: uzr so‘rash, yomon xabar, uzrni qabul qilish, va’da, e’tiborni tortish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e3", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'm ___ I can't come to your party on Saturday. I have to work.",
          answer: ["afraid", "sorry"],
          tr: { ru: "К сожалению, я не смогу прийти на твою вечеринку в субботу. Мне нужно работать.", uz: "Afsuski, shanba kungi ziyofatingga kela olmayman. Ishlashim kerak." },
          hint: { en: "A polite start for bad news.", ru: "Вежливое начало плохой новости.", uz: "Yomon xabarning xushmuomala boshlanishi." },
          why: { en: "I'm afraid I can't… or I'm sorry I can't… — both are polite.", ru: "I'm afraid I can't… или I'm sorry I can't… — оба варианта вежливые.", uz: "I'm afraid I can't… yoki I'm sorry I can't… — ikkalasi ham xushmuomala." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "I'm really sorry ___ the noise last night.",
          answer: ["about", "for"],
          tr: { ru: "Мне очень жаль, что вчера вечером было шумно.", uz: "Kecha kechqurungi shovqin uchun chindan uzr so‘rayman." },
          hint: { en: "sorry + preposition + noun", ru: "sorry + предлог + существительное", uz: "sorry + predlog + ot" },
          why: { en: "sorry about / for + noun: sorry about the noise.", ru: "sorry about / for + существительное: sorry about the noise.", uz: "sorry about / for + ot: sorry about the noise." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e5", kind: "fill",
          instr: { en: "Complete the waiter's promise with one word.", ru: "Дополните обещание официанта одним словом.", uz: "Ofitsiant va’dasini bitta so‘z bilan to‘ldiring." },
          prompt: "I'm so sorry. I ___ bring you a hot one right away.",
          answer: ["will"],
          tr: { ru: "Прошу прощения. Я сейчас же принесу вам горячий.", uz: "Juda uzr. Hozir sizga issig‘ini olib kelaman." },
          hint: { en: "A promise you make now.", ru: "Обещание, данное сейчас.", uz: "Hozir berilgan va’da." },
          why: { en: "I will (I'll) bring… — will for promises and offers.", ru: "I will (I'll) bring… — will для обещаний и предложений.", uz: "I will (I'll) bring… — will va’da va takliflar uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e6", kind: "order", instr: ORDER,
          words: ["I", "ordered", "the", "chicken,", "but", "this", "is", "fish."],
          tr: { ru: "Я заказывал курицу, а это рыба.", uz: "Men tovuq buyurgandim, bu esa baliq." },
          hint: { en: "What you ordered + but + what you got.", ru: "Что заказали + but + что принесли.", uz: "Nima buyurdingiz + but + nima keltirildi." },
          why: { en: "I ordered the chicken, but this is fish. — a clear, calm way to explain the problem.", ru: "I ordered the chicken, but this is fish. — ясный и спокойный способ объяснить проблему.", uz: "I ordered the chicken, but this is fish. — muammoni aniq va xotirjam tushuntirish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e7", kind: "order", instr: ORDER_Q,
          words: ["Could", "I", "speak", "to", "the", "manager,", "please?"],
          tr: { ru: "Можно мне поговорить с менеджером, пожалуйста?", uz: "Menejer bilan gaplashsam bo‘ladimi, iltimos?" },
          hint: { en: "Could I + verb + to + person?", ru: "Could I + глагол + to + человек?", uz: "Could I + fe’l + to + shaxs?" },
          why: { en: "Could I speak to the manager, please? — polite, even when you are not happy.", ru: "Could I speak to the manager, please? — вежливо, даже если вы недовольны.", uz: "Could I speak to the manager, please? — norozi bo‘lsangiz ham xushmuomala." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e8", kind: "fix", instr: FIX,
          sentence: "I'm sorry for be late again.", at: 3, answer: ["being"],
          hint: { en: "for + -ing", ru: "for + -ing", uz: "for + -ing" },
          why: { en: "After for, use the -ing form: I'm sorry for being late.", ru: "После for — форма на -ing: I'm sorry for being late.", uz: "for dan keyin -ing shakli: I'm sorry for being late." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e9", kind: "fix", instr: FIX,
          sentence: "Don't worry for it. It's not a problem.", at: 2, answer: ["about"],
          hint: { en: "worry + ?", ru: "worry + ?", uz: "worry + ?" },
          why: { en: "worry about something: Don't worry about it.", ru: "worry about — переживать о чём-то: Don't worry about it.", uz: "worry about — biror narsa haqida xavotirlanmoq: Don't worry about it." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e10", kind: "mc", instr: CHOOSE,
          prompt: "In the bus you step on someone's foot by accident. You say:",
          options: ["Excuse me!", "Sorry!", "Never mind!", "I'm afraid!"], answer: 1,
          wrong: { 0: { en: "Excuse me is BEFORE, to get attention or pass. After a mistake: Sorry.", ru: "Excuse me — ДО, чтобы привлечь внимание или пройти. После ошибки — Sorry.", uz: "Excuse me — OLDIN, e’tiborni tortish yoki o‘tish uchun. Xatodan keyin — Sorry." } },
          hint: { en: "You already did something wrong.", ru: "Вы уже сделали что-то не так.", uz: "Siz allaqachon xato qildingiz." },
          why: { en: "After an accident or mistake we say Sorry!", ru: "После неловкости или ошибки говорят Sorry!", uz: "Noqulay holat yoki xatodan keyin Sorry! deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e11", kind: "mc", instr: CHOOSE,
          prompt: "Your coffee is cold. Which complaint is the best?",
          options: ["This coffee is terrible! You are a bad waiter.", "Excuse me, I'm afraid my coffee is cold. Could I have a hot one, please?", "Cold coffee. Change.", "I want other coffee."], answer: 1,
          hint: { en: "soft start + problem + polite request", ru: "мягкое начало + проблема + вежливая просьба", uz: "yumshoq boshlanish + muammo + xushmuomala iltimos" },
          why: { en: "The second answer has all three parts: Excuse me, I'm afraid… → my coffee is cold → Could I have…?", ru: "Во втором варианте все три части: Excuse me, I'm afraid… → кофе холодный → Could I have…?", uz: "Ikkinchi javobda uchala qism bor: Excuse me, I'm afraid… → qahvam sovuq → Could I have…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "A guest complains. Which answers are good for hotel staff?",
          options: ["I'm so sorry about that.", "Let me check that for you.", "It's not my problem.", "We'll bring you new towels right away.", "You are wrong."], answer: [0, 1, 3],
          hint: { en: "Good answer = apology + action.", ru: "Хороший ответ = извинение + действие.", uz: "Yaxshi javob = uzr + harakat." },
          why: { en: "Apologise (I'm so sorry), help (Let me check…) and promise (We'll…). Never say It's not my problem or You are wrong.", ru: "Извинитесь (I'm so sorry), помогите (Let me check…) и пообещайте (We'll…). Никогда не говорите It's not my problem или You are wrong.", uz: "Uzr so‘rang (I'm so sorry), yordam bering (Let me check…) va va’da bering (We'll…). It's not my problem yoki You are wrong hech qachon demang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e13", kind: "listen", instr: LISTEN,
          say: "Excuse me, I'm afraid there's a mistake in the bill. We had two teas, not three.",
          prompt: "What is the problem?",
          options: ["The tea was cold.", "The bill has one tea too many.", "They didn't get any tea.", "The bill is too small."], answer: 1,
          hint: { en: "two teas, not three", ru: "two teas, not three", uz: "two teas, not three" },
          why: { en: "They had two teas, but the bill says three — one too many.", ru: "Они выпили два чая, а в счёте три — один лишний.", uz: "Ular ikkita choy ichishdi, hisobda esa uchta — bittasi ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e14", kind: "listen", instr: LISTEN,
          say: "I'm so sorry I'm late. My train was delayed by an hour, and my phone battery was dead.",
          prompt: "Why is the speaker late?",
          options: ["She got up late.", "Her train was delayed.", "She missed the bus.", "She lost her phone."], answer: 1,
          wrong: { 3: { en: "Her phone battery was dead — she didn't lose the phone.", ru: "У неё сел телефон, но она его не теряла.", uz: "Telefonining quvvati tugagan, lekin u telefonini yo‘qotmagan." } },
          hint: { en: "Listen for the word delayed.", ru: "Слушайте слово delayed.", uz: "delayed so‘zini tinglang." },
          why: { en: "My train was delayed by an hour — that's the reason.", ru: "Поезд задержался на час — вот причина.", uz: "Poyezdi bir soatga kechikdi — sabab shu." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e15", kind: "dict", instr: DICT,
          say: "I'm sorry I'm late.",
          answer: ["I'm sorry I'm late.", "I am sorry I am late.", "I'm sorry I am late.", "I am sorry I'm late."],
          hint: { en: "Four words.", ru: "Четыре слова.", uz: "To‘rt so‘z." },
          why: { en: "I'm sorry I'm late. — no for here.", ru: "I'm sorry I'm late. — здесь без for.", uz: "I'm sorry I'm late. — bu yerda for yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-complaint-e16", kind: "dict", instr: DICT,
          say: "Don't worry about it.",
          answer: ["Don't worry about it.", "Do not worry about it."],
          hint: { en: "Four words. A way to accept an apology.", ru: "Четыре слова. Способ принять извинения.", uz: "To‘rt so‘z. Uzrni qabul qilish usuli." },
          why: { en: "Don't worry about it. — worry about, not worry for.", ru: "Don't worry about it. — worry about, а не worry for.", uz: "Don't worry about it. — worry about, worry for emas." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are a customer in a café. Read the Customer's lines aloud. Then try with other problems: the wrong drink, a dirty glass, a mistake in the bill.",
          ru: "Ролевая игра: вы посетитель кафе. Прочитайте вслух реплики посетителя (Customer). Затем попробуйте с другими проблемами: не тот напиток, грязный стакан, ошибка в счёте.",
          uz: "Rolli o‘yin: siz kafedagi mijozsiz. Mijoz (Customer) gaplarini ovoz chiqarib o‘qing. Keyin boshqa muammolar bilan urinib ko‘ring: noto‘g‘ri ichimlik, iflos stakan, hisobdagi xato.",
        },
        lines: [
          { who: "Customer", voice: "m", text: "Excuse me. I'm sorry, but I think there's a mistake.", tr: { ru: "Извините. Простите, но, кажется, тут ошибка.", uz: "Kechirasiz. Uzr, lekin bu yerda xato bor shekilli." } },
          { who: "Waitress", voice: "f", text: "Oh! What's the problem?", tr: { ru: "Ой! В чём дело?", uz: "Voy! Nima muammo?" } },
          { who: "Customer", voice: "m", text: "I ordered a vegetable soup, but this is chicken soup. I don't eat meat.", tr: { ru: "Я заказывал овощной суп, а это куриный. Я не ем мясо.", uz: "Men sabzavotli sho‘rva buyurgandim, bu esa tovuq sho‘rvasi. Men go‘sht yemayman." } },
          { who: "Waitress", voice: "f", text: "I'm so sorry about that. I'll bring you a vegetable soup right away.", tr: { ru: "Прошу прощения. Сейчас же принесу вам овощной суп.", uz: "Juda uzr. Hozir sizga sabzavotli sho‘rva olib kelaman." } },
          { who: "Customer", voice: "m", text: "Thank you. No problem, it happens.", tr: { ru: "Спасибо. Ничего страшного, бывает.", uz: "Rahmat. Hechqisi yo‘q, bo‘lib turadi." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a short, polite email of complaint to a hotel after your stay. Say when you stayed, describe one or two problems, and say what you would like (an apology, a refund, a discount next time).",
          ru: "Напишите короткое вежливое письмо-жалобу в гостиницу после проживания. Укажите, когда вы там жили, опишите одну-две проблемы и напишите, чего бы вы хотели (извинений, возврата денег, скидки в следующий раз).",
          uz: "Mehmonxonada qolganingizdan keyin unga qisqa, xushmuomala shikoyat xati yozing. Qachon qolganingizni ayting, bir-ikkita muammoni tasvirlang va nima xohlashingizni yozing (uzr, pulni qaytarish, keyingi safar chegirma).",
        },
        tips: [
          { en: "Start softly: I'm afraid I have to complain about…", ru: "Начните мягко: I'm afraid I have to complain about…", uz: "Yumshoq boshlang: I'm afraid I have to complain about…" },
          { en: "Use the Past Simple for your stay: the shower didn't work, the room was too noisy.", ru: "О проживании пишите в Past Simple: the shower didn't work, the room was too noisy.", uz: "Qolganingiz haqida Past Simple da yozing: the shower didn't work, the room was too noisy." },
          { en: "Finish with a polite request: Could you…? I hope to hear from you soon.", ru: "Закончите вежливой просьбой: Could you…? I hope to hear from you soon.", uz: "Xushmuomala iltimos bilan yakunlang: Could you…? I hope to hear from you soon." },
        ],
        model: "Dear Manager,\nI stayed at your hotel from 3 to 5 March, in room 210. I'm afraid I have to complain about two problems. First, the heating didn't work, so the room was too cold at night. I told reception, but nobody came to fix it. Second, there was a mistake in my bill: I paid for breakfast, but it was included. Could you check this and give me a refund, please?\nI hope to hear from you soon.\nBest regards,\nAnna Ivanova",
        modelTr: {
          ru: "Уважаемый управляющий! Я жила в вашей гостинице с 3 по 5 марта, в номере 210. К сожалению, я вынуждена пожаловаться на две проблемы. Во-первых, не работало отопление, поэтому ночью в номере было слишком холодно. Я сообщила на ресепшн, но никто не пришёл починить. Во-вторых, в счёте была ошибка: я заплатила за завтрак, хотя он был включён. Не могли бы вы проверить это и вернуть мне деньги? Надеюсь на скорый ответ. С уважением, Анна Иванова",
          uz: "Hurmatli menejer! Men mehmonxonangizda 3-martdan 5-martgacha 210-xonada qoldim. Afsuski, ikkita muammo yuzasidan shikoyat qilishim kerak. Birinchidan, isitish ishlamadi, shuning uchun kechasi xona juda sovuq edi. Qabulxonaga aytdim, lekin hech kim tuzatishga kelmadi. Ikkinchidan, hisobimda xato bor edi: nonushta narxga kiritilgan bo‘lsa ham, men uning uchun to‘ladim. Buni tekshirib, pulimni qaytarib bera olasizmi? Tez orada javobingizni kutaman. Hurmat bilan, Anna Ivanova",
        },
      },
    ],
    quiz: [
      {
        id: "a2-complaint-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Sorry for I'm late.", "I'm sorry for late.", "I'm sorry I'm late.", "I'm sorry of being late."], answer: 2,
        hint: { en: "No for before I'm.", ru: "Перед I'm не нужен for.", uz: "I'm oldidan for kerak emas." },
        why: { en: "I'm sorry I'm late. (or I'm sorry for being late.)", ru: "I'm sorry I'm late. (или I'm sorry for being late.)", uz: "I'm sorry I'm late. (yoki I'm sorry for being late.)" },
      },
      {
        id: "a2-complaint-q2", kind: "mc", instr: CHOOSE,
        prompt: "“I'm afraid the restaurant is fully booked tonight.” The speaker is …",
        options: ["scared of the restaurant", "giving bad news politely", "making a complaint", "accepting an apology"], answer: 1,
        hint: { en: "I'm afraid + bad news", ru: "I'm afraid + плохая новость", uz: "I'm afraid + yomon xabar" },
        why: { en: "Here I'm afraid = I'm sorry to tell you. It's not about fear.", ru: "Здесь I'm afraid = «к сожалению». Страх тут ни при чём.", uz: "Bu yerda I'm afraid = «afsuski». Qo‘rquvga aloqasi yo‘q." },
      },
      {
        id: "a2-complaint-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "— I'm sorry, I forgot your book. — Never ___. Bring it tomorrow.",
        answer: ["mind"],
        tr: { ru: "— Прости, я забыл твою книгу. — Ничего страшного. Принеси завтра.", uz: "— Kechir, kitobingni unutibman. — Mayli. Ertaga olib kel." },
        hint: { en: "Never ___ = it's not important.", ru: "Never ___ = это не важно.", uz: "Never ___ = muhim emas." },
        why: { en: "Never mind = it doesn't matter, don't worry.", ru: "Never mind — ничего страшного, не переживай.", uz: "Never mind — hechqisi yo‘q, xavotir olma." },
      },
      {
        id: "a2-complaint-q4", kind: "order", instr: ORDER_Q,
        words: ["What's", "the", "problem", "with", "your", "order?"],
        tr: { ru: "Что не так с вашим заказом?", uz: "Buyurtmangizda qanday muammo bor?" },
        hint: { en: "What's the problem + with + …?", ru: "What's the problem + with + …?", uz: "What's the problem + with + …?" },
        why: { en: "What's the problem with your order? — a waiter asks this before apologising and helping.", ru: "What's the problem with your order? — так официант спрашивает, прежде чем извиниться и помочь.", uz: "What's the problem with your order? — ofitsiant uzr so‘rab yordam berishdan oldin shunday so‘raydi." },
      },
      {
        id: "a2-complaint-q5", kind: "listen", instr: LISTEN,
        say: "Excuse me, I'm afraid this glass is dirty. Could I have a clean one, please?",
        prompt: "What does the customer want?",
        options: ["The bill", "A clean glass", "A different drink", "To speak to the manager"], answer: 1,
        hint: { en: "The problem is with the glass.", ru: "Проблема со стаканом.", uz: "Muammo stakanda." },
        why: { en: "The glass is dirty, so she asks for a clean one.", ru: "Стакан грязный, поэтому посетитель просит чистый.", uz: "Stakan iflos, shuning uchun mijoz tozasini so‘rayapti." },
      },
    ],
  },
];
