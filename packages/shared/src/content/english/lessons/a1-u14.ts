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
  {
    id: "a1-email", level: "a1", unit: "a1-u14", title: "Writing: a short email",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to read a friend’s email and write a short, friendly reply with a greeting, an opening line, two or three paragraphs and a closing.",
      ru: "Вы сможете прочитать письмо друга и написать короткий дружеский ответ: приветствие, первая фраза, два-три абзаца и завершение.",
      uz: "Siz do‘stingizning xatini o‘qib, qisqa samimiy javob yoza olasiz: salomlashish, kirish gapi, ikki-uch xatboshi va xayrlashuv.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The parts of a friendly email", ru: "Из чего состоит дружеское письмо", uz: "Samimiy xat qismlari" },
        body: {
          en: "A short email to a friend has five parts. 1) The greeting: Hi Tom, or Dear Anna, — the name, then a comma. Hi is very friendly; Dear is a little more polite (for a teacher or a friend’s parent). 2) The opening line: Thanks for your email. / How are you? / It was great to hear from you. 3) The body: two or three short paragraphs, with one idea in each paragraph. Start a new line for a new idea. 4) The closing: Write soon! / See you soon, / Best wishes, / Love, (for family and close friends). 5) Your name on a new line.",
          ru: "Короткое письмо другу состоит из пяти частей. 1) Приветствие: Hi Tom, или Dear Anna, — имя, потом запятая. Hi — очень дружеское; Dear — чуть вежливее (учителю или родителям друга). 2) Первая фраза: Thanks for your email. / How are you? / It was great to hear from you. 3) Основная часть: два-три коротких абзаца, в каждом одна мысль. Новая мысль — с новой строки. 4) Завершение: Write soon! / See you soon, / Best wishes, / Love, (для семьи и близких друзей). 5) Ваше имя на новой строке.",
          uz: "Do‘stga qisqa xat besh qismdan iborat. 1) Salomlashish: Hi Tom, yoki Dear Anna, — ism, keyin vergul. Hi — juda samimiy; Dear — biroz hurmatliroq (o‘qituvchiga yoki do‘stingizning ota-onasiga). 2) Kirish gapi: Thanks for your email. / How are you? / It was great to hear from you. 3) Asosiy qism: ikki-uch qisqa xatboshi, har birida bitta fikr. Yangi fikr — yangi qatordan. 4) Xayrlashuv: Write soon! / See you soon, / Best wishes, / Love, (oila va yaqin do‘stlar uchun). 5) Ismingiz yangi qatorda.",
        },
        rules: [
          { en: "Greeting: Hi + name, / Dear + name, — NOT “Hello, dear Tom!”", ru: "Приветствие: Hi + имя, / Dear + имя, — НЕ «Hello, dear Tom!»", uz: "Salomlashish: Hi + ism, / Dear + ism, — “Hello, dear Tom!” EMAS." },
          { en: "Opening line: Thanks for your email. · How are you? · It was great to hear from you.", ru: "Первая фраза: Thanks for your email. · How are you? · It was great to hear from you.", uz: "Kirish gapi: Thanks for your email. · How are you? · It was great to hear from you." },
          { en: "Body: one idea = one paragraph. 2–3 short paragraphs.", ru: "Основная часть: одна мысль = один абзац. 2–3 коротких абзаца.", uz: "Asosiy qism: bitta fikr = bitta xatbosh. 2–3 ta qisqa xatbosh." },
          { en: "Closing: Write soon! · See you soon, · Best wishes, · Love, + your name.", ru: "Завершение: Write soon! · See you soon, · Best wishes, · Love, + ваше имя.", uz: "Xayrlashuv: Write soon! · See you soon, · Best wishes, · Love, + ismingiz." },
        ],
        pattern: "Hi Anna, → Thanks for your email. → paragraph 1 → paragraph 2 → Best wishes, → Madina",
      },
      {
        t: "explain",
        head: { en: "How to answer a friend’s email", ru: "Как ответить на письмо друга", uz: "Do‘stning xatiga qanday javob berish kerak" },
        body: {
          en: "Strategy: 1) Read your friend’s email and find all the questions (look for “?”). 2) Answer every question — one paragraph for each topic. 3) Ask one or two questions back: What about you? / What music do you like? 4) Join ideas with and, but and because. A friendly email can use short forms: I’m, it’s, don’t. Do not write a formal letter to a friend: no “Dear Sir”, no “Yours faithfully”. And remember: How do you do? is not a question about your life — for that, write How are you?",
          ru: "Стратегия: 1) Прочитайте письмо друга и найдите все вопросы (ищите знак «?»). 2) Ответьте на каждый вопрос — по абзацу на каждую тему. 3) Задайте один-два вопроса в ответ: What about you? / What music do you like? 4) Соединяйте мысли словами and, but, because. В дружеском письме можно сокращения: I’m, it’s, don’t. Не пишите другу официальное письмо: никаких «Dear Sir» и «Yours faithfully». И помните: How do you do? — не вопрос о делах; для этого пишут How are you?",
          uz: "Strategiya: 1) Do‘stingizning xatini o‘qing va barcha savollarni toping (“?” belgisini qidiring). 2) Har bir savolga javob bering — har bir mavzu uchun bitta xatbosh. 3) O‘zingiz ham bir-ikkita savol bering: What about you? / What music do you like? 4) Fikrlarni and, but, because bilan bog‘lang. Samimiy xatda qisqa shakllar mumkin: I’m, it’s, don’t. Do‘stga rasmiy xat yozmang: “Dear Sir” ham, “Yours faithfully” ham kerak emas. Va yodda tuting: How do you do? — ahvol so‘rash emas; buning uchun How are you? yoziladi.",
        },
        rules: [
          { en: "Find the questions → answer each one → ask a question back.", ru: "Найдите вопросы → ответьте на каждый → задайте вопрос в ответ.", uz: "Savollarni toping → har biriga javob bering → o‘zingiz ham savol bering." },
          { en: "Friendly style: I’m fine, it’s great, I can’t wait!", ru: "Дружеский стиль: I’m fine, it’s great, I can’t wait!", uz: "Samimiy uslub: I’m fine, it’s great, I can’t wait!" },
          { en: "Not for friends: Dear Sir, Yours faithfully, How do you do?", ru: "Не для друзей: Dear Sir, Yours faithfully, How do you do?", uz: "Do‘stlar uchun emas: Dear Sir, Yours faithfully, How do you do?" },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "Hi Anna,", tr: { ru: "Привет, Анна!", uz: "Salom, Anna!" }, hl: "Hi",
            note: { en: "After the name we usually put a comma, not “!”.", ru: "После имени обычно ставят запятую, а не «!», как в русском.", uz: "Ismdan keyin odatda “!” emas, vergul qo‘yiladi." },
          },
          { en: "Dear Mrs Brown,", tr: { ru: "Уважаемая миссис Браун,", uz: "Hurmatli Braun xonim," }, hl: "Dear" },
          { en: "Thanks for your email.", tr: { ru: "Спасибо за письмо.", uz: "Xatingiz uchun rahmat." }, hl: "Thanks for your email" },
          { en: "It was great to hear from you!", tr: { ru: "Так здорово было получить от тебя весточку!", uz: "Sendan xabar olganimdan juda xursandman!" }, hl: "great to hear from you" },
          { en: "How are you? I'm fine, but I'm very busy.", tr: { ru: "Как дела? У меня всё хорошо, но я очень занят.", uz: "Qalaysan? Men yaxshiman, lekin juda bandman." }, hl: "How are you?" },
          { en: "Here is my news: I've got a new bike!", tr: { ru: "Вот мои новости: у меня новый велосипед!", uz: "Mening yangiligim: menda yangi velosiped bor!" }, hl: "Here is my news" },
          { en: "My favourite subject is maths because I like numbers.", tr: { ru: "Мой любимый предмет — математика, потому что я люблю цифры.", uz: "Sevimli fanim — matematika, chunki men raqamlarni yaxshi ko‘raman." }, hl: "because" },
          { en: "What about you?", tr: { ru: "А ты?", uz: "Sen-chi?" }, hl: "What about you?" },
          {
            en: "Say hello to your family.", tr: { ru: "Передавай привет семье.", uz: "Oilangga salom ayt." }, hl: "Say hello to",
            note: { en: "This is a nice line before the closing.", ru: "Хорошая фраза перед завершением письма.", uz: "Xayrlashuvdan oldin yaxshi gap." },
          },
          { en: "Write soon!", tr: { ru: "Пиши скорее!", uz: "Tezroq yoz!" }, hl: "Write soon" },
          { en: "Best wishes, Aziz", tr: { ru: "С наилучшими пожеланиями, Азиз", uz: "Eng yaxshi tilaklar bilan, Aziz" }, hl: "Best wishes" },
          { en: "See you soon, Olga", tr: { ru: "До скорой встречи, Ольга", uz: "Tez orada ko‘rishguncha, Olga" }, hl: "See you soon" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "email", ipa: "/ˈiːmeɪl/", pos: "noun", def: { en: "a message you send on the internet", ru: "сообщение, которое отправляют через интернет", uz: "internet orqali yuboriladigan xat" }, tr: { ru: "электронное письмо", uz: "elektron xat" }, ex: "I've got a new email from Sara.", exTr: { ru: "Мне пришло новое письмо от Сары.", uz: "Saradan yangi xat keldi." } },
          { w: "subject", ipa: "/ˈsʌbdʒɪkt/", pos: "noun", def: { en: "the short title of an email", ru: "короткий заголовок письма; тема", uz: "xatning qisqa sarlavhasi; mavzu" }, tr: { ru: "тема (письма)", uz: "mavzu (xat)" }, ex: "Subject: My new school", exTr: { ru: "Тема: Моя новая школа", uz: "Mavzu: Mening yangi maktabim" } },
          { w: "reply", ipa: "/rɪˈplaɪ/", pos: "verb", def: { en: "to answer a message or a letter", ru: "ответить на сообщение или письмо", uz: "xat yoki xabarga javob berish" }, tr: { ru: "отвечать", uz: "javob bermoq" }, ex: "Please reply to my email.", exTr: { ru: "Пожалуйста, ответь на моё письмо.", uz: "Iltimos, xatimga javob ber." } },
          { w: "news", ipa: "/njuːz/", pos: "noun", def: { en: "new information about your life", ru: "новая информация о вашей жизни", uz: "hayotingiz haqidagi yangi ma’lumot" }, tr: { ru: "новости", uz: "yangiliklar" }, ex: "What's your news?", exTr: { ru: "Какие у тебя новости?", uz: "Qanday yangiliklar bor?" } },
          { w: "Thanks for your email.", ipa: "/ˈθæŋks fə jɔːr ˈiːmeɪl/", pos: "phrase", def: { en: "a friendly way to start a reply", ru: "дружеское начало ответа", uz: "javobni samimiy boshlash usuli" }, tr: { ru: "Спасибо за письмо.", uz: "Xatingiz uchun rahmat." }, ex: "Hi Tom, thanks for your email.", exTr: { ru: "Привет, Том, спасибо за письмо.", uz: "Salom Tom, xating uchun rahmat." } },
          { w: "hear from", ipa: "/ˈhɪə frɒm/", pos: "phrase", def: { en: "to get a message or an email from someone", ru: "получить от кого-то весточку, письмо", uz: "kimdandir xat yoki xabar olish" }, tr: { ru: "получить весточку от", uz: "xabar olmoq" }, ex: "It was great to hear from you.", exTr: { ru: "Было здорово получить от тебя весточку.", uz: "Sendan xabar olganim juda yaxshi bo‘ldi." } },
          { w: "What about you?", ipa: "/ˌwɒt əˈbaʊt juː/", pos: "phrase", def: { en: "a short question back to your friend", ru: "короткий встречный вопрос другу", uz: "do‘stingizga qisqa qarshi savol" }, tr: { ru: "А ты?", uz: "Sen-chi?" }, ex: "I love pizza. What about you?", exTr: { ru: "Я обожаю пиццу. А ты?", uz: "Men pitsani juda yaxshi ko‘raman. Sen-chi?" } },
          { w: "Say hello to…", ipa: "/ˌseɪ həˈləʊ tuː/", pos: "phrase", def: { en: "please give my greetings to…", ru: "передай привет…", uz: "…ga salom ayt" }, tr: { ru: "Передай привет…", uz: "…ga salom ayt" }, ex: "Say hello to your brother.", exTr: { ru: "Передай привет брату.", uz: "Akangga salom ayt." } },
          { w: "Write soon!", ipa: "/ˌraɪt ˈsuːn/", pos: "phrase", def: { en: "please answer me quickly", ru: "пожалуйста, ответь поскорее", uz: "iltimos, tezroq javob yoz" }, tr: { ru: "Пиши скорее!", uz: "Tezroq yoz!" }, ex: "Write soon! Love, Anna", exTr: { ru: "Пиши скорее! Целую, Анна", uz: "Tezroq yoz! Mehr bilan, Anna" } },
          { w: "Best wishes,", ipa: "/ˌbest ˈwɪʃɪz/", pos: "phrase", def: { en: "a friendly and polite end of an email", ru: "дружеское и вежливое завершение письма", uz: "xatning samimiy va hurmatli yakuni" }, tr: { ru: "С наилучшими пожеланиями,", uz: "Eng yaxshi tilaklar bilan," }, ex: "Best wishes, Timur", exTr: { ru: "С наилучшими пожеланиями, Тимур", uz: "Eng yaxshi tilaklar bilan, Temur" } },
          { w: "See you soon,", ipa: "/ˌsiː juː ˈsuːn/", pos: "phrase", def: { en: "an end for a friend you will meet soon", ru: "завершение письма другу, с которым скоро увидитесь", uz: "tez orada ko‘rishadigan do‘stga xat yakuni" }, tr: { ru: "До скорой встречи,", uz: "Tez orada ko‘rishguncha," }, ex: "See you soon, Madina", exTr: { ru: "До скорой встречи, Мадина", uz: "Tez orada ko‘rishguncha, Madina" } },
          { w: "Love,", ipa: "/lʌv/", pos: "phrase", def: { en: "a warm end for family and close friends", ru: "тёплое завершение для семьи и близких друзей", uz: "oila va yaqin do‘stlar uchun iliq yakun" }, tr: { ru: "Целую, / С любовью,", uz: "Mehr bilan," }, ex: "Love, Grandma", exTr: { ru: "Целую, бабушка", uz: "Mehr bilan, buvijoning" } },
        ],
      },
      {
        t: "reading",
        title: "Sara’s email",
        text: "Subject: Hello from London!\nHi Madina,\nThanks for your email and the photos of Samarkand. They're beautiful!\nI'm fine, but I'm very busy this month. I've got exams at school, so I study every evening. My favourite subject is art because I love drawing.\nHow is your family? Is your brother still at university? And what do you do at the weekend? Tell me about your city, too.\nWrite soon!\nLove,\nSara",
        tr: {
          ru: "Тема: Привет из Лондона! Привет, Мадина! Спасибо за письмо и фотографии Самарканда. Они прекрасны! У меня всё хорошо, но в этом месяце я очень занята. У меня экзамены в школе, поэтому я занимаюсь каждый вечер. Мой любимый предмет — рисование, потому что я обожаю рисовать. Как твоя семья? Твой брат всё ещё учится в университете? И что ты делаешь на выходных? Расскажи мне и о своём городе. Пиши скорее! Целую, Сара",
          uz: "Mavzu: Londondan salom! Salom, Madina! Xating va Samarqand rasmlari uchun rahmat. Ular juda chiroyli! Men yaxshiman, lekin bu oy juda bandman. Maktabda imtihonlarim bor, shuning uchun har kuni kechqurun dars qilaman. Sevimli fanim — tasviriy san’at, chunki rasm chizishni juda yaxshi ko‘raman. Oilang qalay? Akang hali ham universitetda o‘qiyaptimi? Dam olish kunlari nima qilasan? Shahring haqida ham yozib yubor. Tezroq yoz! Mehr bilan, Sara",
        },
        note: {
          en: "Find the four questions in Sara’s email. A good reply answers all of them.",
          ru: "Найдите в письме Сары четыре вопроса. Хороший ответ отвечает на все.",
          uz: "Saraning xatidan to‘rtta savolni toping. Yaxshi javob ularning hammasiga javob beradi.",
        },
      },
      {
        t: "reading",
        title: "Madina’s reply",
        text: "Subject: Re: Hello from London!\nHi Sara,\nThanks for your email. It was great to hear from you! Good luck with your exams.\nMy family is fine. My brother Timur is still at university in Tashkent. He studies medicine, and he wants to be a doctor.\nAt the weekend I usually help my mum in the morning. In the afternoon I meet my friends and we walk in the park. Samarkand is an old city with beautiful buildings and big markets.\nWhat music do you like? Can you send me some of your drawings?\nBest wishes,\nMadina",
        tr: {
          ru: "Тема: Re: Привет из Лондона! Привет, Сара! Спасибо за письмо. Было здорово получить от тебя весточку! Удачи на экзаменах. У моей семьи всё хорошо. Мой брат Тимур всё ещё учится в университете в Ташкенте. Он изучает медицину и хочет стать врачом. На выходных я обычно помогаю маме утром. Днём я встречаюсь с друзьями, и мы гуляем в парке. Самарканд — старинный город с красивыми зданиями и большими базарами. Какую музыку ты любишь? Можешь прислать мне свои рисунки? С наилучшими пожеланиями, Мадина",
          uz: "Mavzu: Re: Londondan salom! Salom, Sara! Xating uchun rahmat. Sendan xabar olganim juda yaxshi bo‘ldi! Imtihonlaringga omad. Oilam yaxshi. Akam Temur hali ham Toshkentdagi universitetda o‘qiydi. U tibbiyotni o‘rganadi va shifokor bo‘lmoqchi. Dam olish kunlari odatda ertalab onamga yordam beraman. Tushdan keyin do‘stlarim bilan uchrashaman va parkda sayr qilamiz. Samarqand — chiroyli binolari va katta bozorlari bor qadimiy shahar. Qanday musiqani yoqtirasan? Rasmlaringdan menga yubora olasanmi? Eng yaxshi tilaklar bilan, Madina",
        },
        note: {
          en: "Look at the plan: opening line → family → weekend and city → her own questions → closing.",
          ru: "Посмотрите на план: первая фраза → семья → выходные и город → её вопросы → завершение.",
          uz: "Rejaga qarang: kirish gapi → oila → dam olish kunlari va shahar → o‘z savollari → xayrlashuv.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Hello, dear Tom!", right: "Hi Tom,",
            why: { en: "This is a word-for-word translation of «Здравствуй, дорогой…» / «Salom, aziz…». In English use Hi Tom, or Dear Tom, — not both, and a comma after the name.", ru: "Это дословный перевод «Здравствуй, дорогой…». По-английски пишут Hi Tom, или Dear Tom, — не вместе, и после имени запятая.", uz: "Bu “Salom, aziz…” ning so‘zma-so‘z tarjimasi. Ingliz tilida Hi Tom, yoki Dear Tom, yoziladi — ikkalasi birga emas, ismdan keyin vergul." },
          },
          {
            wrong: "Thanks for you email.", right: "Thanks for your email.",
            why: { en: "you = ты/вы, sen/siz; your = твой/ваш, sening/sizning. Before a noun we need your.", ru: "you — «ты/вы», your — «твой/ваш». Перед существительным нужно your.", uz: "you — “sen/siz”, your — “sening/sizning”. Ot oldidan your kerak." },
          },
          {
            wrong: "How do you do? I'm fine.", right: "How are you? I'm fine.",
            why: { en: "How do you do? is a very formal hello when you meet a person for the first time. To ask about your friend’s life, write How are you?", ru: "How do you do? — очень официальное приветствие при первом знакомстве. Чтобы спросить, как дела у друга, пишут How are you?", uz: "How do you do? — birinchi marta tanishganda aytiladigan juda rasmiy salom. Do‘stingiz ahvolini so‘rash uchun How are you? yoziladi." },
          },
          {
            wrong: "Write me soon!", right: "Write soon!",
            why: { en: "In British English people say Write soon! or Write to me soon! “Write me” (without to) is American and sounds less natural in a British email.", ru: "В британском английском говорят Write soon! или Write to me soon! «Write me» (без to) — американский вариант, в британском письме звучит менее естественно.", uz: "Britaniya ingliz tilida Write soon! yoki Write to me soon! deyiladi. “Write me” (to siz) — amerikacha variant, britancha xatda tabiiy eshitilmaydi." },
          },
          {
            wrong: "My brother study medicine.", right: "My brother studies medicine.",
            why: { en: "In emails we use the Present Simple a lot. Don’t forget -s with he / she / it: studies, works, lives.", ru: "В письмах часто нужен Present Simple. Не забывайте -s с he / she / it: studies, works, lives.", uz: "Xatlarda Present Simple ko‘p ishlatiladi. he / she / it bilan -s ni unutmang: studies, works, lives." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-email-e1", kind: "mc", instr: CHOOSE,
          prompt: "You are writing to your friend Tom. Which greeting is best?",
          options: ["Hi Tom,", "Dear Sir,", "Hello, dear Tom!"], answer: 0,
          wrong: {
            1: { en: "Dear Sir is for a formal letter to a person you don’t know.", ru: "Dear Sir — для официального письма незнакомому человеку.", uz: "Dear Sir — notanish odamga rasmiy xat uchun." },
            2: { en: "Don’t use Hello and dear together — that is a translation from Russian or Uzbek.", ru: "Не используйте Hello и dear вместе — это перевод с русского.", uz: "Hello va dear ni birga ishlatmang — bu o‘zbekchadan tarjima." },
          },
          hint: { en: "Friendly and short, with a comma.", ru: "Дружески, коротко, с запятой.", uz: "Samimiy, qisqa, vergul bilan." },
          why: { en: "Hi + name + comma is the normal friendly greeting: Hi Tom,", ru: "Hi + имя + запятая — обычное дружеское приветствие: Hi Tom,", uz: "Hi + ism + vergul — oddiy samimiy salomlashish: Hi Tom," },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e2", kind: "match",
          instr: { en: "Match each line with its part of the email.", ru: "Соедините каждую строку с частью письма.", uz: "Har bir qatorni xatning qismi bilan moslang." },
          pairs: [
            { en: "Subject: My new school", m: { en: "the title of the email", ru: "тема письма", uz: "xat mavzusi" } },
            { en: "Hi Anna,", m: { en: "the greeting", ru: "приветствие", uz: "salomlashish" } },
            { en: "Thanks for your email.", m: { en: "the opening line", ru: "первая фраза", uz: "kirish gapi" } },
            { en: "I've got a new teacher and she's very nice.", m: { en: "the body (your news)", ru: "основная часть (ваши новости)", uz: "asosiy qism (yangiliklaringiz)" } },
            { en: "Best wishes,", m: { en: "the closing", ru: "завершение", uz: "xayrlashuv" } },
          ],
          hint: { en: "Think about the order of an email: top to bottom.", ru: "Вспомните порядок письма сверху вниз.", uz: "Xat tartibini yuqoridan pastga eslang." },
          why: { en: "Subject → greeting → opening line → body → closing → name.", ru: "Тема → приветствие → первая фраза → основная часть → завершение → имя.", uz: "Mavzu → salomlashish → kirish gapi → asosiy qism → xayrlashuv → ism." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e3", kind: "order", instr: ORDER,
          words: ["Thanks", "for", "your", "email."],
          tr: { ru: "Спасибо за письмо.", uz: "Xatingiz uchun rahmat." },
          hint: { en: "Thanks + for + your + …", ru: "Thanks + for + your + …", uz: "Thanks + for + your + …" },
          why: { en: "Thanks for + noun: Thanks for your email.", ru: "Thanks for + существительное: Thanks for your email.", uz: "Thanks for + ot: Thanks for your email." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e4", kind: "fill",
          instr: { en: "Write the missing word in the closing.", ru: "Впишите пропущенное слово в завершении письма.", uz: "Xayrlashuvdagi tushib qolgan so‘zni yozing." },
          prompt: "Best ___, Madina",
          answer: ["wishes"],
          tr: { ru: "С наилучшими пожеланиями, Мадина", uz: "Eng yaxshi tilaklar bilan, Madina" },
          hint: { en: "It is plural and ends in -es.", ru: "Это множественное число на -es.", uz: "Bu ko‘plik, -es bilan tugaydi." },
          why: { en: "Best wishes, is a common friendly closing.", ru: "Best wishes, — частое дружеское завершение письма.", uz: "Best wishes, — keng tarqalgan samimiy xayrlashuv." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e5", kind: "fix", instr: FIX,
          sentence: "Thanks for you email.", at: 2, answer: ["your"],
          hint: { en: "you or your before a noun?", ru: "you или your перед существительным?", uz: "Ot oldidan you mi yoki your mi?" },
          why: { en: "Before a noun we need the possessive your: Thanks for your email.", ru: "Перед существительным нужно притяжательное your: Thanks for your email.", uz: "Ot oldidan egalik olmoshi your kerak: Thanks for your email." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e6", kind: "mc",
          instr: { en: "Read Sara’s email and choose the correct answer.", ru: "Прочитайте письмо Сары и выберите правильный ответ.", uz: "Saraning xatini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why is Sara busy this month?",
          options: ["She has got exams.", "She is ill.", "She works in a shop."], answer: 0,
          hint: { en: "Look at the second paragraph.", ru: "Посмотрите на второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "Sara writes: I've got exams at school, so I study every evening.", ru: "Сара пишет: I've got exams at school, so I study every evening — у неё экзамены.", uz: "Sara yozadi: I've got exams at school, so I study every evening — uning imtihonlari bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e7", kind: "multi",
          instr: { en: "Read Sara’s email. Which questions does she ask?", ru: "Прочитайте письмо Сары. Какие вопросы она задаёт?", uz: "Saraning xatini o‘qing. U qaysi savollarni beradi?" },
          prompt: "Choose all the questions in Sara's email.",
          options: ["How is your family?", "What do you do at the weekend?", "What music do you like?", "Have you got a cat?"], answer: [0, 1],
          hint: { en: "Look for the question marks in Sara’s email.", ru: "Ищите вопросительные знаки в письме Сары.", uz: "Saraning xatidan so‘roq belgilarini qidiring." },
          why: { en: "Sara asks: How is your family? and What do you do at the weekend? (and Is your brother still at university?). The music question is Madina’s.", ru: "Сара спрашивает: How is your family? и What do you do at the weekend? (и Is your brother still at university?). Вопрос о музыке задаёт Мадина.", uz: "Sara so‘raydi: How is your family? va What do you do at the weekend? (va Is your brother still at university?). Musiqa haqidagi savolni Madina beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e8", kind: "mc",
          instr: { en: "Read Madina’s reply and choose the correct answer.", ru: "Прочитайте ответ Мадины и выберите правильный ответ.", uz: "Madinaning javobini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Madina's brother study?",
          options: ["medicine", "art", "English"], answer: 0,
          wrong: { 1: { en: "Art is Sara’s favourite subject.", ru: "Рисование — любимый предмет Сары.", uz: "Tasviriy san’at — Saraning sevimli fani." } },
          hint: { en: "Look at the family paragraph.", ru: "Посмотрите на абзац о семье.", uz: "Oila haqidagi xatboshiga qarang." },
          why: { en: "He studies medicine, and he wants to be a doctor.", ru: "He studies medicine — он изучает медицину и хочет стать врачом.", uz: "He studies medicine — u tibbiyotni o‘rganadi va shifokor bo‘lmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e9", kind: "mc",
          instr: { en: "Look at the plan of Madina’s reply.", ru: "Посмотрите на план ответа Мадины.", uz: "Madinaning javobi rejasiga qarang." },
          prompt: "Which paragraph answers Sara's question about the weekend?",
          options: ["the first paragraph", "the second paragraph", "the third paragraph"], answer: 2,
          hint: { en: "1: thanks · 2: family · 3: …", ru: "1: благодарность · 2: семья · 3: …", uz: "1: rahmat · 2: oila · 3: …" },
          why: { en: "Paragraph 1 says thanks, paragraph 2 is about the family, paragraph 3 is about the weekend and the city. One topic — one paragraph.", ru: "Абзац 1 — благодарность, абзац 2 — семья, абзац 3 — выходные и город. Одна тема — один абзац.", uz: "1-xatbosh — rahmat, 2-xatbosh — oila, 3-xatbosh — dam olish kunlari va shahar. Bitta mavzu — bitta xatbosh." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e10", kind: "mc", instr: CHOOSE,
          prompt: "Which closing is good for an email to a friend?",
          options: ["See you soon,", "Yours faithfully,", "How do you do?"], answer: 0,
          wrong: {
            1: { en: "Yours faithfully is for very formal letters.", ru: "Yours faithfully — для очень официальных писем.", uz: "Yours faithfully — juda rasmiy xatlar uchun." },
            2: { en: "How do you do? is a formal hello, not a closing.", ru: "How do you do? — официальное приветствие, а не завершение.", uz: "How do you do? — rasmiy salom, xayrlashuv emas." },
          },
          hint: { en: "Friendly, for someone you will meet again.", ru: "Дружески, для того, с кем вы ещё увидитесь.", uz: "Samimiy, yana ko‘rishadigan odam uchun." },
          why: { en: "See you soon, is a friendly closing. Then write your name.", ru: "See you soon, — дружеское завершение. Затем пишут имя.", uz: "See you soon, — samimiy xayrlashuv. Keyin ism yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e11", kind: "listen", instr: LISTEN,
          say: "Hi Tom, thanks for your email. I'm sorry, but I can't come on Saturday because I've got a football match.",
          prompt: "Why can't the writer come on Saturday?",
          options: ["He has got a football match.", "He is ill.", "He has got an exam."], answer: 0,
          wrong: { 2: { en: "Listen again after because.", ru: "Послушайте ещё раз, что после because.", uz: "because dan keyingi qismni yana tinglang." } },
          hint: { en: "The reason comes after because.", ru: "Причина идёт после because.", uz: "Sabab because dan keyin keladi." },
          why: { en: "…because I've got a football match.", ru: "…because I've got a football match — у него футбольный матч.", uz: "…because I've got a football match — uning futbol o‘yini bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e12", kind: "fill",
          instr: { en: "Write the missing verb.", ru: "Впишите пропущенный глагол.", uz: "Tushib qolgan fe’lni yozing." },
          prompt: "It was great to ___ from you!",
          answer: ["hear"],
          tr: { ru: "Было здорово получить от тебя весточку!", uz: "Sendan xabar olganim juda yaxshi bo‘ldi!" },
          hint: { en: "You do this with your ears.", ru: "Это делают ушами.", uz: "Buni quloq bilan qilamiz." },
          why: { en: "hear from someone = get a message from them: It was great to hear from you!", ru: "hear from someone — получить от кого-то весточку: It was great to hear from you!", uz: "hear from someone — kimdandir xabar olish: It was great to hear from you!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e13", kind: "order", instr: ORDER_Q,
          words: ["What", "music", "do", "you", "like?"],
          tr: { ru: "Какую музыку ты любишь?", uz: "Qanday musiqani yoqtirasan?" },
          hint: { en: "What + noun + do + you + verb?", ru: "What + существительное + do + you + глагол?", uz: "What + ot + do + you + fe’l?" },
          why: { en: "A question to ask back: What music do you like?", ru: "Встречный вопрос: What music do you like?", uz: "Qarshi savol: What music do you like?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e14", kind: "fix", instr: FIX,
          sentence: "My brother study medicine in Tashkent.", at: 2, answer: ["studies"],
          hint: { en: "My brother = he.", ru: "My brother = he.", uz: "My brother = he." },
          why: { en: "With he / she / it the verb takes -s; study → studies (y → ies).", ru: "С he / she / it глагол получает -s; study → studies (y → ies).", uz: "he / she / it bilan fe’l -s oladi; study → studies (y → ies)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e15", kind: "dict", instr: DICT,
          say: "Say hello to your family.",
          answer: ["Say hello to your family."],
          hint: { en: "Five words.", ru: "Пять слов.", uz: "Besh so‘z." },
          why: { en: "Say hello to your family. — a friendly line before the closing.", ru: "Say hello to your family. — дружеская фраза перед завершением.", uz: "Say hello to your family. — xayrlashuvdan oldingi samimiy gap." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-email-e16", kind: "mc", instr: CHOOSE,
          prompt: "You are answering an email from your friend Olga. Which opening line is best?",
          options: ["Thanks for your email. It was great to hear from you!", "My name is Madina and I am fifteen.", "Yours faithfully, Madina."], answer: 0,
          wrong: {
            1: { en: "Your friend already knows your name and age.", ru: "Подруга уже знает ваше имя и возраст.", uz: "Dugonangiz ismingiz va yoshingizni allaqachon biladi." },
            2: { en: "This is a formal closing, not an opening.", ru: "Это официальное завершение, а не начало.", uz: "Bu rasmiy xayrlashuv, boshlanish emas." },
          },
          hint: { en: "Start a reply by thanking your friend.", ru: "Ответ начинают с благодарности.", uz: "Javob rahmat aytish bilan boshlanadi." },
          why: { en: "A reply starts with thanks: Thanks for your email. It was great to hear from you!", ru: "Ответ начинается с благодарности: Thanks for your email. It was great to hear from you!", uz: "Javob minnatdorchilik bilan boshlanadi: Thanks for your email. It was great to hear from you!" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful email lines. Say them aloud so you remember them as chunks.",
          ru: "Послушайте и повторите полезные фразы для писем. Произносите их вслух, чтобы запомнить целиком.",
          uz: "Xat uchun foydali iboralarni tinglang va takrorlang. Ularni butunligicha eslab qolish uchun ovoz chiqarib ayting.",
        },
        lines: [
          { voice: "f", text: "Hi Sara, thanks for your email.", tr: { ru: "Привет, Сара, спасибо за письмо.", uz: "Salom Sara, xating uchun rahmat." } },
          { voice: "m", text: "It was great to hear from you!", tr: { ru: "Было здорово получить от тебя весточку!", uz: "Sendan xabar olganim juda yaxshi bo‘ldi!" } },
          { voice: "f2", text: "Here is my news: I've got a new job.", tr: { ru: "Вот мои новости: у меня новая работа.", uz: "Mening yangiligim: yangi ishim bor." } },
          { voice: "m2", text: "What about you? What do you do at the weekend?", tr: { ru: "А ты? Что ты делаешь на выходных?", uz: "Sen-chi? Dam olish kunlari nima qilasan?" } },
          { voice: "f", text: "Say hello to your family. Write soon!", tr: { ru: "Передавай привет семье. Пиши скорее!", uz: "Oilangga salom ayt. Tezroq yoz!" } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Your English friend Tom writes: “Hi! How are you? What do you do in your free time? Have you got any pets? Tell me about your city!” Write a reply to Tom (50–70 words). Use a greeting, an opening line, two or three paragraphs, a question back and a closing.",
          ru: "Ваш английский друг Том пишет: «Hi! How are you? What do you do in your free time? Have you got any pets? Tell me about your city!» Напишите Тому ответ (50–70 слов). Используйте приветствие, первую фразу, два-три абзаца, встречный вопрос и завершение.",
          uz: "Ingliz do‘stingiz Tom yozadi: “Hi! How are you? What do you do in your free time? Have you got any pets? Tell me about your city!” Tomga javob yozing (50–70 so‘z). Salomlashish, kirish gapi, ikki-uch xatbosh, qarshi savol va xayrlashuvdan foydalaning.",
        },
        tips: [
          { en: "Answer all four questions — one paragraph for each topic.", ru: "Ответьте на все четыре вопроса — по абзацу на тему.", uz: "To‘rttala savolga javob bering — har bir mavzuga bitta xatbosh." },
          { en: "Use and, but and because to join your ideas.", ru: "Соединяйте мысли словами and, but и because.", uz: "Fikrlarni and, but va because bilan bog‘lang." },
          { en: "End with a question, a closing and your name.", ru: "В конце — вопрос, завершение и ваше имя.", uz: "Oxirida — savol, xayrlashuv va ismingiz." },
        ],
        model: "Hi Tom, thanks for your email. It was great to hear from you! I'm fine, but I'm busy at school. In my free time I play football with my friends and I read comics. I haven't got a pet because our flat is small, but my grandmother has got a cat. I live in Tashkent. It's a big city with nice parks and a great metro. What about you? Have you got any pets? Write soon! Best wishes, Aziz",
        modelTr: {
          ru: "Привет, Том, спасибо за письмо. Было здорово получить от тебя весточку! У меня всё хорошо, но я занят в школе. В свободное время я играю в футбол с друзьями и читаю комиксы. У меня нет питомца, потому что наша квартира маленькая, но у моей бабушки есть кошка. Я живу в Ташкенте. Это большой город с красивыми парками и отличным метро. А ты? У тебя есть питомцы? Пиши скорее! С наилучшими пожеланиями, Азиз",
          uz: "Salom Tom, xating uchun rahmat. Sendan xabar olganim juda yaxshi bo‘ldi! Men yaxshiman, lekin maktabda bandman. Bo‘sh vaqtimda do‘stlarim bilan futbol o‘ynayman va komikslar o‘qiyman. Uy hayvonim yo‘q, chunki kvartiramiz kichkina, lekin buvimning mushugi bor. Men Toshkentda yashayman. Bu chiroyli parklari va zo‘r metrosi bor katta shahar. Sen-chi? Uy hayvonlaring bormi? Tezroq yoz! Eng yaxshi tilaklar bilan, Aziz",
        },
      },
    ],
    quiz: [
      {
        id: "a1-email-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which is a good opening line in a reply to a friend?",
        options: ["Thanks for your email.", "Yours faithfully.", "How do you do?"], answer: 0,
        hint: { en: "Say thank you first.", ru: "Сначала поблагодарите.", uz: "Avval rahmat ayting." },
        why: { en: "Thanks for your email. is the usual first line of a reply.", ru: "Thanks for your email. — обычная первая фраза ответа.", uz: "Thanks for your email. — javobning odatiy birinchi gapi." },
      },
      {
        id: "a1-email-q2", kind: "fix", instr: FIX,
        sentence: "Thanks for you photos!", at: 2, answer: ["your"],
        hint: { en: "you or your?", ru: "you или your?", uz: "you mi yoki your mi?" },
        why: { en: "Before a noun: your photos.", ru: "Перед существительным: your photos.", uz: "Ot oldidan: your photos." },
      },
      {
        id: "a1-email-q3", kind: "fill",
        instr: { en: "Complete the closing with one word.", ru: "Дополните завершение одним словом.", uz: "Xayrlashuvni bitta so‘z bilan to‘ldiring." },
        prompt: "See you ___, Olga",
        answer: ["soon"],
        tr: { ru: "До скорой встречи, Ольга", uz: "Tez orada ko‘rishguncha, Olga" },
        hint: { en: "Not late — …", ru: "Не поздно, а…", uz: "Kech emas — …" },
        why: { en: "See you soon, is a friendly closing.", ru: "See you soon, — дружеское завершение письма.", uz: "See you soon, — samimiy xayrlashuv." },
      },
      {
        id: "a1-email-q4", kind: "mc", instr: CHOOSE,
        prompt: "Your friend asks three questions in her email. What do you do in your reply?",
        options: ["Answer all three questions.", "Answer only the first question.", "Don't answer — write about the weather."], answer: 0,
        hint: { en: "Remember the strategy.", ru: "Вспомните стратегию.", uz: "Strategiyani eslang." },
        why: { en: "A good reply answers every question and asks one back.", ru: "Хороший ответ отвечает на все вопросы и задаёт встречный.", uz: "Yaxshi javob har bir savolga javob beradi va qarshi savol beradi." },
      },
      {
        id: "a1-email-q5", kind: "order", instr: ORDER,
        words: ["Say", "hello", "to", "your", "sister."],
        tr: { ru: "Передай привет сестре.", uz: "Opangga salom ayt." },
        hint: { en: "Say hello to + person.", ru: "Say hello to + человек.", uz: "Say hello to + shaxs." },
        why: { en: "Say hello to your sister. — a friendly line before the closing.", ru: "Say hello to your sister. — дружеская фраза перед завершением письма.", uz: "Say hello to your sister. — xayrlashuvdan oldingi samimiy gap." },
      },
    ],
  },
  {
    id: "a1-postcard", level: "a1", unit: "a1-u14", title: "Writing: a postcard",
    mins: 25, skills: ["writing", "grammar", "reading"],
    goal: {
      en: "You will be able to write a holiday postcard: where you are, the weather, what you do every day and what you are doing now.",
      ru: "Вы сможете написать открытку из отпуска: где вы, какая погода, что вы делаете каждый день и что делаете прямо сейчас.",
      uz: "Siz ta’tildan otkritka yoza olasiz: qayerdasiz, ob-havo qanday, har kuni nima qilasiz va hozir nima qilyapsiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What goes on a postcard?", ru: "Что пишут в открытке?", uz: "Otkritkaga nima yoziladi?" },
        body: {
          en: "A postcard is short: about 40–60 words. It usually follows a simple plan. 1) Greeting: Hi Anna, / Dear Grandma, 2) Where you are: Greetings from Bukhara! / We’re in London for a week. 3) The weather: The weather is great. It’s sunny and hot. 4) What you do every day: Every morning we swim in the sea. 5) What you are doing now: Right now I’m sitting in a café. 6) A feeling and the end: I love it here! Wish you were here! See you soon, / Love, + your name.",
          ru: "Открытка — короткий текст: примерно 40–60 слов. Обычно она строится по простому плану. 1) Приветствие: Hi Anna, / Dear Grandma, 2) Где вы: Greetings from Bukhara! / We’re in London for a week. 3) Погода: The weather is great. It’s sunny and hot. 4) Что вы делаете каждый день: Every morning we swim in the sea. 5) Что вы делаете сейчас: Right now I’m sitting in a café. 6) Чувства и завершение: I love it here! Wish you were here! See you soon, / Love, + имя.",
          uz: "Otkritka qisqa bo‘ladi: taxminan 40–60 so‘z. U odatda oddiy reja asosida yoziladi. 1) Salomlashish: Hi Anna, / Dear Grandma, 2) Qayerdasiz: Greetings from Bukhara! / We’re in London for a week. 3) Ob-havo: The weather is great. It’s sunny and hot. 4) Har kuni nima qilasiz: Every morning we swim in the sea. 5) Hozir nima qilyapsiz: Right now I’m sitting in a café. 6) His-tuyg‘u va yakun: I love it here! Wish you were here! See you soon, / Love, + ism.",
        },
        rules: [
          { en: "Where: Greetings from…! · We’re in… for a week.", ru: "Где: Greetings from…! · We’re in… for a week.", uz: "Qayerda: Greetings from…! · We’re in… for a week." },
          { en: "Weather: The weather is great / terrible. It’s sunny / hot / cold / windy / rainy.", ru: "Погода: The weather is great / terrible. It’s sunny / hot / cold / windy / rainy.", uz: "Ob-havo: The weather is great / terrible. It’s sunny / hot / cold / windy / rainy." },
          { en: "End: Wish you were here! — a fixed phrase. Learn it as one piece; don’t change were.", ru: "Конец: Wish you were here! — устойчивая фраза («Жаль, что тебя здесь нет!»). Учите её целиком, were не меняйте.", uz: "Yakun: Wish you were here! — tayyor ibora (“Qani endi sen ham shu yerda bo‘lsang!”). Uni butunligicha yodlang, were ni o‘zgartirmang." },
        ],
        pattern: "Greetings from… → weather → every day (Present Simple) → now (Present Continuous) → Wish you were here!",
      },
      {
        t: "explain",
        head: { en: "Every day or right now? Two present tenses", ru: "Каждый день или прямо сейчас? Два настоящих времени", uz: "Har kunimi yoki ayni paytdami? Ikki hozirgi zamon" },
        body: {
          en: "A postcard uses both present tenses. For things you do every day on holiday, use the Present Simple: We swim every day. We usually have dinner at eight. Words: every day, every morning, usually, often, always. For things happening now, while you write, use the Present Continuous (am / is / are + -ing): I’m sitting on the beach. My brother is eating an ice cream. Words: now, right now, at the moment, today. Do NOT use -ing with like, love, want and know: I love this city (not I’m loving).",
          ru: "В открытке нужны оба настоящих времени. Для того, что вы делаете каждый день в отпуске, — Present Simple: We swim every day. We usually have dinner at eight. Слова-подсказки: every day, every morning, usually, often, always. Для того, что происходит сейчас, пока вы пишете, — Present Continuous (am / is / are + -ing): I’m sitting on the beach. My brother is eating an ice cream. Подсказки: now, right now, at the moment, today. НЕ ставьте -ing с like, love, want, know: I love this city (а не I’m loving).",
          uz: "Otkritkada ikkala hozirgi zamon ham kerak. Ta’tilda har kuni qiladigan ishlar uchun Present Simple: We swim every day. We usually have dinner at eight. Belgi so‘zlar: every day, every morning, usually, often, always. Hozir, siz yozayotgan paytda bo‘layotgan ishlar uchun Present Continuous (am / is / are + -ing): I’m sitting on the beach. My brother is eating an ice cream. Belgi so‘zlar: now, right now, at the moment, today. like, love, want, know bilan -ing ISHLATILMAYDI: I love this city (I’m loving emas).",
        },
        rules: [
          { en: "Every day → Present Simple: We swim / she swims every day.", ru: "Каждый день → Present Simple: We swim / she swims every day.", uz: "Har kuni → Present Simple: We swim / she swims every day." },
          { en: "Now → Present Continuous: I’m writing · she’s sitting · we’re having lunch.", ru: "Сейчас → Present Continuous: I’m writing · she’s sitting · we’re having lunch.", uz: "Hozir → Present Continuous: I’m writing · she’s sitting · we’re having lunch." },
          { en: "Weather now: It’s raining today. Weather in general: It rains a lot here in spring.", ru: "Погода сейчас: It’s raining today. Погода вообще: It rains a lot here in spring.", uz: "Hozirgi ob-havo: It’s raining today. Umuman ob-havo: It rains a lot here in spring." },
          { en: "No -ing: like, love, want, know → I love it here.", ru: "Без -ing: like, love, want, know → I love it here.", uz: "-ing siz: like, love, want, know → I love it here." },
        ],
        pattern: "every day → I swim · right now → I’m swimming",
      },
      {
        t: "examples",
        items: [
          { en: "Greetings from Bukhara!", tr: { ru: "Привет из Бухары!", uz: "Buxorodan salom!" }, hl: "Greetings from" },
          { en: "We're in Samarkand for a week.", tr: { ru: "Мы в Самарканде на неделю.", uz: "Biz bir haftaga Samarqanddamiz." }, hl: "We're in" },
          { en: "The weather is lovely — it's sunny and hot.", tr: { ru: "Погода чудесная — солнечно и жарко.", uz: "Ob-havo ajoyib — quyoshli va issiq." }, hl: "sunny and hot" },
          {
            en: "It's raining today, so we're in the hotel.", tr: { ru: "Сегодня идёт дождь, поэтому мы в гостинице.", uz: "Bugun yomg‘ir yog‘yapti, shuning uchun mehmonxonadamiz." }, hl: "It's raining",
            note: { en: "Rain now, today → Present Continuous.", ru: "Дождь сейчас, сегодня → Present Continuous.", uz: "Hozir, bugun yog‘ayotgan yomg‘ir → Present Continuous." },
          },
          { en: "Every morning we have breakfast by the pool.", tr: { ru: "Каждое утро мы завтракаем у бассейна.", uz: "Har kuni ertalab hovuz yonida nonushta qilamiz." }, hl: "we have" },
          { en: "We usually go to the beach in the afternoon.", tr: { ru: "Днём мы обычно ходим на пляж.", uz: "Tushdan keyin odatda plyajga boramiz." }, hl: "usually go" },
          {
            en: "Right now I'm sitting in a café.", tr: { ru: "Прямо сейчас я сижу в кафе.", uz: "Ayni paytda men kafeda o‘tiribman." }, hl: "I'm sitting",
            note: { en: "Right now → am / is / are + -ing.", ru: "Right now → am / is / are + -ing.", uz: "Right now → am / is / are + -ing." },
          },
          { en: "My dad is taking photos of the old mosque.", tr: { ru: "Папа фотографирует старую мечеть.", uz: "Dadam eski masjidni suratga olyapti." }, hl: "is taking" },
          { en: "The food is delicious.", tr: { ru: "Еда очень вкусная.", uz: "Taomlar juda mazali." }, hl: "delicious" },
          {
            en: "I love this city!", tr: { ru: "Я обожаю этот город!", uz: "Men bu shaharni juda yaxshi ko‘raman!" }, hl: "love",
            note: { en: "love — no -ing, even now.", ru: "love — без -ing, даже «сейчас».", uz: "love — hatto “hozir” bo‘lsa ham -ing siz." },
          },
          { en: "Wish you were here!", tr: { ru: "Жаль, что тебя здесь нет!", uz: "Qani endi sen ham shu yerda bo‘lsang!" }, hl: "Wish you were here" },
          { en: "See you next week! Love, Anna", tr: { ru: "Увидимся на следующей неделе! Целую, Анна", uz: "Keyingi hafta ko‘rishamiz! Mehr bilan, Anna" }, hl: "See you next week" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "postcard", ipa: "/ˈpəʊstkɑːd/", pos: "noun", def: { en: "a card with a picture; you write on the back and send it by post", ru: "карточка с картинкой; пишут на обороте и отправляют по почте", uz: "rasmli kartochka; orqasiga yozib, pochta orqali yuboriladi" }, tr: { ru: "открытка", uz: "otkritka" }, ex: "I'm writing a postcard to my grandma.", exTr: { ru: "Я пишу открытку бабушке.", uz: "Men buvimga otkritka yozyapman." } },
          { w: "holiday", ipa: "/ˈhɒlədeɪ/", pos: "noun", def: { en: "free time away from school or work, often in another place", ru: "время отдыха от учёбы или работы, часто в другом месте", uz: "o‘qish yoki ishdan bo‘sh vaqt, ko‘pincha boshqa joyda" }, tr: { ru: "отпуск, каникулы", uz: "ta’til" }, ex: "We're on holiday in Turkey.", exTr: { ru: "Мы в отпуске в Турции.", uz: "Biz Turkiyada ta’tildamiz." } },
          { w: "greetings", ipa: "/ˈɡriːtɪŋz/", pos: "noun", def: { en: "a hello; Greetings from… = hello from this place", ru: "приветствие; Greetings from… = привет из…", uz: "salom; Greetings from… = …dan salom" }, tr: { ru: "привет, приветствие", uz: "salom" }, ex: "Greetings from Moscow!", exTr: { ru: "Привет из Москвы!", uz: "Moskvadan salom!" } },
          { w: "weather", ipa: "/ˈweðə/", pos: "noun", def: { en: "sun, rain, wind, hot or cold outside", ru: "солнце, дождь, ветер, жара или холод на улице", uz: "tashqaridagi quyosh, yomg‘ir, shamol, issiq yoki sovuq" }, tr: { ru: "погода", uz: "ob-havo" }, ex: "The weather is cold today.", exTr: { ru: "Сегодня холодная погода.", uz: "Bugun ob-havo sovuq." } },
          { w: "sunny", ipa: "/ˈsʌni/", pos: "adjective", def: { en: "with a lot of sun", ru: "с большим количеством солнца", uz: "quyoshi ko‘p" }, tr: { ru: "солнечный", uz: "quyoshli" }, ex: "It's sunny and warm.", exTr: { ru: "Солнечно и тепло.", uz: "Quyoshli va iliq." } },
          { w: "rainy", ipa: "/ˈreɪni/", pos: "adjective", def: { en: "with a lot of rain", ru: "с дождём, дождливый", uz: "yomg‘irli" }, tr: { ru: "дождливый", uz: "yomg‘irli" }, ex: "It's a rainy day.", exTr: { ru: "Дождливый день.", uz: "Yomg‘irli kun." } },
          { w: "windy", ipa: "/ˈwɪndi/", pos: "adjective", def: { en: "with a lot of wind", ru: "с сильным ветром", uz: "shamoli kuchli" }, tr: { ru: "ветреный", uz: "shamolli" }, ex: "It's very windy on the beach.", exTr: { ru: "На пляже очень ветрено.", uz: "Plyajda shamol juda kuchli." } },
          { w: "beach", ipa: "/biːtʃ/", pos: "noun", def: { en: "the sand next to the sea", ru: "песок у моря", uz: "dengiz bo‘yidagi qum" }, tr: { ru: "пляж", uz: "plyaj" }, ex: "We go to the beach every day.", exTr: { ru: "Мы ходим на пляж каждый день.", uz: "Biz har kuni plyajga boramiz." } },
          { w: "hotel", ipa: "/həʊˈtel/", pos: "noun", def: { en: "a building where you pay to sleep on holiday", ru: "здание, где за плату живут во время поездки", uz: "safarda pul to‘lab yashaydigan bino" }, tr: { ru: "гостиница", uz: "mehmonxona" }, ex: "Our hotel has got a big pool.", exTr: { ru: "В нашей гостинице большой бассейн.", uz: "Mehmonxonamizda katta hovuz bor." } },
          { w: "sightseeing", ipa: "/ˈsaɪtsiːɪŋ/", pos: "noun", def: { en: "visiting famous places in a city", ru: "осмотр известных мест города", uz: "shahardagi mashhur joylarni ko‘rish" }, tr: { ru: "осмотр достопримечательностей", uz: "diqqatga sazovor joylarni ko‘rish" }, ex: "We go sightseeing in the morning.", exTr: { ru: "Утром мы осматриваем достопримечательности.", uz: "Ertalab diqqatga sazovor joylarni ko‘ramiz." } },
          { w: "delicious", ipa: "/dɪˈlɪʃəs/", pos: "adjective", def: { en: "very, very tasty", ru: "очень вкусный", uz: "juda mazali" }, tr: { ru: "очень вкусный", uz: "juda mazali" }, ex: "The plov here is delicious.", exTr: { ru: "Плов здесь очень вкусный.", uz: "Bu yerda palov juda mazali." } },
          { w: "Wish you were here!", ipa: "/ˌwɪʃ juː wə ˈhɪə/", pos: "phrase", def: { en: "I want you to be here with me (a fixed postcard phrase)", ru: "Хочу, чтобы ты был здесь со мной (устойчивая фраза для открыток)", uz: "Sen ham men bilan shu yerda bo‘lishingni xohlayman (otkritkalarda tayyor ibora)" }, tr: { ru: "Жаль, что тебя здесь нет!", uz: "Qani endi sen ham shu yerda bo‘lsang!" }, ex: "The sea is beautiful. Wish you were here!", exTr: { ru: "Море прекрасное. Жаль, что тебя здесь нет!", uz: "Dengiz juda chiroyli. Qani endi sen ham shu yerda bo‘lsang!" } },
        ],
      },
      {
        t: "reading",
        title: "A postcard from London",
        text: "Hi Timur,\nGreetings from London! I'm here with my parents for ten days. The weather isn't great — it's cloudy and it often rains, but we're happy.\nOur hotel is small but very nice. Every morning we have a big English breakfast, and then we go sightseeing. We walk a lot, and in the evening we eat in a different restaurant.\nRight now I'm sitting in a café near the river, and my dad is taking photos of Tower Bridge. Mum is buying presents for everyone!\nWish you were here!\nSee you soon,\nDilnoza",
        tr: {
          ru: "Привет, Тимур! Привет из Лондона! Я здесь с родителями на десять дней. Погода не очень — облачно и часто идёт дождь, но мы счастливы. Наша гостиница маленькая, но очень хорошая. Каждое утро у нас большой английский завтрак, а потом мы осматриваем достопримечательности. Мы много гуляем, а вечером ужинаем в разных ресторанах. Прямо сейчас я сижу в кафе у реки, а папа фотографирует Тауэрский мост. Мама покупает всем подарки! Жаль, что тебя здесь нет! До скорой встречи, Дилноза",
          uz: "Salom, Temur! Londondan salom! Men bu yerda ota-onam bilan o‘n kunga keldim. Ob-havo unchalik yaxshi emas — bulutli va tez-tez yomg‘ir yog‘adi, lekin biz xursandmiz. Mehmonxonamiz kichik, lekin juda yaxshi. Har kuni ertalab katta ingliz nonushtasini qilamiz, keyin diqqatga sazovor joylarni ko‘ramiz. Ko‘p piyoda yuramiz, kechqurun esa har xil restoranlarda ovqatlanamiz. Ayni paytda men daryo yonidagi kafeda o‘tiribman, dadam esa Tauer ko‘prigini suratga olyapti. Oyim hammaga sovg‘a sotib olyapti! Qani endi sen ham shu yerda bo‘lsang! Tez orada ko‘rishguncha, Dilnoza",
        },
        note: {
          en: "Find the two tenses: every morning we have, we go (Present Simple) and right now I’m sitting, my dad is taking (Present Continuous).",
          ru: "Найдите два времени: every morning we have, we go (Present Simple) и right now I’m sitting, my dad is taking (Present Continuous).",
          uz: "Ikki zamonni toping: every morning we have, we go (Present Simple) va right now I’m sitting, my dad is taking (Present Continuous).",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am swim every day.", right: "I swim every day.",
            why: { en: "Every day → Present Simple, no am. Am / is / are go with -ing (I am swimming) or with adjectives (I am happy).", ru: "Every day → Present Simple, без am. Am / is / are ставят с -ing (I am swimming) или с прилагательным (I am happy).", uz: "Every day → Present Simple, am siz. Am / is / are -ing bilan (I am swimming) yoki sifat bilan (I am happy) keladi." },
          },
          {
            wrong: "Now I sit in a café.", right: "Now I'm sitting in a café.",
            why: { en: "In Russian one form (сижу) can mean “now” and “every day”. In English, an action happening now needs am / is / are + -ing.", ru: "В русском одна форма «сижу» значит и «сейчас», и «обычно». В английском действие прямо сейчас — am / is / are + -ing.", uz: "O‘zbek tilida “o‘tiraman” va “o‘tiribman” farq qiladi — ingliz tilida ham shunday: hozirgi harakat uchun am / is / are + -ing kerak." },
          },
          {
            wrong: "I'm loving this city.", right: "I love this city.",
            why: { en: "Love, like, want and know are not usually used with -ing.", ru: "Love, like, want и know обычно не употребляются с -ing.", uz: "Love, like, want va know odatda -ing bilan ishlatilmaydi." },
          },
          {
            wrong: "Weather is very good.", right: "The weather is very good.",
            why: { en: "Say the weather — with the article the. There are no articles in Russian and Uzbek, so it is easy to forget.", ru: "Говорят the weather — с артиклем the. В русском артиклей нет, поэтому его легко забыть.", uz: "the weather deyiladi — the artikli bilan. O‘zbek tilida artikl yo‘q, shuning uchun uni unutish oson." },
          },
          {
            wrong: "It is rain today.", right: "It's raining today.",
            why: { en: "Rain is a verb here. Rain now → It's raining. (It rains = it rains often, in general.)", ru: "Здесь rain — глагол. Дождь сейчас → It's raining. (It rains — дождь бывает вообще, часто.)", uz: "Bu yerda rain — fe’l. Hozir yog‘ayotgan yomg‘ir → It's raining. (It rains — umuman, tez-tez yog‘adi.)" },
          },
          {
            wrong: "Wish you are here!", right: "Wish you were here!",
            why: { en: "This is a fixed phrase. Learn it as it is: Wish you were here!", ru: "Это устойчивая фраза. Учите её как есть: Wish you were here!", uz: "Bu tayyor ibora. Uni qanday bo‘lsa, shunday yodlang: Wish you were here!" },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e1", kind: "mc", instr: CHOOSE,
          prompt: "Right now we ___ on the beach.",
          options: ["lie", "are lying", "lies"], answer: 1,
          wrong: {
            0: { en: "Right now → am / is / are + -ing.", ru: "Right now → am / is / are + -ing.", uz: "Right now → am / is / are + -ing." },
            2: { en: "lies is for he / she / it, and right now needs -ing.", ru: "lies — для he / she / it, а right now требует -ing.", uz: "lies — he / she / it uchun, right now esa -ing talab qiladi." },
          },
          hint: { en: "Right now = at this moment.", ru: "Right now = в этот момент.", uz: "Right now = shu daqiqada." },
          why: { en: "An action at this moment: we are lying (lie → lying: ie → y).", ru: "Действие в этот момент: we are lying (lie → lying: ie → y).", uz: "Shu daqiqadagi harakat: we are lying (lie → lying: ie → y)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e2", kind: "mc", instr: CHOOSE,
          prompt: "Every day we ___ in the sea.",
          options: ["swim", "are swimming", "swims"], answer: 0,
          wrong: {
            1: { en: "Every day → Present Simple, not -ing.", ru: "Every day → Present Simple, без -ing.", uz: "Every day → Present Simple, -ing siz." },
            2: { en: "With we there is no -s.", ru: "С we окончание -s не нужно.", uz: "we bilan -s qo‘shilmaydi." },
          },
          hint: { en: "Every day = a routine.", ru: "Every day = привычное действие.", uz: "Every day = odatiy harakat." },
          why: { en: "Things we do every day → Present Simple: we swim.", ru: "То, что делаем каждый день, → Present Simple: we swim.", uz: "Har kuni qiladigan ishlar → Present Simple: we swim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Look! My brother ___ (eat) a big ice cream.",
          answer: ["is eating", "'s eating"],
          tr: { ru: "Смотри! Мой брат ест большое мороженое.", uz: "Qara! Ukam katta muzqaymoq yeyapti." },
          hint: { en: "Look! = it is happening now.", ru: "Look! = это происходит сейчас.", uz: "Look! = bu hozir bo‘lyapti." },
          why: { en: "Look! shows an action now: My brother is eating a big ice cream.", ru: "Look! показывает действие сейчас: My brother is eating a big ice cream.", uz: "Look! hozirgi harakatni ko‘rsatadi: My brother is eating a big ice cream." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e4", kind: "fill", instr: FILL_VERB,
          prompt: "We usually ___ (visit) a museum in the morning.",
          answer: ["visit"],
          tr: { ru: "Утром мы обычно ходим в музей.", uz: "Ertalab odatda muzeyga boramiz." },
          hint: { en: "usually → Present Simple; we → no -s.", ru: "usually → Present Simple; we → без -s.", uz: "usually → Present Simple; we → -s siz." },
          why: { en: "usually is a routine word: We usually visit a museum.", ru: "usually — слово-подсказка привычки: We usually visit a museum.", uz: "usually — odat belgisi: We usually visit a museum." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e5", kind: "match",
          instr: { en: "Match the weather word with its meaning.", ru: "Соедините слово о погоде с его значением.", uz: "Ob-havo so‘zini ma’nosi bilan moslang." },
          pairs: [
            { en: "sunny", m: { en: "a lot of sun", ru: "солнечно", uz: "quyoshli" } },
            { en: "rainy", m: { en: "a lot of rain", ru: "дождливо", uz: "yomg‘irli" } },
            { en: "windy", m: { en: "a lot of wind", ru: "ветрено", uz: "shamolli" } },
            { en: "cloudy", m: { en: "grey sky, no sun", ru: "облачно, пасмурно", uz: "bulutli" } },
            { en: "hot", m: { en: "very warm", ru: "жарко", uz: "issiq" } },
          ],
          hint: { en: "sun → sunny, rain → rainy, wind → windy, cloud → cloudy.", ru: "sun → sunny, rain → rainy, wind → windy, cloud → cloudy.", uz: "sun → sunny, rain → rainy, wind → windy, cloud → cloudy." },
          why: { en: "Many weather adjectives are noun + -y: sunny, rainy, windy, cloudy.", ru: "Многие прилагательные о погоде — это существительное + -y: sunny, rainy, windy, cloudy.", uz: "Ko‘p ob-havo sifatlari ot + -y: sunny, rainy, windy, cloudy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e6", kind: "order", instr: ORDER,
          words: ["Wish", "you", "were", "here!"],
          tr: { ru: "Жаль, что тебя здесь нет!", uz: "Qani endi sen ham shu yerda bo‘lsang!" },
          hint: { en: "The fixed postcard phrase.", ru: "Устойчивая фраза для открыток.", uz: "Otkritkalardagi tayyor ibora." },
          why: { en: "Wish you were here! — learn it as one piece.", ru: "Wish you were here! — учите целиком.", uz: "Wish you were here! — butunligicha yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e7", kind: "fix", instr: FIX,
          sentence: "Right now my sister is buy postcards.", at: 5, answer: ["buying"],
          hint: { en: "is + verb + -ing.", ru: "is + глагол + -ing.", uz: "is + fe’l + -ing." },
          why: { en: "Present Continuous needs -ing: my sister is buying postcards.", ru: "Present Continuous требует -ing: my sister is buying postcards.", uz: "Present Continuous -ing talab qiladi: my sister is buying postcards." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e8", kind: "fix", instr: FIX,
          sentence: "The whether is hot and sunny.", at: 1, answer: ["weather"],
          hint: { en: "Check the spelling: sun, rain, wind…", ru: "Проверьте написание: солнце, дождь, ветер…", uz: "Imlosini tekshiring: quyosh, yomg‘ir, shamol…" },
          why: { en: "weather = sun, rain, wind. whether sounds the same but is a different word (= ли / -mi).", ru: "weather — погода. whether звучит так же, но это другое слово («ли»).", uz: "weather — ob-havo. whether xuddi shunday eshitiladi, lekin boshqa so‘z (“-mi”)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e9", kind: "mc",
          instr: { en: "Read Dilnoza’s postcard and choose the correct answer.", ru: "Прочитайте открытку Дилнозы и выберите правильный ответ.", uz: "Dilnozaning otkritkasini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What is the weather like in London?",
          options: ["cloudy and rainy", "hot and sunny", "cold and snowy"], answer: 0,
          hint: { en: "Look at the first paragraph.", ru: "Посмотрите на первый абзац.", uz: "Birinchi xatboshiga qarang." },
          why: { en: "She writes: it's cloudy and it often rains.", ru: "Она пишет: it's cloudy and it often rains — облачно и часто идёт дождь.", uz: "U yozadi: it's cloudy and it often rains — bulutli va tez-tez yomg‘ir yog‘adi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e10", kind: "multi",
          instr: { en: "Read Dilnoza’s postcard. What is happening right now?", ru: "Прочитайте открытку Дилнозы. Что происходит прямо сейчас?", uz: "Dilnozaning otkritkasini o‘qing. Ayni paytda nima bo‘lyapti?" },
          prompt: "Choose all the things happening right now.",
          options: ["Dilnoza is sitting in a café.", "Her dad is taking photos.", "They are having breakfast.", "Her mum is buying presents."], answer: [0, 1, 3],
          hint: { en: "Look at the paragraph with Right now.", ru: "Посмотрите на абзац с Right now.", uz: "Right now bor xatboshiga qarang." },
          why: { en: "Right now: Dilnoza is sitting in a café, her dad is taking photos, her mum is buying presents. Breakfast is every morning, not now.", ru: "Сейчас: Дилноза сидит в кафе, папа фотографирует, мама покупает подарки. Завтрак — каждое утро, а не сейчас.", uz: "Hozir: Dilnoza kafeda o‘tiribdi, dadasi suratga olyapti, oyisi sovg‘a sotib olyapti. Nonushta — har kuni ertalab, hozir emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e11", kind: "mc",
          instr: { en: "Read Dilnoza’s postcard and choose the correct answer.", ru: "Прочитайте открытку Дилнозы и выберите правильный ответ.", uz: "Dilnozaning otkritkasini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What do they do every morning?",
          options: ["They have a big breakfast and go sightseeing.", "They swim in the river.", "They buy presents."], answer: 0,
          hint: { en: "Find “Every morning”.", ru: "Найдите «Every morning».", uz: "“Every morning” ni toping." },
          why: { en: "Every morning we have a big English breakfast, and then we go sightseeing.", ru: "Every morning we have a big English breakfast, and then we go sightseeing — завтрак, потом осмотр города.", uz: "Every morning we have a big English breakfast, and then we go sightseeing — nonushta, keyin shaharni ko‘rish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e12", kind: "listen", instr: LISTEN,
          say: "Hi Grandma! We're in Bukhara. It's very hot here. Right now we're having lunch in an old tea house.",
          prompt: "What are they doing now?",
          options: ["having lunch", "swimming", "shopping"], answer: 0,
          hint: { en: "Listen for “Right now”.", ru: "Слушайте после «Right now».", uz: "“Right now” dan keyin tinglang." },
          why: { en: "Right now we're having lunch in an old tea house.", ru: "Right now we're having lunch — сейчас они обедают в старой чайхане.", uz: "Right now we're having lunch — hozir ular eski choyxonada tushlik qilyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e13", kind: "listen", instr: LISTEN,
          say: "The weather is terrible. It's cold and windy, and it's raining again!",
          prompt: "What's the weather like?",
          options: ["cold, windy and rainy", "hot and sunny", "cold but sunny"], answer: 0,
          wrong: { 2: { en: "Listen again: is there any sun?", ru: "Послушайте ещё раз: есть ли солнце?", uz: "Yana tinglang: quyosh bormi?" } },
          hint: { en: "Three weather words.", ru: "Три слова о погоде.", uz: "Ob-havo haqida uchta so‘z." },
          why: { en: "It's cold and windy, and it's raining — terrible weather.", ru: "It's cold and windy, and it's raining — холодно, ветрено и идёт дождь.", uz: "It's cold and windy, and it's raining — sovuq, shamolli va yomg‘ir yog‘yapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e14", kind: "dict", instr: DICT,
          say: "We go sightseeing every morning.",
          answer: ["We go sightseeing every morning.", "Every morning we go sightseeing."],
          hint: { en: "Five words. sightseeing is one word.", ru: "Пять слов. sightseeing пишется слитно.", uz: "Besh so‘z. sightseeing qo‘shib yoziladi." },
          why: { en: "We go sightseeing every morning. — Present Simple for a holiday routine.", ru: "We go sightseeing every morning. — Present Simple для привычек в отпуске.", uz: "We go sightseeing every morning. — ta’tildagi odatlar uchun Present Simple." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e15", kind: "fill",
          instr: { en: "Write one word about the weather.", ru: "Впишите одно слово о погоде.", uz: "Ob-havo haqida bitta so‘z yozing." },
          prompt: "Take an umbrella — it's ___ today!",
          answer: ["raining", "rainy", "wet"],
          tr: { ru: "Возьми зонт — сегодня дождь!", uz: "Soyabon ol — bugun yomg‘ir yog‘yapti!" },
          hint: { en: "Why do you need an umbrella?", ru: "Зачем нужен зонт?", uz: "Soyabon nima uchun kerak?" },
          why: { en: "An umbrella is for rain: it's raining (now) or it's rainy.", ru: "Зонт нужен от дождя: it's raining (сейчас) или it's rainy.", uz: "Soyabon yomg‘ir uchun: it's raining (hozir) yoki it's rainy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-postcard-e16", kind: "order", instr: ORDER,
          words: ["My", "dad", "takes", "a", "lot", "of", "photos."],
          tr: { ru: "Мой папа делает много фотографий.", uz: "Dadam ko‘p suratga oladi." },
          hint: { en: "Subject + verb (-s) + a lot of + noun.", ru: "Подлежащее + глагол (-s) + a lot of + существительное.", uz: "Ega + fe’l (-s) + a lot of + ot." },
          why: { en: "A holiday habit in the Present Simple: My dad takes a lot of photos.", ru: "Привычка в отпуске — Present Simple: My dad takes a lot of photos.", uz: "Ta’tildagi odat — Present Simple: My dad takes a lot of photos." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Notice: every day → Present Simple, right now → -ing.",
          ru: "Послушайте и повторите. Обратите внимание: every day → Present Simple, right now → -ing.",
          uz: "Tinglang va takrorlang. E’tibor bering: every day → Present Simple, right now → -ing.",
        },
        lines: [
          { voice: "f", text: "Greetings from Samarkand!", tr: { ru: "Привет из Самарканда!", uz: "Samarqanddan salom!" } },
          { voice: "m", text: "The weather is lovely. It's sunny and warm.", tr: { ru: "Погода чудесная. Солнечно и тепло.", uz: "Ob-havo ajoyib. Quyoshli va iliq." } },
          { voice: "f2", text: "Every day we visit a museum or a mosque.", tr: { ru: "Каждый день мы ходим в музей или мечеть.", uz: "Har kuni muzey yoki masjidga boramiz." } },
          { voice: "m2", text: "Right now I'm drinking green tea in the square.", tr: { ru: "Прямо сейчас я пью зелёный чай на площади.", uz: "Ayni paytda maydonda ko‘k choy ichyapman." } },
          { voice: "f", text: "Wish you were here!", tr: { ru: "Жаль, что тебя здесь нет!", uz: "Qani endi sen ham shu yerda bo‘lsang!" } },
        ],
      },
      {
        t: "write", min: 40,
        prompt: {
          en: "You are on holiday. Write a postcard to a friend (40–60 words). Say where you are, what the weather is like, what you do every day and what you are doing right now. End with Wish you were here!",
          ru: "Вы в отпуске. Напишите открытку другу (40–60 слов). Расскажите, где вы, какая погода, что вы делаете каждый день и что делаете прямо сейчас. Закончите фразой Wish you were here!",
          uz: "Siz ta’tildasiz. Do‘stingizga otkritka yozing (40–60 so‘z). Qayerdaligingiz, ob-havo qandayligi, har kuni nima qilishingiz va ayni paytda nima qilayotganingizni yozing. Wish you were here! bilan tugating.",
        },
        tips: [
          { en: "Every day / usually → Present Simple: we swim, we eat.", ru: "Every day / usually → Present Simple: we swim, we eat.", uz: "Every day / usually → Present Simple: we swim, we eat." },
          { en: "Right now → am / is / are + -ing: I’m sitting, Mum is reading.", ru: "Right now → am / is / are + -ing: I’m sitting, Mum is reading.", uz: "Right now → am / is / are + -ing: I’m sitting, Mum is reading." },
          { en: "Keep it short: a postcard has no long paragraphs.", ru: "Пишите коротко: в открытке нет длинных абзацев.", uz: "Qisqa yozing: otkritkada uzun xatboshilar bo‘lmaydi." },
        ],
        model: "Hi Olga, greetings from Antalya! We're here for a week. The weather is great — it's sunny and hot every day. Every morning we swim in the sea, and in the afternoon we go to the old town. The food is delicious! Right now I'm lying on the beach and my sister is reading a book. Wish you were here! Love, Madina",
        modelTr: {
          ru: "Привет, Ольга, привет из Антальи! Мы здесь на неделю. Погода отличная — каждый день солнечно и жарко. Каждое утро мы плаваем в море, а днём ходим в старый город. Еда очень вкусная! Прямо сейчас я лежу на пляже, а моя сестра читает книгу. Жаль, что тебя здесь нет! Целую, Мадина",
          uz: "Salom Olga, Antaliyadan salom! Biz bu yerda bir haftaga keldik. Ob-havo zo‘r — har kuni quyoshli va issiq. Har kuni ertalab dengizda suzamiz, tushdan keyin esa eski shaharga boramiz. Taomlar juda mazali! Ayni paytda men plyajda yotibman, singlim esa kitob o‘qiyapti. Qani endi sen ham shu yerda bo‘lsang! Mehr bilan, Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a1-postcard-q1", kind: "mc", instr: CHOOSE,
        prompt: "Look! Dad ___ a photo of the sea.",
        options: ["takes", "is taking", "take"], answer: 1,
        hint: { en: "Look! = now.", ru: "Look! = сейчас.", uz: "Look! = hozir." },
        why: { en: "An action now → is taking.", ru: "Действие сейчас → is taking.", uz: "Hozirgi harakat → is taking." },
      },
      {
        id: "a1-postcard-q2", kind: "mc", instr: CHOOSE,
        prompt: "We ___ dinner at eight every evening.",
        options: ["have", "are having", "has"], answer: 0,
        hint: { en: "every evening = routine.", ru: "every evening = привычка.", uz: "every evening = odat." },
        why: { en: "Every evening → Present Simple: we have dinner.", ru: "Every evening → Present Simple: we have dinner.", uz: "Every evening → Present Simple: we have dinner." },
      },
      {
        id: "a1-postcard-q3", kind: "fix", instr: FIX,
        sentence: "Wish you are here!", at: 2, answer: ["were"],
        hint: { en: "A fixed phrase — don’t change it.", ru: "Устойчивая фраза — её не меняют.", uz: "Tayyor ibora — o‘zgartirilmaydi." },
        why: { en: "The postcard phrase is Wish you were here!", ru: "Фраза для открыток — Wish you were here!", uz: "Otkritkadagi ibora — Wish you were here!" },
      },
      {
        id: "a1-postcard-q4", kind: "fill",
        instr: { en: "Write the missing word.", ru: "Впишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
        prompt: "___ from Tashkent! The weather is lovely.",
        answer: ["Greetings", "Hello", "Hi"],
        tr: { ru: "Привет из Ташкента! Погода чудесная.", uz: "Toshkentdan salom! Ob-havo ajoyib." },
        hint: { en: "A postcard often starts “… from + place!”", ru: "Открытка часто начинается «… from + место!»", uz: "Otkritka ko‘pincha “… from + joy!” bilan boshlanadi." },
        why: { en: "Greetings from Tashkent! = Hello from Tashkent!", ru: "Greetings from Tashkent! — Привет из Ташкента!", uz: "Greetings from Tashkent! — Toshkentdan salom!" },
      },
      {
        id: "a1-postcard-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I love this city!", "I'm loving this city!", "It's raining today.", "It is rain today."], answer: [0, 2],
        hint: { en: "love — no -ing; rain now — -ing.", ru: "love — без -ing; дождь сейчас — с -ing.", uz: "love — -ing siz; hozirgi yomg‘ir — -ing bilan." },
        why: { en: "I love this city (no -ing with love) and It's raining today (rain now).", ru: "I love this city (с love без -ing) и It's raining today (дождь сейчас).", uz: "I love this city (love bilan -ing yo‘q) va It's raining today (hozirgi yomg‘ir)." },
      },
    ],
  },
  {
    id: "a1-my-day-write", level: "a1", unit: "a1-u14", title: "Writing: my day and my family",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a longer text (70–90 words) about your family and your day, in paragraphs, with first, then, after that, finally and with and, but, because.",
      ru: "Вы сможете написать более длинный текст (70–90 слов) о своей семье и своём дне — по абзацам, со словами first, then, after that, finally и and, but, because.",
      uz: "Siz oilangiz va kuningiz haqida uzunroq matn (70–90 so‘z) yoza olasiz — xatboshilarga bo‘lib, first, then, after that, finally hamda and, but, because so‘zlari bilan.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "First, then, after that, finally", ru: "First, then, after that, finally", uz: "First, then, after that, finally" },
        body: {
          en: "When you write about your day, sequence words show the order of your actions. First = the first action. Then and After that = the next action. Finally = the last action. Put them at the start of a sentence. Write a comma after First, After that and Finally; after Then the comma is not needed. Don’t use a sequence word in every sentence — two or three in a paragraph is enough. Be careful: Finally is not the same as At last. At last means “after a long, long wait” (I waited two hours. At last the bus came!).",
          ru: "Когда вы пишете о своём дне, слова-связки показывают порядок действий. First — первое действие. Then и After that — следующее. Finally — последнее. Ставьте их в начале предложения. После First, After that и Finally пишут запятую; после Then она не обязательна. Не ставьте такое слово в каждое предложение — двух-трёх на абзац достаточно. Осторожно: Finally — не то же самое, что At last. At last значит «наконец-то, после долгого ожидания» (I waited two hours. At last the bus came!).",
          uz: "Kuningiz haqida yozganda bog‘lovchi so‘zlar harakatlar tartibini ko‘rsatadi. First — birinchi harakat. Then va After that — keyingi harakat. Finally — oxirgi harakat. Ularni gap boshiga qo‘ying. First, After that va Finally dan keyin vergul qo‘yiladi; Then dan keyin shart emas. Bunday so‘zni har bir gapga qo‘ymang — bir xatboshida ikki-uchta yetarli. Ehtiyot bo‘ling: Finally va At last bir xil emas. At last “uzoq kutishdan keyin, nihoyat” degani (I waited two hours. At last the bus came!).",
        },
        rules: [
          { en: "First, … → Then … → After that, … → Finally, …", ru: "First, … → Then … → After that, … → Finally, …", uz: "First, … → Then … → After that, … → Finally, …" },
          { en: "Finally = the last thing in a list. At last = after a long wait.", ru: "Finally — последнее в списке. At last — наконец-то, после долгого ожидания.", uz: "Finally — ro‘yxatdagi oxirgi narsa. At last — uzoq kutishdan keyin, nihoyat." },
          { en: "Not in every sentence: two or three sequence words per paragraph.", ru: "Не в каждом предложении: два-три слова-связки на абзац.", uz: "Har bir gapda emas: bir xatboshiga ikki-uchta bog‘lovchi so‘z." },
        ],
        pattern: "First, I get up. Then I have breakfast. After that, I go to school. Finally, I come home.",
      },
      {
        t: "explain",
        head: { en: "and, but, because — and paragraphs", ru: "and, but, because — и абзацы", uz: "and, but, because — va xatboshilar" },
        body: {
          en: "Join short sentences to make your writing better. and adds a similar idea: My father is a driver and my mother is a teacher. but shows a different or opposite idea: I like school, but I don’t like Mondays. because gives a reason (it answers Why?): I go to bed early because I get up at six. Don’t write a sentence with only because: “Because I am tired.” is not a full sentence. Then organise your text in paragraphs. Paragraph 1: you and your family. Paragraph 2: your day (morning → afternoon). Paragraph 3: your evening and a feeling (I love…, I like… because…). Start each paragraph on a new line.",
          ru: "Соединяйте короткие предложения — текст станет лучше. and добавляет похожую мысль: My father is a driver and my mother is a teacher. but показывает другую или противоположную мысль: I like school, but I don’t like Mondays. because называет причину (отвечает на вопрос Why?): I go to bed early because I get up at six. Не пишите предложение только с because: «Because I am tired.» — неполное предложение. Затем разделите текст на абзацы. Абзац 1: вы и ваша семья. Абзац 2: ваш день (утро → день). Абзац 3: вечер и ваши чувства (I love…, I like… because…). Каждый абзац — с новой строки.",
          uz: "Qisqa gaplarni bog‘lang — matningiz yaxshiroq bo‘ladi. and o‘xshash fikr qo‘shadi: My father is a driver and my mother is a teacher. but boshqa yoki qarama-qarshi fikrni ko‘rsatadi: I like school, but I don’t like Mondays. because sababni bildiradi (Why? savoliga javob): I go to bed early because I get up at six. Faqat because bilan gap yozmang: “Because I am tired.” — to‘liq gap emas. Keyin matnni xatboshilarga bo‘ling. 1-xatbosh: siz va oilangiz. 2-xatbosh: kuningiz (ertalab → tushdan keyin). 3-xatbosh: kechqurun va his-tuyg‘ularingiz (I love…, I like… because…). Har bir xatbosh yangi qatordan boshlanadi.",
        },
        rules: [
          { en: "and = plus · but = a different idea · because = the reason (Why?).", ru: "and — «и», добавление · but — «но», другая мысль · because — «потому что», причина.", uz: "and — “va”, qo‘shish · but — “lekin”, boshqa fikr · because — “chunki”, sabab." },
          { en: "Because needs two parts: I’m happy because it’s Friday.", ru: "С because нужны две части: I’m happy because it’s Friday.", uz: "because bilan ikki qism kerak: I’m happy because it’s Friday." },
          { en: "Say “There are five people in my family”, not “My family is consist of…”.", ru: "Говорите «There are five people in my family», а не «My family is consist of…».", uz: "“There are five people in my family” deng, “My family is consist of…” emas." },
          { en: "Plan: ¶1 family → ¶2 my day → ¶3 evening + feeling.", ru: "План: ¶1 семья → ¶2 мой день → ¶3 вечер + чувства.", uz: "Reja: ¶1 oila → ¶2 kunim → ¶3 kechqurun + his-tuyg‘u." },
        ],
        pattern: "idea + and / but / because + idea",
      },
      {
        t: "examples",
        items: [
          { en: "There are four people in my family.", tr: { ru: "В моей семье четыре человека.", uz: "Oilamizda to‘rt kishi bor." }, hl: "There are four people" },
          { en: "My father is a driver and my mother is a nurse.", tr: { ru: "Мой папа водитель, а мама медсестра.", uz: "Dadam haydovchi, oyim esa hamshira." }, hl: "and" },
          { en: "I've got an older brother, but I haven't got a sister.", tr: { ru: "У меня есть старший брат, но нет сестры.", uz: "Mening akam bor, lekin opam yo‘q." }, hl: "but" },
          {
            en: "First, I wash my face and get dressed.", tr: { ru: "Сначала я умываюсь и одеваюсь.", uz: "Avval yuzimni yuvaman va kiyinaman." }, hl: "First,",
            note: { en: "Comma after First.", ru: "После First — запятая.", uz: "First dan keyin vergul." },
          },
          { en: "Then I have breakfast with my family.", tr: { ru: "Потом я завтракаю с семьёй.", uz: "Keyin oilam bilan nonushta qilaman." }, hl: "Then" },
          { en: "After that, I take the bus to school.", tr: { ru: "После этого я еду в школу на автобусе.", uz: "Shundan keyin avtobusda maktabga boraman." }, hl: "After that," },
          {
            en: "Finally, I go to bed at ten.", tr: { ru: "И наконец, в десять я ложусь спать.", uz: "Va nihoyat, soat o‘nda uxlashga yotaman." }, hl: "Finally,",
            note: { en: "The last action of the day — Finally, not At last.", ru: "Последнее действие дня — Finally, а не At last.", uz: "Kunning oxirgi harakati — At last emas, Finally." },
          },
          { en: "I like Sundays because I can sleep late.", tr: { ru: "Я люблю воскресенья, потому что можно поспать подольше.", uz: "Yakshanbani yaxshi ko‘raman, chunki kech turishim mumkin." }, hl: "because" },
          { en: "My grandmother lives with us and she cooks delicious plov.", tr: { ru: "Бабушка живёт с нами и готовит вкусный плов.", uz: "Buvim biz bilan yashaydi va mazali palov pishiradi." }, hl: "lives with us" },
          { en: "In the evening we have dinner together.", tr: { ru: "Вечером мы ужинаем вместе.", uz: "Kechqurun birga kechki ovqat qilamiz." }, hl: "together" },
          { en: "I'm always tired on Mondays because I've got seven lessons.", tr: { ru: "По понедельникам я всегда устаю, потому что у меня семь уроков.", uz: "Dushanba kunlari doim charchayman, chunki yettita darsim bor." }, hl: "because I've got seven lessons" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "first", ipa: "/fɜːst/", pos: "adverb", def: { en: "before all the other actions", ru: "раньше всех других действий", uz: "boshqa barcha harakatlardan oldin" }, tr: { ru: "сначала", uz: "avval" }, ex: "First, I make my bed.", exTr: { ru: "Сначала я заправляю кровать.", uz: "Avval o‘rnimni yig‘ishtiraman." } },
          { w: "then", ipa: "/ðen/", pos: "adverb", def: { en: "next, after this", ru: "дальше, после этого", uz: "keyin, shundan so‘ng" }, tr: { ru: "потом", uz: "keyin" }, ex: "Then I brush my teeth.", exTr: { ru: "Потом я чищу зубы.", uz: "Keyin tishimni yuvaman." } },
          { w: "after that", ipa: "/ˌɑːftə ˈðæt/", pos: "phrase", def: { en: "next, after the last thing", ru: "после этого, затем", uz: "shundan keyin" }, tr: { ru: "после этого", uz: "shundan keyin" }, ex: "After that, I walk to school.", exTr: { ru: "После этого я иду в школу пешком.", uz: "Shundan keyin maktabga piyoda boraman." } },
          { w: "finally", ipa: "/ˈfaɪnəli/", pos: "adverb", def: { en: "as the last thing", ru: "в последнюю очередь, в конце", uz: "eng oxirida" }, tr: { ru: "в конце, наконец", uz: "nihoyat, oxirida" }, ex: "Finally, I read a book and go to sleep.", exTr: { ru: "В конце я читаю книгу и засыпаю.", uz: "Oxirida kitob o‘qiyman va uxlayman." } },
          { w: "because", ipa: "/bɪˈkɒz/", pos: "conjunction", def: { en: "for this reason; it answers Why?", ru: "по этой причине; отвечает на вопрос Why?", uz: "shu sababli; Why? savoliga javob beradi" }, tr: { ru: "потому что", uz: "chunki" }, ex: "I'm happy because it's my birthday.", exTr: { ru: "Я рад, потому что у меня день рождения.", uz: "Xursandman, chunki bugun tug‘ilgan kunim." } },
          { w: "but", ipa: "/bʌt/", pos: "conjunction", def: { en: "joins two different or opposite ideas", ru: "соединяет две разные или противоположные мысли", uz: "ikki xil yoki qarama-qarshi fikrni bog‘laydi" }, tr: { ru: "но", uz: "lekin" }, ex: "Our flat is small, but it's very cosy.", exTr: { ru: "Наша квартира маленькая, но очень уютная.", uz: "Kvartiramiz kichik, lekin juda shinam." } },
          { w: "paragraph", ipa: "/ˈpærəɡrɑːf/", pos: "noun", def: { en: "a group of sentences about one idea, on a new line", ru: "группа предложений об одной мысли, с новой строки", uz: "bitta fikr haqidagi gaplar guruhi, yangi qatordan" }, tr: { ru: "абзац", uz: "xatbosh" }, ex: "Write three short paragraphs.", exTr: { ru: "Напишите три коротких абзаца.", uz: "Uchta qisqa xatbosh yozing." } },
          { w: "routine", ipa: "/ruːˈtiːn/", pos: "noun", def: { en: "the things you do every day in the same order", ru: "то, что вы делаете каждый день в одном порядке", uz: "har kuni bir xil tartibda qiladigan ishlaringiz" }, tr: { ru: "распорядок дня", uz: "kun tartibi" }, ex: "My morning routine is very short.", exTr: { ru: "Мой утренний распорядок очень короткий.", uz: "Ertalabki kun tartibim juda qisqa." } },
          { w: "older", ipa: "/ˈəʊldə/", pos: "adjective", def: { en: "born before you", ru: "родившийся раньше вас", uz: "sizdan oldin tug‘ilgan" }, tr: { ru: "старший", uz: "katta (aka, opa)" }, ex: "I've got an older sister.", exTr: { ru: "У меня есть старшая сестра.", uz: "Mening opam bor." } },
          { w: "younger", ipa: "/ˈjʌŋɡə/", pos: "adjective", def: { en: "born after you", ru: "родившийся позже вас", uz: "sizdan keyin tug‘ilgan" }, tr: { ru: "младший", uz: "kichik (uka, singil)" }, ex: "My younger brother is six.", exTr: { ru: "Моему младшему брату шесть лет.", uz: "Ukam olti yoshda." } },
          { w: "together", ipa: "/təˈɡeðə/", pos: "adverb", def: { en: "with each other", ru: "друг с другом, все вместе", uz: "bir-biri bilan, hammasi birga" }, tr: { ru: "вместе", uz: "birga" }, ex: "We watch films together.", exTr: { ru: "Мы смотрим фильмы вместе.", uz: "Biz birga film ko‘ramiz." } },
          { w: "busy", ipa: "/ˈbɪzi/", pos: "adjective", def: { en: "with a lot to do", ru: "с большим количеством дел", uz: "ishi ko‘p" }, tr: { ru: "занятой", uz: "band" }, ex: "My mother is very busy on weekdays.", exTr: { ru: "Мама очень занята в будни.", uz: "Oyim ish kunlari juda band." } },
        ],
      },
      {
        t: "reading",
        title: "My day and my family — by Aziz",
        text: "My name is Aziz and I live in Tashkent with my family. There are five people in my family: my parents, my older sister Nilufar, my younger brother Bobur and me. My father is a driver and my mother is a teacher.\nOn weekdays I get up at half past six. First, I wash my face and get dressed. Then I have breakfast with my family. After that, I take the bus to school. Lessons start at eight and finish at two. Finally, I come home, have lunch and do my homework.\nIn the evening we have dinner together. My mother cooks, and Bobur and I wash the dishes. I like evenings because we talk and laugh a lot. I want to watch TV, but I usually go to bed at ten.",
        tr: {
          ru: "Меня зовут Азиз, я живу в Ташкенте со своей семьёй. В моей семье пять человек: родители, моя старшая сестра Нилуфар, мой младший брат Бобур и я. Мой папа — водитель, а мама — учительница. В будни я встаю в половине седьмого. Сначала я умываюсь и одеваюсь. Потом завтракаю с семьёй. После этого еду в школу на автобусе. Уроки начинаются в восемь и заканчиваются в два. В конце я прихожу домой, обедаю и делаю уроки. Вечером мы ужинаем вместе. Мама готовит, а мы с Бобуром моем посуду. Я люблю вечера, потому что мы много разговариваем и смеёмся. Мне хочется посмотреть телевизор, но обычно я ложусь спать в десять.",
          uz: "Mening ismim Aziz, men oilam bilan Toshkentda yashayman. Oilamizda besh kishi bor: ota-onam, opam Nilufar, ukam Bobur va men. Dadam haydovchi, oyim esa o‘qituvchi. Ish kunlari soat olti yarimda turaman. Avval yuzimni yuvaman va kiyinaman. Keyin oilam bilan nonushta qilaman. Shundan keyin avtobusda maktabga boraman. Darslar soat sakkizda boshlanib, ikkida tugaydi. Oxirida uyga kelaman, tushlik qilaman va uy vazifamni bajaraman. Kechqurun birga kechki ovqat qilamiz. Oyim ovqat pishiradi, Bobur ikkalamiz idish yuvamiz. Kechqurunlarni yaxshi ko‘raman, chunki ko‘p gaplashamiz va kulamiz. Televizor ko‘rgim keladi, lekin odatda soat o‘nda uxlashga yotaman.",
        },
        note: {
          en: "Three paragraphs: 1) family, 2) the day in order (First, Then, After that, Finally), 3) the evening and a feeling with because and but.",
          ru: "Три абзаца: 1) семья, 2) день по порядку (First, Then, After that, Finally), 3) вечер и чувства с because и but.",
          uz: "Uchta xatbosh: 1) oila, 2) kun tartib bilan (First, Then, After that, Finally), 3) kechqurun va his-tuyg‘ular, because va but bilan.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My family is consist of five people.", right: "There are five people in my family.",
            why: { en: "This is a translation of «Моя семья состоит из…» / «Oilam … dan iborat». The easy, natural English is There are five people in my family.", ru: "Это перевод фразы «Моя семья состоит из…». Простой и естественный английский вариант — There are five people in my family.", uz: "Bu “Oilam … dan iborat” ning tarjimasi. Oddiy va tabiiy inglizcha variant — There are five people in my family." },
          },
          {
            wrong: "At last, I go to bed at ten.", right: "Finally, I go to bed at ten.",
            why: { en: "At last = after a long wait (наконец-то / nihoyat, uzoq kutishdan keyin). For the last thing in your routine, use Finally.", ru: "At last — «наконец-то», после долгого ожидания. Для последнего действия в распорядке дня — Finally.", uz: "At last — “nihoyat”, uzoq kutishdan keyin. Kun tartibidagi oxirgi harakat uchun Finally ishlatiladi." },
          },
          {
            wrong: "Because I am tired.", right: "I go to bed early because I am tired.",
            why: { en: "because joins two ideas. A sentence with only the reason is not complete.", ru: "because соединяет две мысли. Предложение только с причиной — неполное.", uz: "because ikki fikrni bog‘laydi. Faqat sababdan iborat gap — to‘liq emas." },
          },
          {
            wrong: "My sister she is a doctor.", right: "My sister is a doctor.",
            why: { en: "Don’t repeat the subject: My sister = she. Use one or the other.", ru: "Не повторяйте подлежащее: My sister = she. Нужно что-то одно.", uz: "Egani takrorlamang: My sister = she. Faqat bittasi kerak." },
          },
          {
            wrong: "I have got older sister.", right: "I have got an older sister.",
            why: { en: "One person or thing → a / an. Before a vowel sound (older) use an.", ru: "Один человек или предмет → a / an. Перед гласным звуком (older) — an.", uz: "Bitta shaxs yoki narsa → a / an. Unli tovush oldidan (older) an ishlatiladi." },
          },
          {
            wrong: "My younger brother go to school.", right: "My younger brother goes to school.",
            why: { en: "In a long text it is easy to forget -s. Check every he / she / it verb at the end.", ru: "В длинном тексте легко забыть -s. В конце проверьте каждый глагол после he / she / it.", uz: "Uzun matnda -s ni unutish oson. Oxirida he / she / it dan keyingi har bir fe’lni tekshiring." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e1", kind: "mc", instr: CHOOSE,
          prompt: "The last thing in your day: “___, I go to bed at ten.”",
          options: ["Finally", "First", "At last"], answer: 0,
          wrong: {
            1: { en: "First is for the first action, not the last.", ru: "First — для первого действия, а не последнего.", uz: "First — birinchi harakat uchun, oxirgisi uchun emas." },
            2: { en: "At last = after a long wait. In a routine, use Finally.", ru: "At last — «наконец-то» после долгого ожидания. В распорядке дня — Finally.", uz: "At last — uzoq kutishdan keyin “nihoyat”. Kun tartibida Finally." },
          },
          hint: { en: "The last action in a list.", ru: "Последнее действие в списке.", uz: "Ro‘yxatdagi oxirgi harakat." },
          why: { en: "Finally introduces the last action: Finally, I go to bed at ten.", ru: "Finally вводит последнее действие: Finally, I go to bed at ten.", uz: "Finally oxirgi harakatni boshlaydi: Finally, I go to bed at ten." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e2", kind: "match",
          instr: { en: "Match the word with what it does in a text.", ru: "Соедините слово с его ролью в тексте.", uz: "So‘zni matndagi vazifasi bilan moslang." },
          pairs: [
            { en: "and", m: { en: "adds a similar idea", ru: "добавляет похожую мысль", uz: "o‘xshash fikr qo‘shadi" } },
            { en: "but", m: { en: "shows a different idea", ru: "показывает другую, противоположную мысль", uz: "boshqa, qarama-qarshi fikrni ko‘rsatadi" } },
            { en: "because", m: { en: "gives the reason", ru: "называет причину", uz: "sababni bildiradi" } },
            { en: "First,", m: { en: "starts the list of actions", ru: "начинает список действий", uz: "harakatlar ro‘yxatini boshlaydi" } },
            { en: "Finally,", m: { en: "shows the last action", ru: "показывает последнее действие", uz: "oxirgi harakatni ko‘rsatadi" } },
          ],
          hint: { en: "Think: plus, different, why?, start, end.", ru: "Подумайте: плюс, другое, почему?, начало, конец.", uz: "O‘ylang: qo‘shish, boshqa, nega?, boshlanish, oxir." },
          why: { en: "and = plus · but = different · because = why · First = start · Finally = end.", ru: "and — плюс · but — другое · because — почему · First — начало · Finally — конец.", uz: "and — qo‘shish · but — boshqa · because — nega · First — boshlanish · Finally — oxir." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e3", kind: "fill",
          instr: { en: "Write and, but or because.", ru: "Впишите and, but или because.", uz: "and, but yoki because ni yozing." },
          prompt: "I don't go to school on Sunday ___ it's my day off.",
          answer: ["because"],
          tr: { ru: "В воскресенье я не хожу в школу, потому что это мой выходной.", uz: "Yakshanba kuni maktabga bormayman, chunki bu dam olish kunim." },
          hint: { en: "The second part is the reason.", ru: "Вторая часть — причина.", uz: "Ikkinchi qism — sabab." },
          why: { en: "“It’s my day off” is the reason → because.", ru: "«Это мой выходной» — причина → because.", uz: "“Bu dam olish kunim” — sabab → because." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e4", kind: "mc",
          instr: { en: "Choose and, but or because.", ru: "Выберите and, but или because.", uz: "and, but yoki because ni tanlang." },
          prompt: "Our flat is small, ___ we love it.",
          options: ["and", "but", "because"], answer: 1,
          wrong: {
            0: { en: "small and we love it — the ideas are opposite here, so use but.", ru: "Маленькая — и при этом любим: мысли противоположные, нужно but.", uz: "Kichik — lekin yaxshi ko‘ramiz: fikrlar qarama-qarshi, but kerak." },
            2: { en: "“We love it” is not the reason why the flat is small.", ru: "«Мы её любим» — не причина того, что квартира маленькая.", uz: "“Biz uni yaxshi ko‘ramiz” — kvartira kichikligining sababi emas." },
          },
          hint: { en: "small (−) … love (+): opposite ideas.", ru: "small (−) … love (+): противоположные мысли.", uz: "small (−) … love (+): qarama-qarshi fikrlar." },
          why: { en: "A minus and a plus → but: Our flat is small, but we love it.", ru: "Минус и плюс → but: Our flat is small, but we love it.", uz: "Minus va plyus → but: Our flat is small, but we love it." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e5", kind: "order", instr: ORDER,
          words: ["First,", "I", "wash", "my", "face."],
          tr: { ru: "Сначала я умываюсь.", uz: "Avval yuzimni yuvaman." },
          hint: { en: "The word with the comma starts the sentence.", ru: "Слово с запятой начинает предложение.", uz: "Vergulli so‘z gapni boshlaydi." },
          why: { en: "Sequence word + comma + subject + verb: First, I wash my face.", ru: "Слово-связка + запятая + подлежащее + глагол: First, I wash my face.", uz: "Bog‘lovchi so‘z + vergul + ega + fe’l: First, I wash my face." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e6", kind: "order", instr: ORDER,
          words: ["After", "that,", "I", "take", "the", "bus", "to", "school."],
          tr: { ru: "После этого я еду в школу на автобусе.", uz: "Shundan keyin avtobusda maktabga boraman." },
          hint: { en: "Start with After that,", ru: "Начните с After that,", uz: "After that, bilan boshlang." },
          why: { en: "After that, + subject + verb + the bus + to school.", ru: "After that, + подлежащее + глагол + the bus + to school.", uz: "After that, + ega + fe’l + the bus + to school." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e7", kind: "fix", instr: FIX,
          sentence: "My younger sister go to school by bus.", at: 3, answer: ["goes"],
          hint: { en: "My younger sister = she.", ru: "My younger sister = she.", uz: "My younger sister = she." },
          why: { en: "she → goes (go + es).", ru: "she → goes (go + es).", uz: "she → goes (go + es)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e8", kind: "fix", instr: FIX,
          sentence: "I have got a older brother.", at: 3, answer: ["an"],
          hint: { en: "older starts with a vowel sound.", ru: "older начинается с гласного звука.", uz: "older unli tovush bilan boshlanadi." },
          why: { en: "Before a vowel sound we use an: an older brother.", ru: "Перед гласным звуком — an: an older brother.", uz: "Unli tovush oldidan an: an older brother." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e9", kind: "mc",
          instr: { en: "Read Aziz’s text and choose the correct answer.", ru: "Прочитайте текст Азиза и выберите правильный ответ.", uz: "Azizning matnini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How many people are there in Aziz's family?",
          options: ["five", "four", "six"], answer: 0,
          hint: { en: "Look at the first paragraph.", ru: "Посмотрите на первый абзац.", uz: "Birinchi xatboshiga qarang." },
          why: { en: "There are five people in my family: parents (2) + Nilufar + Bobur + Aziz.", ru: "There are five people in my family: родители (2) + Нилуфар + Бобур + Азиз.", uz: "There are five people in my family: ota-ona (2) + Nilufar + Bobur + Aziz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e10", kind: "mc",
          instr: { en: "Read Aziz’s text and choose the correct answer.", ru: "Прочитайте текст Азиза и выберите правильный ответ.", uz: "Azizning matnini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Aziz do after breakfast?",
          options: ["He takes the bus to school.", "He does his homework.", "He washes the dishes."], answer: 0,
          hint: { en: "Find After that.", ru: "Найдите After that.", uz: "After that ni toping." },
          why: { en: "Then I have breakfast… After that, I take the bus to school.", ru: "Then I have breakfast… After that, I take the bus to school — после завтрака он едет в школу.", uz: "Then I have breakfast… After that, I take the bus to school — nonushtadan keyin maktabga boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e11", kind: "multi",
          instr: { en: "Read Aziz’s text. Which sentences are true?", ru: "Прочитайте текст Азиза. Какие предложения верны?", uz: "Azizning matnini o‘qing. Qaysi gaplar to‘g‘ri?" },
          prompt: "Choose all the true sentences.",
          options: ["Aziz's mother is a teacher.", "Aziz has got an older brother.", "Aziz and Bobur wash the dishes.", "Aziz usually goes to bed at eleven."], answer: [0, 2],
          hint: { en: "Check the family paragraph and the evening paragraph.", ru: "Проверьте абзацы о семье и о вечере.", uz: "Oila va kechqurun haqidagi xatboshilarni tekshiring." },
          why: { en: "His mother is a teacher; he and Bobur wash the dishes. He has got an older SISTER, and he goes to bed at ten.", ru: "Мама — учительница; Азиз и Бобур моют посуду. У него старшая СЕСТРА, а спать он ложится в десять.", uz: "Oyisi — o‘qituvchi; Aziz va Bobur idish yuvadi. Uning OPASI bor, uxlashga esa soat o‘nda yotadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e12", kind: "mc",
          instr: { en: "Look at the plan of Aziz’s text.", ru: "Посмотрите на план текста Азиза.", uz: "Azizning matni rejasiga qarang." },
          prompt: "What is the second paragraph about?",
          options: ["his weekday routine", "his family members", "his favourite TV programme"], answer: 0,
          hint: { en: "It has First, Then, After that and Finally.", ru: "В нём есть First, Then, After that и Finally.", uz: "Unda First, Then, After that va Finally bor." },
          why: { en: "Paragraph 2 describes his weekday in order, from getting up to homework.", ru: "Абзац 2 описывает его будний день по порядку — от подъёма до уроков.", uz: "2-xatbosh uning ish kunini tartib bilan tasvirlaydi — turishdan uy vazifasigacha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e13", kind: "listen", instr: LISTEN,
          say: "First, I feed the cat. Then I have a cup of tea. After that, I go to work.",
          prompt: "What does she do first?",
          options: ["She feeds the cat.", "She has a cup of tea.", "She goes to work."], answer: 0,
          wrong: { 1: { en: "Tea comes second — after Then.", ru: "Чай — второе действие, после Then.", uz: "Choy — ikkinchi harakat, Then dan keyin." } },
          hint: { en: "Listen for First.", ru: "Слушайте после First.", uz: "First dan keyin tinglang." },
          why: { en: "First, I feed the cat. Then tea, after that work.", ru: "First, I feed the cat — сначала кормит кошку, потом чай, потом работа.", uz: "First, I feed the cat — avval mushukni boqadi, keyin choy, keyin ish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e14", kind: "dict", instr: DICT,
          say: "Then I have breakfast with my family.",
          answer: ["Then I have breakfast with my family."],
          hint: { en: "Seven words. It starts with Then.", ru: "Семь слов. Начинается с Then.", uz: "Yetti so‘z. Then bilan boshlanadi." },
          why: { en: "Then I have breakfast with my family. — have breakfast, no article.", ru: "Then I have breakfast with my family. — have breakfast, без артикля.", uz: "Then I have breakfast with my family. — have breakfast, artiklsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e15", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct and complete?",
          options: ["I like Sundays because I can sleep late.", "Because I like Sundays.", "There are three people in my family.", "My family is consist of three people."], answer: [0, 2],
          hint: { en: "because needs two parts; remember There are…", ru: "because нужны две части; вспомните There are…", uz: "because ga ikki qism kerak; There are… ni eslang." },
          why: { en: "Sentence 2 has only the reason, and sentence 4 is a translation mistake. The natural sentences are 1 and 3.", ru: "Во втором предложении только причина, а четвёртое — ошибка перевода. Правильные — 1 и 3.", uz: "Ikkinchi gapda faqat sabab bor, to‘rtinchisi — tarjima xatosi. To‘g‘rilari — 1 va 3." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-my-day-write-e16", kind: "fill",
          instr: { en: "Read Aziz’s text and write one word.", ru: "Прочитайте текст Азиза и впишите одно слово.", uz: "Azizning matnini o‘qing va bitta so‘z yozing." },
          prompt: "Bobur is Aziz's ___ brother.",
          answer: ["younger"],
          tr: { ru: "Бобур — младший брат Азиза.", uz: "Bobur — Azizning ukasi." },
          hint: { en: "Older or younger?", ru: "Старший или младший?", uz: "Katta yoki kichik?" },
          why: { en: "Aziz writes: my younger brother Bobur.", ru: "Азиз пишет: my younger brother Bobur — младший брат.", uz: "Aziz yozadi: my younger brother Bobur — ukam." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then tell your own morning in the same order.",
          ru: "Послушайте и повторите. Затем расскажите о своём утре в том же порядке.",
          uz: "Tinglang va takrorlang. Keyin o‘z ertalabingizni xuddi shu tartibda gapirib bering.",
        },
        lines: [
          { voice: "m", text: "First, I get up and open the window.", tr: { ru: "Сначала я встаю и открываю окно.", uz: "Avval turaman va derazani ochaman." } },
          { voice: "f", text: "Then I have breakfast with my family.", tr: { ru: "Потом я завтракаю с семьёй.", uz: "Keyin oilam bilan nonushta qilaman." } },
          { voice: "m2", text: "After that, I walk to school with my friend.", tr: { ru: "После этого я иду в школу с другом.", uz: "Shundan keyin do‘stim bilan maktabga piyoda boraman." } },
          { voice: "f2", text: "Finally, I come home at three because lessons finish at half past two.", tr: { ru: "В конце я прихожу домой в три, потому что уроки заканчиваются в половине третьего.", uz: "Oxirida soat uchda uyga kelaman, chunki darslar ikki yarimda tugaydi." } },
        ],
      },
      {
        t: "write", min: 70,
        prompt: {
          en: "Write about your family and your day (70–90 words) in three paragraphs: 1) your family, 2) your day — use First, Then, After that, Finally, 3) your evening and how you feel — use and, but and because.",
          ru: "Напишите о своей семье и своём дне (70–90 слов) в трёх абзацах: 1) ваша семья, 2) ваш день — используйте First, Then, After that, Finally, 3) ваш вечер и ваши чувства — используйте and, but и because.",
          uz: "Oilangiz va kuningiz haqida uchta xatboshida yozing (70–90 so‘z): 1) oilangiz, 2) kuningiz — First, Then, After that, Finally dan foydalaning, 3) kechqurun va his-tuyg‘ularingiz — and, but va because dan foydalaning.",
        },
        tips: [
          { en: "Start with: There are … people in my family.", ru: "Начните с: There are … people in my family.", uz: "Shunday boshlang: There are … people in my family." },
          { en: "Comma after First, After that and Finally.", ru: "Запятая после First, After that и Finally.", uz: "First, After that va Finally dan keyin vergul." },
          { en: "At the end, check every he / she verb for -s.", ru: "В конце проверьте -s у каждого глагола после he / she.", uz: "Oxirida he / she dan keyingi har bir fe’lda -s borligini tekshiring." },
        ],
        model: "There are four people in my family: my parents, my younger sister Laylo and me. My father works in a bank and my mother is a doctor. On weekdays I get up at seven. First, I take a shower and get dressed. Then I have breakfast. After that, I walk to school with Laylo. Finally, I come home at three and do my homework. In the evening we have dinner together. I like evenings because my father tells funny stories, but I go to bed early because I'm tired.",
        modelTr: {
          ru: "В моей семье четыре человека: родители, моя младшая сестра Лайло и я. Папа работает в банке, а мама — врач. В будни я встаю в семь. Сначала я принимаю душ и одеваюсь. Потом завтракаю. После этого иду в школу пешком с Лайло. В конце я прихожу домой в три и делаю уроки. Вечером мы ужинаем вместе. Я люблю вечера, потому что папа рассказывает смешные истории, но ложусь спать рано, потому что устаю.",
          uz: "Oilamizda to‘rt kishi bor: ota-onam, singlim Laylo va men. Dadam bankda ishlaydi, oyim esa shifokor. Ish kunlari soat yettida turaman. Avval dush qabul qilaman va kiyinaman. Keyin nonushta qilaman. Shundan keyin Laylo bilan maktabga piyoda boraman. Oxirida soat uchda uyga kelaman va uy vazifamni bajaraman. Kechqurun birga kechki ovqat qilamiz. Kechqurunlarni yaxshi ko‘raman, chunki dadam kulgili hikoyalar aytib beradi, lekin erta uxlayman, chunki charchayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-my-day-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which word starts the list of your morning actions?",
        options: ["First", "Finally", "But"], answer: 0,
        hint: { en: "The beginning.", ru: "Начало.", uz: "Boshlanish." },
        why: { en: "First, … starts the list; Finally, … ends it.", ru: "First, … начинает список; Finally, … заканчивает его.", uz: "First, … ro‘yxatni boshlaydi; Finally, … tugatadi." },
      },
      {
        id: "a1-my-day-write-q2", kind: "mc",
        instr: { en: "Choose and, but or because.", ru: "Выберите and, but или because.", uz: "and, but yoki because ni tanlang." },
        prompt: "I'm very happy today ___ it's my birthday.",
        options: ["and", "but", "because"], answer: 2,
        wrong: {
          1: { en: "There is no opposite idea here.", ru: "Здесь нет противоположной мысли.", uz: "Bu yerda qarama-qarshi fikr yo‘q." },
        },
        hint: { en: "Why are you happy?", ru: "Почему вы счастливы?", uz: "Nega xursandsiz?" },
        why: { en: "“It’s my birthday” is the reason → because.", ru: "«У меня день рождения» — причина → because.", uz: "“Tug‘ilgan kunim” — sabab → because." },
      },
      {
        id: "a1-my-day-write-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["There are six people in my family.", "My family is consist of six people.", "In my family is six people."], answer: 0,
        hint: { en: "There are + number + people…", ru: "There are + число + people…", uz: "There are + son + people…" },
        why: { en: "The natural way: There are six people in my family.", ru: "Естественный вариант: There are six people in my family.", uz: "Tabiiy variant: There are six people in my family." },
      },
      {
        id: "a1-my-day-write-q4", kind: "fix", instr: FIX,
        sentence: "My younger brother watch cartoons every evening.", at: 3, answer: ["watches"],
        hint: { en: "My younger brother = he.", ru: "My younger brother = he.", uz: "My younger brother = he." },
        why: { en: "he → watches (after -ch we add -es).", ru: "he → watches (после -ch добавляем -es).", uz: "he → watches (-ch dan keyin -es qo‘shiladi)." },
      },
      {
        id: "a1-my-day-write-q5", kind: "order", instr: ORDER,
        words: ["Finally,", "I", "do", "my", "homework."],
        tr: { ru: "В конце я делаю уроки.", uz: "Oxirida uy vazifamni bajaraman." },
        hint: { en: "Start with the word with a comma.", ru: "Начните со слова с запятой.", uz: "Vergulli so‘zdan boshlang." },
        why: { en: "Finally, + subject + verb: Finally, I do my homework.", ru: "Finally, + подлежащее + глагол: Finally, I do my homework.", uz: "Finally, + ega + fe’l: Finally, I do my homework." },
      },
    ],
  },
  {
    id: "a1-word-order", level: "a1", unit: "a1-u14", title: "Word order in sentences",
    mins: 20, skills: ["grammar", "writing"],
    goal: {
      en: "You will be able to put English words in the right order: subject – verb – object, place before time, adverbs of frequency, adjectives before nouns and questions.",
      ru: "Вы сможете ставить английские слова в правильном порядке: подлежащее – глагол – дополнение, место перед временем, наречия частотности, прилагательные перед существительными и вопросы.",
      uz: "Siz ingliz so‘zlarini to‘g‘ri tartibda qo‘ya olasiz: ega – fe’l – to‘ldiruvchi, joy vaqtdan oldin, takrorlanish ravishlari, sifat otdan oldin va so‘roq gaplar.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "English has a fixed order: S – V – O", ru: "В английском порядок слов твёрдый: S – V – O", uz: "Ingliz tilida so‘z tartibi qat’iy: S – V – O" },
        body: {
          en: "In Russian you can say «Я люблю английский» or «Английский я люблю» — the meaning is the same. In Uzbek the verb usually comes at the end: «Men ingliz tilini yaxshi ko‘raman». English is different: the order is fixed, and the order shows the meaning. A normal sentence is Subject (who?) + Verb (what do they do?) + Object (what? whom?) + Place (where?) + Time (when?). So: I like English — not “I English like”. Every sentence needs a subject, even for the weather and time: It is cold. It is five o’clock. Adjectives come before the noun: a big house, a red car.",
          ru: "По-русски можно сказать «Я люблю английский» или «Английский я люблю» — смысл тот же. По-узбекски глагол обычно в конце: «Men ingliz tilini yaxshi ko‘raman». В английском всё иначе: порядок твёрдый, и именно порядок показывает смысл. Обычное предложение: Подлежащее (кто?) + Глагол (что делает?) + Дополнение (что? кого?) + Место (где?) + Время (когда?). Поэтому: I like English, а не «I English like». В каждом предложении нужно подлежащее — даже о погоде и времени: It is cold. It is five o’clock. Прилагательное стоит перед существительным: a big house, a red car.",
          uz: "Rus tilida so‘zlar o‘rnini almashtirsa ham, ma’no deyarli o‘zgarmaydi. O‘zbek tilida fe’l odatda oxirida keladi: «Men ingliz tilini yaxshi ko‘raman». Ingliz tili boshqacha: tartib qat’iy va ma’noni aynan tartib ko‘rsatadi. Oddiy gap: Ega (kim?) + Fe’l (nima qiladi?) + To‘ldiruvchi (nimani? kimni?) + Joy (qayerda?) + Vaqt (qachon?). Shuning uchun: I like English, “I English like” emas. Har bir gapda ega bo‘lishi shart — hatto ob-havo va vaqt haqida ham: It is cold. It is five o’clock. Sifat otdan oldin keladi: a big house, a red car.",
        },
        rules: [
          { en: "Subject + Verb + Object: Aziz reads books. (NOT Aziz books reads.)", ru: "Подлежащее + Глагол + Дополнение: Aziz reads books. (НЕ Aziz books reads.)", uz: "Ega + Fe’l + To‘ldiruvchi: Aziz reads books. (Aziz books reads — XATO.)" },
          { en: "Place before time: I go to school every day. We meet in the park on Sundays.", ru: "Место перед временем: I go to school every day. We meet in the park on Sundays.", uz: "Joy vaqtdan oldin: I go to school every day. We meet in the park on Sundays." },
          { en: "Nothing between the verb and its object: I like football very much (NOT I like very much football).", ru: "Между глаголом и дополнением ничего не ставят: I like football very much (НЕ I like very much football).", uz: "Fe’l va to‘ldiruvchi orasiga hech narsa qo‘yilmaydi: I like football very much (I like very much football — XATO)." },
          { en: "Always a subject: It is hot. (NOT Is hot.) · Adjective + noun: a new phone.", ru: "Подлежащее всегда есть: It is hot. (НЕ Is hot.) · Прилагательное + существительное: a new phone.", uz: "Ega doim bor: It is hot. (Is hot — XATO.) · Sifat + ot: a new phone." },
        ],
        pattern: "Subject + Verb + Object + Place + Time → Aziz reads books in the park every evening.",
      },
      {
        t: "explain",
        head: { en: "Adverbs of frequency and questions", ru: "Наречия частотности и вопросы", uz: "Takrorlanish ravishlari va so‘roq gaplar" },
        body: {
          en: "Adverbs of frequency (always, usually, often, sometimes, never) go before the main verb but after be: She always drinks tea. She is always happy. In questions the order changes. Put the helping verb (do / does / is / are / can) before the subject: Do you like tea? Is she a doctor? Can you swim? With a question word, it comes first: Question word + helping verb + subject + verb. Where do you live? What time does the lesson start? Don’t ask “Where you live?” — in English the question needs do / does.",
          ru: "Наречия частотности (always, usually, often, sometimes, never) стоят перед основным глаголом, но после be: She always drinks tea. She is always happy. В вопросах порядок меняется. Вспомогательный глагол (do / does / is / are / can) ставится перед подлежащим: Do you like tea? Is she a doctor? Can you swim? Если есть вопросительное слово, оно идёт первым: Вопросительное слово + вспомогательный глагол + подлежащее + глагол. Where do you live? What time does the lesson start? Не спрашивайте «Where you live?» — в английском вопросе нужен do / does.",
          uz: "Takrorlanish ravishlari (always, usually, often, sometimes, never) asosiy fe’ldan oldin, lekin be dan keyin keladi: She always drinks tea. She is always happy. So‘roq gapda tartib o‘zgaradi. Yordamchi fe’l (do / does / is / are / can) egadan oldin qo‘yiladi: Do you like tea? Is she a doctor? Can you swim? So‘roq so‘zi bo‘lsa, u birinchi keladi: So‘roq so‘zi + yordamchi fe’l + ega + fe’l. Where do you live? What time does the lesson start? “Where you live?” deb so‘ramang — ingliz tilidagi savolga do / does kerak.",
        },
        rules: [
          { en: "Adverb before the main verb: I usually walk. · After be: I am usually late.", ru: "Наречие перед основным глаголом: I usually walk. · После be: I am usually late.", uz: "Ravish asosiy fe’ldan oldin: I usually walk. · be dan keyin: I am usually late." },
          { en: "Yes/no question: Helping verb + subject + verb? → Does he work here?", ru: "Общий вопрос: Вспомогательный глагол + подлежащее + глагол? → Does he work here?", uz: "Ha/yo‘q savoli: Yordamchi fe’l + ega + fe’l? → Does he work here?" },
          { en: "Wh- question: Question word + helping verb + subject + verb? → Where does he work?", ru: "Специальный вопрос: Вопросительное слово + вспомогательный глагол + подлежащее + глагол? → Where does he work?", uz: "Maxsus savol: So‘roq so‘zi + yordamchi fe’l + ega + fe’l? → Where does he work?" },
          { en: "After does: the verb has no -s → Does she live…? (NOT Does she lives…?)", ru: "После does глагол без -s → Does she live…? (НЕ Does she lives…?)", uz: "does dan keyin fe’l -s siz → Does she live…? (Does she lives…? — XATO)" },
        ],
        pattern: "(Question word) + do / does / is / can + subject + verb … ?",
      },
      {
        t: "examples",
        items: [
          {
            en: "I like English.", tr: { ru: "Я люблю английский.", uz: "Men ingliz tilini yaxshi ko‘raman." }, hl: "like English",
            note: { en: "The verb comes right after the subject — not at the end.", ru: "Глагол стоит сразу после подлежащего, а не в конце.", uz: "Fe’l egadan keyin darhol keladi, oxirida emas." },
          },
          { en: "Madina speaks English very well.", tr: { ru: "Мадина очень хорошо говорит по-английски.", uz: "Madina inglizcha juda yaxshi gapiradi." }, hl: "speaks English very well" },
          {
            en: "I go to school every day.", tr: { ru: "Я хожу в школу каждый день.", uz: "Men har kuni maktabga boraman." }, hl: "to school every day",
            note: { en: "Place (to school), then time (every day).", ru: "Сначала место (to school), потом время (every day).", uz: "Avval joy (to school), keyin vaqt (every day)." },
          },
          { en: "We meet in the park on Sundays.", tr: { ru: "По воскресеньям мы встречаемся в парке.", uz: "Yakshanba kunlari parkda uchrashamiz." }, hl: "in the park on Sundays" },
          { en: "My uncle has got a new car.", tr: { ru: "У моего дяди новая машина.", uz: "Amakimning yangi mashinasi bor." }, hl: "a new car" },
          { en: "It is very cold today.", tr: { ru: "Сегодня очень холодно.", uz: "Bugun juda sovuq." }, hl: "It is" },
          { en: "She always drinks green tea.", tr: { ru: "Она всегда пьёт зелёный чай.", uz: "U doim ko‘k choy ichadi." }, hl: "always drinks" },
          { en: "He is often late.", tr: { ru: "Он часто опаздывает.", uz: "U tez-tez kechikadi." }, hl: "is often" },
          { en: "Do you like football?", tr: { ru: "Ты любишь футбол?", uz: "Sen futbolni yaxshi ko‘rasanmi?" }, hl: "Do you like" },
          {
            en: "Where do you live?", tr: { ru: "Где ты живёшь?", uz: "Qayerda yashaysan?" }, hl: "Where do you live",
            note: { en: "Question word + do + subject + verb.", ru: "Вопросительное слово + do + подлежащее + глагол.", uz: "So‘roq so‘zi + do + ega + fe’l." },
          },
          { en: "What time does the film start?", tr: { ru: "Во сколько начинается фильм?", uz: "Film soat nechada boshlanadi?" }, hl: "does the film start" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "sentence", ipa: "/ˈsentəns/", pos: "noun", def: { en: "a group of words with a subject and a verb", ru: "группа слов с подлежащим и глаголом", uz: "egasi va fe’li bor so‘zlar guruhi" }, tr: { ru: "предложение", uz: "gap" }, ex: "Write a sentence about your family.", exTr: { ru: "Напишите предложение о своей семье.", uz: "Oilangiz haqida bitta gap yozing." } },
          { w: "word order", ipa: "/ˈwɜːd ˌɔːdə/", pos: "noun", def: { en: "the order of the words in a sentence", ru: "порядок слов в предложении", uz: "gapdagi so‘zlar tartibi" }, tr: { ru: "порядок слов", uz: "so‘z tartibi" }, ex: "English word order is fixed.", exTr: { ru: "Порядок слов в английском твёрдый.", uz: "Ingliz tilida so‘z tartibi qat’iy." } },
          { w: "subject", ipa: "/ˈsʌbdʒɪkt/", pos: "noun", def: { en: "the person or thing that does the action (who?)", ru: "тот, кто совершает действие (кто?)", uz: "harakatni bajaruvchi (kim?)" }, tr: { ru: "подлежащее", uz: "ega" }, ex: "In “Tom plays chess”, Tom is the subject.", exTr: { ru: "В «Tom plays chess» подлежащее — Tom.", uz: "“Tom plays chess” gapida ega — Tom." } },
          { w: "verb", ipa: "/vɜːb/", pos: "noun", def: { en: "an action word: go, read, like", ru: "слово-действие: go, read, like", uz: "harakat so‘zi: go, read, like" }, tr: { ru: "глагол", uz: "fe’l" }, ex: "“Play” is a verb.", exTr: { ru: "«Play» — глагол.", uz: "“Play” — fe’l." } },
          { w: "object", ipa: "/ˈɒbdʒɪkt/", pos: "noun", def: { en: "the person or thing after the verb (what? whom?)", ru: "то, что стоит после глагола (что? кого?)", uz: "fe’ldan keyingi narsa yoki shaxs (nimani? kimni?)" }, tr: { ru: "дополнение", uz: "to‘ldiruvchi" }, ex: "In “I like tea”, tea is the object.", exTr: { ru: "В «I like tea» дополнение — tea.", uz: "“I like tea” gapida to‘ldiruvchi — tea." } },
          { w: "adjective", ipa: "/ˈædʒɪktɪv/", pos: "noun", def: { en: "a word that describes a noun: big, red, new", ru: "слово, описывающее существительное: big, red, new", uz: "otni tasvirlovchi so‘z: big, red, new" }, tr: { ru: "прилагательное", uz: "sifat" }, ex: "“Beautiful” is an adjective.", exTr: { ru: "«Beautiful» — прилагательное.", uz: "“Beautiful” — sifat." } },
          { w: "noun", ipa: "/naʊn/", pos: "noun", def: { en: "a word for a person, place or thing: mother, city, book", ru: "слово, называющее человека, место или предмет: mother, city, book", uz: "shaxs, joy yoki narsa nomi: mother, city, book" }, tr: { ru: "существительное", uz: "ot" }, ex: "“City” is a noun.", exTr: { ru: "«City» — существительное.", uz: "“City” — ot." } },
          { w: "question word", ipa: "/ˈkwestʃən ˌwɜːd/", pos: "noun", def: { en: "what, where, when, who, why, how", ru: "what, where, when, who, why, how", uz: "what, where, when, who, why, how" }, tr: { ru: "вопросительное слово", uz: "so‘roq so‘zi" }, ex: "“Where” is a question word.", exTr: { ru: "«Where» — вопросительное слово.", uz: "“Where” — so‘roq so‘zi." } },
          { w: "place", ipa: "/pleɪs/", pos: "noun", def: { en: "where something happens: at home, in the park", ru: "где что-то происходит: at home, in the park", uz: "biror narsa qayerda bo‘lishi: at home, in the park" }, tr: { ru: "место", uz: "joy" }, ex: "Put the place before the time.", exTr: { ru: "Ставьте место перед временем.", uz: "Joyni vaqtdan oldin qo‘ying." } },
          { w: "very much", ipa: "/ˌveri ˈmʌtʃ/", pos: "phrase", def: { en: "a lot; it goes after the object: I like it very much", ru: "очень; ставится после дополнения: I like it very much", uz: "juda; to‘ldiruvchidan keyin keladi: I like it very much" }, tr: { ru: "очень (сильно)", uz: "juda (ham)" }, ex: "I love my grandmother very much.", exTr: { ru: "Я очень люблю бабушку.", uz: "Men buvimni juda yaxshi ko‘raman." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Miss Anna, is this sentence correct? “I football every day play.”", tr: { ru: "Мисс Анна, это предложение правильное? «I football every day play.»", uz: "Anna opa, bu gap to‘g‘rimi? “I football every day play.”" } },
          { who: "Anna", voice: "f", text: "Not quite. In English the verb comes right after the subject: I play football.", tr: { ru: "Не совсем. В английском глагол идёт сразу после подлежащего: I play football.", uz: "Unchalik emas. Ingliz tilida fe’l egadan keyin darhol keladi: I play football." } },
          { who: "Timur", voice: "m", text: "I play football every day?", tr: { ru: "I play football every day?", uz: "I play football every day?" } },
          { who: "Anna", voice: "f", text: "Perfect! Subject, verb, object — and the time at the end.", tr: { ru: "Отлично! Подлежащее, глагол, дополнение — и время в конце.", uz: "Zo‘r! Ega, fe’l, to‘ldiruvchi — vaqt esa oxirida." } },
          { who: "Timur", voice: "m", text: "And with a place? I play football in the park every day.", tr: { ru: "А с местом? I play football in the park every day.", uz: "Joy bilan-chi? I play football in the park every day." } },
          { who: "Anna", voice: "f", text: "Yes! First the place, then the time. Well done, Timur.", tr: { ru: "Да! Сначала место, потом время. Молодец, Тимур.", uz: "Ha! Avval joy, keyin vaqt. Barakalla, Temur." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I English like.", right: "I like English.",
            why: { en: "In Uzbek the verb is at the end (ingliz tilini yaxshi ko‘raman). In English the verb comes right after the subject.", ru: "В узбекском глагол в конце, а в английском — сразу после подлежащего: I like English.", uz: "O‘zbek tilida fe’l oxirida (ingliz tilini yaxshi ko‘raman). Ingliz tilida fe’l egadan keyin darhol keladi." },
          },
          {
            wrong: "I go every day to school.", right: "I go to school every day.",
            why: { en: "Place comes before time: to school (place) → every day (time).", ru: "Место перед временем: to school (место) → every day (время).", uz: "Joy vaqtdan oldin: to school (joy) → every day (vaqt)." },
          },
          {
            wrong: "I like very much football.", right: "I like football very much.",
            why: { en: "Don’t put words between the verb and the object. Very much goes after the object.", ru: "Не ставьте слова между глаголом и дополнением. Very much идёт после дополнения.", uz: "Fe’l va to‘ldiruvchi orasiga so‘z qo‘ymang. Very much to‘ldiruvchidan keyin keladi." },
          },
          {
            wrong: "She speaks very well English.", right: "She speaks English very well.",
            why: { en: "The same rule: verb + object, then how (very well).", ru: "То же правило: глагол + дополнение, потом «как» (very well).", uz: "Xuddi shu qoida: fe’l + to‘ldiruvchi, keyin “qanday” (very well)." },
          },
          {
            wrong: "Where you live?", right: "Where do you live?",
            why: { en: "In Russian and Uzbek a question can have the same order as a statement. In English, add do / does after the question word.", ru: "В русском вопрос может иметь тот же порядок, что и утверждение. В английском после вопросительного слова нужен do / does.", uz: "O‘zbek tilida savol darak gap tartibida bo‘lishi mumkin. Ingliz tilida so‘roq so‘zidan keyin do / does kerak." },
          },
          {
            wrong: "Is very cold today.", right: "It is very cold today.",
            why: { en: "An English sentence always needs a subject. For weather and time, the subject is it.", ru: "В английском предложении всегда есть подлежащее. Для погоды и времени это it.", uz: "Ingliz tilidagi gapda doim ega bo‘ladi. Ob-havo va vaqt uchun ega — it." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence has the correct word order?",
          options: ["I like English.", "I English like.", "English like I."], answer: 0,
          wrong: {
            1: { en: "The verb is at the end like in Uzbek. In English it comes right after the subject.", ru: "Глагол в конце, как в узбекском. В английском он сразу после подлежащего.", uz: "Fe’l o‘zbekchadagidek oxirida. Ingliz tilida u egadan keyin darhol keladi." },
          },
          hint: { en: "Subject + Verb + Object.", ru: "Подлежащее + Глагол + Дополнение.", uz: "Ega + Fe’l + To‘ldiruvchi." },
          why: { en: "S + V + O: I (subject) like (verb) English (object).", ru: "S + V + O: I (подлежащее) like (глагол) English (дополнение).", uz: "S + V + O: I (ega) like (fe’l) English (to‘ldiruvchi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e2", kind: "match",
          instr: { en: "Aziz reads a book in the park every evening. Match each part with its job.", ru: "Aziz reads a book in the park every evening. Соедините каждую часть с её ролью.", uz: "Aziz reads a book in the park every evening. Har bir qismni vazifasi bilan moslang." },
          pairs: [
            { en: "Aziz", m: { en: "subject (who?)", ru: "подлежащее (кто?)", uz: "ega (kim?)" } },
            { en: "reads", m: { en: "verb (what does he do?)", ru: "глагол (что делает?)", uz: "fe’l (nima qiladi?)" } },
            { en: "a book", m: { en: "object (what?)", ru: "дополнение (что?)", uz: "to‘ldiruvchi (nimani?)" } },
            { en: "in the park", m: { en: "place (where?)", ru: "место (где?)", uz: "joy (qayerda?)" } },
            { en: "every evening", m: { en: "time (when?)", ru: "время (когда?)", uz: "vaqt (qachon?)" } },
          ],
          hint: { en: "Ask who? what does he do? what? where? when?", ru: "Задайте вопросы: кто? что делает? что? где? когда?", uz: "Savol bering: kim? nima qiladi? nimani? qayerda? qachon?" },
          why: { en: "Subject + Verb + Object + Place + Time — the normal English order.", ru: "Подлежащее + Глагол + Дополнение + Место + Время — обычный английский порядок.", uz: "Ega + Fe’l + To‘ldiruvchi + Joy + Vaqt — oddiy inglizcha tartib." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e3", kind: "order", instr: ORDER,
          words: ["My", "sister", "speaks", "English", "very", "well."],
          tr: { ru: "Моя сестра очень хорошо говорит по-английски.", uz: "Opam inglizcha juda yaxshi gapiradi." },
          hint: { en: "Verb + object first, then very well.", ru: "Сначала глагол + дополнение, потом very well.", uz: "Avval fe’l + to‘ldiruvchi, keyin very well." },
          why: { en: "Nothing between speaks and English: My sister speaks English very well.", ru: "Между speaks и English ничего не ставят: My sister speaks English very well.", uz: "speaks va English orasiga hech narsa qo‘yilmaydi: My sister speaks English very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["I meet my friends in the park on Saturdays.", "I meet in the park my friends on Saturdays.", "I my friends meet in the park on Saturdays."], answer: 0,
          wrong: {
            1: { en: "The object (my friends) must come right after the verb.", ru: "Дополнение (my friends) должно стоять сразу после глагола.", uz: "To‘ldiruvchi (my friends) fe’ldan keyin darhol kelishi kerak." },
            2: { en: "The verb must come right after the subject.", ru: "Глагол должен стоять сразу после подлежащего.", uz: "Fe’l egadan keyin darhol kelishi kerak." },
          },
          hint: { en: "S + V + O + place + time.", ru: "S + V + O + место + время.", uz: "S + V + O + joy + vaqt." },
          why: { en: "I (S) meet (V) my friends (O) in the park (place) on Saturdays (time).", ru: "I (S) meet (V) my friends (O) in the park (место) on Saturdays (время).", uz: "I (S) meet (V) my friends (O) in the park (joy) on Saturdays (vaqt)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e5", kind: "mc", instr: CHOOSE,
          prompt: "My uncle has got ___.",
          options: ["a new car", "a car new", "new a car"], answer: 0,
          wrong: { 1: { en: "In English the adjective comes before the noun.", ru: "В английском прилагательное стоит перед существительным.", uz: "Ingliz tilida sifat otdan oldin keladi." } },
          hint: { en: "a + adjective + noun.", ru: "a + прилагательное + существительное.", uz: "a + sifat + ot." },
          why: { en: "Article + adjective + noun: a new car.", ru: "Артикль + прилагательное + существительное: a new car.", uz: "Artikl + sifat + ot: a new car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e6", kind: "order", instr: ORDER,
          words: ["My", "father", "drives", "an", "old", "car."],
          tr: { ru: "Мой папа водит старую машину.", uz: "Dadam eski mashina haydaydi." },
          hint: { en: "an + adjective + noun at the end.", ru: "В конце: an + прилагательное + существительное.", uz: "Oxirida: an + sifat + ot." },
          why: { en: "S + V + O, with the adjective before the noun: My father drives an old car.", ru: "S + V + O, прилагательное перед существительным: My father drives an old car.", uz: "S + V + O, sifat otdan oldin: My father drives an old car." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e7", kind: "mc", instr: CHOOSE,
          prompt: "Which question is correct?",
          options: ["Where do you live?", "Where you live?", "Where live you?"], answer: 0,
          wrong: {
            1: { en: "The question needs do after Where.", ru: "В вопросе нужно do после Where.", uz: "Savolda Where dan keyin do kerak." },
            2: { en: "In English, normal verbs don’t go before the subject. Use do.", ru: "В английском обычный глагол не ставят перед подлежащим. Нужно do.", uz: "Ingliz tilida oddiy fe’l egadan oldin qo‘yilmaydi. do kerak." },
          },
          hint: { en: "Question word + do + subject + verb.", ru: "Вопросительное слово + do + подлежащее + глагол.", uz: "So‘roq so‘zi + do + ega + fe’l." },
          why: { en: "Where (question word) + do + you + live?", ru: "Where (вопросительное слово) + do + you + live?", uz: "Where (so‘roq so‘zi) + do + you + live?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e8", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "lesson", "start?"],
          tr: { ru: "Во сколько начинается урок?", uz: "Dars soat nechada boshlanadi?" },
          hint: { en: "What time + does + subject + verb?", ru: "What time + does + подлежащее + глагол?", uz: "What time + does + ega + fe’l?" },
          why: { en: "What time (question words) + does + the lesson (subject) + start (verb)?", ru: "What time (вопрос) + does + the lesson (подлежащее) + start (глагол)?", uz: "What time (so‘roq) + does + the lesson (ega) + start (fe’l)?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e9", kind: "fix", instr: FIX,
          sentence: "Where does your sister lives?", at: 4, answer: ["live"],
          hint: { en: "After does, the verb has no -s.", ru: "После does глагол без -s.", uz: "does dan keyin fe’l -s siz bo‘ladi." },
          why: { en: "does already shows he / she, so the verb is in the base form: Where does your sister live?", ru: "does уже показывает he / she, поэтому глагол в начальной форме: Where does your sister live?", uz: "does allaqachon he / she ni ko‘rsatadi, shuning uchun fe’l asosiy shaklda: Where does your sister live?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e10", kind: "fix", instr: FIX,
          sentence: "Do she speak English?", at: 0, answer: ["Does"],
          hint: { en: "she → do or does?", ru: "she → do или does?", uz: "she → do mi yoki does mi?" },
          why: { en: "With he / she / it the question starts with Does: Does she speak English?", ru: "С he / she / it вопрос начинается с Does: Does she speak English?", uz: "he / she / it bilan savol Does bilan boshlanadi: Does she speak English?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e11", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["She is always happy.", "She always is happy.", "Always she is happy."], answer: 0,
          wrong: { 1: { en: "With be, the adverb comes AFTER the verb.", ru: "С be наречие стоит ПОСЛЕ глагола.", uz: "be bilan ravish fe’ldan KEYIN keladi." } },
          hint: { en: "Adverb after be.", ru: "Наречие после be.", uz: "Ravish be dan keyin." },
          why: { en: "be + adverb: She is always happy.", ru: "be + наречие: She is always happy.", uz: "be + ravish: She is always happy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e12", kind: "order", instr: ORDER,
          words: ["She", "always", "drinks", "green", "tea."], extra: ["is"],
          tr: { ru: "Она всегда пьёт зелёный чай.", uz: "U doim ko‘k choy ichadi." },
          hint: { en: "always before a main verb. One word is extra.", ru: "always перед основным глаголом. Одно слово лишнее.", uz: "always asosiy fe’ldan oldin. Bitta so‘z ortiqcha." },
          why: { en: "Adverb + main verb: She always drinks green tea. “is” is extra — drinks is the verb.", ru: "Наречие + основной глагол: She always drinks green tea. «is» лишнее — глагол здесь drinks.", uz: "Ravish + asosiy fe’l: She always drinks green tea. “is” ortiqcha — fe’l bu yerda drinks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I like football very much.", "I like very much football.", "It is cold today.", "Is cold today."], answer: [0, 2],
          hint: { en: "Verb + object together; every sentence needs a subject.", ru: "Глагол и дополнение рядом; в каждом предложении нужно подлежащее.", uz: "Fe’l va to‘ldiruvchi yonma-yon; har bir gapga ega kerak." },
          why: { en: "I like football very much (very much after the object). It is cold today (subject it).", ru: "I like football very much (very much после дополнения). It is cold today (подлежащее it).", uz: "I like football very much (very much to‘ldiruvchidan keyin). It is cold today (ega — it)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e14", kind: "fill",
          instr: { en: "Write the missing subject.", ru: "Впишите пропущенное подлежащее.", uz: "Tushib qolgan egani yozing." },
          prompt: "___ is very hot in Tashkent in July.",
          answer: ["It"],
          tr: { ru: "В Ташкенте в июле очень жарко.", uz: "Iyulda Toshkentda juda issiq bo‘ladi." },
          hint: { en: "The subject for weather.", ru: "Подлежащее для погоды.", uz: "Ob-havo uchun ega." },
          why: { en: "English sentences need a subject; for weather we use it: It is very hot.", ru: "В английском нужно подлежащее; для погоды это it: It is very hot.", uz: "Ingliz tilida ega kerak; ob-havo uchun it: It is very hot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e15", kind: "listen", instr: LISTEN,
          say: "On Sundays my family has lunch at my grandmother's house.",
          prompt: "Where does the family have lunch on Sundays?",
          options: ["at the grandmother's house", "in a café", "at school"], answer: 0,
          hint: { en: "Listen for the place after lunch.", ru: "Слушайте место после lunch.", uz: "lunch dan keyingi joyni tinglang." },
          why: { en: "…has lunch at my grandmother's house — the place comes after the object.", ru: "…has lunch at my grandmother's house — место идёт после дополнения.", uz: "…has lunch at my grandmother's house — joy to‘ldiruvchidan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e16", kind: "dict", instr: DICT,
          say: "I usually have lunch at school.",
          answer: ["I usually have lunch at school."],
          hint: { en: "Six words. usually is before the verb.", ru: "Шесть слов. usually перед глаголом.", uz: "Olti so‘z. usually fe’ldan oldin." },
          why: { en: "I usually have lunch at school. — S + adverb + V + O + place.", ru: "I usually have lunch at school. — подлежащее + наречие + глагол + дополнение + место.", uz: "I usually have lunch at school. — ega + ravish + fe’l + to‘ldiruvchi + joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e17", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["We go to the gym on Mondays.", "We go on Mondays to the gym.", "We on Mondays go to the gym."], answer: 0,
          wrong: {
            1: { en: "Place first, then time.", ru: "Сначала место, потом время.", uz: "Avval joy, keyin vaqt." },
            2: { en: "Don’t put the time between the subject and the verb.", ru: "Не ставьте время между подлежащим и глаголом.", uz: "Vaqtni ega va fe’l orasiga qo‘ymang." },
          },
          hint: { en: "Where? before When?", ru: "Где? — раньше, чем Когда?", uz: "Qayerda? — Qachon? dan oldin." },
          why: { en: "Place (to the gym) before time (on Mondays).", ru: "Место (to the gym) перед временем (on Mondays).", uz: "Joy (to the gym) vaqtdan (on Mondays) oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-word-order-e18", kind: "order", instr: ORDER_Q,
          words: ["How", "often", "do", "you", "play", "tennis?"],
          tr: { ru: "Как часто ты играешь в теннис?", uz: "Qanchalik tez-tez tennis o‘ynaysan?" },
          hint: { en: "How often + do + you + verb + object?", ru: "How often + do + you + глагол + дополнение?", uz: "How often + do + you + fe’l + to‘ldiruvchi?" },
          why: { en: "Question words + do + subject + verb + object: How often do you play tennis?", ru: "Вопросительные слова + do + подлежащее + глагол + дополнение: How often do you play tennis?", uz: "So‘roq so‘zlari + do + ega + fe’l + to‘ldiruvchi: How often do you play tennis?" },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Feel the English order: who – does what – what – where – when.",
          ru: "Послушайте и повторите. Почувствуйте английский порядок: кто – что делает – что – где – когда.",
          uz: "Tinglang va takrorlang. Inglizcha tartibni his qiling: kim – nima qiladi – nimani – qayerda – qachon.",
        },
        lines: [
          { voice: "f", text: "I like English very much.", tr: { ru: "Я очень люблю английский.", uz: "Men ingliz tilini juda yaxshi ko‘raman." } },
          { voice: "m", text: "We play football in the park every Saturday.", tr: { ru: "Каждую субботу мы играем в футбол в парке.", uz: "Har shanba parkda futbol o‘ynaymiz." } },
          { voice: "f2", text: "My mother always makes a big breakfast.", tr: { ru: "Мама всегда готовит большой завтрак.", uz: "Oyim doim katta nonushta tayyorlaydi." } },
          { voice: "m2", text: "Where do you work?", tr: { ru: "Где вы работаете?", uz: "Qayerda ishlaysiz?" } },
          { voice: "f", text: "What time does the shop open?", tr: { ru: "Во сколько открывается магазин?", uz: "Do‘kon soat nechada ochiladi?" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write 6–8 sentences about you and your week. Include: one sentence with a place and a time, one with an adverb of frequency, one with an adjective + noun, one with very much or very well, and two questions to a friend. Check the word order in every sentence.",
          ru: "Напишите 6–8 предложений о себе и своей неделе. Включите: одно предложение с местом и временем, одно с наречием частотности, одно с прилагательным + существительным, одно с very much или very well и два вопроса другу. Проверьте порядок слов в каждом предложении.",
          uz: "O‘zingiz va haftangiz haqida 6–8 ta gap yozing. Ular orasida: joy va vaqt bor bitta gap, takrorlanish ravishi bor bitta gap, sifat + ot bor bitta gap, very much yoki very well bor bitta gap va do‘stingizga ikkita savol bo‘lsin. Har bir gapda so‘z tartibini tekshiring.",
        },
        tips: [
          { en: "Check: subject → verb → object → place → time.", ru: "Проверьте: подлежащее → глагол → дополнение → место → время.", uz: "Tekshiring: ega → fe’l → to‘ldiruvchi → joy → vaqt." },
          { en: "Questions: (question word) + do / does + subject + verb?", ru: "Вопросы: (вопросительное слово) + do / does + подлежащее + глагол?", uz: "Savollar: (so‘roq so‘zi) + do / does + ega + fe’l?" },
        ],
        model: "My name is Dilnoza and I live in Bukhara. I study English at a language school on Mondays and Thursdays. I usually do my homework in the evening. My best friend has got a small white cat. I like my English lessons very much, and my teacher speaks English very well. What do you do at the weekend? Do you like music?",
        modelTr: {
          ru: "Меня зовут Дилноза, я живу в Бухаре. Я учу английский в языковой школе по понедельникам и четвергам. Обычно я делаю уроки вечером. У моей лучшей подруги есть маленькая белая кошка. Я очень люблю свои уроки английского, а мой учитель говорит по-английски очень хорошо. Что ты делаешь на выходных? Ты любишь музыку?",
          uz: "Mening ismim Dilnoza, men Buxoroda yashayman. Dushanba va payshanba kunlari til maktabida ingliz tilini o‘qiyman. Odatda uy vazifamni kechqurun bajaraman. Eng yaqin dugonamning kichkina oq mushugi bor. Ingliz tili darslarimni juda yaxshi ko‘raman, o‘qituvchim esa inglizcha juda yaxshi gapiradi. Dam olish kunlari nima qilasan? Musiqani yoqtirasanmi?",
        },
      },
    ],
    quiz: [
      {
        id: "a1-word-order-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Timur plays chess with his father.", "Timur chess plays with his father.", "Timur with his father chess plays."], answer: 0,
        hint: { en: "S + V + O.", ru: "S + V + O.", uz: "S + V + O." },
        why: { en: "Timur (S) plays (V) chess (O) with his father.", ru: "Timur (подлежащее) plays (глагол) chess (дополнение) with his father.", uz: "Timur (ega) plays (fe’l) chess (to‘ldiruvchi) with his father." },
      },
      {
        id: "a1-word-order-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I go to work every day.", "I go every day to work.", "Every day to work I go."], answer: 0,
        hint: { en: "Place before time.", ru: "Место перед временем.", uz: "Joy vaqtdan oldin." },
        why: { en: "to work (place) → every day (time).", ru: "to work (место) → every day (время).", uz: "to work (joy) → every day (vaqt)." },
      },
      {
        id: "a1-word-order-q3", kind: "order", instr: ORDER_Q,
        words: ["Where", "does", "your", "brother", "work?"],
        tr: { ru: "Где работает твой брат?", uz: "Akang qayerda ishlaydi?" },
        hint: { en: "Where + does + subject + verb?", ru: "Where + does + подлежащее + глагол?", uz: "Where + does + ega + fe’l?" },
        why: { en: "Question word + does + subject + verb: Where does your brother work?", ru: "Вопросительное слово + does + подлежащее + глагол: Where does your brother work?", uz: "So‘roq so‘zi + does + ega + fe’l: Where does your brother work?" },
      },
      {
        id: "a1-word-order-q4", kind: "fill",
        instr: { en: "Write the missing subject.", ru: "Впишите пропущенное подлежащее.", uz: "Tushib qolgan egani yozing." },
        prompt: "What time is ___? — It's half past four.",
        answer: ["it"],
        tr: { ru: "Который час? — Половина пятого.", uz: "Soat necha bo‘ldi? — To‘rt yarim." },
        hint: { en: "The subject for time.", ru: "Подлежащее для времени.", uz: "Vaqt uchun ega." },
        why: { en: "For time we use the subject it: What time is it?", ru: "Для времени используется подлежащее it: What time is it?", uz: "Vaqt uchun it egasi ishlatiladi: What time is it?" },
      },
      {
        id: "a1-word-order-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["She speaks English very well.", "She speaks very well English.", "We have got a big garden.", "We have got a garden big."], answer: [0, 2],
        hint: { en: "Verb + object together; adjective before noun.", ru: "Глагол и дополнение рядом; прилагательное перед существительным.", uz: "Fe’l va to‘ldiruvchi yonma-yon; sifat otdan oldin." },
        why: { en: "speaks English very well · a big garden.", ru: "speaks English very well · a big garden.", uz: "speaks English very well · a big garden." },
      },
    ],
  },
];
