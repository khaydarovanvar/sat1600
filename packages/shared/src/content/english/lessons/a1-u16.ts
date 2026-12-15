/* English Academy · unit a1-u16 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const MATCH: L3 = { en: "Match the two parts.", ru: "Соедините пары.", uz: "Juftliklarni moslang." };
const CHOOSE_SENT: L3 = { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." };
const READ_Q: L3 = { en: "Read the text again and choose the answer.", ru: "Прочитайте текст ещё раз и выберите ответ.", uz: "Matnni yana o‘qing va javobni tanlang." };
const READ_FILL: L3 = { en: "Find the answer in the text and write it.", ru: "Найдите ответ в тексте и впишите его.", uz: "Javobni matndan toping va yozing." };
const REPLY: L3 = { en: "Choose the best reply.", ru: "Выберите лучший ответ.", uz: "Eng mos javobni tanlang." };

export const LESSONS: ELesson[] = [
  {
    id: "a1-hotel", level: "a1", unit: "a1-u16", title: "Hotel check-in",
    mins: 15, skills: ["speaking", "vocabulary", "listening"],
    goal: {
      en: "You will be able to check in at a hotel: say you have a reservation, ask for a single or double room, give your passport and ask about breakfast, the Wi-Fi and checkout.",
      ru: "Вы сможете заселиться в гостиницу: сказать, что у вас есть бронь, попросить одноместный или двухместный номер, отдать паспорт и спросить о завтраке, Wi-Fi и времени выезда.",
      uz: "Siz mehmonxonaga joylasha olasiz: bron qilganingizni aytish, bir yoki ikki kishilik xona so‘rash, pasportingizni berish hamda nonushta, Wi-Fi va chiqib ketish vaqti haqida so‘rashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "At reception: checking in", ru: "На ресепшене: заселение", uz: "Qabulxonada: joylashish" },
        body: {
          en: "At the hotel desk (reception) say hello, say that you have a reservation and give your name. Reservation and booking mean the same thing. The receptionist usually asks three things: what room you need, how many nights you stay, and your passport. When you give something to a person, say Here you are.",
          ru: "У стойки гостиницы (reception) поздоровайтесь, скажите, что у вас есть бронь, и назовите имя. Reservation и booking значат одно и то же — «бронь». Администратор обычно спрашивает три вещи: какой номер нужен, на сколько ночей и ваш паспорт. Когда вы что-то протягиваете человеку, говорите Here you are — «Вот, пожалуйста».",
          uz: "Mehmonxona peshtaxtasida (reception) salomlashing, bron qilganingizni ayting va ismingizni ayting. Reservation va booking bir xil ma’noda — «bron». Qabul xodimi odatda uch narsani so‘raydi: qanday xona kerak, necha kecha qolasiz va pasportingiz. Kimgadir biror narsa uzatayotganda Here you are — «Mana, marhamat» deyiladi.",
        },
        rules: [
          { en: "Good evening. I have a reservation. My name is Aziz Karimov.", ru: "Good evening. I have a reservation. My name is Aziz Karimov. — Добрый вечер. У меня бронь. Меня зовут Азиз Каримов.", uz: "Good evening. I have a reservation. My name is Aziz Karimov. — Xayrli kech. Men bron qilganman. Ismim Aziz Karimov." },
          { en: "a single room = for one person · a double room = for two people, one big bed · a twin room = two beds.", ru: "a single room — одноместный номер · a double room — двухместный с одной большой кроватью · a twin room — с двумя кроватями.", uz: "a single room — bir kishilik xona · a double room — ikki kishilik, bitta katta karavot · a twin room — ikkita karavotli xona." },
          { en: "How long? Use for: for one night, for three nights. NOT on three nights.", ru: "На сколько? Используйте for: for one night, for three nights. НЕ on three nights (русское «на» здесь — for).", uz: "Qancha muddatga? for ishlatiladi: for one night, for three nights. on three nights — XATO." },
          { en: "Can I see your passport, please? — Here you are.", ru: "Can I see your passport, please? — Here you are. (Вот, пожалуйста.)", uz: "Can I see your passport, please? — Here you are. (Mana, marhamat.)" },
        ],
        pattern: "I have a reservation · I'd like a single / double room · for + number + nights",
      },
      {
        t: "explain",
        head: { en: "Asking questions at the hotel", ru: "Вопросы в гостинице", uz: "Mehmonxonada savol berish" },
        body: {
          en: "After check-in you often have questions. Use What time is…? for times, What's…? for information, Where is…? for places and Is there…? to ask if something exists. To ask for something, say Can I have…, please? Do not say Give me… or I want… to a receptionist: it sounds rude in English.",
          ru: "После заселения обычно возникают вопросы. What time is…? — о времени, What's…? — об информации, Where is…? — о месте, Is there…? — есть ли что-то. Чтобы что-то попросить, говорите Can I have…, please? Не говорите администратору Give me… или I want…: по-английски это звучит грубо.",
          uz: "Joylashgandan keyin odatda savollar paydo bo‘ladi. What time is…? — vaqt haqida, What's…? — ma’lumot haqida, Where is…? — joy haqida, Is there…? — biror narsa bor-yo‘qligi haqida. Biror narsa so‘rash uchun Can I have…, please? deyiladi. Qabul xodimiga Give me… yoki I want… demang: ingliz tilida bu qo‘pol eshitiladi.",
        },
        rules: [
          { en: "What time is breakfast? — From seven to ten.", ru: "What time is breakfast? — From seven to ten. (Во сколько завтрак? — С семи до десяти.)", uz: "What time is breakfast? — From seven to ten. (Nonushta soat nechada? — Yettidan o‘ngacha.)" },
          { en: "What's the Wi-Fi password? · What time is checkout? — At twelve o'clock.", ru: "What's the Wi-Fi password? (Какой пароль от Wi-Fi?) · What time is checkout? — At twelve o'clock. (Во сколько выезд? — В двенадцать.)", uz: "What's the Wi-Fi password? (Wi-Fi paroli qanday?) · What time is checkout? — At twelve o'clock. (Chiqib ketish soat nechada? — O‘n ikkida.)" },
          { en: "Is there a lift? — Yes, there is. / No, there isn't.", ru: "Is there a lift? — Yes, there is. / No, there isn't. (Есть ли лифт?)", uz: "Is there a lift? — Yes, there is. / No, there isn't. (Lift bormi?)" },
          { en: "Polite: Can I have a towel, please? Rude: Give me a towel.", ru: "Вежливо: Can I have a towel, please? Грубо: Give me a towel.", uz: "Xushmuomala: Can I have a towel, please? Qo‘pol: Give me a towel." },
          { en: "Floors: on the first floor, on the fourth floor — use on + first, second, third…", ru: "Этажи: on the first floor, on the fourth floor — on + порядковое числительное.", uz: "Qavatlar: on the first floor, on the fourth floor — on + tartib son." },
        ],
        pattern: "What time is…? · Where is…? · Is there…? · Can I have…, please?",
      },
      {
        t: "examples",
        items: [
          { en: "Good evening. I have a reservation for two nights.", tr: { ru: "Добрый вечер. У меня бронь на две ночи.", uz: "Xayrli kech. Men ikki kechaga bron qilganman." }, hl: "I have a reservation" },
          { en: "My name is Madina Yusupova.", tr: { ru: "Меня зовут Мадина Юсупова.", uz: "Ismim Madina Yusupova." }, hl: "My name is" },
          {
            en: "I'd like a double room, please.", tr: { ru: "Я бы хотела двухместный номер, пожалуйста.", uz: "Menga ikki kishilik xona kerak edi, iltimos." }, hl: "a double room",
            note: { en: "I'd like = I would like. It is more polite than I want.", ru: "I'd like = I would like. Это вежливее, чем I want.", uz: "I'd like = I would like. Bu I want dan xushmuomalaroq." },
          },
          { en: "We need a single room for three nights.", tr: { ru: "Нам нужен одноместный номер на три ночи.", uz: "Bizga uch kechaga bir kishilik xona kerak." }, hl: "for three nights" },
          {
            en: "Can I see your passport, please? — Here you are.", tr: { ru: "Можно ваш паспорт, пожалуйста? — Вот, пожалуйста.", uz: "Pasportingizni ko‘rsam bo‘ladimi? — Mana, marhamat." }, hl: "Here you are",
            note: { en: "Say Here you are when you give something to someone.", ru: "Here you are говорят, когда что-то протягивают.", uz: "Here you are biror narsani uzatganda aytiladi." },
          },
          { en: "Here is your key card. Your room is on the fourth floor.", tr: { ru: "Вот ваша ключ-карта. Ваш номер на четвёртом этаже.", uz: "Mana kalit kartangiz. Xonangiz to‘rtinchi qavatda." }, hl: "on the fourth floor" },
          { en: "What time is breakfast?", tr: { ru: "Во сколько завтрак?", uz: "Nonushta soat nechada?" }, hl: "What time is" },
          { en: "What's the Wi-Fi password?", tr: { ru: "Какой пароль от Wi-Fi?", uz: "Wi-Fi paroli qanday?" }, hl: "Wi-Fi password" },
          { en: "Checkout is at twelve o'clock.", tr: { ru: "Выезд в двенадцать часов.", uz: "Chiqib ketish soat o‘n ikkida." }, hl: "Checkout" },
          { en: "Is there a lift in the hotel? — Yes, there is.", tr: { ru: "В гостинице есть лифт? — Да, есть.", uz: "Mehmonxonada lift bormi? — Ha, bor." }, hl: "Is there" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "reservation", ipa: "/ˌrez.əˈveɪ.ʃən/", pos: "noun", def: { en: "a room or table you ask for before you come", ru: "номер или столик, заказанный заранее", uz: "oldindan buyurtma qilingan xona yoki stol" }, tr: { ru: "бронь", uz: "bron" }, ex: "I have a reservation for Friday.", exTr: { ru: "У меня бронь на пятницу.", uz: "Mening jumaga bronim bor." } },
          { w: "booking", ipa: "/ˈbʊk.ɪŋ/", pos: "noun", def: { en: "the same as a reservation", ru: "то же, что reservation", uz: "reservation bilan bir xil" }, tr: { ru: "бронирование", uz: "bron qilish" }, ex: "We made a booking online.", exTr: { ru: "Мы забронировали онлайн.", uz: "Biz internet orqali bron qildik." } },
          { w: "reception", ipa: "/rɪˈsep.ʃən/", pos: "noun", def: { en: "the desk near the hotel door where you check in", ru: "стойка у входа в гостиницу, где заселяют", uz: "mehmonxona kirish joyidagi ro‘yxatdan o‘tish peshtaxtasi" }, tr: { ru: "стойка регистрации", uz: "qabulxona" }, ex: "Please leave your key at reception.", exTr: { ru: "Пожалуйста, оставьте ключ на ресепшене.", uz: "Iltimos, kalitni qabulxonada qoldiring." } },
          { w: "single room", ipa: "/ˌsɪŋ.ɡəl ˈruːm/", pos: "phrase", def: { en: "a hotel room for one person", ru: "номер для одного человека", uz: "bir kishi uchun xona" }, tr: { ru: "одноместный номер", uz: "bir kishilik xona" }, ex: "A single room is cheaper.", exTr: { ru: "Одноместный номер дешевле.", uz: "Bir kishilik xona arzonroq." } },
          { w: "double room", ipa: "/ˌdʌb.əl ˈruːm/", pos: "phrase", def: { en: "a hotel room for two people with one big bed", ru: "номер для двоих с одной большой кроватью", uz: "bitta katta karavotli ikki kishilik xona" }, tr: { ru: "двухместный номер", uz: "ikki kishilik xona" }, ex: "We'd like a double room, please.", exTr: { ru: "Нам двухместный номер, пожалуйста.", uz: "Bizga ikki kishilik xona kerak, iltimos." } },
          { w: "night", ipa: "/naɪt/", pos: "noun", def: { en: "a hotel counts your stay in nights", ru: "гостиница считает проживание по ночам", uz: "mehmonxona turishni kechalar bilan hisoblaydi" }, tr: { ru: "ночь", uz: "kecha, tun" }, ex: "It's $50 a night.", exTr: { ru: "Это 50 долларов за ночь.", uz: "Bir kechasi 50 dollar." } },
          { w: "passport", ipa: "/ˈpɑːs.pɔːt/", pos: "noun", def: { en: "the small book with your photo that you need to travel", ru: "документ с фото для поездок", uz: "sayohat uchun kerak bo‘ladigan suratli hujjat" }, tr: { ru: "паспорт", uz: "pasport" }, ex: "Can I see your passport, please?", exTr: { ru: "Можно ваш паспорт?", uz: "Pasportingizni ko‘rsam bo‘ladimi?" } },
          { w: "key card", ipa: "/ˈkiː kɑːd/", pos: "noun", def: { en: "a plastic card that opens your room door", ru: "пластиковая карта, которая открывает дверь номера", uz: "xona eshigini ochadigan plastik karta" }, tr: { ru: "ключ-карта", uz: "kalit karta" }, ex: "My key card doesn't work.", exTr: { ru: "Моя ключ-карта не работает.", uz: "Kalit kartam ishlamayapti." } },
          { w: "breakfast", ipa: "/ˈbrek.fəst/", pos: "noun", def: { en: "the first meal of the day", ru: "первая еда за день", uz: "kunning birinchi ovqati" }, tr: { ru: "завтрак", uz: "nonushta" }, ex: "Breakfast is in the restaurant.", exTr: { ru: "Завтрак в ресторане.", uz: "Nonushta restoranda." } },
          { w: "password", ipa: "/ˈpɑːs.wɜːd/", pos: "noun", def: { en: "secret letters and numbers for the Wi-Fi or a phone", ru: "секретные буквы и цифры для Wi-Fi или телефона", uz: "Wi-Fi yoki telefon uchun maxfiy harf va raqamlar" }, tr: { ru: "пароль", uz: "parol" }, ex: "The Wi-Fi password is on your key card.", exTr: { ru: "Пароль от Wi-Fi на вашей ключ-карте.", uz: "Wi-Fi paroli kalit kartangizda yozilgan." } },
          { w: "checkout", ipa: "/ˈtʃek.aʊt/", pos: "noun", def: { en: "the time when you must leave your hotel room", ru: "время, когда нужно освободить номер", uz: "mehmonxona xonasini bo‘shatish vaqti" }, tr: { ru: "выезд", uz: "chiqib ketish" }, ex: "Checkout is at noon.", exTr: { ru: "Выезд в полдень.", uz: "Chiqib ketish tushda." } },
          { w: "floor", ipa: "/flɔː/", pos: "noun", def: { en: "one level of a building", ru: "уровень здания", uz: "binoning bir qavati" }, tr: { ru: "этаж", uz: "qavat" }, ex: "The gym is on the second floor.", exTr: { ru: "Спортзал на втором этаже.", uz: "Sport zali ikkinchi qavatda." } },
          { w: "lift", ipa: "/lɪft/", pos: "noun", def: { en: "a machine that takes people up and down in a building (US: elevator)", ru: "машина, которая поднимает людей по этажам (в США — elevator)", uz: "odamlarni qavatlarga olib chiqadigan moslama (AQShda — elevator)" }, tr: { ru: "лифт", uz: "lift" }, ex: "The lift is on the left.", exTr: { ru: "Лифт слева.", uz: "Lift chap tomonda." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Receptionist", voice: "f", text: "Good afternoon! Welcome to the Registan Hotel. How can I help you?", tr: { ru: "Добрый день! Добро пожаловать в гостиницу «Регистан». Чем могу помочь?", uz: "Xayrli kun! «Registon» mehmonxonasiga xush kelibsiz. Qanday yordam bera olaman?" } },
          { who: "Timur", voice: "m", text: "Hello. I have a reservation. My name is Timur Rakhimov.", tr: { ru: "Здравствуйте. У меня бронь. Меня зовут Тимур Рахимов.", uz: "Assalomu alaykum. Men bron qilganman. Ismim Temur Rahimov." } },
          { who: "Receptionist", voice: "f", text: "Yes, a single room for three nights. Can I see your passport, please?", tr: { ru: "Да, одноместный номер на три ночи. Можно ваш паспорт, пожалуйста?", uz: "Ha, uch kechaga bir kishilik xona. Pasportingizni ko‘rsam bo‘ladimi?" } },
          { who: "Timur", voice: "m", text: "Here you are.", tr: { ru: "Вот, пожалуйста.", uz: "Mana, marhamat." } },
          { who: "Receptionist", voice: "f", text: "Thank you. Here is your key card. Your room is 405, on the fourth floor.", tr: { ru: "Спасибо. Вот ваша ключ-карта. Ваш номер 405, на четвёртом этаже.", uz: "Rahmat. Mana kalit kartangiz. Xonangiz 405, to‘rtinchi qavatda." } },
          { who: "Timur", voice: "m", text: "Thanks. What time is breakfast?", tr: { ru: "Спасибо. Во сколько завтрак?", uz: "Rahmat. Nonushta soat nechada?" } },
          { who: "Receptionist", voice: "f", text: "From seven to ten, in the restaurant on the first floor.", tr: { ru: "С семи до десяти, в ресторане на первом этаже.", uz: "Yettidan o‘ngacha, birinchi qavatdagi restoranda." } },
          { who: "Timur", voice: "m", text: "And what's the Wi-Fi password?", tr: { ru: "А какой пароль от Wi-Fi?", uz: "Wi-Fi paroli qanday?" } },
          { who: "Receptionist", voice: "f", text: "It's on the back of your key card.", tr: { ru: "Он на обратной стороне ключ-карты.", uz: "U kalit kartangizning orqa tomonida yozilgan." } },
          { who: "Timur", voice: "m", text: "Great. What time is checkout?", tr: { ru: "Отлично. Во сколько выезд?", uz: "Zo‘r. Chiqib ketish soat nechada?" } },
          { who: "Receptionist", voice: "f", text: "At twelve o'clock. Enjoy your stay in Samarkand!", tr: { ru: "В двенадцать часов. Приятного отдыха в Самарканде!", uz: "Soat o‘n ikkida. Samarqandda yaxshi dam oling!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have reservation.", right: "I have a reservation.",
            why: { en: "reservation is a countable noun, so it needs a: a reservation, a room, a key card.", ru: "reservation — исчисляемое существительное, ему нужен артикль a: a reservation, a room, a key card.", uz: "reservation — sanaladigan ot, unga a artikli kerak: a reservation, a room, a key card." },
          },
          {
            wrong: "We need a room on three nights.", right: "We need a room for three nights.",
            why: { en: "For a length of time use for. Russian «на три ночи» and Uzbek «uch kechaga» become for three nights.", ru: "Для срока используем for. «На три ночи» = for three nights, не on.", uz: "Muddat uchun for ishlatiladi. «Uch kechaga» = for three nights, on emas." },
          },
          {
            wrong: "What time breakfast is?", right: "What time is breakfast?",
            why: { en: "In a question, is comes before the subject: What time is breakfast?", ru: "В вопросе is стоит перед подлежащим: What time is breakfast?", uz: "So‘roq gapda is egadan oldin keladi: What time is breakfast?" },
          },
          {
            wrong: "Give me the key.", right: "Can I have the key, please?",
            why: { en: "Give me… sounds rude to a receptionist. Ask with Can I have…, please?", ru: "Give me… звучит грубо. Просите вежливо: Can I have…, please?", uz: "Give me… qo‘pol eshitiladi. Xushmuomala so‘rang: Can I have…, please?" },
          },
          {
            wrong: "My room is in the four floor.", right: "My room is on the fourth floor.",
            why: { en: "Floors take on and an ordinal number: on the fourth floor.", ru: "С этажами — on и порядковое числительное: on the fourth floor.", uz: "Qavat bilan on va tartib son ishlatiladi: on the fourth floor." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e1", kind: "mc", instr: CHOOSE,
          prompt: "You travel alone. Which room do you need?",
          options: ["a single room", "a double room", "a twin room"], answer: 0,
          wrong: {
            1: { en: "A double room is for two people.", ru: "Двухместный номер — для двоих.", uz: "Ikki kishilik xona ikki kishi uchun." },
            2: { en: "A twin room has two beds — for two people.", ru: "В twin room две кровати — для двоих.", uz: "Twin roomda ikkita karavot bor — ikki kishi uchun." },
          },
          hint: { en: "single = one.", ru: "single = один.", uz: "single = bitta." },
          why: { en: "A single room is for one person.", ru: "Single room — номер для одного человека.", uz: "Single room — bir kishilik xona." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e2", kind: "match", instr: MATCH,
          pairs: [
            { en: "reservation", m: { en: "a room you ask for before you come", ru: "номер, заказанный заранее", uz: "oldindan buyurtma qilingan xona" } },
            { en: "passport", m: { en: "a document with your photo for travel", ru: "документ с фото для поездок", uz: "sayohat uchun suratli hujjat" } },
            { en: "key card", m: { en: "a plastic card that opens your door", ru: "карта, которая открывает дверь", uz: "eshikni ochadigan karta" } },
            { en: "checkout", m: { en: "the time you leave the hotel", ru: "время выезда из гостиницы", uz: "mehmonxonadan chiqib ketish vaqti" } },
            { en: "lift", m: { en: "it takes you up to your floor", ru: "поднимает вас на ваш этаж", uz: "sizni qavatingizga olib chiqadi" } },
          ],
          hint: { en: "Look at the vocabulary list.", ru: "Посмотрите список слов.", uz: "So‘zlar ro‘yxatiga qarang." },
          why: { en: "reservation — booking; passport — your document; key card — opens the door; checkout — leaving time; lift — up and down.", ru: "reservation — бронь; passport — документ; key card — открывает дверь; checkout — выезд; lift — лифт.", uz: "reservation — bron; passport — hujjat; key card — eshikni ochadi; checkout — chiqib ketish; lift — lift." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e3", kind: "fill", instr: ONE_WORD,
          prompt: "Good evening. I have a ___ for two nights. My name is Olga Ivanova.",
          answer: ["reservation", "booking"],
          tr: { ru: "Добрый вечер. У меня бронь на две ночи. Меня зовут Ольга Иванова.", uz: "Xayrli kech. Men ikki kechaga bron qilganman. Ismim Olga Ivanova." },
          hint: { en: "You booked the room before. Two words are possible.", ru: "Вы заказали номер заранее. Подходят два слова.", uz: "Siz xonani oldindan bron qilgansiz. Ikki so‘z mos keladi." },
          why: { en: "I have a reservation / a booking — both mean you booked the room before.", ru: "I have a reservation / a booking — оба значат «у меня бронь».", uz: "I have a reservation / a booking — ikkalasi ham «bron qilganman» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e4", kind: "mc", instr: REPLY,
          prompt: "Receptionist: “Can I see your passport, please?” You give it. You say:",
          options: ["Here you are.", "You're welcome.", "Yes, you can see."], answer: 0,
          wrong: {
            1: { en: "You're welcome is the answer to Thank you.", ru: "You're welcome — это ответ на Thank you.", uz: "You're welcome — Thank you ga javob." },
            2: { en: "This is not natural. When you give something, say Here you are.", ru: "Так не говорят. Протягивая что-то, говорят Here you are.", uz: "Bunday deyilmaydi. Biror narsa uzatganda Here you are deyiladi." },
          },
          hint: { en: "What do you say when you give something?", ru: "Что говорят, когда что-то протягивают?", uz: "Biror narsa uzatganda nima deyiladi?" },
          why: { en: "Here you are = «Вот, пожалуйста» / «Mana, marhamat».", ru: "Here you are — «Вот, пожалуйста».", uz: "Here you are — «Mana, marhamat»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e5", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "is", "breakfast?"], extra: ["does"],
          tr: { ru: "Во сколько завтрак?", uz: "Nonushta soat nechada?" },
          hint: { en: "What time + is + subject? One word is extra.", ru: "What time + is + подлежащее? Одно слово лишнее.", uz: "What time + is + ega? Bitta so‘z ortiqcha." },
          why: { en: "What time is breakfast? There is no verb besides is, so does is not needed.", ru: "What time is breakfast? Здесь глагол is, поэтому does не нужен.", uz: "What time is breakfast? Bu yerda fe’l is, shuning uchun does kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e6", kind: "fill", instr: ONE_WORD,
          prompt: "Your room is 312. It's ___ the third floor.",
          answer: ["on"],
          tr: { ru: "Ваш номер 312. Он на третьем этаже.", uz: "Xonangiz 312. U uchinchi qavatda." },
          hint: { en: "Which preposition goes with floor?", ru: "Какой предлог с floor?", uz: "floor bilan qaysi predlog ishlatiladi?" },
          why: { en: "on the first / second / third floor.", ru: "on the first / second / third floor — на этаже.", uz: "on the first / second / third floor — qavatda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e7", kind: "order", instr: ORDER,
          words: ["I'd", "like", "a", "double", "room."], extra: ["to"],
          tr: { ru: "Я бы хотел двухместный номер.", uz: "Menga ikki kishilik xona kerak edi." },
          hint: { en: "I'd like + a + adjective + noun (no to before a noun). One word is extra.", ru: "I'd like + a + прилагательное + существительное. Одно слово лишнее.", uz: "I'd like + a + sifat + ot. Bitta so‘z ortiqcha." },
          why: { en: "I'd like a double room. The adjective double goes before the noun room.", ru: "I'd like a double room. Прилагательное double стоит перед существительным room.", uz: "I'd like a double room. double sifati room otidan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e8", kind: "fix", instr: FIX,
          sentence: "We need a room on two nights.", at: 4, answer: ["for"],
          hint: { en: "How long? Which preposition?", ru: "На сколько? Какой предлог?", uz: "Qancha muddatga? Qaysi predlog?" },
          why: { en: "For a length of time: for two nights.", ru: "Для срока — for: for two nights.", uz: "Muddat uchun for: for two nights." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e9", kind: "mc", instr: REPLY,
          prompt: "Guest: “What time is checkout?” Receptionist:",
          options: ["At twelve o'clock.", "On the fourth floor.", "For three nights."], answer: 0,
          wrong: {
            1: { en: "This answers Where…?, not What time…?", ru: "Это ответ на Where…?, а не на What time…?", uz: "Bu Where…? ga javob, What time…? ga emas." },
            2: { en: "This answers How long…?", ru: "Это ответ на How long…? (на сколько).", uz: "Bu How long…? ga javob." },
          },
          hint: { en: "What time → a time.", ru: "What time → время.", uz: "What time → vaqt." },
          why: { en: "What time…? needs a time: At twelve o'clock.", ru: "На What time…? отвечают временем: At twelve o'clock.", uz: "What time…? ga vaqt bilan javob beriladi: At twelve o'clock." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e10", kind: "listen", instr: LISTEN,
          say: "Breakfast is from seven to half past ten in the restaurant.",
          prompt: "What time does breakfast finish?",
          options: ["At 7:00", "At 10:30", "At 10:00"], answer: 1,
          wrong: { 0: { en: "Seven is when breakfast starts.", ru: "В семь завтрак начинается.", uz: "Yettida nonushta boshlanadi." } },
          hint: { en: "Listen for “to …”.", ru: "Слушайте, что после to.", uz: "to dan keyingi so‘zga quloq soling." },
          why: { en: "from seven to half past ten = 7:00–10:30.", ru: "from seven to half past ten — с 7:00 до 10:30.", uz: "from seven to half past ten — 7:00 dan 10:30 gacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e11", kind: "listen", instr: LISTEN,
          say: "Your room is three one two. It's on the third floor, and the lift is on the left.",
          prompt: "Where is the lift?",
          options: ["on the left", "on the right", "on the third floor"], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "…and the lift is on the left. The room is on the third floor.", ru: "…and the lift is on the left — лифт слева. Номер на третьем этаже.", uz: "…and the lift is on the left — lift chap tomonda. Xona uchinchi qavatda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e12", kind: "dict", instr: DICT,
          say: "What's the Wi-Fi password?",
          answer: ["What's the Wi-Fi password?", "What is the Wi-Fi password?", "What's the WiFi password?", "What is the WiFi password?", "What's the wi fi password?"],
          hint: { en: "Four words. What's = What is.", ru: "Четыре слова. What's = What is.", uz: "To‘rt so‘z. What's = What is." },
          why: { en: "What's the Wi-Fi password? — a useful question in every hotel.", ru: "What's the Wi-Fi password? — полезный вопрос в любой гостинице.", uz: "What's the Wi-Fi password? — har qanday mehmonxonada foydali savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e13", kind: "multi", instr: { en: "Choose all the polite requests.", ru: "Выберите все вежливые просьбы.", uz: "Barcha xushmuomala iltimoslarni tanlang." },
          prompt: "Which requests are polite?",
          options: ["Can I have a towel, please?", "Give me a towel.", "Could I have a map of the city, please?", "I want towel."], answer: [0, 2],
          hint: { en: "Look for Can I / Could I … please.", ru: "Ищите Can I / Could I … please.", uz: "Can I / Could I … please ni qidiring." },
          why: { en: "Can I have…, please? and Could I have…, please? are polite. Give me… and I want… sound rude, and I want towel also has no a.", ru: "Can I have…, please? и Could I have…, please? — вежливо. Give me… и I want… звучат грубо, а в I want towel ещё и нет a.", uz: "Can I have…, please? va Could I have…, please? — xushmuomala. Give me… va I want… qo‘pol, I want towel da esa a ham yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e14", kind: "fix", instr: FIX,
          sentence: "Is there a lift in the hotel? — Yes, there are.", at: 10, answer: ["is"],
          hint: { en: "The question has Is there…?", ru: "В вопросе Is there…?", uz: "Savolda Is there…? bor." },
          why: { en: "Is there…? — Yes, there is. One lift, so is.", ru: "Is there…? — Yes, there is. Лифт один, поэтому is.", uz: "Is there…? — Yes, there is. Lift bitta, shuning uchun is." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e15", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "nights", "do", "you", "need?"],
          tr: { ru: "На сколько ночей вам нужен номер?", uz: "Sizga necha kecha kerak?" },
          hint: { en: "How many + plural noun + do + you + verb?", ru: "How many + существительное во мн. ч. + do + you + глагол?", uz: "How many + ko‘plikdagi ot + do + you + fe’l?" },
          why: { en: "How many nights do you need? — nights is countable, so How many.", ru: "How many nights do you need? — nights исчисляемое, поэтому How many.", uz: "How many nights do you need? — nights sanaladi, shuning uchun How many." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hotel-e16", kind: "mc", instr: REPLY,
          prompt: "Receptionist: “How many nights?” Guest:",
          options: ["Three nights, please.", "Three night.", "At three."], answer: 0,
          wrong: {
            1: { en: "After three, the noun is plural: nights.", ru: "После three существительное во множественном числе: nights.", uz: "three dan keyin ot ko‘plikda: nights." },
            2: { en: "At three is a time, not a number of nights.", ru: "At three — это время, а не количество ночей.", uz: "At three — vaqt, kechalar soni emas." },
          },
          hint: { en: "A number + plural noun.", ru: "Число + существительное во мн. ч.", uz: "Son + ko‘plikdagi ot." },
          why: { en: "Three nights, please. More than one → -s.", ru: "Three nights, please. Больше одного → -s.", uz: "Three nights, please. Bittadan ko‘p → -s." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play at a hotel in Samarkand. You are the guest: read the Guest lines aloud. Then try again with your own name and a different number of nights.",
          ru: "Ролевая игра в гостинице Самарканда. Вы — гость: читайте вслух реплики Guest. Потом повторите со своим именем и другим числом ночей.",
          uz: "Samarqanddagi mehmonxonada rolli o‘yin. Siz — mehmonsiz: Guest qatorlarini ovoz chiqarib o‘qing. Keyin o‘z ismingiz va boshqa kechalar soni bilan qaytaring.",
        },
        lines: [
          { who: "Receptionist", voice: "f", text: "Good evening. How can I help you?", tr: { ru: "Добрый вечер. Чем могу помочь?", uz: "Xayrli kech. Qanday yordam bera olaman?" } },
          { who: "Guest", voice: "m", text: "Good evening. I have a booking. My name is Aziz Karimov.", tr: { ru: "Добрый вечер. У меня бронь. Меня зовут Азиз Каримов.", uz: "Xayrli kech. Men bron qilganman. Ismim Aziz Karimov." } },
          { who: "Receptionist", voice: "f", text: "Yes, a double room for two nights. Can I see your passport?", tr: { ru: "Да, двухместный номер на две ночи. Можно ваш паспорт?", uz: "Ha, ikki kechaga ikki kishilik xona. Pasportingizni ko‘rsam bo‘ladimi?" } },
          { who: "Guest", voice: "m", text: "Here you are. What time is breakfast?", tr: { ru: "Вот, пожалуйста. Во сколько завтрак?", uz: "Mana, marhamat. Nonushta soat nechada?" } },
          { who: "Receptionist", voice: "f", text: "From seven to ten. Here is your key card.", tr: { ru: "С семи до десяти. Вот ваша ключ-карта.", uz: "Yettidan o‘ngacha. Mana kalit kartangiz." } },
          { who: "Guest", voice: "m", text: "Thank you. And what time is checkout?", tr: { ru: "Спасибо. А во сколько выезд?", uz: "Rahmat. Chiqib ketish soat nechada?" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write a short message to a hotel in Bukhara. Book a room: say what room you need, for how many nights and from what day. Then ask two questions (for example, about breakfast, the Wi-Fi or a car park).",
          ru: "Напишите короткое письмо в гостиницу в Бухаре. Забронируйте номер: какой номер нужен, на сколько ночей и с какого дня. Задайте два вопроса (например, о завтраке, Wi-Fi или парковке).",
          uz: "Buxorodagi mehmonxonaga qisqa xat yozing. Xona bron qiling: qanday xona, necha kechaga va qaysi kundan kerakligini ayting. Keyin ikkita savol bering (masalan, nonushta, Wi-Fi yoki avtoturargoh haqida).",
        },
        tips: [
          { en: "Use I'd like a single / double room for … nights.", ru: "Используйте I'd like a single / double room for … nights.", uz: "I'd like a single / double room for … nights dan foydalaning." },
          { en: "Questions: What time is…? Is there…? Put is before the subject.", ru: "Вопросы: What time is…? Is there…? is — перед подлежащим.", uz: "Savollar: What time is…? Is there…? is egadan oldin keladi." },
          { en: "End politely: Thank you. Best wishes, + your name.", ru: "Закончите вежливо: Thank you. Best wishes, + ваше имя.", uz: "Xushmuomala yakunlang: Thank you. Best wishes, + ismingiz." },
        ],
        model: "Hello! I'd like a double room for three nights, from Friday 12 May. My name is Sara Brown. What time is breakfast, and is it in the price? Is there a car park at the hotel? Thank you. Best wishes, Sara Brown",
        modelTr: {
          ru: "Здравствуйте! Я бы хотела двухместный номер на три ночи, с пятницы 12 мая. Меня зовут Сара Браун. Во сколько завтрак и входит ли он в стоимость? Есть ли при гостинице парковка? Спасибо. С наилучшими пожеланиями, Сара Браун",
          uz: "Assalomu alaykum! Menga 12-may, jumadan boshlab uch kechaga ikki kishilik xona kerak. Ismim Sara Braun. Nonushta soat nechada va u narxga kiradimi? Mehmonxonada avtoturargoh bormi? Rahmat. Hurmat bilan, Sara Braun",
        },
      },
    ],
    quiz: [
      {
        id: "a1-hotel-q1", kind: "mc", instr: CHOOSE,
        prompt: "You and your wife need one big bed. You ask for…",
        options: ["a single room", "a double room", "a key card"], answer: 1,
        hint: { en: "Two people, one big bed.", ru: "Два человека, одна большая кровать.", uz: "Ikki kishi, bitta katta karavot." },
        why: { en: "A double room is for two people with one big bed.", ru: "Double room — для двоих, с одной большой кроватью.", uz: "Double room — ikki kishi uchun, bitta katta karavotli." },
      },
      {
        id: "a1-hotel-q2", kind: "fill", instr: ONE_WORD,
        prompt: "I have a booking ___ four nights.",
        answer: ["for"],
        tr: { ru: "У меня бронь на четыре ночи.", uz: "Men to‘rt kechaga bron qilganman." },
        hint: { en: "A length of time.", ru: "Срок.", uz: "Muddat." },
        why: { en: "for + a length of time: for four nights.", ru: "for + срок: for four nights.", uz: "for + muddat: for four nights." },
      },
      {
        id: "a1-hotel-q3", kind: "order", instr: ORDER_Q,
        words: ["What", "time", "is", "checkout?"],
        tr: { ru: "Во сколько выезд?", uz: "Chiqib ketish soat nechada?" },
        hint: { en: "What time + is + subject?", ru: "What time + is + подлежащее?", uz: "What time + is + ega?" },
        why: { en: "What time is checkout? — is comes before checkout.", ru: "What time is checkout? — is стоит перед checkout.", uz: "What time is checkout? — is checkout dan oldin keladi." },
      },
      {
        id: "a1-hotel-q4", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which sentence is polite?",
        options: ["Give me the Wi-Fi password.", "Can I have the Wi-Fi password, please?", "I want Wi-Fi password."], answer: 1,
        hint: { en: "Can I have…, please?", ru: "Can I have…, please?", uz: "Can I have…, please?" },
        why: { en: "Can I have…, please? is the polite way to ask for something.", ru: "Can I have…, please? — вежливый способ попросить.", uz: "Can I have…, please? — biror narsani xushmuomala so‘rash usuli." },
      },
      {
        id: "a1-hotel-q5", kind: "listen", instr: LISTEN,
        say: "Your room is on the fifth floor. Breakfast is from half past six to nine.",
        prompt: "When does breakfast start?",
        options: ["At 6:30", "At 5:00", "At 9:00"], answer: 0,
        hint: { en: "Listen for “from …”.", ru: "Слушайте, что после from.", uz: "from dan keyingi so‘zga quloq soling." },
        why: { en: "from half past six = from 6:30. Nine is when it finishes; five is the floor.", ru: "from half past six — с 6:30. В девять завтрак заканчивается, а пять — это этаж.", uz: "from half past six — 6:30 dan. To‘qqizda tugaydi, besh esa qavat." },
      },
    ],
  },
  {
    id: "a1-menu-read", level: "a1", unit: "a1-u16", title: "Reading: menus and adverts",
    mins: 20, skills: ["reading", "vocabulary"],
    goal: {
      en: "You will be able to read a café menu and short adverts and quickly find prices, times and conditions.",
      ru: "Вы научитесь читать меню кафе и короткие объявления и быстро находить цены, время и условия.",
      uz: "Siz kafe menyusini va qisqa e’lonlarni o‘qib, narxlar, vaqt va shartlarni tez topishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read a menu", ru: "Как читать меню", uz: "Menyuni qanday o‘qish kerak" },
        body: {
          en: "A menu has parts: breakfast, main courses, desserts and drinks. The name of the dish comes first, then a short description with with or and, then the price. You do not need to read every word. First read the question, then scan: move your eyes quickly over the text and stop only at the word or number you need (£, a time, a key word).",
          ru: "Меню делится на разделы: завтраки, основные блюда, десерты и напитки. Сначала название блюда, потом короткое описание с with или and, потом цена. Не нужно читать каждое слово. Сначала прочитайте вопрос, потом «просканируйте» текст: быстро ведите глазами и останавливайтесь только на нужном слове или числе (£, время, ключевое слово).",
          uz: "Menyu bo‘limlardan iborat: nonushta, asosiy taomlar, shirinliklar va ichimliklar. Avval taom nomi, keyin with yoki and bilan qisqa tavsif, keyin narx keladi. Har bir so‘zni o‘qish shart emas. Avval savolni o‘qing, keyin matnni «skanerlang»: ko‘zingizni tez yuritib, faqat kerakli so‘z yoki raqamda to‘xtang (£, vaqt, kalit so‘z).",
        },
        rules: [
          { en: "£4.50 = four pounds fifty · $25 = twenty-five dollars.", ru: "£4.50 = four pounds fifty (четыре фунта пятьдесят) · $25 = twenty-five dollars.", uz: "£4.50 = four pounds fifty (to‘rt funt ellik) · $25 = twenty-five dollars." },
          { en: "with = in it or on it: soup with bread, pancakes with honey.", ru: "with = с: soup with bread — суп с хлебом, pancakes with honey — блины с мёдом.", uz: "with = bilan: soup with bread — non bilan sho‘rva, pancakes with honey — asal bilan quymoq." },
          { en: "(V) = vegetarian: no meat, no fish.", ru: "(V) = вегетарианское: без мяса и рыбы.", uz: "(V) = vegetarian: go‘shtsiz va baliqsiz." },
          { en: "Strategy: question first → find the key word → read only that line.", ru: "Стратегия: сначала вопрос → найдите ключевое слово → читайте только эту строку.", uz: "Strategiya: avval savol → kalit so‘zni toping → faqat o‘sha qatorni o‘qing." },
        ],
        pattern: "dish + with … — £price",
      },
      {
        t: "explain",
        head: { en: "How to read adverts", ru: "Как читать объявления", uz: "E’lonlarni qanday o‘qish kerak" },
        body: {
          en: "Adverts are short and often have no full sentences. Look for four things: what it is, the price, the time and the conditions (what you must or must not do). Small words change the meaning: free means you pay nothing, not included means you pay extra, no pets means you can't have a cat or a dog.",
          ru: "Объявления короткие, часто без полных предложений. Ищите четыре вещи: что это, цена, время и условия (что можно и нельзя). Маленькие слова меняют смысл: free — бесплатно (не «свободный»!), not included — оплачивается отдельно, no pets — нельзя держать кошку или собаку.",
          uz: "E’lonlar qisqa bo‘ladi, ko‘pincha to‘liq gaplarsiz. To‘rt narsani qidiring: bu nima, narxi, vaqti va shartlari (nima mumkin va nima mumkin emas). Kichik so‘zlar ma’noni o‘zgartiradi: free — bepul, not included — alohida to‘lanadi, no pets — mushuk yoki it boqish mumkin emas.",
        },
        rules: [
          { en: "for rent = you pay every month to live there · for sale = you buy it.", ru: "for rent — сдаётся (платите каждый месяц) · for sale — продаётся.", uz: "for rent — ijaraga (har oy to‘laysiz) · for sale — sotiladi." },
          { en: "$400 a month = $400 every month · Open 6 am – 11 pm = from six in the morning to eleven at night.", ru: "$400 a month — 400 долларов в месяц · Open 6 am – 11 pm — с шести утра до одиннадцати вечера.", uz: "$400 a month — oyiga 400 dollar · Open 6 am – 11 pm — ertalab oltidan kechasi o‘n birgacha." },
          { en: "free = 0 · included = in the price · not included = extra money.", ru: "free = бесплатно · included = входит в цену · not included = за отдельную плату.", uz: "free = bepul · included = narxga kiradi · not included = qo‘shimcha pul." },
          { en: "No pets. No smoking. = You can't have animals. You can't smoke.", ru: "No pets. No smoking. — Нельзя животных. Нельзя курить.", uz: "No pets. No smoking. — Hayvon mumkin emas. Chekish mumkin emas." },
        ],
        pattern: "What? · How much? · When? · Conditions?",
      },
      {
        t: "examples",
        items: [
          { en: "Plov with lamb and carrots — £9.50", tr: { ru: "Плов с бараниной и морковью — 9,50 фунта", uz: "Qo‘y go‘shti va sabzi bilan palov — 9,50 funt" }, hl: "£9.50" },
          { en: "Pancakes with honey and fruit — £5.00", tr: { ru: "Блины с мёдом и фруктами — 5 фунтов", uz: "Asal va meva bilan quymoq — 5 funt" }, hl: "with honey and fruit" },
          { en: "Vegetable salad with cheese (V)", tr: { ru: "Овощной салат с сыром (вегетарианское)", uz: "Pishloqli sabzavot salati (vegetarian)" }, hl: "(V)", note: { en: "(V) means there is no meat or fish in it.", ru: "(V) значит: без мяса и рыбы.", uz: "(V) — go‘sht va baliq yo‘q degani." } },
          { en: "Breakfast is served from 8 to 11 am.", tr: { ru: "Завтрак подаётся с 8 до 11 утра.", uz: "Nonushta ertalab 8 dan 11 gacha beriladi." }, hl: "from 8 to 11 am" },
          { en: "How much is the chocolate cake? — It's £3.50.", tr: { ru: "Сколько стоит шоколадный торт? — 3,50 фунта.", uz: "Shokoladli tort qancha turadi? — 3,50 funt." }, hl: "How much is" },
          { en: "Flat for rent: two bedrooms, $400 a month.", tr: { ru: "Сдаётся квартира: две спальни, 400 долларов в месяц.", uz: "Kvartira ijaraga beriladi: ikki yotoqxona, oyiga 400 dollar." }, hl: "for rent" },
          { en: "Bills are not included.", tr: { ru: "Коммунальные услуги не включены.", uz: "Kommunal to‘lovlar narxga kirmaydi." }, hl: "not included", note: { en: "Not included = you pay for this too.", ru: "Not included = за это платите отдельно.", uz: "Not included = buning uchun alohida to‘laysiz." } },
          { en: "Your first visit is free.", tr: { ru: "Первое посещение бесплатное.", uz: "Birinchi tashrif bepul." }, hl: "free", note: { en: "free = you pay nothing. It is a false friend for Russian speakers: not «свободный».", ru: "free = бесплатно. Ложный друг: не «свободный».", uz: "free = bepul, pul to‘lamaysiz." } },
          { en: "The gym is closed on Sundays.", tr: { ru: "Спортзал закрыт по воскресеньям.", uz: "Sport zali yakshanba kunlari yopiq." }, hl: "closed on Sundays" },
          { en: "No pets, no smoking.", tr: { ru: "Без животных, не курить.", uz: "Uy hayvonlari mumkin emas, chekish mumkin emas." }, hl: "No pets" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "menu", ipa: "/ˈmen.juː/", pos: "noun", def: { en: "a list of food and drinks with prices", ru: "список блюд и напитков с ценами", uz: "narxlari bilan taom va ichimliklar ro‘yxati" }, tr: { ru: "меню", uz: "menyu" }, ex: "Can I see the menu, please?", exTr: { ru: "Можно меню, пожалуйста?", uz: "Menyuni ko‘rsam bo‘ladimi?" } },
          { w: "main course", ipa: "/ˌmeɪn ˈkɔːs/", pos: "phrase", def: { en: "the biggest part of a meal", ru: "основная, самая большая часть обеда", uz: "ovqatning asosiy, eng katta qismi" }, tr: { ru: "основное блюдо", uz: "asosiy taom" }, ex: "For my main course I'd like plov.", exTr: { ru: "На основное блюдо я бы хотел плов.", uz: "Asosiy taomga palov olmoqchiman." } },
          { w: "dessert", ipa: "/dɪˈzɜːt/", pos: "noun", def: { en: "sweet food at the end of a meal", ru: "сладкое в конце обеда", uz: "ovqat oxirida yeyiladigan shirin taom" }, tr: { ru: "десерт", uz: "shirinlik" }, ex: "Ice cream is my favourite dessert.", exTr: { ru: "Мороженое — мой любимый десерт.", uz: "Muzqaymoq — mening sevimli shirinligim." } },
          { w: "price", ipa: "/praɪs/", pos: "noun", def: { en: "how much money something costs", ru: "сколько денег что-то стоит", uz: "biror narsa qancha pul turishi" }, tr: { ru: "цена", uz: "narx" }, ex: "The price is on the menu.", exTr: { ru: "Цена указана в меню.", uz: "Narx menyuda yozilgan." } },
          { w: "vegetarian", ipa: "/ˌvedʒ.əˈteə.ri.ən/", pos: "adjective", def: { en: "with no meat and no fish", ru: "без мяса и рыбы", uz: "go‘sht va baliqsiz" }, tr: { ru: "вегетарианский", uz: "vegetarian" }, ex: "Is the soup vegetarian?", exTr: { ru: "Суп вегетарианский?", uz: "Sho‘rva vegetarianmi?" } },
          { w: "pot", ipa: "/pɒt/", pos: "noun", def: { en: "a container for tea, like a choynak", ru: "посуда для чая, как чайник для заварки", uz: "choy uchun idish, choynakka o‘xshash" }, tr: { ru: "чайник (заварочный)", uz: "choynak" }, ex: "A pot of green tea, please.", exTr: { ru: "Чайник зелёного чая, пожалуйста.", uz: "Bir choynak ko‘k choy, iltimos." } },
          { w: "advert", ipa: "/ˈæd.vɜːt/", pos: "noun", def: { en: "a short text that sells something or gives information", ru: "короткий текст, который что-то продаёт или сообщает", uz: "biror narsani sotadigan yoki xabar beradigan qisqa matn" }, tr: { ru: "объявление, реклама", uz: "e’lon, reklama" }, ex: "I saw an advert for a flat.", exTr: { ru: "Я видела объявление о квартире.", uz: "Men kvartira haqidagi e’lonni ko‘rdim." } },
          { w: "for rent", ipa: "/fə ˈrent/", pos: "phrase", def: { en: "you can live there and pay money every month", ru: "можно жить и платить каждый месяц", uz: "unda yashab, har oy pul to‘lash mumkin" }, tr: { ru: "сдаётся", uz: "ijaraga" }, ex: "This house is for rent.", exTr: { ru: "Этот дом сдаётся.", uz: "Bu uy ijaraga beriladi." } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "costing no money", ru: "не стоит денег", uz: "pul to‘lanmaydi" }, tr: { ru: "бесплатный", uz: "bepul" }, ex: "The Wi-Fi is free.", exTr: { ru: "Wi-Fi бесплатный.", uz: "Wi-Fi bepul." } },
          { w: "included", ipa: "/ɪnˈkluː.dɪd/", pos: "adjective", def: { en: "part of the price, you don't pay extra", ru: "входит в цену, доплачивать не нужно", uz: "narxga kiradi, qo‘shimcha to‘lanmaydi" }, tr: { ru: "включено", uz: "narxga kiritilgan" }, ex: "Breakfast is included.", exTr: { ru: "Завтрак включён.", uz: "Nonushta narxga kiradi." } },
          { w: "bills", ipa: "/bɪlz/", pos: "noun", def: { en: "money you pay for gas, water and electricity", ru: "плата за газ, воду и электричество", uz: "gaz, suv va elektr uchun to‘lov" }, tr: { ru: "коммунальные платежи", uz: "kommunal to‘lovlar" }, ex: "The bills are about $50 a month.", exTr: { ru: "Коммунальные — около 50 долларов в месяц.", uz: "Kommunal to‘lovlar oyiga 50 dollar atrofida." } },
          { w: "closed", ipa: "/kləʊzd/", pos: "adjective", def: { en: "not open", ru: "не открыт", uz: "ochiq emas" }, tr: { ru: "закрыт", uz: "yopiq" }, ex: "The shop is closed today.", exTr: { ru: "Магазин сегодня закрыт.", uz: "Do‘kon bugun yopiq." } },
          { w: "pet", ipa: "/pet/", pos: "noun", def: { en: "an animal that lives with you at home", ru: "животное, которое живёт у вас дома", uz: "uyda siz bilan yashaydigan hayvon" }, tr: { ru: "домашнее животное", uz: "uy hayvoni" }, ex: "Have you got a pet?", exTr: { ru: "У тебя есть домашнее животное?", uz: "Uy hayvoning bormi?" } },
        ],
      },
      {
        t: "reading",
        title: "Silk Road Café — menu",
        text: "SILK ROAD CAFÉ · 12 Baker Street, London\nOpen every day, 8 am – 10 pm\n\nBREAKFAST (8 – 11 am)\nEggs on toast — £4.50\nPancakes with honey and fruit — £5.00\n\nMAIN COURSES (from 12 pm)\nPlov: rice with lamb, carrots and onions — £9.50\nChicken soup with bread — £6.00\nVegetable salad with cheese (V) — £5.50\nManti: five big dumplings with meat and onions — £8.00\n\nDESSERTS\nChocolate cake — £3.50\nIce cream, three flavours — £3.00\n\nDRINKS\nGreen or black tea (one pot) — £2.50\nCoffee — £2.80\nFresh orange juice — £3.20\n\n(V) = vegetarian. Free Wi-Fi.\nChildren under 6 eat free on Sundays!",
        tr: {
          ru: "КАФЕ «ШЁЛКОВЫЙ ПУТЬ» · Бейкер-стрит, 12, Лондон\nОткрыто каждый день, 8:00 – 22:00\n\nЗАВТРАКИ (8 – 11 утра)\nЯйца на тосте — 4,50 £\nБлины с мёдом и фруктами — 5,00 £\n\nОСНОВНЫЕ БЛЮДА (с 12 часов)\nПлов: рис с бараниной, морковью и луком — 9,50 £\nКуриный суп с хлебом — 6,00 £\nОвощной салат с сыром (V) — 5,50 £\nМанты: пять больших мант с мясом и луком — 8,00 £\n\nДЕСЕРТЫ\nШоколадный торт — 3,50 £\nМороженое, три вкуса — 3,00 £\n\nНАПИТКИ\nЗелёный или чёрный чай (чайник) — 2,50 £\nКофе — 2,80 £\nСвежий апельсиновый сок — 3,20 £\n\n(V) = вегетарианское. Бесплатный Wi-Fi.\nДети до 6 лет едят бесплатно по воскресеньям!",
          uz: "«IPAK YO‘LI» KAFESI · Beyker-strit, 12, London\nHar kuni ochiq, 8:00 – 22:00\n\nNONUSHTA (ertalab 8 – 11)\nTost ustida tuxum — 4,50 £\nAsal va meva bilan quymoq — 5,00 £\n\nASOSIY TAOMLAR (soat 12 dan)\nPalov: qo‘y go‘shti, sabzi va piyoz bilan guruch — 9,50 £\nNon bilan tovuq sho‘rva — 6,00 £\nPishloqli sabzavot salati (V) — 5,50 £\nManti: go‘sht va piyozli beshta katta manti — 8,00 £\n\nSHIRINLIKLAR\nShokoladli tort — 3,50 £\nMuzqaymoq, uch xil ta’m — 3,00 £\n\nICHIMLIKLAR\nKo‘k yoki qora choy (bir choynak) — 2,50 £\nKofe — 2,80 £\nYangi siqilgan apelsin sharbati — 3,20 £\n\n(V) = vegetarian. Bepul Wi-Fi.\nYakshanba kunlari 6 yoshgacha bolalar bepul ovqatlanadi!",
        },
        note: {
          en: "Don't read every line. For each question, find the key word first (a dish, a time, £).",
          ru: "Не читайте каждую строку. Для каждого вопроса сначала найдите ключевое слово (блюдо, время, £).",
          uz: "Har bir qatorni o‘qimang. Har bir savol uchun avval kalit so‘zni toping (taom, vaqt, £).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "How much is cost the cake?", right: "How much is the cake?",
            why: { en: "Use How much is…? or How much does it cost? Not both together.", ru: "Говорите How much is…? или How much does it cost? — не всё вместе.", uz: "How much is…? yoki How much does it cost? deyiladi — ikkalasi birga emas." },
          },
          {
            wrong: "The flat is 400 dollar a month.", right: "The flat is 400 dollars a month.",
            why: { en: "More than one dollar → dollars, pounds.", ru: "Больше одного → dollars, pounds (во мн. числе).", uz: "Bittadan ko‘p → dollars, pounds (ko‘plikda)." },
          },
          {
            wrong: "The gym is closed in Sunday.", right: "The gym is closed on Sundays.",
            why: { en: "Days take on: on Sunday, on Sundays.", ru: "С днями недели — on: on Sunday, on Sundays.", uz: "Hafta kunlari bilan on: on Sunday, on Sundays." },
          },
          {
            wrong: "Bills are include.", right: "Bills are included.",
            why: { en: "After are we need included (with -ed).", ru: "После are нужно included (с -ed).", uz: "are dan keyin included (-ed bilan) keladi." },
          },
          {
            wrong: "The first visit is free, so the gym is empty.", right: "The first visit is free, so you pay nothing.",
            why: { en: "free here means «no money», not «empty». False friend for Russian «свободный».", ru: "free здесь — «бесплатно», а не «свободный, пустой».", uz: "free bu yerda «bepul» degani, «bo‘sh» emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e1", kind: "mc", instr: READ_Q,
          prompt: "What time does breakfast finish?",
          options: ["At 8 am", "At 11 am", "At 12 pm"], answer: 1,
          wrong: { 0: { en: "8 am is when breakfast starts.", ru: "В 8 утра завтрак начинается.", uz: "Ertalab 8 da nonushta boshlanadi." } },
          hint: { en: "Find the word BREAKFAST.", ru: "Найдите слово BREAKFAST.", uz: "BREAKFAST so‘zini toping." },
          why: { en: "BREAKFAST (8 – 11 am): it finishes at 11.", ru: "BREAKFAST (8 – 11 am): заканчивается в 11.", uz: "BREAKFAST (8 – 11 am): 11 da tugaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e2", kind: "mc", instr: READ_Q,
          prompt: "How much is the plov?",
          options: ["£8.00", "£9.50", "£5.50"], answer: 1,
          wrong: { 0: { en: "£8.00 is the price of the manti.", ru: "£8.00 — это цена мант.", uz: "£8.00 — mantining narxi." } },
          hint: { en: "Scan for the word Plov.", ru: "Найдите глазами слово Plov.", uz: "Plov so‘zini ko‘z bilan qidiring." },
          why: { en: "Plov … — £9.50 (nine pounds fifty).", ru: "Plov … — £9.50 (девять фунтов пятьдесят).", uz: "Plov … — £9.50 (to‘qqiz funt ellik)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e3", kind: "multi", instr: { en: "Choose all the correct answers.", ru: "Выберите все правильные ответы.", uz: "Barcha to‘g‘ri javoblarni tanlang." },
          prompt: "Dilnoza doesn't eat meat. Which dishes can she have?",
          options: ["Pancakes with honey and fruit", "Plov", "Vegetable salad with cheese", "Manti", "Chicken soup with bread"], answer: [0, 2],
          hint: { en: "Read the descriptions: look for lamb, meat, chicken.", ru: "Читайте описания: ищите lamb, meat, chicken.", uz: "Tavsiflarni o‘qing: lamb, meat, chicken ni qidiring." },
          why: { en: "Plov has lamb, manti have meat, the soup is chicken. Pancakes and the salad (V) have no meat.", ru: "В плове баранина, в мантах мясо, суп куриный. В блинах и салате (V) мяса нет.", uz: "Palovda qo‘y go‘shti, mantida go‘sht, sho‘rva tovuqli. Quymoq va salatda (V) go‘sht yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e4", kind: "fill", instr: { en: "Read the menu and write the total price.", ru: "Посмотрите меню и впишите общую сумму.", uz: "Menyuga qarab umumiy narxni yozing." },
          prompt: "Sara has chicken soup and a pot of green tea. She pays £___.",
          answer: ["8.50", "8,50", "£8.50", "8.5"],
          tr: { ru: "Сара берёт куриный суп и чайник зелёного чая. Она платит … фунтов.", uz: "Sara tovuq sho‘rva va bir choynak ko‘k choy oladi. U … funt to‘laydi." },
          hint: { en: "£6.00 + £2.50 = ?", ru: "£6.00 + £2.50 = ?", uz: "£6.00 + £2.50 = ?" },
          why: { en: "Chicken soup £6.00 + tea £2.50 = £8.50.", ru: "Куриный суп 6,00 + чай 2,50 = 8,50 фунта.", uz: "Tovuq sho‘rva 6,00 + choy 2,50 = 8,50 funt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e5", kind: "match", instr: MATCH,
          pairs: [
            { en: "main course", m: { en: "the big part of a meal", ru: "основное блюдо", uz: "asosiy taom" } },
            { en: "dessert", m: { en: "something sweet at the end", ru: "сладкое в конце", uz: "oxirida shirin narsa" } },
            { en: "(V)", m: { en: "no meat, no fish", ru: "без мяса и рыбы", uz: "go‘shtsiz va baliqsiz" } },
            { en: "a pot of tea", m: { en: "tea for two or three cups", ru: "чай на две-три чашки", uz: "ikki-uch piyolalik choy" } },
            { en: "eat free", m: { en: "eat and pay nothing", ru: "есть бесплатно", uz: "bepul ovqatlanish" } },
          ],
          hint: { en: "Use the vocabulary list and the menu.", ru: "Используйте список слов и меню.", uz: "So‘zlar ro‘yxati va menyudan foydalaning." },
          why: { en: "main course — the big dish; dessert — sweet; (V) — vegetarian; a pot — a choynak; free — no money.", ru: "main course — основное; dessert — сладкое; (V) — вегетарианское; pot — чайник; free — бесплатно.", uz: "main course — asosiy; dessert — shirin; (V) — vegetarian; pot — choynak; free — bepul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e6", kind: "mc", instr: READ_Q,
          prompt: "Aziz is 5. When can he eat free?",
          options: ["Every day", "On Sundays", "Before 11 am"], answer: 1,
          hint: { en: "Read the last line of the menu.", ru: "Прочитайте последнюю строку меню.", uz: "Menyuning oxirgi qatorini o‘qing." },
          why: { en: "Children under 6 eat free on Sundays. Aziz is 5, so on Sundays.", ru: "Дети до 6 лет едят бесплатно по воскресеньям. Азизу 5 — значит, по воскресеньям.", uz: "6 yoshgacha bolalar yakshanba kunlari bepul ovqatlanadi. Aziz 5 yoshda — demak, yakshanba." },
        },
      },
      {
        t: "reading",
        title: "Adverts in Tashkent",
        text: "POWER GYM — Chilanzar, Tashkent\nOpen Monday to Saturday, 6 am – 11 pm. Closed on Sundays.\nOnly $25 a month! Students: $20 a month (bring your student card).\nYour first visit is free. Swimming pool and sauna.\n\nSPEAK ENGLISH IN 3 MONTHS!\nSmall groups of 6–8 students. Lessons on Tuesdays and Thursdays, 6–8 pm.\nPrice: $60 a month. All books included.\nFree test lesson every Saturday at 10 am. Call 90 123 45 67.\n\nFLAT FOR RENT — near Amir Temur Square\nTwo bedrooms, a big kitchen and a balcony. Third floor, no lift.\n$400 a month, bills not included. No pets, no smoking.\nCall Olga after 6 pm: 93 765 43 21.",
        tr: {
          ru: "СПОРТЗАЛ POWER GYM — Чиланзар, Ташкент\nОткрыто с понедельника по субботу, 6:00 – 23:00. По воскресеньям закрыто.\nВсего 25 долларов в месяц! Студентам: 20 долларов в месяц (возьмите студенческий билет).\nПервое посещение бесплатно. Бассейн и сауна.\n\nЗАГОВОРИ ПО-АНГЛИЙСКИ ЗА 3 МЕСЯЦА!\nМаленькие группы по 6–8 человек. Занятия по вторникам и четвергам, 18:00–20:00.\nЦена: 60 долларов в месяц. Все учебники включены.\nБесплатный пробный урок каждую субботу в 10 утра. Звоните: 90 123 45 67.\n\nСДАЁТСЯ КВАРТИРА — рядом с площадью Амира Темура\nДве спальни, большая кухня и балкон. Третий этаж, без лифта.\n400 долларов в месяц, коммунальные не включены. Без животных, не курить.\nЗвоните Ольге после 18:00: 93 765 43 21.",
          uz: "POWER GYM SPORT ZALI — Chilonzor, Toshkent\nDushanbadan shanbagacha ochiq, 6:00 – 23:00. Yakshanba kunlari yopiq.\nOyiga atigi 25 dollar! Talabalar uchun: oyiga 20 dollar (talabalik guvohnomangizni olib keling).\nBirinchi tashrif bepul. Basseyn va sauna.\n\n3 OYDA INGLIZCHA GAPIRING!\n6–8 kishilik kichik guruhlar. Darslar seshanba va payshanba kunlari, 18:00–20:00.\nNarxi: oyiga 60 dollar. Barcha kitoblar narxga kiradi.\nHar shanba soat 10 da bepul sinov darsi. Qo‘ng‘iroq qiling: 90 123 45 67.\n\nKVARTIRA IJARAGA BERILADI — Amir Temur xiyoboni yaqinida\nIkki yotoqxona, katta oshxona va balkon. Uchinchi qavat, lift yo‘q.\nOyiga 400 dollar, kommunal to‘lovlar kirmaydi. Uy hayvonlari va chekish mumkin emas.\nOlgaga soat 18:00 dan keyin qo‘ng‘iroq qiling: 93 765 43 21.",
        },
        note: {
          en: "For each advert ask: What is it? How much? When? What are the conditions?",
          ru: "Для каждого объявления спросите себя: Что это? Сколько стоит? Когда? Какие условия?",
          uz: "Har bir e’lon uchun o‘zingizga savol bering: Bu nima? Qancha turadi? Qachon? Shartlari qanday?",
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e7", kind: "mc", instr: READ_Q,
          prompt: "When is the gym closed?",
          options: ["On Saturdays", "On Sundays", "After 6 pm"], answer: 1,
          hint: { en: "Find the word Closed.", ru: "Найдите слово Closed.", uz: "Closed so‘zini toping." },
          why: { en: "Closed on Sundays. It is open Monday to Saturday.", ru: "Closed on Sundays — закрыто по воскресеньям. С понедельника по субботу открыто.", uz: "Closed on Sundays — yakshanba yopiq. Dushanbadan shanbagacha ochiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e8", kind: "mc", instr: READ_Q,
          prompt: "Timur is a student and he has his student card. How much does he pay at the gym?",
          options: ["$25 a month", "$20 a month", "Nothing"], answer: 1,
          wrong: {
            0: { en: "$25 is the normal price. Students pay less.", ru: "$25 — обычная цена. Студенты платят меньше.", uz: "$25 — oddiy narx. Talabalar kamroq to‘laydi." },
            2: { en: "Only the first visit is free.", ru: "Бесплатно только первое посещение.", uz: "Faqat birinchi tashrif bepul." },
          },
          hint: { en: "Look for the word Students.", ru: "Ищите слово Students.", uz: "Students so‘zini qidiring." },
          why: { en: "Students: $20 a month (bring your student card).", ru: "Students: $20 a month — студентам 20 долларов в месяц.", uz: "Students: $20 a month — talabalar uchun oyiga 20 dollar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e9", kind: "mc", instr: READ_Q,
          prompt: "Madina finishes work at 8 pm on Friday. Can she go to the gym after work?",
          options: ["Yes, it is open until 11 pm.", "No, it is closed on Fridays.", "No, it closes at 8 pm."], answer: 0,
          hint: { en: "Check the days and the times.", ru: "Проверьте дни и часы работы.", uz: "Kunlar va ish vaqtini tekshiring." },
          why: { en: "Open Monday to Saturday, 6 am – 11 pm. Friday at 8 pm is OK.", ru: "Открыто с понедельника по субботу, 6:00–23:00. Пятница, 20:00 — подходит.", uz: "Dushanbadan shanbagacha, 6:00–23:00 ochiq. Juma, 20:00 — mos keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e10", kind: "fix", instr: { en: "One word is wrong for the English course advert. Find it and correct it.", ru: "Одно слово не соответствует объявлению о курсах английского. Найдите и исправьте его.", uz: "Bitta so‘z ingliz tili kursi e’loniga mos emas. Uni toping va tuzating." },
          sentence: "The English lessons are on Mondays and Thursdays.", at: 5, answer: ["Tuesdays"],
          hint: { en: "Read the days again.", ru: "Прочитайте дни ещё раз.", uz: "Kunlarni yana o‘qing." },
          why: { en: "Lessons on Tuesdays and Thursdays, not Mondays.", ru: "Занятия по вторникам и четвергам, не по понедельникам.", uz: "Darslar seshanba va payshanba kunlari, dushanba emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e11", kind: "fill", instr: READ_FILL,
          prompt: "The free test lesson is every ___ at 10 am.",
          answer: ["Saturday"],
          tr: { ru: "Бесплатный пробный урок — каждую … в 10 утра.", uz: "Bepul sinov darsi har … soat 10 da." },
          hint: { en: "Find the word test.", ru: "Найдите слово test.", uz: "test so‘zini toping." },
          why: { en: "Free test lesson every Saturday at 10 am.", ru: "Free test lesson every Saturday — каждую субботу.", uz: "Free test lesson every Saturday — har shanba." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e12", kind: "multi", instr: { en: "Choose all the true sentences about the flat.", ru: "Выберите все верные предложения о квартире.", uz: "Kvartira haqidagi barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Which sentences are true?",
          options: ["It has two bedrooms.", "There is a lift.", "Bills are in the price.", "You can't have a cat there.", "You can call Olga after 6 pm."], answer: [0, 3, 4],
          hint: { en: "Check each sentence in the last advert.", ru: "Проверьте каждое предложение по последнему объявлению.", uz: "Har bir gapni oxirgi e’lon bo‘yicha tekshiring." },
          why: { en: "Two bedrooms — yes. No lift. Bills not included. No pets → no cat. Call Olga after 6 pm — yes.", ru: "Две спальни — да. Лифта нет. Коммунальные не включены. No pets — кошку нельзя. Звонить Ольге после 18:00 — да.", uz: "Ikki yotoqxona — ha. Lift yo‘q. Kommunal to‘lovlar kirmaydi. No pets — mushuk mumkin emas. Olgaga 18:00 dan keyin qo‘ng‘iroq qilish — ha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "is", "the", "chocolate", "cake?"], extra: ["many"],
          tr: { ru: "Сколько стоит шоколадный торт?", uz: "Shokoladli tort qancha turadi?" },
          hint: { en: "Price question: How much is…? One word is extra.", ru: "Вопрос о цене: How much is…? Одно слово лишнее.", uz: "Narx haqida savol: How much is…? Bitta so‘z ortiqcha." },
          why: { en: "For prices we ask How much is…? How many is for counting things.", ru: "О цене спрашивают How much is…? How many — для подсчёта предметов.", uz: "Narx haqida How much is…? deb so‘raladi. How many — narsalarni sanash uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e14", kind: "fix", instr: FIX,
          sentence: "The flat cost $400 a month.", at: 2, answer: ["costs"],
          hint: { en: "The flat = it. Present Simple.", ru: "The flat = it. Present Simple.", uz: "The flat = it. Present Simple." },
          why: { en: "With it (the flat) the verb takes -s: The flat costs $400 a month.", ru: "С it (the flat) глагол получает -s: The flat costs $400 a month.", uz: "it (the flat) bilan fe’l -s oladi: The flat costs $400 a month." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e15", kind: "listen", instr: { en: "Listen to the order. Use the menu and choose the price.", ru: "Послушайте заказ. По меню выберите сумму.", uz: "Buyurtmani tinglang. Menyu bo‘yicha narxni tanlang." },
          say: "Hi! Can I have the manti and a pot of black tea, please?",
          prompt: "How much does the customer pay?",
          options: ["£10.50", "£11.00", "£12.00"], answer: 0,
          hint: { en: "Manti £8.00 + tea £2.50.", ru: "Манты £8.00 + чай £2.50.", uz: "Manti £8.00 + choy £2.50." },
          why: { en: "£8.00 + £2.50 = £10.50.", ru: "8,00 + 2,50 = 10,50 фунта.", uz: "8,00 + 2,50 = 10,50 funt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-menu-read-e16", kind: "mc", instr: READ_Q,
          prompt: "Anna wants to learn English but she has no money for books. Is the course good for her?",
          options: ["Yes — all books are included.", "No — books cost $60.", "No — the lessons are on Sundays."], answer: 0,
          hint: { en: "Find the word books.", ru: "Найдите слово books.", uz: "books so‘zini toping." },
          why: { en: "All books included = the books are in the $60 price. She pays nothing extra.", ru: "All books included — учебники входят в цену 60 долларов. Доплачивать не нужно.", uz: "All books included — kitoblar 60 dollarlik narxga kiradi. Qo‘shimcha to‘lov yo‘q." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. You are in the Silk Road Café. Say prices clearly: four pounds fifty.",
          ru: "Послушайте и повторите. Вы в кафе «Шёлковый путь». Чётко называйте цены: four pounds fifty.",
          uz: "Tinglang va takrorlang. Siz «Ipak yo‘li» kafesidasiz. Narxlarni aniq ayting: four pounds fifty.",
        },
        lines: [
          { voice: "f", text: "Can I see the menu, please?", tr: { ru: "Можно меню, пожалуйста?", uz: "Menyuni ko‘rsam bo‘ladimi?" } },
          { voice: "m", text: "How much is the chicken soup?", tr: { ru: "Сколько стоит куриный суп?", uz: "Tovuq sho‘rva qancha turadi?" } },
          { voice: "f2", text: "It's six pounds. It comes with bread.", tr: { ru: "Шесть фунтов. Подаётся с хлебом.", uz: "Olti funt. Non bilan beriladi." } },
          { voice: "m", text: "Is the salad vegetarian?", tr: { ru: "Салат вегетарианский?", uz: "Salat vegetarianmi?" } },
          { voice: "f", text: "I'd like the plov and a pot of green tea, please.", tr: { ru: "Мне плов и чайник зелёного чая, пожалуйста.", uz: "Menga palov va bir choynak ko‘k choy, iltimos." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a short advert (25–40 words): a room or flat for rent, a sports club or a language course. Say what it is, the price, the days and times, one condition and how to contact you.",
          ru: "Напишите короткое объявление (25–40 слов): сдаётся комната или квартира, спортивный клуб или языковые курсы. Укажите, что это, цену, дни и время, одно условие и как с вами связаться.",
          uz: "Qisqa e’lon yozing (25–40 so‘z): ijaraga xona yoki kvartira, sport to‘garagi yoki til kursi. Bu nima ekanini, narxi, kunlari va vaqtini, bitta shartni va siz bilan qanday bog‘lanishni yozing.",
        },
        tips: [
          { en: "Adverts can be short: Open Monday to Friday. $30 a month.", ru: "Объявление может быть кратким: Open Monday to Friday. $30 a month.", uz: "E’lon qisqa bo‘lishi mumkin: Open Monday to Friday. $30 a month." },
          { en: "Use free, included, No pets, Call … after 6 pm.", ru: "Используйте free, included, No pets, Call … after 6 pm.", uz: "free, included, No pets, Call … after 6 pm dan foydalaning." },
        ],
        model: "CHESS CLUB FOR CHILDREN — Yunusabad, Tashkent. Lessons on Mondays and Wednesdays, 4–6 pm. Ages 7–12. Price: $15 a month, chess books included. Your first lesson is free! Please bring a notebook. Call Aziz after 6 pm: 90 555 12 34.",
        modelTr: {
          ru: "ШАХМАТНЫЙ КЛУБ ДЛЯ ДЕТЕЙ — Юнусабад, Ташкент. Занятия по понедельникам и средам, 16:00–18:00. Возраст 7–12 лет. Цена: 15 долларов в месяц, книги по шахматам включены. Первое занятие бесплатно! Пожалуйста, возьмите тетрадь. Звоните Азизу после 18:00: 90 555 12 34.",
          uz: "BOLALAR UCHUN SHAXMAT TO‘GARAGI — Yunusobod, Toshkent. Darslar dushanba va chorshanba kunlari, 16:00–18:00. Yoshi 7–12. Narxi: oyiga 15 dollar, shaxmat kitoblari narxga kiradi. Birinchi dars bepul! Iltimos, daftar olib keling. Azizga soat 18:00 dan keyin qo‘ng‘iroq qiling: 90 555 12 34.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-menu-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "On a menu, (V) means…",
        options: ["very big", "vegetarian — no meat or fish", "very cheap"], answer: 1,
        hint: { en: "Look at the end of the menu.", ru: "Посмотрите конец меню.", uz: "Menyu oxiriga qarang." },
        why: { en: "(V) = vegetarian.", ru: "(V) = вегетарианское.", uz: "(V) = vegetarian." },
      },
      {
        id: "a1-menu-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "“Bills not included” means…",
        options: ["you pay for gas and water too", "gas and water are free", "there is no water"], answer: 0,
        hint: { en: "not included = not in the price.", ru: "not included = не входит в цену.", uz: "not included = narxga kirmaydi." },
        why: { en: "Not included: you pay the bills extra.", ru: "Not included — коммунальные оплачиваются отдельно.", uz: "Not included — kommunal to‘lovlar alohida to‘lanadi." },
      },
      {
        id: "a1-menu-read-q3", kind: "fill", instr: ONE_WORD,
        prompt: "How ___ is the orange juice? — It's £3.20.",
        answer: ["much"],
        tr: { ru: "Сколько стоит апельсиновый сок? — 3,20 фунта.", uz: "Apelsin sharbati qancha turadi? — 3,20 funt." },
        hint: { en: "A price question.", ru: "Вопрос о цене.", uz: "Narx haqida savol." },
        why: { en: "Prices: How much is…?", ru: "О цене: How much is…?", uz: "Narx haqida: How much is…?" },
      },
      {
        id: "a1-menu-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "You need to find the price of the coffee on a long menu. What do you do?",
        options: ["Read every word from the start.", "Scan for the word Coffee and read only that line.", "Read only the first line."], answer: 1,
        hint: { en: "Remember the strategy.", ru: "Вспомните стратегию.", uz: "Strategiyani eslang." },
        why: { en: "Scanning: find the key word, then read only that line.", ru: "Сканирование: найдите ключевое слово и прочитайте только эту строку.", uz: "Skanerlash: kalit so‘zni toping va faqat o‘sha qatorni o‘qing." },
      },
      {
        id: "a1-menu-read-q5", kind: "fix", instr: FIX,
        sentence: "The café is open every day in 8 am.", at: 6, answer: ["at", "from"],
        hint: { en: "Clock times take…?", ru: "С точным временем — какой предлог?", uz: "Aniq vaqt bilan qaysi predlog?" },
        why: { en: "Clock times take at (or from … to …): at 8 am.", ru: "С точным временем — at (или from … to …): at 8 am.", uz: "Aniq vaqt bilan at (yoki from … to …): at 8 am." },
      },
    ],
  },
  {
    id: "a1-announce", level: "a1", unit: "a1-u16", title: "Listening: announcements",
    mins: 15, skills: ["listening", "vocabulary"],
    goal: {
      en: "You will be able to understand short announcements at an airport, a train station, a shop and a school, and catch the key information: gates, platforms, times and numbers.",
      ru: "Вы научитесь понимать короткие объявления в аэропорту, на вокзале, в магазине и в школе и улавливать главное: выходы, платформы, время и номера.",
      uz: "Siz aeroport, vokzal, do‘kon va maktabdagi qisqa e’lonlarni tushunishni va asosiy ma’lumotni ilg‘ab olishni o‘rganasiz: chiqish eshiklari, platformalar, vaqt va raqamlar.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Strategy: listen for key information", ru: "Стратегия: слушайте главное", uz: "Strategiya: asosiy ma’lumotni tinglang" },
        body: {
          en: "Announcements are fast, and there is often noise. You don't need every word. Before you listen, read the question and decide what you need: a time, a number or a place. Then wait for the words that come just before it: at gate…, from platform…, at … o'clock, in room…. Numbers are important, so listen carefully to the stress: thirTEEN has the stress at the end, THIRty at the beginning.",
          ru: "Объявления звучат быстро, часто с шумом. Не нужно понимать каждое слово. Перед прослушиванием прочитайте вопрос и решите, что вам нужно: время, номер или место. Потом ждите слов, которые стоят прямо перед этим: at gate…, from platform…, at … o'clock, in room…. Числа очень важны — слушайте ударение: в thirTEEN (13) оно в конце, в THIRty (30) — в начале.",
          uz: "E’lonlar tez va ko‘pincha shovqin bilan eshitiladi. Har bir so‘zni tushunish shart emas. Tinglashdan oldin savolni o‘qing va nima kerakligini aniqlang: vaqtmi, raqammi yoki joymi. Keyin undan oldin keladigan so‘zlarni kuting: at gate…, from platform…, at … o'clock, in room…. Raqamlar juda muhim — urg‘uga quloq soling: thirTEEN (13) da urg‘u oxirida, THIRty (30) da boshida.",
        },
        rules: [
          { en: "1. Read the question. 2. Decide: time, number or place? 3. Listen for the word before it.", ru: "1. Прочитайте вопрос. 2. Решите: время, номер или место? 3. Слушайте слово перед ним.", uz: "1. Savolni o‘qing. 2. Aniqlang: vaqt, raqam yoki joy? 3. Undan oldingi so‘zni tinglang." },
          { en: "13 thirTEEN · 30 THIRty · 14 fourTEEN · 40 FORty · 18 eighTEEN · 80 EIGHTy", ru: "13 thirTEEN · 30 THIRty · 14 fourTEEN · 40 FORty · 18 eighTEEN · 80 EIGHTy — ударение решает!", uz: "13 thirTEEN · 30 THIRty · 14 fourTEEN · 40 FORty · 18 eighTEEN · 80 EIGHTy — urg‘u hal qiladi!" },
          { en: "Times: nine thirty = 9:30 · ten forty-five = 10:45 · quarter past eight = 8:15.", ru: "Время: nine thirty = 9:30 · ten forty-five = 10:45 · quarter past eight = 8:15.", uz: "Vaqt: nine thirty = 9:30 · ten forty-five = 10:45 · quarter past eight = 8:15." },
          { en: "Flight numbers are read in single numbers: six oh three = 603 (oh = 0).", ru: "Номера рейсов читают по цифрам: six oh three = 603 (oh = ноль).", uz: "Reys raqamlari raqamma-raqam o‘qiladi: six oh three = 603 (oh = nol)." },
        ],
        pattern: "question → what do I need? → listen for gate / platform / at / in room",
      },
      {
        t: "explain",
        head: { en: "Typical announcement words", ru: "Типичные слова объявлений", uz: "E’lonlardagi odatiy so‘zlar" },
        body: {
          en: "Announcements start with Attention, please or Ladies and gentlemen. They use the Present Simple for timetables (The train leaves at…) and the Present Continuous for now (Flight 603 is now boarding). Listen for three important words: delayed means late, cancelled means it doesn't go today, boarding means people are getting on the plane now.",
          ru: "Объявления начинаются с Attention, please или Ladies and gentlemen. Для расписания используется Present Simple (The train leaves at…), для того, что происходит сейчас, — Present Continuous (Flight 603 is now boarding). Особенно важны три слова: delayed — задерживается, cancelled — отменён, boarding — идёт посадка.",
          uz: "E’lonlar Attention, please yoki Ladies and gentlemen bilan boshlanadi. Jadval uchun Present Simple (The train leaves at…), hozir bo‘layotgan ish uchun Present Continuous (Flight 603 is now boarding) ishlatiladi. Uchta muhim so‘zga e’tibor bering: delayed — kechikmoqda, cancelled — bekor qilingan, boarding — samolyotga chiqish boshlandi.",
        },
        rules: [
          { en: "Airport: flight, gate, boarding, delayed, departure time.", ru: "Аэропорт: flight (рейс), gate (выход), boarding (посадка), delayed (задерживается), departure time (время вылета).", uz: "Aeroport: flight (reys), gate (chiqish eshigi), boarding (samolyotga chiqish), delayed (kechikmoqda), departure time (jo‘nash vaqti)." },
          { en: "Station: The train to Samarkand leaves from platform 3. No the before platform + number.", ru: "Вокзал: The train to Samarkand leaves from platform 3. Перед platform + номер артикль the не нужен.", uz: "Vokzal: The train to Samarkand leaves from platform 3. platform + raqamdan oldin the kerak emas." },
          { en: "Shop: The shop closes in fifteen minutes. in + time = after that time from now.", ru: "Магазин: The shop closes in fifteen minutes — через пятнадцать минут. in + время = «через».", uz: "Do‘kon: The shop closes in fifteen minutes — o‘n besh daqiqadan keyin. in + vaqt = «…dan keyin»." },
          { en: "Instructions are imperatives: Please go to gate 14. Don't leave your bags.", ru: "Указания — в повелительном наклонении: Please go to gate 14. Don't leave your bags.", uz: "Ko‘rsatmalar buyruq maylida: Please go to gate 14. Don't leave your bags." },
        ],
        pattern: "Attention, please · … is now boarding at gate … · … leaves from platform … at … · … is delayed / cancelled",
      },
      {
        t: "examples",
        items: [
          { en: "Attention, please. Flight HY 603 is now boarding at gate 14.", tr: { ru: "Внимание. Идёт посадка на рейс HY 603 у выхода 14.", uz: "Diqqat. HY 603 reysiga 14-chiqish eshigida chiqish boshlandi." }, hl: "at gate 14" },
          { en: "Please have your passport and boarding pass ready.", tr: { ru: "Пожалуйста, приготовьте паспорт и посадочный талон.", uz: "Iltimos, pasport va bortga chiqish talonini tayyorlab qo‘ying." }, hl: "boarding pass" },
          { en: "Flight HY 211 to London is delayed.", tr: { ru: "Рейс HY 211 в Лондон задерживается.", uz: "Londonga HY 211 reysi kechikmoqda." }, hl: "delayed" },
          { en: "The new departure time is 10:45.", tr: { ru: "Новое время вылета — 10:45.", uz: "Yangi jo‘nash vaqti — 10:45." }, hl: "departure time" },
          { en: "The train to Samarkand leaves from platform 3.", tr: { ru: "Поезд в Самарканд отправляется с третьей платформы.", uz: "Samarqandga poyezd 3-platformadan jo‘naydi." }, hl: "from platform 3", note: { en: "No the: from platform 3, at gate 14, in room 18.", ru: "Без the: from platform 3, at gate 14, in room 18.", uz: "the siz: from platform 3, at gate 14, in room 18." } },
          { en: "The train to Bukhara is cancelled today.", tr: { ru: "Поезд в Бухару сегодня отменён.", uz: "Buxoroga poyezd bugun bekor qilindi." }, hl: "cancelled" },
          { en: "The shop closes in fifteen minutes.", tr: { ru: "Магазин закрывается через пятнадцать минут.", uz: "Do‘kon o‘n besh daqiqadan keyin yopiladi." }, hl: "in fifteen minutes", note: { en: "in + minutes = after that time from now.", ru: "in + минуты = «через».", uz: "in + daqiqa = «…dan keyin»." } },
          { en: "Today all fruit is half price!", tr: { ru: "Сегодня все фрукты за полцены!", uz: "Bugun barcha mevalar yarim narxda!" }, hl: "half price" },
          { en: "The English lesson is in room 18, not room 80.", tr: { ru: "Урок английского в кабинете 18, а не 80.", uz: "Ingliz tili darsi 80-xonada emas, 18-xonada." }, hl: "room 18", note: { en: "eighTEEN or EIGHTy? Listen for the stress.", ru: "eighTEEN или EIGHTy? Слушайте ударение.", uz: "eighTEEN yoki EIGHTy? Urg‘uga quloq soling." } },
          { en: "Please be at the front gate at quarter past eight.", tr: { ru: "Пожалуйста, будьте у главных ворот в четверть девятого.", uz: "Iltimos, soat sakkizdan chorak o‘tganda asosiy darvoza oldida bo‘ling." }, hl: "at quarter past eight" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "announcement", ipa: "/əˈnaʊns.mənt/", pos: "noun", def: { en: "important information that a person says to everyone, often through a speaker", ru: "важная информация для всех, часто через громкоговоритель", uz: "hammaga aytiladigan muhim ma’lumot, ko‘pincha karnay orqali" }, tr: { ru: "объявление", uz: "e’lon" }, ex: "Listen to the announcement!", exTr: { ru: "Послушай объявление!", uz: "E’lonni tingla!" } },
          { w: "attention", ipa: "/əˈten.ʃən/", pos: "noun", def: { en: "listening and looking carefully", ru: "внимательное слушание", uz: "diqqat bilan tinglash" }, tr: { ru: "внимание", uz: "diqqat" }, ex: "Attention, please!", exTr: { ru: "Внимание!", uz: "Diqqat!" } },
          { w: "flight", ipa: "/flaɪt/", pos: "noun", def: { en: "a journey by plane; a plane with a number", ru: "полёт на самолёте; рейс", uz: "samolyotda uchish; reys" }, tr: { ru: "рейс", uz: "reys" }, ex: "Our flight is at six.", exTr: { ru: "Наш рейс в шесть.", uz: "Bizning reysimiz oltida." } },
          { w: "gate", ipa: "/ɡeɪt/", pos: "noun", def: { en: "the door at an airport where you get on the plane", ru: "выход в аэропорту, где садятся в самолёт", uz: "aeroportda samolyotga chiqiladigan eshik" }, tr: { ru: "выход (на посадку)", uz: "chiqish eshigi" }, ex: "Go to gate 7.", exTr: { ru: "Идите к выходу 7.", uz: "7-chiqish eshigiga boring." } },
          { w: "platform", ipa: "/ˈplæt.fɔːm/", pos: "noun", def: { en: "the place at a station where you get on the train", ru: "место на вокзале, где садятся в поезд", uz: "vokzalda poyezdga chiqiladigan joy" }, tr: { ru: "платформа", uz: "platforma" }, ex: "The train is at platform 2.", exTr: { ru: "Поезд на второй платформе.", uz: "Poyezd 2-platformada." } },
          { w: "passenger", ipa: "/ˈpæs.ɪn.dʒə/", pos: "noun", def: { en: "a person who travels on a plane, train or bus", ru: "человек, который едет в самолёте, поезде или автобусе", uz: "samolyot, poyezd yoki avtobusda ketayotgan odam" }, tr: { ru: "пассажир", uz: "yo‘lovchi" }, ex: "All passengers, please go to gate 5.", exTr: { ru: "Всех пассажиров просим пройти к выходу 5.", uz: "Barcha yo‘lovchilar, iltimos, 5-chiqish eshigiga boring." } },
          { w: "boarding pass", ipa: "/ˈbɔː.dɪŋ pɑːs/", pos: "noun", def: { en: "the card you show to get on a plane", ru: "талон, который показывают при посадке в самолёт", uz: "samolyotga chiqishda ko‘rsatiladigan talon" }, tr: { ru: "посадочный талон", uz: "bortga chiqish taloni" }, ex: "Here is my boarding pass.", exTr: { ru: "Вот мой посадочный талон.", uz: "Mana mening talonim." } },
          { w: "boarding", ipa: "/ˈbɔː.dɪŋ/", pos: "verb", def: { en: "people are getting on the plane now", ru: "люди сейчас садятся в самолёт", uz: "odamlar hozir samolyotga chiqmoqda" }, tr: { ru: "идёт посадка", uz: "chiqish boshlandi" }, ex: "Flight 603 is now boarding.", exTr: { ru: "На рейс 603 идёт посадка.", uz: "603-reysga chiqish boshlandi." } },
          { w: "delayed", ipa: "/dɪˈleɪd/", pos: "adjective", def: { en: "late, it leaves after the planned time", ru: "опаздывает, отправится позже плана", uz: "kechikkan, rejadagidan keyin jo‘naydi" }, tr: { ru: "задерживается", uz: "kechikmoqda" }, ex: "The bus is delayed by ten minutes.", exTr: { ru: "Автобус задерживается на десять минут.", uz: "Avtobus o‘n daqiqaga kechikmoqda." } },
          { w: "cancelled", ipa: "/ˈkæn.səld/", pos: "adjective", def: { en: "it doesn't happen; it doesn't go", ru: "не состоится, не поедет", uz: "bo‘lmaydi, jo‘namaydi" }, tr: { ru: "отменён", uz: "bekor qilingan" }, ex: "The lesson is cancelled today.", exTr: { ru: "Урок сегодня отменён.", uz: "Dars bugun bekor qilindi." } },
          { w: "departure", ipa: "/dɪˈpɑː.tʃə/", pos: "noun", def: { en: "the time when a plane or train leaves", ru: "время, когда самолёт или поезд отправляется", uz: "samolyot yoki poyezd jo‘nab ketish vaqti" }, tr: { ru: "отправление, вылет", uz: "jo‘nash" }, ex: "The departure time is 9:30.", exTr: { ru: "Время отправления — 9:30.", uz: "Jo‘nash vaqti — 9:30." } },
          { w: "half price", ipa: "/ˌhɑːf ˈpraɪs/", pos: "phrase", def: { en: "for 50% of the normal price", ru: "за 50% от обычной цены", uz: "odatdagi narxning 50 foiziga" }, tr: { ru: "за полцены", uz: "yarim narxda" }, ex: "Bread is half price after 8 pm.", exTr: { ru: "После 20:00 хлеб за полцены.", uz: "Soat 20:00 dan keyin non yarim narxda." } },
        ],
      },
      {
        t: "listen",
        title: "Four announcements",
        intro: {
          en: "You will hear four announcements: at an airport, a train station, a shop and a school. Listen once for the place, then listen again for numbers and times. Don't open the transcript before the exercises.",
          ru: "Вы услышите четыре объявления: в аэропорту, на вокзале, в магазине и в школе. Сначала слушайте, где это, потом ещё раз — номера и время. Не открывайте текст до выполнения упражнений.",
          uz: "Siz to‘rtta e’lonni eshitasiz: aeroportda, vokzalda, do‘konda va maktabda. Avval qayerdaligini tinglang, keyin yana bir marta raqam va vaqtlarni tinglang. Mashqlardan oldin matnni ochmang.",
        },
        lines: [
          { who: "Airport", voice: "f", text: "Attention, please. Flight HY six oh three to Moscow is now boarding at gate fourteen. Please have your passport and boarding pass ready.", tr: { ru: "Внимание. Идёт посадка на рейс HY 603 в Москву у выхода 14. Пожалуйста, приготовьте паспорт и посадочный талон.", uz: "Diqqat. Moskvaga HY 603 reysiga 14-chiqish eshigida chiqish boshlandi. Iltimos, pasport va bortga chiqish talonini tayyorlang." } },
          { who: "Airport", voice: "f", text: "Ladies and gentlemen, flight HY two one one to London is delayed. The new departure time is ten forty-five.", tr: { ru: "Дамы и господа, рейс HY 211 в Лондон задерживается. Новое время вылета — 10:45.", uz: "Xonimlar va janoblar, Londonga HY 211 reysi kechikmoqda. Yangi jo‘nash vaqti — 10:45." } },
          { who: "Train station", voice: "m", text: "The train to Samarkand leaves from platform three at nine thirty. Please don't leave your bags on the platform.", tr: { ru: "Поезд в Самарканд отправляется с третьей платформы в 9:30. Пожалуйста, не оставляйте сумки на платформе.", uz: "Samarqandga poyezd 3-platformadan soat 9:30 da jo‘naydi. Iltimos, sumkalaringizni platformada qoldirmang." } },
          { who: "Train station", voice: "m", text: "We are sorry, but the train to Bukhara is cancelled today. Please go to the ticket office.", tr: { ru: "Приносим извинения: поезд в Бухару сегодня отменён. Пожалуйста, пройдите в кассу.", uz: "Uzr so‘raymiz, Buxoroga poyezd bugun bekor qilindi. Iltimos, chipta kassasiga boring." } },
          { who: "Shop", voice: "f2", text: "Good evening, shoppers. The shop closes in fifteen minutes, at nine o'clock. Please take your things to the cash desks now. Today all fruit is half price!", tr: { ru: "Добрый вечер, уважаемые покупатели. Магазин закрывается через пятнадцать минут, в девять часов. Пожалуйста, пройдите с покупками к кассам. Сегодня все фрукты за полцены!", uz: "Xayrli kech, hurmatli xaridorlar. Do‘kon o‘n besh daqiqadan keyin, soat to‘qqizda yopiladi. Iltimos, xaridlaringizni kassalarga olib boring. Bugun barcha mevalar yarim narxda!" } },
          { who: "School", voice: "m2", text: "Good morning, students. Today the English lesson is in room eighteen, not room eighty. The school trip to the museum is on Friday. Please be at the front gate at quarter past eight, and don't forget your lunch!", tr: { ru: "Доброе утро, ученики. Сегодня урок английского в кабинете 18, а не 80. Школьная экскурсия в музей — в пятницу. Пожалуйста, будьте у главных ворот в четверть девятого и не забудьте обед!", uz: "Xayrli tong, o‘quvchilar. Bugun ingliz tili darsi 80-xonada emas, 18-xonada. Muzeyga maktab sayohati juma kuni. Iltimos, soat sakkizdan chorak o‘tganda asosiy darvoza oldida bo‘ling va tushlikni unutmang!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The train leaves from the platform three.", right: "The train leaves from platform three.",
            why: { en: "No the before platform / gate / room + number.", ru: "Перед platform / gate / room + номер артикль the не ставится.", uz: "platform / gate / room + raqamdan oldin the qo‘yilmaydi." },
          },
          {
            wrong: "The flight is delay.", right: "The flight is delayed.",
            why: { en: "After is use the -ed form: delayed, cancelled.", ru: "После is нужна форма на -ed: delayed, cancelled.", uz: "is dan keyin -ed shakli keladi: delayed, cancelled." },
          },
          {
            wrong: "The shop close at nine.", right: "The shop closes at nine.",
            why: { en: "The shop = it, so the verb takes -s: closes, leaves, starts.", ru: "The shop = it, поэтому глагол с -s: closes, leaves, starts.", uz: "The shop = it, shuning uchun fe’l -s oladi: closes, leaves, starts." },
          },
          {
            wrong: "The shop closes after fifteen minutes.", right: "The shop closes in fifteen minutes.",
            why: { en: "«Через 15 минут» / «15 daqiqadan keyin» = in fifteen minutes.", ru: "«Через 15 минут» = in fifteen minutes, не after.", uz: "«15 daqiqadan keyin» = in fifteen minutes, after emas." },
          },
          {
            wrong: "Please go to gate fourty.", right: "Please go to gate forty.",
            why: { en: "Spelling: four, fourteen, but forty — no u.", ru: "Орфография: four, fourteen, но forty — без u.", uz: "Imlo: four, fourteen, lekin forty — u siz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e1", kind: "listen", instr: LISTEN,
          say: "Attention, please. Flight HY six oh three to Moscow is now boarding at gate fourteen.",
          prompt: "Which gate is the flight to Moscow at?",
          options: ["Gate 4", "Gate 14", "Gate 40"], answer: 1,
          wrong: { 2: { en: "FORty has the stress at the start. You heard fourTEEN.", ru: "В FORty ударение в начале. Вы слышали fourTEEN.", uz: "FORty da urg‘u boshida. Siz fourTEEN ni eshitdingiz." } },
          hint: { en: "Listen for the word after gate.", ru: "Слушайте слово после gate.", uz: "gate dan keyingi so‘zga quloq soling." },
          why: { en: "…boarding at gate fourteen — 14.", ru: "…boarding at gate fourteen — выход 14.", uz: "…boarding at gate fourteen — 14-eshik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e2", kind: "listen", instr: LISTEN,
          say: "Please have your passport and boarding pass ready.",
          prompt: "What do passengers need?",
          options: ["a passport and a boarding pass", "a ticket and a bag", "a phone and money"], answer: 0,
          hint: { en: "Two documents.", ru: "Два документа.", uz: "Ikkita hujjat." },
          why: { en: "Have your passport and boarding pass ready.", ru: "Приготовьте паспорт и посадочный талон.", uz: "Pasport va bortga chiqish talonini tayyorlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e3", kind: "listen", instr: LISTEN,
          say: "Ladies and gentlemen, flight HY two one one to London is delayed. The new departure time is ten forty-five.",
          prompt: "What is the new departure time of the London flight?",
          options: ["10:15", "10:45", "11:45"], answer: 1,
          hint: { en: "Listen for “new departure time”.", ru: "Слушайте после new departure time.", uz: "new departure time dan keyin tinglang." },
          why: { en: "ten forty-five = 10:45.", ru: "ten forty-five = 10:45.", uz: "ten forty-five = 10:45." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e4", kind: "listen", instr: LISTEN,
          say: "The train to Samarkand leaves from platform three at nine thirty.",
          prompt: "Which platform does the Samarkand train leave from?",
          options: ["Platform 3", "Platform 13", "Platform 9"], answer: 0,
          wrong: { 2: { en: "Nine is the time (9:30), not the platform.", ru: "Девять — это время (9:30), а не платформа.", uz: "To‘qqiz — vaqt (9:30), platforma emas." } },
          hint: { en: "Listen for the word after platform.", ru: "Слушайте слово после platform.", uz: "platform dan keyingi so‘zni tinglang." },
          why: { en: "…from platform three at nine thirty. Platform 3, time 9:30.", ru: "…from platform three at nine thirty: платформа 3, время 9:30.", uz: "…from platform three at nine thirty: 3-platforma, vaqti 9:30." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e5", kind: "listen", instr: LISTEN,
          say: "We are sorry, but the train to Bukhara is cancelled today. Please go to the ticket office.",
          prompt: "What is the problem with the Bukhara train?",
          options: ["It is late.", "It doesn't go today.", "It is full."], answer: 1,
          wrong: { 0: { en: "Late = delayed. You heard cancelled.", ru: "Опаздывает = delayed. Вы слышали cancelled.", uz: "Kechikish = delayed. Siz cancelled ni eshitdingiz." } },
          hint: { en: "cancelled = ?", ru: "cancelled = ?", uz: "cancelled = ?" },
          why: { en: "cancelled = the train doesn't go today.", ru: "cancelled — поезд сегодня не поедет.", uz: "cancelled — poyezd bugun jo‘namaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e6", kind: "listen", instr: LISTEN,
          say: "Good evening, shoppers. The shop closes in fifteen minutes, at nine o'clock.",
          prompt: "What time does the shop close?",
          options: ["8:45", "9:00", "9:15"], answer: 1,
          wrong: { 2: { en: "Fifteen minutes is the time before it closes. The time is nine o'clock.", ru: "Пятнадцать минут — это сколько осталось. Время закрытия — девять часов.", uz: "O‘n besh daqiqa — qancha qolgani. Yopilish vaqti — soat to‘qqiz." } },
          hint: { en: "Listen for “at … o'clock”.", ru: "Слушайте at … o'clock.", uz: "at … o'clock ni tinglang." },
          why: { en: "…in fifteen minutes, at nine o'clock — it closes at 9:00.", ru: "…через пятнадцать минут, в девять — закрывается в 9:00.", uz: "…o‘n besh daqiqadan keyin, soat to‘qqizda — 9:00 da yopiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e7", kind: "listen", instr: LISTEN,
          say: "Please take your things to the cash desks now. Today all fruit is half price!",
          prompt: "What is half price today?",
          options: ["bread", "fruit", "milk"], answer: 1,
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapni tinglang." },
          why: { en: "Today all fruit is half price.", ru: "Сегодня все фрукты за полцены.", uz: "Bugun barcha mevalar yarim narxda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e8", kind: "listen", instr: LISTEN,
          say: "Good morning, students. Today the English lesson is in room eighteen, not room eighty.",
          prompt: "Where is the English lesson today?",
          options: ["Room 18", "Room 80", "Room 8"], answer: 0,
          wrong: { 1: { en: "Not room eighty — listen to the stress: eighTEEN.", ru: "Не 80 — слушайте ударение: eighTEEN.", uz: "80 emas — urg‘uga quloq soling: eighTEEN." } },
          hint: { en: "Listen for “not”.", ru: "Слушайте слово not.", uz: "not so‘zini tinglang." },
          why: { en: "in room eighteen, not room eighty — room 18.", ru: "in room eighteen, not room eighty — кабинет 18.", uz: "in room eighteen, not room eighty — 18-xona." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e9", kind: "listen", instr: LISTEN,
          say: "The school trip to the museum is on Friday. Please be at the front gate at quarter past eight.",
          prompt: "When must students be at the front gate?",
          options: ["Friday at 8:15", "Friday at 7:45", "Thursday at 8:15"], answer: 0,
          hint: { en: "Two things: the day and the time.", ru: "Две вещи: день и время.", uz: "Ikki narsa: kun va vaqt." },
          why: { en: "on Friday … at quarter past eight = Friday, 8:15.", ru: "on Friday … at quarter past eight — пятница, 8:15.", uz: "on Friday … at quarter past eight — juma, 8:15." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e10", kind: "match", instr: MATCH,
          pairs: [
            { en: "delayed", m: { en: "late", ru: "задерживается", uz: "kechikmoqda" } },
            { en: "cancelled", m: { en: "it doesn't go today", ru: "отменён", uz: "bekor qilingan" } },
            { en: "boarding", m: { en: "getting on the plane now", ru: "идёт посадка", uz: "samolyotga chiqish boshlandi" } },
            { en: "platform", m: { en: "where you get on a train", ru: "откуда отправляется поезд", uz: "poyezdga chiqiladigan joy" } },
            { en: "gate", m: { en: "where you get on a plane", ru: "выход на посадку в самолёт", uz: "samolyotga chiqish eshigi" } },
          ],
          hint: { en: "Plane words and train words.", ru: "Слова про самолёт и про поезд.", uz: "Samolyot va poyezd haqidagi so‘zlar." },
          why: { en: "delayed — late; cancelled — no train/plane today; boarding — getting on now; platform — trains; gate — planes.", ru: "delayed — задерживается; cancelled — отменён; boarding — посадка; platform — поезда; gate — самолёты.", uz: "delayed — kechikmoqda; cancelled — bekor; boarding — chiqish; platform — poyezd; gate — samolyot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e11", kind: "mc", instr: CHOOSE,
          prompt: "The question is: “What time does the bus leave?” What do you listen for?",
          options: ["a time, for example at ten fifteen", "the name of a city", "a gate number"], answer: 0,
          hint: { en: "Step 2 of the strategy: time, number or place?", ru: "Шаг 2 стратегии: время, номер или место?", uz: "Strategiyaning 2-qadami: vaqt, raqam yoki joy?" },
          why: { en: "What time…? → listen for a time, often after at.", ru: "What time…? → ждите время, часто после at.", uz: "What time…? → vaqtni kuting, ko‘pincha at dan keyin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e12", kind: "fill", instr: ONE_WORD,
          prompt: "Flight HY 603 to Moscow is now boarding at ___ 14.",
          answer: ["gate"],
          tr: { ru: "Идёт посадка на рейс HY 603 в Москву у выхода 14.", uz: "Moskvaga HY 603 reysiga 14-chiqish eshigida chiqish boshlandi." },
          hint: { en: "At an airport, you get on the plane at a…", ru: "В аэропорту в самолёт садятся у…", uz: "Aeroportda samolyotga … orqali chiqiladi." },
          why: { en: "at gate 14 — the airport word for the door to the plane.", ru: "at gate 14 — выход на посадку.", uz: "at gate 14 — samolyotga chiqish eshigi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e13", kind: "fix", instr: FIX,
          sentence: "The train to Bukhara are cancelled today.", at: 4, answer: ["is"],
          hint: { en: "One train.", ru: "Поезд один.", uz: "Poyezd bitta." },
          why: { en: "The train = it → is: The train to Bukhara is cancelled.", ru: "The train = it → is: The train to Bukhara is cancelled.", uz: "The train = it → is: The train to Bukhara is cancelled." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e14", kind: "listen", instr: LISTEN,
          say: "All passengers to Tashkent, please go to gate fifty.",
          prompt: "Which gate?",
          options: ["15", "50", "5"], answer: 1,
          wrong: { 0: { en: "fifTEEN has the stress at the end. You heard FIFty.", ru: "В fifTEEN ударение в конце. Вы слышали FIFty.", uz: "fifTEEN da urg‘u oxirida. Siz FIFty ni eshitdingiz." } },
          hint: { en: "Where is the stress?", ru: "Где ударение?", uz: "Urg‘u qayerda?" },
          why: { en: "FIFty — stress at the beginning = 50.", ru: "FIFty — ударение в начале = 50.", uz: "FIFty — urg‘u boshida = 50." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e15", kind: "dict", instr: DICT,
          say: "The train to Samarkand leaves from platform three.",
          answer: ["The train to Samarkand leaves from platform three.", "The train to Samarkand leaves from platform 3."],
          hint: { en: "leaves with -s. No the before platform.", ru: "leaves с -s. Без the перед platform.", uz: "leaves -s bilan. platform dan oldin the yo‘q." },
          why: { en: "The train to Samarkand leaves from platform three.", ru: "The train to Samarkand leaves from platform three. — Поезд в Самарканд отправляется с третьей платформы.", uz: "The train to Samarkand leaves from platform three. — Samarqandga poyezd 3-platformadan jo‘naydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e16", kind: "dict", instr: DICT,
          say: "The flight to London is delayed.",
          answer: ["The flight to London is delayed."],
          hint: { en: "Six words. delayed ends in -ed.", ru: "Шесть слов. delayed оканчивается на -ed.", uz: "Olti so‘z. delayed -ed bilan tugaydi." },
          why: { en: "The flight to London is delayed. — d-e-l-a-y-e-d.", ru: "The flight to London is delayed. — Рейс в Лондон задерживается.", uz: "The flight to London is delayed. — Londonga reys kechikmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-announce-e17", kind: "dict", instr: DICT,
          say: "The shop closes in fifteen minutes.",
          answer: ["The shop closes in fifteen minutes.", "The shop closes in 15 minutes."],
          hint: { en: "closes with -s; in + minutes.", ru: "closes с -s; in + минуты.", uz: "closes -s bilan; in + daqiqa." },
          why: { en: "The shop closes in fifteen minutes. — in = «через» / «…dan keyin».", ru: "The shop closes in fifteen minutes. — Магазин закрывается через пятнадцать минут.", uz: "The shop closes in fifteen minutes. — Do‘kon o‘n besh daqiqadan keyin yopiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat like an announcer: slowly and clearly. Stress the key information (the numbers and times).",
          ru: "Послушайте и повторите как диктор: медленно и чётко. Выделяйте голосом главное — числа и время.",
          uz: "Diktor kabi tinglang va takrorlang: sekin va aniq. Asosiy ma’lumotni — raqam va vaqtni ovoz bilan ajrating.",
        },
        lines: [
          { voice: "f", text: "Attention, please. Flight HY six oh three is now boarding at gate fourteen.", tr: { ru: "Внимание. Идёт посадка на рейс HY 603 у выхода 14.", uz: "Diqqat. HY 603 reysiga 14-chiqish eshigida chiqish boshlandi." } },
          { voice: "m", text: "The train to Samarkand leaves from platform three at nine thirty.", tr: { ru: "Поезд в Самарканд отправляется с третьей платформы в 9:30.", uz: "Samarqandga poyezd 3-platformadan 9:30 da jo‘naydi." } },
          { voice: "f2", text: "The shop closes in fifteen minutes.", tr: { ru: "Магазин закрывается через пятнадцать минут.", uz: "Do‘kon o‘n besh daqiqadan keyin yopiladi." } },
          { voice: "m2", text: "Today the English lesson is in room eighteen, not room eighty.", tr: { ru: "Сегодня урок английского в кабинете 18, а не 80.", uz: "Bugun ingliz tili darsi 80-xonada emas, 18-xonada." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a school announcement (25–40 words). Start with Good morning, students. Give a place (room …), a day, a time and one instruction (Please… / Don't…).",
          ru: "Напишите школьное объявление (25–40 слов). Начните с Good morning, students. Укажите место (room …), день, время и одно указание (Please… / Don't…).",
          uz: "Maktab e’lonini yozing (25–40 so‘z). Good morning, students bilan boshlang. Joy (room …), kun, vaqt va bitta ko‘rsatma (Please… / Don't…) yozing.",
        },
        tips: [
          { en: "Timetable verbs take -s: The concert starts at…", ru: "Глаголы расписания с -s: The concert starts at…", uz: "Jadval fe’llari -s oladi: The concert starts at…" },
          { en: "No the before room + number: in room 12.", ru: "Без the перед room + номер: in room 12.", uz: "room + raqamdan oldin the yo‘q: in room 12." },
        ],
        model: "Good morning, students. Today the maths test is cancelled because Mr Aliyev is ill. The test is now on Thursday at ten o'clock in room twelve. Please bring a pen and a calculator, and don't be late. Thank you!",
        modelTr: {
          ru: "Доброе утро, ученики. Сегодня контрольная по математике отменяется, потому что господин Алиев болен. Теперь контрольная в четверг в десять часов в кабинете 12. Пожалуйста, возьмите ручку и калькулятор и не опаздывайте. Спасибо!",
          uz: "Xayrli tong, o‘quvchilar. Bugun matematika nazorat ishi bekor qilindi, chunki Aliyev domla kasal. Endi nazorat ishi payshanba kuni soat o‘nda, 12-xonada. Iltimos, ruchka va kalkulyator olib keling va kechikmang. Rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-announce-q1", kind: "listen", instr: LISTEN,
        say: "The bus to Bukhara leaves from stop number thirteen at seven fifteen.",
        prompt: "Which stop?",
        options: ["13", "30", "7"], answer: 0,
        hint: { en: "thirTEEN or THIRty?", ru: "thirTEEN или THIRty?", uz: "thirTEEN yoki THIRty?" },
        why: { en: "thirTEEN — stress at the end = 13. Seven fifteen is the time.", ru: "thirTEEN — ударение в конце = 13. Seven fifteen — это время.", uz: "thirTEEN — urg‘u oxirida = 13. Seven fifteen — vaqt." },
      },
      {
        id: "a1-announce-q2", kind: "listen", instr: LISTEN,
        say: "Ladies and gentlemen, flight two oh six to Istanbul is cancelled. Please go to the information desk.",
        prompt: "What happens to the flight to Istanbul?",
        options: ["It is late.", "It doesn't go today.", "It is boarding now."], answer: 1,
        hint: { en: "Listen for delayed, cancelled or boarding.", ru: "Слушайте: delayed, cancelled или boarding?", uz: "delayed, cancelled yoki boarding ni tinglang." },
        why: { en: "cancelled = it doesn't go today.", ru: "cancelled — рейс отменён.", uz: "cancelled — reys bekor qilindi." },
      },
      {
        id: "a1-announce-q3", kind: "dict", instr: DICT,
        say: "Please go to gate twelve.",
        answer: ["Please go to gate twelve.", "Please go to gate 12."],
        hint: { en: "An imperative. Five words.", ru: "Повелительное наклонение. Пять слов.", uz: "Buyruq gap. Besh so‘z." },
        why: { en: "Please go to gate twelve. — no the before gate + number.", ru: "Please go to gate twelve. — без the перед gate + номер.", uz: "Please go to gate twelve. — gate + raqamdan oldin the yo‘q." },
      },
      {
        id: "a1-announce-q4", kind: "fill", instr: ONE_WORD,
        prompt: "The museum closes ___ ten minutes. Please go to the exit.",
        answer: ["in"],
        tr: { ru: "Музей закрывается через десять минут. Пожалуйста, пройдите к выходу.", uz: "Muzey o‘n daqiqadan keyin yopiladi. Iltimos, chiqishga boring." },
        hint: { en: "«через 10 минут» / «10 daqiqadan keyin».", ru: "«через 10 минут».", uz: "«10 daqiqadan keyin»." },
        why: { en: "in + time from now: in ten minutes.", ru: "in + время = «через»: in ten minutes.", uz: "in + vaqt = «…dan keyin»: in ten minutes." },
      },
      {
        id: "a1-announce-q5", kind: "mc", instr: CHOOSE,
        prompt: "Before you listen to an announcement, the best thing to do is…",
        options: ["read the question and decide what you need", "write every word", "close your eyes and wait"], answer: 0,
        hint: { en: "Step 1 of the strategy.", ru: "Шаг 1 стратегии.", uz: "Strategiyaning 1-qadami." },
        why: { en: "Read the question first: then you know if you need a time, a number or a place.", ru: "Сначала прочитайте вопрос — тогда вы знаете, что ждать: время, номер или место.", uz: "Avval savolni o‘qing — shunda vaqt, raqam yoki joy kerakligini bilasiz." },
      },
    ],
  },
  {
    id: "a1-about-me", level: "a1", unit: "a1-u16", title: "Speaking: all about me",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to give a 1–2 minute talk about yourself: your name, age, family, home, routine, hobbies, abilities and last weekend, with simple linking phrases.",
      ru: "Вы сможете 1–2 минуты рассказывать о себе: имя, возраст, семья, дом, распорядок дня, увлечения, умения и прошлые выходные — с простыми связующими фразами.",
      uz: "Siz 1–2 daqiqa o‘zingiz haqingizda gapira olasiz: ism, yosh, oila, uy, kun tartibi, qiziqishlar, qobiliyatlar va o‘tgan dam olish kunlari — oddiy bog‘lovchi iboralar bilan.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Plan your talk: eight parts", ru: "План рассказа: восемь частей", uz: "Nutq rejasi: sakkiz qism" },
        body: {
          en: "A good talk about yourself has a plan. Go from easy to more difficult: name and age, family, home, your day, hobbies, what you can do, and last weekend. Each part uses a different piece of A1 grammar, so this talk is a great review. Say 1–2 sentences for each part: that is about one minute.",
          ru: "Хороший рассказ о себе строится по плану. Идите от простого к сложному: имя и возраст, семья, дом, ваш день, увлечения, что вы умеете, прошлые выходные. В каждой части — своя грамматика A1, так что этот рассказ — отличное повторение. По 1–2 предложения на каждую часть — это примерно минута.",
          uz: "O‘zingiz haqingizdagi yaxshi nutq reja asosida tuziladi. Oddiydan murakkabga boring: ism va yosh, oila, uy, kuningiz, qiziqishlar, nima qila olishingiz va o‘tgan dam olish kunlari. Har bir qismda A1 ning alohida grammatikasi bor, shuning uchun bu nutq — ajoyib takrorlash. Har bir qismga 1–2 gap — bu taxminan bir daqiqa.",
        },
        rules: [
          { en: "Name, age: My name is… I'm sixteen (years old). — be", ru: "Имя, возраст: My name is… I'm sixteen (years old). — глагол be (НЕ I have 16 years).", uz: "Ism, yosh: My name is… I'm sixteen (years old). — be fe’li (I have 16 years — XATO)." },
          { en: "Family: I've got one brother. My brother is a doctor. — have got, a/an", ru: "Семья: I've got one brother. My brother is a doctor. — have got, артикль a/an перед профессией.", uz: "Oila: I've got one brother. My brother is a doctor. — have got, kasbdan oldin a/an." },
          { en: "Home, routine: We live in a flat. I get up at seven. — Present Simple, at/in/on", ru: "Дом, распорядок: We live in a flat. I get up at seven. — Present Simple, at/in/on.", uz: "Uy, kun tartibi: We live in a flat. I get up at seven. — Present Simple, at/in/on." },
          { en: "Hobbies, abilities: I like drawing. I can swim, but I can't ski. — like + -ing, can", ru: "Увлечения, умения: I like drawing. I can swim, but I can't ski. — like + -ing, can.", uz: "Qiziqishlar, qobiliyatlar: I like drawing. I can swim, but I can't ski. — like + -ing, can." },
          { en: "Last weekend: I visited my aunt. It was great. — Past Simple (-ed), was/were", ru: "Прошлые выходные: I visited my aunt. It was great. — Past Simple (-ed), was/were.", uz: "O‘tgan dam olish: I visited my aunt. It was great. — Past Simple (-ed), was/were." },
        ],
        pattern: "name → family → home → day → hobbies → can → last weekend → thank you",
      },
      {
        t: "explain",
        head: { en: "Linking phrases", ru: "Связующие фразы", uz: "Bog‘lovchi iboralar" },
        body: {
          en: "Linking phrases make your talk sound like a story, not a list. Use one phrase to start, short phrases between parts, and one phrase to finish. Join ideas with and, but, or and because. Speak slowly, look at the listener and don't read long lists of words.",
          ru: "Связующие фразы превращают список в рассказ. Одна фраза для начала, короткие фразы между частями и одна для конца. Соединяйте мысли с помощью and, but, or и because. Говорите медленно, смотрите на слушателя и не перечисляйте длинные списки слов.",
          uz: "Bog‘lovchi iboralar ro‘yxatni hikoyaga aylantiradi. Boshlash uchun bitta ibora, qismlar orasida qisqa iboralar va tugatish uchun bitta ibora ishlating. Fikrlarni and, but, or va because bilan bog‘lang. Sekin gapiring, tinglovchiga qarang va uzun so‘z ro‘yxatlarini sanamang.",
        },
        rules: [
          { en: "Start: Hello! Let me introduce myself.", ru: "Начало: Hello! Let me introduce myself. (Позвольте представиться.)", uz: "Boshlanish: Hello! Let me introduce myself. (O‘zimni tanishtirsam.)" },
          { en: "Middle: On weekdays I… · In my free time I… · I'm good at… · Last weekend I…", ru: "Середина: On weekdays I… (По будням я…) · In my free time I… (В свободное время я…) · I'm good at… (Я хорошо…) · Last weekend I…", uz: "O‘rta: On weekdays I… (Ish kunlari men…) · In my free time I… (Bo‘sh vaqtimda…) · I'm good at… (Men … yaxshi qilaman) · Last weekend I…" },
          { en: "Join: and (more), but (different), or (choice), because (reason).", ru: "Соединяйте: and (и), but (но), or (или), because (потому что).", uz: "Bog‘lang: and (va), but (lekin), or (yoki), because (chunki)." },
          { en: "Finish: That's all about me. Thank you for listening!", ru: "Конец: That's all about me. Thank you for listening! (Вот и всё обо мне. Спасибо, что выслушали!)", uz: "Yakun: That's all about me. Thank you for listening! (Men haqimda shu. Tinglaganingiz uchun rahmat!)" },
        ],
        pattern: "Let me introduce myself … and / but / because … That's all about me.",
      },
      {
        t: "examples",
        items: [
          { en: "Hello! Let me introduce myself. My name is Timur.", tr: { ru: "Привет! Позвольте представиться. Меня зовут Тимур.", uz: "Salom! O‘zimni tanishtirsam. Ismim Temur." }, hl: "Let me introduce myself" },
          { en: "I'm fifteen years old and I'm from Samarkand.", tr: { ru: "Мне пятнадцать лет, я из Самарканда.", uz: "Men o‘n besh yoshdaman va Samarqanddanman." }, hl: "I'm fifteen years old", note: { en: "Age uses be: I'm 15. NOT I have 15 years.", ru: "Возраст — с be: I'm 15. НЕ I have 15 years.", uz: "Yosh be bilan: I'm 15. I have 15 years — XATO." } },
          { en: "I've got two sisters, but I haven't got a brother.", tr: { ru: "У меня две сестры, но нет брата.", uz: "Mening ikkita opam bor, lekin akam yo‘q." }, hl: "I've got two sisters" },
          { en: "My father is a driver and my mother works in a hospital.", tr: { ru: "Мой папа водитель, а мама работает в больнице.", uz: "Otam haydovchi, onam esa kasalxonada ishlaydi." }, hl: "works" },
          { en: "We live in a small house with a garden.", tr: { ru: "Мы живём в маленьком доме с садом.", uz: "Biz bog‘i bor kichik uyda yashaymiz." }, hl: "We live in" },
          { en: "On weekdays I usually get up at half past six.", tr: { ru: "По будням я обычно встаю в половине седьмого.", uz: "Ish kunlari men odatda olti yarimda turaman." }, hl: "On weekdays" },
          { en: "In my free time I like playing chess and reading.", tr: { ru: "В свободное время я люблю играть в шахматы и читать.", uz: "Bo‘sh vaqtimda shaxmat o‘ynash va kitob o‘qishni yaxshi ko‘raman." }, hl: "I like playing", note: { en: "like + verb-ing: I like playing, I like reading.", ru: "like + глагол с -ing: I like playing, I like reading.", uz: "like + fe’l-ing: I like playing, I like reading." } },
          { en: "I can cook plov, but I can't drive.", tr: { ru: "Я умею готовить плов, но не умею водить машину.", uz: "Men palov pishira olaman, lekin mashina hayday olmayman." }, hl: "I can cook" },
          { en: "Last weekend I visited my aunt in Bukhara. It was great!", tr: { ru: "В прошлые выходные я навестил тётю в Бухаре. Было здорово!", uz: "O‘tgan dam olish kunlari Buxorodagi xolamnikiga bordim. Juda zo‘r bo‘ldi!" }, hl: "visited" },
          { en: "That's all about me. Thank you for listening!", tr: { ru: "Вот и всё обо мне. Спасибо, что выслушали!", uz: "Men haqimda shu. Tinglaganingiz uchun rahmat!" }, hl: "That's all about me" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "introduce", ipa: "/ˌɪn.trəˈdjuːs/", pos: "verb", def: { en: "to tell people your name or someone's name for the first time", ru: "впервые назвать своё или чьё-то имя", uz: "birinchi marta o‘z yoki birovning ismini aytish" }, tr: { ru: "представлять", uz: "tanishtirmoq" }, ex: "Let me introduce my friend Sara.", exTr: { ru: "Позвольте представить мою подругу Сару.", uz: "Dugonam Sarani tanishtirsam." } },
          { w: "hobby", ipa: "/ˈhɒb.i/", pos: "noun", def: { en: "something you like doing in your free time", ru: "то, что вы любите делать в свободное время", uz: "bo‘sh vaqtda qilishni yoqtiradigan ish" }, tr: { ru: "хобби, увлечение", uz: "qiziqish, xobbi" }, ex: "My hobby is taking photos.", exTr: { ru: "Моё хобби — фотографировать.", uz: "Mening qiziqishim — suratga olish." } },
          { w: "free time", ipa: "/ˌfriː ˈtaɪm/", pos: "phrase", def: { en: "time when you don't work or study", ru: "время, когда вы не работаете и не учитесь", uz: "ishlamaydigan va o‘qimaydigan vaqt" }, tr: { ru: "свободное время", uz: "bo‘sh vaqt" }, ex: "What do you do in your free time?", exTr: { ru: "Что ты делаешь в свободное время?", uz: "Bo‘sh vaqtingda nima qilasan?" } },
          { w: "weekday", ipa: "/ˈwiːk.deɪ/", pos: "noun", def: { en: "Monday, Tuesday, Wednesday, Thursday or Friday", ru: "с понедельника по пятницу", uz: "dushanbadan jumagacha bo‘lgan kun" }, tr: { ru: "будний день", uz: "ish kuni" }, ex: "On weekdays I get up early.", exTr: { ru: "По будням я встаю рано.", uz: "Ish kunlari erta turaman." } },
          { w: "be good at", ipa: "/bi ˈɡʊd æt/", pos: "phrase", def: { en: "can do something well", ru: "хорошо что-то уметь", uz: "biror narsani yaxshi qila olish" }, tr: { ru: "хорошо уметь", uz: "…ga usta bo‘lmoq" }, ex: "I'm good at maths.", exTr: { ru: "Я хорошо знаю математику.", uz: "Men matematikani yaxshi bilaman." } },
          { w: "favourite", ipa: "/ˈfeɪ.vər.ɪt/", pos: "adjective", def: { en: "the one you like the most", ru: "тот, который нравится больше всего", uz: "eng yoqadigan" }, tr: { ru: "любимый", uz: "sevimli" }, ex: "My favourite food is manti.", exTr: { ru: "Моя любимая еда — манты.", uz: "Mening sevimli taomim — manti." } },
          { w: "only child", ipa: "/ˌəʊn.li ˈtʃaɪld/", pos: "phrase", def: { en: "a person with no brothers or sisters", ru: "человек без братьев и сестёр", uz: "aka-ukasi va opa-singlisi yo‘q odam" }, tr: { ru: "единственный ребёнок", uz: "yolg‘iz farzand" }, ex: "I'm an only child.", exTr: { ru: "Я единственный ребёнок в семье.", uz: "Men oilada yolg‘iz farzandman." } },
          { w: "a bit of", ipa: "/ə ˈbɪt əv/", pos: "phrase", def: { en: "a little, not much", ru: "немного", uz: "ozgina" }, tr: { ru: "немного", uz: "biroz" }, ex: "I speak a bit of German.", exTr: { ru: "Я немного говорю по-немецки.", uz: "Men biroz nemischa gapiraman." } },
          { w: "together", ipa: "/təˈɡeð.ə/", pos: "adverb", def: { en: "with other people, not alone", ru: "с другими людьми, не одному", uz: "boshqalar bilan, yolg‘iz emas" }, tr: { ru: "вместе", uz: "birga" }, ex: "We cooked dinner together.", exTr: { ru: "Мы вместе приготовили ужин.", uz: "Biz kechki ovqatni birga pishirdik." } },
          { w: "listen", ipa: "/ˈlɪs.ən/", pos: "verb", def: { en: "to try to hear someone or something; the t is silent", ru: "слушать; буква t не читается", uz: "tinglamoq; t harfi o‘qilmaydi" }, tr: { ru: "слушать", uz: "tinglamoq" }, ex: "Thank you for listening.", exTr: { ru: "Спасибо, что выслушали.", uz: "Tinglaganingiz uchun rahmat." } },
        ],
      },
      {
        t: "listen",
        title: "Dilnoza talks about herself",
        intro: {
          en: "Listen to Dilnoza's talk. It is a model for your own talk. Notice the eight parts and the linking phrases.",
          ru: "Послушайте рассказ Дильнозы. Это образец для вашего рассказа. Обратите внимание на восемь частей и связующие фразы.",
          uz: "Dilnozaning nutqini tinglang. Bu sizning nutqingiz uchun namuna. Sakkiz qism va bog‘lovchi iboralarga e’tibor bering.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "Hello! Let me introduce myself. My name is Dilnoza and I'm sixteen years old. I'm from Bukhara, but now I live in Tashkent with my family.", tr: { ru: "Привет! Позвольте представиться. Меня зовут Дильноза, мне шестнадцать лет. Я из Бухары, но сейчас живу в Ташкенте с семьёй.", uz: "Salom! O‘zimni tanishtirsam. Ismim Dilnoza, o‘n olti yoshdaman. Men Buxorodanman, lekin hozir oilam bilan Toshkentda yashayman." } },
          { who: "Dilnoza", voice: "f", text: "I've got one brother and one sister. My brother is a doctor and my sister is at university. We live in a flat on the fifth floor.", tr: { ru: "У меня один брат и одна сестра. Брат — врач, сестра учится в университете. Мы живём в квартире на пятом этаже.", uz: "Mening bitta akam va bitta opam bor. Akam shifokor, opam universitetda o‘qiydi. Biz beshinchi qavatdagi kvartirada yashaymiz." } },
          { who: "Dilnoza", voice: "f", text: "On weekdays I get up at seven and go to school by bus. After school I usually do my homework, and in the evening I help my mother in the kitchen.", tr: { ru: "По будням я встаю в семь и еду в школу на автобусе. После школы обычно делаю уроки, а вечером помогаю маме на кухне.", uz: "Ish kunlari yettida turaman va maktabga avtobusda boraman. Maktabdan keyin odatda uy vazifamni qilaman, kechqurun esa oshxonada onamga yordam beraman." } },
          { who: "Dilnoza", voice: "f", text: "In my free time I like drawing and playing volleyball. I can speak three languages: Uzbek, Russian and a bit of English. I can't swim, but I want to learn.", tr: { ru: "В свободное время я люблю рисовать и играть в волейбол. Я говорю на трёх языках: узбекском, русском и немного на английском. Я не умею плавать, но хочу научиться.", uz: "Bo‘sh vaqtimda rasm chizish va voleybol o‘ynashni yaxshi ko‘raman. Uch tilda gapira olaman: o‘zbek, rus va biroz ingliz tilida. Suzishni bilmayman, lekin o‘rganmoqchiman." } },
          { who: "Dilnoza", voice: "f", text: "Last weekend I visited my grandparents. We cooked plov together and watched an old film. It was great! That's all about me. Thank you for listening.", tr: { ru: "В прошлые выходные я навестила бабушку и дедушку. Мы вместе приготовили плов и посмотрели старый фильм. Было здорово! Вот и всё обо мне. Спасибо, что выслушали.", uz: "O‘tgan dam olish kunlari buvim va bobomnikiga bordim. Birga palov pishirdik va eski film ko‘rdik. Juda zo‘r bo‘ldi! Men haqimda shu. Tinglaganingiz uchun rahmat." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have sixteen years.", right: "I'm sixteen years old.",
            why: { en: "Age uses be, not have: I'm sixteen (years old). Russian «мне 16 лет» and Uzbek «16 yoshdaman» trick you here.", ru: "Возраст — с be, не с have: I'm sixteen (years old).", uz: "Yosh have bilan emas, be bilan aytiladi: I'm sixteen (years old)." },
          },
          {
            wrong: "My mother is work in a bank.", right: "My mother works in a bank.",
            why: { en: "Present Simple has no is: she works. Don't put be before a normal verb.", ru: "В Present Simple нет is: she works. Не ставьте be перед обычным глаголом.", uz: "Present Simple da is yo‘q: she works. Oddiy fe’ldan oldin be qo‘ymang." },
          },
          {
            wrong: "I like play volleyball.", right: "I like playing volleyball.",
            why: { en: "After like, use verb + -ing: I like playing.", ru: "После like — глагол с -ing: I like playing.", uz: "like dan keyin fe’l -ing bilan keladi: I like playing." },
          },
          {
            wrong: "I can to swim.", right: "I can swim.",
            why: { en: "After can, no to: I can swim, she can draw.", ru: "После can частица to не нужна: I can swim.", uz: "can dan keyin to kerak emas: I can swim." },
          },
          {
            wrong: "Last weekend I visit my grandparents.", right: "Last weekend I visited my grandparents.",
            why: { en: "Last weekend is the past, so add -ed: visited, cooked, watched.", ru: "Last weekend — прошлое, добавьте -ed: visited, cooked, watched.", uz: "Last weekend — o‘tgan zamon, -ed qo‘shing: visited, cooked, watched." },
          },
          {
            wrong: "My brother is doctor.", right: "My brother is a doctor.",
            why: { en: "Jobs need a or an: a doctor, an engineer.", ru: "Перед профессией нужен a/an: a doctor, an engineer.", uz: "Kasbdan oldin a/an kerak: a doctor, an engineer." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e1", kind: "listen", instr: LISTEN,
          say: "My name is Dilnoza and I'm sixteen years old.",
          prompt: "How old is Dilnoza?",
          options: ["16", "60", "6"], answer: 0,
          wrong: { 1: { en: "sixTEEN has the stress at the end: 16.", ru: "В sixTEEN ударение в конце: 16.", uz: "sixTEEN da urg‘u oxirida: 16." } },
          hint: { en: "Listen to the stress.", ru: "Слушайте ударение.", uz: "Urg‘uga quloq soling." },
          why: { en: "I'm sixteen years old — 16.", ru: "I'm sixteen years old — ей 16 лет.", uz: "I'm sixteen years old — u 16 yoshda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e2", kind: "listen", instr: LISTEN,
          say: "I'm from Bukhara, but now I live in Tashkent with my family.",
          prompt: "Where is Dilnoza from?",
          options: ["Bukhara", "Tashkent", "Samarkand"], answer: 0,
          wrong: { 1: { en: "She lives in Tashkent now, but she is from Bukhara.", ru: "Сейчас она живёт в Ташкенте, но родом из Бухары.", uz: "U hozir Toshkentda yashaydi, lekin Buxorodan." } },
          hint: { en: "from = the place you were born.", ru: "from — откуда вы родом.", uz: "from — qayerdan ekaningiz." },
          why: { en: "I'm from Bukhara, BUT now I live in Tashkent.", ru: "I'm from Bukhara, НО сейчас живу в Ташкенте.", uz: "I'm from Bukhara, LEKIN hozir Toshkentda yashayman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e3", kind: "listen", instr: LISTEN,
          say: "I've got one brother and one sister. My brother is a doctor and my sister is at university.",
          prompt: "What is her brother's job?",
          options: ["He's a doctor.", "He's a student.", "He's a teacher."], answer: 0,
          wrong: { 1: { en: "Her sister is at university, not her brother.", ru: "В университете учится сестра, а не брат.", uz: "Universitetda opasi o‘qiydi, akasi emas." } },
          hint: { en: "Listen for “My brother is…”.", ru: "Слушайте My brother is…", uz: "My brother is… ni tinglang." },
          why: { en: "My brother is a doctor.", ru: "My brother is a doctor — брат врач.", uz: "My brother is a doctor — akasi shifokor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e4", kind: "listen", instr: LISTEN,
          say: "In my free time I like drawing and playing volleyball.",
          prompt: "What are Dilnoza's hobbies?",
          options: ["drawing and volleyball", "reading and football", "cooking and swimming"], answer: 0,
          hint: { en: "Listen after “In my free time”.", ru: "Слушайте после In my free time.", uz: "In my free time dan keyin tinglang." },
          why: { en: "I like drawing and playing volleyball.", ru: "Она любит рисовать и играть в волейбол.", uz: "U rasm chizish va voleybol o‘ynashni yaxshi ko‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e5", kind: "listen", instr: LISTEN,
          say: "I can speak three languages: Uzbek, Russian and a bit of English. I can't swim, but I want to learn.",
          prompt: "What can't Dilnoza do?",
          options: ["swim", "speak Russian", "speak English"], answer: 0,
          wrong: { 2: { en: "She speaks a bit of English — she can.", ru: "Она немного говорит по-английски — значит, может.", uz: "U biroz inglizcha gapiradi — demak, qila oladi." } },
          hint: { en: "Listen for can't.", ru: "Слушайте can't.", uz: "can't ni tinglang." },
          why: { en: "I can't swim, but I want to learn.", ru: "I can't swim — она не умеет плавать, но хочет научиться.", uz: "I can't swim — u suzishni bilmaydi, lekin o‘rganmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e6", kind: "listen", instr: LISTEN,
          say: "Last weekend I visited my grandparents. We cooked plov together and watched an old film.",
          prompt: "What did Dilnoza do last weekend?",
          options: ["She visited her grandparents.", "She went swimming.", "She played volleyball."], answer: 0,
          hint: { en: "Listen for the -ed verbs.", ru: "Слушайте глаголы на -ed.", uz: "-ed li fe’llarni tinglang." },
          why: { en: "visited my grandparents, cooked plov, watched a film.", ru: "Она навестила бабушку и дедушку, приготовила плов и посмотрела фильм.", uz: "U buvi-bobosinikiga bordi, palov pishirdi va film ko‘rdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e7", kind: "match", instr: { en: "Match each phrase with its part of the talk.", ru: "Соедините фразу с частью рассказа.", uz: "Har bir iborani nutq qismi bilan moslang." },
          pairs: [
            { en: "Let me introduce myself.", m: { en: "the start", ru: "начало", uz: "boshlanish" } },
            { en: "In my free time I…", m: { en: "hobbies", ru: "увлечения", uz: "qiziqishlar" } },
            { en: "I can…, but I can't…", m: { en: "abilities", ru: "умения", uz: "qobiliyatlar" } },
            { en: "Last weekend I…", m: { en: "the past", ru: "прошлое", uz: "o‘tgan zamon" } },
            { en: "Thank you for listening.", m: { en: "the end", ru: "конец", uz: "yakun" } },
          ],
          hint: { en: "Think of the plan of the talk.", ru: "Вспомните план рассказа.", uz: "Nutq rejasini eslang." },
          why: { en: "Start → hobbies → abilities → last weekend → end.", ru: "Начало → увлечения → умения → выходные → конец.", uz: "Boshlanish → qiziqishlar → qobiliyatlar → dam olish → yakun." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e8", kind: "mc", instr: REPLY,
          prompt: "Interviewer: “How old are you?”",
          options: ["I'm seventeen years old.", "I have seventeen years.", "I'm seventeen years."], answer: 0,
          wrong: {
            1: { en: "Age uses be, not have.", ru: "Возраст — с be, а не с have.", uz: "Yosh have emas, be bilan aytiladi." },
            2: { en: "Say I'm seventeen or I'm seventeen years old.", ru: "Говорят I'm seventeen или I'm seventeen years old.", uz: "I'm seventeen yoki I'm seventeen years old deyiladi." },
          },
          hint: { en: "be + number + years old.", ru: "be + число + years old.", uz: "be + son + years old." },
          why: { en: "I'm seventeen years old. (or just I'm seventeen.)", ru: "I'm seventeen years old. (или просто I'm seventeen.)", uz: "I'm seventeen years old. (yoki shunchaki I'm seventeen.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e9", kind: "fill", instr: FILL_VERB,
          prompt: "In my free time I like ___ (read) books about history.",
          answer: ["reading"],
          tr: { ru: "В свободное время я люблю читать книги по истории.", uz: "Bo‘sh vaqtimda tarix haqidagi kitoblarni o‘qishni yaxshi ko‘raman." },
          hint: { en: "like + verb-ing.", ru: "like + глагол с -ing.", uz: "like + fe’l-ing." },
          why: { en: "I like reading. After like we use -ing.", ru: "I like reading — после like глагол с -ing.", uz: "I like reading — like dan keyin fe’l -ing bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e10", kind: "fill", instr: FILL_VERB,
          prompt: "Last weekend I ___ (watch) a football match with my dad.",
          answer: ["watched"],
          tr: { ru: "В прошлые выходные я смотрел футбольный матч с папой.", uz: "O‘tgan dam olish kunlari dadam bilan futbol o‘yinini tomosha qildim." },
          hint: { en: "Last weekend = past. Regular verb + -ed.", ru: "Last weekend — прошлое. Правильный глагол + -ed.", uz: "Last weekend — o‘tgan zamon. To‘g‘ri fe’l + -ed." },
          why: { en: "watch → watched.", ru: "watch → watched.", uz: "watch → watched." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e11", kind: "fix", instr: FIX,
          sentence: "My father work in a bank.", at: 2, answer: ["works"],
          hint: { en: "My father = he.", ru: "My father = he.", uz: "My father = he." },
          why: { en: "he/she → verb + -s: My father works in a bank.", ru: "he/she → глагол + -s: My father works in a bank.", uz: "he/she → fe’l + -s: My father works in a bank." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e12", kind: "fix", instr: FIX,
          sentence: "I can speaks three languages.", at: 2, answer: ["speak"],
          hint: { en: "What form comes after can?", ru: "Какая форма после can?", uz: "can dan keyin qaysi shakl keladi?" },
          why: { en: "After can: the base verb, no -s: I can speak.", ru: "После can — начальная форма без -s: I can speak.", uz: "can dan keyin -s siz asosiy shakl: I can speak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e13", kind: "mc", instr: CHOOSE,
          prompt: "I can't swim, ___ I want to learn.",
          options: ["but", "because", "or"], answer: 0,
          wrong: { 1: { en: "because gives a reason. Here the two ideas are different.", ru: "because вводит причину. А здесь две противоположные мысли.", uz: "because sababni bildiradi. Bu yerda ikki fikr qarama-qarshi." } },
          hint: { en: "Two different ideas: can't … want.", ru: "Две разные мысли: can't … want.", uz: "Ikki xil fikr: can't … want." },
          why: { en: "but joins two different ideas.", ru: "but соединяет противоположные мысли.", uz: "but qarama-qarshi fikrlarni bog‘laydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct for your talk?",
          options: ["I'm from Bukhara.", "I have 16 years.", "I like playing chess.", "Last weekend I visit my aunt.", "My sister is a nurse."], answer: [0, 2, 4],
          hint: { en: "Check: age, like + -ing, past -ed, a/an.", ru: "Проверьте: возраст, like + -ing, прошедшее -ed, a/an.", uz: "Tekshiring: yosh, like + -ing, o‘tgan zamon -ed, a/an." },
          why: { en: "Wrong: I have 16 years (→ I'm 16) and Last weekend I visit (→ visited).", ru: "Ошибки: I have 16 years (→ I'm 16) и Last weekend I visit (→ visited).", uz: "Xatolar: I have 16 years (→ I'm 16) va Last weekend I visit (→ visited)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e15", kind: "order", instr: ORDER,
          words: ["I", "don't", "like", "getting", "up", "early."], extra: ["get"],
          tr: { ru: "Я не люблю рано вставать.", uz: "Men erta turishni yoqtirmayman." },
          hint: { en: "don't like + verb-ing. One word is extra.", ru: "don't like + глагол с -ing. Одно слово лишнее.", uz: "don't like + fe’l-ing. Bitta so‘z ortiqcha." },
          why: { en: "I don't like getting up early. After like → getting, not get.", ru: "I don't like getting up early. После like → getting, а не get.", uz: "I don't like getting up early. like dan keyin → getting, get emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e16", kind: "order", instr: ORDER_Q,
          words: ["What", "languages", "can", "you", "speak?"],
          tr: { ru: "На каких языках ты говоришь?", uz: "Qaysi tillarda gapira olasan?" },
          hint: { en: "What + noun + can + you + verb?", ru: "What + существительное + can + you + глагол?", uz: "What + ot + can + you + fe’l?" },
          why: { en: "What languages can you speak? — can comes before you in a question.", ru: "What languages can you speak? — в вопросе can стоит перед you.", uz: "What languages can you speak? — so‘roq gapda can you dan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-about-me-e17", kind: "dict", instr: DICT,
          say: "I've got one brother and one sister.",
          answer: ["I've got one brother and one sister.", "I have got one brother and one sister."],
          hint: { en: "I've got = I have got.", ru: "I've got = I have got.", uz: "I've got = I have got." },
          why: { en: "I've got one brother and one sister.", ru: "I've got one brother and one sister. — У меня один брат и одна сестра.", uz: "I've got one brother and one sister. — Mening bitta akam va bitta opam bor." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Dilnoza's sentences. Then say each one again with your own information.",
          ru: "Послушайте и повторите фразы Дильнозы. Потом скажите каждую ещё раз о себе.",
          uz: "Dilnozaning gaplarini tinglang va takrorlang. Keyin har birini o‘zingiz haqingizda yana ayting.",
        },
        lines: [
          { voice: "f", text: "Hello! Let me introduce myself. My name is Dilnoza.", tr: { ru: "Привет! Позвольте представиться. Меня зовут Дильноза.", uz: "Salom! O‘zimni tanishtirsam. Ismim Dilnoza." } },
          { voice: "f", text: "I'm sixteen years old and I live in Tashkent.", tr: { ru: "Мне шестнадцать лет, я живу в Ташкенте.", uz: "Men o‘n olti yoshdaman va Toshkentda yashayman." } },
          { voice: "f", text: "In my free time I like drawing and playing volleyball.", tr: { ru: "В свободное время я люблю рисовать и играть в волейбол.", uz: "Bo‘sh vaqtimda rasm chizish va voleybol o‘ynashni yaxshi ko‘raman." } },
          { voice: "f", text: "I can't swim, but I want to learn.", tr: { ru: "Я не умею плавать, но хочу научиться.", uz: "Suzishni bilmayman, lekin o‘rganmoqchiman." } },
          { voice: "f", text: "Last weekend I visited my grandparents. It was great!", tr: { ru: "В прошлые выходные я навестила бабушку и дедушку. Было здорово!", uz: "O‘tgan dam olish kunlari buvim va bobomnikiga bordim. Juda zo‘r bo‘ldi!" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "An interview for an English club. You are the Student: read the Student lines aloud, then answer again with true information about you.",
          ru: "Собеседование в английский клуб. Вы — Student: читайте вслух его реплики, а потом ответьте ещё раз правдиво о себе.",
          uz: "Ingliz tili klubiga suhbat. Siz — Student: uning gaplarini ovoz chiqarib o‘qing, keyin o‘zingiz haqingizda haqiqiy javob bering.",
        },
        lines: [
          { who: "Teacher", voice: "m", text: "Hello! What's your name, and how old are you?", tr: { ru: "Здравствуй! Как тебя зовут и сколько тебе лет?", uz: "Salom! Isming nima va necha yoshdasan?" } },
          { who: "Student", voice: "f", text: "My name is Madina. I'm fifteen years old.", tr: { ru: "Меня зовут Мадина. Мне пятнадцать лет.", uz: "Ismim Madina. O‘n besh yoshdaman." } },
          { who: "Teacher", voice: "m", text: "Tell me about your family.", tr: { ru: "Расскажи о своей семье.", uz: "Oilang haqida gapirib ber." } },
          { who: "Student", voice: "f", text: "I've got a little brother. My mother is a teacher and my father is a driver.", tr: { ru: "У меня есть младший брат. Мама — учитель, папа — водитель.", uz: "Mening ukam bor. Onam o‘qituvchi, otam haydovchi." } },
          { who: "Teacher", voice: "m", text: "What do you like doing in your free time?", tr: { ru: "Что ты любишь делать в свободное время?", uz: "Bo‘sh vaqtingda nima qilishni yoqtirasan?" } },
          { who: "Student", voice: "f", text: "I like reading and dancing. I can dance very well!", tr: { ru: "Я люблю читать и танцевать. Я очень хорошо танцую!", uz: "Kitob o‘qish va raqsga tushishni yaxshi ko‘raman. Juda yaxshi raqs tushaman!" } },
          { who: "Teacher", voice: "m", text: "What did you do last weekend?", tr: { ru: "Что ты делала в прошлые выходные?", uz: "O‘tgan dam olish kunlari nima qilding?" } },
          { who: "Student", voice: "f", text: "I stayed at home and cooked dinner with my mum.", tr: { ru: "Я была дома и готовила ужин с мамой.", uz: "Uyda qoldim va onam bilan kechki ovqat pishirdim." } },
        ],
      },
      {
        t: "write", min: 45,
        prompt: {
          en: "Write your talk “All about me” (45–60 words). Use the eight parts: name and age, family, home, your day, hobbies, can / can't, last weekend, and a polite ending. Then read it aloud and time yourself.",
          ru: "Напишите свой рассказ «Всё обо мне» (45–60 слов). Используйте восемь частей: имя и возраст, семья, дом, ваш день, увлечения, can / can't, прошлые выходные и вежливое окончание. Потом прочитайте вслух и засеките время.",
          uz: "«Men haqimda hammasi» nutqingizni yozing (45–60 so‘z). Sakkiz qismdan foydalaning: ism va yosh, oila, uy, kuningiz, qiziqishlar, can / can't, o‘tgan dam olish va xushmuomala yakun. Keyin ovoz chiqarib o‘qing va vaqtni o‘lchang.",
        },
        tips: [
          { en: "One or two sentences for each part.", ru: "По одному-два предложения на каждую часть.", uz: "Har bir qismga bir-ikki gap." },
          { en: "Use and, but and because to join ideas.", ru: "Соединяйте мысли с помощью and, but и because.", uz: "Fikrlarni and, but va because bilan bog‘lang." },
          { en: "Check: I'm (age), like + -ing, can + verb, last weekend + -ed.", ru: "Проверьте: I'm (возраст), like + -ing, can + глагол, last weekend + -ed.", uz: "Tekshiring: I'm (yosh), like + -ing, can + fe’l, last weekend + -ed." },
        ],
        model: "Hello! Let me introduce myself. My name is Aziz and I'm seventeen. I'm from Samarkand. I've got two sisters, and we live in a big house with a garden. On weekdays I get up at seven and go to college. In my free time I like playing football because it's fun. I can cook, but I can't sing. Last weekend I visited my uncle and we watched a match together. That's all about me. Thank you!",
        modelTr: {
          ru: "Привет! Позвольте представиться. Меня зовут Азиз, мне семнадцать лет. Я из Самарканда. У меня две сестры, и мы живём в большом доме с садом. По будням я встаю в семь и иду в колледж. В свободное время я люблю играть в футбол, потому что это весело. Я умею готовить, но не умею петь. В прошлые выходные я навестил дядю, и мы вместе посмотрели матч. Вот и всё обо мне. Спасибо!",
          uz: "Salom! O‘zimni tanishtirsam. Ismim Aziz, o‘n yetti yoshdaman. Men Samarqanddanman. Mening ikkita singlim bor, biz bog‘i bor katta uyda yashaymiz. Ish kunlari yettida turaman va kollejga boraman. Bo‘sh vaqtimda futbol o‘ynashni yaxshi ko‘raman, chunki bu qiziqarli. Ovqat pishira olaman, lekin qo‘shiq ayta olmayman. O‘tgan dam olish kunlari amakimnikiga bordim va birga o‘yin tomosha qildik. Men haqimda shu. Rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-about-me-q1", kind: "mc", instr: CHOOSE_SENT,
        prompt: "Which sentence is correct?",
        options: ["I have fourteen years.", "I'm fourteen years old.", "I'm have fourteen."], answer: 1,
        hint: { en: "Age uses be.", ru: "Возраст — с be.", uz: "Yosh be bilan." },
        why: { en: "I'm fourteen years old.", ru: "I'm fourteen years old. — Мне четырнадцать лет.", uz: "I'm fourteen years old. — Men o‘n to‘rt yoshdaman." },
      },
      {
        id: "a1-about-me-q2", kind: "fill", instr: FILL_VERB,
        prompt: "My sister likes ___ (dance).",
        answer: ["dancing"],
        tr: { ru: "Моя сестра любит танцевать.", uz: "Singlim raqsga tushishni yaxshi ko‘radi." },
        hint: { en: "like + -ing; dance loses its e.", ru: "like + -ing; у dance выпадает e.", uz: "like + -ing; dance da e tushib qoladi." },
        why: { en: "dance → dancing (drop the e, add -ing).", ru: "dance → dancing (убираем e, добавляем -ing).", uz: "dance → dancing (e tushadi, -ing qo‘shiladi)." },
      },
      {
        id: "a1-about-me-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Last Saturday we ___ (play) tennis in the park.",
        answer: ["played"],
        tr: { ru: "В прошлую субботу мы играли в теннис в парке.", uz: "O‘tgan shanba bog‘da tennis o‘ynadik." },
        hint: { en: "Past: + -ed.", ru: "Прошлое: + -ed.", uz: "O‘tgan zamon: + -ed." },
        why: { en: "play → played.", ru: "play → played.", uz: "play → played." },
      },
      {
        id: "a1-about-me-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which phrase is good for the END of your talk?",
        options: ["Let me introduce myself.", "That's all about me. Thank you for listening!", "In my free time I…"], answer: 1,
        hint: { en: "Say thank you at the end.", ru: "В конце говорят спасибо.", uz: "Oxirida rahmat aytiladi." },
        why: { en: "That's all about me. Thank you for listening! — a polite ending.", ru: "That's all about me. Thank you for listening! — вежливое окончание.", uz: "That's all about me. Thank you for listening! — xushmuomala yakun." },
      },
      {
        id: "a1-about-me-q5", kind: "listen", instr: LISTEN,
        say: "I can play the piano, but I can't sing.",
        prompt: "What can't the speaker do?",
        options: ["play the piano", "sing", "dance"], answer: 1,
        hint: { en: "can't — the t is often quiet; listen for but.", ru: "В can't звук t слабый; слушайте после but.", uz: "can't da t sust eshitiladi; but dan keyin tinglang." },
        why: { en: "I can play the piano, but I can't sing.", ru: "Играть на пианино умеет, а петь — нет.", uz: "Pianino chala oladi, lekin qo‘shiq ayta olmaydi." },
      },
    ],
  },
  {
    id: "a1-review", level: "a1", unit: "a1-u16", title: "A1 review",
    mins: 15, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will review the key grammar of the whole A1 level and check that you are ready for A2.",
      ru: "Вы повторите ключевую грамматику всего уровня A1 и проверите, готовы ли вы к A2.",
      uz: "Siz butun A1 darajasining asosiy grammatikasini takrorlaysiz va A2 ga tayyorligingizni tekshirasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "People and things: be, have got, pronouns, nouns", ru: "Люди и вещи: be, have got, местоимения, существительные", uz: "Odamlar va narsalar: be, have got, olmoshlar, otlar" },
        body: {
          en: "This is the base of A1. Be tells who or what someone is. Have got tells what you own or your family. Possessives (my, his, her…) come before a noun, object pronouns (me, him, her…) come after a verb. Singular countable nouns need a or an; some plurals are irregular.",
          ru: "Это основа A1. Be говорит, кто или что это. Have got — что у вас есть, какая семья. Притяжательные (my, his, her…) стоят перед существительным, объектные местоимения (me, him, her…) — после глагола. Исчисляемому существительному в единственном числе нужен a или an; некоторые формы множественного числа неправильные.",
          uz: "Bu A1 ning asosi. Be kim yoki nima ekanini bildiradi. Have got — sizda nima borligini, oilangizni bildiradi. Egalik olmoshlari (my, his, her…) otdan oldin, obyekt olmoshlari (me, him, her…) fe’ldan keyin keladi. Birlikdagi sanaladigan otga a yoki an kerak; ba’zi ko‘plik shakllari noto‘g‘ri yasaladi.",
        },
        rules: [
          { en: "be: I am · he/she/it is · we/you/they are · I'm not · Is she…? · was/were for the past.", ru: "be: I am · he/she/it is · we/you/they are · I'm not · Is she…? · в прошлом was/were.", uz: "be: I am · he/she/it is · we/you/they are · I'm not · Is she…? · o‘tgan zamonda was/were." },
          { en: "have got: I/you/we/they have got · he/she/it has got · Have you got…? — Yes, I have.", ru: "have got: I/you/we/they have got · he/she/it has got · Have you got…? — Yes, I have.", uz: "have got: I/you/we/they have got · he/she/it has got · Have you got…? — Yes, I have." },
          { en: "my/your/his/her/our/their + noun · me/you/him/her/us/them after a verb: I like her.", ru: "my/your/his/her/our/their + существительное · me/you/him/her/us/them после глагола: I like her.", uz: "my/your/his/her/our/their + ot · me/you/him/her/us/them fe’ldan keyin: I like her." },
          { en: "a + consonant sound (a book), an + vowel sound (an apple) · the = a known thing · child → children, man → men, tooth → teeth, person → people.", ru: "a — перед согласным звуком (a book), an — перед гласным (an apple) · the — известный предмет · child → children, man → men, tooth → teeth, person → people.", uz: "a — undosh tovushdan oldin (a book), an — unli tovushdan oldin (an apple) · the — ma’lum narsa · child → children, man → men, tooth → teeth, person → people." },
          { en: "There is + singular / uncountable · There are + plural · How many + plural · How much + uncountable · some (+) / any (− and ?).", ru: "There is + ед. число / неисчисляемое · There are + мн. число · How many + мн. число · How much + неисчисляемое · some (+) / any (− и ?).", uz: "There is + birlik / sanalmaydigan · There are + ko‘plik · How many + ko‘plik · How much + sanalmaydigan · some (+) / any (− va ?)." },
        ],
        pattern: "I am · she is · they are · she has got · There is / are · How much / many",
      },
      {
        t: "explain",
        head: { en: "Actions: Present Simple, Present Continuous, can, like + -ing", ru: "Действия: Present Simple, Present Continuous, can, like + -ing", uz: "Harakatlar: Present Simple, Present Continuous, can, like + -ing" },
        body: {
          en: "Use the Present Simple for habits and facts (every day, usually), and the Present Continuous for now (now, Look!, at the moment). Can and imperatives are followed by the base verb with no to. After like, love and hate use verb + -ing. Adverbs of frequency go before the main verb but after be.",
          ru: "Present Simple — для привычек и фактов (every day, usually), Present Continuous — для того, что происходит сейчас (now, Look!, at the moment). После can и в повелительном наклонении — начальная форма глагола без to. После like, love, hate — глагол с -ing. Наречия частотности стоят перед основным глаголом, но после be.",
          uz: "Present Simple — odatlar va faktlar uchun (every day, usually), Present Continuous — hozir bo‘layotgan ish uchun (now, Look!, at the moment). can dan keyin va buyruq gapda to siz asosiy fe’l keladi. like, love, hate dan keyin fe’l -ing bilan keladi. Takrorlanish ravishlari asosiy fe’ldan oldin, lekin be dan keyin keladi.",
        },
        rules: [
          { en: "Present Simple: I work · she works · she doesn't work · Does she work?", ru: "Present Simple: I work · she works · she doesn't work · Does she work?", uz: "Present Simple: I work · she works · she doesn't work · Does she work?" },
          { en: "Present Continuous: I am working · she is working · they aren't working · Is he working?", ru: "Present Continuous: I am working · she is working · they aren't working · Is he working?", uz: "Present Continuous: I am working · she is working · they aren't working · Is he working?" },
          { en: "can + base verb: She can swim. Can you drive? · Imperative: Open the door. Don't run.", ru: "can + начальная форма: She can swim. Can you drive? · Повелительное: Open the door. Don't run.", uz: "can + asosiy fe’l: She can swim. Can you drive? · Buyruq: Open the door. Don't run." },
          { en: "like + -ing: I like cooking. · He usually walks. · She is always late.", ru: "like + -ing: I like cooking. · He usually walks. · She is always late.", uz: "like + -ing: I like cooking. · He usually walks. · She is always late." },
        ],
        pattern: "habit → Present Simple · now → am/is/are + -ing · can / imperative + base verb",
      },
      {
        t: "explain",
        head: { en: "Time, place, past and wishes", ru: "Время, место, прошлое и желания", uz: "Vaqt, joy, o‘tgan zamon va istaklar" },
        body: {
          en: "Prepositions of time: at for clock times, on for days and dates, in for months, years and parts of the day. Prepositions of place: in, on, under, next to, between. For the past, use was/were and regular verbs + -ed. To talk about wishes use want to + verb or would like (I'd like) + noun or to + verb. English word order is fixed: subject + verb + object + place + time.",
          ru: "Предлоги времени: at — с часами, on — с днями и датами, in — с месяцами, годами и частями дня. Предлоги места: in, on, under, next to, between. Для прошлого — was/were и правильные глаголы + -ed. Желания: want to + глагол или would like (I'd like) + существительное или to + глагол. Порядок слов в английском строгий: подлежащее + глагол + дополнение + место + время.",
          uz: "Vaqt predloglari: at — soat bilan, on — kun va sanalar bilan, in — oylar, yillar va kun qismlari bilan. Joy predloglari: in, on, under, next to, between. O‘tgan zamon uchun was/were va to‘g‘ri fe’llar + -ed. Istaklar: want to + fe’l yoki would like (I'd like) + ot yoki to + fe’l. Ingliz tilida so‘z tartibi qat’iy: ega + fe’l + to‘ldiruvchi + joy + vaqt.",
        },
        rules: [
          { en: "at 7 o'clock · on Monday · on 5 May · in May · in 2024 · in the morning · at night.", ru: "at 7 o'clock · on Monday · on 5 May · in May · in 2024 · in the morning · at night.", uz: "at 7 o'clock · on Monday · on 5 May · in May · in 2024 · in the morning · at night." },
          { en: "Past: I was · we were · I wasn't · Were you…? · visit → visited, stay → stayed, study → studied.", ru: "Прошлое: I was · we were · I wasn't · Were you…? · visit → visited, stay → stayed, study → studied.", uz: "O‘tgan zamon: I was · we were · I wasn't · Were you…? · visit → visited, stay → stayed, study → studied." },
          { en: "I want to be a doctor. · I'd like a coffee. · I'd like to visit London.", ru: "I want to be a doctor. · I'd like a coffee. · I'd like to visit London.", uz: "I want to be a doctor. · I'd like a coffee. · I'd like to visit London." },
          { en: "Join ideas: and (more), but (different), or (choice), because (reason).", ru: "Соединяйте: and (и), but (но), or (или), because (потому что).", uz: "Bog‘lang: and (va), but (lekin), or (yoki), because (chunki)." },
          { en: "Adjectives go before nouns and have no plural: a big house, two big houses.", ru: "Прилагательные стоят перед существительным и не имеют множественного числа: a big house, two big houses.", uz: "Sifatlar otdan oldin keladi va ko‘plik shakli yo‘q: a big house, two big houses." },
        ],
        pattern: "subject + verb + object + place + time · at / on / in",
      },
      {
        t: "examples",
        items: [
          { en: "My parents are doctors and my sister is a student.", tr: { ru: "Мои родители — врачи, а сестра — студентка.", uz: "Ota-onam shifokor, opam esa talaba." }, hl: "are" },
          { en: "Aziz has got two brothers, but he hasn't got a sister.", tr: { ru: "У Азиза два брата, но нет сестры.", uz: "Azizning ikkita akasi bor, lekin opasi yo‘q." }, hl: "has got" },
          { en: "This is Olga. Do you know her?", tr: { ru: "Это Ольга. Ты её знаешь?", uz: "Bu Olga. Uni taniysanmi?" }, hl: "her" },
          { en: "There are three children and two men in the room.", tr: { ru: "В комнате трое детей и двое мужчин.", uz: "Xonada uchta bola va ikkita erkak bor." }, hl: "children" },
          { en: "How much sugar do you want? — Just a little.", tr: { ru: "Сколько тебе сахара? — Совсем немного.", uz: "Qancha shakar xohlaysan? — Ozgina." }, hl: "How much", note: { en: "sugar is uncountable → How much.", ru: "sugar неисчисляемое → How much.", uz: "sugar sanalmaydi → How much." } },
          { en: "She usually walks to work, but today she is taking a taxi.", tr: { ru: "Обычно она ходит на работу пешком, но сегодня едет на такси.", uz: "U odatda ishga piyoda boradi, lekin bugun taksida ketyapti." }, hl: "is taking", note: { en: "usually → Present Simple; today / now → Present Continuous.", ru: "usually → Present Simple; today / now → Present Continuous.", uz: "usually → Present Simple; today / now → Present Continuous." } },
          { en: "I can swim, but I can't ski.", tr: { ru: "Я умею плавать, но не умею кататься на лыжах.", uz: "Men suza olaman, lekin chang‘ida ucha olmayman." }, hl: "can't" },
          { en: "My birthday is in May. The party is on Saturday at six.", tr: { ru: "Мой день рождения в мае. Праздник в субботу в шесть.", uz: "Tug‘ilgan kunim mayda. Bazm shanba kuni soat oltida." }, hl: "on Saturday at six" },
          { en: "Yesterday we were at home and we watched a film.", tr: { ru: "Вчера мы были дома и смотрели фильм.", uz: "Kecha biz uyda edik va film ko‘rdik." }, hl: "were" },
          { en: "I'd like to visit London because I want to practise my English.", tr: { ru: "Я бы хотел побывать в Лондоне, потому что хочу практиковать английский.", uz: "Londonga borishni xohlardim, chunki ingliz tilimni mashq qilmoqchiman." }, hl: "I'd like to visit" },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Hi, Madina! Where were you last week?", tr: { ru: "Привет, Мадина! Где ты была на прошлой неделе?", uz: "Salom, Madina! O‘tgan hafta qayerda eding?" } },
          { who: "Madina", voice: "f", text: "Hi, Tom! I was in Samarkand with my sister. We stayed in a small hotel near the Registan.", tr: { ru: "Привет, Том! Я была в Самарканде с сестрой. Мы жили в маленькой гостинице рядом с Регистаном.", uz: "Salom, Tom! Opam bilan Samarqandda edim. Registon yaqinidagi kichkina mehmonxonada turdik." } },
          { who: "Tom", voice: "m", text: "Really? Did you like it?", tr: { ru: "Правда? Тебе понравилось?", uz: "Rostdanmi? Senga yoqdimi?" } },
          { who: "Madina", voice: "f", text: "I loved it! There are so many beautiful buildings, and the food is great.", tr: { ru: "Очень понравилось! Там так много красивых зданий, и еда отличная.", uz: "Juda yoqdi! U yerda go‘zal binolar juda ko‘p, ovqati ham zo‘r." } },
          { who: "Tom", voice: "m", text: "What are you doing now?", tr: { ru: "А что ты сейчас делаешь?", uz: "Hozir nima qilyapsan?" } },
          { who: "Madina", voice: "f", text: "I'm waiting for Olga. We want to watch a film tonight. Would you like to come?", tr: { ru: "Жду Ольгу. Мы хотим сегодня вечером посмотреть фильм. Хочешь с нами?", uz: "Olgani kutyapman. Bugun kechqurun film ko‘rmoqchimiz. Biz bilan borasanmi?" } },
          { who: "Tom", voice: "m", text: "Yes, please! But I can't stay late, because I usually get up at six.", tr: { ru: "Да, с удовольствием! Но я не могу допоздна, потому что обычно встаю в шесть.", uz: "Ha, albatta! Lekin kech qololmayman, chunki odatda oltida turaman." } },
          { who: "Madina", voice: "f", text: "No problem. The film starts at seven and finishes at nine.", tr: { ru: "Без проблем. Фильм начинается в семь и заканчивается в девять.", uz: "Muammo yo‘q. Film yettida boshlanib, to‘qqizda tugaydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am agree with you.", right: "I agree with you.",
            why: { en: "agree is a verb — no am. Russian «я согласен» and Uzbek «roziman» make people add am.", ru: "agree — глагол, am не нужно. Русское «я согласен» подталкивает добавить am.", uz: "agree — fe’l, am kerak emas. O‘zbekcha «roziman» am qo‘shishga undaydi." },
          },
          {
            wrong: "She have got a cat.", right: "She has got a cat.",
            why: { en: "he/she/it → has got.", ru: "he/she/it → has got.", uz: "he/she/it → has got." },
          },
          {
            wrong: "There is many people in the park.", right: "There are many people in the park.",
            why: { en: "people is plural → There are.", ru: "people — множественное число → There are.", uz: "people — ko‘plik → There are." },
          },
          {
            wrong: "Yesterday I am at home.", right: "Yesterday I was at home.",
            why: { en: "Yesterday = past → was / were.", ru: "Yesterday — прошлое → was / were.", uz: "Yesterday — o‘tgan zamon → was / were." },
          },
          {
            wrong: "He is teacher.", right: "He is a teacher.",
            why: { en: "A singular job needs a / an. Russian and Uzbek have no articles, so this is very common.", ru: "Перед профессией в ед. числе нужен a / an. В русском артиклей нет, поэтому ошибка очень частая.", uz: "Birlikdagi kasbdan oldin a / an kerak. O‘zbek tilida artikl yo‘q, shuning uchun bu xato juda ko‘p uchraydi." },
          },
          {
            wrong: "I like very much football.", right: "I like football very much.",
            why: { en: "Word order: verb + object, then very much at the end.", ru: "Порядок слов: глагол + дополнение, а very much — в конце.", uz: "So‘z tartibi: fe’l + to‘ldiruvchi, very much esa oxirida." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-review-e1", kind: "mc", instr: CHOOSE,
          prompt: "My parents ___ teachers.",
          options: ["am", "is", "are"], answer: 2,
          hint: { en: "My parents = they.", ru: "My parents = they.", uz: "My parents = they." },
          why: { en: "they → are.", ru: "they → are.", uz: "they → are." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e2", kind: "match", instr: { en: "Match the singular and the plural.", ru: "Соедините единственное и множественное число.", uz: "Birlik va ko‘plikni moslang." },
          pairs: [
            { en: "child", m: { en: "children", ru: "children (дети)", uz: "children (bolalar)" } },
            { en: "man", m: { en: "men", ru: "men (мужчины)", uz: "men (erkaklar)" } },
            { en: "tooth", m: { en: "teeth", ru: "teeth (зубы)", uz: "teeth (tishlar)" } },
            { en: "person", m: { en: "people", ru: "people (люди)", uz: "people (odamlar)" } },
            { en: "woman", m: { en: "women", ru: "women (женщины)", uz: "women (ayollar)" } },
          ],
          hint: { en: "These plurals have no -s.", ru: "У этих слов множественное число без -s.", uz: "Bu so‘zlarning ko‘pligi -s siz." },
          why: { en: "Irregular plurals: children, men, teeth, people, women.", ru: "Неправильные формы: children, men, teeth, people, women.", uz: "Noto‘g‘ri ko‘plik: children, men, teeth, people, women." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e3", kind: "mc", instr: CHOOSE,
          prompt: "Sara ___ got a new phone.",
          options: ["have", "has", "is"], answer: 1,
          hint: { en: "Sara = she.", ru: "Sara = she.", uz: "Sara = she." },
          why: { en: "she → has got.", ru: "she → has got.", uz: "she → has got." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e4", kind: "fill", instr: ONE_WORD,
          prompt: "This is my friend Anna. I see ___ every day at school.",
          answer: ["her"],
          tr: { ru: "Это моя подруга Анна. Я вижу её каждый день в школе.", uz: "Bu dugonam Anna. Men uni har kuni maktabda ko‘raman." },
          hint: { en: "Anna after a verb: she → ?", ru: "Анна после глагола: she → ?", uz: "Anna fe’ldan keyin: she → ?" },
          why: { en: "After a verb use the object pronoun: she → her.", ru: "После глагола — объектное местоимение: she → her.", uz: "Fe’ldan keyin obyekt olmoshi: she → her." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e5", kind: "fill", instr: ONE_WORD,
          prompt: "Can I have ___ apple, please?",
          answer: ["an"],
          tr: { ru: "Можно мне яблоко, пожалуйста?", uz: "Menga bitta olma bersangiz?" },
          hint: { en: "apple starts with a vowel sound.", ru: "apple начинается с гласного звука.", uz: "apple unli tovush bilan boshlanadi." },
          why: { en: "an + vowel sound: an apple.", ru: "an + гласный звук: an apple.", uz: "an + unli tovush: an apple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e6", kind: "mc", instr: CHOOSE,
          prompt: "There ___ some eggs in the fridge.",
          options: ["is", "are", "be"], answer: 1,
          hint: { en: "eggs — singular or plural?", ru: "eggs — единственное или множественное?", uz: "eggs — birlikmi yoki ko‘plik?" },
          why: { en: "eggs is plural → There are.", ru: "eggs — мн. число → There are.", uz: "eggs — ko‘plik → There are." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e7", kind: "mc", instr: CHOOSE,
          prompt: "How ___ water do you drink every day?",
          options: ["many", "much", "some"], answer: 1,
          wrong: { 0: { en: "many is for plural nouns you can count.", ru: "many — для исчисляемых во мн. числе.", uz: "many — sanaladigan ko‘plikdagi otlar uchun." } },
          hint: { en: "Can you count water?", ru: "Можно ли посчитать воду?", uz: "Suvni sanash mumkinmi?" },
          why: { en: "water is uncountable → How much.", ru: "water неисчисляемое → How much.", uz: "water sanalmaydi → How much." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e8", kind: "fill", instr: ONE_WORD,
          prompt: "Sorry, we haven't got ___ milk. Would you like some juice?",
          answer: ["any"],
          tr: { ru: "Извини, у нас нет молока. Хочешь сока?", uz: "Kechirasiz, sutimiz yo‘q. Sharbat ichasizmi?" },
          hint: { en: "Negative sentence: some or any?", ru: "Отрицание: some или any?", uz: "Inkor gap: some yoki any?" },
          why: { en: "any in negatives and questions; some in positive sentences and offers.", ru: "any — в отрицаниях и вопросах; some — в утверждениях и предложениях.", uz: "any — inkor va so‘roq gaplarda; some — bo‘lishli gaplarda va taklifda." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e9", kind: "mc", instr: CHOOSE,
          prompt: "My birthday is ___ July.",
          options: ["in", "on", "at"], answer: 0,
          wrong: { 1: { en: "on is for days and dates: on Monday, on 5 July.", ru: "on — для дней и дат: on Monday, on 5 July.", uz: "on — kun va sanalar uchun: on Monday, on 5 July." } },
          hint: { en: "A month.", ru: "Месяц.", uz: "Oy." },
          why: { en: "Months take in: in July.", ru: "С месяцами — in: in July.", uz: "Oylar bilan in: in July." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e10", kind: "order", instr: ORDER,
          words: ["He", "never", "eats", "meat."], extra: ["doesn't"],
          tr: { ru: "Он никогда не ест мясо.", uz: "U hech qachon go‘sht yemaydi." },
          hint: { en: "never before the verb; one negative only. One word is extra.", ru: "never перед глаголом; одно отрицание. Одно слово лишнее.", uz: "never fe’ldan oldin; faqat bitta inkor. Bitta so‘z ortiqcha." },
          why: { en: "He never eats meat. never is already negative, so doesn't is not needed.", ru: "He never eats meat. never уже отрицание, doesn't не нужен.", uz: "He never eats meat. never o‘zi inkor, doesn't kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e11", kind: "fill", instr: FILL_VERB,
          prompt: "My brother likes ___ (cook) for the family.",
          answer: ["cooking"],
          tr: { ru: "Мой брат любит готовить для семьи.", uz: "Akam oila uchun ovqat pishirishni yaxshi ko‘radi." },
          hint: { en: "like + -ing.", ru: "like + -ing.", uz: "like + -ing." },
          why: { en: "likes cooking — after like use verb + -ing.", ru: "likes cooking — после like глагол с -ing.", uz: "likes cooking — like dan keyin fe’l -ing bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e12", kind: "mc", instr: CHOOSE,
          prompt: "Look! The children ___ in the garden.",
          options: ["play", "plays", "are playing"], answer: 2,
          wrong: { 0: { en: "Look! shows it is happening now → Present Continuous.", ru: "Look! — действие происходит сейчас → Present Continuous.", uz: "Look! — ish hozir bo‘lyapti → Present Continuous." } },
          hint: { en: "Look! = now.", ru: "Look! = сейчас.", uz: "Look! = hozir." },
          why: { en: "Now → am/is/are + -ing: The children are playing.", ru: "Сейчас → am/is/are + -ing: The children are playing.", uz: "Hozir → am/is/are + -ing: The children are playing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e13", kind: "fix", instr: FIX,
          sentence: "At the moment I am read a book.", at: 5, answer: ["reading"],
          hint: { en: "am + verb-?", ru: "am + глагол с …?", uz: "am + fe’l-?" },
          why: { en: "Present Continuous: am reading.", ru: "Present Continuous: am reading.", uz: "Present Continuous: am reading." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e14", kind: "mc", instr: CHOOSE,
          prompt: "___ the window, please. It's cold.",
          options: ["Close", "Closes", "Closing"], answer: 0,
          hint: { en: "An instruction: the base verb.", ru: "Указание: начальная форма глагола.", uz: "Ko‘rsatma: asosiy fe’l." },
          why: { en: "Imperative = base verb: Close the window, please.", ru: "Повелительное наклонение = начальная форма: Close the window, please.", uz: "Buyruq = asosiy fe’l: Close the window, please." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e15", kind: "fill", instr: ONE_WORD,
          prompt: "Yesterday my friends and I ___ at the cinema.",
          answer: ["were"],
          tr: { ru: "Вчера мы с друзьями были в кино.", uz: "Kecha do‘stlarim va men kinoteatrda edik." },
          hint: { en: "my friends and I = we; yesterday = past.", ru: "my friends and I = we; yesterday — прошлое.", uz: "my friends and I = we; yesterday — o‘tgan zamon." },
          why: { en: "we → were.", ru: "we → were.", uz: "we → were." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e16", kind: "fill", instr: FILL_VERB,
          prompt: "Last summer we ___ (stay) in a hotel in Bukhara.",
          answer: ["stayed"],
          tr: { ru: "Прошлым летом мы жили в гостинице в Бухаре.", uz: "O‘tgan yozda Buxorodagi mehmonxonada turdik." },
          hint: { en: "Past: + -ed. stay ends in a vowel + y.", ru: "Прошлое: + -ed. stay оканчивается на гласную + y.", uz: "O‘tgan zamon: + -ed. stay unli + y bilan tugaydi." },
          why: { en: "stay → stayed (vowel + y: just add -ed). Compare study → studied.", ru: "stay → stayed (гласная + y — просто -ed). Сравните study → studied.", uz: "stay → stayed (unli + y — faqat -ed). Solishtiring: study → studied." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e17", kind: "mc", instr: CHOOSE,
          prompt: "I'm hungry ___ I didn't have breakfast.",
          options: ["because", "but", "or"], answer: 0,
          hint: { en: "The second part is the reason.", ru: "Вторая часть — причина.", uz: "Ikkinchi qism — sabab." },
          why: { en: "because gives a reason.", ru: "because вводит причину.", uz: "because sababni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e18", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I want to be a pilot.", "She don't like fish.", "I'd like a cup of tea, please.", "There is two cats in the garden.", "We have got a big red car."], answer: [0, 2, 4],
          hint: { en: "Check: she → doesn't; two cats → are.", ru: "Проверьте: she → doesn't; two cats → are.", uz: "Tekshiring: she → doesn't; two cats → are." },
          why: { en: "Wrong: She don't (→ doesn't) and There is two cats (→ There are).", ru: "Ошибки: She don't (→ doesn't) и There is two cats (→ There are).", uz: "Xatolar: She don't (→ doesn't) va There is two cats (→ There are)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e19", kind: "order", instr: ORDER_Q,
          words: ["Why", "are", "you", "learning", "English?"], extra: ["do"],
          tr: { ru: "Почему ты учишь английский?", uz: "Nega ingliz tilini o‘rganyapsan?" },
          hint: { en: "Question word + are + you + verb-ing. One word is extra.", ru: "Вопросительное слово + are + you + глагол-ing. Одно слово лишнее.", uz: "So‘roq so‘z + are + you + fe’l-ing. Bitta so‘z ortiqcha." },
          why: { en: "Present Continuous question: Why are you learning English? — Because I want to travel!", ru: "Вопрос в Present Continuous: Why are you learning English? — Because I want to travel!", uz: "Present Continuous so‘rog‘i: Why are you learning English? — Because I want to travel!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-review-e20", kind: "dict", instr: DICT,
          say: "I would like to visit London next year.",
          answer: ["I would like to visit London next year.", "I'd like to visit London next year."],
          hint: { en: "would like + to + verb.", ru: "would like + to + глагол.", uz: "would like + to + fe’l." },
          why: { en: "I would like (I'd like) to visit London next year.", ru: "I would like to visit London next year. — Я бы хотел побывать в Лондоне в следующем году.", uz: "I would like to visit London next year. — Kelasi yili Londonga borishni xohlardim." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Each sentence has a different piece of A1 grammar. Say which one!",
          ru: "Послушайте и повторите. В каждом предложении — своя грамматика A1. Назовите её!",
          uz: "Tinglang va takrorlang. Har bir gapda A1 ning alohida grammatikasi bor. Qaysiligini ayting!",
        },
        lines: [
          { voice: "f", text: "There are two beds and a big window in my room.", tr: { ru: "В моей комнате две кровати и большое окно.", uz: "Xonamda ikkita karavot va katta deraza bor." } },
          { voice: "m", text: "She usually reads in the evening, but now she is cooking.", tr: { ru: "Обычно вечером она читает, но сейчас готовит.", uz: "U odatda kechqurun kitob o‘qiydi, lekin hozir ovqat pishiryapti." } },
          { voice: "f2", text: "Yesterday was cold, so we stayed at home.", tr: { ru: "Вчера было холодно, поэтому мы остались дома.", uz: "Kecha sovuq edi, shuning uchun uyda qoldik." } },
          { voice: "m2", text: "I can't drive, but I'd like to learn.", tr: { ru: "Я не умею водить, но хотел бы научиться.", uz: "Men mashina hayday olmayman, lekin o‘rganishni xohlardim." } },
          { voice: "f", text: "How many brothers and sisters have you got?", tr: { ru: "Сколько у тебя братьев и сестёр?", uz: "Nechta aka-uka va opa-singling bor?" } },
        ],
      },
      {
        t: "write", min: 40,
        prompt: {
          en: "You are in a hotel in Samarkand. Write a message to a friend (40–60 words): where you are and what is in the hotel (there is / are), what you did yesterday (was / -ed), what you are doing now, and what you want to do tomorrow.",
          ru: "Вы в гостинице в Самарканде. Напишите сообщение другу (40–60 слов): где вы и что есть в гостинице (there is / are), что вы делали вчера (was / -ed), что делаете сейчас и что хотите сделать завтра.",
          uz: "Siz Samarqanddagi mehmonxonadasiz. Do‘stingizga xabar yozing (40–60 so‘z): qayerdasiz va mehmonxonada nima bor (there is / are), kecha nima qildingiz (was / -ed), hozir nima qilyapsiz va ertaga nima qilmoqchisiz.",
        },
        tips: [
          { en: "Use four times: Present Simple, Present Continuous, Past Simple, want to.", ru: "Используйте четыре формы: Present Simple, Present Continuous, Past Simple, want to.", uz: "To‘rt shakldan foydalaning: Present Simple, Present Continuous, Past Simple, want to." },
          { en: "Join ideas with and, but, because.", ru: "Соединяйте мысли с помощью and, but, because.", uz: "Fikrlarni and, but, because bilan bog‘lang." },
          { en: "Check a/an, -s with he/she/it, and at/on/in.", ru: "Проверьте a/an, -s с he/she/it и at/on/in.", uz: "a/an, he/she/it bilan -s va at/on/in ni tekshiring." },
        ],
        model: "Hi Olga! I'm in Samarkand now. My hotel is small but nice. There is a garden and there are two cafés near it. Yesterday was sunny, so I visited the Registan and walked in the old city. Now I'm sitting in my room and I'm drinking green tea. Tomorrow I want to buy some presents. See you soon! Madina",
        modelTr: {
          ru: "Привет, Ольга! Я сейчас в Самарканде. Моя гостиница маленькая, но хорошая. Есть сад, а рядом два кафе. Вчера было солнечно, поэтому я сходила на Регистан и погуляла по старому городу. Сейчас я сижу в номере и пью зелёный чай. Завтра хочу купить подарки. До встречи! Мадина",
          uz: "Salom, Olga! Hozir Samarqanddaman. Mehmonxonam kichkina, lekin yaxshi. Bog‘i bor, yaqinida ikkita kafe bor. Kecha quyoshli edi, shuning uchun Registonga bordim va eski shaharda sayr qildim. Hozir xonamda o‘tirib, ko‘k choy ichyapman. Ertaga sovg‘alar sotib olmoqchiman. Ko‘rishguncha! Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a1-review-q1", kind: "mc", instr: CHOOSE,
        prompt: "Where ___ you yesterday evening?",
        options: ["was", "were", "are"], answer: 1,
        hint: { en: "you + past of be.", ru: "you + прошедшее be.", uz: "you + be ning o‘tgan zamoni." },
        why: { en: "you → were: Where were you yesterday evening?", ru: "you → were: Where were you yesterday evening?", uz: "you → were: Where were you yesterday evening?" },
      },
      {
        id: "a1-review-q2", kind: "fill", instr: ONE_WORD,
        prompt: "How ___ students are there in your class?",
        answer: ["many"],
        tr: { ru: "Сколько учеников в твоём классе?", uz: "Sinfingda nechta o‘quvchi bor?" },
        hint: { en: "students — countable.", ru: "students — исчисляемое.", uz: "students — sanaladi." },
        why: { en: "Countable plural → How many.", ru: "Исчисляемое во мн. числе → How many.", uz: "Sanaladigan ko‘plik → How many." },
      },
      {
        id: "a1-review-q3", kind: "fix", instr: FIX,
        sentence: "My uncle have got a big car.", at: 2, answer: ["has"],
        hint: { en: "My uncle = he.", ru: "My uncle = he.", uz: "My uncle = he." },
        why: { en: "he → has got.", ru: "he → has got.", uz: "he → has got." },
      },
      {
        id: "a1-review-q4", kind: "order", instr: ORDER_Q,
        words: ["Where", "does", "your", "sister", "work?"],
        tr: { ru: "Где работает твоя сестра?", uz: "Opang qayerda ishlaydi?" },
        hint: { en: "Question word + does + subject + verb.", ru: "Вопросительное слово + does + подлежащее + глагол.", uz: "So‘roq so‘z + does + ega + fe’l." },
        why: { en: "Where does your sister work? — after does, no -s on work.", ru: "Where does your sister work? — после does у work нет -s.", uz: "Where does your sister work? — does dan keyin work -s siz." },
      },
      {
        id: "a1-review-q5", kind: "mc", instr: CHOOSE,
        prompt: "Timur usually ___ to school, but today he is going by bus.",
        options: ["walks", "is walking", "walk"], answer: 0,
        hint: { en: "usually = habit.", ru: "usually = привычка.", uz: "usually = odat." },
        why: { en: "A habit with usually → Present Simple with -s: walks.", ru: "Привычка с usually → Present Simple с -s: walks.", uz: "usually bilan odat → -s bilan Present Simple: walks." },
      },
    ],
  },
];
