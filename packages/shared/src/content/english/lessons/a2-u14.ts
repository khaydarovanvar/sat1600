/* English Academy · unit a2-u14 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-internet", level: "a2", unit: "a2-u14", title: "The internet and phones",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about how you use your phone and the internet: download apps, log in to an account, post and share photos, search for information and charge your phone.",
      ru: "Вы сможете рассказать, как пользуетесь телефоном и интернетом: скачивать приложения, входить в аккаунт, публиковать и пересылать фото, искать информацию и заряжать телефон.",
      uz: "Siz telefon va internetdan qanday foydalanishingiz haqida gapira olasiz: ilova yuklab olish, akkauntga kirish, surat joylash va ulashish, ma’lumot qidirish va telefonni quvvatlash.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Doing things on your phone", ru: "Что мы делаем в телефоне", uz: "Telefonda nimalar qilamiz" },
        body: {
          en: "Most phone and internet words are verbs. You download an app or a film (from the internet to your phone), and you upload a photo or a video (from your phone to the internet). You log in to your account with your password, and you log out when you finish. You post a photo on social media, share a link with a friend, search for information and send a message. Text is a noun and a verb: Send me a text. = Text me.",
          ru: "Большинство слов о телефоне и интернете — глаголы. Download — скачать (из интернета в телефон): download an app, download a film. Upload — загрузить, выложить (из телефона в интернет): upload a photo. Log in — войти в аккаунт с паролем, log out — выйти из него. Post — опубликовать (post a photo on social media), share — поделиться, переслать (share a link with a friend), search for — искать информацию. Text — это и существительное (сообщение), и глагол (написать сообщение): Send me a text. = Text me.",
          uz: "Telefon va internet haqidagi so‘zlarning ko‘pchiligi fe’llardir. Download — yuklab olish (internetdan telefonga): download an app, download a film. Upload — yuklash, joylash (telefondan internetga): upload a photo. Log in — parol bilan akkauntga kirish, log out — akkauntdan chiqish. Post — e’lon qilish, joylash (post a photo on social media), share — ulashish (share a link with a friend), search for — ma’lumot qidirish. Text ham ot (xabar), ham fe’l (xabar yozmoq): Send me a text. = Text me.",
        },
        rules: [
          { en: "download (internet → phone) · upload (phone → internet)", ru: "download — из интернета в телефон · upload — из телефона в интернет", uz: "download — internetdan telefonga · upload — telefondan internetga" },
          { en: "log in to your account · log out of your account — you need a password.", ru: "log in to your account — войти в аккаунт · log out of your account — выйти из аккаунта. Нужен пароль (password).", uz: "log in to your account — akkauntga kirish · log out of your account — akkauntdan chiqish. Parol (password) kerak." },
          { en: "post a photo on Instagram · share a link with a friend · search for a recipe", ru: "post a photo on Instagram — выложить фото · share a link with a friend — поделиться ссылкой · search for a recipe — искать рецепт", uz: "post a photo on Instagram — surat joylash · share a link with a friend — havolani do‘stga ulashish · search for a recipe — retsept qidirish" },
          { en: "text = a short message, and also a verb: Text me when you arrive.", ru: "text — короткое сообщение, а также глагол: Text me when you arrive. (Напиши мне, когда приедешь.)", uz: "text — qisqa xabar, shuningdek fe’l: Text me when you arrive. (Yetib borganingda menga yoz.)" },
        ],
        pattern: "download / upload / post / share + a photo, a video, a file",
      },
      {
        t: "explain",
        head: { en: "On the internet, on my phone, online", ru: "On the internet, on my phone, online", uz: "On the internet, on my phone, online" },
        body: {
          en: "With the internet, phones, apps and websites we use on: on the internet, on my phone, on social media, on this website, on YouTube. Online needs no preposition: I buy clothes online. I'm online now. The opposite is offline. About the battery: My battery is low. I need to charge my phone. My phone is dead (= the battery is empty). Charge is the verb; a charger is the thing you use. Do not say in internet or in online.",
          ru: "С интернетом, телефоном, приложениями и сайтами используется предлог on: on the internet (в интернете), on my phone (в телефоне), on social media (в соцсетях), on this website (на этом сайте). Online — без предлога: I buy clothes online. (Я покупаю одежду в интернете.) I'm online now. (Я сейчас в сети.) Противоположное — offline. О батарее: My battery is low. (Батарея садится.) I need to charge my phone. (Мне нужно зарядить телефон.) My phone is dead. (Телефон разрядился.) Charge — глагол «заряжать», charger — зарядное устройство. Не говорите in internet и in online.",
          uz: "Internet, telefon, ilova va saytlar bilan on predlogi ishlatiladi: on the internet (internetda), on my phone (telefonimda), on social media (ijtimoiy tarmoqlarda), on this website (bu saytda). Online dan oldin predlog kerak emas: I buy clothes online. (Men kiyimni internetdan sotib olaman.) I'm online now. (Hozir tarmoqdaman.) Teskarisi — offline. Batareya haqida: My battery is low. (Batareya kam qoldi.) I need to charge my phone. (Telefonni quvvatlashim kerak.) My phone is dead. (Telefonim o‘chib qoldi — quvvati tugadi.) Charge — fe’l «quvvatlamoq», charger — quvvatlagich. In internet yoki in online demang.",
        },
        rules: [
          { en: "on the internet · on my phone · on social media · on a website (NOT in internet)", ru: "on the internet · on my phone · on social media · on a website (НЕ in internet)", uz: "on the internet · on my phone · on social media · on a website (in internet — XATO)" },
          { en: "online / offline — no preposition: I pay online. (NOT in online)", ru: "online / offline — без предлога: I pay online. (НЕ in online)", uz: "online / offline — predlogsiz: I pay online. (in online — XATO)" },
          { en: "charge my phone (verb) · Where is my charger? (noun) · My battery is low / dead.", ru: "charge my phone — глагол · Where is my charger? — существительное · My battery is low / dead. — батарея садится / села.", uz: "charge my phone — fe’l · Where is my charger? — ot · My battery is low / dead. — batareya kam / tugagan." },
          { en: "Wi-Fi sounds like /ˈwaɪ.faɪ/: Is there Wi-Fi here? What's the Wi-Fi password?", ru: "Wi-Fi произносится /ˈwaɪ.faɪ/ («вай-фай»): Is there Wi-Fi here? What's the Wi-Fi password?", uz: "Wi-Fi /ˈwaɪ.faɪ/ deb o‘qiladi («vay-fay»): Is there Wi-Fi here? What's the Wi-Fi password?" },
        ],
        pattern: "on + the internet / my phone / social media · online (no preposition)",
      },
      {
        t: "examples",
        items: [
          { en: "I downloaded a new app for learning English.", tr: { ru: "Я скачал новое приложение для изучения английского.", uz: "Men ingliz tilini o‘rganish uchun yangi ilova yuklab oldim." }, hl: "downloaded" },
          { en: "Madina uploaded the photos from the wedding.", tr: { ru: "Мадина загрузила фотографии со свадьбы.", uz: "Madina to‘ydagi suratlarni internetga yukladi." }, hl: "uploaded" },
          {
            en: "Log in to your account with your email and password.", tr: { ru: "Войдите в свой аккаунт с помощью почты и пароля.", uz: "Elektron pochta va parolingiz bilan akkauntingizga kiring." }, hl: "Log in to",
            note: { en: "log in TO an account, log out OF an account.", ru: "log in TO an account (войти в), log out OF an account (выйти из).", uz: "log in TO an account (kirmoq), log out OF an account (chiqmoq)." },
          },
          { en: "Don't forget to log out on the school computer.", tr: { ru: "Не забудь выйти из аккаунта на школьном компьютере.", uz: "Maktab kompyuterida akkauntdan chiqishni unutma." }, hl: "log out" },
          {
            en: "I found this recipe on the internet.", tr: { ru: "Я нашла этот рецепт в интернете.", uz: "Men bu retseptni internetdan topdim." }, hl: "on the internet",
            note: { en: "on the internet — with on and the.", ru: "on the internet — с предлогом on и артиклем the.", uz: "on the internet — on predlogi va the artikli bilan." },
          },
          { en: "My battery is low. Can I charge my phone here?", tr: { ru: "У меня садится батарея. Можно здесь зарядить телефон?", uz: "Batareyam kam qoldi. Shu yerda telefonimni quvvatlasam bo‘ladimi?" }, hl: "charge my phone" },
          { en: "Timur posts a lot of photos on social media.", tr: { ru: "Тимур выкладывает много фото в соцсетях.", uz: "Timur ijtimoiy tarmoqlarga ko‘p surat joylaydi." }, hl: "posts" },
          { en: "Can you share the link with me?", tr: { ru: "Можешь поделиться со мной ссылкой?", uz: "Havolani menga ulasha olasanmi?" }, hl: "share the link" },
          { en: "I searched for the train times online.", tr: { ru: "Я поискал расписание поездов в интернете.", uz: "Men poyezd jadvalini internetdan qidirdim." }, hl: "searched for" },
          {
            en: "Text me when you get to Samarkand.", tr: { ru: "Напиши мне, когда доберёшься до Самарканда.", uz: "Samarqandga yetib borganingda menga yozib qo‘y." }, hl: "Text me",
            note: { en: "text + person, with no preposition: text me, text your mum.", ru: "text + человек, без предлога: text me, text your mum.", uz: "text + odam, predlogsiz: text me, text your mum." },
          },
          { en: "Sorry, I was offline all day — there was no Wi-Fi.", tr: { ru: "Извини, я весь день был не в сети — не было Wi-Fi.", uz: "Kechirasan, kun bo‘yi tarmoqda emasdim — Wi-Fi yo‘q edi." }, hl: "offline" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "download", ipa: "/ˌdaʊnˈləʊd/", pos: "verb", def: { en: "to copy something from the internet to your phone or computer", ru: "скопировать что-то из интернета на телефон или компьютер", uz: "biror narsani internetdan telefon yoki kompyuterga ko‘chirib olish" }, tr: { ru: "скачать", uz: "yuklab olmoq" }, ex: "You can download the app for free.", exTr: { ru: "Приложение можно скачать бесплатно.", uz: "Ilovani bepul yuklab olsa bo‘ladi." } },
          { w: "upload", ipa: "/ˌʌpˈləʊd/", pos: "verb", def: { en: "to put a photo, video or file from your phone onto the internet", ru: "загрузить фото, видео или файл с телефона в интернет", uz: "surat, video yoki faylni telefondan internetga joylash" }, tr: { ru: "загрузить, выложить", uz: "yuklamoq, joylamoq" }, ex: "I uploaded my homework to the school website.", exTr: { ru: "Я загрузил домашнее задание на школьный сайт.", uz: "Uy vazifamni maktab saytiga yukladim." } },
          { w: "log in", ipa: "/ˌlɒɡ ˈɪn/", pos: "phrasal verb", def: { en: "to enter your account with your name and password; the opposite is log out", ru: "войти в аккаунт с именем и паролем; противоположное — log out (выйти)", uz: "ism va parol bilan akkauntga kirish; teskarisi — log out (chiqish)" }, tr: { ru: "войти (в аккаунт)", uz: "kirmoq (akkauntga)" }, ex: "I can't log in to my email.", exTr: { ru: "Я не могу войти в свою почту.", uz: "Elektron pochtamga kira olmayapman." } },
          { w: "password", ipa: "/ˈpɑːs.wɜːd/", pos: "noun", def: { en: "a secret word or number that opens your account", ru: "секретное слово или число, которое открывает аккаунт", uz: "akkauntni ochadigan maxfiy so‘z yoki raqam" }, tr: { ru: "пароль", uz: "parol" }, ex: "Never tell anyone your password.", exTr: { ru: "Никогда никому не говори свой пароль.", uz: "Parolingni hech kimga aytma." } },
          { w: "account", ipa: "/əˈkaʊnt/", pos: "noun", def: { en: "your personal page on a website or app, with your name and password", ru: "ваша личная страница на сайте или в приложении с именем и паролем", uz: "sayt yoki ilovadagi ism va parolli shaxsiy sahifangiz" }, tr: { ru: "аккаунт, учётная запись", uz: "akkaunt, hisob" }, ex: "Do you have an account on this website?", exTr: { ru: "У тебя есть аккаунт на этом сайте?", uz: "Bu saytda akkaunting bormi?" } },
          { w: "app", ipa: "/æp/", pos: "noun", def: { en: "a program on your phone (short for application)", ru: "программа в телефоне (сокращение от application)", uz: "telefondagi dastur (application so‘zining qisqartmasi)" }, tr: { ru: "приложение", uz: "ilova" }, ex: "This app helps me learn new words.", exTr: { ru: "Это приложение помогает мне учить новые слова.", uz: "Bu ilova menga yangi so‘zlarni o‘rganishga yordam beradi." } },
          { w: "screen", ipa: "/skriːn/", pos: "noun", def: { en: "the flat glass part of a phone, TV or computer where you see pictures", ru: "плоская стеклянная часть телефона, телевизора или компьютера, где видно изображение", uz: "telefon, televizor yoki kompyuterning tasvir ko‘rinadigan tekis oynali qismi" }, tr: { ru: "экран", uz: "ekran" }, ex: "I dropped my phone and broke the screen.", exTr: { ru: "Я уронил телефон и разбил экран.", uz: "Telefonimni tushirib yubordim va ekranini sindirdim." } },
          { w: "charge", ipa: "/tʃɑːdʒ/", pos: "verb", def: { en: "to put electricity into a battery; the thing you use is a charger", ru: "наполнить батарею электричеством; устройство называется charger", uz: "batareyaga quvvat berish; buning uchun charger (quvvatlagich) ishlatiladi" }, tr: { ru: "заряжать", uz: "quvvatlamoq" }, ex: "I charge my phone every night.", exTr: { ru: "Я заряжаю телефон каждую ночь.", uz: "Men telefonimni har kecha quvvatlayman." } },
          { w: "battery", ipa: "/ˈbæt.ər.i/", pos: "noun", def: { en: "the part of a phone that keeps electricity", ru: "часть телефона, в которой хранится электричество", uz: "telefonning quvvat saqlaydigan qismi" }, tr: { ru: "батарея, аккумулятор", uz: "batareya" }, ex: "My battery is at five percent!", exTr: { ru: "У меня батарея на пяти процентах!", uz: "Batareyam besh foizda qoldi!" } },
          { w: "Wi-Fi", ipa: "/ˈwaɪ.faɪ/", pos: "noun", def: { en: "a way to connect to the internet without wires", ru: "способ подключиться к интернету без проводов", uz: "internetga simsiz ulanish usuli" }, tr: { ru: "вай-фай", uz: "Wi-Fi, simsiz internet" }, ex: "Is there free Wi-Fi in the hotel?", exTr: { ru: "В гостинице есть бесплатный вай-фай?", uz: "Mehmonxonada bepul Wi-Fi bormi?" } },
          { w: "text", ipa: "/tekst/", pos: "noun / verb", def: { en: "a short message on a phone; to send this message", ru: "короткое сообщение в телефоне; отправить такое сообщение", uz: "telefondagi qisqa xabar; shunday xabar yubormoq" }, tr: { ru: "сообщение; написать сообщение", uz: "xabar; xabar yozmoq" }, ex: "I'll text you the address.", exTr: { ru: "Я напишу тебе адрес сообщением.", uz: "Manzilni senga xabar qilib yuboraman." } },
          { w: "post", ipa: "/pəʊst/", pos: "verb / noun", def: { en: "to put a photo or text on social media for other people to see", ru: "выложить фото или текст в соцсети, чтобы другие увидели", uz: "boshqalar ko‘rishi uchun ijtimoiy tarmoqqa surat yoki matn joylash" }, tr: { ru: "выложить, опубликовать; пост", uz: "joylamoq; post" }, ex: "She posted a video of her cat.", exTr: { ru: "Она выложила видео со своей кошкой.", uz: "U mushugining videosini joyladi." } },
          { w: "search", ipa: "/sɜːtʃ/", pos: "verb", def: { en: "to try to find information, often on the internet (search for something)", ru: "пытаться найти информацию, часто в интернете (search for something)", uz: "ma’lumot topishga harakat qilish, ko‘pincha internetda (search for something)" }, tr: { ru: "искать", uz: "qidirmoq" }, ex: "I searched for cheap flights to Moscow.", exTr: { ru: "Я искал дешёвые билеты в Москву.", uz: "Men Moskvaga arzon aviachipta qidirdim." } },
          { w: "online", ipa: "/ˌɒnˈlaɪn/", pos: "adjective / adverb", def: { en: "connected to the internet, or on the internet; the opposite is offline", ru: "подключённый к интернету, в интернете; противоположное — offline", uz: "internetga ulangan, internetda; teskarisi — offline" }, tr: { ru: "онлайн, в сети", uz: "onlayn, tarmoqda" }, ex: "We often buy food online.", exTr: { ru: "Мы часто покупаем продукты в интернете.", uz: "Biz tez-tez oziq-ovqatni internet orqali sotib olamiz." } },
          { w: "social media", ipa: "/ˌsəʊ.ʃəl ˈmiː.di.ə/", pos: "noun", def: { en: "websites and apps where people share photos, videos and news", ru: "сайты и приложения, где люди делятся фото, видео и новостями", uz: "odamlar surat, video va yangiliklar ulashadigan sayt va ilovalar" }, tr: { ru: "соцсети", uz: "ijtimoiy tarmoqlar" }, ex: "My little brother spends hours on social media.", exTr: { ru: "Мой младший брат часами сидит в соцсетях.", uz: "Ukam ijtimoiy tarmoqlarda soatlab o‘tiradi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Grandpa", voice: "m2", text: "Dilnoza, can you help me? I want to talk to your uncle in Moscow on my phone.", tr: { ru: "Дильноза, поможешь мне? Хочу поговорить с твоим дядей в Москве по телефону.", uz: "Dilnoza, yordam berasanmi? Moskvadagi amaking bilan telefonda gaplashmoqchiman." } },
          { who: "Dilnoza", voice: "f", text: "Of course, Grandpa. First we need to download an app. Is there Wi-Fi here?", tr: { ru: "Конечно, дедушка. Сначала нужно скачать приложение. Здесь есть вай-фай?", uz: "Albatta, bobojon. Avval ilova yuklab olishimiz kerak. Bu yerda Wi-Fi bormi?" } },
          { who: "Grandpa", voice: "m2", text: "Yes. The password is on the fridge.", tr: { ru: "Да. Пароль на холодильнике.", uz: "Ha. Paroli muzlatgichning ustida." } },
          { who: "Dilnoza", voice: "f", text: "Great, we're online. I'm downloading the app now… Done! Now you need an account.", tr: { ru: "Отлично, мы в сети. Скачиваю приложение… Готово! Теперь тебе нужен аккаунт.", uz: "Zo‘r, tarmoqdamiz. Ilovani yuklab olyapman… Tayyor! Endi senga akkaunt kerak." } },
          { who: "Grandpa", voice: "m2", text: "An account? What do I need for that?", tr: { ru: "Аккаунт? А что для этого нужно?", uz: "Akkaunt? Buning uchun nima kerak?" } },
          { who: "Dilnoza", voice: "f", text: "Just your phone number and a password. Don't tell anyone your password!", tr: { ru: "Только номер телефона и пароль. Никому не говори свой пароль!", uz: "Faqat telefon raqaming va parol. Parolingni hech kimga aytma!" } },
          { who: "Grandpa", voice: "m2", text: "Oh no, the screen is black!", tr: { ru: "Ой, экран чёрный!", uz: "Voy, ekran qorayib qoldi!" } },
          { who: "Dilnoza", voice: "f", text: "Don't worry, your battery is dead. Where's your charger?", tr: { ru: "Не волнуйся, просто батарея села. Где твоя зарядка?", uz: "Xavotir olma, batareyang tugabdi. Quvvatlagiching qayerda?" } },
          { who: "Grandpa", voice: "m2", text: "In my bag, I think.", tr: { ru: "Кажется, в сумке.", uz: "Sumkamda bo‘lsa kerak." } },
          { who: "Dilnoza", voice: "f", text: "OK, let's charge your phone. Then I'll show you how to send a text and a photo.", tr: { ru: "Ладно, давай зарядим телефон. Потом я покажу, как отправить сообщение и фото.", uz: "Mayli, telefoningni quvvatlaymiz. Keyin xabar va surat yuborishni ko‘rsataman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I read it in internet.", right: "I read it on the internet.",
            why: { en: "In English it is on the internet — with on and with the.", ru: "По-английски «в интернете» — on the internet: предлог on и артикль the.", uz: "Ingliz tilida «internetda» — on the internet: on predlogi va the artikli bilan." },
          },
          {
            wrong: "I need to charger my phone.", right: "I need to charge my phone.",
            why: { en: "charge is the verb; charger is the thing (a noun).", ru: "charge — глагол «заряжать»; charger — зарядное устройство (существительное).", uz: "charge — fe’l «quvvatlamoq»; charger — quvvatlagich (ot)." },
          },
          {
            wrong: "Enter to your account.", right: "Log in to your account.",
            why: { en: "Russian войти and Uzbek kirmoq are log in (to) for accounts. Enter is for rooms and buildings, and it has no to.", ru: "«Войти в аккаунт» — log in to your account. Глагол enter используют для комнат и зданий, и без предлога to.", uz: "«Akkauntga kirmoq» — log in to your account. Enter fe’li xona va binolar uchun ishlatiladi va to predlogisiz." },
          },
          {
            wrong: "My phone is discharged.", right: "My phone is dead.",
            why: { en: "In everyday English we say My phone is dead or My battery is dead / flat, not discharged.", ru: "«Телефон разрядился» в разговорном английском — My phone is dead или My battery is dead / flat, а не discharged.", uz: "«Telefon o‘chib qoldi» so‘zlashuvda — My phone is dead yoki My battery is dead / flat, discharged emas." },
          },
          {
            wrong: "I put a photo in Instagram.", right: "I posted a photo on Instagram.",
            why: { en: "Use post for social media, and on with apps and websites.", ru: "Для соцсетей используйте глагол post, а с приложениями и сайтами — предлог on.", uz: "Ijtimoiy tarmoqlar uchun post fe’li, ilova va saytlar bilan esa on predlogi ishlatiladi." },
          },
          {
            wrong: "I bought these shoes in online.", right: "I bought these shoes online.",
            why: { en: "online works alone, with no preposition before it.", ru: "online используется без предлога перед ним.", uz: "online dan oldin predlog qo‘yilmaydi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e1", kind: "mc", instr: CHOOSE,
          prompt: "I want to watch the film on the plane, so I ___ it at home last night.",
          options: ["downloaded", "uploaded", "posted"], answer: 0,
          wrong: {
            1: { en: "upload = from your phone to the internet. Here the film goes from the internet to the phone.", ru: "upload — из телефона в интернет. А здесь фильм идёт из интернета в телефон.", uz: "upload — telefondan internetga. Bu yerda esa film internetdan telefonga keladi." },
            2: { en: "post = put something on social media for others to see.", ru: "post — выложить что-то в соцсети для других.", uz: "post — boshqalar uchun ijtimoiy tarmoqqa joylash." },
          },
          hint: { en: "The film goes from the internet to your phone.", ru: "Фильм идёт из интернета в телефон.", uz: "Film internetdan telefonga keladi." },
          why: { en: "From the internet to your phone = download: I downloaded it.", ru: "Из интернета в телефон — download: I downloaded it.", uz: "Internetdan telefonga — download: I downloaded it." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e2", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "upload", m: { en: "put a file from your phone onto the internet", ru: "загрузить файл с телефона в интернет", uz: "faylni telefondan internetga joylash" } },
            { en: "log out", m: { en: "leave your account", ru: "выйти из аккаунта", uz: "akkauntdan chiqish" } },
            { en: "search for", m: { en: "try to find information", ru: "искать информацию", uz: "ma’lumot qidirish" } },
            { en: "charge", m: { en: "put electricity into a battery", ru: "зарядить батарею", uz: "batareyani quvvatlash" } },
            { en: "share", m: { en: "send something to other people too", ru: "поделиться, переслать другим", uz: "boshqalarga ham ulashish" } },
          ],
          hint: { en: "up = to the internet; out = leave.", ru: "up — в интернет; out — выйти.", uz: "up — internetga; out — chiqish." },
          why: { en: "upload = phone → internet; log out = leave the account; search for = look for information; charge = fill the battery; share = give to others.", ru: "upload — из телефона в интернет; log out — выйти из аккаунта; search for — искать; charge — зарядить; share — поделиться.", uz: "upload — telefondan internetga; log out — akkauntdan chiqish; search for — qidirish; charge — quvvatlash; share — ulashish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e3", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "I found a cheap hotel in Bukhara ___ the internet.",
          answer: ["on"],
          tr: { ru: "Я нашёл дешёвую гостиницу в Бухаре в интернете.", uz: "Men Buxorodagi arzon mehmonxonani internetdan topdim." },
          hint: { en: "The same preposition as on my phone.", ru: "Тот же предлог, что в on my phone.", uz: "on my phone dagi predlog." },
          why: { en: "We say on the internet, not in the internet.", ru: "Говорят on the internet, а не in the internet.", uz: "on the internet deyiladi, in the internet emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e4", kind: "mc", instr: CHOOSE,
          prompt: "My battery is low. Where is my ___?",
          options: ["charge", "charger", "charging"], answer: 1,
          wrong: {
            0: { en: "charge is the verb. After my we need a noun (a thing).", ru: "charge — глагол. После my нужен предмет (существительное).", uz: "charge — fe’l. my dan keyin narsa (ot) kerak." },
          },
          hint: { en: "my + a thing.", ru: "my + предмет.", uz: "my + narsa." },
          why: { en: "The thing you use to charge a phone is a charger: Where is my charger?", ru: "Устройство для зарядки — charger: Where is my charger?", uz: "Telefonni quvvatlaydigan narsa — charger: Where is my charger?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "You need your password to log ___ to your account.",
          answer: ["in"],
          tr: { ru: "Чтобы войти в аккаунт, нужен пароль.", uz: "Akkauntga kirish uchun parol kerak." },
          hint: { en: "The opposite of log out.", ru: "Противоположность log out.", uz: "log out ning teskarisi." },
          why: { en: "log in to your account = enter it with a password.", ru: "log in to your account — войти в аккаунт с паролем.", uz: "log in to your account — parol bilan akkauntga kirish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e6", kind: "fix", instr: FIX,
          sentence: "I watched the match in the internet last night.", at: 4, answer: ["on"],
          hint: { en: "Check the preposition before the internet.", ru: "Проверьте предлог перед the internet.", uz: "the internet dan oldingi predlogni tekshiring." },
          why: { en: "on the internet: I watched the match on the internet last night.", ru: "on the internet: I watched the match on the internet last night.", uz: "on the internet: I watched the match on the internet last night." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e7", kind: "order", instr: ORDER_Q,
          words: ["Where", "can", "I", "charge", "my", "phone?"],
          tr: { ru: "Где я могу зарядить телефон?", uz: "Telefonimni qayerda quvvatlasam bo‘ladi?" },
          hint: { en: "Where + can + I + verb…?", ru: "Where + can + I + глагол…?", uz: "Where + can + I + fe’l…?" },
          why: { en: "In a question can goes before the subject: Where can I charge my phone?", ru: "В вопросе can стоит перед подлежащим: Where can I charge my phone?", uz: "So‘roq gapda can egadan oldin keladi: Where can I charge my phone?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I bought these shoes online.", "I bought these shoes in online.", "She posted a video on YouTube.", "He is in the internet all day."],
          answer: [0, 2],
          hint: { en: "online has no preposition; apps and websites take on.", ru: "online — без предлога; с приложениями и сайтами — on.", uz: "online predlogsiz; ilova va saytlar bilan — on." },
          why: { en: "bought online ✓ · posted on YouTube ✓. Not in online, not in the internet (on the internet).", ru: "bought online ✓ · posted on YouTube ✓. Нельзя in online и in the internet (правильно on the internet).", uz: "bought online ✓ · posted on YouTube ✓. in online va in the internet — xato (to‘g‘risi on the internet)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e9", kind: "fill",
          instr: { en: "Write one word: the opposite of online.", ru: "Впишите одно слово — противоположность online.", uz: "Bitta so‘z yozing — online ning teskarisi." },
          prompt: "There's no Wi-Fi in the mountains, so I was ___ for three days.",
          answer: ["offline"],
          tr: { ru: "В горах нет вай-фая, поэтому я три дня был не в сети.", uz: "Tog‘da Wi-Fi yo‘q, shuning uchun uch kun tarmoqda bo‘lmadim." },
          hint: { en: "on → off.", ru: "on → off.", uz: "on → off." },
          why: { en: "Not connected to the internet = offline.", ru: "Не подключён к интернету — offline.", uz: "Internetga ulanmagan — offline." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e10", kind: "listen", instr: LISTEN,
          say: "Hi Mum, my battery is almost dead, so I can't call you now. I'll text you from the hotel. They have free Wi-Fi there.",
          prompt: "How will he contact his mum?",
          options: ["He will call her now.", "He will text her from the hotel.", "He will post a photo."], answer: 1,
          wrong: {
            0: { en: "He says he can't call now — his battery is almost dead.", ru: "Он говорит, что не может позвонить сейчас — батарея почти села.", uz: "U hozir qo‘ng‘iroq qila olmasligini aytadi — batareyasi deyarli tugagan." },
          },
          hint: { en: "Listen for I'll…", ru: "Слушайте I'll…", uz: "I'll… ga quloq soling." },
          why: { en: "I'll text you from the hotel. — he will send a message later.", ru: "I'll text you from the hotel. — он напишет сообщение из гостиницы.", uz: "I'll text you from the hotel. — u mehmonxonadan xabar yozadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e11", kind: "listen", instr: LISTEN,
          say: "To log in, enter your email address and your password, then press the green button.",
          prompt: "What do you press at the end?",
          options: ["the red button", "the green button", "the blue button"], answer: 1,
          hint: { en: "Listen to the last part: then press…", ru: "Слушайте конец: then press…", uz: "Oxiriga quloq soling: then press…" },
          why: { en: "…then press the green button.", ru: "…then press the green button — нажмите зелёную кнопку.", uz: "…then press the green button — yashil tugmani bosing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e12", kind: "dict", instr: DICT,
          say: "I need to charge my phone.",
          answer: ["I need to charge my phone."],
          hint: { en: "Six words. charge is the verb.", ru: "Шесть слов. charge — глагол.", uz: "Olti so‘z. charge — fe’l." },
          why: { en: "I need to charge my phone. — need to + verb.", ru: "I need to charge my phone. — need to + глагол.", uz: "I need to charge my phone. — need to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e13", kind: "fill",
          instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
          prompt: "I don't know the answer. Let's ___ for it online.",
          answer: ["search", "look"],
          tr: { ru: "Я не знаю ответа. Давай поищем в интернете.", uz: "Javobini bilmayman. Keling, internetdan qidiramiz." },
          hint: { en: "A verb that goes with for and means try to find.", ru: "Глагол с for, который значит «пытаться найти».", uz: "for bilan keladigan «topishga urinmoq» ma’noli fe’l." },
          why: { en: "search for (or look for) = try to find: Let's search for it online.", ru: "search for (или look for) — искать: Let's search for it online.", uz: "search for (yoki look for) — qidirmoq: Let's search for it online." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e14", kind: "fix", instr: FIX,
          sentence: "I uploaded the app from the App Store yesterday.", at: 1, answer: ["downloaded"],
          hint: { en: "The app comes from the store to your phone.", ru: "Приложение идёт из магазина в телефон.", uz: "Ilova do‘kondan telefonga keladi." },
          why: { en: "From the App Store to your phone = download: I downloaded the app.", ru: "Из магазина приложений в телефон — download: I downloaded the app.", uz: "Ilovalar do‘konidan telefonga — download: I downloaded the app." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-internet-e15", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["Text to me when you arrive.", "Text me when you arrive.", "Make me a text when you arrive."], answer: 1,
          wrong: {
            0: { en: "text + person, no to: text me.", ru: "text + человек, без to: text me.", uz: "text + odam, to siz: text me." },
            2: { en: "We send a text, we don't make it. Or just: Text me.", ru: "Сообщение отправляют (send a text), а не делают. Или просто: Text me.", uz: "Xabar yuboriladi (send a text), qilinmaydi. Yoki oddiy: Text me." },
          },
          hint: { en: "text works like call: call me, text me.", ru: "text работает как call: call me, text me.", uz: "text xuddi call kabi: call me, text me." },
          why: { en: "Text me when you arrive. — text is a verb here, with no preposition.", ru: "Text me when you arrive. — здесь text глагол, без предлога.", uz: "Text me when you arrive. — bu yerda text fe’l, predlogsiz." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each sentence. Then say one sentence about your own phone.",
          ru: "Послушайте и повторите каждое предложение. Затем скажите одно предложение о своём телефоне.",
          uz: "Har bir gapni tinglang va takrorlang. Keyin o‘z telefoningiz haqida bitta gap ayting.",
        },
        lines: [
          { voice: "f", text: "I usually charge my phone at night.", tr: { ru: "Я обычно заряжаю телефон ночью.", uz: "Men odatda telefonimni kechasi quvvatlayman." } },
          { voice: "m", text: "What's the Wi-Fi password, please?", tr: { ru: "Какой пароль от вай-фая, подскажите?", uz: "Wi-Fi paroli qanday, iltimos?" } },
          { voice: "f2", text: "I downloaded a great app for cooking.", tr: { ru: "Я скачала отличное приложение для готовки.", uz: "Men pazandachilik uchun zo‘r ilova yuklab oldim." } },
          { voice: "m2", text: "Don't forget to log out of your account.", tr: { ru: "Не забудь выйти из аккаунта.", uz: "Akkauntingdan chiqishni unutma." } },
          { voice: "f", text: "I found it on the internet.", tr: { ru: "Я нашла это в интернете.", uz: "Men buni internetdan topdim." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about how you use your phone and the internet on a normal day. Which apps do you use? What do you post, share or search for? When do you charge your phone?",
          ru: "Напишите, как вы пользуетесь телефоном и интернетом в обычный день. Какими приложениями пользуетесь? Что выкладываете, пересылаете или ищете? Когда заряжаете телефон?",
          uz: "Oddiy kunda telefon va internetdan qanday foydalanishingiz haqida yozing. Qaysi ilovalardan foydalanasiz? Nimalarni joylaysiz, ulashasiz yoki qidirasiz? Telefoningizni qachon quvvatlaysiz?",
        },
        tips: [
          { en: "Use on: on my phone, on the internet, on social media.", ru: "Используйте on: on my phone, on the internet, on social media.", uz: "on ishlating: on my phone, on the internet, on social media." },
          { en: "Add how often: every day, twice a week, never.", ru: "Добавьте, как часто: every day, twice a week, never.", uz: "Qanchalik tez-tez ekanini qo‘shing: every day, twice a week, never." },
          { en: "online needs no preposition: I pay online.", ru: "online — без предлога: I pay online.", uz: "online predlogsiz: I pay online." },
        ],
        model: "I use my phone all day. In the morning I read the news on the internet and check my messages. On the bus I listen to music on a free app. I don't post a lot on social media, but I often share funny videos with my friends. When I don't know a word, I search for it online. My battery is usually low in the evening, so I charge my phone before I go to bed.",
        modelTr: {
          ru: "Я пользуюсь телефоном весь день. Утром я читаю новости в интернете и проверяю сообщения. В автобусе я слушаю музыку в бесплатном приложении. Я не так много выкладываю в соцсети, но часто пересылаю друзьям смешные видео. Когда я не знаю слова, я ищу его в интернете. Вечером батарея обычно садится, поэтому я заряжаю телефон перед сном.",
          uz: "Men kun bo‘yi telefonimdan foydalanaman. Ertalab internetda yangiliklarni o‘qiyman va xabarlarimni tekshiraman. Avtobusda bepul ilovada musiqa tinglayman. Ijtimoiy tarmoqlarga ko‘p narsa joylamayman, lekin do‘stlarimga tez-tez kulgili videolar ulashaman. Biror so‘zni bilmasam, uni internetdan qidiraman. Kechqurun batareyam odatda kam qoladi, shuning uchun uxlashdan oldin telefonimni quvvatlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-internet-q1", kind: "mc", instr: CHOOSE,
        prompt: "I'll ___ you when I get home.",
        options: ["text", "post", "upload"], answer: 0,
        hint: { en: "A short message to one person.", ru: "Короткое сообщение одному человеку.", uz: "Bir kishiga qisqa xabar." },
        why: { en: "text = send a message to someone: I'll text you.", ru: "text — отправить кому-то сообщение: I'll text you.", uz: "text — kimgadir xabar yubormoq: I'll text you." },
      },
      {
        id: "a2-internet-q2", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "I read the news ___ my phone every morning.",
        answer: ["on"],
        tr: { ru: "Каждое утро я читаю новости в телефоне.", uz: "Har kuni ertalab telefonimda yangiliklarni o‘qiyman." },
        hint: { en: "Phones, apps, the internet → ?", ru: "Телефон, приложения, интернет → ?", uz: "Telefon, ilova, internet → ?" },
        why: { en: "on my phone, on the internet, on social media.", ru: "on my phone, on the internet, on social media.", uz: "on my phone, on the internet, on social media." },
      },
      {
        id: "a2-internet-q3", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["I can't enter to my account.", "I can't log in to my account.", "I can't log on my account."], answer: 1,
        hint: { en: "log in + to.", ru: "log in + to.", uz: "log in + to." },
        why: { en: "log in to your account. enter is for rooms, and has no to.", ru: "log in to your account — войти в аккаунт. enter — для помещений, и без to.", uz: "log in to your account — akkauntga kirmoq. enter — xonalar uchun, to siz." },
      },
      {
        id: "a2-internet-q4", kind: "fix", instr: FIX,
        sentence: "My phone is dead. I need to find my charge.", at: 9, answer: ["charger"],
        hint: { en: "my + a thing (a noun).", ru: "my + предмет (существительное).", uz: "my + narsa (ot)." },
        why: { en: "The thing is a charger: I need to find my charger.", ru: "Предмет — charger: I need to find my charger.", uz: "Narsaning nomi — charger: I need to find my charger." },
      },
      {
        id: "a2-internet-q5", kind: "mc", instr: CHOOSE,
        prompt: "She ___ a video of her cat on social media, and now it has 2,000 likes.",
        options: ["downloaded", "posted", "charged"], answer: 1,
        hint: { en: "Other people can see it and like it.", ru: "Другие люди видят видео и ставят лайки.", uz: "Boshqalar videoni ko‘rib, layk bosishadi." },
        why: { en: "post = put on social media for others: She posted a video.", ru: "post — выложить в соцсети для других: She posted a video.", uz: "post — boshqalar uchun ijtimoiy tarmoqqa joylash: She posted a video." },
      },
    ],
  },
  {
    id: "a2-money", level: "a2", unit: "a2-u14", title: "Money and shopping",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about money: ask how much things cost, pay by card or in cash, spend and save money, borrow and lend, and ask for a receipt or a discount.",
      ru: "Вы сможете говорить о деньгах: спрашивать, сколько что стоит, платить картой или наличными, тратить и копить деньги, брать и давать в долг, просить чек или скидку.",
      uz: "Siz pul haqida gapira olasiz: narsalar qancha turishini so‘rash, karta yoki naqd pul bilan to‘lash, pul sarflash va jamg‘arish, qarz olish va qarz berish, chek yoki chegirma so‘rash.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "cost, price, pay, spend, save", ru: "cost, price, pay, spend, save", uz: "cost, price, pay, spend, save" },
        body: {
          en: "The thing costs money: This bag costs 30 dollars. How much does it cost? (or simply: How much is it?) Price is a noun: The price is 30 dollars. A price is high or low; the thing is expensive or cheap. You pay for a thing (I paid for the tickets), but you pay a person (I paid the taxi driver). You pay by card or in cash. You spend money on things: She spends a lot on books. You save money when you keep it for later.",
          ru: "Вещь стоит денег — глагол cost: This bag costs 30 dollars. How much does it cost? (или проще: How much is it?) Price — существительное «цена»: The price is 30 dollars. Цена бывает high / low (высокая / низкая), а вещь — expensive / cheap (дорогая / дешёвая). Платят ЗА вещь — pay for: I paid for the tickets. Но платят человеку без предлога: I paid the taxi driver. Платить картой — pay by card, наличными — pay in cash. Тратить деньги на что-то — spend money on: She spends a lot on books. Копить, экономить — save money.",
          uz: "Narsa pul turadi — cost fe’li: This bag costs 30 dollars. How much does it cost? (yoki oddiyroq: How much is it?) Price — ot, «narx»: The price is 30 dollars. Narx high / low (baland / past) bo‘ladi, narsa esa expensive / cheap (qimmat / arzon). Narsa UCHUN to‘lanadi — pay for: I paid for the tickets. Odamga esa predlogsiz to‘lanadi: I paid the taxi driver. Karta bilan to‘lash — pay by card, naqd — pay in cash. Biror narsaga pul sarflash — spend money on: She spends a lot on books. Pul jamg‘armoq, tejamoq — save money.",
        },
        rules: [
          { en: "It costs 20 dollars. · How much does it cost? · How much is it?", ru: "It costs 20 dollars. · How much does it cost? · How much is it? — «Сколько стоит?»", uz: "It costs 20 dollars. · How much does it cost? · How much is it? — «Qancha turadi?»" },
          { en: "pay for + thing: I paid for the bread. · pay + person: I paid the driver.", ru: "pay for + вещь: I paid for the bread. · pay + человек (без предлога): I paid the driver.", uz: "pay for + narsa: I paid for the bread. · pay + odam (predlogsiz): I paid the driver." },
          { en: "pay by card · pay in cash", ru: "pay by card — картой · pay in cash — наличными", uz: "pay by card — karta bilan · pay in cash — naqd pul bilan" },
          { en: "spend + money + on + thing: He spent 50 dollars on a new jacket.", ru: "spend + деньги + on + вещь: He spent 50 dollars on a new jacket.", uz: "spend + pul + on + narsa: He spent 50 dollars on a new jacket." },
          { en: "save money · save up for a new phone (keep money to buy it later)", ru: "save money — копить, экономить · save up for a new phone — копить на новый телефон", uz: "save money — pul jamg‘armoq, tejamoq · save up for a new phone — yangi telefonga pul yig‘moq" },
        ],
        pattern: "thing + costs + money · pay for + thing · spend + money + on + thing",
      },
      {
        t: "explain",
        head: { en: "borrow or lend? cheap, expensive, afford", ru: "borrow или lend? cheap, expensive, afford", uz: "borrow yoki lend? cheap, expensive, afford" },
        body: {
          en: "Russian has one word занять / одолжить, and Uzbek says qarz olmoq and qarz bermoq. English has two different verbs. Borrow = take something for a short time: Can I borrow your pen? I borrowed 10 dollars from my brother. Lend = give something for a short time: Can you lend me your pen? My brother lent me 10 dollars. Change is the money you get back when you pay more than the price. A discount is a lower price (10% off). In a sale many things are cheaper. Keep the receipt — the paper that shows what you paid. If you can't afford something, you don't have enough money for it.",
          ru: "В русском «занять / одолжить» может значить и «взять», и «дать». В английском это два разных глагола. Borrow — взять на время: Can I borrow your pen? (Можно взять твою ручку?) I borrowed 10 dollars from my brother. (Я занял у брата 10 долларов.) Lend — дать на время: Can you lend me your pen? (Одолжишь мне ручку?) My brother lent me 10 dollars. (Брат одолжил мне 10 долларов.) Change — сдача. Discount — скидка (10% off). Sale — распродажа. Receipt — чек. Can't afford — не могу себе позволить (не хватает денег).",
          uz: "O‘zbek tilida qarz olmoq va qarz bermoq farqlanadi — ingliz tilida ham ikki xil fe’l bor. Borrow — vaqtincha olmoq: Can I borrow your pen? (Ruchkangni olib tursam bo‘ladimi?) I borrowed 10 dollars from my brother. (Akamdan 10 dollar qarz oldim.) Lend — vaqtincha bermoq: Can you lend me your pen? (Ruchkangni berib turasanmi?) My brother lent me 10 dollars. (Akam menga 10 dollar qarz berdi.) Change — qaytim. Discount — chegirma (10% off). Sale — arzon savdo, chegirmalar mavsumi. Receipt — chek. Can't afford — pulim yetmaydi, qurbim yetmaydi.",
        },
        rules: [
          { en: "borrow FROM someone (you take) · lend TO someone (you give)", ru: "borrow FROM someone — взять у кого-то · lend TO someone — дать кому-то", uz: "borrow FROM someone — kimdandir olmoq · lend TO someone — kimgadir bermoq" },
          { en: "Can I borrow your…? · Can you lend me your…? — lend, lent, lent", ru: "Can I borrow your…? · Can you lend me your…? — lend, lent, lent (неправильный глагол)", uz: "Can I borrow your…? · Can you lend me your…? — lend, lent, lent (noto‘g‘ri fe’l)" },
          { en: "cheap ↔ expensive · I can't afford it = I don't have enough money for it.", ru: "cheap ↔ expensive · I can't afford it — мне это не по карману.", uz: "cheap ↔ expensive · I can't afford it — bunga pulim yetmaydi." },
          { en: "receipt — the p is silent: /rɪˈsiːt/", ru: "receipt — буква p не читается: /rɪˈsiːt/", uz: "receipt — p harfi o‘qilmaydi: /rɪˈsiːt/" },
          { en: "on sale = cheaper than usual · a 10% discount · Here's your change.", ru: "on sale — дешевле обычного · a 10% discount — скидка 10% · Here's your change. — Ваша сдача.", uz: "on sale — odatdagidan arzon · a 10% discount — 10% chegirma · Here's your change. — Qaytimingiz." },
        ],
        pattern: "borrow (take) ← · → lend (give)",
      },
      {
        t: "examples",
        items: [
          { en: "How much does this jacket cost?", tr: { ru: "Сколько стоит эта куртка?", uz: "Bu kurtka qancha turadi?" }, hl: "cost" },
          { en: "The price of bread is higher this year.", tr: { ru: "В этом году цена на хлеб выше.", uz: "Bu yil nonning narxi balandroq." }, hl: "The price" },
          {
            en: "I paid for the tickets online.", tr: { ru: "Я заплатил за билеты онлайн.", uz: "Chiptalar uchun internet orqali to‘ladim." }, hl: "paid for",
            note: { en: "pay for + the thing you buy.", ru: "pay for + то, что покупаете.", uz: "pay for + sotib olayotgan narsangiz." },
          },
          { en: "Can I pay by card, or only in cash?", tr: { ru: "Можно заплатить картой или только наличными?", uz: "Karta bilan to‘lasam bo‘ladimi yoki faqat naqdmi?" }, hl: "by card" },
          { en: "Aziz spends a lot of money on computer games.", tr: { ru: "Азиз тратит много денег на компьютерные игры.", uz: "Aziz kompyuter o‘yinlariga ko‘p pul sarflaydi." }, hl: "spends a lot of money on" },
          { en: "I'm saving money for a new laptop.", tr: { ru: "Я коплю деньги на новый ноутбук.", uz: "Yangi noutbuk uchun pul jamg‘aryapman." }, hl: "saving money" },
          {
            en: "Can I borrow your phone for a minute?", tr: { ru: "Можно взять твой телефон на минутку?", uz: "Telefoningni bir daqiqaga olib tursam bo‘ladimi?" }, hl: "borrow",
            note: { en: "borrow = I take it from you.", ru: "borrow — я беру у тебя.", uz: "borrow — men sendan olaman." },
          },
          {
            en: "Olga lent me five hundred roubles.", tr: { ru: "Ольга одолжила мне пятьсот рублей.", uz: "Olga menga besh yuz rubl qarz berdi." }, hl: "lent",
            note: { en: "lend → lent: Olga gave the money to me.", ru: "lend → lent: Ольга дала деньги мне.", uz: "lend → lent: Olga pulni menga berdi." },
          },
          { en: "Here's your receipt and your change.", tr: { ru: "Вот ваш чек и сдача.", uz: "Mana chekingiz va qaytimingiz." }, hl: "change" },
          { en: "There's a big sale today — everything is half price.", tr: { ru: "Сегодня большая распродажа — всё за полцены.", uz: "Bugun katta chegirma — hamma narsa yarim narxda." }, hl: "sale" },
          { en: "It's a beautiful flat, but we can't afford it.", tr: { ru: "Квартира прекрасная, но она нам не по карману.", uz: "Kvartira juda chiroyli, lekin unga pulimiz yetmaydi." }, hl: "can't afford" },
          { en: "These trainers are cheap, but those are really expensive.", tr: { ru: "Эти кроссовки дешёвые, а те очень дорогие.", uz: "Bu krossovkalar arzon, anavilari esa juda qimmat." }, hl: "cheap" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cost", ipa: "/kɒst/", pos: "verb", def: { en: "to have a price (cost – cost – cost)", ru: "иметь цену, стоить (cost – cost – cost)", uz: "narxga ega bo‘lmoq, turmoq (cost – cost – cost)" }, tr: { ru: "стоить", uz: "turmoq (narxi)" }, ex: "The tickets cost 15 dollars each.", exTr: { ru: "Билеты стоят по 15 долларов.", uz: "Chiptalar har biri 15 dollar turadi." } },
          { w: "price", ipa: "/praɪs/", pos: "noun", def: { en: "the money you must pay for something", ru: "деньги, которые надо заплатить за вещь", uz: "biror narsa uchun to‘lash kerak bo‘lgan pul" }, tr: { ru: "цена", uz: "narx" }, ex: "The price is on the label.", exTr: { ru: "Цена указана на ярлыке.", uz: "Narxi yorliqda yozilgan." } },
          { w: "pay", ipa: "/peɪ/", pos: "verb", def: { en: "to give money for something (pay – paid – paid); pay for a thing", ru: "давать деньги за что-то (pay – paid – paid); pay for + вещь", uz: "biror narsa uchun pul bermoq (pay – paid – paid); pay for + narsa" }, tr: { ru: "платить", uz: "to‘lamoq" }, ex: "Who paid for dinner?", exTr: { ru: "Кто заплатил за ужин?", uz: "Kechki ovqat uchun kim to‘ladi?" } },
          { w: "spend", ipa: "/spend/", pos: "verb", def: { en: "to use money to buy things (spend – spent – spent); spend money on something", ru: "тратить деньги на покупки (spend – spent – spent); spend money on", uz: "xarid uchun pul sarflamoq (spend – spent – spent); spend money on" }, tr: { ru: "тратить", uz: "sarflamoq" }, ex: "I spent too much on presents.", exTr: { ru: "Я потратил слишком много на подарки.", uz: "Sovg‘alarga juda ko‘p pul sarfladim." } },
          { w: "save", ipa: "/seɪv/", pos: "verb", def: { en: "to keep money and not spend it", ru: "сохранять деньги, не тратить их", uz: "pulni sarflamasdan saqlab qo‘ymoq" }, tr: { ru: "копить, экономить", uz: "jamg‘armoq, tejamoq" }, ex: "We save a little money every month.", exTr: { ru: "Мы откладываем немного денег каждый месяц.", uz: "Biz har oy ozgina pul jamg‘aramiz." } },
          { w: "borrow", ipa: "/ˈbɒr.əʊ/", pos: "verb", def: { en: "to take something from someone and give it back later", ru: "взять у кого-то вещь и потом вернуть", uz: "kimdandir biror narsani olib, keyin qaytarmoq" }, tr: { ru: "брать взаймы", uz: "qarz olmoq, olib turmoq" }, ex: "Can I borrow your umbrella?", exTr: { ru: "Можно взять твой зонт?", uz: "Soyaboningni olib tursam bo‘ladimi?" } },
          { w: "lend", ipa: "/lend/", pos: "verb", def: { en: "to give something to someone for a short time (lend – lent – lent)", ru: "дать кому-то вещь на время (lend – lent – lent)", uz: "kimgadir biror narsani vaqtincha bermoq (lend – lent – lent)" }, tr: { ru: "давать взаймы", uz: "qarz bermoq, berib turmoq" }, ex: "Could you lend me twenty dollars?", exTr: { ru: "Не одолжишь мне двадцать долларов?", uz: "Menga yigirma dollar qarz berib turolmaysanmi?" } },
          { w: "cash", ipa: "/kæʃ/", pos: "noun", def: { en: "money in coins and paper notes, not a card", ru: "деньги монетами и купюрами, не карта", uz: "tanga va qog‘oz pul, karta emas" }, tr: { ru: "наличные", uz: "naqd pul" }, ex: "I don't have any cash on me.", exTr: { ru: "У меня с собой нет наличных.", uz: "Yonimda naqd pul yo‘q." } },
          { w: "change", ipa: "/tʃeɪndʒ/", pos: "noun", def: { en: "the money you get back when you pay more than the price; also coins", ru: "деньги, которые вам возвращают, если вы дали больше цены; также мелочь", uz: "narxdan ko‘proq bersangiz, qaytariladigan pul; shuningdek mayda pul" }, tr: { ru: "сдача, мелочь", uz: "qaytim, mayda pul" }, ex: "Keep the change!", exTr: { ru: "Сдачи не надо!", uz: "Qaytimi kerak emas!" } },
          { w: "discount", ipa: "/ˈdɪs.kaʊnt/", pos: "noun", def: { en: "a lower price than usual", ru: "цена ниже обычной", uz: "odatdagidan past narx" }, tr: { ru: "скидка", uz: "chegirma" }, ex: "Students get a ten percent discount.", exTr: { ru: "Студенты получают скидку десять процентов.", uz: "Talabalarga o‘n foiz chegirma beriladi." } },
          { w: "sale", ipa: "/seɪl/", pos: "noun", def: { en: "a time when a shop sells things cheaper; on sale = cheaper now", ru: "время, когда магазин продаёт дешевле; on sale — сейчас дешевле", uz: "do‘kon arzonroq sotadigan payt; on sale — hozir arzonroq" }, tr: { ru: "распродажа", uz: "chegirmali savdo" }, ex: "I bought this coat in the winter sale.", exTr: { ru: "Я купила это пальто на зимней распродаже.", uz: "Bu paltoni qishki chegirmada sotib oldim." } },
          { w: "receipt", ipa: "/rɪˈsiːt/", pos: "noun", def: { en: "a piece of paper that shows what you bought and paid", ru: "бумажка, где видно, что вы купили и сколько заплатили", uz: "nima sotib olganingiz va qancha to‘laganingiz yozilgan qog‘oz" }, tr: { ru: "чек", uz: "chek" }, ex: "Can I have a receipt, please?", exTr: { ru: "Можно чек, пожалуйста?", uz: "Chek bera olasizmi, iltimos?" } },
          { w: "cheap", ipa: "/tʃiːp/", pos: "adjective", def: { en: "not costing a lot of money", ru: "стоящий немного денег", uz: "ko‘p pul turmaydigan" }, tr: { ru: "дешёвый", uz: "arzon" }, ex: "Fruit is cheap at the market in summer.", exTr: { ru: "Летом на рынке фрукты дешёвые.", uz: "Yozda bozorda meva arzon." } },
          { w: "expensive", ipa: "/ɪkˈspen.sɪv/", pos: "adjective", def: { en: "costing a lot of money", ru: "стоящий много денег", uz: "ko‘p pul turadigan" }, tr: { ru: "дорогой", uz: "qimmat" }, ex: "Taxis in London are very expensive.", exTr: { ru: "Такси в Лондоне очень дорогие.", uz: "Londonda taksi juda qimmat." } },
          { w: "afford", ipa: "/əˈfɔːd/", pos: "verb", def: { en: "to have enough money for something; often with can / can't", ru: "иметь достаточно денег на что-то; часто с can / can't", uz: "biror narsaga puli yetmoq; ko‘pincha can / can't bilan" }, tr: { ru: "позволить себе", uz: "puli yetmoq, qurbi yetmoq" }, ex: "We can't afford a holiday this year.", exTr: { ru: "В этом году мы не можем позволить себе отпуск.", uz: "Bu yil ta’tilga chiqishga pulimiz yetmaydi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Excuse me, how much does this scarf cost?", tr: { ru: "Извините, сколько стоит этот шарф?", uz: "Kechirasiz, bu sharf qancha turadi?" } },
          { who: "Rustam", voice: "m", text: "It's twenty dollars. But today there's a sale, so you get a ten percent discount.", tr: { ru: "Двадцать долларов. Но сегодня распродажа, так что у вас скидка десять процентов.", uz: "Yigirma dollar. Lekin bugun chegirma, shuning uchun sizga o‘n foiz chegirma bo‘ladi." } },
          { who: "Sara", voice: "f", text: "Great! And how much are these cups?", tr: { ru: "Отлично! А сколько стоят эти чашки?", uz: "Zo‘r! Bu piyolalar-chi, qancha turadi?" } },
          { who: "Rustam", voice: "m", text: "Five dollars each.", tr: { ru: "По пять долларов.", uz: "Har biri besh dollar." } },
          { who: "Sara", voice: "f", text: "I'll take the scarf and two cups. Can I pay by card?", tr: { ru: "Я возьму шарф и две чашки. Можно картой?", uz: "Sharf va ikkita piyolani olaman. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Rustam", voice: "m", text: "Sorry, only in cash.", tr: { ru: "Извините, только наличными.", uz: "Kechirasiz, faqat naqd pul." } },
          { who: "Sara", voice: "f", text: "Oh no, I don't have enough cash. Anna, can you lend me ten dollars?", tr: { ru: "Ой, у меня не хватает наличных. Анна, одолжишь мне десять долларов?", uz: "Voy, naqd pulim yetmaydi. Anna, menga o‘n dollar qarz berib turasanmi?" } },
          { who: "Anna", voice: "f2", text: "Sure, here you are. You can pay me back tonight.", tr: { ru: "Конечно, держи. Вернёшь вечером.", uz: "Albatta, mana. Kechqurun qaytarib berasan." } },
          { who: "Sara", voice: "f", text: "Thanks! Here you are — thirty dollars.", tr: { ru: "Спасибо! Вот, пожалуйста, — тридцать долларов.", uz: "Rahmat! Mana, marhamat — o‘ttiz dollar." } },
          { who: "Rustam", voice: "m", text: "That's twenty-eight dollars, so here's your change — two dollars — and your receipt.", tr: { ru: "С вас двадцать восемь долларов, вот ваша сдача — два доллара — и чек.", uz: "Yigirma sakkiz dollar bo‘ldi, mana qaytimingiz — ikki dollar — va chekingiz." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Can you borrow me 100 dollars?", right: "Can you lend me 100 dollars?",
            why: { en: "When you ask someone to GIVE you money for a time, use lend. borrow = you take.", ru: "Когда просите кого-то ДАТЬ вам деньги на время — lend. borrow — это «взять» (вы сами берёте).", uz: "Kimdandir sizga vaqtincha pul BERISHni so‘rasangiz — lend. borrow — «olmoq» (o‘zingiz olasiz)." },
          },
          {
            wrong: "How much costs this bag?", right: "How much does this bag cost?",
            why: { en: "cost is a normal verb, so the question needs does: How much does it cost? Or say: How much is this bag?", ru: "cost — обычный глагол, поэтому в вопросе нужен does: How much does it cost? Или проще: How much is this bag?", uz: "cost — oddiy fe’l, shuning uchun so‘roq gapda does kerak: How much does it cost? Yoki oddiyroq: How much is this bag?" },
          },
          {
            wrong: "I paid the tickets.", right: "I paid for the tickets.",
            why: { en: "You pay FOR the thing you buy. You pay a person with no preposition: I paid the driver.", ru: "Платят ЗА покупку — pay for. Человеку — без предлога: I paid the driver.", uz: "Xarid UCHUN to‘lanadi — pay for. Odamga esa predlogsiz: I paid the driver." },
          },
          {
            wrong: "She spent all her money for clothes.", right: "She spent all her money on clothes.",
            why: { en: "spend money ON something.", ru: "Тратить деньги НА что-то — spend money on.", uz: "Biror narsaGA pul sarflamoq — spend money on." },
          },
          {
            wrong: "The price is very expensive.", right: "The price is very high.",
            why: { en: "Things are expensive or cheap; prices are high or low.", ru: "Вещь бывает expensive / cheap, а цена — high / low.", uz: "Narsa expensive / cheap bo‘ladi, narx esa high / low." },
          },
          {
            wrong: "I can't allow a new car.", right: "I can't afford a new car.",
            why: { en: "Не могу себе позволить = I can't afford. allow means give permission (разрешать, ruxsat bermoq).", ru: "«Не могу себе позволить» (нет денег) — I can't afford. allow значит «разрешать».", uz: "«Pulim yetmaydi» — I can't afford. allow esa «ruxsat bermoq» degani." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-money-e1", kind: "mc", instr: CHOOSE,
          prompt: "I forgot my pen. Can you ___ me yours?",
          options: ["lend", "borrow", "pay"], answer: 0,
          wrong: {
            1: { en: "borrow = take. Here you ask your friend to give you the pen.", ru: "borrow — взять. А здесь вы просите друга дать вам ручку.", uz: "borrow — olmoq. Bu yerda esa do‘stingizdan ruchka berishini so‘rayapsiz." },
          },
          hint: { en: "Your friend gives → ?", ru: "Друг даёт → ?", uz: "Do‘stingiz beradi → ?" },
          why: { en: "Can you lend me…? = Can you give me … for a short time?", ru: "Can you lend me…? — Можешь одолжить мне…?", uz: "Can you lend me…? — Menga … berib tura olasanmi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e2", kind: "mc", instr: CHOOSE,
          prompt: "It's raining. Can I ___ your umbrella?",
          options: ["lend", "borrow", "spend"], answer: 1,
          wrong: {
            0: { en: "With Can I…? you take the umbrella: borrow. (Can YOU lend me…? is also possible.)", ru: "С Can I…? вы сами берёте зонт — borrow. (Можно и Can YOU lend me…?)", uz: "Can I…? bilan soyabonni o‘zingiz olasiz — borrow. (Can YOU lend me…? ham bo‘ladi.)" },
          },
          hint: { en: "I take it → ?", ru: "Я беру → ?", uz: "Men olaman → ?" },
          why: { en: "Can I borrow your umbrella? — I take it and give it back later.", ru: "Can I borrow your umbrella? — я беру зонт и потом верну.", uz: "Can I borrow your umbrella? — soyabonni olaman va keyin qaytaraman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e3", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "cash", m: { en: "coins and paper money", ru: "монеты и бумажные деньги", uz: "tanga va qog‘oz pul" } },
            { en: "change", m: { en: "money you get back after paying", ru: "деньги, которые вам возвращают после оплаты", uz: "to‘lovdan keyin qaytariladigan pul" } },
            { en: "receipt", m: { en: "paper that shows what you paid", ru: "бумажка, где видно, сколько вы заплатили", uz: "qancha to‘laganingiz yozilgan qog‘oz" } },
            { en: "discount", m: { en: "a lower price", ru: "сниженная цена", uz: "pasaytirilgan narx" } },
            { en: "afford", m: { en: "have enough money for something", ru: "иметь достаточно денег на что-то", uz: "biror narsaga puli yetmoq" } },
          ],
          hint: { en: "Think about a visit to a shop.", ru: "Представьте поход в магазин.", uz: "Do‘konga borishni tasavvur qiling." },
          why: { en: "cash = наличные / naqd pul; change = сдача / qaytim; receipt = чек / chek; discount = скидка / chegirma; afford = позволить себе / puli yetmoq.", ru: "cash — наличные; change — сдача; receipt — чек; discount — скидка; afford — позволить себе.", uz: "cash — naqd pul; change — qaytim; receipt — chek; discount — chegirma; afford — puli yetmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e4", kind: "fill",
          instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
          prompt: "Excuse me, how much does this T-shirt ___?",
          answer: ["cost"],
          tr: { ru: "Извините, сколько стоит эта футболка?", uz: "Kechirasiz, bu futbolka qancha turadi?" },
          hint: { en: "After does, the verb has no -s.", ru: "После does глагол без -s.", uz: "does dan keyin fe’l -s siz keladi." },
          why: { en: "How much does it cost? — does + cost (no -s).", ru: "How much does it cost? — does + cost (без -s).", uz: "How much does it cost? — does + cost (-s siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "I never carry cash. I always pay ___ card.",
          answer: ["by"],
          tr: { ru: "Я никогда не ношу наличные. Я всегда плачу картой.", uz: "Men hech qachon naqd pul olib yurmayman. Doim karta bilan to‘layman." },
          hint: { en: "pay ___ card, pay in cash.", ru: "pay ___ card, pay in cash.", uz: "pay ___ card, pay in cash." },
          why: { en: "pay by card, but pay in cash.", ru: "pay by card (картой), но pay in cash (наличными).", uz: "pay by card (karta bilan), lekin pay in cash (naqd)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e6", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "My brother spends too much money ___ coffee.",
          answer: ["on"],
          tr: { ru: "Мой брат тратит слишком много денег на кофе.", uz: "Akam kofega juda ko‘p pul sarflaydi." },
          hint: { en: "spend money ___ something.", ru: "spend money ___ something.", uz: "spend money ___ something." },
          why: { en: "spend money on something.", ru: "Тратить деньги на что-то — spend money on.", uz: "Biror narsaga pul sarflamoq — spend money on." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e7", kind: "fix", instr: FIX,
          sentence: "I spent fifty dollars for new shoes.", at: 4, answer: ["on"],
          hint: { en: "spend + money + ? + thing", ru: "spend + деньги + ? + вещь", uz: "spend + pul + ? + narsa" },
          why: { en: "spend money on: I spent fifty dollars on new shoes.", ru: "spend money on: I spent fifty dollars on new shoes.", uz: "spend money on: I spent fifty dollars on new shoes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e8", kind: "fix", instr: FIX,
          sentence: "Can you borrow me your bike tomorrow?", at: 2, answer: ["lend"],
          hint: { en: "Your friend gives the bike to you.", ru: "Друг даёт велосипед вам.", uz: "Do‘stingiz velosipedni sizga beradi." },
          why: { en: "Can you lend me your bike? — lend = give for a short time.", ru: "Can you lend me your bike? — lend значит «дать на время».", uz: "Can you lend me your bike? — lend «vaqtincha bermoq» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "does", "this", "phone", "cost?"],
          tr: { ru: "Сколько стоит этот телефон?", uz: "Bu telefon qancha turadi?" },
          hint: { en: "How much + does + thing + cost?", ru: "How much + does + вещь + cost?", uz: "How much + does + narsa + cost?" },
          why: { en: "How much does this phone cost? — does comes before the subject.", ru: "How much does this phone cost? — does стоит перед подлежащим.", uz: "How much does this phone cost? — does egadan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e10", kind: "order", instr: ORDER,
          words: ["She", "spends", "all", "her", "money", "on", "books."], extra: ["for"],
          tr: { ru: "Она тратит все свои деньги на книги.", uz: "U butun pulini kitoblarga sarflaydi." },
          hint: { en: "all her money; one word is extra.", ru: "all her money; одно слово лишнее.", uz: "all her money; bitta so‘z ortiqcha." },
          why: { en: "spend + money + on: She spends all her money on books. for is extra.", ru: "spend + деньги + on: She spends all her money on books. for лишнее.", uz: "spend + pul + on: She spends all her money on books. for ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I can't afford a new car.", "The price is too expensive.", "Can I pay in cash?", "Can you lend me your car?", "I borrowed my sister my laptop."],
          answer: [0, 2, 3],
          hint: { en: "Check price + adjective, and borrow / lend.", ru: "Проверьте price + прилагательное и borrow / lend.", uz: "price + sifat va borrow / lend ni tekshiring." },
          why: { en: "A price is high, not expensive. I lent my sister my laptop (I gave it), not borrowed.", ru: "Цена high, а не expensive. I lent my sister my laptop (я дал), а не borrowed.", uz: "Narx high bo‘ladi, expensive emas. I lent my sister my laptop (men berdim), borrowed emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e12", kind: "listen", instr: LISTEN,
          say: "These headphones were forty dollars, but today they're on sale for twenty-five.",
          prompt: "How much are the headphones today?",
          options: ["40 dollars", "25 dollars", "15 dollars"], answer: 1,
          wrong: {
            0: { en: "40 dollars was the old price.", ru: "40 долларов — это старая цена.", uz: "40 dollar — eski narx." },
            2: { en: "15 is the discount (40 − 25), not the price.", ru: "15 — это размер скидки (40 − 25), а не цена.", uz: "15 — chegirma miqdori (40 − 25), narx emas." },
          },
          hint: { en: "Listen for today.", ru: "Слушайте слово today.", uz: "today so‘ziga quloq soling." },
          why: { en: "…today they're on sale for twenty-five.", ru: "…today they're on sale for twenty-five — сегодня со скидкой за двадцать пять.", uz: "…today they're on sale for twenty-five — bugun chegirmada yigirma besh dollar." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e13", kind: "listen", instr: LISTEN,
          say: "Sorry, we don't take cards. You can pay in cash, and there's a cash machine next door.",
          prompt: "How can you pay in this shop?",
          options: ["by card", "in cash", "online"], answer: 1,
          hint: { en: "We don't take cards…", ru: "We don't take cards… — карты не принимают.", uz: "We don't take cards… — karta qabul qilinmaydi." },
          why: { en: "You can pay in cash — cards are not OK here.", ru: "You can pay in cash — только наличными.", uz: "You can pay in cash — faqat naqd pul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e14", kind: "dict", instr: DICT,
          say: "Can I have a receipt, please?",
          answer: ["Can I have a receipt, please?", "Can I have a receipt please?"],
          hint: { en: "receipt: the p is silent.", ru: "receipt: буква p не читается.", uz: "receipt: p harfi o‘qilmaydi." },
          why: { en: "Can I have a receipt, please? — r-e-c-e-i-p-t.", ru: "Can I have a receipt, please? — пишется r-e-c-e-i-p-t.", uz: "Can I have a receipt, please? — r-e-c-e-i-p-t deb yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e15", kind: "fill",
          instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
          prompt: "I love that phone, but it's too expensive. I can't ___ it.",
          answer: ["afford"],
          tr: { ru: "Мне очень нравится этот телефон, но он слишком дорогой. Я не могу себе его позволить.", uz: "U telefon menga juda yoqadi, lekin juda qimmat. Unga pulim yetmaydi." },
          hint: { en: "not enough money → can't ___", ru: "не хватает денег → can't ___", uz: "pul yetmaydi → can't ___" },
          why: { en: "I can't afford it = I don't have enough money for it.", ru: "I can't afford it — мне не хватает на это денег.", uz: "I can't afford it — bunga pulim yetmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-money-e16", kind: "mc",
          instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
          prompt: "Which sentence is correct?",
          options: ["My friend lent me his car.", "My friend borrowed me his car.", "My friend lended me his car."], answer: 0,
          wrong: {
            1: { en: "The friend gives the car, so it is lend, not borrow.", ru: "Друг даёт машину — значит lend, а не borrow.", uz: "Do‘st mashinani beradi — demak lend, borrow emas." },
            2: { en: "lend is irregular: lend – lent – lent.", ru: "lend — неправильный глагол: lend – lent – lent.", uz: "lend — noto‘g‘ri fe’l: lend – lent – lent." },
          },
          hint: { en: "Who gives? And the past of lend?", ru: "Кто даёт? И какая прошедшая форма у lend?", uz: "Kim beradi? lend ning o‘tgan zamon shakli qanday?" },
          why: { en: "My friend lent me his car. — lend (give), past lent.", ru: "My friend lent me his car. — lend (дать), прошедшее lent.", uz: "My friend lent me his car. — lend (bermoq), o‘tgan zamoni lent." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. These are useful sentences for any shop or market.",
          ru: "Послушайте и повторите. Эти фразы пригодятся в любом магазине или на рынке.",
          uz: "Tinglang va takrorlang. Bu gaplar har qanday do‘kon yoki bozorda asqotadi.",
        },
        lines: [
          { voice: "f", text: "Excuse me, how much is this?", tr: { ru: "Извините, сколько это стоит?", uz: "Kechirasiz, bu qancha turadi?" } },
          { voice: "m", text: "Can I pay by card?", tr: { ru: "Можно заплатить картой?", uz: "Karta bilan to‘lasam bo‘ladimi?" } },
          { voice: "f2", text: "Is there a discount for students?", tr: { ru: "Для студентов есть скидка?", uz: "Talabalar uchun chegirma bormi?" } },
          { voice: "m2", text: "It's nice, but I can't afford it.", tr: { ru: "Красиво, но мне это не по карману.", uz: "Chiroyli, lekin pulim yetmaydi." } },
          { voice: "f", text: "Could I have a receipt, please?", tr: { ru: "Можно мне чек, пожалуйста?", uz: "Chek bera olasizmi, iltimos?" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about you and money. What do you spend money on? Do you save money — what for? Do you usually pay by card or in cash? Did you ever borrow or lend money?",
          ru: "Напишите о себе и деньгах. На что вы тратите деньги? Копите ли вы — на что? Обычно платите картой или наличными? Брали или давали когда-нибудь в долг?",
          uz: "O‘zingiz va pul haqida yozing. Pulingizni nimaga sarflaysiz? Pul jamg‘arasizmi — nima uchun? Odatda karta bilan to‘laysizmi yoki naqd? Hech qarz olganmisiz yoki qarz berganmisiz?",
        },
        tips: [
          { en: "spend money on…, pay for…, save for…", ru: "spend money on…, pay for…, save for…", uz: "spend money on…, pay for…, save for…" },
          { en: "borrow FROM someone, lend TO someone.", ru: "borrow FROM someone (взять у), lend TO someone (дать кому-то).", uz: "borrow FROM someone (kimdandir olmoq), lend TO someone (kimgadir bermoq)." },
        ],
        model: "I spend most of my money on food and transport. I also like books, so I often buy them online because they are cheaper there. I usually pay by card, but at the bazaar I pay in cash. This year I'm saving money for a new laptop, so I don't buy expensive coffee any more. Last month my friend Timur lent me fifty dollars for a train ticket to Samarkand. I paid him back after two weeks.",
        modelTr: {
          ru: "Большую часть денег я трачу на еду и транспорт. Ещё я люблю книги, поэтому часто покупаю их в интернете — там они дешевле. Обычно я плачу картой, но на базаре плачу наличными. В этом году я коплю на новый ноутбук, поэтому больше не покупаю дорогой кофе. В прошлом месяце мой друг Тимур одолжил мне пятьдесят долларов на билет на поезд до Самарканда. Я вернул ему деньги через две недели.",
          uz: "Pulimning ko‘p qismini ovqat va transportga sarflayman. Kitoblarni ham yaxshi ko‘raman, shuning uchun ularni ko‘pincha internetdan olaman — u yerda arzonroq. Odatda karta bilan to‘layman, lekin bozorda naqd pul bilan to‘layman. Bu yil yangi noutbuk uchun pul jamg‘aryapman, shuning uchun endi qimmat kofe sotib olmayman. O‘tgan oy do‘stim Timur menga Samarqandga poyezd chiptasi uchun ellik dollar qarz berdi. Men pulni ikki haftadan keyin qaytardim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-money-q1", kind: "mc", instr: CHOOSE,
        prompt: "I ___ twenty dollars from my brother. I'll give it back on Friday.",
        options: ["borrowed", "lent", "paid"], answer: 0,
        hint: { en: "from my brother = I took it.", ru: "from my brother — я взял у брата.", uz: "from my brother — akamdan oldim." },
        why: { en: "borrow FROM someone: I borrowed twenty dollars from my brother.", ru: "borrow FROM someone: I borrowed twenty dollars from my brother.", uz: "borrow FROM someone: I borrowed twenty dollars from my brother." },
      },
      {
        id: "a2-money-q2", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "Did you pay ___ the coffee, or did Aziz?",
        answer: ["for"],
        tr: { ru: "Это ты заплатил за кофе или Азиз?", uz: "Kofe uchun sen to‘ladingmi yoki Azizmi?" },
        hint: { en: "pay ___ the thing you buy.", ru: "pay ___ то, что покупаете.", uz: "pay ___ sotib olinadigan narsa." },
        why: { en: "pay for + thing: Did you pay for the coffee?", ru: "pay for + вещь: Did you pay for the coffee?", uz: "pay for + narsa: Did you pay for the coffee?" },
      },
      {
        id: "a2-money-q3", kind: "mc", instr: CHOOSE,
        prompt: "How much ___ these shoes cost?",
        options: ["do", "does", "are"], answer: 0,
        wrong: {
          1: { en: "shoes is plural, so do.", ru: "shoes — множественное число, поэтому do.", uz: "shoes — ko‘plikda, shuning uchun do." },
          2: { en: "With the verb cost we need do/does. (How much are these shoes? — without cost.)", ru: "С глаголом cost нужен do/does. (How much are these shoes? — без cost.)", uz: "cost fe’li bilan do/does kerak. (How much are these shoes? — cost siz.)" },
        },
        hint: { en: "shoes = they.", ru: "shoes = they.", uz: "shoes = they." },
        why: { en: "How much do these shoes cost? — plural subject → do.", ru: "How much do these shoes cost? — подлежащее во множественном числе → do.", uz: "How much do these shoes cost? — ega ko‘plikda → do." },
      },
      {
        id: "a2-money-q4", kind: "fix", instr: FIX,
        sentence: "We can't allow a holiday this year.", at: 2, answer: ["afford"],
        hint: { en: "not enough money → ?", ru: "не хватает денег → ?", uz: "pul yetmaydi → ?" },
        why: { en: "We can't afford a holiday. — allow means give permission.", ru: "We can't afford a holiday. — allow значит «разрешать».", uz: "We can't afford a holiday. — allow «ruxsat bermoq» degani." },
      },
      {
        id: "a2-money-q5", kind: "fill",
        instr: { en: "Write the past form of spend.", ru: "Напишите прошедшую форму глагола spend.", uz: "spend fe’lining o‘tgan zamon shaklini yozing." },
        prompt: "She ___ a lot of money on taxis last month.",
        answer: ["spent"],
        tr: { ru: "В прошлом месяце она потратила много денег на такси.", uz: "O‘tgan oy u taksiga ko‘p pul sarfladi." },
        hint: { en: "spend is irregular.", ru: "spend — неправильный глагол.", uz: "spend — noto‘g‘ri fe’l." },
        why: { en: "spend – spent – spent: She spent a lot on taxis.", ru: "spend – spent – spent: She spent a lot on taxis.", uz: "spend – spent – spent: She spent a lot on taxis." },
      },
    ],
  },
  {
    id: "a2-verbs-prep", level: "a2", unit: "a2-u14", title: "Verb + preposition: listen to, wait for",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to use common verbs with the right preposition — listen to, wait for, look at, look for, depend on, agree with and more — ask questions like Who are you waiting for? and stop translating prepositions from Russian or Uzbek.",
      ru: "Вы научитесь употреблять частые глаголы с нужным предлогом — listen to, wait for, look at, look for, depend on, agree with и другие, — задавать вопросы вроде Who are you waiting for? и перестанете переводить предлоги с русского.",
      uz: "Siz ko‘p ishlatiladigan fe’llarni kerakli predlog bilan qo‘llashni o‘rganasiz — listen to, wait for, look at, look for, depend on, agree with va boshqalar — Who are you waiting for? kabi savollar bera olasiz va predloglarni o‘zbek tilidan tarjima qilmaydigan bo‘lasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Learn the verb and its preposition together", ru: "Учите глагол вместе с предлогом", uz: "Fe’lni predlogi bilan birga o‘rganing" },
        body: {
          en: "Many English verbs need a preposition before the object. Often your language has a different preposition, or no preposition at all. In Russian you say слушать музыку and ждать друга; in Uzbek musiqa tinglamoq and do‘stni kutmoq. But in English: listen TO music, wait FOR a friend. Russian зависеть ОТ and Uzbek -ga bog‘liq become depend ON. So do not translate the preposition — learn the verb and the preposition as one block.",
          ru: "Многие английские глаголы требуют предлога перед дополнением. Часто в русском предлог другой или его нет совсем. По-русски «слушать музыку», «ждать друга», а по-английски listen TO music, wait FOR a friend. «Зависеть ОТ» — depend ON, «согласен С тобой» — agree WITH you (и без am!). Поэтому не переводите предлог дословно — запоминайте глагол и предлог как один блок.",
          uz: "Ko‘p inglizcha fe’llar to‘ldiruvchidan oldin predlog talab qiladi. Ko‘pincha o‘zbek tilida bunday predlog yo‘q yoki boshqacha bo‘ladi. O‘zbekcha «musiqa tinglamoq», «do‘stni kutmoq», inglizcha esa listen TO music, wait FOR a friend. «-ga bog‘liq» — depend ON, «sen bilan roziman» — I agree WITH you (am siz!). Shuning uchun predlogni so‘zma-so‘z tarjima qilmang — fe’l va predlogni bitta blok sifatida yodlang.",
        },
        rules: [
          { en: "listen to music · wait for a bus · look at a picture · look for my keys (= try to find)", ru: "listen to music — слушать музыку · wait for a bus — ждать автобус · look at a picture — смотреть на картину · look for my keys — искать ключи", uz: "listen to music — musiqa tinglamoq · wait for a bus — avtobus kutmoq · look at a picture — rasmga qaramoq · look for my keys — kalitlarimni qidirmoq" },
          { en: "talk to a person about a thing · think about (in your mind) · think of (your opinion): What do you think of my new phone?", ru: "talk to a person about a thing — говорить с кем-то о чём-то · think about — думать о · think of — мнение: What do you think of my new phone? (Как тебе мой новый телефон?)", uz: "talk to a person about a thing — kimdir bilan nima haqidadir gaplashmoq · think about — o‘ylamoq · think of — fikr: What do you think of my new phone? (Yangi telefonim senga qanday?)" },
          { en: "depend on · belong to · agree with · worry about · pay for · ask for (= say you want something)", ru: "depend on — зависеть от · belong to — принадлежать · agree with — соглашаться с · worry about — волноваться о · pay for — платить за · ask for — просить что-то", uz: "depend on — -ga bog‘liq bo‘lmoq · belong to — -ga tegishli bo‘lmoq · agree with — bilan rozi bo‘lmoq · worry about — haqida xavotirlanmoq · pay for — uchun to‘lamoq · ask for — biror narsa so‘ramoq" },
          { en: "After the preposition use an object pronoun: wait for me, listen to him, look at them.", ru: "После предлога — объектное местоимение: wait for me, listen to him, look at them.", uz: "Predlogdan keyin obyekt olmoshi keladi: wait for me, listen to him, look at them." },
        ],
        pattern: "verb + preposition + object: wait for + him / the bus",
      },
      {
        t: "explain",
        head: { en: "Questions, and verbs with NO preposition", ru: "Вопросы и глаголы БЕЗ предлога", uz: "Savollar va predlogSIZ fe’llar" },
        body: {
          en: "In wh-questions the preposition usually goes at the END: Who are you waiting for? What are you looking at? Who does this phone belong to? When there is no object, there is no preposition: Listen! I'm waiting. It depends. Be careful with the opposite mistake: some verbs have NO preposition in English, but learners add one: call someone (not call to), answer a question (not answer to), discuss a plan (not discuss about), enter a room (not enter into). And ask is different from ask for: ask a person a question, but ask for a thing you want.",
          ru: "В вопросах с вопросительным словом предлог обычно стоит В КОНЦЕ: Who are you waiting for? (Кого ты ждёшь?) What are you looking at? (На что ты смотришь?) Who does this phone belong to? (Чей это телефон?) Если дополнения нет, предлога тоже нет: Listen! I'm waiting. It depends. (Смотря как.) Осторожно с обратной ошибкой: у некоторых глаголов в английском предлога НЕТ, а учащиеся его добавляют: call someone (не call to), answer a question (не answer to), discuss a plan (не discuss about — «обсуждать о» тоже нельзя), enter a room (не enter into). И ask ≠ ask for: ask — спросить человека, ask for — попросить что-то.",
          uz: "So‘roq so‘zli savollarda predlog odatda OXIRIDA turadi: Who are you waiting for? (Kimni kutyapsan?) What are you looking at? (Nimaga qarayapsan?) Who does this phone belong to? (Bu telefon kimniki?) To‘ldiruvchi bo‘lmasa, predlog ham bo‘lmaydi: Listen! I'm waiting. It depends. (Vaziyatga bog‘liq.) Teskari xatodan ehtiyot bo‘ling: ba’zi fe’llarda ingliz tilida predlog YO‘Q, lekin o‘quvchilar qo‘shib yuborishadi: call someone (call to emas), answer a question (answer to emas), discuss a plan (discuss about emas), enter a room (enter into emas). ask va ask for farqli: ask — odamdan so‘ramoq, ask for — biror narsani so‘rab olmoq.",
        },
        rules: [
          { en: "Who are you waiting for? · What are you listening to? — preposition at the end", ru: "Who are you waiting for? · What are you listening to? — предлог в конце", uz: "Who are you waiting for? · What are you listening to? — predlog oxirida" },
          { en: "No object → no preposition: Listen! · I'm waiting. · It depends.", ru: "Нет дополнения → нет предлога: Listen! · I'm waiting. · It depends.", uz: "To‘ldiruvchi yo‘q → predlog yo‘q: Listen! · I'm waiting. · It depends." },
          { en: "NO preposition: call my mum · answer the question · discuss the plan · enter the room", ru: "БЕЗ предлога: call my mum · answer the question · discuss the plan · enter the room", uz: "PredlogSIZ: call my mum · answer the question · discuss the plan · enter the room" },
          { en: "ask + person: I asked the teacher. · ask for + thing: I asked the waiter for the bill.", ru: "ask + человек: I asked the teacher. (спросил) · ask for + вещь: I asked the waiter for the bill. (попросил счёт)", uz: "ask + odam: I asked the teacher. (so‘radim) · ask for + narsa: I asked the waiter for the bill. (hisobni so‘radim)" },
        ],
        pattern: "Who / What + question + verb + preposition?",
      },
      {
        t: "examples",
        items: [
          { en: "I listen to podcasts on the bus.", tr: { ru: "Я слушаю подкасты в автобусе.", uz: "Men avtobusda podkast tinglayman." }, hl: "listen to" },
          {
            en: "We waited for the bus for forty minutes.", tr: { ru: "Мы ждали автобус сорок минут.", uz: "Biz avtobusni qirq daqiqa kutdik." }, hl: "waited for",
            note: { en: "wait for + who/what; the second for = how long.", ru: "wait for + кого/что; второе for — «в течение».", uz: "wait for + kim/nima; ikkinchi for — «davomida»." },
          },
          { en: "Look at this photo of Bukhara!", tr: { ru: "Посмотри на это фото Бухары!", uz: "Buxoroning mana bu suratiga qara!" }, hl: "Look at" },
          { en: "I'm looking for my keys. Have you seen them?", tr: { ru: "Я ищу ключи. Ты их не видел?", uz: "Kalitlarimni qidiryapman. Ko‘rmadingmi?" }, hl: "looking for" },
          { en: "Dilnoza often thinks about her future.", tr: { ru: "Дильноза часто думает о своём будущем.", uz: "Dilnoza ko‘pincha kelajagi haqida o‘ylaydi." }, hl: "thinks about" },
          {
            en: "What do you think of my new haircut?", tr: { ru: "Как тебе моя новая стрижка?", uz: "Yangi soch turmagim senga qanday?" }, hl: "think of",
            note: { en: "What do you think of…? = asking for an opinion.", ru: "What do you think of…? — вопрос о мнении.", uz: "What do you think of…? — fikr so‘rash." },
          },
          { en: "Can I talk to you about the project?", tr: { ru: "Можно с тобой поговорить о проекте?", uz: "Sen bilan loyiha haqida gaplashsam bo‘ladimi?" }, hl: "talk to you about" },
          { en: "Our plans depend on the weather.", tr: { ru: "Наши планы зависят от погоды.", uz: "Rejalarimiz ob-havoga bog‘liq." }, hl: "depend on" },
          { en: "Whose bag is this? — It belongs to Timur.", tr: { ru: "Чья это сумка? — Тимура.", uz: "Bu sumka kimniki? — Timurniki." }, hl: "belongs to" },
          { en: "I agree with you. It's a good idea.", tr: { ru: "Я с тобой согласен. Хорошая идея.", uz: "Sen bilan roziman. Yaxshi fikr." }, hl: "agree with" },
          { en: "Don't worry about the test. You're ready.", tr: { ru: "Не волнуйся из-за теста. Ты готов.", uz: "Test haqida xavotir olma. Sen tayyorsan." }, hl: "worry about" },
          {
            en: "Who are you waiting for?", tr: { ru: "Кого ты ждёшь?", uz: "Kimni kutyapsan?" }, hl: "waiting for",
            note: { en: "In questions the preposition goes at the end.", ru: "В вопросе предлог стоит в конце.", uz: "Savolda predlog oxirida turadi." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "listen to", ipa: "/ˈlɪs.ən tuː/", pos: "verb + preposition", def: { en: "to give attention to sounds or to a person speaking", ru: "внимательно слушать звуки или говорящего человека", uz: "tovushlar yoki gapirayotgan odamni diqqat bilan eshitmoq" }, tr: { ru: "слушать", uz: "tinglamoq" }, ex: "Listen to me, please.", exTr: { ru: "Послушай меня, пожалуйста.", uz: "Meni tingla, iltimos." } },
          { w: "wait for", ipa: "/ˈweɪt fɔː/", pos: "verb + preposition", def: { en: "to stay until someone comes or something happens", ru: "оставаться, пока кто-то не придёт или что-то не случится", uz: "kimdir kelguncha yoki biror narsa bo‘lguncha turmoq" }, tr: { ru: "ждать", uz: "kutmoq" }, ex: "I'll wait for you at the metro.", exTr: { ru: "Я подожду тебя у метро.", uz: "Seni metro oldida kutaman." } },
          { w: "look at", ipa: "/ˈlʊk æt/", pos: "verb + preposition", def: { en: "to turn your eyes to something", ru: "направить взгляд на что-то", uz: "biror narsaga nigoh tashlamoq" }, tr: { ru: "смотреть на", uz: "qaramoq" }, ex: "Look at the board, please.", exTr: { ru: "Посмотрите на доску, пожалуйста.", uz: "Doskaga qarang, iltimos." } },
          { w: "look for", ipa: "/ˈlʊk fɔː/", pos: "verb + preposition", def: { en: "to try to find something or someone", ru: "пытаться найти кого-то или что-то", uz: "kimnidir yoki nimanidir topishga urinmoq" }, tr: { ru: "искать", uz: "qidirmoq" }, ex: "She is looking for a new job.", exTr: { ru: "Она ищет новую работу.", uz: "U yangi ish qidiryapti." } },
          { w: "think about", ipa: "/ˈθɪŋk əˌbaʊt/", pos: "verb + preposition", def: { en: "to have something in your mind; think of = have an opinion or an idea", ru: "держать что-то в мыслях; think of — иметь мнение или идею", uz: "biror narsa haqida o‘ylamoq; think of — fikrga yoki g‘oyaga ega bo‘lmoq" }, tr: { ru: "думать о", uz: "haqida o‘ylamoq" }, ex: "I'm thinking about my holiday.", exTr: { ru: "Я думаю о своём отпуске.", uz: "Ta’tilim haqida o‘ylayapman." } },
          { w: "talk to", ipa: "/ˈtɔːk tuː/", pos: "verb + preposition", def: { en: "to speak with someone; talk about = the topic", ru: "разговаривать с кем-то; talk about — о чём", uz: "kimdir bilan gaplashmoq; talk about — nima haqida" }, tr: { ru: "говорить с", uz: "bilan gaplashmoq" }, ex: "I need to talk to my manager.", exTr: { ru: "Мне нужно поговорить с менеджером.", uz: "Rahbarim bilan gaplashishim kerak." } },
          { w: "depend on", ipa: "/dɪˈpend ɒn/", pos: "verb + preposition", def: { en: "to change because of something else", ru: "меняться в зависимости от чего-то", uz: "boshqa narsaga qarab o‘zgarmoq" }, tr: { ru: "зависеть от", uz: "-ga bog‘liq bo‘lmoq" }, ex: "The price depends on the size.", exTr: { ru: "Цена зависит от размера.", uz: "Narx o‘lchamga bog‘liq." } },
          { w: "belong to", ipa: "/bɪˈlɒŋ tuː/", pos: "verb + preposition", def: { en: "to be someone's (property)", ru: "быть чьей-то собственностью", uz: "kimningdir mulki bo‘lmoq" }, tr: { ru: "принадлежать", uz: "-ga tegishli bo‘lmoq" }, ex: "This car belongs to my uncle.", exTr: { ru: "Эта машина принадлежит моему дяде.", uz: "Bu mashina amakimga tegishli." } },
          { w: "agree with", ipa: "/əˈɡriː wɪð/", pos: "verb + preposition", def: { en: "to have the same opinion as someone", ru: "иметь то же мнение, что и кто-то", uz: "kimdir bilan bir xil fikrda bo‘lmoq" }, tr: { ru: "соглашаться с", uz: "bilan rozi bo‘lmoq" }, ex: "I don't agree with him.", exTr: { ru: "Я с ним не согласен.", uz: "Men u bilan rozi emasman." } },
          { w: "worry about", ipa: "/ˈwʌr.i əˌbaʊt/", pos: "verb + preposition", def: { en: "to think a lot about problems and feel bad", ru: "много думать о проблемах и переживать", uz: "muammolar haqida ko‘p o‘ylab, bezovta bo‘lmoq" }, tr: { ru: "волноваться о", uz: "haqida xavotirlanmoq" }, ex: "My mum worries about me.", exTr: { ru: "Мама волнуется за меня.", uz: "Onam men haqimda xavotirlanadi." } },
          { w: "ask for", ipa: "/ˈɑːsk fɔː/", pos: "verb + preposition", def: { en: "to say that you want something", ru: "сказать, что вы хотите что-то получить", uz: "biror narsani olishni xohlashingizni aytmoq" }, tr: { ru: "просить", uz: "so‘ramoq (biror narsani)" }, ex: "He asked for a glass of water.", exTr: { ru: "Он попросил стакан воды.", uz: "U bir stakan suv so‘radi." } },
          { w: "pay for", ipa: "/ˈpeɪ fɔː/", pos: "verb + preposition", def: { en: "to give money for something you buy", ru: "давать деньги за покупку", uz: "xarid uchun pul bermoq" }, tr: { ru: "платить за", uz: "uchun to‘lamoq" }, ex: "Let me pay for the taxi.", exTr: { ru: "Давай я заплачу за такси.", uz: "Taksi uchun men to‘lay." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Sorry I'm late! Were you waiting for a long time?", tr: { ru: "Извини, что опоздал! Ты долго ждала?", uz: "Kechirasan, kechikdim! Uzoq kutdingmi?" } },
          { who: "Madina", voice: "f", text: "No, only ten minutes. I was listening to a podcast.", tr: { ru: "Нет, всего десять минут. Я слушала подкаст.", uz: "Yo‘q, atigi o‘n daqiqa. Podkast tinglayotgandim." } },
          { who: "Aziz", voice: "m", text: "I was looking for my phone. It was in my brother's room!", tr: { ru: "Я искал телефон. Он был в комнате брата!", uz: "Telefonimni qidirayotgandim. U ukamning xonasida ekan!" } },
          { who: "Madina", voice: "f", text: "Ha! Listen, I want to talk to you about Saturday. What do you think of a trip to Samarkand?", tr: { ru: "Ха! Слушай, хочу поговорить с тобой о субботе. Как тебе идея съездить в Самарканд?", uz: "Ha! Qara, sen bilan shanba haqida gaplashmoqchiman. Samarqandga sayohat qilish haqida nima deysan?" } },
          { who: "Aziz", voice: "m", text: "Sounds great, but it depends on the weather.", tr: { ru: "Звучит здорово, но это зависит от погоды.", uz: "Zo‘r eshitiladi, lekin bu ob-havoga bog‘liq." } },
          { who: "Madina", voice: "f", text: "I agree with you. Let's look at the forecast.", tr: { ru: "Согласна. Давай посмотрим прогноз.", uz: "Roziman. Keling, ob-havo ma’lumotiga qaraymiz." } },
          { who: "Aziz", voice: "m", text: "Sunny all weekend! Don't worry about the train tickets — I'll pay for them.", tr: { ru: "Все выходные солнечно! Не переживай за билеты на поезд — я за них заплачу.", uz: "Dam olish kunlari quyoshli! Poyezd chiptalari haqida xavotir olma — ular uchun men to‘layman." } },
          { who: "Madina", voice: "f", text: "Thank you! Now let's ask the waiter for the menu. I'm hungry.", tr: { ru: "Спасибо! А теперь давай попросим у официанта меню. Я голодная.", uz: "Rahmat! Endi ofitsiantdan menyu so‘raymiz. Qornim och." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm waiting him.", right: "I'm waiting for him.",
            why: { en: "wait always needs for before the person or thing.", ru: "После wait перед человеком или предметом всегда нужен for («ждать его» — wait for him).", uz: "wait dan keyin odam yoki narsadan oldin doim for kerak (uni kutmoq — wait for him)." },
          },
          {
            wrong: "I listen music every day.", right: "I listen to music every day.",
            why: { en: "listen needs to before the object: listen to music.", ru: "После listen перед дополнением нужен to: listen to music.", uz: "listen dan keyin to‘ldiruvchidan oldin to kerak: listen to music." },
          },
          {
            wrong: "It depends from the weather.", right: "It depends on the weather.",
            why: { en: "Russian зависеть ОТ ≠ from. In English: depend on.", ru: "«Зависеть ОТ» — не from, а on: depend on.", uz: "«-ga bog‘liq» — from emas, on: depend on." },
          },
          {
            wrong: "I am agree you.", right: "I agree with you.",
            why: { en: "agree is a verb — no am. And it needs with before the person.", ru: "agree — глагол, am не нужен. И перед человеком нужен with: I agree with you.", uz: "agree — fe’l, am kerak emas. Odamdan oldin esa with kerak: I agree with you." },
          },
          {
            wrong: "This bag belongs me.", right: "This bag belongs to me.",
            why: { en: "belong to + person.", ru: "belong to + человек.", uz: "belong to + odam." },
          },
          {
            wrong: "We discussed about the plan.", right: "We discussed the plan.",
            why: { en: "discuss has NO preposition (but talk about does).", ru: "discuss — БЕЗ предлога (а вот talk about — с предлогом).", uz: "discuss — predlogSIZ (talk about esa predlog bilan)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e1", kind: "mc", instr: CHOOSE,
          prompt: "I'm ___ my glasses. I can't find them anywhere.",
          options: ["looking at", "looking for", "waiting for"], answer: 1,
          wrong: {
            0: { en: "look at = turn your eyes to something you can see. You can't find the glasses.", ru: "look at — смотреть на то, что видно. А очки найти не можете.", uz: "look at — ko‘rinib turgan narsaga qaramoq. Ko‘zoynakni esa topa olmayapsiz." },
          },
          hint: { en: "I can't find them → I try to find them.", ru: "Не могу найти → пытаюсь найти.", uz: "Topa olmayapman → topishga urinyapman." },
          why: { en: "look for = try to find: I'm looking for my glasses.", ru: "look for — искать: I'm looking for my glasses.", uz: "look for — qidirmoq: I'm looking for my glasses." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e2", kind: "mc", instr: CHOOSE,
          prompt: "Please wait ___ me after the lesson.",
          options: ["for", "to", "-"], answer: 0,
          wrong: {
            2: { en: "In English wait needs a preposition before the person.", ru: "В английском после wait перед человеком нужен предлог.", uz: "Ingliz tilida wait dan keyin odamdan oldin predlog kerak." },
          },
          hint: { en: "wait ___ someone", ru: "wait ___ someone", uz: "wait ___ someone" },
          why: { en: "wait for someone: Please wait for me.", ru: "wait for someone: Please wait for me.", uz: "wait for someone: Please wait for me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e3", kind: "match",
          instr: { en: "Match each verb with its preposition.", ru: "Соедините глагол с его предлогом.", uz: "Har bir fe’lni o‘z predlogi bilan moslang." },
          pairs: [
            { en: "listen", m: { en: "… to music", ru: "… to music (слушать музыку)", uz: "… to music (musiqa tinglamoq)" } },
            { en: "depend", m: { en: "… on the weather", ru: "… on the weather (зависеть от погоды)", uz: "… on the weather (ob-havoga bog‘liq bo‘lmoq)" } },
            { en: "agree", m: { en: "… with you", ru: "… with you (согласен с тобой)", uz: "… with you (sen bilan roziman)" } },
            { en: "worry", m: { en: "… about the exam", ru: "… about the exam (волноваться из-за экзамена)", uz: "… about the exam (imtihon haqida xavotirlanmoq)" } },
            { en: "wait", m: { en: "… for the bus", ru: "… for the bus (ждать автобус)", uz: "… for the bus (avtobus kutmoq)" } },
          ],
          hint: { en: "Remember the examples from the lesson.", ru: "Вспомните примеры из урока.", uz: "Darsdagi misollarni eslang." },
          why: { en: "listen to · depend on · agree with · worry about · wait for.", ru: "listen to · depend on · agree with · worry about · wait for.", uz: "listen to · depend on · agree with · worry about · wait for." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e4", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "I think you're right. I agree ___ you.",
          answer: ["with"],
          tr: { ru: "Думаю, ты прав. Я с тобой согласен.", uz: "Menimcha, sen haqsan. Sen bilan roziman." },
          hint: { en: "agree ___ a person", ru: "agree ___ человек", uz: "agree ___ odam" },
          why: { en: "agree with someone.", ru: "Соглашаться с кем-то — agree with.", uz: "Kimdir bilan rozi bo‘lmoq — agree with." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e5", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "Are we going to the park? — I don't know. It depends ___ the weather.",
          answer: ["on"],
          tr: { ru: "Мы пойдём в парк? — Не знаю. Это зависит от погоды.", uz: "Bog‘ga boramizmi? — Bilmayman. Bu ob-havoga bog‘liq." },
          hint: { en: "Not from!", ru: "Не from!", uz: "from emas!" },
          why: { en: "depend on: It depends on the weather.", ru: "depend on: It depends on the weather.", uz: "depend on: It depends on the weather." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e6", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "Who does this phone belong ___?",
          answer: ["to"],
          tr: { ru: "Чей это телефон?", uz: "Bu telefon kimniki?" },
          hint: { en: "belong ___ someone; the preposition is at the end of the question.", ru: "belong ___ someone; в вопросе предлог в конце.", uz: "belong ___ someone; savolda predlog oxirida." },
          why: { en: "belong to — in a question it goes to the end: Who does it belong to?", ru: "belong to — в вопросе предлог уходит в конец: Who does it belong to?", uz: "belong to — savolda predlog oxiriga o‘tadi: Who does it belong to?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e7", kind: "fill",
          instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
          prompt: "Stop worrying ___ the exam. You studied a lot!",
          answer: ["about"],
          tr: { ru: "Хватит волноваться из-за экзамена. Ты много занимался!", uz: "Imtihon haqida xavotirlanishni bas qil. Ko‘p o‘qiding-ku!" },
          hint: { en: "worry ___ something", ru: "worry ___ something", uz: "worry ___ something" },
          why: { en: "worry about something.", ru: "Волноваться о чём-то — worry about.", uz: "Biror narsa haqida xavotirlanmoq — worry about." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e8", kind: "fix", instr: FIX,
          sentence: "I listen at music every evening.", at: 2, answer: ["to"],
          hint: { en: "Which preposition goes with listen?", ru: "Какой предлог идёт с listen?", uz: "listen bilan qaysi predlog keladi?" },
          why: { en: "listen to: I listen to music every evening.", ru: "listen to: I listen to music every evening.", uz: "listen to: I listen to music every evening." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e9", kind: "fix", instr: FIX,
          sentence: "The price depends from the size.", at: 3, answer: ["on"],
          hint: { en: "Don't translate зависеть от.", ru: "Не переводите «от» дословно.", uz: "Predlogni tarjima qilmang." },
          why: { en: "depend on: The price depends on the size.", ru: "depend on: The price depends on the size.", uz: "depend on: The price depends on the size." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e10", kind: "fix", instr: FIX,
          sentence: "I'm waiting to the bus to Chilanzar.", at: 2, answer: ["for"],
          hint: { en: "wait + ? + bus", ru: "wait + ? + bus", uz: "wait + ? + bus" },
          why: { en: "wait for: I'm waiting for the bus.", ru: "wait for: I'm waiting for the bus.", uz: "wait for: I'm waiting for the bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e11", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "looking", "at?"],
          tr: { ru: "На что ты смотришь?", uz: "Nimaga qarayapsan?" },
          hint: { en: "The preposition goes at the end.", ru: "Предлог стоит в конце.", uz: "Predlog oxirida turadi." },
          why: { en: "What are you looking at? — wh-word + are + you + -ing + preposition.", ru: "What are you looking at? — вопросительное слово + are + you + -ing + предлог.", uz: "What are you looking at? — so‘roq so‘z + are + you + -ing + predlog." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e12", kind: "order", instr: ORDER_Q,
          words: ["Who", "does", "this", "bag", "belong", "to?"],
          tr: { ru: "Чья это сумка?", uz: "Bu sumka kimniki?" },
          hint: { en: "Who + does + subject + verb + preposition?", ru: "Who + does + подлежащее + глагол + предлог?", uz: "Who + does + ega + fe’l + predlog?" },
          why: { en: "Who does this bag belong to? — the preposition is at the end.", ru: "Who does this bag belong to? — предлог в конце.", uz: "Who does this bag belong to? — predlog oxirida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["Can you call me tonight?", "Can you call to me tonight?", "We discussed the problem.", "I asked the waiter for some water.", "Please answer to my question."],
          answer: [0, 2, 3],
          hint: { en: "call, discuss and answer have no preposition.", ru: "У call, discuss и answer нет предлога.", uz: "call, discuss va answer predlogsiz." },
          why: { en: "call me ✓ · discussed the problem ✓ · asked … for water ✓. Not call to me, not answer to my question.", ru: "call me ✓ · discussed the problem ✓ · asked … for water ✓. Нельзя call to me и answer to my question.", uz: "call me ✓ · discussed the problem ✓ · asked … for water ✓. call to me va answer to my question — xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e14", kind: "mc", instr: CHOOSE,
          prompt: "These jeans are too small. I'll ask the shop assistant ___ a bigger size.",
          options: ["for", "about", "to"], answer: 0,
          hint: { en: "You want to get something.", ru: "Вы хотите что-то получить.", uz: "Siz biror narsa olmoqchisiz." },
          why: { en: "ask for = say you want something: ask for a bigger size.", ru: "ask for — попросить что-то: ask for a bigger size.", uz: "ask for — biror narsani so‘ramoq: ask for a bigger size." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e15", kind: "listen", instr: LISTEN,
          say: "Sorry, I can't talk now. I'm waiting for the doctor. I'll call you back later.",
          prompt: "What is the speaker doing?",
          options: ["waiting for the doctor", "talking to the doctor", "looking for the doctor"], answer: 0,
          hint: { en: "Listen for I'm …ing.", ru: "Слушайте I'm …ing.", uz: "I'm …ing ga quloq soling." },
          why: { en: "I'm waiting for the doctor.", ru: "I'm waiting for the doctor. — Я жду врача.", uz: "I'm waiting for the doctor. — Shifokorni kutyapman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e16", kind: "listen", instr: LISTEN,
          say: "Whose jacket is this? Does it belong to Olga? No, Olga's jacket is red. I think it belongs to Sara.",
          prompt: "Who does the jacket belong to?",
          options: ["Olga", "Sara", "Tom"], answer: 1,
          wrong: {
            0: { en: "Olga's jacket is red — this one isn't hers.", ru: "Куртка Ольги красная — эта не её.", uz: "Olganing kurtkasi qizil — bu uniki emas." },
          },
          hint: { en: "Listen to the last sentence.", ru: "Слушайте последнее предложение.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "I think it belongs to Sara.", ru: "I think it belongs to Sara. — Думаю, это куртка Сары.", uz: "I think it belongs to Sara. — Menimcha, bu Saraniki." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-verbs-prep-e17", kind: "dict", instr: DICT,
          say: "We waited for him for an hour.",
          answer: ["We waited for him for an hour."],
          hint: { en: "Two times for.", ru: "Два раза for.", uz: "Ikki marta for." },
          why: { en: "wait for him + for an hour (how long).", ru: "wait for him (кого) + for an hour (сколько времени).", uz: "wait for him (kimni) + for an hour (qancha vaqt)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say the verb and the preposition together, like one word.",
          ru: "Послушайте и повторите. Произносите глагол и предлог вместе, как одно слово.",
          uz: "Tinglang va takrorlang. Fe’l va predlogni birga, bitta so‘zdek ayting.",
        },
        lines: [
          { voice: "f", text: "Who are you waiting for?", tr: { ru: "Кого ты ждёшь?", uz: "Kimni kutyapsan?" } },
          { voice: "m", text: "I agree with you.", tr: { ru: "Я с тобой согласен.", uz: "Sen bilan roziman." } },
          { voice: "f2", text: "It depends on the price.", tr: { ru: "Это зависит от цены.", uz: "Bu narxga bog‘liq." } },
          { voice: "m2", text: "What are you listening to?", tr: { ru: "Что ты слушаешь?", uz: "Nima tinglayapsan?" } },
          { voice: "f", text: "Don't worry about me.", tr: { ru: "Не волнуйся за меня.", uz: "Men haqimda xavotir olma." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write a message to a friend about your last weekend or your plans for the next one. Use at least five verbs with prepositions (listen to, wait for, look for, talk to, depend on, worry about, pay for…).",
          ru: "Напишите сообщение другу о прошедших выходных или о планах на следующие. Используйте минимум пять глаголов с предлогами (listen to, wait for, look for, talk to, depend on, worry about, pay for…).",
          uz: "Do‘stingizga o‘tgan dam olish kunlari yoki keyingilariga rejalaringiz haqida xabar yozing. Kamida beshta predlogli fe’l ishlating (listen to, wait for, look for, talk to, depend on, worry about, pay for…).",
        },
        tips: [
          { en: "Underline each verb + preposition in your text and check it.", ru: "Подчеркните каждый глагол с предлогом и проверьте его.", uz: "Har bir fe’l + predlogning tagiga chizing va tekshiring." },
          { en: "No preposition with call, discuss, answer.", ru: "С call, discuss, answer предлог не нужен.", uz: "call, discuss, answer bilan predlog kerak emas." },
        ],
        model: "Hi Sara! My weekend was busy. On Saturday morning I was looking for a present for my sister, and I found a nice scarf at the bazaar. Then I waited for my friends at the café for half an hour! In the evening we listened to music and talked about our summer plans. We want to go to Bukhara, but it depends on the price of the tickets. Don't worry about me — I'm fine! Call me soon.",
        modelTr: {
          ru: "Привет, Сара! Выходные были насыщенные. В субботу утром я искала подарок для сестры и нашла красивый шарф на базаре. Потом я полчаса ждала друзей в кафе! Вечером мы слушали музыку и говорили о планах на лето. Мы хотим поехать в Бухару, но это зависит от цены билетов. Не волнуйся за меня — у меня всё хорошо! Позвони мне скорее.",
          uz: "Salom, Sara! Dam olish kunlarim sermashg‘ul o‘tdi. Shanba kuni ertalab singlimga sovg‘a qidirdim va bozordan chiroyli sharf topdim. Keyin kafeda do‘stlarimni yarim soat kutdim! Kechqurun musiqa tingladik va yozgi rejalarimiz haqida gaplashdik. Buxoroga bormoqchimiz, lekin bu chipta narxiga bog‘liq. Men haqimda xavotir olma — hammasi yaxshi! Tezroq qo‘ng‘iroq qil.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-verbs-prep-q1", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "Listen ___ me, please! This is important.",
        answer: ["to"],
        tr: { ru: "Послушай меня, пожалуйста! Это важно.", uz: "Meni tingla, iltimos! Bu muhim." },
        hint: { en: "listen ___ someone", ru: "listen ___ someone", uz: "listen ___ someone" },
        why: { en: "listen to someone: Listen to me.", ru: "listen to someone: Listen to me.", uz: "listen to someone: Listen to me." },
      },
      {
        id: "a2-verbs-prep-q2", kind: "fill",
        instr: { en: "Write the missing preposition.", ru: "Впишите пропущенный предлог.", uz: "Tushib qolgan predlogni yozing." },
        prompt: "I'm waiting ___ a call from the bank.",
        answer: ["for"],
        tr: { ru: "Я жду звонка из банка.", uz: "Bankdan qo‘ng‘iroq kutyapman." },
        hint: { en: "wait ___ something", ru: "wait ___ something", uz: "wait ___ something" },
        why: { en: "wait for: I'm waiting for a call.", ru: "wait for: I'm waiting for a call.", uz: "wait for: I'm waiting for a call." },
      },
      {
        id: "a2-verbs-prep-q3", kind: "fix", instr: FIX,
        sentence: "Sorry, I don't agree to you.", at: 4, answer: ["with"],
        hint: { en: "agree + ? + person", ru: "agree + ? + человек", uz: "agree + ? + odam" },
        why: { en: "agree with someone: I don't agree with you.", ru: "agree with someone: I don't agree with you.", uz: "agree with someone: I don't agree with you." },
      },
      {
        id: "a2-verbs-prep-q4", kind: "order", instr: ORDER_Q,
        words: ["Who", "is", "she", "talking", "to?"],
        tr: { ru: "С кем она разговаривает?", uz: "U kim bilan gaplashyapti?" },
        hint: { en: "The preposition goes at the end.", ru: "Предлог в конце.", uz: "Predlog oxirida." },
        why: { en: "Who is she talking to? — talk to, with to at the end of the question.", ru: "Who is she talking to? — talk to, предлог в конце вопроса.", uz: "Who is she talking to? — talk to, predlog savol oxirida." },
      },
      {
        id: "a2-verbs-prep-q5", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "Which sentence is correct?",
        options: ["It depends of the weather.", "It depends on the weather.", "It depends from the weather."], answer: 1,
        hint: { en: "depend + ?", ru: "depend + ?", uz: "depend + ?" },
        why: { en: "depend on — always on.", ru: "depend on — всегда on.", uz: "depend on — doim on." },
      },
    ],
  },
  {
    id: "a2-phrasal", level: "a2", unit: "a2-u14", title: "Phrasal verbs: get up, turn on, look for",
    mins: 15, skills: ["vocabulary", "reading", "listening"],
    goal: {
      en: "You will be able to understand and use 14 common phrasal verbs (get up, turn on, put on, look after, find out, give up…), guess their meaning from context and put it or them in the right place: turn it on.",
      ru: "Вы научитесь понимать и употреблять 14 частых фразовых глаголов (get up, turn on, put on, look after, find out, give up…), догадываться об их значении по контексту и правильно ставить it / them: turn it on.",
      uz: "Siz 14 ta ko‘p ishlatiladigan frazali fe’lni (get up, turn on, put on, look after, find out, give up…) tushunish va qo‘llashni, ma’nosini kontekstdan topishni hamda it / them ni to‘g‘ri joyga qo‘yishni o‘rganasiz: turn it on.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What is a phrasal verb?", ru: "Что такое фразовый глагол?", uz: "Frazali fe’l nima?" },
        body: {
          en: "A phrasal verb is a verb + a small word like up, on, off, out, back, after or for. Together they make one meaning, and it is often new: give = дать / bermoq, but give up = stop trying, or stop a habit. Some are easy to guess: come back = return, go out = leave home to have fun. Others you must learn: look after = take care of, find out = learn some information. Strategy: read the whole sentence and ask What happens here? The context usually shows the meaning.",
          ru: "Фразовый глагол — это глагол + маленькое слово: up, on, off, out, back, after, for. Вместе они дают одно значение, часто новое: give — давать, а give up — бросить (перестать что-то делать или пытаться). Некоторые легко понять: come back — вернуться, go out — выйти куда-то развлечься. Другие нужно запомнить: look after — заботиться, присматривать; find out — узнать (информацию). Стратегия: прочитайте всё предложение и спросите себя: «Что здесь происходит?» Контекст обычно подсказывает значение.",
          uz: "Frazali fe’l — bu fe’l + kichik so‘z: up, on, off, out, back, after, for. Ular birgalikda bitta, ko‘pincha yangi ma’no beradi: give — bermoq, give up esa — tashlamoq (biror ishni qilishni yoki urinishni to‘xtatmoq). Ba’zilarini topish oson: come back — qaytmoq, go out — dam olish uchun tashqariga chiqmoq. Boshqalarini yodlash kerak: look after — qaramoq, g‘amxo‘rlik qilmoq; find out — bilib olmoq (ma’lumotni). Strategiya: butun gapni o‘qing va o‘zingizdan so‘rang: «Bu yerda nima bo‘lyapti?» Kontekst odatda ma’noni ko‘rsatadi.",
        },
        rules: [
          { en: "wake up (open your eyes) → get up (get out of bed)", ru: "wake up — проснуться (открыть глаза) → get up — встать (с кровати)", uz: "wake up — uyg‘onmoq (ko‘zni ochmoq) → get up — turmoq (yotoqdan)" },
          { en: "turn on / turn off — lights, the TV, the oven · put on / take off — clothes, shoes, glasses", ru: "turn on / turn off — включить / выключить (свет, телевизор, духовку) · put on / take off — надеть / снять (одежду, обувь, очки)", uz: "turn on / turn off — yoqmoq / o‘chirmoq (chiroq, televizor, duxovka) · put on / take off — kiymoq / yechmoq (kiyim, poyabzal, ko‘zoynak)" },
          { en: "look for (try to find) · look after (take care of) · find out (learn information) · give up (stop)", ru: "look for — искать · look after — присматривать, заботиться · find out — узнать · give up — бросить, перестать", uz: "look for — qidirmoq · look after — qaramoq, g‘amxo‘rlik qilmoq · find out — bilib olmoq · give up — tashlamoq, to‘xtatmoq" },
          { en: "come back (return) · go out (go to a café, a party…) · pick up (lift; or collect someone) · set up (make ready: set up a phone, an account)", ru: "come back — вернуться · go out — сходить куда-то (в кафе, в гости) · pick up — поднять; забрать кого-то · set up — настроить, создать (телефон, аккаунт)", uz: "come back — qaytmoq · go out — tashqariga chiqmoq (kafega, mehmonga) · pick up — ko‘tarmoq; kimnidir olib ketmoq · set up — sozlamoq, yaratmoq (telefon, akkaunt)" },
        ],
        pattern: "verb + up / on / off / out / back / after / for = new meaning",
      },
      {
        t: "explain",
        head: { en: "Where does it / them go?", ru: "Куда ставить it / them?", uz: "it / them qayerga qo‘yiladi?" },
        body: {
          en: "With turn on, turn off, put on, take off, pick up, set up and wake up, a noun can go after the small word or in the middle: Turn on the light. = Turn the light on. But a pronoun (it, them, me, him, her) MUST go in the middle: Turn it on. (NOT Turn on it.) With look for and look after the object always goes at the end: I'm looking for my keys → I'm looking for them. Some phrasal verbs have no object at all: get up, go out, come back.",
          ru: "С turn on, turn off, put on, take off, pick up, set up и wake up существительное можно поставить после маленького слова или в середину: Turn on the light. = Turn the light on. Но местоимение (it, them, me, him, her) ставится ТОЛЬКО в середину: Turn it on. (НЕ Turn on it.) С look for и look after дополнение всегда в конце: I'm looking for my keys → I'm looking for them. У некоторых фразовых глаголов дополнения нет вообще: get up, go out, come back.",
          uz: "turn on, turn off, put on, take off, pick up, set up va wake up bilan ot kichik so‘zdan keyin yoki o‘rtada kela oladi: Turn on the light. = Turn the light on. Lekin olmosh (it, them, me, him, her) FAQAT o‘rtada turadi: Turn it on. (Turn on it — XATO.) look for va look after bilan to‘ldiruvchi doim oxirida: I'm looking for my keys → I'm looking for them. Ba’zi frazali fe’llarda to‘ldiruvchi umuman bo‘lmaydi: get up, go out, come back.",
        },
        rules: [
          { en: "noun: turn on the TV ✓ · turn the TV on ✓", ru: "существительное: turn on the TV ✓ · turn the TV on ✓", uz: "ot: turn on the TV ✓ · turn the TV on ✓" },
          { en: "pronoun: turn it on ✓ · turn on it ✗ · put them on ✓ · put on them ✗", ru: "местоимение: turn it on ✓ · turn on it ✗ · put them on ✓ · put on them ✗", uz: "olmosh: turn it on ✓ · turn on it ✗ · put them on ✓ · put on them ✗" },
          { en: "look for / look after: object at the end — look after her ✓ · look her after ✗", ru: "look for / look after: дополнение в конце — look after her ✓ · look her after ✗", uz: "look for / look after: to‘ldiruvchi oxirida — look after her ✓ · look her after ✗" },
          { en: "no object: What time do you get up? · Let's go out tonight. · Come back soon!", ru: "без дополнения: What time do you get up? · Let's go out tonight. · Come back soon!", uz: "to‘ldiruvchisiz: What time do you get up? · Let's go out tonight. · Come back soon!" },
        ],
        pattern: "turn on the light = turn the light on → turn it on",
      },
      {
        t: "examples",
        items: [
          {
            en: "I wake up at six, but I get up at half past six.", tr: { ru: "Я просыпаюсь в шесть, но встаю в половине седьмого.", uz: "Men oltida uyg‘onaman, lekin olti yarimda turaman." }, hl: "get up",
            note: { en: "wake up = open your eyes; get up = leave your bed.", ru: "wake up — проснуться; get up — встать с кровати.", uz: "wake up — uyg‘onmoq; get up — yotoqdan turmoq." },
          },
          { en: "Turn off the lights when you leave the room.", tr: { ru: "Выключай свет, когда выходишь из комнаты.", uz: "Xonadan chiqayotganda chiroqni o‘chir." }, hl: "Turn off" },
          { en: "It's cold outside. Put on your coat.", tr: { ru: "На улице холодно. Надень пальто.", uz: "Tashqari sovuq. Paltoyingni kiy." }, hl: "Put on" },
          { en: "Please take off your shoes at the door.", tr: { ru: "Пожалуйста, снимите обувь у двери.", uz: "Iltimos, poyabzalingizni eshik oldida yeching." }, hl: "take off" },
          { en: "I'm looking for a cheap flight to London.", tr: { ru: "Я ищу дешёвый рейс в Лондон.", uz: "Londonga arzon reys qidiryapman." }, hl: "looking for" },
          { en: "My grandmother looks after my little sister on Fridays.", tr: { ru: "По пятницам бабушка присматривает за моей младшей сестрой.", uz: "Juma kunlari buvim singlimga qaraydi." }, hl: "looks after" },
          { en: "Timur gave up sugar last year.", tr: { ru: "Тимур отказался от сахара в прошлом году.", uz: "Timur o‘tgan yili shakarni tashladi." }, hl: "gave up" },
          { en: "I found out the bus times on the website.", tr: { ru: "Я узнал расписание автобусов на сайте.", uz: "Avtobus jadvalini saytdan bilib oldim." }, hl: "found out" },
          { en: "When does your dad come back from Moscow?", tr: { ru: "Когда твой папа возвращается из Москвы?", uz: "Dadang Moskvadan qachon qaytadi?" }, hl: "come back" },
          { en: "We usually go out on Friday evenings.", tr: { ru: "По пятницам вечером мы обычно куда-нибудь ходим.", uz: "Juma kuni kechqurun odatda biror joyga chiqamiz." }, hl: "go out" },
          {
            en: "Can you pick me up from the station at five?", tr: { ru: "Можешь забрать меня с вокзала в пять?", uz: "Meni soat beshda vokzaldan olib keta olasanmi?" }, hl: "pick me up",
            note: { en: "A pronoun goes in the middle: pick me up.", ru: "Местоимение — в середине: pick me up.", uz: "Olmosh o‘rtada: pick me up." },
          },
          { en: "My brother helped me set up my new phone.", tr: { ru: "Брат помог мне настроить новый телефон.", uz: "Akam yangi telefonimni sozlashga yordam berdi." }, hl: "set up" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "get up", ipa: "/ˌɡet ˈʌp/", pos: "phrasal verb", def: { en: "to get out of bed", ru: "встать с кровати", uz: "yotoqdan turmoq" }, tr: { ru: "вставать", uz: "turmoq" }, ex: "I get up at seven on weekdays.", exTr: { ru: "В будни я встаю в семь.", uz: "Ish kunlari yettida turaman." } },
          { w: "wake up", ipa: "/ˌweɪk ˈʌp/", pos: "phrasal verb", def: { en: "to stop sleeping; wake someone up = make them stop sleeping", ru: "перестать спать; wake someone up — разбудить кого-то", uz: "uyg‘onmoq; wake someone up — kimnidir uyg‘otmoq" }, tr: { ru: "просыпаться", uz: "uyg‘onmoq" }, ex: "The baby woke up at three in the morning.", exTr: { ru: "Малыш проснулся в три часа ночи.", uz: "Chaqaloq tungi soat uchda uyg‘ondi." } },
          { w: "turn on", ipa: "/ˌtɜːn ˈɒn/", pos: "phrasal verb", def: { en: "to start a machine or a light", ru: "включить прибор или свет", uz: "asbob yoki chiroqni yoqmoq" }, tr: { ru: "включать", uz: "yoqmoq" }, ex: "Can you turn on the air conditioner?", exTr: { ru: "Можешь включить кондиционер?", uz: "Konditsionerni yoqib bera olasanmi?" } },
          { w: "turn off", ipa: "/ˌtɜːn ˈɒf/", pos: "phrasal verb", def: { en: "to stop a machine or a light", ru: "выключить прибор или свет", uz: "asbob yoki chiroqni o‘chirmoq" }, tr: { ru: "выключать", uz: "o‘chirmoq" }, ex: "Please turn off your phones in the cinema.", exTr: { ru: "Пожалуйста, выключите телефоны в кинотеатре.", uz: "Iltimos, kinoteatrda telefonlaringizni o‘chiring." } },
          { w: "put on", ipa: "/ˌpʊt ˈɒn/", pos: "phrasal verb", def: { en: "to start wearing clothes, shoes or glasses", ru: "надеть одежду, обувь или очки", uz: "kiyim, poyabzal yoki ko‘zoynak kiymoq" }, tr: { ru: "надевать", uz: "kiymoq" }, ex: "She put on her best dress for the wedding.", exTr: { ru: "Она надела своё лучшее платье на свадьбу.", uz: "U to‘yga eng chiroyli ko‘ylagini kiydi." } },
          { w: "take off", ipa: "/ˌteɪk ˈɒf/", pos: "phrasal verb", def: { en: "to remove clothes or shoes; also: a plane leaves the ground", ru: "снять одежду или обувь; также: самолёт взлетает", uz: "kiyim yoki poyabzalni yechmoq; shuningdek: samolyot havoga ko‘tariladi" }, tr: { ru: "снимать; взлетать", uz: "yechmoq; uchib ketmoq" }, ex: "Take off your jacket — it's warm in here.", exTr: { ru: "Сними куртку — здесь тепло.", uz: "Kurtkangni yech — bu yer issiq." } },
          { w: "look for", ipa: "/ˈlʊk fɔː/", pos: "phrasal verb", def: { en: "to try to find", ru: "пытаться найти", uz: "topishga urinmoq" }, tr: { ru: "искать", uz: "qidirmoq" }, ex: "I'm looking for a flat near the university.", exTr: { ru: "Я ищу квартиру рядом с университетом.", uz: "Universitet yaqinidan kvartira qidiryapman." } },
          { w: "look after", ipa: "/ˌlʊk ˈɑːf.tə/", pos: "phrasal verb", def: { en: "to take care of someone or something", ru: "заботиться о ком-то или чём-то, присматривать", uz: "kimgadir yoki nimagadir g‘amxo‘rlik qilmoq, qaramoq" }, tr: { ru: "присматривать, заботиться", uz: "qaramoq, g‘amxo‘rlik qilmoq" }, ex: "Who looks after your cat when you travel?", exTr: { ru: "Кто присматривает за твоей кошкой, когда ты уезжаешь?", uz: "Sayohatga ketganingda mushugingga kim qaraydi?" } },
          { w: "give up", ipa: "/ˌɡɪv ˈʌp/", pos: "phrasal verb", def: { en: "to stop doing something, or stop trying", ru: "перестать что-то делать или пытаться", uz: "biror ishni qilishni yoki urinishni to‘xtatmoq" }, tr: { ru: "бросать, сдаваться", uz: "tashlamoq, taslim bo‘lmoq" }, ex: "Don't give up — you're nearly there!", exTr: { ru: "Не сдавайся — ты почти у цели!", uz: "Taslim bo‘lma — maqsadga oz qoldi!" } },
          { w: "find out", ipa: "/ˌfaɪnd ˈaʊt/", pos: "phrasal verb", def: { en: "to learn a fact or some information", ru: "узнать факт или информацию", uz: "biror fakt yoki ma’lumotni bilib olmoq" }, tr: { ru: "узнавать", uz: "bilib olmoq" }, ex: "I found out the answer on the internet.", exTr: { ru: "Я узнал ответ в интернете.", uz: "Javobni internetdan bilib oldim." } },
          { w: "come back", ipa: "/ˌkʌm ˈbæk/", pos: "phrasal verb", def: { en: "to return to a place", ru: "вернуться в какое-то место", uz: "biror joyga qaytmoq" }, tr: { ru: "возвращаться", uz: "qaytmoq" }, ex: "Please come back before ten.", exTr: { ru: "Пожалуйста, вернись до десяти.", uz: "Iltimos, o‘ngacha qayt." } },
          { w: "go out", ipa: "/ˌɡəʊ ˈaʊt/", pos: "phrasal verb", def: { en: "to leave home to do something fun", ru: "выйти из дома, чтобы развлечься", uz: "dam olish uchun uydan chiqmoq" }, tr: { ru: "выходить, ходить куда-то", uz: "tashqariga chiqmoq, sayrga chiqmoq" }, ex: "Do you want to go out tonight?", exTr: { ru: "Хочешь сегодня вечером куда-нибудь сходить?", uz: "Bugun kechqurun biror joyga chiqishni xohlaysanmi?" } },
          { w: "pick up", ipa: "/ˌpɪk ˈʌp/", pos: "phrasal verb", def: { en: "to lift something from the floor; or to collect someone by car", ru: "поднять что-то с пола; или забрать кого-то на машине", uz: "biror narsani yerdan ko‘tarmoq; yoki kimnidir mashinada olib ketmoq" }, tr: { ru: "поднимать; забирать", uz: "ko‘tarmoq; olib ketmoq" }, ex: "I'll pick you up at the airport.", exTr: { ru: "Я заберу тебя в аэропорту.", uz: "Seni aeroportdan olib ketaman." } },
          { w: "set up", ipa: "/ˌset ˈʌp/", pos: "phrasal verb", def: { en: "to make something ready to use", ru: "подготовить что-то к работе, настроить", uz: "biror narsani ishlatishga tayyorlamoq, sozlamoq" }, tr: { ru: "настраивать, создавать", uz: "sozlamoq, yaratmoq" }, ex: "It takes five minutes to set up an account.", exTr: { ru: "Создать аккаунт занимает пять минут.", uz: "Akkaunt yaratish besh daqiqa vaqt oladi." } },
        ],
      },
      {
        t: "reading",
        title: "Timur's busy Saturday",
        text: "On Saturday Timur's alarm rang at seven, but he turned it off and went back to sleep. He woke up again at nine and got up quickly. It was cold, so he put on his jeans and a warm jacket. First he looked for his phone for ten minutes — it was under the sofa! Then he picked up his little brother Sardor from his football lesson. In the afternoon their parents went out to a wedding, so Timur looked after Sardor. Sardor wanted to play a new game, so Timur set it up on the laptop for him. In the evening Timur found out that his favourite café has a new menu, and he decided to go there on Sunday. He also decided to give up fizzy drinks because he wants to be healthier. When their parents came back at eleven, the boys were asleep, but the TV was still on. Mum turned it off and smiled.",
        tr: {
          ru: "В субботу будильник Тимура зазвонил в семь, но он его выключил и снова заснул. Он проснулся в девять и быстро встал. Было холодно, поэтому он надел джинсы и тёплую куртку. Сначала он десять минут искал телефон — тот был под диваном! Потом он забрал младшего брата Сардора с футбола. Днём родители ушли на свадьбу, и Тимур присматривал за Сардором. Сардор хотел поиграть в новую игру, и Тимур установил её ему на ноутбук. Вечером Тимур узнал, что в его любимом кафе новое меню, и решил сходить туда в воскресенье. Ещё он решил отказаться от газировки, потому что хочет быть здоровее. Когда родители вернулись в одиннадцать, мальчики спали, но телевизор всё ещё работал. Мама выключила его и улыбнулась.",
          uz: "Shanba kuni Timurning budilnigi yettida jiringladi, lekin u uni o‘chirib, yana uxlab qoldi. To‘qqizda yana uyg‘ondi va tezda o‘rnidan turdi. Havo sovuq edi, shuning uchun u jinsi shim va issiq kurtka kiydi. Avval o‘n daqiqa telefonini qidirdi — u divan tagida ekan! Keyin ukasi Sardorni futbol mashg‘ulotidan olib keldi. Tushdan keyin ota-onasi to‘yga ketdi, shuning uchun Timur Sardorga qaradi. Sardor yangi o‘yin o‘ynamoqchi edi, Timur uni noutbukka o‘rnatib berdi. Kechqurun Timur sevimli kafesida yangi menyu borligini bilib oldi va yakshanba kuni u yerga borishga qaror qildi. U yana gazli ichimliklarni tashlashga qaror qildi, chunki sog‘lomroq bo‘lishni xohlaydi. Ota-onasi soat o‘n birda qaytganda, bolalar uxlab qolgan, lekin televizor hali ham yoniq edi. Onasi uni o‘chirib, jilmaydi.",
        },
        note: { en: "Find all the phrasal verbs in the text. In which two does it go in the middle?", ru: "Найдите в тексте все фразовые глаголы. В каких двух it стоит в середине?", uz: "Matndan barcha frazali fe’llarni toping. Qaysi ikkitasida it o‘rtada turibdi?" },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Turn on it, please.", right: "Turn it on, please.",
            why: { en: "A pronoun (it, them, me) goes in the middle of the phrasal verb.", ru: "Местоимение (it, them, me) ставится в середину фразового глагола.", uz: "Olmosh (it, them, me) frazali fe’lning o‘rtasiga qo‘yiladi." },
          },
          {
            wrong: "Close the light.", right: "Turn off the light.",
            why: { en: "Lights and machines: turn on / turn off. close is for doors, windows and books.", ru: "Свет и приборы — turn on / turn off. close — для дверей, окон и книг.", uz: "Chiroq va asboblar — turn on / turn off. close — eshik, deraza va kitoblar uchun." },
          },
          {
            wrong: "Dress on your coat.", right: "Put on your coat.",
            why: { en: "Надеть / kiymoq = put on. dress means put clothes on a person: dress the baby, get dressed.", ru: "«Надеть» — put on. dress значит «одевать кого-то»: dress the baby, get dressed (одеться).", uz: "«Kiymoq» — put on. dress esa «kimnidir kiyintirmoq»: dress the baby, get dressed (kiyinmoq)." },
          },
          {
            wrong: "I'm looking my phone.", right: "I'm looking for my phone.",
            why: { en: "Искать / qidirmoq = look FOR. Without for it is wrong.", ru: "«Искать» — look FOR. Без for нельзя.", uz: "«Qidirmoq» — look FOR. for siz bo‘lmaydi." },
          },
          {
            wrong: "Can you look for my cat when I'm away?", right: "Can you look after my cat when I'm away?",
            why: { en: "look after = take care of. look for = try to find (the cat is not lost!).", ru: "look after — присматривать. look for — искать (а кошка ведь не потерялась!).", uz: "look after — qaramoq. look for — qidirmoq (mushuk yo‘qolmagan-ku!)." },
          },
          {
            wrong: "I woke up from the bed at seven.", right: "I got up at seven.",
            why: { en: "Leaving the bed is get up. wake up = stop sleeping.", ru: "Встать с кровати — get up. wake up — проснуться.", uz: "Yotoqdan turish — get up. wake up — uyg‘onmoq." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e1", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Where was Timur's phone?",
          options: ["in his jacket", "under the sofa", "at the football lesson"], answer: 1,
          hint: { en: "Find looked for in the text.", ru: "Найдите в тексте looked for.", uz: "Matndan looked for ni toping." },
          why: { en: "He looked for his phone for ten minutes — it was under the sofa!", ru: "Он десять минут искал телефон — тот был под диваном!", uz: "U o‘n daqiqa telefonini qidirdi — u divan tagida ekan!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e2", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why did Timur look after Sardor?",
          options: ["Because their parents went out.", "Because Sardor was ill.", "Because Sardor gave up football."], answer: 0,
          hint: { en: "Read the sentence with looked after.", ru: "Прочитайте предложение с looked after.", uz: "looked after bor gapni o‘qing." },
          why: { en: "Their parents went out to a wedding, so Timur looked after Sardor.", ru: "Родители ушли на свадьбу, поэтому Тимур присматривал за Сардором.", uz: "Ota-onasi to‘yga ketdi, shuning uchun Timur Sardorga qaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e3", kind: "match",
          instr: { en: "Match the phrasal verbs with their meanings.", ru: "Соедините фразовые глаголы с их значениями.", uz: "Frazali fe’llarni ma’nolari bilan moslang." },
          pairs: [
            { en: "give up", m: { en: "stop doing something", ru: "перестать что-то делать", uz: "biror ishni to‘xtatmoq" } },
            { en: "look after", m: { en: "take care of", ru: "заботиться, присматривать", uz: "qaramoq, g‘amxo‘rlik qilmoq" } },
            { en: "find out", m: { en: "learn some information", ru: "узнать информацию", uz: "ma’lumotni bilib olmoq" } },
            { en: "come back", m: { en: "return", ru: "вернуться", uz: "qaytmoq" } },
            { en: "set up", m: { en: "make ready to use", ru: "подготовить к работе, настроить", uz: "ishlatishga tayyorlamoq, sozlamoq" } },
          ],
          hint: { en: "Use the text about Timur to help you.", ru: "Вам поможет текст про Тимура.", uz: "Timur haqidagi matn yordam beradi." },
          why: { en: "give up = stop · look after = take care of · find out = learn · come back = return · set up = make ready.", ru: "give up — бросить · look after — заботиться · find out — узнать · come back — вернуться · set up — настроить.", uz: "give up — tashlamoq · look after — qaramoq · find out — bilib olmoq · come back — qaytmoq · set up — sozlamoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e4", kind: "mc", instr: CHOOSE,
          prompt: "I ___ at seven, but I stayed in bed and read my messages until half past.",
          options: ["woke up", "got up", "went out"], answer: 0,
          wrong: {
            1: { en: "get up = leave the bed, but he stayed in bed.", ru: "get up — встать с кровати, а он остался в кровати.", uz: "get up — yotoqdan turmoq, lekin u yotoqda qoldi." },
          },
          hint: { en: "He stayed in bed.", ru: "Он остался в кровати.", uz: "U yotoqda qoldi." },
          why: { en: "He opened his eyes (woke up) but did not get up.", ru: "Он проснулся (woke up), но не встал.", uz: "U uyg‘ondi (woke up), lekin turmadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e5", kind: "fill",
          instr: { en: "Write the missing small word (on, off, up, out, after, for…).", ru: "Впишите пропущенное маленькое слово (on, off, up, out, after, for…).", uz: "Tushib qolgan kichik so‘zni yozing (on, off, up, out, after, for…)." },
          prompt: "It's dark in here. Can you turn ___ the light?",
          answer: ["on"],
          tr: { ru: "Здесь темно. Можешь включить свет?", uz: "Bu yer qorong‘i. Chiroqni yoqib bera olasanmi?" },
          hint: { en: "It's dark → you want light.", ru: "Темно → нужен свет.", uz: "Qorong‘i → yorug‘lik kerak." },
          why: { en: "turn on = start a light or a machine.", ru: "turn on — включить свет или прибор.", uz: "turn on — chiroq yoki asbobni yoqmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e6", kind: "fill",
          instr: { en: "Write the missing small word.", ru: "Впишите пропущенное маленькое слово.", uz: "Tushib qolgan kichik so‘zni yozing." },
          prompt: "Take ___ your wet shoes and put on these slippers.",
          answer: ["off"],
          tr: { ru: "Сними мокрую обувь и надень эти тапочки.", uz: "Ho‘l poyabzalingni yech va mana bu shippakni kiy." },
          hint: { en: "The opposite of put on.", ru: "Противоположность put on.", uz: "put on ning teskarisi." },
          why: { en: "take off = remove clothes or shoes.", ru: "take off — снять одежду или обувь.", uz: "take off — kiyim yoki poyabzalni yechmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e7", kind: "fill",
          instr: { en: "Write the missing small word.", ru: "Впишите пропущенное маленькое слово.", uz: "Tushib qolgan kichik so‘zni yozing." },
          prompt: "Who looks ___ your dog when you're on holiday?",
          answer: ["after"],
          tr: { ru: "Кто присматривает за твоей собакой, когда ты в отпуске?", uz: "Ta’tilda bo‘lganingda itingga kim qaraydi?" },
          hint: { en: "The dog is not lost — someone takes care of it.", ru: "Собака не потерялась — о ней кто-то заботится.", uz: "It yo‘qolmagan — kimdir unga g‘amxo‘rlik qiladi." },
          why: { en: "look after = take care of.", ru: "look after — присматривать, заботиться.", uz: "look after — qaramoq, g‘amxo‘rlik qilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e8", kind: "fill",
          instr: { en: "Write the missing small word.", ru: "Впишите пропущенное маленькое слово.", uz: "Tushib qolgan kichik so‘zni yozing." },
          prompt: "I can't find my glasses. Can you help me look ___ them?",
          answer: ["for"],
          tr: { ru: "Не могу найти очки. Поможешь мне их поискать?", uz: "Ko‘zoynagimni topa olmayapman. Qidirishga yordam berasanmi?" },
          hint: { en: "try to find = look ___", ru: "пытаться найти = look ___", uz: "topishga urinmoq = look ___" },
          why: { en: "look for = try to find: look for them.", ru: "look for — искать: look for them.", uz: "look for — qidirmoq: look for them." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e9", kind: "fix", instr: FIX,
          sentence: "Please turn on the light — I want to sleep.", at: 2, answer: ["off"],
          hint: { en: "You want to sleep → you want it dark.", ru: "Хотите спать → нужно темно.", uz: "Uxlamoqchisiz → qorong‘i kerak." },
          why: { en: "Before sleep you turn off the light.", ru: "Перед сном свет выключают — turn off.", uz: "Uxlashdan oldin chiroq o‘chiriladi — turn off." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e10", kind: "fix", instr: FIX,
          sentence: "Dress on your hat — it's windy today.", at: 0, answer: ["Put"],
          hint: { en: "Which verb goes with on for clothes?", ru: "Какой глагол с on используют для одежды?", uz: "Kiyim uchun on bilan qaysi fe’l keladi?" },
          why: { en: "put on = start wearing: Put on your hat.", ru: "put on — надеть: Put on your hat.", uz: "put on — kiymoq: Put on your hat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["Turn it on.", "Turn on it.", "Turn the radio on.", "Turn on the radio.", "Put on them."],
          answer: [0, 2, 3],
          hint: { en: "A noun can go in two places; a pronoun only in the middle.", ru: "Существительное может стоять в двух местах, местоимение — только в середине.", uz: "Ot ikki joyda kela oladi, olmosh — faqat o‘rtada." },
          why: { en: "Turn it on ✓ · Turn the radio on ✓ · Turn on the radio ✓. Turn on it and Put on them are wrong — the pronoun must be in the middle.", ru: "Turn it on ✓ · Turn the radio on ✓ · Turn on the radio ✓. Turn on it и Put on them — ошибки: местоимение должно быть в середине.", uz: "Turn it on ✓ · Turn the radio on ✓ · Turn on the radio ✓. Turn on it va Put on them — xato: olmosh o‘rtada bo‘lishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "do", "you", "get", "up?"],
          tr: { ru: "Во сколько ты встаёшь?", uz: "Soat nechada turasan?" },
          hint: { en: "What time + do + you + verb?", ru: "What time + do + you + глагол?", uz: "What time + do + you + fe’l?" },
          why: { en: "What time do you get up? — get up stays together at the end.", ru: "What time do you get up? — get up стоит вместе в конце.", uz: "What time do you get up? — get up oxirida birga turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e13", kind: "order", instr: ORDER,
          words: ["My", "mum", "turned", "it", "off."],
          tr: { ru: "Мама его выключила.", uz: "Onam uni o‘chirdi." },
          hint: { en: "it goes in the middle.", ru: "it ставится в середину.", uz: "it o‘rtaga qo‘yiladi." },
          why: { en: "turned it off — the pronoun goes between the verb and off.", ru: "turned it off — местоимение между глаголом и off.", uz: "turned it off — olmosh fe’l va off orasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e14", kind: "listen", instr: LISTEN,
          say: "I'm going out with Madina tonight, Mum. Don't worry, I'll come back at about ten.",
          prompt: "When will the speaker come back?",
          options: ["at about nine", "at about ten", "tomorrow morning"], answer: 1,
          hint: { en: "Listen for come back.", ru: "Слушайте come back.", uz: "come back ga quloq soling." },
          why: { en: "I'll come back at about ten.", ru: "I'll come back at about ten. — Вернусь около десяти.", uz: "I'll come back at about ten. — Taxminan o‘nda qaytaman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e15", kind: "listen", instr: LISTEN,
          say: "I just found out that the shop closes at six, so I need to pick up my order today.",
          prompt: "What did the speaker find out?",
          options: ["The shop closes at six.", "The order is late.", "The shop is closed today."], answer: 0,
          hint: { en: "found out that…", ru: "found out that… — узнал, что…", uz: "found out that… — bildimki…" },
          why: { en: "I found out that the shop closes at six.", ru: "I found out that the shop closes at six. — Я узнал, что магазин закрывается в шесть.", uz: "I found out that the shop closes at six. — Do‘kon oltida yopilishini bilib oldim." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e16", kind: "dict", instr: DICT,
          say: "Turn off your phone, please.",
          answer: ["Turn off your phone, please.", "Turn off your phone please.", "Turn your phone off, please."],
          hint: { en: "Five words.", ru: "Пять слов.", uz: "Besh so‘z." },
          why: { en: "Turn off your phone, please. — turn off = stop a machine.", ru: "Turn off your phone, please. — turn off: выключить.", uz: "Turn off your phone, please. — turn off: o‘chirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-phrasal-e17", kind: "fill",
          instr: { en: "Write the missing small word.", ru: "Впишите пропущенное маленькое слово.", uz: "Tushib qolgan kichik so‘zni yozing." },
          prompt: "My dad smoked for twenty years, but last year he finally gave it ___.",
          answer: ["up"],
          tr: { ru: "Папа курил двадцать лет, но в прошлом году наконец бросил.", uz: "Dadam yigirma yil chekdi, lekin o‘tgan yili nihoyat tashladi." },
          hint: { en: "stop a habit = give ___", ru: "бросить привычку = give ___", uz: "odatni tashlamoq = give ___" },
          why: { en: "give up = stop a habit; with it: gave it up.", ru: "give up — бросить привычку; с it: gave it up.", uz: "give up — odatni tashlamoq; it bilan: gave it up." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say the same sentence about yourself.",
          ru: "Послушайте и повторите. Затем скажите такое же предложение о себе.",
          uz: "Tinglang va takrorlang. Keyin xuddi shunday gapni o‘zingiz haqingizda ayting.",
        },
        lines: [
          { voice: "m", text: "I usually get up at seven.", tr: { ru: "Обычно я встаю в семь.", uz: "Odatda yettida turaman." } },
          { voice: "f", text: "Can you turn it off, please?", tr: { ru: "Можешь его выключить, пожалуйста?", uz: "Uni o‘chirib qo‘ya olasanmi, iltimos?" } },
          { voice: "m2", text: "I'm looking for my keys.", tr: { ru: "Я ищу свои ключи.", uz: "Kalitlarimni qidiryapman." } },
          { voice: "f2", text: "My grandma looks after my little brother.", tr: { ru: "Бабушка присматривает за моим младшим братом.", uz: "Buvim ukamga qaraydi." } },
          { voice: "f", text: "Don't give up!", tr: { ru: "Не сдавайся!", uz: "Taslim bo‘lma!" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Describe a busy day — yesterday or a typical day. Use at least six phrasal verbs from this lesson (get up, put on, look for, pick up, go out, come back, turn off…).",
          ru: "Опишите насыщенный день — вчерашний или обычный. Используйте минимум шесть фразовых глаголов из урока (get up, put on, look for, pick up, go out, come back, turn off…).",
          uz: "Sermashg‘ul bir kuningizni tasvirlang — kechagi yoki odatiy kun. Darsdagi kamida oltita frazali fe’lni ishlating (get up, put on, look for, pick up, go out, come back, turn off…).",
        },
        tips: [
          { en: "Past tense: get up → got up, put on → put on, come back → came back, find out → found out.", ru: "Прошедшее время: get up → got up, put on → put on, come back → came back, find out → found out.", uz: "O‘tgan zamon: get up → got up, put on → put on, come back → came back, find out → found out." },
          { en: "Pronouns in the middle: I turned it off.", ru: "Местоимения — в середину: I turned it off.", uz: "Olmoshlar o‘rtada: I turned it off." },
        ],
        model: "Yesterday I woke up at six, but I got up at half past six. I put on my uniform and had breakfast. Then I looked for my bag for five minutes — it was in the car! After school I picked up my little sister from her music lesson, and I looked after her until our mum came back from work. In the evening I went out with my friends to a café. When I came home, I turned off my phone and went to bed.",
        modelTr: {
          ru: "Вчера я проснулся в шесть, но встал в половине седьмого. Я надел форму и позавтракал. Потом пять минут искал сумку — она была в машине! После школы я забрал младшую сестру с урока музыки и присматривал за ней, пока мама не вернулась с работы. Вечером я сходил с друзьями в кафе. Когда я пришёл домой, я выключил телефон и лёг спать.",
          uz: "Kecha oltida uyg‘ondim, lekin olti yarimda turdim. Formamni kiydim va nonushta qildim. Keyin besh daqiqa sumkamni qidirdim — u mashinada ekan! Maktabdan keyin singlimni musiqa darsidan olib keldim va onam ishdan qaytguncha unga qaradim. Kechqurun do‘stlarim bilan kafega chiqdim. Uyga kelgach, telefonimni o‘chirdim va uxlashga yotdim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-phrasal-q1", kind: "mc", instr: CHOOSE,
        prompt: "It's very hot in here. You can ___ your jumper.",
        options: ["take off", "put on", "turn off"], answer: 0,
        hint: { en: "Hot → fewer clothes.", ru: "Жарко → меньше одежды.", uz: "Issiq → kamroq kiyim." },
        why: { en: "take off = remove clothes.", ru: "take off — снять одежду.", uz: "take off — kiyimni yechmoq." },
      },
      {
        id: "a2-phrasal-q2", kind: "mc",
        instr: { en: "Choose the correct sentence.", ru: "Выберите правильное предложение.", uz: "To‘g‘ri gapni tanlang." },
        prompt: "The lights are on, but nobody is in the room. What do you say?",
        options: ["Turn off them.", "Turn them off.", "Them turn off."], answer: 1,
        hint: { en: "Where does a pronoun go?", ru: "Где стоит местоимение?", uz: "Olmosh qayerda turadi?" },
        why: { en: "The pronoun goes in the middle: Turn them off.", ru: "Местоимение — в середине: Turn them off.", uz: "Olmosh o‘rtada: Turn them off." },
      },
      {
        id: "a2-phrasal-q3", kind: "fill",
        instr: { en: "Write one verb in the correct form.", ru: "Впишите один глагол в правильной форме.", uz: "Bitta fe’lni to‘g‘ri shaklda yozing." },
        prompt: "My aunt ___ after my grandmother. She cooks for her every day.",
        answer: ["looks"],
        tr: { ru: "Моя тётя ухаживает за бабушкой. Она каждый день готовит ей еду.", uz: "Xolam buvimga qaraydi. Har kuni unga ovqat pishiradi." },
        hint: { en: "take care of = ___ after; she → -s", ru: "заботиться = ___ after; she → -s", uz: "g‘amxo‘rlik qilmoq = ___ after; she → -s" },
        why: { en: "look after + -s for she: My aunt looks after my grandmother.", ru: "look after + -s для she: My aunt looks after my grandmother.", uz: "look after + she uchun -s: My aunt looks after my grandmother." },
      },
      {
        id: "a2-phrasal-q4", kind: "fill",
        instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
        prompt: "I want to ___ out more about this English course. Where can I get information?",
        answer: ["find"],
        tr: { ru: "Я хочу больше узнать об этом курсе английского. Где можно получить информацию?", uz: "Bu ingliz tili kursi haqida ko‘proq bilib olmoqchiman. Ma’lumotni qayerdan olsam bo‘ladi?" },
        hint: { en: "learn information = ___ out", ru: "узнать = ___ out", uz: "bilib olmoq = ___ out" },
        why: { en: "find out = learn information.", ru: "find out — узнать.", uz: "find out — bilib olmoq." },
      },
      {
        id: "a2-phrasal-q5", kind: "fix", instr: FIX,
        sentence: "A babysitter looks for children while their parents are out.", at: 3, answer: ["after"],
        hint: { en: "A babysitter's job is to take care of children.", ru: "Работа няни — присматривать за детьми.", uz: "Enagaining ishi — bolalarga qarash." },
        why: { en: "look after = take care of: A babysitter looks after children. (look for = try to find)", ru: "look after — присматривать: A babysitter looks after children. (look for — искать)", uz: "look after — qaramoq: A babysitter looks after children. (look for — qidirmoq)" },
      },
    ],
  },
  {
    id: "a2-shop-online", level: "a2", unit: "a2-u14", title: "Reading: shopping online",
    mins: 20, skills: ["reading", "vocabulary", "speaking", "writing"],
    goal: {
      en: "You will be able to read a shop website, an order email and a customer story, find the key details (price, size, delivery, returns), and politely ask about prices, sizes and delivery or explain a problem with an order.",
      ru: "Вы сможете читать страницу интернет-магазина, письмо о заказе и рассказ покупателя, находить важные детали (цена, размер, доставка, возврат), а также вежливо спрашивать о цене, размере и доставке или объяснять проблему с заказом.",
      uz: "Siz internet-do‘kon sahifasi, buyurtma haqidagi xat va xaridor hikoyasini o‘qiy olasiz, muhim tafsilotlarni (narx, o‘lcham, yetkazib berish, qaytarish) topa olasiz hamda narx, o‘lcham va yetkazib berish haqida xushmuomalalik bilan so‘ray olasiz yoki buyurtmadagi muammoni tushuntira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Words on a shopping website", ru: "Слова на сайте магазина", uz: "Do‘kon saytidagi so‘zlar" },
        body: {
          en: "When you shop online, you choose a product and your size or colour, then click Add to cart (in British English: Add to basket). Then you go to checkout and pay. The shop sends an email: Your order is confirmed. Delivery takes 3–5 working days. You can track your order (see where it is now). If something is wrong, you can return it and get a refund (your money back) or an exchange (a different size or colour). In stock = the shop has it; out of stock = the shop has none now. Reading strategy: read the questions first, then look quickly for numbers, dates and key words.",
          ru: "Когда вы покупаете онлайн, вы выбираете товар, размер или цвет и нажимаете Add to cart (в британском варианте — Add to basket) — «В корзину». Потом переходите к оформлению заказа (checkout) и платите. Магазин присылает письмо: Your order is confirmed. (Ваш заказ подтверждён.) Delivery takes 3–5 working days. (Доставка — 3–5 рабочих дней.) Можно отслеживать заказ — track your order. Если что-то не так, товар можно вернуть (return) и получить возврат денег (refund) или обмен (exchange) на другой размер или цвет. In stock — есть в наличии; out of stock — нет в наличии. Стратегия чтения: сначала прочитайте вопросы, потом быстро ищите в тексте числа, даты и ключевые слова.",
          uz: "Internetdan xarid qilganda mahsulotni, o‘lcham yoki rangni tanlaysiz va Add to cart (britancha — Add to basket) — «Savatga qo‘shish» tugmasini bosasiz. Keyin buyurtmani rasmiylashtirishga (checkout) o‘tib, to‘laysiz. Do‘kon xat yuboradi: Your order is confirmed. (Buyurtmangiz tasdiqlandi.) Delivery takes 3–5 working days. (Yetkazib berish — 3–5 ish kuni.) Buyurtmani kuzatib borish mumkin — track your order. Biror narsa noto‘g‘ri bo‘lsa, mahsulotni qaytarib (return), pulingizni qaytarib olishingiz (refund) yoki boshqa o‘lcham yoki rangga almashtirishingiz (exchange) mumkin. In stock — mavjud; out of stock — hozir mavjud emas. O‘qish strategiyasi: avval savollarni o‘qing, keyin matndan tezda raqamlar, sanalar va kalit so‘zlarni qidiring.",
        },
        rules: [
          { en: "add to cart / basket → checkout → pay → order confirmed → delivery", ru: "add to cart / basket (в корзину) → checkout (оформление) → pay (оплата) → order confirmed (заказ подтверждён) → delivery (доставка)", uz: "add to cart / basket (savatga) → checkout (rasmiylashtirish) → pay (to‘lov) → order confirmed (buyurtma tasdiqlandi) → delivery (yetkazib berish)" },
          { en: "in stock ✓ · out of stock ✗ · free delivery · delivery in 3–5 working days", ru: "in stock — есть в наличии · out of stock — нет в наличии · free delivery — бесплатная доставка · delivery in 3–5 working days — доставка за 3–5 рабочих дней", uz: "in stock — mavjud · out of stock — mavjud emas · free delivery — bepul yetkazib berish · delivery in 3–5 working days — 3–5 ish kunida yetkazib berish" },
          { en: "return an item → get a refund (money back) or an exchange (a different size)", ru: "return an item — вернуть товар → get a refund (деньги назад) или an exchange (обмен на другой размер)", uz: "return an item — mahsulotni qaytarmoq → get a refund (pulni qaytarib olish) yoki an exchange (boshqa o‘lchamga almashtirish)" },
          { en: "Read the questions first, then scan the text for numbers, dates and key words.", ru: "Сначала прочитайте вопросы, потом просмотрите текст в поисках чисел, дат и ключевых слов.", uz: "Avval savollarni o‘qing, keyin matndan raqamlar, sanalar va kalit so‘zlarni qidiring." },
        ],
        pattern: "choose → add to cart → checkout → pay → track → (return → refund / exchange)",
      },
      {
        t: "explain",
        head: { en: "Asking and complaining politely", ru: "Вежливо спросить и пожаловаться", uz: "Xushmuomalalik bilan so‘rash va shikoyat qilish" },
        body: {
          en: "In a shop or in a message to customer service, be polite. Use Could you…?, Can I…?, I'd like… Describe the problem clearly: what you ordered, what you got, and what you want now. Questions: How much is delivery? Do you have this in a medium? Can I return it if it doesn't fit? Problems: I ordered a medium, but you sent a large. My order is late. It doesn't fit. It's broken. Solutions: Could I exchange it, please? I'd like a refund, please. Do not say I want my money! — it sounds rude.",
          ru: "В магазине или в сообщении в службу поддержки будьте вежливы. Используйте Could you…?, Can I…?, I'd like… Опишите проблему чётко: что заказали, что получили и чего хотите теперь. Вопросы: How much is delivery? (Сколько стоит доставка?) Do you have this in a medium? (Есть такой размера M?) Can I return it if it doesn't fit? (Можно вернуть, если не подойдёт?) Проблемы: I ordered a medium, but you sent a large. My order is late. (Заказ опаздывает.) It doesn't fit. (Не подходит по размеру.) It's broken. (Сломано.) Решение: Could I exchange it, please? (Можно обменять?) I'd like a refund, please. (Я бы хотел вернуть деньги.) Не говорите I want my money! — это звучит грубо.",
          uz: "Do‘konda yoki mijozlarni qo‘llab-quvvatlash xizmatiga xatda xushmuomala bo‘ling. Could you…?, Can I…?, I'd like… iboralarini ishlating. Muammoni aniq tushuntiring: nima buyurtma qildingiz, nima oldingiz va endi nima xohlaysiz. Savollar: How much is delivery? (Yetkazib berish qancha turadi?) Do you have this in a medium? (Buning M o‘lchami bormi?) Can I return it if it doesn't fit? (O‘lchamim bo‘lmasa, qaytarsam bo‘ladimi?) Muammolar: I ordered a medium, but you sent a large. My order is late. (Buyurtma kechikyapti.) It doesn't fit. (O‘lchamim emas.) It's broken. (Singan.) Yechim: Could I exchange it, please? (Almashtirib bersangiz bo‘ladimi?) I'd like a refund, please. (Pulimni qaytarib olmoqchiman.) I want my money! demang — bu qo‘pol eshitiladi.",
        },
        rules: [
          { en: "Questions: How much is delivery? · Do you have this in blue / in a small? · Can I return it?", ru: "Вопросы: How much is delivery? · Do you have this in blue / in a small? · Can I return it?", uz: "Savollar: How much is delivery? · Do you have this in blue / in a small? · Can I return it?" },
          { en: "Problem: I ordered…, but you sent… · My order is late. · It doesn't fit. · It's broken.", ru: "Проблема: I ordered…, but you sent… · My order is late. · It doesn't fit. · It's broken.", uz: "Muammo: I ordered…, but you sent… · My order is late. · It doesn't fit. · It's broken." },
          { en: "Solution: Could I exchange it, please? · I'd like a refund, please.", ru: "Решение: Could I exchange it, please? · I'd like a refund, please.", uz: "Yechim: Could I exchange it, please? · I'd like a refund, please." },
          { en: "fit = the right size · suit = looks good on you: These jeans don't fit — they're too small.", ru: "fit — подходить по размеру · suit — идти, быть к лицу: These jeans don't fit — they're too small.", uz: "fit — o‘lchamga to‘g‘ri kelmoq · suit — yarashmoq: These jeans don't fit — they're too small." },
        ],
        pattern: "I ordered + X, but you sent + Y. Could I + exchange it / have a refund, please?",
      },
      {
        t: "examples",
        items: [
          { en: "I added two T-shirts to my cart.", tr: { ru: "Я добавил две футболки в корзину.", uz: "Savatchamga ikkita futbolka qo‘shdim." }, hl: "to my cart" },
          { en: "Sorry, this size is out of stock.", tr: { ru: "Извините, этого размера нет в наличии.", uz: "Kechirasiz, bu o‘lcham hozir mavjud emas." }, hl: "out of stock" },
          { en: "How much is delivery to Bukhara?", tr: { ru: "Сколько стоит доставка в Бухару?", uz: "Buxoroga yetkazib berish qancha turadi?" }, hl: "How much is delivery" },
          { en: "Delivery is free for orders over fifty dollars.", tr: { ru: "Доставка бесплатная для заказов дороже пятидесяти долларов.", uz: "Ellik dollardan oshgan buyurtmalarga yetkazib berish bepul." }, hl: "free" },
          {
            en: "Do you have these jeans in a smaller size?", tr: { ru: "У вас есть эти джинсы на размер меньше?", uz: "Bu jinsi shimning kichikroq o‘lchami bormi?" }, hl: "in a smaller size",
            note: { en: "in + size / colour: in a medium, in blue.", ru: "in + размер / цвет: in a medium, in blue.", uz: "in + o‘lcham / rang: in a medium, in blue." },
          },
          { en: "You can track your order in the app.", tr: { ru: "Отслеживать заказ можно в приложении.", uz: "Buyurtmangizni ilovada kuzatib borishingiz mumkin." }, hl: "track your order" },
          {
            en: "I ordered a medium, but you sent a large.", tr: { ru: "Я заказывал размер M, а вы прислали L.", uz: "Men M o‘lcham buyurtma qilgandim, siz esa L yubordingiz." }, hl: "but you sent a large",
            note: { en: "Say what you ordered and what you got.", ru: "Скажите, что заказали и что получили.", uz: "Nima buyurtma qilganingiz va nima olganingizni ayting." },
          },
          { en: "Can I return the shoes if they don't fit?", tr: { ru: "Можно вернуть обувь, если не подойдёт по размеру?", uz: "Poyabzal o‘lchamimga to‘g‘ri kelmasa, qaytarsam bo‘ladimi?" }, hl: "return" },
          { en: "I'd like a refund, please.", tr: { ru: "Я бы хотел вернуть деньги, пожалуйста.", uz: "Pulimni qaytarib olmoqchiman, iltimos." }, hl: "a refund" },
          { en: "Could I exchange this jacket for a different colour?", tr: { ru: "Можно обменять эту куртку на другой цвет?", uz: "Bu kurtkani boshqa rangga almashtirsam bo‘ladimi?" }, hl: "exchange" },
          { en: "The reviews say the quality is very good.", tr: { ru: "В отзывах пишут, что качество очень хорошее.", uz: "Sharhlarda sifati juda yaxshi deyilgan." }, hl: "reviews" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "order", ipa: "/ˈɔː.də/", pos: "noun / verb", def: { en: "the things you ask a shop to send you; to ask for them", ru: "то, что вы заказали в магазине; заказывать", uz: "do‘kondan so‘ragan narsalaringiz; buyurtma qilmoq" }, tr: { ru: "заказ; заказывать", uz: "buyurtma; buyurtma qilmoq" }, ex: "My order arrived this morning.", exTr: { ru: "Мой заказ пришёл сегодня утром.", uz: "Buyurtmam bugun ertalab keldi." } },
          { w: "delivery", ipa: "/dɪˈlɪv.ər.i/", pos: "noun", def: { en: "bringing things to your home; the verb is deliver", ru: "доставка вещей к вам домой; глагол — deliver", uz: "narsalarni uyingizga olib kelish; fe’li — deliver" }, tr: { ru: "доставка", uz: "yetkazib berish" }, ex: "Delivery takes two days.", exTr: { ru: "Доставка занимает два дня.", uz: "Yetkazib berish ikki kun oladi." } },
          { w: "cart", ipa: "/kɑːt/", pos: "noun", def: { en: "the place on a website for things you want to buy (British: basket)", ru: "место на сайте для товаров, которые вы хотите купить (британское — basket)", uz: "saytda sotib olmoqchi bo‘lgan narsalaringiz turadigan joy (britancha — basket)" }, tr: { ru: "корзина", uz: "savat" }, ex: "There are three items in your cart.", exTr: { ru: "В вашей корзине три товара.", uz: "Savatingizda uchta mahsulot bor." } },
          { w: "checkout", ipa: "/ˈtʃek.aʊt/", pos: "noun", def: { en: "the place where you pay, in a shop or on a website", ru: "место, где вы платите — в магазине (касса) или на сайте", uz: "to‘lov qilinadigan joy — do‘konda (kassa) yoki saytda" }, tr: { ru: "касса; оформление заказа", uz: "kassa; buyurtmani rasmiylashtirish" }, ex: "Go to checkout and enter your address.", exTr: { ru: "Перейдите к оформлению заказа и введите адрес.", uz: "Rasmiylashtirishga o‘ting va manzilingizni kiriting." } },
          { w: "size", ipa: "/saɪz/", pos: "noun", def: { en: "how big something is: small, medium, large, or a number", ru: "насколько вещь большая: small, medium, large или число", uz: "narsa qanchalik katta ekanligi: small, medium, large yoki raqam" }, tr: { ru: "размер", uz: "o‘lcham" }, ex: "What size are you? — I'm a medium.", exTr: { ru: "Какой у вас размер? — M.", uz: "O‘lchamingiz qanday? — M." } },
          { w: "in stock", ipa: "/ɪn ˈstɒk/", pos: "phrase", def: { en: "the shop has it now; the opposite is out of stock", ru: "есть в магазине сейчас; противоположное — out of stock", uz: "hozir do‘konda bor; teskarisi — out of stock" }, tr: { ru: "в наличии", uz: "mavjud" }, ex: "Is the blue one in stock?", exTr: { ru: "Синий есть в наличии?", uz: "Ko‘k rangdagisi mavjudmi?" } },
          { w: "track", ipa: "/træk/", pos: "verb", def: { en: "to follow where something is, for example your parcel", ru: "следить, где что-то находится, например посылка", uz: "biror narsa, masalan posilka qayerdaligini kuzatmoq" }, tr: { ru: "отслеживать", uz: "kuzatmoq" }, ex: "I can track the parcel on my phone.", exTr: { ru: "Я могу отслеживать посылку в телефоне.", uz: "Posilkani telefonimda kuzata olaman." } },
          { w: "return", ipa: "/rɪˈtɜːn/", pos: "verb / noun", def: { en: "to give or send something back to the shop", ru: "отдать или отправить вещь обратно в магазин", uz: "narsani do‘konga qaytarib bermoq yoki yubormoq" }, tr: { ru: "вернуть; возврат", uz: "qaytarmoq; qaytarish" }, ex: "You can return it within thirty days.", exTr: { ru: "Вернуть можно в течение тридцати дней.", uz: "O‘ttiz kun ichida qaytarishingiz mumkin." } },
          { w: "refund", ipa: "/ˈriː.fʌnd/", pos: "noun", def: { en: "money that the shop gives back to you", ru: "деньги, которые магазин возвращает вам", uz: "do‘kon sizga qaytaradigan pul" }, tr: { ru: "возврат денег", uz: "pulni qaytarish" }, ex: "I got a full refund.", exTr: { ru: "Мне вернули всю сумму.", uz: "Pulimning hammasini qaytarib olishdi." } },
          { w: "exchange", ipa: "/ɪksˈtʃeɪndʒ/", pos: "verb / noun", def: { en: "to give something back and get a different one", ru: "вернуть вещь и получить другую", uz: "narsani qaytarib, boshqasini olmoq" }, tr: { ru: "обменять; обмен", uz: "almashtirmoq; almashtirish" }, ex: "Can I exchange these shoes for a bigger size?", exTr: { ru: "Можно обменять эту обувь на размер больше?", uz: "Bu poyabzalni kattaroq o‘lchamga almashtirsam bo‘ladimi?" } },
          { w: "review", ipa: "/rɪˈvjuː/", pos: "noun", def: { en: "what a customer writes about a product, often with stars", ru: "то, что покупатель пишет о товаре, часто со звёздами", uz: "xaridorning mahsulot haqida yozgani, ko‘pincha yulduzchalar bilan" }, tr: { ru: "отзыв", uz: "sharh, fikr" }, ex: "I always read the reviews before I buy.", exTr: { ru: "Я всегда читаю отзывы перед покупкой.", uz: "Sotib olishdan oldin doim sharhlarni o‘qiyman." } },
          { w: "fit", ipa: "/fɪt/", pos: "verb", def: { en: "to be the right size for you", ru: "подходить по размеру", uz: "o‘lchamga mos kelmoq" }, tr: { ru: "подходить по размеру", uz: "o‘lchamga to‘g‘ri kelmoq" }, ex: "This shirt doesn't fit me — it's too big.", exTr: { ru: "Эта рубашка мне не по размеру — она слишком большая.", uz: "Bu ko‘ylak menga to‘g‘ri kelmaydi — juda katta." } },
        ],
      },
      {
        t: "reading",
        title: "Madina's first online order",
        text: "Last month Madina needed new trainers for her running club. The shops near her home in Tashkent were expensive, so she looked online. On a big sports website she found white trainers for forty-five dollars. The reviews were very good: \"Comfortable and light,\" one customer wrote. Madina chose size 38 and added the trainers to her cart. The website said: \"In stock. Free delivery for orders over forty dollars. Delivery in 3–5 working days.\" She paid by card at checkout. The next day she got an email: \"Your order is confirmed.\" She tracked her order in the app every day, but after six days there were still no trainers. So she wrote to customer service. They answered quickly: \"We're sorry, your order is late because of bad weather.\" The trainers arrived the next morning, but there was another problem: they were size 39, not 38! Madina sent a polite message: \"I ordered a size 38, but you sent a 39. Could I exchange them, please?\" The shop said she could return them for free. Ten days later she got the right size. Now she runs in them three times a week, and she wrote a five-star review.",
        tr: {
          ru: "В прошлом месяце Мадине понадобились новые кроссовки для её беговой секции. В магазинах рядом с её домом в Ташкенте было дорого, поэтому она поискала в интернете. На большом спортивном сайте она нашла белые кроссовки за сорок пять долларов. Отзывы были очень хорошие: «Удобные и лёгкие», — написал один покупатель. Мадина выбрала 38-й размер и добавила кроссовки в корзину. На сайте было написано: «В наличии. Бесплатная доставка для заказов дороже сорока долларов. Доставка за 3–5 рабочих дней». Она оплатила картой при оформлении заказа. На следующий день пришло письмо: «Ваш заказ подтверждён». Каждый день она отслеживала заказ в приложении, но прошло шесть дней, а кроссовок всё не было. Тогда она написала в службу поддержки. Ей быстро ответили: «Извините, ваш заказ задерживается из-за плохой погоды». Кроссовки пришли на следующее утро, но возникла другая проблема: они были 39-го размера, а не 38-го! Мадина отправила вежливое сообщение: «Я заказывала 38-й размер, а вы прислали 39-й. Можно их обменять?» Магазин ответил, что их можно вернуть бесплатно. Через десять дней она получила нужный размер. Теперь она бегает в них три раза в неделю и написала отзыв на пять звёзд.",
          uz: "O‘tgan oy Madinaga yugurish to‘garagi uchun yangi krossovka kerak bo‘ldi. Toshkentdagi uyi yaqinidagi do‘konlar qimmat edi, shuning uchun u internetdan qidirdi. Katta sport saytida qirq besh dollarlik oq krossovka topdi. Sharhlar juda yaxshi edi: «Qulay va yengil», — deb yozgan edi bir xaridor. Madina 38-o‘lchamni tanladi va krossovkani savatga qo‘shdi. Saytda shunday yozilgan edi: «Mavjud. Qirq dollardan oshgan buyurtmalarga yetkazib berish bepul. Yetkazib berish 3–5 ish kunida». U rasmiylashtirishda karta bilan to‘ladi. Ertasi kuni xat keldi: «Buyurtmangiz tasdiqlandi». U har kuni ilovada buyurtmasini kuzatdi, lekin olti kun o‘tsa ham krossovka kelmadi. Shunda u mijozlar xizmatiga yozdi. Unga tezda javob berishdi: «Kechirasiz, buyurtmangiz yomon ob-havo sababli kechikyapti». Krossovka ertasi kuni ertalab keldi, lekin boshqa muammo chiqdi: u 38 emas, 39-o‘lcham edi! Madina xushmuomala xabar yubordi: «Men 38-o‘lcham buyurtma qilgandim, siz esa 39 yubordingiz. Almashtirib bersangiz bo‘ladimi?» Do‘kon uni bepul qaytarish mumkinligini aytdi. O‘n kundan keyin u to‘g‘ri o‘lchamni oldi. Endi u haftasiga uch marta shu krossovkada yuguradi va besh yulduzli sharh yozdi.",
        },
        note: { en: "Read the questions below first. Then find the numbers in the text: 45, 38, 39, 40, 3–5, 6.", ru: "Сначала прочитайте вопросы ниже. Потом найдите в тексте числа: 45, 38, 39, 40, 3–5, 6.", uz: "Avval quyidagi savollarni o‘qing. Keyin matndan raqamlarni toping: 45, 38, 39, 40, 3–5, 6." },
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Excuse me, do you have this shirt in a medium?", tr: { ru: "Извините, у вас есть эта рубашка размера M?", uz: "Kechirasiz, bu ko‘ylakning M o‘lchami bormi?" } },
          { who: "Assistant", voice: "f", text: "Let me check… Yes, here you are. The changing rooms are over there.", tr: { ru: "Сейчас посмотрю… Да, вот, пожалуйста. Примерочные вон там.", uz: "Hozir qarayman… Ha, mana. Kiyinib ko‘rish xonalari ana u yerda." } },
          { who: "Tom", voice: "m", text: "Thanks. … It fits! How much is it?", tr: { ru: "Спасибо. … Подходит! Сколько стоит?", uz: "Rahmat. … To‘g‘ri keldi! Qancha turadi?" } },
          { who: "Assistant", voice: "f", text: "It's twenty-five pounds, but it's ten percent off today.", tr: { ru: "Двадцать пять фунтов, но сегодня на неё скидка десять процентов.", uz: "Yigirma besh funt, lekin bugun o‘n foiz chegirma bor." } },
          { who: "Tom", voice: "m", text: "Great. It's a present for my brother. Can I return it if it doesn't fit him?", tr: { ru: "Отлично. Это подарок брату. Можно будет вернуть, если ему не подойдёт?", uz: "Zo‘r. Bu akamga sovg‘a. Unga to‘g‘ri kelmasa, qaytarsam bo‘ladimi?" } },
          { who: "Assistant", voice: "f", text: "Yes, you can return it or exchange it within thirty days. Just keep the receipt.", tr: { ru: "Да, вернуть или обменять можно в течение тридцати дней. Только сохраните чек.", uz: "Ha, o‘ttiz kun ichida qaytarish yoki almashtirish mumkin. Faqat chekni saqlab qo‘ying." } },
          { who: "Tom", voice: "m", text: "Perfect. Can I pay by card?", tr: { ru: "Отлично. Можно картой?", uz: "Ajoyib. Karta bilan to‘lasam bo‘ladimi?" } },
          { who: "Assistant", voice: "f", text: "Of course. Here's your receipt. Have a nice day!", tr: { ru: "Конечно. Вот ваш чек. Хорошего дня!", uz: "Albatta. Mana chekingiz. Kuningiz xayrli o‘tsin!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I want refund.", right: "I'd like a refund, please.",
            why: { en: "refund needs a, and I'd like… please is much more polite than I want.", ru: "Перед refund нужен артикль a, а I'd like… please намного вежливее, чем I want.", uz: "refund dan oldin a artikli kerak, I'd like… please esa I want dan ancha xushmuomala." },
          },
          {
            wrong: "These jeans don't suit me — they're too small.", right: "These jeans don't fit me — they're too small.",
            why: { en: "Size problem = fit. suit = looks good on you (colour, style).", ru: "Проблема с размером — fit. suit — «идёт, к лицу» (цвет, фасон).", uz: "O‘lcham muammosi — fit. suit — «yarashmoq» (rang, uslub)." },
          },
          {
            wrong: "My order didn't come yet.", right: "My order hasn't arrived yet.",
            why: { en: "With yet we use the present perfect: hasn't arrived yet. You can also say: My order is late.", ru: "С yet используется Present Perfect: hasn't arrived yet. Можно и проще: My order is late.", uz: "yet bilan Present Perfect ishlatiladi: hasn't arrived yet. Oddiyroq ham bo‘ladi: My order is late." },
          },
          {
            wrong: "How much costs the delivery?", right: "How much is delivery?",
            why: { en: "Use How much is…? or How much does … cost? — never How much costs…?", ru: "Говорите How much is…? или How much does … cost? — но не How much costs…?", uz: "How much is…? yoki How much does … cost? deng — How much costs…? emas." },
          },
          {
            wrong: "I want to return back the shoes.", right: "I want to return the shoes.",
            why: { en: "return already means give back, so back is extra.", ru: "return уже значит «вернуть обратно», поэтому back лишнее.", uz: "return o‘zi «qaytarib bermoq» degani, shuning uchun back ortiqcha." },
          },
          {
            wrong: "Do you have this in more small size?", right: "Do you have this in a smaller size?",
            why: { en: "Short adjectives take -er: small → smaller. And add a: in a smaller size.", ru: "Короткие прилагательные получают -er: small → smaller. И нужен артикль: in a smaller size.", uz: "Qisqa sifatlar -er oladi: small → smaller. Artikl ham kerak: in a smaller size." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e1", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How much were the trainers?",
          options: ["40 dollars", "45 dollars", "38 dollars"], answer: 1,
          wrong: {
            0: { en: "40 dollars is the minimum for free delivery.", ru: "40 долларов — это минимальная сумма для бесплатной доставки.", uz: "40 dollar — bepul yetkazib berish uchun eng kam summa." },
            2: { en: "38 is Madina's size, not the price.", ru: "38 — это размер Мадины, а не цена.", uz: "38 — Madinaning o‘lchami, narx emas." },
          },
          hint: { en: "Find the word dollars in the first part.", ru: "Найдите слово dollars в начале текста.", uz: "Matn boshidan dollars so‘zini toping." },
          why: { en: "She found white trainers for forty-five dollars.", ru: "She found white trainers for forty-five dollars. — за сорок пять долларов.", uz: "She found white trainers for forty-five dollars. — qirq besh dollarga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e2", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why was delivery free?",
          options: ["Because Madina's order was over forty dollars.", "Because the order was late.", "Because Madina lives in Tashkent."], answer: 0,
          hint: { en: "Read what the website said.", ru: "Прочитайте, что было написано на сайте.", uz: "Saytda nima yozilganini o‘qing." },
          why: { en: "Free delivery for orders over forty dollars — and the trainers cost forty-five.", ru: "Бесплатная доставка для заказов дороже сорока долларов — а кроссовки стоили сорок пять.", uz: "Qirq dollardan oshgan buyurtmalarga yetkazib berish bepul — krossovka esa qirq besh dollar edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e3", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why was the order late?",
          options: ["because the trainers were out of stock", "because of bad weather", "because Madina paid late"], answer: 1,
          hint: { en: "Read the answer from customer service.", ru: "Прочитайте ответ службы поддержки.", uz: "Mijozlar xizmatining javobini o‘qing." },
          why: { en: "\"Your order is late because of bad weather.\"", ru: "«Your order is late because of bad weather.» — из-за плохой погоды.", uz: "«Your order is late because of bad weather.» — yomon ob-havo sababli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e4", kind: "mc",
          instr: { en: "Read the text and choose the correct answer.", ru: "Прочитайте текст и выберите правильный ответ.", uz: "Matnni o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What was the second problem?",
          options: ["The trainers were the wrong colour.", "The trainers were the wrong size.", "The trainers were broken."], answer: 1,
          hint: { en: "Look for the numbers 38 and 39.", ru: "Найдите числа 38 и 39.", uz: "38 va 39 raqamlarini toping." },
          why: { en: "They were size 39, not 38 — the wrong size.", ru: "Они были 39-го размера, а не 38-го — не тот размер.", uz: "Ular 38 emas, 39-o‘lcham edi — noto‘g‘ri o‘lcham." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e5", kind: "multi",
          instr: { en: "Choose all the sentences that are true about the text.", ru: "Выберите все предложения, верные по тексту.", uz: "Matnga ko‘ra to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "What is true?",
          options: ["Madina read reviews before she bought the trainers.", "She paid in cash.", "She tracked her order in the app.", "She asked for a refund.", "She got the right size in the end."],
          answer: [0, 2, 4],
          hint: { en: "Check each sentence in the text. Did she want her money back?", ru: "Проверьте каждое предложение по тексту. Она хотела вернуть деньги?", uz: "Har bir gapni matn bo‘yicha tekshiring. U pulini qaytarib olmoqchi edimi?" },
          why: { en: "She read reviews, tracked the order and got the right size. She paid by card, and she asked for an exchange, not a refund.", ru: "Она читала отзывы, отслеживала заказ и получила нужный размер. Платила она картой и просила обмен, а не возврат денег.", uz: "U sharhlarni o‘qidi, buyurtmani kuzatdi va to‘g‘ri o‘lchamni oldi. U karta bilan to‘ladi va pulni emas, almashtirishni so‘radi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e6", kind: "fill",
          instr: { en: "Complete the sentence about the text with one word.", ru: "Дополните предложение по тексту одним словом.", uz: "Matn bo‘yicha gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Madina tracked her ___ in the app every day.",
          answer: ["order"],
          tr: { ru: "Мадина каждый день отслеживала свой заказ в приложении.", uz: "Madina har kuni ilovada buyurtmasini kuzatdi." },
          hint: { en: "The things you ask a shop to send you.", ru: "То, что вы просите магазин прислать.", uz: "Do‘kondan yuborishni so‘ragan narsangiz." },
          why: { en: "track your order = see where it is.", ru: "track your order — отслеживать заказ.", uz: "track your order — buyurtmani kuzatmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e7", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "in stock", m: { en: "the shop has it now", ru: "есть в магазине сейчас", uz: "hozir do‘konda bor" } },
            { en: "out of stock", m: { en: "the shop has none now", ru: "сейчас нет в наличии", uz: "hozir mavjud emas" } },
            { en: "refund", m: { en: "your money back", ru: "возврат денег", uz: "pulingizni qaytarish" } },
            { en: "exchange", m: { en: "get a different one instead", ru: "получить другой вместо этого", uz: "o‘rniga boshqasini olish" } },
            { en: "checkout", m: { en: "the place where you pay", ru: "место, где вы платите", uz: "to‘lov qilinadigan joy" } },
          ],
          hint: { en: "Think about the steps of online shopping.", ru: "Вспомните этапы онлайн-покупки.", uz: "Onlayn xarid bosqichlarini eslang." },
          why: { en: "in stock ✓ / out of stock ✗ · refund = money back · exchange = a different item · checkout = pay.", ru: "in stock — есть / out of stock — нет · refund — деньги назад · exchange — обмен · checkout — оплата.", uz: "in stock — bor / out of stock — yo‘q · refund — pulni qaytarish · exchange — almashtirish · checkout — to‘lov." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e8", kind: "mc", instr: CHOOSE,
          prompt: "Your new jacket is too big. What do you write to the shop?",
          options: ["Could I exchange it for a smaller size, please?", "Give me a new jacket now.", "The jacket doesn't suit."], answer: 0,
          wrong: {
            1: { en: "This sounds rude. Use Could I…? or I'd like…", ru: "Это звучит грубо. Используйте Could I…? или I'd like…", uz: "Bu qo‘pol eshitiladi. Could I…? yoki I'd like… ishlating." },
            2: { en: "The problem is the size, so the verb is fit, not suit.", ru: "Проблема в размере, значит глагол fit, а не suit.", uz: "Muammo o‘lchamda, demak fe’l fit, suit emas." },
          },
          hint: { en: "Polite + clear: what you want.", ru: "Вежливо и ясно: чего вы хотите.", uz: "Xushmuomala va aniq: nima xohlaysiz." },
          why: { en: "Could I exchange it for a smaller size, please? — polite and clear.", ru: "Could I exchange it for a smaller size, please? — вежливо и понятно.", uz: "Could I exchange it for a smaller size, please? — xushmuomala va tushunarli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e9", kind: "fill",
          instr: { en: "Write one verb.", ru: "Впишите один глагол.", uz: "Bitta fe’l yozing." },
          prompt: "These shoes don't ___ me. They're too small.",
          answer: ["fit"],
          tr: { ru: "Эти туфли мне не по размеру. Они слишком маленькие.", uz: "Bu tufli menga to‘g‘ri kelmaydi. Juda kichik." },
          hint: { en: "A size problem.", ru: "Проблема с размером.", uz: "O‘lcham muammosi." },
          why: { en: "fit = be the right size: They don't fit me.", ru: "fit — подходить по размеру: They don't fit me.", uz: "fit — o‘lchamga to‘g‘ri kelmoq: They don't fit me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e10", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "The phone was broken, so I sent it back. I'd like a ___, please — I want my money back.",
          answer: ["refund"],
          tr: { ru: "Телефон был сломан, и я отправил его обратно. Я бы хотел вернуть деньги.", uz: "Telefon singan ekan, uni qaytarib yubordim. Pulimni qaytarib bersangiz, iltimos." },
          hint: { en: "money back = a ___", ru: "деньги назад = a ___", uz: "pulni qaytarish = a ___" },
          why: { en: "a refund = the shop gives your money back.", ru: "a refund — магазин возвращает вам деньги.", uz: "a refund — do‘kon pulingizni qaytaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e11", kind: "fix", instr: FIX,
          sentence: "I ordered a large, but you sended a medium.", at: 6, answer: ["sent"],
          hint: { en: "send is irregular.", ru: "send — неправильный глагол.", uz: "send — noto‘g‘ri fe’l." },
          why: { en: "send – sent – sent: …but you sent a medium.", ru: "send – sent – sent: …but you sent a medium.", uz: "send – sent – sent: …but you sent a medium." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e12", kind: "fix", instr: FIX,
          sentence: "Sorry, the black jacket is out from stock.", at: 6, answer: ["of"],
          hint: { en: "out ___ stock", ru: "out ___ stock", uz: "out ___ stock" },
          why: { en: "out of stock = the shop has none now.", ru: "out of stock — нет в наличии.", uz: "out of stock — mavjud emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "is", "delivery", "to", "Bukhara?"],
          tr: { ru: "Сколько стоит доставка в Бухару?", uz: "Buxoroga yetkazib berish qancha turadi?" },
          hint: { en: "How much + is + …?", ru: "How much + is + …?", uz: "How much + is + …?" },
          why: { en: "How much is delivery to Bukhara? — How much is…? asks for a price.", ru: "How much is delivery to Bukhara? — How much is…? спрашивает о цене.", uz: "How much is delivery to Bukhara? — How much is…? narxni so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e14", kind: "order", instr: ORDER_Q,
          words: ["When", "will", "my", "order", "arrive?"],
          tr: { ru: "Когда придёт мой заказ?", uz: "Buyurtmam qachon keladi?" },
          hint: { en: "When + will + subject + verb?", ru: "When + will + подлежащее + глагол?", uz: "When + will + ega + fe’l?" },
          why: { en: "When will my order arrive? — will comes before the subject.", ru: "When will my order arrive? — will стоит перед подлежащим.", uz: "When will my order arrive? — will egadan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e15", kind: "listen", instr: LISTEN,
          say: "Hello, this is Tom Brown. I ordered a blue jacket last week, but you sent a black one. Could I exchange it, please?",
          prompt: "What is the problem?",
          options: ["the wrong colour", "the wrong size", "late delivery"], answer: 0,
          hint: { en: "blue … but black.", ru: "blue … but black.", uz: "blue … but black." },
          why: { en: "He ordered blue but got black — the wrong colour.", ru: "Он заказал синюю, а получил чёрную — не тот цвет.", uz: "U ko‘k buyurtma qilgan, qora olgan — noto‘g‘ri rang." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e16", kind: "listen", instr: LISTEN,
          say: "Thank you for your order. Delivery is free, and your parcel will arrive in three to five working days.",
          prompt: "How much is delivery?",
          options: ["It's free.", "Five dollars.", "Three dollars."], answer: 0,
          wrong: {
            1: { en: "Five is about days, not money.", ru: "Пять — это про дни, а не про деньги.", uz: "Besh — kunlar haqida, pul haqida emas." },
            2: { en: "Three is about days, not money.", ru: "Три — это про дни, а не про деньги.", uz: "Uch — kunlar haqida, pul haqida emas." },
          },
          hint: { en: "Listen to the first sentence after thank you.", ru: "Слушайте фразу сразу после thank you.", uz: "thank you dan keyingi gapga quloq soling." },
          why: { en: "Delivery is free. 3–5 is the number of days.", ru: "Delivery is free. 3–5 — это количество дней.", uz: "Delivery is free. 3–5 — kunlar soni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-shop-online-e17", kind: "dict", instr: DICT,
          say: "Can I return it if it doesn't fit?",
          answer: ["Can I return it if it doesn't fit?", "Can I return it if it does not fit?"],
          hint: { en: "Eight words; doesn't has an apostrophe.", ru: "Восемь слов; в doesn't есть апостроф.", uz: "Sakkiz so‘z; doesn't da apostrof bor." },
          why: { en: "Can I return it if it doesn't fit? — a polite question before you buy.", ru: "Can I return it if it doesn't fit? — вежливый вопрос перед покупкой.", uz: "Can I return it if it doesn't fit? — xariddan oldingi xushmuomala savol." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you call an online shop about a problem with your order. Read the Customer's lines aloud. Then do it again with a different problem (wrong colour, late delivery, broken item).",
          ru: "Ролевая игра: вы звоните в интернет-магазин из-за проблемы с заказом. Прочитайте вслух реплики покупателя (Customer). Затем повторите с другой проблемой (не тот цвет, задержка доставки, сломанный товар).",
          uz: "Rolli o‘yin: buyurtmangizdagi muammo sababli internet-do‘konga qo‘ng‘iroq qilyapsiz. Xaridor (Customer) gaplarini ovoz chiqarib o‘qing. Keyin boshqa muammo bilan qaytadan bajaring (noto‘g‘ri rang, kechikkan yetkazib berish, singan mahsulot).",
        },
        lines: [
          { who: "Assistant", voice: "f", text: "Hello, customer service. How can I help you?", tr: { ru: "Здравствуйте, служба поддержки. Чем могу помочь?", uz: "Assalomu alaykum, mijozlar xizmati. Qanday yordam bera olaman?" } },
          { who: "Customer", voice: "m", text: "Hello. There's a problem with my order. I ordered a medium T-shirt, but you sent a large.", tr: { ru: "Здравствуйте. У меня проблема с заказом. Я заказывал футболку размера M, а вы прислали L.", uz: "Assalomu alaykum. Buyurtmamda muammo bor. Men M o‘lchamli futbolka buyurtma qilgandim, siz esa L yubordingiz." } },
          { who: "Assistant", voice: "f", text: "I'm sorry about that. What's your order number?", tr: { ru: "Приносим извинения. Какой номер вашего заказа?", uz: "Uzr so‘raymiz. Buyurtma raqamingiz qanday?" } },
          { who: "Customer", voice: "m", text: "It's four, five, seven, two.", tr: { ru: "Четыре, пять, семь, два.", uz: "To‘rt, besh, yetti, ikki." } },
          { who: "Assistant", voice: "f", text: "Thank you. Would you like an exchange or a refund?", tr: { ru: "Спасибо. Вы хотите обмен или возврат денег?", uz: "Rahmat. Almashtirishni xohlaysizmi yoki pulni qaytarishni?" } },
          { who: "Customer", voice: "m", text: "Could I exchange it for a medium, please?", tr: { ru: "Можно обменять на размер M, пожалуйста?", uz: "M o‘lchamga almashtirib bersangiz bo‘ladimi, iltimos?" } },
          { who: "Assistant", voice: "f", text: "Of course. We'll send you a medium tomorrow. Delivery is free.", tr: { ru: "Конечно. Завтра мы отправим вам размер M. Доставка бесплатная.", uz: "Albatta. Ertaga sizga M o‘lcham yuboramiz. Yetkazib berish bepul." } },
          { who: "Customer", voice: "m", text: "Thank you very much!", tr: { ru: "Большое спасибо!", uz: "Katta rahmat!" } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "You bought something online and there is a problem (wrong size or colour, late delivery, or it is broken). Write a polite email to the shop. Say what you ordered and when, what the problem is, and what you would like (an exchange or a refund).",
          ru: "Вы купили что-то в интернете, и возникла проблема (не тот размер или цвет, задержка доставки или товар сломан). Напишите вежливое письмо в магазин: что и когда вы заказали, в чём проблема и чего вы хотите (обмен или возврат денег).",
          uz: "Siz internetdan biror narsa sotib oldingiz va muammo chiqdi (noto‘g‘ri o‘lcham yoki rang, kechikkan yetkazib berish yoki singan). Do‘konga xushmuomala xat yozing: nimani va qachon buyurtma qildingiz, muammo nima va nimani xohlaysiz (almashtirish yoki pulni qaytarish).",
        },
        tips: [
          { en: "Start with Dear… / Hello, and end with Thank you, + your name.", ru: "Начните с Dear… / Hello, закончите Thank you, + ваше имя.", uz: "Dear… / Hello bilan boshlang, Thank you, + ismingiz bilan tugating." },
          { en: "Use I ordered…, but… and Could I…, please? / I'd like…", ru: "Используйте I ordered…, but… и Could I…, please? / I'd like…", uz: "I ordered…, but… va Could I…, please? / I'd like… dan foydalaning." },
          { en: "Give the order number — the shop needs it.", ru: "Укажите номер заказа — он нужен магазину.", uz: "Buyurtma raqamini yozing — do‘konga u kerak." },
        ],
        model: "Hello, my name is Aziz Karimov. On the fifth of May I ordered a grey hoodie from your website. My order number is 3381. The parcel arrived yesterday, but there is a problem: I ordered a size medium, but you sent a small, and it doesn't fit me. Could I exchange it for a medium, please? If the medium is out of stock, I'd like a refund. Thank you for your help. Best wishes, Aziz",
        modelTr: {
          ru: "Здравствуйте, меня зовут Азиз Каримов. Пятого мая я заказал на вашем сайте серую толстовку. Номер моего заказа — 3381. Посылка пришла вчера, но есть проблема: я заказывал размер M, а вы прислали S, и она мне мала. Можно обменять её на размер M? Если размера M нет в наличии, я бы хотел вернуть деньги. Спасибо за помощь. С наилучшими пожеланиями, Азиз",
          uz: "Assalomu alaykum, mening ismim Aziz Karimov. 5-may kuni saytingizdan kulrang xudi buyurtma qildim. Buyurtma raqamim — 3381. Posilka kecha keldi, lekin muammo bor: men M o‘lcham buyurtma qilgandim, siz esa S yubordingiz va u menga kichik. Uni M o‘lchamga almashtirib bersangiz bo‘ladimi? Agar M o‘lcham mavjud bo‘lmasa, pulimni qaytarib olmoqchiman. Yordamingiz uchun rahmat. Hurmat bilan, Aziz",
        },
      },
    ],
    quiz: [
      {
        id: "a2-shop-online-q1", kind: "mc", instr: CHOOSE,
        prompt: "The website says: \"Out of stock.\" What does it mean?",
        options: ["The shop doesn't have it now.", "Delivery is free.", "It's on sale."], answer: 0,
        hint: { en: "out = not there.", ru: "out — нет.", uz: "out — yo‘q." },
        why: { en: "Out of stock = the shop has none now; you can't buy it today.", ru: "Out of stock — товара сейчас нет, купить его пока нельзя.", uz: "Out of stock — mahsulot hozir yo‘q, hozircha sotib olib bo‘lmaydi." },
      },
      {
        id: "a2-shop-online-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "I always read the customer ___ before I buy something online.",
        answer: ["reviews", "review"],
        tr: { ru: "Я всегда читаю отзывы покупателей, прежде чем что-то купить онлайн.", uz: "Internetdan biror narsa olishdan oldin doim xaridorlar sharhlarini o‘qiyman." },
        hint: { en: "What other customers write, often with stars.", ru: "То, что пишут другие покупатели, часто со звёздами.", uz: "Boshqa xaridorlar yozgan narsa, ko‘pincha yulduzchalar bilan." },
        why: { en: "reviews = what customers write about a product.", ru: "reviews — отзывы покупателей о товаре.", uz: "reviews — xaridorlarning mahsulot haqidagi sharhlari." },
      },
      {
        id: "a2-shop-online-q3", kind: "mc",
        instr: { en: "Choose the most polite sentence.", ru: "Выберите самое вежливое предложение.", uz: "Eng xushmuomala gapni tanlang." },
        prompt: "Your order is broken. What do you say?",
        options: ["I want my money now!", "I'd like a refund, please.", "Give me refund."], answer: 1,
        hint: { en: "I'd like… + please.", ru: "I'd like… + please.", uz: "I'd like… + please." },
        why: { en: "I'd like a refund, please. — polite and correct (a refund).", ru: "I'd like a refund, please. — вежливо и правильно (с артиклем a).", uz: "I'd like a refund, please. — xushmuomala va to‘g‘ri (a artikli bilan)." },
      },
      {
        id: "a2-shop-online-q4", kind: "fix", instr: FIX,
        sentence: "This dress doesn't suit me. It's two sizes too big.", at: 3, answer: ["fit"],
        hint: { en: "The problem is the size.", ru: "Проблема в размере.", uz: "Muammo o‘lchamda." },
        why: { en: "Size → fit: This dress doesn't fit me.", ru: "Размер → fit: This dress doesn't fit me.", uz: "O‘lcham → fit: This dress doesn't fit me." },
      },
      {
        id: "a2-shop-online-q5", kind: "mc",
        instr: { en: "Read and choose the correct answer.", ru: "Прочитайте и выберите правильный ответ.", uz: "O‘qing va to‘g‘ri javobni tanlang." },
        prompt: "\"Free returns within 30 days. Keep your receipt.\" You bought a jacket 10 days ago and you have the receipt. Can you return it?",
        options: ["Yes, and it costs nothing.", "Yes, but you must pay for it.", "No, it's too late."], answer: 0,
        hint: { en: "10 days < 30 days; free = no money.", ru: "10 дней < 30 дней; free — бесплатно.", uz: "10 kun < 30 kun; free — bepul." },
        why: { en: "Free returns within 30 days: after 10 days you can still return it, for free.", ru: "Бесплатный возврат в течение 30 дней: через 10 дней ещё можно вернуть, и бесплатно.", uz: "30 kun ichida bepul qaytarish: 10 kundan keyin ham qaytarish mumkin, bepul." },
      },
    ],
  },
];
