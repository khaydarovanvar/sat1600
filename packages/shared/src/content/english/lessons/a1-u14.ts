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
  //@@NEXT
];
