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
          words: ["I'd", "like", "a", "double", "room."], extra: ["want"],
          tr: { ru: "Я бы хотел двухместный номер.", uz: "Menga ikki kishilik xona kerak edi." },
          hint: { en: "I'd like + a + adjective + noun. One word is extra.", ru: "I'd like + a + прилагательное + существительное. Одно слово лишнее.", uz: "I'd like + a + sifat + ot. Bitta so‘z ortiqcha." },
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
  // MORE
];
