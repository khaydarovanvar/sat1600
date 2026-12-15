/* English Academy · unit a1-u14 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-form", level: "a1", unit: "a1-u14", title: "Filling in a form",
    mins: 15, skills: ["writing", "vocabulary", "reading"],
    goal: {
      en: "You will be able to fill in a simple form with your personal details: name, date of birth, nationality, address, phone number and email.",
      ru: "Вы сможете заполнить простую анкету своими личными данными: имя, дата рождения, национальность, адрес, телефон и электронная почта.",
      uz: "Siz oddiy anketani shaxsiy ma’lumotlaringiz bilan to‘ldira olasiz: ism, tug‘ilgan sana, millat, manzil, telefon raqami va elektron pochta.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What does a form ask for?", ru: "Что спрашивают в анкете?", uz: "Anketada nimalar so‘raladi?" },
        body: {
          en: "Forms are everywhere: at a language school, a hotel, a sports club, a bank. Each box (field) has a short name. In a form we write short answers, not full sentences: First name: Aziz — not “My name is Aziz.” Be careful with your two names. Your first name is your own name (Aziz, Olga). Your surname, or family name, is the name of your family (Karimov, Petrova). In Russian and Uzbek documents the surname often comes first, but an English form has two separate boxes.",
          ru: "Анкеты встречаются везде: в языковой школе, гостинице, спортклубе, банке. У каждого поля есть короткое название. В анкете пишут короткие ответы, а не целые предложения: First name: Aziz — а не «My name is Aziz». Будьте внимательны с именем и фамилией. First name — это ваше личное имя (Aziz, Olga). Surname, или family name, — это фамилия (Karimov, Petrova). В русских и узбекских документах фамилия часто стоит первой, но в английской анкете для них два отдельных поля.",
          uz: "Anketalar hamma joyda bor: til maktabida, mehmonxonada, sport klubida, bankda. Har bir katakning (maydonning) qisqa nomi bor. Anketaga to‘liq gap emas, qisqa javob yoziladi: First name: Aziz — “My name is Aziz” emas. Ism va familiyaga e’tibor bering. First name — bu o‘zingizning ismingiz (Aziz, Olga). Surname yoki family name — bu familiya (Karimov, Petrova). O‘zbek va rus hujjatlarida familiya ko‘pincha birinchi yoziladi, lekin ingliz anketasida ular uchun ikkita alohida katak bor.",
        },
        rules: [
          { en: "First name = your own name · Surname / Family name = your family’s name.", ru: "First name — личное имя · Surname / Family name — фамилия.", uz: "First name — ism · Surname / Family name — familiya." },
          { en: "Title: Mr for a man · Ms for a woman (Mrs = a married woman, Miss = a girl or young woman).", ru: "Title (обращение): Mr — для мужчины · Ms — для женщины (Mrs — замужняя женщина, Miss — девушка).", uz: "Title (murojaat): Mr — erkak uchun · Ms — ayol uchun (Mrs — turmushga chiqqan ayol, Miss — qiz yoki yosh ayol)." },
          { en: "Nationality is an adjective: Uzbek, Russian, British — not the country (Uzbekistan).", ru: "Nationality — это прилагательное: Uzbek, Russian, British, а не название страны (Uzbekistan).", uz: "Nationality — sifat: Uzbek, Russian, British; mamlakat nomi (Uzbekistan) emas." },
          { en: "Marital status: single (no husband or wife) or married.", ru: "Marital status (семейное положение): single — не женат / не замужем, married — женат / замужем.", uz: "Marital status (oilaviy holat): single — uylanmagan / turmushga chiqmagan, married — uylangan / turmushga chiqqan." },
        ],
        pattern: "Title: Mr · First name: AZIZ · Surname: KARIMOV · Nationality: UZBEK",
      },
      {
        t: "explain",
        head: { en: "BLOCK CAPITALS, dates and addresses", ru: "Печатные заглавные буквы, даты и адреса", uz: "Bosma bosh harflar, sanalar va manzillar" },
        body: {
          en: "Many forms say “Please write in BLOCK CAPITALS”. This means every letter is a big printed letter: TASHKENT, not Tashkent. The signature is different: you write your name by hand, in your own way. In British forms the date is day / month / year: 05/03/2010 is 5 March 2010. (In American forms the month comes first, so be careful.) In an English address the house number comes first, then the street, then the city: 15 Navoi Street, Tashkent. The postcode is the number for your area.",
          ru: "Во многих анкетах написано: «Please write in BLOCK CAPITALS». Это значит, что все буквы — большие печатные: TASHKENT, а не Tashkent. Подпись (signature) — другое дело: вы расписываетесь от руки, как обычно. В британских анкетах дата пишется так: день / месяц / год. 05/03/2010 — это 5 марта 2010 года. (В американских анкетах месяц стоит первым — будьте внимательны.) В английском адресе сначала номер дома, потом улица, потом город: 15 Navoi Street, Tashkent. Postcode — это почтовый индекс.",
          uz: "Ko‘p anketalarda “Please write in BLOCK CAPITALS” deb yozilgan bo‘ladi. Bu barcha harflar katta bosma harf bo‘lishi kerak degani: TASHKENT, Tashkent emas. Imzo (signature) esa boshqacha: ismingizni o‘zingizcha qo‘lda yozasiz. Britaniya anketalarida sana kun / oy / yil tartibida yoziladi: 05/03/2010 — bu 2010-yil 5-mart. (Amerika anketalarida oy birinchi keladi, ehtiyot bo‘ling.) Ingliz tilidagi manzilda avval uy raqami, keyin ko‘cha, keyin shahar yoziladi: 15 Navoi Street, Tashkent. Postcode — pochta indeksi.",
        },
        rules: [
          { en: "BLOCK CAPITALS = all big printed letters: MADINA YUSUPOVA. But do NOT write your signature in capitals.", ru: "BLOCK CAPITALS — все буквы большие печатные: MADINA YUSUPOVA. Но подпись заглавными НЕ пишут.", uz: "BLOCK CAPITALS — hamma harflar katta bosma: MADINA YUSUPOVA. Lekin imzo bosh harflar bilan YOZILMAYDI." },
          { en: "Date of birth (UK): DD/MM/YYYY → 21/06/2009 = 21 June 2009.", ru: "Дата рождения (Великобритания): ДД/ММ/ГГГГ → 21/06/2009 = 21 июня 2009.", uz: "Tug‘ilgan sana (Britaniya): KK/OO/YYYY → 21/06/2009 = 2009-yil 21-iyun." },
          { en: "Address: number + street, city → 42 Amir Temur Street, Samarkand.", ru: "Адрес: номер дома + улица, город → 42 Amir Temur Street, Samarkand.", uz: "Manzil: uy raqami + ko‘cha, shahar → 42 Amir Temur Street, Samarkand." },
          { en: "Do not write sentences in the boxes. Short answers only.", ru: "Не пишите в полях предложения. Только короткие ответы.", uz: "Kataklarga gap yozmang. Faqat qisqa javob." },
        ],
        pattern: "Date of birth: DD/MM/YYYY · Address: 15 Navoi Street, Tashkent",
      },
      {
        t: "examples",
        items: [
          { en: "First name: Madina", tr: { ru: "Имя: Мадина", uz: "Ism: Madina" }, hl: "First name" },
          {
            en: "Surname: Yusupova", tr: { ru: "Фамилия: Юсупова", uz: "Familiya: Yusupova" }, hl: "Surname",
            note: { en: "Surname and family name mean the same thing.", ru: "Surname и family name означают одно и то же — фамилия.", uz: "Surname va family name bir xil ma’noni bildiradi — familiya." },
          },
          { en: "Title: Ms", tr: { ru: "Обращение: г-жа (Ms)", uz: "Murojaat: Ms (xonim)" }, hl: "Ms" },
          {
            en: "Date of birth: 12/04/2009", tr: { ru: "Дата рождения: 12 апреля 2009 года", uz: "Tug‘ilgan sana: 2009-yil 12-aprel" }, hl: "12/04/2009",
            note: { en: "Day first, then month: 12 April, not 4 December.", ru: "Сначала день, потом месяц: 12 апреля, а не 4 декабря.", uz: "Avval kun, keyin oy: 12-aprel, 4-dekabr emas." },
          },
          { en: "Nationality: Uzbek", tr: { ru: "Национальность: узбечка", uz: "Millati: o‘zbek" }, hl: "Uzbek" },
          {
            en: "Address: 15 Navoi Street, Tashkent", tr: { ru: "Адрес: Ташкент, улица Навои, дом 15", uz: "Manzil: Toshkent, Navoiy ko‘chasi, 15-uy" }, hl: "15 Navoi Street",
            note: { en: "The house number comes BEFORE the street name.", ru: "Номер дома стоит ПЕРЕД названием улицы.", uz: "Uy raqami ko‘cha nomidan OLDIN keladi." },
          },
          { en: "Postcode: 100011", tr: { ru: "Почтовый индекс: 100011", uz: "Pochta indeksi: 100011" }, hl: "Postcode" },
          { en: "Phone number: +998 90 123 45 67", tr: { ru: "Номер телефона: +998 90 123 45 67", uz: "Telefon raqami: +998 90 123 45 67" }, hl: "Phone number" },
          { en: "Email address: madina.y@example.com", tr: { ru: "Электронная почта: madina.y@example.com", uz: "Elektron pochta: madina.y@example.com" }, hl: "Email address" },
          { en: "Marital status: single", tr: { ru: "Семейное положение: не замужем", uz: "Oilaviy holati: turmushga chiqmagan" }, hl: "Marital status" },
          { en: "Please write in BLOCK CAPITALS.", tr: { ru: "Пожалуйста, пишите печатными заглавными буквами.", uz: "Iltimos, bosma bosh harflar bilan yozing." }, hl: "BLOCK CAPITALS" },
          { en: "Please sign and date the form.", tr: { ru: "Пожалуйста, подпишите анкету и поставьте дату.", uz: "Iltimos, anketaga imzo qo‘ying va sanani yozing." }, hl: "sign and date" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "form", ipa: "/fɔːm/", pos: "noun", def: { en: "a paper or web page with boxes for your information", ru: "бумага или веб-страница с полями для ваших данных", uz: "ma’lumotlaringiz uchun kataklari bor qog‘oz yoki veb-sahifa" }, tr: { ru: "анкета, бланк", uz: "anketa, blanka" }, ex: "Please fill in this form.", exTr: { ru: "Пожалуйста, заполните эту анкету.", uz: "Iltimos, bu anketani to‘ldiring." } },
          { w: "first name", ipa: "/ˈfɜːst neɪm/", pos: "noun", def: { en: "your own name, not your family’s name", ru: "ваше личное имя, не фамилия", uz: "o‘zingizning ismingiz, familiya emas" }, tr: { ru: "имя", uz: "ism" }, ex: "My first name is Timur.", exTr: { ru: "Меня зовут Тимур.", uz: "Mening ismim Temur." } },
          { w: "surname", ipa: "/ˈsɜːneɪm/", pos: "noun", def: { en: "the name of your family; also family name", ru: "фамилия; то же, что family name", uz: "oilangiz nomi, familiya; family name bilan bir xil" }, tr: { ru: "фамилия", uz: "familiya" }, ex: "Her surname is Petrova.", exTr: { ru: "Её фамилия Петрова.", uz: "Uning familiyasi Petrova." } },
          { w: "date of birth", ipa: "/ˌdeɪt əv ˈbɜːθ/", pos: "noun", def: { en: "the day, month and year you were born", ru: "день, месяц и год, когда вы родились", uz: "siz tug‘ilgan kun, oy va yil" }, tr: { ru: "дата рождения", uz: "tug‘ilgan sana" }, ex: "My date of birth is 03/11/2008.", exTr: { ru: "Моя дата рождения — 3 ноября 2008 года.", uz: "Mening tug‘ilgan sanam — 2008-yil 3-noyabr." } },
          { w: "nationality", ipa: "/ˌnæʃəˈnæləti/", pos: "noun", def: { en: "the country you belong to, as an adjective: Uzbek, Russian", ru: "к какой стране вы принадлежите, в виде прилагательного: Uzbek, Russian", uz: "qaysi mamlakatga mansubligingiz, sifat shaklida: Uzbek, Russian" }, tr: { ru: "национальность, гражданство", uz: "millat, fuqarolik" }, ex: "What is your nationality? — I'm Russian.", exTr: { ru: "Какая у вас национальность? — Я русский.", uz: "Millatingiz nima? — Men rusman." } },
          { w: "address", ipa: "/əˈdres/", pos: "noun", def: { en: "the number, street and city where you live", ru: "номер дома, улица и город, где вы живёте", uz: "siz yashaydigan uy raqami, ko‘cha va shahar" }, tr: { ru: "адрес", uz: "manzil" }, ex: "My address is 7 Lenin Street, Moscow.", exTr: { ru: "Мой адрес: Москва, улица Ленина, дом 7.", uz: "Mening manzilim: Moskva, Lenin ko‘chasi, 7-uy." } },
          { w: "postcode", ipa: "/ˈpəʊstkəʊd/", pos: "noun", def: { en: "the numbers (or letters) for your area in an address", ru: "цифры (или буквы) вашего района в адресе", uz: "manzildagi hududingiz raqamlari (yoki harflari)" }, tr: { ru: "почтовый индекс", uz: "pochta indeksi" }, ex: "What is your postcode?", exTr: { ru: "Какой у вас почтовый индекс?", uz: "Pochta indeksingiz qanday?" } },
          { w: "phone number", ipa: "/ˈfəʊn ˌnʌmbə/", pos: "noun", def: { en: "the numbers people use to call you", ru: "номер, по которому вам звонят", uz: "sizga qo‘ng‘iroq qilish uchun raqam" }, tr: { ru: "номер телефона", uz: "telefon raqami" }, ex: "Can I have your phone number?", exTr: { ru: "Можно ваш номер телефона?", uz: "Telefon raqamingizni bera olasizmi?" } },
          { w: "email address", ipa: "/ˈiːmeɪl əˌdres/", pos: "noun", def: { en: "your address for emails, with @", ru: "ваш адрес для писем по интернету, с символом @", uz: "elektron xatlar uchun manzilingiz, @ belgisi bilan" }, tr: { ru: "адрес электронной почты", uz: "elektron pochta manzili" }, ex: "My email address is aziz.k@example.com.", exTr: { ru: "Мой адрес электронной почты — aziz.k@example.com.", uz: "Mening elektron pochtam — aziz.k@example.com." } },
          { w: "signature", ipa: "/ˈsɪɡnətʃə/", pos: "noun", def: { en: "your name written by hand in your own special way", ru: "ваше имя, написанное от руки по-своему; подпись", uz: "o‘zingizcha qo‘lda yozilgan ismingiz; imzo" }, tr: { ru: "подпись", uz: "imzo" }, ex: "Put your signature at the bottom.", exTr: { ru: "Поставьте подпись внизу.", uz: "Pastga imzo qo‘ying." } },
          { w: "block capitals", ipa: "/ˌblɒk ˈkæpɪtlz/", pos: "noun", def: { en: "big printed letters: ABC, not abc", ru: "большие печатные буквы: ABC, а не abc", uz: "katta bosma harflar: ABC, abc emas" }, tr: { ru: "печатные заглавные буквы", uz: "bosma bosh harflar" }, ex: "Write your name in block capitals.", exTr: { ru: "Напишите своё имя печатными заглавными буквами.", uz: "Ismingizni bosma bosh harflar bilan yozing." } },
          { w: "marital status", ipa: "/ˌmærɪtl ˈsteɪtəs/", pos: "noun", def: { en: "if you are single or married", ru: "женаты / замужем вы или нет", uz: "uylangan / turmushga chiqqan yoki yo‘qligingiz" }, tr: { ru: "семейное положение", uz: "oilaviy holat" }, ex: "Marital status: married.", exTr: { ru: "Семейное положение: женат.", uz: "Oilaviy holati: uylangan." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Receptionist", voice: "f", text: "Good morning! Can you fill in this form, please?", tr: { ru: "Доброе утро! Заполните, пожалуйста, эту анкету.", uz: "Xayrli tong! Iltimos, shu anketani to‘ldira olasizmi?" } },
          { who: "Timur", voice: "m", text: "Sure. What's “surname”?", tr: { ru: "Конечно. Что такое «surname»?", uz: "Albatta. “Surname” nima degani?" } },
          { who: "Receptionist", voice: "f", text: "It's your family name. Please write it in block capitals.", tr: { ru: "Это ваша фамилия. Напишите её, пожалуйста, печатными заглавными буквами.", uz: "Bu familiyangiz. Iltimos, uni bosma bosh harflar bilan yozing." } },
          { who: "Timur", voice: "m", text: "OK. R-A-S-H-I-D-O-V. And my date of birth is the twenty-third of July.", tr: { ru: "Хорошо. Р-А-Ш-И-Д-О-В. А дата рождения — двадцать третье июля.", uz: "Mayli. R-A-S-H-I-D-O-V. Tug‘ilgan sanam esa yigirma uchinchi iyul." } },
          { who: "Receptionist", voice: "f", text: "Then write 23, then 07 for July. Day first, then month.", tr: { ru: "Тогда напишите 23, потом 07 — июль. Сначала день, потом месяц.", uz: "Unda 23, keyin iyul uchun 07 deb yozing. Avval kun, keyin oy." } },
          { who: "Timur", voice: "m", text: "Thank you. Do I sign here?", tr: { ru: "Спасибо. Подписаться здесь?", uz: "Rahmat. Shu yerga imzo qo‘yamanmi?" } },
          { who: "Receptionist", voice: "f", text: "Yes, please. Your signature and today's date.", tr: { ru: "Да, пожалуйста. Подпись и сегодняшняя дата.", uz: "Ha, iltimos. Imzoingiz va bugungi sana." } },
        ],
      },
      {
        t: "reading",
        title: "Sunrise Language School — student form",
        text: "SUNRISE LANGUAGE SCHOOL — NEW STUDENT FORM\nPlease write in BLOCK CAPITALS.\nTitle: Mr\nFirst name: TIMUR\nSurname: RASHIDOV\nDate of birth: 23/07/2007\nNationality: UZBEK\nAddress: 42 AMIR TEMUR STREET, SAMARKAND\nPostcode: 140100\nPhone number: +998 90 123 45 67\nEmail address: TIMUR.R@EXAMPLE.COM\nMarital status: SINGLE\nCourse: GENERAL ENGLISH, LEVEL A1\nDays: MONDAY, WEDNESDAY AND FRIDAY\nWhy do you want to learn English? I WANT TO STUDY IN LONDON.\nSignature: T. Rashidov\nDate: 10/09/2025",
        tr: {
          ru: "ЯЗЫКОВАЯ ШКОЛА «САНРАЙЗ» — АНКЕТА НОВОГО УЧЕНИКА. Пожалуйста, пишите печатными заглавными буквами. Обращение: г-н. Имя: ТИМУР. Фамилия: РАШИДОВ. Дата рождения: 23.07.2007. Национальность: УЗБЕК. Адрес: САМАРКАНД, УЛИЦА АМИРА ТЕМУРА, 42. Индекс: 140100. Телефон: +998 90 123 45 67. Эл. почта: TIMUR.R@EXAMPLE.COM. Семейное положение: ХОЛОСТ. Курс: ОБЩИЙ АНГЛИЙСКИЙ, УРОВЕНЬ A1. Дни: ПОНЕДЕЛЬНИК, СРЕДА И ПЯТНИЦА. Почему вы хотите учить английский? Я ХОЧУ УЧИТЬСЯ В ЛОНДОНЕ. Подпись: Т. Рашидов. Дата: 10.09.2025.",
          uz: "“SUNRISE” TIL MAKTABI — YANGI O‘QUVCHI ANKETASI. Iltimos, bosma bosh harflar bilan yozing. Murojaat: Mr (janob). Ism: TEMUR. Familiya: RASHIDOV. Tug‘ilgan sana: 23.07.2007. Millati: O‘ZBEK. Manzil: SAMARQAND, AMIR TEMUR KO‘CHASI, 42. Indeks: 140100. Telefon: +998 90 123 45 67. Elektron pochta: TIMUR.R@EXAMPLE.COM. Oilaviy holati: UYLANMAGAN. Kurs: UMUMIY INGLIZ TILI, A1 DARAJA. Kunlar: DUSHANBA, CHORSHANBA VA JUMA. Nega ingliz tilini o‘rganmoqchisiz? LONDONDA O‘QIMOQCHIMAN. Imzo: T. Rashidov. Sana: 10.09.2025.",
        },
        note: {
          en: "Look: all the answers are in BLOCK CAPITALS, but the signature is not. The answers are short — no full sentences, except the last question.",
          ru: "Обратите внимание: все ответы написаны печатными заглавными буквами, а подпись — нет. Ответы короткие, без полных предложений, кроме последнего вопроса.",
          uz: "E’tibor bering: barcha javoblar bosma bosh harflar bilan yozilgan, imzo esa yo‘q. Javoblar qisqa, oxirgi savoldan boshqa joyda to‘liq gap yo‘q.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "First name: Karimov · Surname: Aziz", right: "First name: Aziz · Surname: Karimov",
            why: { en: "In our documents the surname often comes first. In an English form, put your own name in First name and your family name in Surname.", ru: "В наших документах фамилия часто стоит первой. В английской анкете личное имя пишут в First name, а фамилию — в Surname.", uz: "Bizning hujjatlarda familiya ko‘pincha birinchi yoziladi. Ingliz anketasida ismingizni First name ga, familiyangizni Surname ga yozing." },
          },
          {
            wrong: "Nationality: Uzbekistan", right: "Nationality: Uzbek",
            why: { en: "Nationality is the adjective (Uzbek, Russian, Kazakh), not the name of the country.", ru: "Nationality — это прилагательное (Uzbek, Russian, Kazakh), а не название страны.", uz: "Nationality — sifat (Uzbek, Russian, Kazakh), mamlakat nomi emas." },
          },
          {
            wrong: "Date of birth: 2009.04.12", right: "Date of birth: 12/04/2009",
            why: { en: "British forms use day / month / year with slashes.", ru: "В британских анкетах пишут день / месяц / год через косую черту.", uz: "Britaniya anketalarida kun / oy / yil qiya chiziq bilan yoziladi." },
          },
          {
            wrong: "Address: Tashkent, Navoi Street 15", right: "Address: 15 Navoi Street, Tashkent",
            why: { en: "In English the address goes from small to big: house number and street first, then the city.", ru: "В английском адрес идёт от малого к большому: сначала номер дома и улица, потом город.", uz: "Ingliz tilida manzil kichikdan kattaga qarab yoziladi: avval uy raqami va ko‘cha, keyin shahar." },
          },
          {
            wrong: "First name: My name is Olga.", right: "First name: Olga",
            why: { en: "A form needs short answers. Do not write full sentences in the boxes.", ru: "В анкете нужны короткие ответы. Не пишите в полях полные предложения.", uz: "Anketaga qisqa javob kerak. Kataklarga to‘liq gap yozmang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-form-e1", kind: "mc", instr: CHOOSE,
          prompt: "Her name is Dilnoza Saidova. What does she write in the box “Surname”?",
          options: ["Dilnoza", "Saidova", "Dilnoza Saidova"], answer: 1,
          wrong: {
            0: { en: "Dilnoza is her first name.", ru: "Dilnoza — это её имя (first name).", uz: "Dilnoza — uning ismi (first name)." },
            2: { en: "Only the family name goes in this box.", ru: "В это поле пишут только фамилию.", uz: "Bu katakka faqat familiya yoziladi." },
          },
          hint: { en: "Surname = family name.", ru: "Surname = фамилия.", uz: "Surname = familiya." },
          why: { en: "Saidova is her family name, so it goes in Surname. Dilnoza goes in First name.", ru: "Saidova — фамилия, поэтому её пишут в поле Surname. Dilnoza — в поле First name.", uz: "Saidova — familiya, shuning uchun Surname katagiga yoziladi. Dilnoza — First name katagiga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e2", kind: "match",
          instr: { en: "Match the form word with its meaning.", ru: "Соедините слово из анкеты с его значением.", uz: "Anketadagi so‘zni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "Surname", m: { en: "family name", ru: "фамилия", uz: "familiya" } },
            { en: "Date of birth", m: { en: "the day you were born", ru: "дата рождения", uz: "tug‘ilgan sana" } },
            { en: "Nationality", m: { en: "Uzbek, Russian, British…", ru: "национальность: Uzbek, Russian, British…", uz: "millat: Uzbek, Russian, British…" } },
            { en: "Postcode", m: { en: "the number for your area", ru: "почтовый индекс", uz: "pochta indeksi" } },
            { en: "Signature", m: { en: "your name written by hand", ru: "подпись от руки", uz: "qo‘lda qo‘yilgan imzo" } },
            { en: "Marital status", m: { en: "single or married", ru: "семейное положение", uz: "oilaviy holat" } },
          ],
          hint: { en: "Look back at the vocabulary list.", ru: "Посмотрите ещё раз на список слов.", uz: "Lug‘at ro‘yxatiga yana bir qarang." },
          why: { en: "Surname = family name · Date of birth = the day you were born · Nationality = Uzbek… · Postcode = area number · Signature = name by hand · Marital status = single or married.", ru: "Surname — фамилия · Date of birth — дата рождения · Nationality — национальность · Postcode — индекс · Signature — подпись · Marital status — семейное положение.", uz: "Surname — familiya · Date of birth — tug‘ilgan sana · Nationality — millat · Postcode — indeks · Signature — imzo · Marital status — oilaviy holat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e3", kind: "mc", instr: CHOOSE,
          prompt: "You were born on 5 March 2010. What do you write on a British form?",
          options: ["05/03/2010", "03/05/2010", "2010/05/03"], answer: 0,
          wrong: {
            1: { en: "This is the American order (month first). In a British form it means 3 May.", ru: "Это американский порядок (месяц первым). В британской анкете это значит 3 мая.", uz: "Bu Amerika tartibi (oy birinchi). Britaniya anketasida bu 3-may degani." },
          },
          hint: { en: "Day / month / year.", ru: "День / месяц / год.", uz: "Kun / oy / yil." },
          why: { en: "Day first (05), then month (03 = March), then year: 05/03/2010.", ru: "Сначала день (05), потом месяц (03 — март), потом год: 05/03/2010.", uz: "Avval kun (05), keyin oy (03 — mart), keyin yil: 05/03/2010." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e4", kind: "mc", instr: CHOOSE,
          prompt: "Aziz is from Uzbekistan. Nationality: ___",
          options: ["Uzbekistan", "Uzbek", "Uzbekian"], answer: 1,
          wrong: {
            0: { en: "That is the country, not the nationality.", ru: "Это страна, а не национальность.", uz: "Bu mamlakat, millat emas." },
            2: { en: "This word does not exist.", ru: "Такого слова нет.", uz: "Bunday so‘z yo‘q." },
          },
          hint: { en: "Nationality is an adjective: Russian, British, …", ru: "Nationality — прилагательное: Russian, British, …", uz: "Nationality — sifat: Russian, British, …" },
          why: { en: "Uzbekistan → Uzbek, Russia → Russian, Britain → British.", ru: "Uzbekistan → Uzbek, Russia → Russian, Britain → British.", uz: "Uzbekistan → Uzbek, Russia → Russian, Britain → British." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e5", kind: "fill",
          instr: { en: "Olga is from Russia. Write her nationality.", ru: "Ольга из России. Напишите её национальность.", uz: "Olga Rossiyadan. Uning millatini yozing." },
          prompt: "Nationality: ___",
          answer: ["Russian"],
          tr: { ru: "Национальность: русская", uz: "Millati: rus" },
          hint: { en: "Russia → Russ…", ru: "Russia → Russ…", uz: "Russia → Russ…" },
          why: { en: "The nationality adjective for Russia is Russian.", ru: "Прилагательное национальности для России — Russian.", uz: "Rossiya uchun millat sifati — Russian." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e6", kind: "mc", instr: CHOOSE,
          prompt: "Madina is a woman. Title: ___",
          options: ["Mr", "Ms", "Sir"], answer: 1,
          wrong: {
            0: { en: "Mr is only for men.", ru: "Mr — только для мужчин.", uz: "Mr — faqat erkaklar uchun." },
            2: { en: "Sir is for a man, and it is not a title in a form.", ru: "Sir — обращение к мужчине, и в анкете его не пишут.", uz: "Sir — erkakka murojaat, anketada yozilmaydi." },
          },
          hint: { en: "Mr for men, Ms for women.", ru: "Mr — мужчинам, Ms — женщинам.", uz: "Mr — erkaklarga, Ms — ayollarga." },
          why: { en: "Ms is the title for a woman. Mrs and Miss are also for women, but they show if she is married.", ru: "Ms — обращение к женщине. Mrs и Miss тоже для женщин, но они показывают, замужем ли она.", uz: "Ms — ayolga murojaat. Mrs va Miss ham ayollar uchun, lekin ular turmushga chiqqan-chiqmaganini ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e7", kind: "listen", instr: LISTEN,
          say: "My surname is Nazarova. That's N-A-Z-A-R-O-V-A.",
          prompt: "What is her surname?",
          options: ["Nazarova", "Nasarova", "Nazarov"], answer: 0,
          wrong: {
            1: { en: "Listen again: the third letter is Z, not S.", ru: "Послушайте ещё раз: третья буква Z, а не S.", uz: "Yana tinglang: uchinchi harf S emas, Z." },
            2: { en: "Listen to the end: there is an A at the end.", ru: "Дослушайте до конца: в конце есть A.", uz: "Oxirigacha tinglang: oxirida A bor." },
          },
          hint: { en: "Listen to the spelling letter by letter.", ru: "Слушайте, как фамилию произносят по буквам.", uz: "Familiya harfma-harf aytilishini tinglang." },
          why: { en: "She spells it: N-A-Z-A-R-O-V-A — Nazarova.", ru: "Она произносит по буквам: N-A-Z-A-R-O-V-A — Nazarova.", uz: "U harfma-harf aytadi: N-A-Z-A-R-O-V-A — Nazarova." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e8", kind: "fix", instr: FIX,
          sentence: "My nationality is Uzbekistan.", at: 3, answer: ["Uzbek"],
          hint: { en: "Is it a country or a nationality?", ru: "Это страна или национальность?", uz: "Bu mamlakatmi yoki millatmi?" },
          why: { en: "Nationality needs the adjective: My nationality is Uzbek.", ru: "Для национальности нужно прилагательное: My nationality is Uzbek.", uz: "Millat uchun sifat kerak: My nationality is Uzbek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which answers are OK in the box “Date of birth”?",
          options: ["21/06/2009", "21 June 2009", "Tashkent", "single"], answer: [0, 1],
          hint: { en: "A date has a day, a month and a year.", ru: "В дате есть день, месяц и год.", uz: "Sanada kun, oy va yil bor." },
          why: { en: "21/06/2009 and 21 June 2009 are both dates. Tashkent is a place and single is marital status.", ru: "21/06/2009 и 21 June 2009 — это даты. Tashkent — место, single — семейное положение.", uz: "21/06/2009 va 21 June 2009 — sanalar. Tashkent — joy, single — oilaviy holat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e10", kind: "mc",
          instr: { en: "Read Timur’s form and choose the correct answer.", ru: "Прочитайте анкету Тимура и выберите правильный ответ.", uz: "Temurning anketasini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "When is Timur's birthday?",
          options: ["23 July", "7 March", "10 September"], answer: 0,
          wrong: {
            1: { en: "Remember: day first, then month.", ru: "Помните: сначала день, потом месяц.", uz: "Eslang: avval kun, keyin oy." },
            2: { en: "10/09 is the date he fills in the form, not his birthday.", ru: "10/09 — дата заполнения анкеты, а не день рождения.", uz: "10/09 — anketa to‘ldirilgan sana, tug‘ilgan kun emas." },
          },
          hint: { en: "Look at Date of birth: 23/07/2007.", ru: "Посмотрите на поле Date of birth: 23/07/2007.", uz: "Date of birth katagiga qarang: 23/07/2007." },
          why: { en: "23/07/2007 = 23 July 2007.", ru: "23/07/2007 — это 23 июля 2007 года.", uz: "23/07/2007 — bu 2007-yil 23-iyul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e11", kind: "fill",
          instr: { en: "Read Timur’s form and write one word.", ru: "Прочитайте анкету Тимура и впишите одно слово.", uz: "Temurning anketasini o‘qing va bitta so‘z yozing." },
          prompt: "Timur lives in ___.",
          answer: ["Samarkand"],
          tr: { ru: "Тимур живёт в Самарканде.", uz: "Temur Samarqandda yashaydi." },
          hint: { en: "Look at the end of his address.", ru: "Посмотрите на конец адреса.", uz: "Manzilning oxiriga qarang." },
          why: { en: "His address is 42 Amir Temur Street, Samarkand — the city comes last.", ru: "Его адрес — 42 Amir Temur Street, Samarkand; город стоит в конце.", uz: "Uning manzili — 42 Amir Temur Street, Samarkand; shahar oxirida keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e12", kind: "mc",
          instr: { en: "Read Timur’s form and choose the correct answer.", ru: "Прочитайте анкету Тимура и выберите правильный ответ.", uz: "Temurning anketasini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why does Timur want to learn English?",
          options: ["He wants to study in London.", "He wants to work in a hotel.", "He likes English films."], answer: 0,
          hint: { en: "Read the last question on the form.", ru: "Прочитайте последний вопрос анкеты.", uz: "Anketadagi oxirgi savolni o‘qing." },
          why: { en: "He writes: I WANT TO STUDY IN LONDON.", ru: "Он пишет: I WANT TO STUDY IN LONDON — хочу учиться в Лондоне.", uz: "U shunday yozgan: I WANT TO STUDY IN LONDON — Londonda o‘qimoqchiman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e13", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "your", "date", "of", "birth?"],
          tr: { ru: "Какая у вас дата рождения?", uz: "Tug‘ilgan sanangiz qachon?" },
          hint: { en: "What + is + your + …?", ru: "What + is + your + …?", uz: "What + is + your + …?" },
          why: { en: "Question word + is + your + date of birth: What is your date of birth?", ru: "Вопросительное слово + is + your + date of birth: What is your date of birth?", uz: "So‘roq so‘zi + is + your + date of birth: What is your date of birth?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e14", kind: "fix", instr: FIX,
          sentence: "Mr Madina Yusupova is my teacher.", at: 0, answer: ["Ms", "Mrs", "Miss"],
          hint: { en: "Madina is a woman’s name.", ru: "Мадина — женское имя.", uz: "Madina — ayol ismi." },
          why: { en: "Mr is for men. For a woman we use Ms (or Mrs / Miss): Ms Madina Yusupova.", ru: "Mr — для мужчин. Для женщины — Ms (или Mrs / Miss): Ms Madina Yusupova.", uz: "Mr — erkaklar uchun. Ayol uchun Ms (yoki Mrs / Miss): Ms Madina Yusupova." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e15", kind: "dict", instr: DICT,
          say: "Please write your address in block capitals.",
          answer: ["Please write your address in block capitals."],
          hint: { en: "Seven words. It starts with Please.", ru: "Семь слов. Начинается с Please.", uz: "Yetti so‘z. Please bilan boshlanadi." },
          why: { en: "Please write your address in block capitals. — capitals ends with -s.", ru: "Please write your address in block capitals. — в слове capitals на конце -s.", uz: "Please write your address in block capitals. — capitals so‘zining oxirida -s bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-form-e16", kind: "mc", instr: CHOOSE,
          prompt: "Aziz has got a wife and two children. Marital status: ___",
          options: ["single", "married", "Mr"], answer: 1,
          wrong: {
            0: { en: "single = no husband or wife.", ru: "single — без мужа или жены.", uz: "single — eri yoki xotini yo‘q." },
            2: { en: "Mr is a title, not marital status.", ru: "Mr — это обращение, а не семейное положение.", uz: "Mr — murojaat, oilaviy holat emas." },
          },
          hint: { en: "He has got a wife.", ru: "У него есть жена.", uz: "Uning xotini bor." },
          why: { en: "A man with a wife is married.", ru: "Мужчина, у которого есть жена, — married (женат).", uz: "Xotini bor erkak — married (uylangan)." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are at a sports club. Read Aziz’s part aloud. Then do it again with your own details.",
          ru: "Вы в спортивном клубе. Прочитайте вслух реплики Азиза. Потом повторите со своими данными.",
          uz: "Siz sport klubidasiz. Azizning gaplarini ovoz chiqarib o‘qing. Keyin o‘z ma’lumotlaringiz bilan qaytaring.",
        },
        lines: [
          { who: "Receptionist", voice: "f", text: "What's your first name, please?", tr: { ru: "Как вас зовут?", uz: "Ismingiz nima?" } },
          { who: "Aziz", voice: "m", text: "Aziz. A-Z-I-Z.", tr: { ru: "Азиз. А-З-И-З.", uz: "Aziz. A-Z-I-Z." } },
          { who: "Receptionist", voice: "f", text: "And your surname?", tr: { ru: "А фамилия?", uz: "Familiyangiz-chi?" } },
          { who: "Aziz", voice: "m", text: "Karimov. K-A-R-I-M-O-V.", tr: { ru: "Каримов. К-А-Р-И-М-О-В.", uz: "Karimov. K-A-R-I-M-O-V." } },
          { who: "Receptionist", voice: "f", text: "What's your date of birth?", tr: { ru: "Ваша дата рождения?", uz: "Tug‘ilgan sanangiz?" } },
          { who: "Aziz", voice: "m", text: "The fourteenth of September, two thousand and eight.", tr: { ru: "Четырнадцатое сентября две тысячи восьмого года.", uz: "Ikki ming sakkizinchi yil o‘n to‘rtinchi sentyabr." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Fill in a form for an English course with YOUR details: title, first name, surname, date of birth, nationality, address, postcode, email address, marital status. Use BLOCK CAPITALS. Then answer: Why do you want to learn English?",
          ru: "Заполните анкету для курса английского своими данными: обращение, имя, фамилия, дата рождения, национальность, адрес, индекс, электронная почта, семейное положение. Пишите печатными заглавными буквами. Потом ответьте: Why do you want to learn English?",
          uz: "Ingliz tili kursi uchun anketani O‘Z ma’lumotlaringiz bilan to‘ldiring: murojaat, ism, familiya, tug‘ilgan sana, millat, manzil, indeks, elektron pochta, oilaviy holat. Bosma bosh harflar bilan yozing. Keyin javob bering: Why do you want to learn English?",
        },
        tips: [
          { en: "Short answers only: Surname: KARIMOVA.", ru: "Только короткие ответы: Surname: KARIMOVA.", uz: "Faqat qisqa javob: Surname: KARIMOVA." },
          { en: "Date: day / month / year. Address: number + street, city.", ru: "Дата: день / месяц / год. Адрес: номер дома + улица, город.", uz: "Sana: kun / oy / yil. Manzil: uy raqami + ko‘cha, shahar." },
          { en: "Nationality is an adjective: UZBEK, RUSSIAN.", ru: "Национальность — прилагательное: UZBEK, RUSSIAN.", uz: "Millat — sifat: UZBEK, RUSSIAN." },
        ],
        model: "Title: Ms. First name: DILNOZA. Surname: SAIDOVA. Date of birth: 18/02/2006. Nationality: UZBEK. Address: 9 BOBUR STREET, BUKHARA. Postcode: 200100. Email address: DILNOZA.S@EXAMPLE.COM. Marital status: SINGLE. Why do you want to learn English? I WANT TO WORK IN A BIG HOTEL AND TALK TO TOURISTS.",
        modelTr: {
          ru: "Обращение: г-жа. Имя: ДИЛНОЗА. Фамилия: САИДОВА. Дата рождения: 18.02.2006. Национальность: УЗБЕЧКА. Адрес: БУХАРА, УЛИЦА БАБУРА, 9. Индекс: 200100. Эл. почта: DILNOZA.S@EXAMPLE.COM. Семейное положение: НЕ ЗАМУЖЕМ. Почему вы хотите учить английский? Я ХОЧУ РАБОТАТЬ В БОЛЬШОЙ ГОСТИНИЦЕ И РАЗГОВАРИВАТЬ С ТУРИСТАМИ.",
          uz: "Murojaat: Ms (xonim). Ism: DILNOZA. Familiya: SAIDOVA. Tug‘ilgan sana: 18.02.2006. Millati: O‘ZBEK. Manzil: BUXORO, BOBUR KO‘CHASI, 9. Indeks: 200100. Elektron pochta: DILNOZA.S@EXAMPLE.COM. Oilaviy holati: TURMUSHGA CHIQMAGAN. Nega ingliz tilini o‘rganmoqchisiz? KATTA MEHMONXONADA ISHLAB, SAYYOHLAR BILAN GAPLASHMOQCHIMAN.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-form-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which box is for your family name?",
        options: ["First name", "Surname", "Title"], answer: 1,
        hint: { en: "Family name = …", ru: "Family name = …", uz: "Family name = …" },
        why: { en: "Surname = family name (Karimov, Petrova).", ru: "Surname — фамилия (Karimov, Petrova).", uz: "Surname — familiya (Karimov, Petrova)." },
      },
      {
        id: "a1-form-q2", kind: "mc", instr: CHOOSE,
        prompt: "On a British form, 04/11/2008 means…",
        options: ["4 November 2008", "11 April 2008", "8 November 2004"], answer: 0,
        hint: { en: "Day first.", ru: "Сначала день.", uz: "Avval kun." },
        why: { en: "Day 04, month 11 (November), year 2008.", ru: "День 04, месяц 11 (ноябрь), год 2008.", uz: "Kun 04, oy 11 (noyabr), yil 2008." },
      },
      {
        id: "a1-form-q3", kind: "fill",
        instr: { en: "Write the missing word: big printed letters.", ru: "Впишите пропущенное слово: большие печатные буквы.", uz: "Tushib qolgan so‘zni yozing: katta bosma harflar." },
        prompt: "Please write in block ___.",
        answer: ["capitals"],
        tr: { ru: "Пожалуйста, пишите печатными заглавными буквами.", uz: "Iltimos, bosma bosh harflar bilan yozing." },
        hint: { en: "ABC, not abc.", ru: "ABC, а не abc.", uz: "ABC, abc emas." },
        why: { en: "Block capitals = big printed letters.", ru: "Block capitals — большие печатные буквы.", uz: "Block capitals — katta bosma harflar." },
      },
      {
        id: "a1-form-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which address is written the English way?",
        options: ["Tashkent, Navoi Street 15", "15 Navoi Street, Tashkent", "Navoi Street, Tashkent, 15"], answer: 1,
        hint: { en: "Small to big: number, street, city.", ru: "От малого к большому: дом, улица, город.", uz: "Kichikdan kattaga: uy, ko‘cha, shahar." },
        why: { en: "The house number comes before the street, and the city comes last: 15 Navoi Street, Tashkent.", ru: "Номер дома — перед улицей, город — в конце: 15 Navoi Street, Tashkent.", uz: "Uy raqami ko‘chadan oldin, shahar oxirida: 15 Navoi Street, Tashkent." },
      },
      {
        id: "a1-form-q5", kind: "fix", instr: FIX,
        sentence: "Nationality: Russia", at: 1, answer: ["Russian"],
        hint: { en: "Country or nationality?", ru: "Страна или национальность?", uz: "Mamlakatmi yoki millatmi?" },
        why: { en: "Russia is the country; the nationality is Russian.", ru: "Russia — страна, национальность — Russian.", uz: "Russia — mamlakat, millat esa Russian." },
      },
    ],
  },
  //@@NEXT
];
