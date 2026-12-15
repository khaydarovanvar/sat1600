/* English Academy · unit b1-u13 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-tech-words", level: "b1", unit: "b1-u13", title: "Technology and social media",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about your phone, apps and social media with words like update, notification, follower, privacy and screen time, use the right prepositions (comment on, scroll through, log on to) and talk about online risks such as hacking and cyberbullying.",
      ru: "Вы научитесь говорить о телефоне, приложениях и соцсетях, используя слова update, notification, follower, privacy, screen time, правильно ставить предлоги (comment on, scroll through, log on to) и рассказывать об опасностях в интернете, например о взломе и кибербуллинге.",
      uz: "Siz update, notification, follower, privacy, screen time kabi so‘zlar bilan telefoningiz, ilovalar va ijtimoiy tarmoqlar haqida gapirishni, predloglarni to‘g‘ri ishlatishni (comment on, scroll through, log on to) hamda xakerlik va kiberbulling kabi internetdagi xavflar haqida gapirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Devices, apps and settings", ru: "Устройства, приложения и настройки", uz: "Qurilmalar, ilovalar va sozlamalar" },
        body: {
          en: "A device is any phone, tablet, laptop or smartwatch. On a device you install apps, and from time to time you install an update (a newer version). In the settings you can change how the device works: the language, the sound, the notifications (the small messages that appear on your screen) and your privacy. Your screen time is how many hours a day you spend looking at a screen. Many of these words are both nouns and verbs: an update / to update, a post / to post, a comment / to comment, a share / to share.",
          ru: "Device (устройство) — это любой телефон, планшет, ноутбук или смарт-часы. На устройство устанавливают (install) приложения, а время от времени — обновление (an update, более новую версию). В настройках (settings) можно изменить, как работает устройство: язык, звук, уведомления (notifications — маленькие сообщения на экране) и конфиденциальность (privacy). Screen time — сколько часов в день вы смотрите в экран. Многие из этих слов — и существительные, и глаголы: an update / to update, a post / to post, a comment / to comment, a share / to share.",
          uz: "Device (qurilma) — bu har qanday telefon, planshet, noutbuk yoki aqlli soat. Qurilmaga ilovalar o‘rnatiladi (install), vaqti-vaqti bilan esa yangilanish (an update, yangiroq versiya) o‘rnatiladi. Sozlamalarda (settings) qurilma qanday ishlashini o‘zgartirish mumkin: til, ovoz, bildirishnomalar (notifications — ekranda chiqadigan kichik xabarlar) va maxfiylik (privacy). Screen time — kuniga necha soat ekranga qarashingiz. Bu so‘zlarning ko‘pi ham ot, ham fe’l bo‘ladi: an update / to update, a post / to post, a comment / to comment, a share / to share.",
        },
        rules: [
          {
            en: "install an app ON your phone · download an app FROM the store · install an update",
            ru: "install an app ON your phone (установить на телефон) · download an app FROM the store (скачать из магазина) · install an update (установить обновление)",
            uz: "install an app ON your phone (telefonga o‘rnatmoq) · download an app FROM the store (do‘kondan yuklab olmoq) · install an update (yangilanish o‘rnatmoq)",
          },
          {
            en: "turn on / turn off notifications · change the settings · check your privacy settings",
            ru: "turn on / turn off notifications (включить / выключить уведомления) · change the settings (изменить настройки) · check your privacy settings (проверить настройки конфиденциальности)",
            uz: "turn on / turn off notifications (bildirishnomalarni yoqmoq / o‘chirmoq) · change the settings (sozlamalarni o‘zgartirmoq) · check your privacy settings (maxfiylik sozlamalarini tekshirmoq)",
          },
          {
            en: "settings is almost always plural: Go to Settings. screen time is uncountable: too much screen time (not «too many screen times»).",
            ru: "settings почти всегда во множественном числе: Go to Settings. screen time — неисчисляемое: too much screen time (а не «too many screen times»).",
            uz: "settings deyarli doim ko‘plikda: Go to Settings. screen time sanalmaydigan ot: too much screen time («too many screen times» emas).",
          },
        ],
        pattern: "install / update / turn off + app · notifications · settings",
      },
      {
        t: "explain",
        head: { en: "Social media: people, actions and risks", ru: "Соцсети: люди, действия и риски", uz: "Ijtimoiy tarmoqlar: odamlar, harakatlar va xavflar" },
        body: {
          en: "On social media you post photos and videos, other people comment on them and share them with their friends. Your followers are the people who follow you (follow has no preposition: I follow her). An influencer is a person with many followers who companies pay to advertise things. When a post spreads very fast and millions of people see it, it goes viral. There are risks too: somebody can hack your account (get into it without permission), cyberbullying is using the internet to hurt or scare someone, and your digital footprint is everything you have ever done online — it can stay there for years.",
          ru: "В соцсетях вы выкладываете (post) фото и видео, другие люди их комментируют (comment on) и делятся ими (share) с друзьями. Followers (подписчики) — люди, которые на вас подписаны (у follow нет предлога: I follow her). Influencer (блогер, инфлюенсер) — человек с большим числом подписчиков, которому компании платят за рекламу. Когда пост очень быстро распространяется и его видят миллионы, он go viral («становится вирусным»). Есть и риски: кто-то может взломать (hack) ваш аккаунт, cyberbullying — травля в интернете, а digital footprint (цифровой след) — всё, что вы когда-либо делали в сети; он может храниться годами.",
          uz: "Ijtimoiy tarmoqlarda siz rasm va videolar joylaysiz (post), boshqalar ularga izoh yozadi (comment on) va do‘stlari bilan ulashadi (share). Followers (obunachilar) — sizga obuna bo‘lgan odamlar (follow dan keyin predlog kelmaydi: I follow her). Influencer (bloger) — ko‘p obunachisi bor, kompaniyalar reklama uchun pul to‘laydigan odam. Post juda tez tarqalib, uni millionlab odamlar ko‘rsa, u go viral bo‘ladi («virusli bo‘lib ketadi»). Xavflar ham bor: kimdir akkauntingizni buzib kirishi (hack) mumkin, cyberbullying — internet orqali kimnidir xafa qilish yoki qo‘rqitish, digital footprint (raqamli iz) esa internetda qilgan hamma ishingiz; u yillar davomida saqlanib qolishi mumkin.",
        },
        rules: [
          {
            en: "comment ON a post · share something WITH someone · follow someone (no preposition)",
            ru: "comment ON a post · share something WITH someone · follow someone (без предлога)",
            uz: "comment ON a post · share something WITH someone · follow someone (predlogsiz)",
          },
          {
            en: "scroll through your feed · log on / log in TO your account · log out · keep in touch WITH friends",
            ru: "scroll through your feed (листать ленту) · log on / log in TO your account (войти в аккаунт) · log out (выйти) · keep in touch WITH friends (поддерживать связь с друзьями)",
            uz: "scroll through your feed (lentani varaqlamoq) · log on / log in TO your account (akkauntga kirmoq) · log out (chiqmoq) · keep in touch WITH friends (do‘stlar bilan aloqada bo‘lmoq)",
          },
          {
            en: "A video goes viral (not «becomes viral» or «gets viral»). An account is hacked (passive: we often don't know who did it).",
            ru: "Видео goes viral (а не «becomes viral» или «gets viral»). Аккаунт is hacked (пассив: часто мы не знаем, кто это сделал).",
            uz: "Video goes viral («becomes viral» yoki «gets viral» emas). Akkaunt is hacked (majhul nisbat: ko‘pincha buni kim qilganini bilmaymiz).",
          },
        ],
        pattern: "post → comment on → share with → go viral",
      },
      {
        t: "examples",
        items: [
          { en: "My phone keeps asking me to install an update.", tr: { ru: "Телефон всё время просит меня установить обновление.", uz: "Telefonim tinmay yangilanish o‘rnatishimni so‘rayapti." }, hl: "install an update" },
          { en: "I turned off notifications from most apps, and now I can concentrate.", tr: { ru: "Я выключил уведомления от большинства приложений, и теперь могу сосредоточиться.", uz: "Ko‘p ilovalarning bildirishnomalarini o‘chirib qo‘ydim, endi diqqatimni jamlay olaman." }, hl: "turned off notifications" },
          { en: "Go to Settings and check who can see your posts.", tr: { ru: "Зайди в настройки и проверь, кто может видеть твои посты.", uz: "Sozlamalarga kir va postlaringni kim ko‘ra olishini tekshir." }, hl: "Go to Settings" },
          {
            en: "Dilnoza commented on my photo from Samarkand.", tr: { ru: "Дильноза прокомментировала моё фото из Самарканда.", uz: "Dilnoza mening Samarqanddagi rasmimga izoh yozdi." }, hl: "commented on",
            note: {
              en: "comment needs on before the thing: comment on a photo, a post, a video.",
              ru: "После comment нужен предлог on: comment on a photo, a post, a video.",
              uz: "comment dan keyin on predlogi keladi: comment on a photo, a post, a video.",
            },
          },
          { en: "Timur's video of our cat went viral in two days.", tr: { ru: "Видео Тимура с нашим котом стало вирусным за два дня.", uz: "Temurning mushugimiz haqidagi videosi ikki kunda virusli bo‘lib ketdi." }, hl: "went viral" },
          { en: "She's an influencer with three hundred thousand followers.", tr: { ru: "Она блогер с тремястами тысячами подписчиков.", uz: "U uch yuz ming obunachisi bor bloger." }, hl: "followers" },
          { en: "I spend too much time scrolling through my feed before bed.", tr: { ru: "Я слишком много времени листаю ленту перед сном.", uz: "Uxlashdan oldin lentani varaqlashga juda ko‘p vaqt sarflayman." }, hl: "scrolling through" },
          {
            en: "My cousin's account was hacked, and somebody sent strange messages from it.", tr: { ru: "Аккаунт моего двоюродного брата взломали, и кто-то отправлял с него странные сообщения.", uz: "Amakivachchamning akkauntini buzib kirishdi va kimdir undan g‘alati xabarlar yubordi." }, hl: "was hacked",
            note: {
              en: "Passive: we don't know who hacked it, so the account is the subject.",
              ru: "Пассив: мы не знаем, кто взломал, поэтому подлежащее — аккаунт.",
              uz: "Majhul nisbat: kim buzganini bilmaymiz, shuning uchun ega — akkaunt.",
            },
          },
          { en: "Cyberbullying can hurt as much as bullying at school.", tr: { ru: "Травля в интернете может ранить так же сильно, как травля в школе.", uz: "Kiberbulling maktabdagi zo‘ravonlik kabi og‘riqli bo‘lishi mumkin." }, hl: "Cyberbullying" },
          { en: "Think before you post: your digital footprint stays online for years.", tr: { ru: "Думай, прежде чем публиковать: твой цифровой след остаётся в сети годами.", uz: "Joylashdan oldin o‘yla: raqamli izing internetda yillar davomida qoladi." }, hl: "digital footprint" },
          { en: "We live in different cities, but we keep in touch online.", tr: { ru: "Мы живём в разных городах, но поддерживаем связь в интернете.", uz: "Biz turli shaharlarda yashaymiz, lekin internet orqali aloqada turamiz." }, hl: "keep in touch" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "device", ipa: "/dɪˈvaɪs/", pos: "noun",
            def: { en: "a machine or tool for a special job, like a phone, a tablet or a laptop", ru: "устройство для определённой задачи: телефон, планшет, ноутбук", uz: "maxsus ish uchun mo‘ljallangan qurilma: telefon, planshet, noutbuk" },
            tr: { ru: "устройство", uz: "qurilma" },
            ex: "Please turn off all devices during the exam.", exTr: { ru: "Пожалуйста, выключите все устройства во время экзамена.", uz: "Iltimos, imtihon paytida barcha qurilmalarni o‘chiring." },
          },
          {
            w: "update", ipa: "/ˈʌp.deɪt/", pos: "noun / verb",
            def: { en: "a newer version of an app or program; to make something newer", ru: "более новая версия приложения или программы; обновлять", uz: "ilova yoki dasturning yangiroq versiyasi; yangilamoq" },
            tr: { ru: "обновление; обновлять", uz: "yangilanish; yangilamoq" },
            ex: "The update fixed the problem with the camera.", exTr: { ru: "Обновление исправило проблему с камерой.", uz: "Yangilanish kameradagi muammoni tuzatdi." },
          },
          {
            w: "install", ipa: "/ɪnˈstɔːl/", pos: "verb",
            def: { en: "to put a new app or program on a device so that it works", ru: "поставить новое приложение или программу на устройство", uz: "yangi ilova yoki dasturni qurilmaga o‘rnatmoq" },
            tr: { ru: "устанавливать", uz: "o‘rnatmoq" },
            ex: "I installed a new dictionary app on my phone.", exTr: { ru: "Я установил на телефон новое приложение-словарь.", uz: "Telefonimga yangi lug‘at ilovasini o‘rnatdim." },
          },
          {
            w: "settings", ipa: "/ˈset.ɪŋz/", pos: "noun (plural)",
            def: { en: "the choices you make about how a device or app works", ru: "параметры, которые определяют, как работает устройство или приложение", uz: "qurilma yoki ilova qanday ishlashini belgilaydigan parametrlar" },
            tr: { ru: "настройки", uz: "sozlamalar" },
            ex: "You can change the language in the settings.", exTr: { ru: "Язык можно поменять в настройках.", uz: "Tilni sozlamalarda o‘zgartirish mumkin." },
          },
          {
            w: "notification", ipa: "/ˌnəʊ.tɪ.fɪˈkeɪ.ʃən/", pos: "noun",
            def: { en: "a short message on your screen that tells you something new has happened", ru: "короткое сообщение на экране о том, что произошло что-то новое", uz: "ekranda yangi narsa sodir bo‘lganini bildiruvchi qisqa xabar" },
            tr: { ru: "уведомление", uz: "bildirishnoma" },
            ex: "I get a notification every time someone likes my photo.", exTr: { ru: "Я получаю уведомление каждый раз, когда кто-то лайкает моё фото.", uz: "Har safar kimdir rasmimni yoqtirsa, bildirishnoma olaman." },
          },
          {
            w: "follower", ipa: "/ˈfɒl.əʊ.ər/", pos: "noun",
            def: { en: "a person who follows someone on social media and sees their posts", ru: "человек, который подписан на кого-то в соцсетях и видит его посты", uz: "ijtimoiy tarmoqda kimgadir obuna bo‘lib, uning postlarini ko‘radigan odam" },
            tr: { ru: "подписчик", uz: "obunachi" },
            ex: "Our school page has more than two thousand followers.", exTr: { ru: "У страницы нашей школы больше двух тысяч подписчиков.", uz: "Maktabimiz sahifasining ikki mingdan ortiq obunachisi bor." },
          },
          {
            w: "post", ipa: "/pəʊst/", pos: "verb / noun",
            def: { en: "to put a message, photo or video online; the message, photo or video itself", ru: "выложить сообщение, фото или видео в сеть; сам пост", uz: "xabar, rasm yoki videoni internetga joylamoq; postning o‘zi" },
            tr: { ru: "выкладывать; пост", uz: "joylamoq; post" },
            ex: "Aziz posted a photo of his new bike.", exTr: { ru: "Азиз выложил фото своего нового велосипеда.", uz: "Aziz yangi velosipedining rasmini joyladi." },
          },
          {
            w: "comment", ipa: "/ˈkɒm.ent/", pos: "noun / verb",
            def: { en: "something you write under a post to give your opinion; to write it", ru: "то, что вы пишете под постом, чтобы высказать мнение; комментировать", uz: "fikr bildirish uchun post ostiga yozadigan narsangiz; izoh yozmoq" },
            tr: { ru: "комментарий; комментировать", uz: "izoh; izoh yozmoq" },
            ex: "Thanks for all the kind comments on my video!", exTr: { ru: "Спасибо за все добрые комментарии к моему видео!", uz: "Videoimga yozilgan barcha iliq izohlar uchun rahmat!" },
          },
          {
            w: "influencer", ipa: "/ˈɪn.flu.ən.sər/", pos: "noun",
            def: { en: "a person with many followers who companies pay to talk about their products", ru: "человек с большим числом подписчиков, которому компании платят за рекламу товаров", uz: "ko‘p obunachisi bor, kompaniyalar mahsulotlari haqida gapirgani uchun pul to‘laydigan odam" },
            tr: { ru: "блогер, инфлюенсер", uz: "bloger, influenser" },
            ex: "The influencer showed her followers a new face cream.", exTr: { ru: "Блогер показала подписчикам новый крем для лица.", uz: "Bloger obunachilariga yangi yuz kremini ko‘rsatdi." },
          },
          {
            w: "privacy", ipa: "/ˈprɪv.ə.si/", pos: "noun (uncountable)",
            def: { en: "the right to keep your personal life and information secret", ru: "право сохранять личную жизнь и личные данные в тайне", uz: "shaxsiy hayot va ma’lumotlarni sir saqlash huquqi" },
            tr: { ru: "конфиденциальность, частная жизнь", uz: "maxfiylik, shaxsiy hayot" },
            ex: "Check your privacy settings so strangers can't see your photos.", exTr: { ru: "Проверь настройки конфиденциальности, чтобы незнакомцы не видели твои фото.", uz: "Begonalar rasmlaringni ko‘rmasligi uchun maxfiylik sozlamalarini tekshir." },
          },
          {
            w: "screen time", ipa: "/ˈskriːn ˌtaɪm/", pos: "noun (uncountable)",
            def: { en: "the time you spend looking at a phone, computer or TV screen", ru: "время, которое вы проводите перед экраном телефона, компьютера или телевизора", uz: "telefon, kompyuter yoki televizor ekraniga qarab o‘tkazgan vaqtingiz" },
            tr: { ru: "экранное время", uz: "ekran vaqti" },
            ex: "My screen time was five hours yesterday!", exTr: { ru: "Вчера моё экранное время было пять часов!", uz: "Kecha ekran vaqtim besh soat bo‘ldi!" },
          },
          {
            w: "go viral", ipa: "/ˌɡəʊ ˈvaɪə.rəl/", pos: "phrase",
            def: { en: "(of a video, photo or post) to spread very quickly online to a huge number of people", ru: "(о видео, фото, посте) очень быстро распространиться в сети среди огромного числа людей", uz: "(video, rasm, post haqida) internetda juda tez va juda ko‘p odamlar orasida tarqalmoq" },
            tr: { ru: "стать вирусным", uz: "virusli bo‘lib ketmoq" },
            ex: "Nobody expected the video to go viral.", exTr: { ru: "Никто не ожидал, что видео станет вирусным.", uz: "Video virusli bo‘lib ketishini hech kim kutmagandi." },
          },
          {
            w: "hack", ipa: "/hæk/", pos: "verb",
            def: { en: "to get into someone's computer or account without permission", ru: "проникнуть в чужой компьютер или аккаунт без разрешения, взломать", uz: "birovning kompyuteri yoki akkauntiga ruxsatsiz kirib olmoq, buzmoq" },
            tr: { ru: "взламывать", uz: "buzib kirmoq" },
            ex: "Use a strong password so nobody can hack your account.", exTr: { ru: "Используй надёжный пароль, чтобы никто не взломал твой аккаунт.", uz: "Hech kim akkauntingni buzib kira olmasligi uchun kuchli parol ishlat." },
          },
          {
            w: "cyberbullying", ipa: "/ˈsaɪ.bəˌbʊl.i.ɪŋ/", pos: "noun (uncountable)",
            def: { en: "using the internet or phone messages to hurt, scare or laugh at someone again and again", ru: "использование интернета или сообщений, чтобы постоянно обижать, пугать или высмеивать кого-то; кибертравля", uz: "kimnidir internet yoki xabarlar orqali qayta-qayta xafa qilish, qo‘rqitish yoki masxara qilish" },
            tr: { ru: "кибербуллинг, травля в сети", uz: "kiberbulling, internetdagi ta’qib" },
            ex: "Our school has strict rules against cyberbullying.", exTr: { ru: "В нашей школе строгие правила против кибербуллинга.", uz: "Maktabimizda kiberbullingga qarshi qat’iy qoidalar bor." },
          },
          {
            w: "digital footprint", ipa: "/ˌdɪdʒ.ɪ.təl ˈfʊt.prɪnt/", pos: "noun",
            def: { en: "all the information about you that exists online because of what you have done there", ru: "вся информация о вас, которая есть в интернете из-за ваших действий там; цифровой след", uz: "internetdagi harakatlaringiz tufayli u yerda qolgan siz haqingizdagi barcha ma’lumotlar; raqamli iz" },
            tr: { ru: "цифровой след", uz: "raqamli iz" },
            ex: "Employers sometimes check your digital footprint before they hire you.", exTr: { ru: "Работодатели иногда проверяют ваш цифровой след, прежде чем взять на работу.", uz: "Ish beruvchilar ba’zan ishga olishdan oldin raqamli izingizni tekshiradi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, you've been scrolling through your phone for two hours!", tr: { ru: "Тимур, ты уже два часа листаешь телефон!", uz: "Temur, ikki soatdan beri telefoningni varaqlayapsan!" } },
          { who: "Timur", voice: "m", text: "I know, I know. My screen time this week is terrible, almost six hours a day.", tr: { ru: "Знаю, знаю. Моё экранное время на этой неделе ужасное — почти шесть часов в день.", uz: "Bilaman, bilaman. Bu haftadagi ekran vaqtim dahshat — kuniga deyarli olti soat." } },
          { who: "Madina", voice: "f", text: "Why don't you turn off some notifications? Your phone beeps every two minutes.", tr: { ru: "Почему бы тебе не выключить часть уведомлений? Телефон пищит каждые две минуты.", uz: "Nega ba’zi bildirishnomalarni o‘chirib qo‘ymaysan? Telefoning har ikki daqiqada jiringlaydi." } },
          { who: "Timur", voice: "m", text: "But I need to read the comments! Remember the video I posted about our cat? It went viral. It's got forty thousand views.", tr: { ru: "Но мне нужно читать комментарии! Помнишь видео про нашего кота, которое я выложил? Оно стало вирусным. У него сорок тысяч просмотров.", uz: "Lekin izohlarni o‘qishim kerak! Mushugimiz haqida joylagan videoimni eslaysanmi? U virusli bo‘lib ketdi. Qirq ming marta ko‘rilgan." } },
          { who: "Madina", voice: "f", text: "Wow! How many followers have you got now?", tr: { ru: "Ого! А сколько у тебя теперь подписчиков?", uz: "Voy! Hozir nechta obunaching bor?" } },
          { who: "Timur", voice: "m", text: "About two thousand. Maybe I'll become an influencer.", tr: { ru: "Около двух тысяч. Может, я стану блогером.", uz: "Ikki mingga yaqin. Balki bloger bo‘larman." } },
          { who: "Madina", voice: "f", text: "Just be careful. Is your account private? Check your privacy settings.", tr: { ru: "Только будь осторожен. Твой аккаунт закрытый? Проверь настройки конфиденциальности.", uz: "Faqat ehtiyot bo‘l. Akkaunting yopiqmi? Maxfiylik sozlamalarini tekshir." } },
          { who: "Timur", voice: "m", text: "Hmm, it's public. Anyone can see my posts.", tr: { ru: "Хм, он открытый. Мои посты может видеть кто угодно.", uz: "Hmm, ochiq ekan. Postlarimni istalgan odam ko‘ra oladi." } },
          { who: "Madina", voice: "f", text: "Then change it, and use a stronger password. My friend's account was hacked last month, and someone posted horrible messages from it.", tr: { ru: "Тогда измени это и поставь пароль понадёжнее. Аккаунт моей подруги взломали в прошлом месяце, и кто-то выкладывал с него ужасные сообщения.", uz: "Unda o‘zgartir va kuchliroq parol qo‘y. O‘tgan oy dugonamning akkauntini buzib kirishdi va kimdir undan dahshatli xabarlar joyladi." } },
          { who: "Timur", voice: "m", text: "That's awful. OK, I'll do it now. Oh, wait, the app wants me to install an update first.", tr: { ru: "Это ужасно. Ладно, сделаю сейчас. Ой, подожди, приложение сначала хочет, чтобы я установил обновление.", uz: "Bu dahshat. Mayli, hozir qilaman. Voy, shoshma, ilova avval yangilanish o‘rnatishimni so‘rayapti." } },
          { who: "Madina", voice: "f", text: "Install it, log out and go and do your homework!", tr: { ru: "Установи, выйди из аккаунта и иди делай уроки!", uz: "O‘rnat, akkauntdan chiq va borib uy vazifangni qil!" } },
          { who: "Timur", voice: "m", text: "Fine. But first I'm sharing the cat video with Grandma. She doesn't use social media, but she likes to keep in touch on Telegram.", tr: { ru: "Ладно. Но сначала я отправлю видео с котом бабушке. Она не пользуется соцсетями, но любит быть на связи в Телеграме.", uz: "Mayli. Lekin avval mushuk videosini buvimga ulashaman. U ijtimoiy tarmoqlardan foydalanmaydi, lekin Telegramda aloqada bo‘lishni yaxshi ko‘radi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I commented your photo.", right: "I commented on your photo.",
            why: {
              en: "comment needs on. In Russian «комментировать фото» and Uzbek «rasmga izoh yozmoq» don't show this preposition, so it is easy to forget.",
              ru: "После comment нужен предлог on. В русском «комментировать фото» предлога нет, поэтому его легко забыть.",
              uz: "comment dan keyin on kerak. O‘zbekcha «rasmga izoh yozmoq»da bu predlog ko‘rinmaydi, shuning uchun uni unutish oson.",
            },
          },
          {
            wrong: "I follow on her because she posts great recipes.", right: "I follow her because she posts great recipes.",
            why: {
              en: "follow takes a direct object: follow someone. Don't copy «подписаться на» / «obuna bo‘lmoq».",
              ru: "follow употребляется без предлога: follow someone. Не переносите сюда «подписаться на».",
              uz: "follow predlogsiz ishlatiladi: follow someone. «...ga obuna bo‘lmoq» qurilishini ko‘chirmang.",
            },
          },
          {
            wrong: "Her video became viral.", right: "Her video went viral.",
            why: {
              en: "The fixed phrase is go viral (went viral, has gone viral).",
              ru: "Устойчивое выражение — go viral (went viral, has gone viral).",
              uz: "Turg‘un ibora — go viral (went viral, has gone viral).",
            },
          },
          {
            wrong: "I spend too many screen time on games.", right: "I spend too much screen time on games.",
            why: {
              en: "screen time (like time) is uncountable, so use much, not many.",
              ru: "screen time (как и time) — неисчисляемое, поэтому much, а не many.",
              uz: "screen time (xuddi time kabi) sanalmaydi, shuning uchun many emas, much ishlatiladi.",
            },
          },
          {
            wrong: "Install the app in your phone.", right: "Install the app on your phone.",
            why: {
              en: "Apps are on a phone, a tablet or a computer: install it on your phone, I've got it on my laptop.",
              ru: "Приложения находятся on (на) телефоне, планшете, компьютере: install it on your phone, I've got it on my laptop.",
              uz: "Ilovalar telefon, planshet, kompyuterda on bilan aytiladi: install it on your phone, I've got it on my laptop.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e1", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "device", m: { en: "a phone, tablet or laptop", ru: "телефон, планшет или ноутбук", uz: "telefon, planshet yoki noutbuk" } },
            { en: "notification", m: { en: "a short message that appears on your screen", ru: "короткое сообщение, которое появляется на экране", uz: "ekranda chiqadigan qisqa xabar" } },
            { en: "settings", m: { en: "the choices about how an app works", ru: "параметры работы приложения", uz: "ilova qanday ishlashi haqidagi tanlovlar" } },
            { en: "follower", m: { en: "a person who sees your posts because they chose to", ru: "человек, который видит ваши посты, потому что подписался", uz: "obuna bo‘lgani uchun postlaringizni ko‘radigan odam" } },
            { en: "influencer", m: { en: "a person who is paid to show products to many followers", ru: "человек, которому платят за показ товаров множеству подписчиков", uz: "ko‘p obunachilarga mahsulot ko‘rsatgani uchun pul oladigan odam" } },
            { en: "privacy", m: { en: "keeping your personal information secret", ru: "сохранение личной информации в тайне", uz: "shaxsiy ma’lumotlarni sir saqlash" } },
          ],
          hint: { en: "Start with the words you are sure about.", ru: "Начните со слов, в которых уверены.", uz: "Ishonchingiz komil bo‘lgan so‘zlardan boshlang." },
          why: { en: "These are the basic words for phones and social media.", ru: "Это базовые слова о телефонах и соцсетях.", uz: "Bular telefon va ijtimoiy tarmoqlar haqidagi asosiy so‘zlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "Her video about Bukhara ___ viral, and now everyone is talking about it.",
          options: ["went", "became", "did", "made"], answer: 0,
          wrong: { 1: { en: "We don't say «became viral». The phrase is go viral.", ru: "Мы не говорим «became viral». Выражение — go viral.", uz: "«became viral» deyilmaydi. Ibora — go viral." } },
          hint: { en: "Which verb goes with viral?", ru: "Какой глагол сочетается с viral?", uz: "viral bilan qaysi fe’l keladi?" },
          why: { en: "go viral → went viral (past simple).", ru: "go viral → went viral (Past Simple).", uz: "go viral → went viral (Past Simple)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "Some classmates write cruel comments about a girl in our class every day. This is…",
          options: ["cyberbullying.", "a digital footprint.", "an update.", "screen time."], answer: 0,
          hint: { en: "It means hurting someone online again and again.", ru: "Это значит постоянно обижать кого-то в интернете.", uz: "Bu kimnidir internetda qayta-qayta xafa qilish degani." },
          why: { en: "Cyberbullying = using the internet to hurt or scare someone. If it happens to you, tell an adult you trust.", ru: "Cyberbullying — травля через интернет. Если это происходит с вами, расскажите взрослому, которому доверяете.", uz: "Cyberbullying — internet orqali ta’qib. Agar bu sizning boshingizga tushsa, ishonchli kattalarga ayting." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e4", kind: "mc", instr: CHOOSE,
          prompt: "The app isn't working properly. You probably need to install the latest ___.",
          options: ["update", "follower", "privacy", "comment"], answer: 0,
          hint: { en: "A newer version of the app.", ru: "Более новая версия приложения.", uz: "Ilovaning yangiroq versiyasi." },
          why: { en: "install the latest update = put the newest version on your phone.", ru: "install the latest update — установить последнее обновление.", uz: "install the latest update — eng so‘nggi yangilanishni o‘rnatmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e5", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Turn off your ___ if you want to study without your phone beeping all the time.",
          answer: ["notifications"],
          tr: { ru: "Выключи уведомления, если хочешь заниматься без постоянного писка телефона.", uz: "Telefoning tinmay jiringlamasdan o‘qishni istasang, bildirishnomalarni o‘chirib qo‘y." },
          hint: { en: "The small messages that pop up on your screen (plural).", ru: "Маленькие сообщения на экране (во множественном числе).", uz: "Ekranda chiqadigan kichik xabarlar (ko‘plikda)." },
          why: { en: "turn off notifications = stop the messages and sounds.", ru: "turn off notifications — выключить уведомления.", uz: "turn off notifications — bildirishnomalarni o‘chirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "I wasted the whole evening scrolling ___ my feed.",
          answer: ["through"],
          tr: { ru: "Я потратил весь вечер на то, чтобы листать ленту.", uz: "Butun kechani lentani varaqlab o‘tkazib yubordim." },
          hint: { en: "scroll ___ = look quickly down a long list.", ru: "scroll ___ = быстро просматривать длинный список.", uz: "scroll ___ = uzun ro‘yxatni tez ko‘rib chiqmoq." },
          why: { en: "scroll through your feed / your messages / your photos.", ru: "scroll through your feed / your messages / your photos.", uz: "scroll through your feed / your messages / your photos." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "My best friend moved to Moscow, but we still keep in ___ every day.",
          answer: ["touch"],
          tr: { ru: "Мой лучший друг переехал в Москву, но мы всё ещё каждый день на связи.", uz: "Eng yaqin do‘stim Moskvaga ko‘chib ketdi, lekin biz hali ham har kuni aloqadamiz." },
          hint: { en: "keep in ___ = stay in contact.", ru: "keep in ___ = поддерживать связь.", uz: "keep in ___ = aloqada bo‘lmoq." },
          why: { en: "keep in touch (with someone) = continue to talk or write to each other.", ru: "keep in touch (with someone) — продолжать общаться, поддерживать связь.", uz: "keep in touch (with someone) — muloqotni davom ettirmoq, aloqani uzmaslik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "She commented on my post.",
            "He follows on me on Instagram.",
            "I installed the app on my phone.",
            "My account was hacked last week.",
            "I have too many screen time.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check the prepositions and much / many.", ru: "Проверьте предлоги и much / many.", uz: "Predloglar va much / many ni tekshiring." },
          why: {
            en: "1, 3 and 4 are correct. 2: follows me (no on). 5: too much screen time (uncountable).",
            ru: "Верны 1, 3 и 4. 2: follows me (без on). 5: too much screen time (неисчисляемое).",
            uz: "1, 3 va 4 to‘g‘ri. 2: follows me (on siz). 5: too much screen time (sanalmaydi).",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e9", kind: "match",
          instr: { en: "Match the phrases with their meanings.", ru: "Соедините выражения с их значениями.", uz: "Iboralarni ma’nolari bilan moslang." },
          pairs: [
            { en: "scroll through", m: { en: "move quickly down a page on a screen", ru: "быстро прокручивать страницу на экране", uz: "ekrandagi sahifani tez pastga surmoq" } },
            { en: "log on", m: { en: "enter your account with your name and password", ru: "войти в аккаунт с логином и паролем", uz: "login va parol bilan akkauntga kirmoq" } },
            { en: "keep in touch", m: { en: "stay in contact with someone", ru: "поддерживать связь с кем-то", uz: "kimdir bilan aloqada bo‘lmoq" } },
            { en: "go viral", m: { en: "spread online very fast", ru: "очень быстро распространиться в сети", uz: "internetda juda tez tarqalmoq" } },
            { en: "screen time", m: { en: "hours spent looking at a screen", ru: "часы, проведённые перед экраном", uz: "ekranga qarab o‘tkazilgan soatlar" } },
            { en: "digital footprint", m: { en: "the information about you that stays online", ru: "информация о вас, которая остаётся в сети", uz: "internetda qoladigan siz haqingizdagi ma’lumotlar" } },
          ],
          hint: { en: "Think of the pictures: a footprint is the mark your foot leaves.", ru: "Подумайте об образах: footprint — след ноги.", uz: "Tasvirni o‘ylang: footprint — oyoq izi." },
          why: { en: "These phrases are very common when people talk about their online life.", ru: "Эти выражения очень часто встречаются в разговорах о жизни в сети.", uz: "Bu iboralar internetdagi hayot haqida gapirganda juda ko‘p ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e10", kind: "fix", instr: FIX,
          sentence: "He commented to my photo from the concert.", at: 2, answer: ["on"],
          hint: { en: "comment + which preposition?", ru: "comment + какой предлог?", uz: "comment + qaysi predlog?" },
          why: { en: "comment on a photo / a post / a video.", ru: "comment on a photo / a post / a video.", uz: "comment on a photo / a post / a video." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e11", kind: "fix", instr: FIX,
          sentence: "Check your private settings so strangers can't see your photos.", at: 2, answer: ["privacy"],
          hint: { en: "We need a noun before settings.", ru: "Перед settings нужно существительное.", uz: "settings dan oldin ot kerak." },
          why: { en: "privacy settings (noun + noun). private is an adjective: a private account.", ru: "privacy settings (существительное + существительное). private — прилагательное: a private account.", uz: "privacy settings (ot + ot). private — sifat: a private account." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "time", "do", "you", "spend", "on", "your", "phone?"],
          extra: ["many"],
          tr: { ru: "Сколько времени ты проводишь в телефоне?", uz: "Telefoningda qancha vaqt o‘tkazasan?" },
          hint: { en: "How much + uncountable noun + do you…?", ru: "How much + неисчисляемое + do you…?", uz: "How much + sanalmaydigan ot + do you…?" },
          why: { en: "time is uncountable: How much time…? spend time on something.", ru: "time — неисчисляемое: How much time…? spend time on something.", uz: "time sanalmaydi: How much time…? spend time on something." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e13", kind: "order", instr: ORDER_Q,
          words: ["Who", "shared", "this", "video", "with", "you?"],
          tr: { ru: "Кто поделился с тобой этим видео?", uz: "Bu videoni senga kim ulashdi?" },
          hint: { en: "Who is the subject, so no did.", ru: "Who — подлежащее, поэтому без did.", uz: "Who — ega, shuning uchun did kerak emas." },
          why: { en: "share something with someone. Who + past verb for a subject question.", ru: "share something with someone. В вопросе к подлежащему: Who + глагол в прошедшем времени.", uz: "share something with someone. Egaga beriladigan savolda: Who + o‘tgan zamondagi fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e14", kind: "listen", instr: LISTEN,
          say: "I turned off most of my notifications last month, and now I can concentrate on my homework much better.",
          prompt: "What happened after she turned off her notifications?",
          options: ["She can concentrate better.", "She gets more messages.", "Her phone stopped working.", "She lost some followers."], answer: 0,
          hint: { en: "Listen to the end of the sentence.", ru: "Слушайте конец предложения.", uz: "Gapning oxiriga quloq soling." },
          why: { en: "“Now I can concentrate on my homework much better.”", ru: "«Теперь я гораздо лучше сосредотачиваюсь на домашнем задании».", uz: "«Endi uy vazifamga ancha yaxshi diqqatimni jamlay olaman»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e15", kind: "listen", instr: LISTEN,
          say: "My account was hacked in the spring, so now I use a much longer password and I never log on from other people's computers.",
          prompt: "Why does the speaker use a longer password now?",
          options: ["Someone got into his account.", "His teacher told him to.", "He forgot his old password.", "He bought a new device."], answer: 0,
          wrong: { 2: { en: "He didn't forget it: his account was hacked.", ru: "Он не забыл пароль: его аккаунт взломали.", uz: "U parolni unutmagan: akkauntini buzib kirishgan." } },
          hint: { en: "Listen for was hacked.", ru: "Слушайте was hacked.", uz: "was hacked ga quloq soling." },
          why: { en: "was hacked = someone got into it without permission, so he uses a stronger password.", ru: "was hacked — кто-то вошёл в аккаунт без разрешения, поэтому теперь у него пароль надёжнее.", uz: "was hacked — kimdir ruxsatsiz kirgan, shuning uchun endi u kuchliroq parol ishlatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tech-words-e16", kind: "dict", instr: DICT,
          say: "Think before you post, because your digital footprint stays online.",
          answer: ["Think before you post, because your digital footprint stays online."],
          hint: { en: "Ten words. footprint is one word.", ru: "Десять слов. footprint пишется слитно.", uz: "O‘nta so‘z. footprint qo‘shib yoziladi." },
          why: { en: "digital footprint = everything you leave online.", ru: "digital footprint — всё, что вы оставляете в сети.", uz: "digital footprint — internetda qoldirgan hamma narsangiz." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then change each sentence so it is true for you (for example, change the number of hours or the app).",
          ru: "Послушайте и повторите. Затем измените каждое предложение так, чтобы оно было верным для вас (например, поменяйте число часов или название приложения).",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingizga mos qilib o‘zgartiring (masalan, soatlar sonini yoki ilova nomini almashtiring).",
        },
        lines: [
          { voice: "f", text: "My screen time is about four hours a day.", tr: { ru: "Моё экранное время — около четырёх часов в день.", uz: "Ekran vaqtim kuniga taxminan to‘rt soat." } },
          { voice: "m", text: "I've turned off notifications from most of my apps.", tr: { ru: "Я выключил уведомления от большинства приложений.", uz: "Ko‘p ilovalarimning bildirishnomalarini o‘chirib qo‘yganman." } },
          { voice: "f2", text: "I keep in touch with my cousins on Telegram.", tr: { ru: "Я поддерживаю связь с двоюродными братьями и сёстрами в Телеграме.", uz: "Amakivachchalarim bilan Telegramda aloqada turaman." } },
          { voice: "m2", text: "I don't post much, but I often comment on my friends' photos.", tr: { ru: "Я мало публикую, но часто комментирую фото друзей.", uz: "Ko‘p narsa joylamayman, lekin do‘stlarimning rasmlariga tez-tez izoh yozaman." } },
          { voice: "f", text: "My account is private, so only my friends can see my posts.", tr: { ru: "Мой аккаунт закрытый, поэтому мои посты видят только друзья.", uz: "Akkauntim yopiq, shuning uchun postlarimni faqat do‘stlarim ko‘ra oladi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a post for your class blog called “My digital life” (100–130 words). Say which devices and apps you use, how much screen time you have, how you keep in touch with people, and what you do to protect your privacy online.",
          ru: "Напишите пост для блога вашего класса под названием «Моя цифровая жизнь» (100–130 слов). Расскажите, какими устройствами и приложениями вы пользуетесь, сколько у вас экранного времени, как вы поддерживаете связь с людьми и что делаете, чтобы защитить свою конфиденциальность в сети.",
          uz: "Sinfingiz blogi uchun «Mening raqamli hayotim» nomli post yozing (100–130 so‘z). Qaysi qurilma va ilovalardan foydalanishingiz, ekran vaqtingiz qancha ekani, odamlar bilan qanday aloqada bo‘lishingiz va internetda maxfiyligingizni himoya qilish uchun nima qilishingizni yozing.",
        },
        tips: [
          { en: "Use at least six words from this lesson: install, notification, follower, privacy settings, screen time, keep in touch…", ru: "Используйте минимум шесть слов из урока: install, notification, follower, privacy settings, screen time, keep in touch…", uz: "Darsdagi kamida oltita so‘zni ishlating: install, notification, follower, privacy settings, screen time, keep in touch…" },
          { en: "Check the prepositions: comment on, scroll through, keep in touch with, install on.", ru: "Проверьте предлоги: comment on, scroll through, keep in touch with, install on.", uz: "Predloglarni tekshiring: comment on, scroll through, keep in touch with, install on." },
          { en: "Finish with one thing you want to change about your digital habits.", ru: "Закончите тем, что вы хотите изменить в своих цифровых привычках.", uz: "Raqamli odatlaringizda nimani o‘zgartirmoqchi ekaningiz bilan yakunlang." },
        ],
        model: "I use two devices every day: my phone and an old laptop that I share with my sister. On my phone I have about twenty apps, but I really only use four of them. My screen time is usually around four hours a day, which is too much, I think. Most of that time I'm scrolling through videos or chatting with friends.\n\nI keep in touch with my cousins in Moscow on Telegram, and I sometimes post photos on Instagram. I've only got about three hundred followers, and that's fine with me. My account is private, and I checked my privacy settings last month. I never share my password with anyone.\n\nNext month I want to turn off more notifications and spend less time online before bed.",
        modelTr: {
          ru: "Я каждый день пользуюсь двумя устройствами: телефоном и старым ноутбуком, который делю с сестрой. На телефоне у меня около двадцати приложений, но по-настоящему я пользуюсь только четырьмя. Моё экранное время обычно около четырёх часов в день, и, по-моему, это слишком много. Большую часть этого времени я листаю видео или переписываюсь с друзьями. С двоюродными братьями и сёстрами в Москве я поддерживаю связь в Телеграме, а иногда выкладываю фото в Инстаграм. У меня всего около трёхсот подписчиков, и меня это устраивает. Мой аккаунт закрытый, и в прошлом месяце я проверил настройки конфиденциальности. Я никогда никому не сообщаю свой пароль. В следующем месяце я хочу выключить больше уведомлений и меньше сидеть в интернете перед сном.",
          uz: "Men har kuni ikkita qurilmadan foydalanaman: telefonim va singlim bilan birga ishlatadigan eski noutbuk. Telefonimda yigirmaga yaqin ilova bor, lekin aslida ulardan faqat to‘rttasini ishlataman. Ekran vaqtim odatda kuniga to‘rt soat atrofida, menimcha, bu juda ko‘p. Bu vaqtning ko‘p qismida videolarni varaqlayman yoki do‘stlarim bilan yozishaman. Moskvadagi amakivachchalarim bilan Telegramda aloqada turaman, ba’zan Instagramga rasmlar joylayman. Bor-yo‘g‘i uch yuzga yaqin obunachim bor va bu menga yetarli. Akkauntim yopiq, o‘tgan oy maxfiylik sozlamalarimni tekshirdim. Parolimni hech qachon hech kimga aytmayman. Keyingi oy ko‘proq bildirishnomalarni o‘chirib, uxlashdan oldin internetda kamroq vaqt o‘tkazmoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-tech-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "My cousin's video ___ viral and got a million views in a week.",
        options: ["went", "became", "got"], answer: 0,
        hint: { en: "The fixed phrase is go ___.", ru: "Устойчивое выражение: go ___.", uz: "Turg‘un ibora: go ___." },
        why: { en: "go viral → went viral.", ru: "go viral → went viral.", uz: "go viral → went viral." },
      },
      {
        id: "b1-tech-words-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "Thank you for commenting ___ my post!",
        answer: ["on"],
        tr: { ru: "Спасибо, что прокомментировал мой пост!", uz: "Postimga izoh yozganing uchun rahmat!" },
        hint: { en: "comment + preposition", ru: "comment + предлог", uz: "comment + predlog" },
        why: { en: "comment on something.", ru: "comment on something.", uz: "comment on something." },
      },
      {
        id: "b1-tech-words-q3", kind: "fix", instr: FIX,
        sentence: "I spend too many screen time on games.", at: 3, answer: ["much"],
        hint: { en: "Is screen time countable?", ru: "screen time — исчисляемое?", uz: "screen time sanaladimi?" },
        why: { en: "screen time is uncountable: too much.", ru: "screen time — неисчисляемое: too much.", uz: "screen time sanalmaydi: too much." },
      },
      {
        id: "b1-tech-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "Somebody got into my email without permission. My email was…",
        options: ["hacked.", "installed.", "updated.", "followed."], answer: 0,
        hint: { en: "Getting into an account without permission.", ru: "Проникнуть в аккаунт без разрешения.", uz: "Akkauntga ruxsatsiz kirish." },
        why: { en: "hack = get into a computer or account without permission.", ru: "hack — взломать, проникнуть без разрешения.", uz: "hack — ruxsatsiz kirib olmoq, buzmoq." },
      },
      {
        id: "b1-tech-words-q5", kind: "order", instr: ORDER,
        words: ["She", "keeps", "in", "touch", "with", "her", "old", "classmates."],
        tr: { ru: "Она поддерживает связь со своими старыми одноклассниками.", uz: "U eski sinfdoshlari bilan aloqada turadi." },
        hint: { en: "keep in touch WITH someone.", ru: "keep in touch WITH someone.", uz: "keep in touch WITH someone." },
        why: { en: "Subject + keeps in touch + with + person.", ru: "Подлежащее + keeps in touch + with + человек.", uz: "Ega + keeps in touch + with + kishi." },
      },
    ],
  },
  {
    id: "b1-news-read", level: "b1", unit: "b1-u13", title: "Reading: the news",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to understand the special grammar of newspaper headlines, read a 300-word local news story, find who, what, where, when and why, tell facts from quotes, and work out things the writer doesn't say directly.",
      ru: "Вы научитесь понимать особую грамматику газетных заголовков, читать местную новость объёмом около 300 слов, находить ответы на вопросы кто, что, где, когда и почему, отличать факты от цитат и делать выводы о том, что автор не говорит прямо.",
      uz: "Siz gazeta sarlavhalarining o‘ziga xos grammatikasini tushunishni, 300 so‘zlik mahalliy yangilikni o‘qishni, kim, nima, qayerda, qachon va nima uchun savollariga javob topishni, faktlarni iqtiboslardan ajratishni va muallif to‘g‘ridan-to‘g‘ri aytmagan narsalarni xulosa qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Headline language", ru: "Язык заголовков", uz: "Sarlavhalar tili" },
        body: {
          en: "Headlines must be short, so they break some normal grammar rules. They usually leave out articles (a, the) and the verb be. They use the present simple for things that have just happened, to + infinitive for future plans, and a past participle alone for the passive. So “Students build app to help farmers” means “Some students have built an app that helps farmers”. Remember: this grammar is only for headlines. In the article itself, and in your own writing, use normal full sentences.",
          ru: "Заголовки должны быть короткими, поэтому они нарушают некоторые обычные правила грамматики. Обычно в них пропускают артикли (a, the) и глагол be. Present Simple используется для того, что только что произошло, to + инфинитив — для планов на будущее, а одно причастие (V3) — для пассива. Так, «Students build app to help farmers» значит «Школьники создали приложение, которое помогает фермерам». Помните: такая грамматика — только для заголовков. В самой статье и в собственных текстах пишите обычными полными предложениями.",
          uz: "Sarlavhalar qisqa bo‘lishi kerak, shuning uchun ular oddiy grammatika qoidalarining ba’zilarini buzadi. Odatda ularda artikllar (a, the) va be fe’li tushirib qoldiriladi. Present Simple yaqinda sodir bo‘lgan voqealar uchun, to + infinitiv kelajakdagi rejalar uchun, yolg‘iz V3 esa majhul nisbat uchun ishlatiladi. Masalan, «Students build app to help farmers» — «O‘quvchilar fermerlarga yordam beradigan ilova yaratishdi» degani. Esda tuting: bu grammatika faqat sarlavhalar uchun. Maqolaning o‘zida va o‘z matnlaringizda oddiy, to‘liq gaplar yozing.",
        },
        rules: [
          {
            en: "Present simple = it has just happened: Students build app → Students have built an app.",
            ru: "Present Simple = это только что произошло: Students build app → Students have built an app.",
            uz: "Present Simple = bu yaqinda sodir bo‘ldi: Students build app → Students have built an app.",
          },
          {
            en: "to + infinitive = future: School to open robotics club → A school is going to open a robotics club.",
            ru: "to + инфинитив = будущее: School to open robotics club → Школа собирается открыть кружок робототехники.",
            uz: "to + infinitiv = kelajak: School to open robotics club → Maktab robototexnika to‘garagini ochmoqchi.",
          },
          {
            en: "V3 alone = passive: Farmers helped by teenagers → Farmers have been helped by teenagers.",
            ru: "Одно V3 = пассив: Farmers helped by teenagers → Фермерам помогли подростки.",
            uz: "Yolg‘iz V3 = majhul nisbat: Farmers helped by teenagers → Fermerlarga o‘smirlar yordam berdi.",
          },
          {
            en: "No articles, no be, short strong words: Water shortage hits region · Prices up again.",
            ru: "Без артиклей и be, короткие яркие слова: Water shortage hits region (нехватка воды ударила по региону) · Prices up again (цены снова выросли).",
            uz: "Artikl va be siz, qisqa va kuchli so‘zlar: Water shortage hits region (suv tanqisligi viloyatga ta’sir qildi) · Prices up again (narxlar yana oshdi).",
          },
        ],
        pattern: "Headline: no a/the, no be · present = just happened · to + verb = future · V3 = passive",
      },
      {
        t: "explain",
        head: { en: "How to read a news story", ru: "Как читать новостную статью", uz: "Yangilik maqolasini qanday o‘qish kerak" },
        body: {
          en: "A news story puts the most important information first. The first sentence usually answers the five Ws: who, what, where, when and why. The next paragraphs add details, and the writer uses quotes (the exact words of real people, in “ ”) to show opinions and feelings. A quote is what one person says or believes; it is not always a fact. Sometimes the writer doesn't say something directly, and you have to infer it (guess it from the information in the text). For example, if a farmer laughs about not believing children at first, we can infer that he has changed his mind.",
          ru: "В новостной статье самое важное идёт в начале. Первое предложение обычно отвечает на пять вопросов (five Ws): кто, что, где, когда и почему. Следующие абзацы добавляют детали, а автор использует цитаты (точные слова реальных людей в кавычках), чтобы показать мнения и чувства. Цитата — это то, что говорит или думает один человек; это не всегда факт. Иногда автор не говорит что-то прямо, и это нужно вывести (infer) из информации в тексте. Например, если фермер со смехом рассказывает, что сначала не верил детям, можно сделать вывод, что он изменил своё мнение.",
          uz: "Yangilik maqolasida eng muhim ma’lumot boshida beriladi. Birinchi gap odatda besh savolga (five Ws) javob beradi: kim, nima, qayerda, qachon va nima uchun. Keyingi xatboshilar tafsilotlarni qo‘shadi, muallif esa fikr va his-tuyg‘ularni ko‘rsatish uchun iqtiboslardan (haqiqiy odamlarning qo‘shtirnoq ichidagi aynan so‘zlari) foydalanadi. Iqtibos — bir odamning aytgani yoki o‘ylagani; u har doim ham fakt emas. Ba’zan muallif biror narsani to‘g‘ridan-to‘g‘ri aytmaydi va siz uni matndagi ma’lumotlardan xulosa qilishingiz (infer) kerak bo‘ladi. Masalan, fermer avvaliga bolalarga ishonmaganini kulib aytsa, u fikrini o‘zgartirgan degan xulosaga kelish mumkin.",
        },
        rules: [
          {
            en: "Paragraph 1 = the whole story in one sentence. Read it twice.",
            ru: "Абзац 1 = вся история в одном предложении. Прочитайте его дважды.",
            uz: "1-xatboshi = butun voqea bitta gapda. Uni ikki marta o‘qing.",
          },
          {
            en: "Fact: can be checked (140 farmers, eight months). Quote / opinion: one person's words (“If it works in Bukhara, it can work anywhere”).",
            ru: "Факт можно проверить (140 фермеров, восемь месяцев). Цитата / мнение — слова одного человека («If it works in Bukhara, it can work anywhere»).",
            uz: "Faktni tekshirish mumkin (140 fermer, sakkiz oy). Iqtibos / fikr — bir odamning so‘zlari («If it works in Bukhara, it can work anywhere»).",
          },
          {
            en: "Inference questions: the answer is not in one sentence. Put two pieces of information together.",
            ru: "Вопросы на вывод: ответа нет в одном предложении. Соедините две части информации.",
            uz: "Xulosa savollari: javob bitta gapda yo‘q. Ikki ma’lumotni birlashtiring.",
          },
        ],
        pattern: "who · what · where · when · why → details → quotes",
      },
      {
        t: "reading",
        title: "Teenagers' app helps farmers save water",
        text: "BUKHARA — A free phone app designed by three secondary school students is helping farmers in the Bukhara region to use less water this summer.\n\nThe app, called Tomchi, which means “drop” in Uzbek, was created by Laylo Rashidova, 17, and her classmates Jasur Aliev and Bekzod Hamidov as a school science project. It reads information from small sensors that farmers put in the soil. When the ground becomes too dry, the app sends a notification to the farmer's phone. It also suggests the best time of day to water the fields.\n\n“My grandfather grows cotton and melons, and he always worried that he was giving his plants too much water or too little,” Laylo explained. “We wanted to build something simple that anyone could use, even people who don't like technology.”\n\nThe team spent eight months developing the app after school. A local engineer helped them to choose cheap sensors, and the app works on old phones too. So far, more than 140 farmers have downloaded Tomchi, and the number is growing every week.\n\nThe early results look promising. Akmal Nurov, who tested the app on his land near Gijduvon last year, says he used about a quarter less water than before. “At first I didn't believe that schoolchildren could teach me anything about farming,” he laughed. “Now I check my phone before I open the water gate.”\n\nWater is a serious problem in the region, where summers are long and hot and there is very little rain. Experts say that saving even a small amount on each farm could make a big difference.\n\nThe students are not stopping there. They have entered Tomchi in a national technology competition, and they are planning to add a Russian version and voice messages for older users. “If it works in Bukhara, it can work anywhere,” Jasur said.",
        tr: {
          ru: "БУХАРА — Бесплатное приложение для телефона, созданное тремя школьниками, этим летом помогает фермерам Бухарской области расходовать меньше воды.\n\nПриложение под названием Tomchi (по-узбекски «капля») создали 17-летняя Лайло Рашидова и её одноклассники Жасур Алиев и Бекзод Хамидов в рамках школьного научного проекта. Оно считывает данные с маленьких датчиков, которые фермеры ставят в почву. Когда земля становится слишком сухой, приложение отправляет уведомление на телефон фермера. Оно также подсказывает лучшее время дня для полива полей.\n\n«Мой дедушка выращивает хлопок и дыни, и он всегда переживал, что даёт растениям слишком много или слишком мало воды, — объяснила Лайло. — Мы хотели сделать что-то простое, чем сможет пользоваться любой, даже тот, кто не любит технику».\n\nКоманда восемь месяцев разрабатывала приложение после уроков. Местный инженер помог им выбрать недорогие датчики, а приложение работает и на старых телефонах. На сегодняшний день Tomchi скачали более 140 фермеров, и их число растёт каждую неделю.\n\nПервые результаты обнадёживают. Акмал Нуров, который в прошлом году испытывал приложение на своей земле под Гиждуваном, говорит, что расходовал примерно на четверть меньше воды, чем раньше. «Сначала я не верил, что школьники могут чему-то научить меня в сельском хозяйстве, — смеётся он. — Теперь я смотрю в телефон, прежде чем открыть заслонку».\n\nВода — серьёзная проблема в регионе, где лето долгое и жаркое, а дождей очень мало. Эксперты говорят, что экономия даже небольшого количества воды на каждой ферме может многое изменить.\n\nНа этом ученики не останавливаются. Они заявили Tomchi на национальный конкурс технологий и планируют добавить русскую версию и голосовые сообщения для пожилых пользователей. «Если это работает в Бухаре, это сработает где угодно», — сказал Жасур.",
          uz: "BUXORO — Uch nafar maktab o‘quvchisi yaratgan bepul telefon ilovasi bu yoz Buxoro viloyati fermerlariga kamroq suv sarflashga yordam bermoqda.\n\nTomchi deb nomlangan ilovani 17 yoshli Laylo Rashidova va uning sinfdoshlari Jasur Aliyev hamda Bekzod Hamidov maktab ilmiy loyihasi sifatida yaratishgan. U fermerlar tuproqqa o‘rnatadigan kichik datchiklardan ma’lumot o‘qiydi. Yer juda quruq bo‘lib qolsa, ilova fermerning telefoniga bildirishnoma yuboradi. Shuningdek, u dalalarni sug‘orish uchun kunning eng qulay vaqtini taklif qiladi.\n\n«Bobom paxta va qovun yetishtiradi, u doim o‘simliklarga juda ko‘p yoki juda kam suv berayotganidan xavotirlanardi, — deb tushuntirdi Laylo. — Biz hamma, hatto texnikani yoqtirmaydigan odamlar ham foydalana oladigan oddiy narsa yaratmoqchi edik».\n\nJamoa sakkiz oy davomida darsdan keyin ilovani ishlab chiqdi. Mahalliy muhandis ularga arzon datchiklarni tanlashda yordam berdi, ilova esa eski telefonlarda ham ishlaydi. Hozircha Tomchini 140 dan ortiq fermer yuklab olgan va bu raqam har hafta o‘sib bormoqda.\n\nIlk natijalar umidli. O‘tgan yili ilovani G‘ijduvon yaqinidagi yerida sinab ko‘rgan Akmal Nurov avvalgidan taxminan chorak qism kam suv sarflaganini aytadi. «Avvaliga maktab o‘quvchilari menga dehqonchilik haqida biror narsa o‘rgata olishiga ishonmagandim, — deydi u kulib. — Endi suv darvozasini ochishdan oldin telefonimga qarayman».\n\nYozi uzoq va issiq, yomg‘ir esa juda kam bo‘ladigan bu viloyatda suv jiddiy muammo. Mutaxassislarning aytishicha, har bir fermer xo‘jaligida ozgina bo‘lsa ham suv tejash katta o‘zgarish yasashi mumkin.\n\nO‘quvchilar shu bilan to‘xtab qolishmayapti. Ular Tomchini milliy texnologiyalar tanloviga topshirishdi va keksa foydalanuvchilar uchun rus tilidagi versiya hamda ovozli xabarlar qo‘shishni rejalashtirishmoqda. «Agar bu Buxoroda ishlasa, istalgan joyda ishlaydi», — dedi Jasur.",
        },
        note: {
          en: "This is an invented news story written for learners. Tomchi and the people in it are not real.",
          ru: "Это придуманная новость, написанная для изучающих язык. Приложение Tomchi и люди в статье вымышлены.",
          uz: "Bu til o‘rganuvchilar uchun yozilgan to‘qima yangilik. Tomchi ilovasi va undagi odamlar haqiqiy emas.",
        },
      },
      {
        t: "examples",
        items: [
          {
            en: "Teenagers' app helps farmers save water", tr: { ru: "Приложение подростков помогает фермерам экономить воду", uz: "O‘smirlar ilovasi fermerlarga suv tejashga yordam bermoqda" }, hl: "helps",
            note: {
              en: "A headline: no article before app, present simple for news happening now.",
              ru: "Заголовок: нет артикля перед app, Present Simple для новости, которая происходит сейчас.",
              uz: "Sarlavha: app oldida artikl yo‘q, hozir bo‘layotgan yangilik uchun Present Simple.",
            },
          },
          { en: "A free phone app designed by three secondary school students is helping farmers.", tr: { ru: "Бесплатное приложение, созданное тремя школьниками, помогает фермерам.", uz: "Uch maktab o‘quvchisi yaratgan bepul ilova fermerlarga yordam bermoqda." }, hl: "designed by" },
          { en: "When the ground becomes too dry, the app sends a notification to the farmer's phone.", tr: { ru: "Когда земля становится слишком сухой, приложение отправляет уведомление на телефон фермера.", uz: "Yer juda quruq bo‘lib qolsa, ilova fermerning telefoniga bildirishnoma yuboradi." }, hl: "sends a notification to" },
          { en: "The team spent eight months developing the app after school.", tr: { ru: "Команда восемь месяцев разрабатывала приложение после уроков.", uz: "Jamoa sakkiz oy davomida darsdan keyin ilovani ishlab chiqdi." }, hl: "spent eight months developing" },
          {
            en: "So far, more than 140 farmers have downloaded Tomchi.", tr: { ru: "На сегодняшний день Tomchi скачали более 140 фермеров.", uz: "Hozircha Tomchini 140 dan ortiq fermer yuklab olgan." }, hl: "So far",
            note: {
              en: "so far + present perfect: the number can still grow.",
              ru: "so far + Present Perfect: число ещё может вырасти.",
              uz: "so far + Present Perfect: raqam hali o‘sishi mumkin.",
            },
          },
          { en: "The early results look promising.", tr: { ru: "Первые результаты обнадёживают.", uz: "Ilk natijalar umidli ko‘rinadi." }, hl: "look promising" },
          { en: "He says he used about a quarter less water than before.", tr: { ru: "Он говорит, что расходовал примерно на четверть меньше воды, чем раньше.", uz: "U avvalgidan taxminan chorak qism kam suv sarflaganini aytadi." }, hl: "a quarter less" },
          { en: "Saving even a small amount on each farm could make a big difference.", tr: { ru: "Экономия даже небольшого количества на каждой ферме может многое изменить.", uz: "Har bir fermada ozgina bo‘lsa ham tejash katta o‘zgarish yasashi mumkin." }, hl: "make a big difference" },
          { en: "They have entered Tomchi in a national technology competition.", tr: { ru: "Они заявили Tomchi на национальный конкурс технологий.", uz: "Ular Tomchini milliy texnologiyalar tanloviga topshirishdi." }, hl: "entered Tomchi in" },
          { en: "School to open robotics club in September", tr: { ru: "Школа откроет кружок робототехники в сентябре", uz: "Maktab sentyabrda robototexnika to‘garagini ochadi" }, hl: "to open" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "secondary school", ipa: "/ˈsek.ən.dri ˌskuːl/", pos: "noun",
            def: { en: "a school for children from about 11 to 16 or 18", ru: "школа для детей примерно от 11 до 16–18 лет, средняя школа", uz: "taxminan 11 yoshdan 16–18 yoshgacha bo‘lgan bolalar maktabi, o‘rta maktab" },
            tr: { ru: "средняя школа", uz: "o‘rta maktab" },
            ex: "My sister is in her last year of secondary school.", exTr: { ru: "Моя сестра в последнем классе средней школы.", uz: "Singlim o‘rta maktabning so‘nggi yilida o‘qiydi." },
          },
          {
            w: "sensor", ipa: "/ˈsen.sər/", pos: "noun",
            def: { en: "a small device that notices heat, light, water or movement", ru: "небольшое устройство, которое улавливает тепло, свет, влагу или движение; датчик", uz: "issiqlik, yorug‘lik, namlik yoki harakatni sezadigan kichik qurilma; datchik" },
            tr: { ru: "датчик", uz: "datchik, sensor" },
            ex: "The light turns on when the sensor notices movement.", exTr: { ru: "Свет включается, когда датчик замечает движение.", uz: "Datchik harakatni sezganda chiroq yonadi." },
          },
          {
            w: "soil", ipa: "/sɔɪl/", pos: "noun (uncountable)",
            def: { en: "the top part of the ground where plants grow", ru: "верхний слой земли, в котором растут растения; почва", uz: "o‘simliklar o‘sadigan yerning yuqori qatlami; tuproq" },
            tr: { ru: "почва", uz: "tuproq" },
            ex: "Melons grow well in warm, dry soil.", exTr: { ru: "Дыни хорошо растут в тёплой сухой почве.", uz: "Qovunlar iliq, quruq tuproqda yaxshi o‘sadi." },
          },
          {
            w: "suggest", ipa: "/səˈdʒest/", pos: "verb",
            def: { en: "to give an idea about what someone could do", ru: "предлагать идею, что можно сделать; советовать", uz: "nima qilish mumkinligi haqida g‘oya bermoq; taklif qilmoq" },
            tr: { ru: "предлагать, подсказывать", uz: "taklif qilmoq, maslahat bermoq" },
            ex: "The app suggests the best time to water the garden.", exTr: { ru: "Приложение подсказывает лучшее время для полива сада.", uz: "Ilova bog‘ni sug‘orish uchun eng qulay vaqtni taklif qiladi." },
          },
          {
            w: "develop", ipa: "/dɪˈvel.əp/", pos: "verb",
            def: { en: "to make a new product or idea and improve it step by step", ru: "создавать новый продукт или идею и постепенно улучшать; разрабатывать", uz: "yangi mahsulot yoki g‘oyani yaratib, bosqichma-bosqich takomillashtirmoq; ishlab chiqmoq" },
            tr: { ru: "разрабатывать", uz: "ishlab chiqmoq" },
            ex: "They developed a game for learning English words.", exTr: { ru: "Они разработали игру для изучения английских слов.", uz: "Ular inglizcha so‘zlarni o‘rganish uchun o‘yin ishlab chiqishdi." },
          },
          {
            w: "so far", ipa: "/ˌsəʊ ˈfɑːr/", pos: "phrase",
            def: { en: "until now (and it may continue)", ru: "до сих пор, на данный момент (и это может продолжиться)", uz: "hozirgacha (va bu davom etishi mumkin)" },
            tr: { ru: "пока что, до сих пор", uz: "hozircha, hozirgacha" },
            ex: "So far, I've read three chapters of the book.", exTr: { ru: "Пока что я прочитал три главы книги.", uz: "Hozircha kitobning uch bobini o‘qidim." },
          },
          {
            w: "promising", ipa: "/ˈprɒm.ɪ.sɪŋ/", pos: "adjective",
            def: { en: "showing signs that it will be good or successful", ru: "подающий надежды, обнадёживающий", uz: "yaxshi yoki muvaffaqiyatli bo‘lishidan darak beruvchi; umidli" },
            tr: { ru: "многообещающий", uz: "umidli, istiqbolli" },
            ex: "She is a promising young journalist.", exTr: { ru: "Она многообещающая молодая журналистка.", uz: "U istiqbolli yosh jurnalist." },
          },
          {
            w: "a quarter", ipa: "/ə ˈkwɔː.tər/", pos: "noun",
            def: { en: "one of four equal parts; 25 per cent", ru: "одна из четырёх равных частей; 25 процентов", uz: "to‘rtta teng qismdan biri; 25 foiz" },
            tr: { ru: "четверть", uz: "chorak" },
            ex: "A quarter of the students in our class walk to school.", exTr: { ru: "Четверть учеников нашего класса ходят в школу пешком.", uz: "Sinfimizdagi o‘quvchilarning chorak qismi maktabga piyoda keladi." },
          },
          {
            w: "expert", ipa: "/ˈek.spɜːt/", pos: "noun",
            def: { en: "a person who knows a lot about a subject", ru: "человек, который много знает в какой-то области; специалист", uz: "biror sohani juda yaxshi biladigan odam; mutaxassis" },
            tr: { ru: "эксперт, специалист", uz: "ekspert, mutaxassis" },
            ex: "Experts say we should drink more water in summer.", exTr: { ru: "Эксперты говорят, что летом нужно пить больше воды.", uz: "Mutaxassislar yozda ko‘proq suv ichish kerakligini aytishadi." },
          },
          {
            w: "make a difference", ipa: "/ˌmeɪk ə ˈdɪf.ər.əns/", pos: "phrase",
            def: { en: "to have a good effect on a situation", ru: "оказать хорошее влияние на ситуацию, изменить что-то к лучшему", uz: "vaziyatga yaxshi ta’sir ko‘rsatmoq, ijobiy o‘zgarish yasamoq" },
            tr: { ru: "иметь значение, изменить к лучшему", uz: "o‘zgarish yasamoq, ahamiyatga ega bo‘lmoq" },
            ex: "Even small changes can make a difference.", exTr: { ru: "Даже небольшие изменения могут иметь значение.", uz: "Kichik o‘zgarishlar ham ahamiyatga ega bo‘lishi mumkin." },
          },
          {
            w: "enter", ipa: "/ˈen.tər/", pos: "verb",
            def: { en: "to take part in a competition, or to put someone or something in it", ru: "участвовать в конкурсе или заявить кого-то / что-то на конкурс", uz: "tanlovda qatnashmoq yoki kimnidir / nimanidir tanlovga topshirmoq" },
            tr: { ru: "участвовать, заявить (на конкурс)", uz: "qatnashmoq, tanlovga topshirmoq" },
            ex: "Our class entered a short film in the school festival.", exTr: { ru: "Наш класс заявил короткометражный фильм на школьный фестиваль.", uz: "Sinfimiz maktab festivaliga qisqa metrajli film topshirdi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Students build app to help farmers. (in a normal sentence)", right: "Some students have built an app to help farmers.",
            why: {
              en: "Headline grammar (no articles, present simple for the past) is only for headlines. In normal writing use articles and the right tense.",
              ru: "Грамматика заголовков (без артиклей, Present Simple вместо прошедшего) — только для заголовков. В обычном тексте нужны артикли и правильное время.",
              uz: "Sarlavha grammatikasi (artikllarsiz, o‘tgan zamon o‘rniga Present Simple) faqat sarlavhalar uchun. Oddiy matnda artikllar va to‘g‘ri zamon kerak.",
            },
          },
          {
            wrong: "There is very few rain in summer.", right: "There is very little rain in summer.",
            why: {
              en: "rain is uncountable, so use little, not few.",
              ru: "rain — неисчисляемое, поэтому little, а не few.",
              uz: "rain sanalmaydi, shuning uchun few emas, little ishlatiladi.",
            },
          },
          {
            wrong: "Akmal, who tested the app, say it works well.", right: "Akmal, who tested the app, says it works well.",
            why: {
              en: "The subject is Akmal (he), so the verb needs -s. Don't let the who-clause confuse you.",
              ru: "Подлежащее — Akmal (he), поэтому глаголу нужно -s. Не дайте придаточному с who вас запутать.",
              uz: "Ega — Akmal (he), shuning uchun fe’lga -s kerak. who bilan boshlangan ergash gap sizni chalg‘itmasin.",
            },
          },
          {
            wrong: "They are planning add a Russian version.", right: "They are planning to add a Russian version.",
            why: {
              en: "plan + to + infinitive: plan to add, plan to visit.",
              ru: "plan + to + инфинитив: plan to add, plan to visit.",
              uz: "plan + to + infinitiv: plan to add, plan to visit.",
            },
          },
          {
            wrong: "The app sends a notification for the farmer's phone.", right: "The app sends a notification to the farmer's phone.",
            why: {
              en: "send something TO a person or a place: send a message to my phone.",
              ru: "send something TO — отправить кому-то или куда-то: send a message to my phone.",
              uz: "send something TO — kimgadir yoki biror joyga yubormoq: send a message to my phone.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e1", kind: "mc",
          instr: { en: "Read paragraph 1 again. What is the main idea of the story?", ru: "Перечитайте первый абзац. Какова главная мысль статьи?", uz: "1-xatboshini qayta o‘qing. Maqolaning asosiy fikri nima?" },
          prompt: "The story is mainly about…",
          options: ["an app made by students that helps farmers use less water.", "a national technology competition in Tashkent.", "why farmers don't like technology.", "the history of cotton farming in Bukhara."], answer: 0,
          wrong: { 1: { en: "The competition is only mentioned at the end.", ru: "Конкурс упоминается только в конце.", uz: "Tanlov faqat oxirida tilga olingan." } },
          hint: { en: "The first sentence of a news story gives the whole story.", ru: "Первое предложение новости передаёт всю историю.", uz: "Yangilikning birinchi gapi butun voqeani beradi." },
          why: { en: "“A free phone app designed by three secondary school students is helping farmers… to use less water.”", ru: "«Бесплатное приложение, созданное тремя школьниками, помогает фермерам… расходовать меньше воды».", uz: "«Uch maktab o‘quvchisi yaratgan bepul ilova fermerlarga… kamroq suv sarflashga yordam bermoqda»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e2", kind: "mc",
          instr: { en: "What does the headline mean?", ru: "Что означает заголовок?", uz: "Sarlavha nimani anglatadi?" },
          prompt: "Students build app to help farmers",
          options: ["Some students have built an app that helps farmers.", "Some students will build an app next year.", "Farmers are building an app for students."], answer: 0,
          wrong: { 1: { en: "Present simple in a headline = it has already happened.", ru: "Present Simple в заголовке = это уже произошло.", uz: "Sarlavhadagi Present Simple = bu allaqachon sodir bo‘lgan." } },
          hint: { en: "Present simple in a headline = recent news.", ru: "Present Simple в заголовке = свежая новость.", uz: "Sarlavhadagi Present Simple = yangi xabar." },
          why: { en: "build (present simple) = have built; to help = the purpose.", ru: "build (Present Simple) = have built; to help — цель.", uz: "build (Present Simple) = have built; to help — maqsad." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e3", kind: "mc",
          instr: { en: "What does the headline mean?", ru: "Что означает заголовок?", uz: "Sarlavha nimani anglatadi?" },
          prompt: "Tashkent school to open robotics club",
          options: ["A school in Tashkent is going to open a robotics club.", "A school in Tashkent opened a robotics club last year.", "A robotics club has closed a school in Tashkent."], answer: 0,
          hint: { en: "to + verb in a headline = future.", ru: "to + глагол в заголовке = будущее.", uz: "Sarlavhadagi to + fe’l = kelajak." },
          why: { en: "to open = is going to open / will open.", ru: "to open = is going to open / will open (откроет).", uz: "to open = is going to open / will open (ochadi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e4", kind: "mc",
          instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
          prompt: "What does the app do when the ground becomes too dry?",
          options: ["It sends a message to the farmer's phone.", "It turns on the water automatically.", "It calls an engineer.", "It switches off the sensors."], answer: 0,
          wrong: { 1: { en: "The farmer still opens the water gate himself.", ru: "Фермер по-прежнему сам открывает заслонку.", uz: "Fermer suv darvozasini hali ham o‘zi ochadi." } },
          hint: { en: "Scan paragraph 2 for dry.", ru: "Найдите во втором абзаце слово dry.", uz: "2-xatboshidan dry so‘zini toping." },
          why: { en: "“The app sends a notification to the farmer's phone.”", ru: "«Приложение отправляет уведомление на телефон фермера».", uz: "«Ilova fermerning telefoniga bildirishnoma yuboradi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e5", kind: "mc",
          instr: { en: "Inference: what can we understand from the text?", ru: "Вывод: что можно понять из текста?", uz: "Xulosa: matndan nimani tushunish mumkin?" },
          prompt: "Why did the students make the app simple?",
          options: ["Because some farmers are not comfortable with technology.", "Because they didn't have enough time.", "Because the engineer asked them to.", "Because simple apps win competitions."], answer: 0,
          hint: { en: "Read Laylo's quote: “even people who…”", ru: "Прочитайте цитату Лайло: «even people who…»", uz: "Laylo iqtibosini o‘qing: «even people who…»" },
          why: { en: "She wanted something “anyone could use, even people who don't like technology”, like her grandfather.", ru: "Она хотела, чтобы приложением мог пользоваться «любой, даже тот, кто не любит технику» — как её дедушка.", uz: "U ilovadan «hamma, hatto texnikani yoqtirmaydiganlar ham» foydalana olishini istagan — bobosiga o‘xshab." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e6", kind: "mc",
          instr: { en: "Inference: what can we understand from the text?", ru: "Вывод: что можно понять из текста?", uz: "Xulosa: matndan nimani tushunish mumkin?" },
          prompt: "How does Akmal Nurov feel about the app now?",
          options: ["He trusts it and uses it.", "He still doesn't believe in it.", "He is angry with the students.", "He has never tried it."], answer: 0,
          wrong: { 1: { en: "He didn't believe it AT FIRST. Now he checks his phone before watering.", ru: "Он не верил СНАЧАЛА. Теперь он смотрит в телефон перед поливом.", uz: "U AVVALIGA ishonmagan. Endi sug‘orishdan oldin telefoniga qaraydi." } },
          hint: { en: "Compare “At first…” with “Now…”.", ru: "Сравните «At first…» и «Now…».", uz: "«At first…» va «Now…» ni solishtiring." },
          why: { en: "At first he didn't believe, but now he checks his phone before he opens the water gate, so he has changed his mind.", ru: "Сначала он не верил, но теперь смотрит в телефон перед тем, как открыть заслонку, — значит, он изменил мнение.", uz: "Avvaliga u ishonmagan, lekin endi suv darvozasini ochishdan oldin telefoniga qaraydi — demak, fikrini o‘zgartirgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e7", kind: "multi",
          instr: { en: "Which sentences are true, according to the text?", ru: "Какие утверждения верны по тексту?", uz: "Matnga ko‘ra qaysi gaplar to‘g‘ri?" },
          prompt: "Choose all the true sentences.",
          options: [
            "More than 140 farmers have downloaded the app.",
            "An engineer helped the students choose sensors.",
            "The app only works on new, expensive phones.",
            "Akmal used about 25 per cent less water.",
            "The app already has a Russian version.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Check paragraphs 4, 5 and 7.", ru: "Проверьте абзацы 4, 5 и 7.", uz: "4, 5 va 7-xatboshilarni tekshiring." },
          why: {
            en: "1, 2 and 4 are true (a quarter = 25%). 3: it works on old phones too. 5: they are planning to add one.",
            ru: "Верны 1, 2 и 4 (a quarter = 25%). 3: приложение работает и на старых телефонах. 5: русскую версию только планируют добавить.",
            uz: "1, 2 va 4 to‘g‘ri (a quarter = 25%). 3: ilova eski telefonlarda ham ishlaydi. 5: rus versiyasini endi qo‘shishni rejalashtirishmoqda.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e8", kind: "multi",
          instr: { en: "Facts or quotes? Choose the sentences that are FACTS you could check.", ru: "Факты или цитаты? Выберите предложения, которые являются ФАКТАМИ и которые можно проверить.", uz: "Faktmi yoki iqtibosmi? Tekshirsa bo‘ladigan FAKTLARNI tanlang." },
          prompt: "Choose all the facts.",
          options: [
            "The team spent eight months developing the app.",
            "“If it works in Bukhara, it can work anywhere.”",
            "Laylo Rashidova is 17.",
            "“We wanted to build something simple.”",
          ],
          answer: [0, 2],
          hint: { en: "Quotes in “ ” show what a person says or wants.", ru: "Цитаты в кавычках показывают, что человек говорит или хочет.", uz: "Qo‘shtirnoqdagi iqtiboslar odam nima deyayotgani yoki istayotganini ko‘rsatadi." },
          why: { en: "Times and ages can be checked. Jasur's sentence is his opinion, and Laylo's quote describes her wish.", ru: "Сроки и возраст можно проверить. Фраза Жасура — его мнение, а цитата Лайло описывает её желание.", uz: "Muddat va yoshni tekshirish mumkin. Jasurning gapi — uning fikri, Laylo iqtibosi esa uning istagini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e9", kind: "match",
          instr: { en: "Vocabulary in context: match the words from the text with their meanings.", ru: "Слова в контексте: соедините слова из текста с их значениями.", uz: "Kontekstdagi so‘zlar: matndagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "sensor", m: { en: "a small device that notices changes", ru: "небольшое устройство, которое улавливает изменения", uz: "o‘zgarishlarni sezadigan kichik qurilma" } },
            { en: "soil", m: { en: "the ground where plants grow", ru: "земля, в которой растут растения", uz: "o‘simliklar o‘sadigan yer" } },
            { en: "promising", m: { en: "likely to be successful", ru: "вероятно, будет успешным", uz: "muvaffaqiyatli bo‘lishi ehtimoli bor" } },
            { en: "a quarter", m: { en: "twenty-five per cent", ru: "двадцать пять процентов", uz: "yigirma besh foiz" } },
            { en: "expert", m: { en: "a person who knows a lot about a subject", ru: "человек, который хорошо знает свою область", uz: "o‘z sohasini yaxshi biladigan odam" } },
            { en: "so far", m: { en: "until now", ru: "до сих пор", uz: "hozirgacha" } },
          ],
          hint: { en: "Find each word in the text and read the sentence around it.", ru: "Найдите каждое слово в тексте и прочитайте предложение вокруг него.", uz: "Har bir so‘zni matndan topib, atrofidagi gapni o‘qing." },
          why: { en: "The context helps: sensors are put in the soil; the results look promising because farmers use less water.", ru: "Контекст помогает: датчики ставят в почву; результаты обнадёживают, потому что фермеры тратят меньше воды.", uz: "Kontekst yordam beradi: datchiklar tuproqqa qo‘yiladi; fermerlar kamroq suv sarflagani uchun natijalar umidli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e10", kind: "fill", instr: FILL_VERB,
          prompt: "So far, more than 140 farmers ___ (download) Tomchi.",
          answer: ["have downloaded", "'ve downloaded"],
          tr: { ru: "На сегодняшний день Tomchi скачали более 140 фермеров.", uz: "Hozircha Tomchini 140 dan ortiq fermer yuklab olgan." },
          hint: { en: "so far + present perfect.", ru: "so far + Present Perfect.", uz: "so far + Present Perfect." },
          why: { en: "so far = until now, so we use have + V3: have downloaded.", ru: "so far = до сих пор, поэтому have + V3: have downloaded.", uz: "so far = hozirgacha, shuning uchun have + V3: have downloaded." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e11", kind: "fill",
          instr: { en: "Complete the phrase from the text with one word.", ru: "Дополните выражение из текста одним словом.", uz: "Matndagi iborani bitta so‘z bilan to‘ldiring." },
          prompt: "Saving even a small amount on each farm could make a big ___.",
          answer: ["difference"],
          tr: { ru: "Экономия даже небольшого количества на каждой ферме может многое изменить.", uz: "Har bir fermada ozgina bo‘lsa ham tejash katta o‘zgarish yasashi mumkin." },
          hint: { en: "make a ___ = have a good effect.", ru: "make a ___ = оказать хорошее влияние.", uz: "make a ___ = yaxshi ta’sir ko‘rsatmoq." },
          why: { en: "make a (big) difference = change a situation in a good way.", ru: "make a (big) difference — заметно изменить ситуацию к лучшему.", uz: "make a (big) difference — vaziyatni yaxshi tomonga sezilarli o‘zgartirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e12", kind: "fix", instr: FIX,
          sentence: "The app sends a notification for the farmer's phone.", at: 5, answer: ["to"],
          hint: { en: "send something ___ a place.", ru: "send something ___ куда-то.", uz: "send something ___ biror joyga." },
          why: { en: "send a notification to someone's phone.", ru: "send a notification to someone's phone.", uz: "send a notification to someone's phone." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e13", kind: "fix", instr: FIX,
          sentence: "Water is a serious problem in the region, where there is very few rain.", at: 12, answer: ["little"],
          hint: { en: "Is rain countable?", ru: "rain — исчисляемое?", uz: "rain sanaladimi?" },
          why: { en: "rain is uncountable: very little rain.", ru: "rain — неисчисляемое: very little rain.", uz: "rain sanalmaydi: very little rain." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e14", kind: "order", instr: ORDER_Q,
          words: ["How", "many", "farmers", "have", "downloaded", "the", "app?"],
          tr: { ru: "Сколько фермеров скачали приложение?", uz: "Ilovani nechta fermer yuklab olgan?" },
          hint: { en: "How many + plural noun + have + V3?", ru: "How many + сущ. во мн. ч. + have + V3?", uz: "How many + ko‘plikdagi ot + have + V3?" },
          why: { en: "A present perfect question: How many farmers have downloaded…? (More than 140.)", ru: "Вопрос в Present Perfect: How many farmers have downloaded…? (Более 140.)", uz: "Present Perfect so‘roq gap: How many farmers have downloaded…? (140 dan ortiq.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e15", kind: "listen", instr: LISTEN,
          say: "At first I didn't believe that schoolchildren could teach me anything about farming. Now I check my phone before I open the water gate.",
          prompt: "What does the farmer do now before he opens the water gate?",
          options: ["He checks his phone.", "He calls Laylo.", "He looks at the sky.", "He asks his neighbours."], answer: 0,
          hint: { en: "Listen to the second sentence.", ru: "Слушайте второе предложение.", uz: "Ikkinchi gapga quloq soling." },
          why: { en: "“Now I check my phone before I open the water gate.”", ru: "«Теперь я смотрю в телефон, прежде чем открыть заслонку».", uz: "«Endi suv darvozasini ochishdan oldin telefonimga qarayman»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e16", kind: "listen", instr: LISTEN,
          say: "The students are not stopping there. They have entered Tomchi in a national technology competition.",
          prompt: "What does “they are not stopping there” mean?",
          options: ["They plan to do more with the app.", "They have finished the project.", "They can't continue because of school.", "They have stopped working together."], answer: 0,
          wrong: { 1: { en: "Not stopping = continuing, not finishing.", ru: "Not stopping — продолжать, а не заканчивать.", uz: "Not stopping — davom ettirish, tugatish emas." } },
          hint: { en: "What do they do next?", ru: "Что они делают дальше?", uz: "Ular keyin nima qilishadi?" },
          why: { en: "They are continuing: they have entered a competition and plan new features.", ru: "Они продолжают: заявили приложение на конкурс и планируют новые функции.", uz: "Ular davom etishmoqda: tanlovga qatnashishdi va yangi imkoniyatlar qo‘shishni rejalashtirishmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-news-read-e17", kind: "dict", instr: DICT,
          say: "The early results look promising.",
          answer: ["The early results look promising."],
          hint: { en: "Five words. look + adjective.", ru: "Пять слов. look + прилагательное.", uz: "Beshta so‘z. look + sifat." },
          why: { en: "look promising = seem likely to be good.", ru: "look promising — выглядеть многообещающе.", uz: "look promising — umidli ko‘rinmoq." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Retell the news story. Listen and repeat these sentences, then try to tell the whole story in your own words without looking.",
          ru: "Перескажите новость. Послушайте и повторите эти предложения, а затем попробуйте рассказать всю историю своими словами, не глядя.",
          uz: "Yangilikni qayta hikoya qiling. Bu gaplarni tinglang va takrorlang, keyin butun voqeani qaramasdan o‘z so‘zlaringiz bilan aytib berishga harakat qiling.",
        },
        lines: [
          { voice: "f", text: "Three students from Bukhara have made a free phone app for farmers.", tr: { ru: "Трое школьников из Бухары создали бесплатное приложение для фермеров.", uz: "Buxorolik uch o‘quvchi fermerlar uchun bepul telefon ilovasi yaratdi." } },
          { voice: "m", text: "It uses sensors in the soil to tell farmers when to water their fields.", tr: { ru: "Оно с помощью датчиков в почве подсказывает фермерам, когда поливать поля.", uz: "U tuproqdagi datchiklar yordamida fermerlarga dalalarni qachon sug‘orishni aytadi." } },
          { voice: "f2", text: "So far, more than 140 farmers have downloaded it.", tr: { ru: "На сегодняшний день его скачали более 140 фермеров.", uz: "Hozircha uni 140 dan ortiq fermer yuklab olgan." } },
          { voice: "m2", text: "One farmer used about a quarter less water than before.", tr: { ru: "Один фермер расходовал примерно на четверть меньше воды, чем раньше.", uz: "Bir fermer avvalgidan taxminan chorak qism kam suv sarfladi." } },
          { voice: "f", text: "Now the students want to add a Russian version and voice messages.", tr: { ru: "Теперь ученики хотят добавить русскую версию и голосовые сообщения.", uz: "Endi o‘quvchilar rus versiyasi va ovozli xabarlar qo‘shmoqchi." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write a short news story (110–150 words) for your school or town website about something good that happened recently (a competition, a new club, a charity event, a local hero…). Give it a headline in headline style. Answer who, what, where, when and why in the first sentence, add details, and include one quote from a person.",
          ru: "Напишите короткую новость (110–150 слов) для сайта вашей школы или города о чём-то хорошем, что произошло недавно (конкурс, новый кружок, благотворительная акция, местный герой…). Придумайте заголовок в стиле газетных заголовков. В первом предложении ответьте на вопросы кто, что, где, когда и почему, затем добавьте детали и одну цитату.",
          uz: "Maktabingiz yoki shahringiz sayti uchun yaqinda bo‘lgan yaxshi voqea haqida qisqa yangilik yozing (110–150 so‘z) (tanlov, yangi to‘garak, xayriya tadbiri, mahalliy qahramon…). Gazeta uslubida sarlavha qo‘ying. Birinchi gapda kim, nima, qayerda, qachon va nima uchun savollariga javob bering, so‘ng tafsilotlar va bitta iqtibos qo‘shing.",
        },
        tips: [
          { en: "Headline style: no a / the, present simple or to + verb: Local girl wins chess prize.", ru: "Стиль заголовка: без a / the, Present Simple или to + глагол: Local girl wins chess prize.", uz: "Sarlavha uslubi: a / the siz, Present Simple yoki to + fe’l: Local girl wins chess prize." },
          { en: "In the story itself, write full sentences with articles and the right tenses (past simple, present perfect).", ru: "В самой статье пишите полными предложениями с артиклями и правильными временами (Past Simple, Present Perfect).", uz: "Maqolaning o‘zida artikllar va to‘g‘ri zamonlar bilan to‘liq gaplar yozing (Past Simple, Present Perfect)." },
          { en: "Put the quote in “ ” and say who said it: “…,” said the head teacher.", ru: "Поставьте цитату в кавычки и укажите, кто это сказал: “…,” said the head teacher.", uz: "Iqtibosni qo‘shtirnoqqa oling va kim aytganini yozing: “…,” said the head teacher." },
        ],
        model: "Samarkand teenagers clean up city park\n\nLast Saturday, more than sixty students from School 21 in Samarkand spent the whole day cleaning the old park near their school, because they wanted a safe place to play sport and relax.\n\nThe idea came from two students in Year 10, Dilnoza and Timur, who were tired of seeing rubbish under the trees. They posted a message on the school's Telegram channel, and in three days over sixty people signed up. Parents brought tools and water, and a local café gave everyone free lunch.\n\nBy the evening, the volunteers had collected more than a hundred bags of rubbish and painted twelve benches.\n\n“We often complain about our city, but this time we did something,” Dilnoza said. “Next month we want to plant flowers.”",
        modelTr: {
          ru: "Самаркандские подростки убрали городской парк. В прошлую субботу более шестидесяти учеников школы № 21 в Самарканде целый день убирали старый парк возле своей школы, потому что хотели иметь безопасное место для спорта и отдыха. Идея принадлежала двум десятиклассникам, Дильнозе и Тимуру, которым надоело видеть мусор под деревьями. Они разместили сообщение в Телеграм-канале школы, и за три дня записались более шестидесяти человек. Родители принесли инструменты и воду, а местное кафе бесплатно накормило всех обедом. К вечеру волонтёры собрали больше ста мешков мусора и покрасили двенадцать скамеек. «Мы часто жалуемся на наш город, но на этот раз мы что-то сделали, — сказала Дильноза. — В следующем месяце мы хотим посадить цветы».",
          uz: "Samarqandlik o‘smirlar shahar bog‘ini tozalashdi. O‘tgan shanba kuni Samarqanddagi 21-maktabning oltmishdan ortiq o‘quvchisi sport bilan shug‘ullanish va dam olish uchun xavfsiz joy bo‘lishini istab, maktab yaqinidagi eski bog‘ni kun bo‘yi tozalashdi. G‘oya daraxtlar tagidagi axlatni ko‘raverib charchagan ikki o‘ninchi sinf o‘quvchisi — Dilnoza va Temurdan chiqdi. Ular maktabning Telegram kanaliga xabar joylashdi va uch kunda oltmishdan ortiq odam ro‘yxatdan o‘tdi. Ota-onalar asbob-uskuna va suv olib kelishdi, mahalliy kafe esa hammaga bepul tushlik berdi. Kechga borib ko‘ngillilar yuzdan ortiq qop axlat yig‘ishdi va o‘n ikkita o‘rindiqni bo‘yashdi. «Biz ko‘pincha shahrimizdan shikoyat qilamiz, lekin bu safar nimadir qildik, — dedi Dilnoza. — Keyingi oy gul ekmoqchimiz».",
        },
      },
    ],
    quiz: [
      {
        id: "b1-news-read-q1", kind: "mc",
        instr: { en: "What does the headline mean?", ru: "Что означает заголовок?", uz: "Sarlavha nimani anglatadi?" },
        prompt: "Minister to visit Bukhara school",
        options: ["A minister is going to visit a school in Bukhara.", "A minister visited a school in Bukhara last year.", "A minister is visiting a school right now."], answer: 0,
        hint: { en: "to + verb in a headline.", ru: "to + глагол в заголовке.", uz: "Sarlavhadagi to + fe’l." },
        why: { en: "to + infinitive in headlines = future.", ru: "to + инфинитив в заголовках = будущее.", uz: "Sarlavhalardagi to + infinitiv = kelajak." },
      },
      {
        id: "b1-news-read-q2", kind: "mc",
        instr: { en: "Choose the answer that matches the text.", ru: "Выберите ответ, который соответствует тексту.", uz: "Matnga mos javobni tanlang." },
        prompt: "Why did Laylo start the project?",
        options: ["Her grandfather was never sure how much water his plants needed.", "Her teacher gave her a prize.", "She wanted to become an influencer.", "Her family sells sensors."], answer: 0,
        hint: { en: "Paragraph 3.", ru: "Третий абзац.", uz: "3-xatboshi." },
        why: { en: "He always worried he was giving his plants too much water or too little.", ru: "Он всегда переживал, что даёт растениям слишком много или слишком мало воды.", uz: "U doim o‘simliklarga juda ko‘p yoki juda kam suv berayotganidan xavotirlanardi." },
      },
      {
        id: "b1-news-read-q3", kind: "fill",
        instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
        prompt: "The early results look ___: farmers are using less water.",
        answer: ["promising"],
        tr: { ru: "Первые результаты обнадёживают: фермеры расходуют меньше воды.", uz: "Ilk natijalar umidli: fermerlar kamroq suv sarflamoqda." },
        hint: { en: "An adjective that means “likely to be good”.", ru: "Прилагательное со значением «вероятно, хороший».", uz: "«Yaxshi bo‘lishi ehtimoli bor» ma’nosidagi sifat." },
        why: { en: "look promising = show signs of success.", ru: "look promising — выглядеть многообещающе.", uz: "look promising — muvaffaqiyat belgilarini ko‘rsatmoq." },
      },
      {
        id: "b1-news-read-q4", kind: "fix", instr: FIX,
        sentence: "Akmal, who tested the app, say it works well.", at: 5, answer: ["says"],
        hint: { en: "Who is the subject of say?", ru: "Что является подлежащим для say?", uz: "say fe’lining egasi kim?" },
        why: { en: "The subject is Akmal (he): Akmal… says. The who-clause doesn't change this.", ru: "Подлежащее — Akmal (he): Akmal… says. Придаточное с who на это не влияет.", uz: "Ega — Akmal (he): Akmal… says. who bilan boshlangan ergash gap bunga ta’sir qilmaydi." },
      },
      {
        id: "b1-news-read-q5", kind: "mc",
        instr: { en: "Inference: what can we understand from the text?", ru: "Вывод: что можно понять из текста?", uz: "Xulosa: matndan nimani tushunish mumkin?" },
        prompt: "Why could saving water on each farm “make a big difference” in the region?",
        options: ["Because there is very little rain and water is a serious problem there.", "Because water is very cheap there.", "Because there are no farms in the region.", "Because the summers are short."], answer: 0,
        hint: { en: "Read paragraph 6.", ru: "Прочитайте шестой абзац.", uz: "6-xatboshini o‘qing." },
        why: { en: "Summers are long and hot and there is very little rain, so every drop matters.", ru: "Лето долгое и жаркое, дождей очень мало, поэтому важна каждая капля.", uz: "Yoz uzoq va issiq, yomg‘ir juda kam, shuning uchun har bir tomchi muhim." },
      },
    ],
  },
  {
    id: "b1-media-words", level: "b1", unit: "b1-u13", title: "News and media",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about newspapers, TV and online news with words like headline, journalist, editor, broadcast, source and reliable, use news correctly as an uncountable noun, and explain how you check whether a story is fake news or biased.",
      ru: "Вы научитесь говорить о газетах, телевидении и новостях в интернете, используя слова headline, journalist, editor, broadcast, source, reliable, правильно употреблять неисчисляемое news и объяснять, как вы проверяете, не является ли новость фейком или предвзятой.",
      uz: "Siz headline, journalist, editor, broadcast, source, reliable kabi so‘zlar bilan gazetalar, televideniye va internetdagi yangiliklar haqida gapirishni, news so‘zini sanalmaydigan ot sifatida to‘g‘ri ishlatishni hamda xabar soxta yoki bir tomonlama emasligini qanday tekshirishingizni tushuntirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "People, places and products of the media", ru: "Люди, места и продукты СМИ", uz: "OAV: odamlar, joylar va mahsulotlar" },
        body: {
          en: "The media means TV, radio, newspapers, magazines and news websites. The press means newspapers and the journalists who work for them. A journalist collects and writes news; a reporter is a journalist who goes to the place where something is happening and reports on it. An editor decides what is published and corrects the texts. A newspaper is printed every day or week; a magazine has glossy pages, photos and longer stories (careful: Russian «журнал» is usually magazine in English, and a journal is a serious academic magazine or a diary). On TV and radio, programmes are broadcast on different channels. Every story has a headline (its title) and the main text, the article.",
          ru: "The media — это телевидение, радио, газеты, журналы и новостные сайты. The press — пресса: газеты и журналисты, которые в них работают. Journalist собирает и пишет новости; reporter — журналист, который едет на место событий и сообщает о них (reports on). Editor (редактор) решает, что будет опубликовано, и правит тексты. Newspaper выходит каждый день или неделю; magazine — глянцевый журнал с фото и длинными материалами (осторожно: русское «журнал» по-английски обычно magazine, а journal — научный журнал или дневник). На телевидении и радио программы транслируются (are broadcast) на разных каналах (channels). У каждого материала есть заголовок (headline) и основной текст — статья (article).",
          uz: "The media — bu televideniye, radio, gazetalar, jurnallar va yangilik saytlari. The press — matbuot: gazetalar va ularda ishlaydigan jurnalistlar. Journalist yangiliklarni to‘playdi va yozadi; reporter — voqea joyiga borib, u haqda xabar beradigan (reports on) jurnalist. Editor (muharrir) nima chop etilishini hal qiladi va matnlarni tahrirlaydi. Newspaper har kuni yoki har hafta chiqadi; magazine — rasmli, uzun maqolali yaltiroq jurnal (ehtiyot bo‘ling: o‘zbekcha «jurnal» inglizchada odatda magazine bo‘ladi, journal esa ilmiy jurnal yoki kundalik). Televideniye va radioda dasturlar turli kanallarda (channels) efirga uzatiladi (are broadcast). Har bir xabarning sarlavhasi (headline) va asosiy matni — maqolasi (article) bor.",
        },
        rules: [
          {
            en: "on TV · on the radio · on a website · on the internet · in a newspaper · in a magazine",
            ru: "on TV · on the radio · on a website · on the internet · in a newspaper · in a magazine",
            uz: "on TV · on the radio · on a website · on the internet · in a newspaper · in a magazine",
          },
          {
            en: "broadcast – broadcast – broadcast (no -ed): The match was broadcast live.",
            ru: "broadcast – broadcast – broadcast (без -ed): The match was broadcast live (матч транслировали в прямом эфире).",
            uz: "broadcast – broadcast – broadcast (-ed siz): The match was broadcast live (o‘yin jonli efirda ko‘rsatildi).",
          },
          {
            en: "report: a report (noun) · report on something · report that…; a TV programme (not «a transmission»)",
            ru: "report: a report (сущ., репортаж, доклад) · report on something (сообщать о чём-то) · report that… ; телепередача — a TV programme (а не «a transmission»)",
            uz: "report: a report (ot, reportaj, hisobot) · report on something (biror narsa haqida xabar bermoq) · report that… ; teleko‘rsatuv — a TV programme («a transmission» emas)",
          },
        ],
        pattern: "journalist / reporter → article + headline → editor → newspaper · magazine · channel",
      },
      {
        t: "explain",
        head: { en: "news is uncountable · can you trust it?", ru: "news — неисчисляемое · можно ли этому верить?", uz: "news sanalmaydi · bunga ishonsa bo‘ladimi?" },
        body: {
          en: "news looks plural, but it is uncountable: The news is good (not are). You can't say a news; say some news, a piece of news or a news story. When you read or hear a story, ask four questions. What is the source (where does the information come from)? Is the source reliable (can you trust it)? Is the story biased (does it show only one side)? Do other reliable sources report the same thing? A story that is invented and spread on purpose to trick people is fake news. And remember: in English an article or a newspaper says something (not «writes»).",
          ru: "news выглядит как множественное число, но это неисчисляемое существительное: The news is good (а не are). Нельзя сказать a news; говорите some news, a piece of news или a news story. Читая или слушая новость, задайте себе четыре вопроса. Какой источник (source) — откуда информация? Надёжен ли (reliable) источник? Не предвзят ли (biased) материал — не показывает ли он только одну сторону? Сообщают ли (report) то же самое другие надёжные источники? Новость, которую придумали и распространяют специально, чтобы обмануть людей, — это fake news. И помните: по-английски статья или газета says something («пишет» — says, а не «writes»).",
          uz: "news ko‘plikka o‘xshaydi, lekin u sanalmaydigan ot: The news is good (are emas). a news deb bo‘lmaydi; some news, a piece of news yoki a news story deng. Xabarni o‘qiganda yoki eshitganda o‘zingizga to‘rtta savol bering. Manba (source) qanday — ma’lumot qayerdan olingan? Manba ishonchlimi (reliable)? Xabar bir tomonlama (biased) emasmi — faqat bir tarafni ko‘rsatmayaptimi? Boshqa ishonchli manbalar ham xuddi shu narsani xabar qilyaptimi (report)? Odamlarni aldash uchun ataylab to‘qib tarqatilgan xabar — fake news (soxta yangilik). Va esda tuting: inglizchada maqola yoki gazeta biror narsani says deydi («writes» emas).",
        },
        rules: [
          {
            en: "The news is… · some news · a piece of news · a news story · Have you heard the news?",
            ru: "The news is… · some news · a piece of news · a news story · Have you heard the news? (Ты слышал новость?)",
            uz: "The news is… · some news · a piece of news · a news story · Have you heard the news? (Yangilikni eshitdingmi?)",
          },
          {
            en: "reliable ↔ unreliable · biased ↔ fair / balanced · fake ↔ real / true",
            ru: "reliable (надёжный) ↔ unreliable · biased (предвзятый) ↔ fair / balanced (объективный) · fake (фальшивый) ↔ real / true",
            uz: "reliable (ishonchli) ↔ unreliable · biased (bir tomonlama) ↔ fair / balanced (xolis) · fake (soxta) ↔ real / true",
          },
          {
            en: "The article says that… · According to the BBC… · It was reported that…",
            ru: "The article says that… (в статье говорится, что…) · According to the BBC… (по данным Би-би-си…) · It was reported that… (сообщалось, что…)",
            uz: "The article says that… (maqolada aytilishicha…) · According to the BBC… (BBC ma’lumotiga ko‘ra…) · It was reported that… (xabar qilinishicha…)",
          },
        ],
        pattern: "news + is · source → reliable? biased? → other sources?",
      },
      {
        t: "examples",
        items: [
          {
            en: "The news is on at nine o'clock on Channel 1.", tr: { ru: "Новости идут в девять часов на Первом канале.", uz: "Yangiliklar soat to‘qqizda 1-kanalda beriladi." }, hl: "The news is",
            note: {
              en: "news + singular verb: is, was, has.",
              ru: "news + глагол в единственном числе: is, was, has.",
              uz: "news + birlikdagi fe’l: is, was, has.",
            },
          },
          { en: "I've got a piece of good news: I passed my driving test!", tr: { ru: "У меня есть хорошая новость: я сдал на права!", uz: "Bitta yaxshi yangiligim bor: haydovchilik imtihonidan o‘tdim!" }, hl: "a piece of good news" },
          { en: "The headline was shocking, but the article was quite boring.", tr: { ru: "Заголовок был шокирующим, но сама статья была довольно скучной.", uz: "Sarlavha hayratlanarli edi, lekin maqolaning o‘zi ancha zerikarli edi." }, hl: "headline" },
          { en: "A reporter is standing outside the stadium in Tashkent.", tr: { ru: "Репортёр стоит у стадиона в Ташкенте.", uz: "Muxbir Toshkentdagi stadion oldida turibdi." }, hl: "reporter" },
          { en: "My aunt works as an editor for a women's magazine.", tr: { ru: "Моя тётя работает редактором в женском журнале.", uz: "Xolam ayollar jurnalida muharrir bo‘lib ishlaydi." }, hl: "editor" },
          { en: "The final will be broadcast live on three channels.", tr: { ru: "Финал будут транслировать в прямом эфире на трёх каналах.", uz: "Final uchta kanalda jonli efirda ko‘rsatiladi." }, hl: "broadcast" },
          {
            en: "The article says that bread prices will rise next month.", tr: { ru: "В статье говорится, что в следующем месяце цены на хлеб вырастут.", uz: "Maqolada kelasi oy non narxi oshishi aytilgan." }, hl: "The article says",
            note: {
              en: "An article / a newspaper says. Not «writes»: a person writes, a text says.",
              ru: "An article / a newspaper says. Не «writes»: пишет человек, а текст says.",
              uz: "An article / a newspaper says. «writes» emas: odam yozadi, matn esa says.",
            },
          },
          { en: "Several newspapers reported on the flood in the mountains.", tr: { ru: "Несколько газет сообщили о наводнении в горах.", uz: "Bir nechta gazeta tog‘lardagi suv toshqini haqida xabar berdi." }, hl: "reported on" },
          { en: "That story is fake news: no reliable source has reported it.", tr: { ru: "Эта история — фейк: ни один надёжный источник о ней не сообщал.", uz: "Bu xabar soxta: hech bir ishonchli manba u haqda xabar bermagan." }, hl: "fake news" },
          { en: "The website is biased because it belongs to the company it writes about.", tr: { ru: "Этот сайт предвзят, потому что принадлежит той самой компании, о которой пишет.", uz: "Bu sayt bir tomonlama, chunki u o‘zi yozayotgan kompaniyaga tegishli." }, hl: "biased" },
          { en: "The press were waiting outside the court all day.", tr: { ru: "Журналисты весь день ждали у здания суда.", uz: "Jurnalistlar kun bo‘yi sud binosi oldida kutishdi." }, hl: "The press" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "headline", ipa: "/ˈhed.laɪn/", pos: "noun",
            def: { en: "the title of a news story, in large letters", ru: "название новостного материала крупными буквами; заголовок", uz: "yangilikning katta harflardagi nomi; sarlavha" },
            tr: { ru: "заголовок", uz: "sarlavha" },
            ex: "The story was in all the headlines this morning.", exTr: { ru: "Сегодня утром эта история была во всех заголовках.", uz: "Bugun ertalab bu xabar barcha sarlavhalarda edi." },
          },
          {
            w: "article", ipa: "/ˈɑː.tɪ.kəl/", pos: "noun",
            def: { en: "a piece of writing about one subject in a newspaper, magazine or website", ru: "текст на одну тему в газете, журнале или на сайте; статья", uz: "gazeta, jurnal yoki saytdagi bitta mavzu haqidagi matn; maqola" },
            tr: { ru: "статья", uz: "maqola" },
            ex: "I read an interesting article about sleep.", exTr: { ru: "Я прочитал интересную статью о сне.", uz: "Uyqu haqida qiziqarli maqola o‘qidim." },
          },
          {
            w: "reporter", ipa: "/rɪˈpɔː.tər/", pos: "noun",
            def: { en: "a person who goes to places where things happen and tells people about them on TV, radio or in newspapers", ru: "человек, который выезжает на место событий и рассказывает о них по ТВ, радио или в газете; репортёр", uz: "voqea joyiga borib, u haqda televideniye, radio yoki gazetada xabar beradigan odam; muxbir" },
            tr: { ru: "репортёр", uz: "muxbir, reportyor" },
            ex: "The reporter spoke to people in the market.", exTr: { ru: "Репортёр поговорил с людьми на рынке.", uz: "Muxbir bozordagi odamlar bilan gaplashdi." },
          },
          {
            w: "journalist", ipa: "/ˈdʒɜː.nə.lɪst/", pos: "noun",
            def: { en: "a person whose job is to collect and write news", ru: "человек, чья работа — собирать и писать новости", uz: "kasbi yangiliklarni to‘plash va yozish bo‘lgan odam" },
            tr: { ru: "журналист", uz: "jurnalist" },
            ex: "She wants to study journalism and become a journalist.", exTr: { ru: "Она хочет изучать журналистику и стать журналистом.", uz: "U jurnalistikani o‘rganib, jurnalist bo‘lmoqchi." },
          },
          {
            w: "editor", ipa: "/ˈed.ɪ.tər/", pos: "noun",
            def: { en: "a person who decides what goes into a newspaper, magazine or website and corrects the texts", ru: "человек, который решает, что попадёт в газету, журнал или на сайт, и правит тексты; редактор", uz: "gazeta, jurnal yoki saytga nima kirishini hal qiladigan va matnlarni tahrirlaydigan odam; muharrir" },
            tr: { ru: "редактор", uz: "muharrir" },
            ex: "The editor changed the headline at the last minute.", exTr: { ru: "Редактор поменял заголовок в последнюю минуту.", uz: "Muharrir sarlavhani so‘nggi daqiqada o‘zgartirdi." },
          },
          {
            w: "broadcast", ipa: "/ˈbrɔːd.kɑːst/", pos: "verb / noun",
            def: { en: "to send out a programme on TV or radio; a TV or radio programme", ru: "передавать программу по телевидению или радио; трансляция, передача", uz: "dasturni televideniye yoki radio orqali efirga uzatmoq; efir, ko‘rsatuv" },
            tr: { ru: "транслировать; трансляция", uz: "efirga uzatmoq; efir" },
            ex: "The concert was broadcast on national TV.", exTr: { ru: "Концерт транслировали по национальному телевидению.", uz: "Konsert milliy televideniyeda efirga uzatildi." },
          },
          {
            w: "channel", ipa: "/ˈtʃæn.əl/", pos: "noun",
            def: { en: "a TV station; also a group or page on an app where someone posts messages and videos", ru: "телеканал; также канал в приложении, где кто-то публикует сообщения и видео", uz: "telekanal; shuningdek, ilovadagi kimdir xabar va videolar joylaydigan kanal" },
            tr: { ru: "канал", uz: "kanal" },
            ex: "Which channel is the football on?", exTr: { ru: "На каком канале идёт футбол?", uz: "Futbol qaysi kanalda?" },
          },
          {
            w: "newspaper", ipa: "/ˈnjuːzˌpeɪ.pər/", pos: "noun",
            def: { en: "printed pages with news that come out every day or every week", ru: "печатное издание с новостями, которое выходит каждый день или каждую неделю; газета", uz: "har kuni yoki har hafta chiqadigan yangiliklar bosilgan nashr; gazeta" },
            tr: { ru: "газета", uz: "gazeta" },
            ex: "My grandfather still reads a newspaper every morning.", exTr: { ru: "Мой дедушка до сих пор каждое утро читает газету.", uz: "Bobom hali ham har kuni ertalab gazeta o‘qiydi." },
          },
          {
            w: "magazine", ipa: "/ˌmæɡ.əˈziːn/", pos: "noun",
            def: { en: "a thin book with photos and articles that comes out every week or month", ru: "издание с фотографиями и статьями, которое выходит каждую неделю или месяц; журнал", uz: "har hafta yoki har oy chiqadigan rasm va maqolali nashr; jurnal" },
            tr: { ru: "журнал", uz: "jurnal" },
            ex: "She buys a science magazine for her son every month.", exTr: { ru: "Она каждый месяц покупает сыну научный журнал.", uz: "U har oy o‘g‘liga ilmiy jurnal sotib oladi." },
          },
          {
            w: "report", ipa: "/rɪˈpɔːt/", pos: "verb / noun",
            def: { en: "to give people information about something that has happened; a piece of news or a description of an event", ru: "сообщать людям о том, что произошло; репортаж, сообщение, доклад", uz: "sodir bo‘lgan narsa haqida odamlarga ma’lumot bermoq; reportaj, xabar, hisobot" },
            tr: { ru: "сообщать; репортаж", uz: "xabar bermoq; reportaj" },
            ex: "Local TV reported that the road was closed.", exTr: { ru: "Местное телевидение сообщило, что дорога закрыта.", uz: "Mahalliy televideniye yo‘l yopilganini xabar qildi." },
          },
          {
            w: "fake news", ipa: "/ˌfeɪk ˈnjuːz/", pos: "noun (uncountable)",
            def: { en: "false stories that look like real news, often spread on purpose", ru: "ложные истории, похожие на настоящие новости, которые часто распространяют специально", uz: "haqiqiy yangilikka o‘xshagan, ko‘pincha ataylab tarqatiladigan yolg‘on xabarlar" },
            tr: { ru: "фейковые новости", uz: "soxta yangiliklar" },
            ex: "Fake news spreads faster than real news on social media.", exTr: { ru: "В соцсетях фейки распространяются быстрее настоящих новостей.", uz: "Ijtimoiy tarmoqlarda soxta xabarlar haqiqiy yangiliklardan tezroq tarqaladi." },
          },
          {
            w: "source", ipa: "/sɔːs/", pos: "noun",
            def: { en: "the person, book or website where information comes from", ru: "человек, книга или сайт, откуда берётся информация; источник", uz: "ma’lumot olinadigan odam, kitob yoki sayt; manba" },
            tr: { ru: "источник", uz: "manba" },
            ex: "Always check the source before you believe a story.", exTr: { ru: "Всегда проверяйте источник, прежде чем поверить истории.", uz: "Xabarga ishonishdan oldin doim manbani tekshiring." },
          },
          {
            w: "reliable", ipa: "/rɪˈlaɪ.ə.bəl/", pos: "adjective",
            def: { en: "that you can trust because it is usually correct", ru: "такой, которому можно доверять, потому что он обычно точен; надёжный", uz: "odatda to‘g‘ri bo‘lgani uchun ishonsa bo‘ladigan; ishonchli" },
            tr: { ru: "надёжный, достоверный", uz: "ishonchli" },
            ex: "Is this website a reliable source of information?", exTr: { ru: "Этот сайт — надёжный источник информации?", uz: "Bu sayt ishonchli ma’lumot manbaimi?" },
          },
          {
            w: "biased", ipa: "/ˈbaɪ.əst/", pos: "adjective",
            def: { en: "showing only one side, or unfairly supporting one person or group", ru: "показывающий только одну сторону или несправедливо поддерживающий кого-то; предвзятый", uz: "faqat bir tomonni ko‘rsatadigan yoki kimnidir nohaq qo‘llab-quvvatlaydigan; bir tomonlama" },
            tr: { ru: "предвзятый", uz: "bir tomonlama, xolis bo‘lmagan" },
            ex: "The report was biased: it only talked to one team's fans.", exTr: { ru: "Репортаж был предвзятым: в нём говорили только с болельщиками одной команды.", uz: "Reportaj bir tomonlama edi: unda faqat bitta jamoa muxlislari bilan gaplashilgan." },
          },
          {
            w: "the press", ipa: "/ðə ˈpres/", pos: "noun",
            def: { en: "newspapers and magazines, and the journalists who work for them", ru: "газеты и журналы, а также журналисты, которые в них работают; пресса", uz: "gazeta va jurnallar hamda ularda ishlaydigan jurnalistlar; matbuot" },
            tr: { ru: "пресса", uz: "matbuot" },
            ex: "The singer didn't want to talk to the press.", exTr: { ru: "Певец не хотел разговаривать с прессой.", uz: "Qo‘shiqchi matbuot bilan gaplashishni istamadi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Tom, look at this headline: “Scientists say chocolate makes you smarter.” Great news, isn't it?", tr: { ru: "Том, посмотри на этот заголовок: «Учёные говорят, что шоколад делает умнее». Отличная новость, правда?", uz: "Tom, mana bu sarlavhaga qara: «Olimlar shokolad odamni aqlliroq qiladi deyishmoqda». Ajoyib yangilik, to‘g‘rimi?" } },
          { who: "Tom", voice: "m", text: "Hmm. Where did you find it?", tr: { ru: "Хм. Где ты это нашла?", uz: "Hmm. Buni qayerdan topding?" } },
          { who: "Olga", voice: "f", text: "Someone shared it on a Telegram channel. It's got thousands of views.", tr: { ru: "Кто-то выложил это в Телеграм-канале. Там тысячи просмотров.", uz: "Kimdir buni Telegram kanalda ulashibdi. Minglab ko‘rishlar bor." } },
          { who: "Tom", voice: "m", text: "That doesn't mean it's true. What's the source? Which scientists?", tr: { ru: "Это не значит, что это правда. Какой источник? Какие учёные?", uz: "Bu uning rostligini anglatmaydi. Manbasi qanaqa? Qaysi olimlar?" } },
          { who: "Olga", voice: "f", text: "Let me see. The article says the research was done by… a chocolate company.", tr: { ru: "Сейчас посмотрю. В статье говорится, что исследование провела… шоколадная компания.", uz: "Hozir qarayman. Maqolada aytilishicha, tadqiqotni… shokolad kompaniyasi o‘tkazgan ekan." } },
          { who: "Tom", voice: "m", text: "Exactly. That's a biased source. Of course they want you to buy more chocolate.", tr: { ru: "Вот именно. Это предвзятый источник. Конечно, они хотят, чтобы ты покупала больше шоколада.", uz: "Ana shu-da. Bu bir tomonlama manba. Albatta, ular ko‘proq shokolad sotib olishingni xohlashadi." } },
          { who: "Olga", voice: "f", text: "OK, but maybe it's still true?", tr: { ru: "Ладно, но вдруг это всё-таки правда?", uz: "Mayli, lekin balki baribir rostdir?" } },
          { who: "Tom", voice: "m", text: "Then reliable newspapers would report it too. Let's search… No, nothing. Not one serious news website has the story.", tr: { ru: "Тогда об этом сообщили бы и надёжные газеты. Давай поищем… Нет, ничего. Ни на одном серьёзном новостном сайте этой истории нет.", uz: "Unda ishonchli gazetalar ham bu haqda xabar berardi. Keling, qidiramiz… Yo‘q, hech narsa. Birorta jiddiy yangilik saytida bu xabar yo‘q." } },
          { who: "Olga", voice: "f", text: "So it's fake news. I almost shared it with my whole class!", tr: { ru: "Значит, это фейк. Я чуть не отправила это всему классу!", uz: "Demak, bu soxta yangilik. Uni butun sinfimga ulashib yuborishimga sal qoldi!" } },
          { who: "Tom", voice: "m", text: "My sister is an editor at a news website. She says the most important rule is: check two or three sources before you believe anything.", tr: { ru: "Моя сестра — редактор новостного сайта. Она говорит, что главное правило — проверить два-три источника, прежде чем чему-то верить.", uz: "Opam yangiliklar saytida muharrir. Uning aytishicha, eng muhim qoida — biror narsaga ishonishdan oldin ikki-uchta manbani tekshirish." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have a good news for you.", right: "I have some good news for you. / I have a piece of good news for you.",
            why: {
              en: "news is uncountable: no a, no plural. Russian «новость» and Uzbek «yangilik» are countable, English news is not.",
              ru: "news — неисчисляемое: без a и без множественного числа. Русское «новость» исчисляемое, а английское news — нет.",
              uz: "news sanalmaydi: a ham, ko‘plik ham yo‘q. O‘zbekcha «yangilik» sanaladi, inglizcha news esa yo‘q.",
            },
          },
          {
            wrong: "The news are very bad today.", right: "The news is very bad today.",
            why: {
              en: "news ends in -s but takes a singular verb: is, was, has.",
              ru: "news оканчивается на -s, но глагол после него — в единственном числе: is, was, has.",
              uz: "news -s bilan tugaydi, lekin undan keyin fe’l birlikda keladi: is, was, has.",
            },
          },
          {
            wrong: "I read it in a fashion journal.", right: "I read it in a fashion magazine.",
            why: {
              en: "False friend: «журнал» / «jurnal» = magazine. A journal is a serious academic publication or a diary.",
              ru: "Ложный друг: «журнал» = magazine. Journal — научное издание или дневник.",
              uz: "Soxta do‘st: «jurnal» = magazine. Journal — ilmiy nashr yoki kundalik.",
            },
          },
          {
            wrong: "The article writes that prices will go up.", right: "The article says that prices will go up.",
            why: {
              en: "A text says; a person writes. Don't translate «в статье пишут» / «maqolada yozilishicha» word for word.",
              ru: "Текст says, а пишет (writes) человек. Не переводите «в статье пишут» дословно.",
              uz: "Matn says, yozuvchi (writes) esa odam. «maqolada yozilishicha»ni so‘zma-so‘z tarjima qilmang.",
            },
          },
          {
            wrong: "I saw it in TV yesterday.", right: "I saw it on TV yesterday.",
            why: {
              en: "on TV, on the radio, on the internet, but in a newspaper / magazine.",
              ru: "on TV, on the radio, on the internet, но in a newspaper / magazine.",
              uz: "on TV, on the radio, on the internet, lekin in a newspaper / magazine.",
            },
          },
          {
            wrong: "My favourite transmission is on Channel 4.", right: "My favourite programme is on Channel 4.",
            why: {
              en: "«передача» / «ko‘rsatuv» = a programme (US: program). A transmission is a technical word for sending a signal.",
              ru: "«Передача» = a programme (амер. program). Transmission — технический термин (передача сигнала).",
              uz: "«Ko‘rsatuv» = a programme (AQShda program). Transmission — texnik atama (signal uzatish).",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e1", kind: "match",
          instr: { en: "Match the people and things with their descriptions.", ru: "Соедините людей и предметы с их описаниями.", uz: "Odamlar va narsalarni ularning tavsifi bilan moslang." },
          pairs: [
            { en: "reporter", m: { en: "goes to the place where something happens", ru: "едет на место событий", uz: "voqea joyiga boradi" } },
            { en: "editor", m: { en: "decides what is published and corrects texts", ru: "решает, что публиковать, и правит тексты", uz: "nima chop etilishini hal qiladi va matnlarni tahrirlaydi" } },
            { en: "headline", m: { en: "the title of a news story", ru: "название новостного материала", uz: "yangilik sarlavhasi" } },
            { en: "magazine", m: { en: "comes out weekly or monthly, with photos and long articles", ru: "выходит раз в неделю или месяц, с фото и длинными статьями", uz: "haftada yoki oyda bir chiqadi, rasm va uzun maqolalar bilan" } },
            { en: "channel", m: { en: "a TV station", ru: "телеканал", uz: "telekanal" } },
            { en: "the press", m: { en: "newspapers and journalists as a group", ru: "газеты и журналисты в целом", uz: "gazetalar va jurnalistlar umuman" } },
          ],
          hint: { en: "Think about who does what in a newsroom.", ru: "Подумайте, кто чем занимается в редакции.", uz: "Tahririyatda kim nima qilishini o‘ylang." },
          why: { en: "These are the basic people and products of the media.", ru: "Это основные люди и продукты СМИ.", uz: "Bular OAVning asosiy odamlari va mahsulotlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "I've got ___ for you: we won the competition!",
          options: ["some great news", "a great news", "great newses"], answer: 0,
          wrong: { 1: { en: "news is uncountable: no a.", ru: "news — неисчисляемое: без a.", uz: "news sanalmaydi: a qo‘yilmaydi." } },
          hint: { en: "Is news countable?", ru: "news — исчисляемое?", uz: "news sanaladimi?" },
          why: { en: "some news / a piece of news. Never a news or newses.", ru: "some news / a piece of news. Никогда a news или newses.", uz: "some news / a piece of news. Hech qachon a news yoki newses emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "The news from the hospital ___ good: the baby is healthy.",
          options: ["is", "are"], answer: 0,
          wrong: { 1: { en: "news looks plural but takes a singular verb.", ru: "news похоже на множественное число, но глагол — в единственном.", uz: "news ko‘plikka o‘xshaydi, lekin fe’l birlikda bo‘ladi." } },
          hint: { en: "news + singular verb.", ru: "news + глагол в единственном числе.", uz: "news + birlikdagi fe’l." },
          why: { en: "The news is good.", ru: "The news is good.", uz: "The news is good." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e4", kind: "mc", instr: CHOOSE,
          prompt: "This website only interviews people who agree with the owner. It's very…",
          options: ["biased.", "reliable.", "viral.", "fair."], answer: 0,
          wrong: { 3: { en: "fair = shows all sides. This website does the opposite.", ru: "fair — показывает все стороны. Этот сайт делает наоборот.", uz: "fair — barcha tomonlarni ko‘rsatadi. Bu sayt esa aksincha qiladi." } },
          hint: { en: "It shows only one side.", ru: "Он показывает только одну сторону.", uz: "U faqat bir tomonni ko‘rsatadi." },
          why: { en: "biased = showing only one side of a story.", ru: "biased — показывающий только одну сторону.", uz: "biased — faqat bir tomonni ko‘rsatadigan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e5", kind: "mc", instr: CHOOSE,
          prompt: "My sister buys a fashion ___ every month. It has lots of photos.",
          options: ["magazine", "journal", "newspaper", "channel"], answer: 0,
          wrong: { 1: { en: "False friend! A journal is academic or a diary. «Журнал» / «jurnal» = magazine.", ru: "Ложный друг! Journal — научный журнал или дневник. «Журнал» = magazine.", uz: "Soxta do‘st! Journal — ilmiy jurnal yoki kundalik. «Jurnal» = magazine." } },
          hint: { en: "Monthly, glossy, with photos.", ru: "Ежемесячный, глянцевый, с фото.", uz: "Oylik, yaltiroq, rasmli." },
          why: { en: "a fashion magazine.", ru: "a fashion magazine — модный журнал.", uz: "a fashion magazine — moda jurnali." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Did you see the interview ___ TV last night?",
          answer: ["on"],
          tr: { ru: "Ты видел интервью по телевизору вчера вечером?", uz: "Kecha kechqurun televizordagi intervyuni ko‘rdingmi?" },
          hint: { en: "___ TV, ___ the radio.", ru: "___ TV, ___ the radio.", uz: "___ TV, ___ the radio." },
          why: { en: "on TV / on the radio / on the internet.", ru: "on TV / on the radio / on the internet.", uz: "on TV / on the radio / on the internet." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "I heard an interesting ___ of news on the radio this morning.",
          answer: ["piece", "bit"],
          tr: { ru: "Сегодня утром я услышал по радио интересную новость.", uz: "Bugun ertalab radioda qiziqarli bir yangilik eshitdim." },
          hint: { en: "a ___ of news = one news story.", ru: "a ___ of news = одна новость.", uz: "a ___ of news = bitta yangilik." },
          why: { en: "a piece of news (or informally a bit of news).", ru: "a piece of news (разговорное — a bit of news).", uz: "a piece of news (so‘zlashuvda a bit of news)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e8", kind: "fill",
          instr: { en: "Complete with the correct form of broadcast.", ru: "Дополните правильной формой глагола broadcast.", uz: "broadcast fe’lining to‘g‘ri shakli bilan to‘ldiring." },
          prompt: "The final was ___ live on three channels last Sunday.",
          answer: ["broadcast"],
          tr: { ru: "В прошлое воскресенье финал транслировали в прямом эфире на трёх каналах.", uz: "O‘tgan yakshanba final uchta kanalda jonli efirda ko‘rsatildi." },
          hint: { en: "broadcast – broadcast – broadcast.", ru: "broadcast – broadcast – broadcast.", uz: "broadcast – broadcast – broadcast." },
          why: { en: "Passive was + V3, and the V3 of broadcast is broadcast (no -ed).", ru: "Пассив was + V3, а V3 от broadcast — broadcast (без -ed).", uz: "Majhul nisbat was + V3, broadcast ning V3 shakli — broadcast (-ed siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e9", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "source", m: { en: "where information comes from", ru: "откуда берётся информация", uz: "ma’lumot qayerdan olingani" } },
            { en: "reliable", m: { en: "you can trust it", ru: "ему можно доверять", uz: "unga ishonsa bo‘ladi" } },
            { en: "biased", m: { en: "shows only one side", ru: "показывает только одну сторону", uz: "faqat bir tomonni ko‘rsatadi" } },
            { en: "fake news", m: { en: "false stories made to look real", ru: "ложные истории, похожие на правду", uz: "rostga o‘xshatilgan yolg‘on xabarlar" } },
            { en: "report", m: { en: "tell people what has happened", ru: "сообщить людям о случившемся", uz: "odamlarga nima bo‘lganini xabar qilmoq" } },
          ],
          hint: { en: "These are the words you need to check a story.", ru: "Это слова, нужные для проверки новости.", uz: "Bular xabarni tekshirish uchun kerakli so‘zlar." },
          why: { en: "Ask: what is the source? Is it reliable or biased? Do others report it? If not, it may be fake news.", ru: "Спросите: какой источник? Надёжный или предвзятый? Сообщают ли другие? Если нет — возможно, это фейк.", uz: "So‘rang: manba qanaqa? Ishonchlimi yoki bir tomonlamami? Boshqalar xabar beryaptimi? Yo‘q bo‘lsa, bu soxta xabar bo‘lishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Have you heard the news?",
            "The news were on at eight.",
            "The article says that the bridge will close.",
            "I read it in a newspaper.",
            "She told me a very interesting news.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check news + verb, a news, and says / writes.", ru: "Проверьте news + глагол, a news и says / writes.", uz: "news + fe’l, a news va says / writes ni tekshiring." },
          why: {
            en: "1, 3 and 4 are correct. 2: The news was on. 5: some very interesting news / a very interesting piece of news.",
            ru: "Верны 1, 3 и 4. 2: The news was on. 5: some very interesting news / a very interesting piece of news.",
            uz: "1, 3 va 4 to‘g‘ri. 2: The news was on. 5: some very interesting news / a very interesting piece of news.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e11", kind: "fix", instr: FIX,
          sentence: "The news are on at nine o'clock.", at: 2, answer: ["is"],
          hint: { en: "news + singular or plural verb?", ru: "news + глагол в единственном или множественном числе?", uz: "news + birlikdagi yoki ko‘plikdagi fe’l?" },
          why: { en: "news takes a singular verb: The news is on.", ru: "После news — глагол в единственном числе: The news is on.", uz: "news dan keyin fe’l birlikda: The news is on." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e12", kind: "fix", instr: FIX,
          sentence: "The article writes that bread prices will go up.", at: 2, answer: ["says"],
          hint: { en: "A text doesn't write.", ru: "Текст не «пишет».", uz: "Matn «yozmaydi»." },
          why: { en: "An article says; a journalist writes.", ru: "Статья says, а пишет (writes) журналист.", uz: "Maqola says, yozadigan (writes) esa jurnalist." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e13", kind: "order", instr: ORDER_Q,
          words: ["Where", "did", "you", "read", "this", "piece", "of", "news?"],
          extra: ["a"],
          tr: { ru: "Где ты прочитал эту новость?", uz: "Bu yangilikni qayerda o‘qiding?" },
          hint: { en: "Where + did + you + verb…?", ru: "Where + did + you + глагол…?", uz: "Where + did + you + fe’l…?" },
          why: { en: "this piece of news: news needs piece of to be counted.", ru: "this piece of news: чтобы «посчитать» news, нужно piece of.", uz: "this piece of news: news ni sanash uchun piece of kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e14", kind: "listen", instr: LISTEN,
          say: "Before you share a story, check the source. If no reliable newspaper has reported it, it's probably fake news.",
          prompt: "What does the speaker say?",
          options: ["If reliable newspapers don't report a story, it may be false.", "You should share every story quickly.", "Newspapers often publish fake news.", "Social media is always reliable."], answer: 0,
          wrong: { 2: { en: "The speaker says reliable newspapers are the way to check.", ru: "Говорящий, наоборот, советует проверять по надёжным газетам.", uz: "Aksincha, so‘zlovchi ishonchli gazetalar orqali tekshirishni maslahat beradi." } },
          hint: { en: "Listen for If no reliable newspaper…", ru: "Слушайте If no reliable newspaper…", uz: "If no reliable newspaper… ga quloq soling." },
          why: { en: "If no reliable newspaper has reported it, it's probably fake news.", ru: "Если ни одна надёжная газета об этом не сообщила, это, скорее всего, фейк.", uz: "Agar hech bir ishonchli gazeta bu haqda xabar bermagan bo‘lsa, bu katta ehtimol bilan soxta xabar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e15", kind: "listen", instr: LISTEN,
          say: "My sister is an editor at a local newspaper. She decides which stories go on the front page and checks every headline.",
          prompt: "What is one part of the sister's job?",
          options: ["She chooses the stories for the front page.", "She takes photos of the city.", "She reads the news on TV.", "She sells the newspaper."], answer: 0,
          hint: { en: "She decides which stories…", ru: "She decides which stories… — она решает, какие материалы…", uz: "She decides which stories… — u qaysi xabarlarni… hal qiladi" },
          why: { en: "An editor decides what is published: which stories go on the front page.", ru: "Редактор решает, что публиковать: какие материалы идут на первую полосу.", uz: "Muharrir nima chop etilishini hal qiladi: qaysi xabarlar birinchi sahifaga chiqishini." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-media-words-e16", kind: "dict", instr: DICT,
          say: "The news is reported on every channel.",
          answer: ["The news is reported on every channel."],
          hint: { en: "Seven words. news + is.", ru: "Семь слов. news + is.", uz: "Yettita so‘z. news + is." },
          why: { en: "news + is; report on a channel; every + singular noun.", ru: "news + is; on a channel; every + существительное в единственном числе.", uz: "news + is; on a channel; every + birlikdagi ot." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are Tom. Your friend Olga wants to share a surprising story. Read Tom's lines aloud and help her check it. Then do it again with a story you have seen online.",
          ru: "Ролевая игра: вы — Том. Ваша подруга Ольга хочет поделиться удивительной новостью. Прочитайте вслух реплики Тома и помогите ей её проверить. Затем повторите с новостью, которую вы сами видели в интернете.",
          uz: "Rolli o‘yin: siz Tomsiz. Dugonangiz Olga hayratlanarli xabarni ulashmoqchi. Tomning gaplarini ovoz chiqarib o‘qing va unga xabarni tekshirishda yordam bering. Keyin internetda o‘zingiz ko‘rgan xabar bilan takrorlang.",
        },
        lines: [
          { who: "Olga", voice: "f", text: "Have you heard the news? Schools are closing for a month!", tr: { ru: "Ты слышал новость? Школы закрываются на месяц!", uz: "Yangilikni eshitdingmi? Maktablar bir oyga yopilarkan!" } },
          { who: "Tom", voice: "m", text: "Really? Where did you read that?", tr: { ru: "Правда? Где ты это прочитала?", uz: "Rostdanmi? Buni qayerda o‘qiding?" } },
          { who: "Olga", voice: "f", text: "A friend sent me a screenshot.", tr: { ru: "Подруга прислала мне скриншот.", uz: "Bir dugonam skrinshot yubordi." } },
          { who: "Tom", voice: "m", text: "A screenshot isn't a reliable source. Let's check a news website.", tr: { ru: "Скриншот — не надёжный источник. Давай проверим на новостном сайте.", uz: "Skrinshot ishonchli manba emas. Keling, yangiliklar saytidan tekshiramiz." } },
          { who: "Olga", voice: "f", text: "OK… I can't find it anywhere.", tr: { ru: "Ладно… Нигде не могу найти.", uz: "Mayli… Hech qayerdan topolmayapman." } },
          { who: "Tom", voice: "m", text: "Then it's probably fake news. Let's not share it.", tr: { ru: "Значит, скорее всего, это фейк. Давай не будем это распространять.", uz: "Demak, bu katta ehtimol bilan soxta xabar. Keling, uni ulashmaylik." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short text (100–130 words) for an online forum: “Where do you get your news?” Say which sources you use (TV channels, newspapers, websites, social media), which ones you think are reliable and why, and what you do when you think a story might be fake.",
          ru: "Напишите короткий текст (100–130 слов) для интернет-форума на тему «Откуда вы узнаёте новости?». Расскажите, какими источниками вы пользуетесь (телеканалы, газеты, сайты, соцсети), какие из них вы считаете надёжными и почему, и что вы делаете, если подозреваете, что новость фейковая.",
          uz: "Internet-forum uchun «Yangiliklarni qayerdan bilasiz?» mavzusida qisqa matn yozing (100–130 so‘z). Qaysi manbalardan foydalanishingiz (telekanallar, gazetalar, saytlar, ijtimoiy tarmoqlar), ulardan qaysilarini ishonchli deb bilishingiz va nima uchun, hamda xabar soxta bo‘lishi mumkin deb o‘ylasangiz nima qilishingizni yozing.",
        },
        tips: [
          { en: "Use news correctly: the news is, a piece of news, some news.", ru: "Употребляйте news правильно: the news is, a piece of news, some news.", uz: "news ni to‘g‘ri ishlating: the news is, a piece of news, some news." },
          { en: "Use at least six words from the lesson: source, reliable, biased, headline, article, channel, report, fake news…", ru: "Используйте минимум шесть слов из урока: source, reliable, biased, headline, article, channel, report, fake news…", uz: "Darsdagi kamida oltita so‘zni ishlating: source, reliable, biased, headline, article, channel, report, fake news…" },
          { en: "Check prepositions: on TV, on the radio, in a newspaper, on a website.", ru: "Проверьте предлоги: on TV, on the radio, in a newspaper, on a website.", uz: "Predloglarni tekshiring: on TV, on the radio, in a newspaper, on a website." },
        ],
        model: "I get most of my news from my phone. I follow two Telegram channels and I sometimes watch the evening news on TV with my parents. My grandfather still reads a newspaper every day, and he often tells me about an interesting article over dinner.\n\nI think the most reliable sources are big news websites and TV channels, because they have real reporters and editors who check the facts. Social media is fast, but a lot of it is biased or simply fake news.\n\nWhen I see a surprising headline, I don't share it straight away. First I look for the source. Then I check if two or three other reliable websites have reported the same story. If they haven't, I don't believe it.",
        modelTr: {
          ru: "Большую часть новостей я узнаю из телефона. Я подписан на два Телеграм-канала и иногда смотрю вечерние новости по телевизору с родителями. Мой дедушка до сих пор каждый день читает газету и часто за ужином рассказывает мне об интересной статье. Я думаю, что самые надёжные источники — крупные новостные сайты и телеканалы, потому что там работают настоящие репортёры и редакторы, которые проверяют факты. Соцсети быстрые, но многое там предвзято или просто фейк. Когда я вижу удивительный заголовок, я не делюсь им сразу. Сначала я ищу источник. Потом проверяю, сообщили ли о том же два-три других надёжных сайта. Если нет, я этому не верю.",
          uz: "Yangiliklarning ko‘pini telefonimdan bilaman. Ikkita Telegram kanalga obunaman va ba’zan ota-onam bilan televizorda kechki yangiliklarni ko‘raman. Bobom hali ham har kuni gazeta o‘qiydi va kechki ovqat paytida ko‘pincha qiziqarli maqola haqida gapirib beradi. Menimcha, eng ishonchli manbalar — yirik yangilik saytlari va telekanallar, chunki ularda faktlarni tekshiradigan haqiqiy muxbirlar va muharrirlar ishlaydi. Ijtimoiy tarmoqlar tez, lekin u yerdagi ko‘p narsa bir tomonlama yoki shunchaki soxta xabar. Hayratlanarli sarlavhani ko‘rsam, uni darhol ulashmayman. Avval manbasini qidiraman. Keyin yana ikki-uchta ishonchli sayt xuddi shu xabarni berganini tekshiraman. Agar bermagan bo‘lsa, unga ishonmayman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-media-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Have you heard? I've got ___ about the exam results.",
        options: ["some news", "a news", "news are"], answer: 0,
        hint: { en: "news is uncountable.", ru: "news — неисчисляемое.", uz: "news sanalmaydi." },
        why: { en: "some news (no a).", ru: "some news (без a).", uz: "some news (a siz)." },
      },
      {
        id: "b1-media-words-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "This newspaper is a ___ source: its journalists always check the facts.",
        answer: ["reliable", "trustworthy"],
        tr: { ru: "Эта газета — надёжный источник: её журналисты всегда проверяют факты.", uz: "Bu gazeta ishonchli manba: uning jurnalistlari doim faktlarni tekshiradi." },
        hint: { en: "You can trust it.", ru: "Ему можно доверять.", uz: "Unga ishonsa bo‘ladi." },
        why: { en: "reliable = you can trust it.", ru: "reliable — надёжный.", uz: "reliable — ishonchli." },
      },
      {
        id: "b1-media-words-q3", kind: "fix", instr: FIX,
        sentence: "I read an interesting interview in a fashion journal.", at: 8, answer: ["magazine"],
        hint: { en: "Look for the false friend.", ru: "Найдите ложного друга переводчика.", uz: "Soxta do‘stni toping." },
        why: { en: "«журнал» / «jurnal» with photos and interviews = magazine.", ru: "«Журнал» с фото и интервью = magazine.", uz: "Rasm va intervyuli «jurnal» = magazine." },
      },
      {
        id: "b1-media-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "Who decides which stories go into a newspaper?",
        options: ["the editor", "the reader", "the influencer", "the follower"], answer: 0,
        hint: { en: "This person also corrects the texts.", ru: "Этот человек ещё и правит тексты.", uz: "Bu odam matnlarni ham tahrirlaydi." },
        why: { en: "The editor decides what is published.", ru: "Редактор решает, что будет опубликовано.", uz: "Nima chop etilishini muharrir hal qiladi." },
      },
      {
        id: "b1-media-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "A story that is invented and spread to trick people is…",
        options: ["fake news.", "a headline.", "a broadcast.", "the press."], answer: 0,
        hint: { en: "fake = not real.", ru: "fake — ненастоящий.", uz: "fake — soxta." },
        why: { en: "fake news = false stories that look real.", ru: "fake news — ложные новости, похожие на настоящие.", uz: "fake news — haqiqiyga o‘xshagan yolg‘on xabarlar." },
      },
    ],
  },
  {
    id: "b1-online-listen", level: "b1", unit: "b1-u13", title: "Listening: a podcast",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to follow a podcast with two hosts and a guest, catch numbers and research results, hear the difference between facts and opinions, and understand practical advice about digital habits.",
      ru: "Вы научитесь понимать подкаст с двумя ведущими и гостем, улавливать числа и результаты исследований, слышать разницу между фактами и мнениями и понимать практические советы о цифровых привычках.",
      uz: "Siz ikki boshlovchi va mehmon ishtirokidagi podkastni tushunishni, raqamlar va tadqiqot natijalarini ilg‘ashni, faktlar va fikrlar o‘rtasidagi farqni eshitishni hamda raqamli odatlar haqidagi amaliy maslahatlarni tushunishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen to a podcast", ru: "Как слушать подкаст", uz: "Podkastni qanday tinglash kerak" },
        body: {
          en: "Podcasts are informal and people speak quite fast, but they follow a pattern. At the start the hosts say the name of the show, the topic and who the guest is: listen carefully here, because it tells you what to expect. Then the hosts ask questions and the guest, an expert, gives information and advice. Listen for numbers (five hours, ninety times, six hundred students) and for signposts that show a list: First… Second… And third… You don't need every word: if you miss something, keep listening, because speakers often repeat or explain the important points.",
          ru: "Подкасты неформальны, и люди говорят довольно быстро, но у них есть схема. В начале ведущие называют передачу, тему и гостя: здесь слушайте внимательно, это подскажет, чего ожидать. Потом ведущие задают вопросы, а гость-эксперт даёт информацию и советы. Слушайте числа (five hours, ninety times, six hundred students) и слова-указатели, которые показывают список: First… Second… And third… Не нужно понимать каждое слово: если что-то пропустили, слушайте дальше — важные мысли часто повторяют или объясняют.",
          uz: "Podkastlar norasmiy bo‘ladi va odamlar ancha tez gapiradi, lekin ularning o‘z tuzilishi bor. Boshida boshlovchilar ko‘rsatuv nomini, mavzuni va mehmonni aytadi: bu yerda diqqat bilan tinglang, chunki bu nimani kutish kerakligini ko‘rsatadi. Keyin boshlovchilar savol beradi, mehmon — mutaxassis esa ma’lumot va maslahat beradi. Raqamlarga (five hours, ninety times, six hundred students) va ro‘yxatni bildiradigan ko‘rsatkich so‘zlarga quloq soling: First… Second… And third… Har bir so‘zni tushunish shart emas: biror narsani o‘tkazib yuborsangiz, tinglashda davom eting, chunki muhim fikrlar ko‘pincha takrorlanadi yoki tushuntiriladi.",
        },
        rules: [
          {
            en: "Before: read the title and the questions, and guess what you will hear.",
            ru: "До прослушивания: прочитайте название и вопросы и предположите, что услышите.",
            uz: "Tinglashdan oldin: sarlavha va savollarni o‘qing, nima eshitishingizni taxmin qiling.",
          },
          {
            en: "While: note numbers and lists. Hosts ask, the guest explains.",
            ru: "Во время: записывайте числа и списки. Ведущие спрашивают, гость объясняет.",
            uz: "Tinglash paytida: raqamlar va ro‘yxatlarni yozib oling. Boshlovchilar so‘raydi, mehmon tushuntiradi.",
          },
          {
            en: "Numbers: just over five = a bit more than five · about ninety = around ninety · more than half = over 50%",
            ru: "Числа: just over five = чуть больше пяти · about ninety = около девяноста · more than half = больше половины",
            uz: "Raqamlar: just over five = beshdan biroz ko‘p · about ninety = to‘qson atrofida · more than half = yarmidan ko‘pi",
          },
        ],
        pattern: "intro (show · topic · guest) → questions → facts + opinions → advice: First… Second… Third…",
      },
      {
        t: "explain",
        head: { en: "Facts or opinions?", ru: "Факты или мнения?", uz: "Faktlarmi yoki fikrlarmi?" },
        body: {
          en: "A fact is something you can check: a number, a date, a research result. An opinion is what one person thinks or feels; other people can disagree. In a podcast both are mixed together, so listen for signal words. Facts often come with our study found, on average, research shows and exact numbers. Opinions often start with I think, in my opinion, personally, I reckon, it seems to me, or use strong adjectives like crazy, brilliant, the hardest. Be careful: an expert can also give an opinion, and a number doesn't always make a sentence a fact (“Ninety times! That's crazy” is an opinion about a fact).",
          ru: "Факт — это то, что можно проверить: число, дата, результат исследования. Мнение — это то, что думает или чувствует один человек; другие могут не согласиться. В подкасте они перемешаны, поэтому слушайте слова-сигналы. Факты часто идут с our study found, on average, research shows и точными числами. Мнения часто начинаются с I think, in my opinion, personally, I reckon, it seems to me или содержат сильные прилагательные: crazy, brilliant, the hardest. Осторожно: эксперт тоже может высказать мнение, и число не всегда делает предложение фактом («Ninety times! That's crazy» — мнение о факте).",
          uz: "Fakt — tekshirsa bo‘ladigan narsa: raqam, sana, tadqiqot natijasi. Fikr — bir odamning o‘ylagani yoki his qilgani; boshqalar unga qo‘shilmasligi mumkin. Podkastda ular aralash keladi, shuning uchun signal so‘zlarga quloq soling. Faktlar ko‘pincha our study found, on average, research shows va aniq raqamlar bilan keladi. Fikrlar ko‘pincha I think, in my opinion, personally, I reckon, it seems to me bilan boshlanadi yoki crazy, brilliant, the hardest kabi kuchli sifatlarni o‘z ichiga oladi. Ehtiyot bo‘ling: mutaxassis ham fikr bildirishi mumkin, raqam esa har doim ham gapni fakt qilmaydi («Ninety times! That's crazy» — fakt haqidagi fikr).",
        },
        rules: [
          {
            en: "Fact signals: our study found… · on average… · research shows… · more than half of… · exact numbers",
            ru: "Сигналы факта: our study found… (наше исследование показало) · on average… (в среднем) · research shows… · more than half of… · точные числа",
            uz: "Fakt signallari: our study found… (tadqiqotimiz ko‘rsatdi) · on average… (o‘rtacha) · research shows… · more than half of… · aniq raqamlar",
          },
          {
            en: "Opinion signals: I think… · In my opinion… · Personally,… · I reckon… · It seems to me… · strong adjectives",
            ru: "Сигналы мнения: I think… · In my opinion… · Personally,… (лично я) · I reckon… (по-моему, разг.) · It seems to me… · сильные прилагательные",
            uz: "Fikr signallari: I think… · In my opinion… · Personally,… (shaxsan men) · I reckon… (menimcha, so‘zl.) · It seems to me… · kuchli sifatlar",
          },
          {
            en: "Say In my opinion (not «On my opinion», not «According to me») and I agree (not «I am agree»).",
            ru: "Говорите In my opinion (а не «On my opinion» и не «According to me») и I agree (а не «I am agree»).",
            uz: "In my opinion deng («On my opinion» yoki «According to me» emas) va I agree deng («I am agree» emas).",
          },
        ],
        pattern: "fact = can be checked · opinion = I think / in my opinion / personally",
      },
      {
        t: "listen", title: "Switched On: our digital habits",
        intro: {
          en: "Sara and Aziz present Switched On, a podcast about life online. Today their guest is Dr Dilnoza Karimova, a psychologist. Listen for numbers from her research, for opinions, and for her three tips. (The podcast, the guest and her figures are invented for this lesson.)",
          ru: "Сара и Азиз ведут подкаст Switched On о жизни в интернете. Сегодня у них в гостях психолог Дильноза Каримова. Слушайте числа из её исследования, мнения и три её совета. (Подкаст, гостья и её цифры придуманы для этого урока.)",
          uz: "Sara va Aziz internetdagi hayot haqidagi Switched On podkastini olib borishadi. Bugun ularning mehmoni — psixolog Dilnoza Karimova. Uning tadqiqotidagi raqamlarga, fikrlarga va uchta maslahatiga quloq soling. (Podkast, mehmon va uning raqamlari shu dars uchun o‘ylab topilgan.)",
        },
        lines: [
          { who: "Sara", voice: "f", text: "Hello and welcome to Switched On, the podcast about life online. I'm Sara.", tr: { ru: "Здравствуйте и добро пожаловать в Switched On — подкаст о жизни в интернете. Я Сара.", uz: "Salom, internetdagi hayot haqidagi Switched On podkastiga xush kelibsiz. Men Saraman." } },
          { who: "Aziz", voice: "m", text: "And I'm Aziz. Today we're talking about our digital habits. Sara, be honest: how many times did you check your phone this morning?", tr: { ru: "А я Азиз. Сегодня мы говорим о наших цифровых привычках. Сара, честно: сколько раз ты проверила телефон сегодня утром?", uz: "Men esa Azizman. Bugun raqamli odatlarimiz haqida gaplashamiz. Sara, rostini ayt: bugun ertalab telefoningni necha marta tekshirding?" } },
          { who: "Sara", voice: "f", text: "Er… I'd rather not say! Our guest today is Dr Dilnoza Karimova, a psychologist who studies how young people use technology. Welcome, Dilnoza.", tr: { ru: "Э-э… лучше промолчу! Наш гость сегодня — доктор Дильноза Каримова, психолог, которая изучает, как молодёжь пользуется технологиями. Добро пожаловать, Дильноза.", uz: "E-e… aytmay qo‘ya qolay! Bugungi mehmonimiz — yoshlar texnologiyadan qanday foydalanishini o‘rganadigan psixolog, doktor Dilnoza Karimova. Xush kelibsiz, Dilnoza." } },
          { who: "Dilnoza", voice: "f2", text: "Thank you. It's great to be here.", tr: { ru: "Спасибо. Рада быть здесь.", uz: "Rahmat. Bu yerda bo‘lganimdan xursandman." } },
          { who: "Aziz", voice: "m", text: "So, Dilnoza, how much time do young people really spend on their phones?", tr: { ru: "Итак, Дильноза, сколько времени молодые люди на самом деле проводят в телефонах?", uz: "Xo‘sh, Dilnoza, yoshlar aslida telefonlarida qancha vaqt o‘tkazishadi?" } },
          { who: "Dilnoza", voice: "f2", text: "Last year our team asked six hundred students in Tashkent to share the screen time data from their phones. The average was just over five hours a day. And they picked up their phones about ninety times a day.", tr: { ru: "В прошлом году наша команда попросила шестьсот студентов в Ташкенте поделиться данными об экранном времени со своих телефонов. В среднем получилось чуть больше пяти часов в день. И брали они телефон в руки примерно девяносто раз в день.", uz: "O‘tgan yili jamoamiz Toshkentdagi olti yuz nafar talabadan telefonlaridagi ekran vaqti ma’lumotlarini berishni so‘radi. O‘rtacha ko‘rsatkich kuniga besh soatdan biroz ko‘p chiqdi. Ular telefonni kuniga taxminan to‘qson marta qo‘lga olishgan." } },
          { who: "Sara", voice: "f", text: "Ninety times! That's crazy. Personally, I think phones are designed to keep us looking at them.", tr: { ru: "Девяносто раз! Это безумие. Лично я думаю, что телефоны специально сделаны так, чтобы мы не отрывались от них.", uz: "To‘qson marta! Bu aqldan ozish. Shaxsan men telefonlar bizni o‘ziga tikilib turishga majbur qilish uchun yaratilgan deb o‘ylayman." } },
          { who: "Dilnoza", voice: "f2", text: "Well, in my opinion that's partly true. Many apps use notifications, likes and endless scrolling to keep you there. But it's also about habit. In our study, more than half of the students checked their phone in the first ten minutes after waking up.", tr: { ru: "Ну, по-моему, это отчасти правда. Многие приложения используют уведомления, лайки и бесконечную ленту, чтобы удержать вас. Но дело ещё и в привычке. В нашем исследовании больше половины студентов проверяли телефон в первые десять минут после пробуждения.", uz: "Menimcha, bu qisman to‘g‘ri. Ko‘p ilovalar sizni ushlab turish uchun bildirishnomalar, layklar va cheksiz lentadan foydalanadi. Lekin gap odatda ham. Tadqiqotimizda talabalarning yarmidan ko‘pi uyg‘onganidan keyingi dastlabki o‘n daqiqada telefonini tekshirgan." } },
          { who: "Aziz", voice: "m", text: "Guilty! So is all this screen time bad for us?", tr: { ru: "Виноват, это про меня! Так всё это экранное время вредно для нас?", uz: "Aybdorman, bu men haqimda! Xo‘sh, bu ekran vaqtining hammasi bizga zararlimi?" } },
          { who: "Dilnoza", voice: "f2", text: "Not all of it. Chatting with family or learning a language can be really positive. The real problem is sleep. Students who used their phones in bed slept, on average, forty minutes less than students who didn't.", tr: { ru: "Не всё. Общение с семьёй или изучение языка может быть очень полезным. Настоящая проблема — сон. Студенты, которые пользовались телефоном в постели, спали в среднем на сорок минут меньше, чем те, кто этого не делал.", uz: "Hammasi emas. Oila bilan yozishish yoki til o‘rganish juda foydali bo‘lishi mumkin. Asl muammo — uyqu. To‘shakda telefondan foydalangan talabalar foydalanmaganlarga qaraganda o‘rtacha qirq daqiqa kam uxlagan." } },
          { who: "Sara", voice: "f", text: "Forty minutes every night. That adds up.", tr: { ru: "Сорок минут каждую ночь. Это набегает.", uz: "Har kecha qirq daqiqa. Bu yig‘ilib qoladi." } },
          { who: "Dilnoza", voice: "f2", text: "Exactly. That's about four and a half hours a week.", tr: { ru: "Именно. Это примерно четыре с половиной часа в неделю.", uz: "Aynan. Bu haftasiga taxminan to‘rt yarim soat." } },
          { who: "Aziz", voice: "m", text: "So what do you suggest?", tr: { ru: "Так что вы советуете?", uz: "Xo‘sh, nima maslahat berasiz?" } },
          { who: "Dilnoza", voice: "f2", text: "Three simple things. First, turn off all notifications except messages from real people. Second, leave your phone outside the bedroom at night and buy a cheap alarm clock. And third, try one phone-free hour every day, for example during dinner.", tr: { ru: "Три простые вещи. Во-первых, выключите все уведомления, кроме сообщений от реальных людей. Во-вторых, на ночь оставляйте телефон за дверью спальни и купите дешёвый будильник. И в-третьих, попробуйте каждый день один час без телефона, например во время ужина.", uz: "Uchta oddiy narsa. Birinchidan, haqiqiy odamlardan keladigan xabarlardan boshqa barcha bildirishnomalarni o‘chiring. Ikkinchidan, kechasi telefonni yotoqxonadan tashqarida qoldiring va arzon budilnik sotib oling. Uchinchidan, har kuni bir soatni telefonsiz o‘tkazib ko‘ring, masalan, kechki ovqat paytida." } },
          { who: "Sara", voice: "f", text: "I think the phone-free dinner is the hardest one!", tr: { ru: "Мне кажется, ужин без телефона — самое трудное!", uz: "Menimcha, telefonsiz kechki ovqat eng qiyini!" } },
          { who: "Aziz", voice: "m", text: "I reckon the alarm clock idea is brilliant. I'm going to try it tonight.", tr: { ru: "А по-моему, идея с будильником — гениальная. Попробую сегодня же вечером.", uz: "Menimcha, budilnik g‘oyasi ajoyib. Bugun kechqurunoq sinab ko‘raman." } },
          { who: "Sara", voice: "f", text: "Dilnoza, thank you so much. Listeners, send us a message about your digital habits, and see you next week on Switched On.", tr: { ru: "Дильноза, большое спасибо. Дорогие слушатели, пишите нам о своих цифровых привычках — и до встречи через неделю в Switched On.", uz: "Dilnoza, katta rahmat. Aziz tinglovchilar, raqamli odatlaringiz haqida bizga yozing va keyingi hafta Switched On da ko‘rishguncha." } },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Our guest today is Dr Dilnoza Karimova, a psychologist.", tr: { ru: "Наш гость сегодня — доктор Дильноза Каримова, психолог.", uz: "Bugungi mehmonimiz — psixolog, doktor Dilnoza Karimova." }, hl: "Our guest today is" },
          {
            en: "The average was just over five hours a day.", tr: { ru: "В среднем получилось чуть больше пяти часов в день.", uz: "O‘rtacha ko‘rsatkich kuniga besh soatdan biroz ko‘p edi." }, hl: "just over five hours",
            note: {
              en: "A fact: it comes from research and can be checked.",
              ru: "Факт: взят из исследования, его можно проверить.",
              uz: "Fakt: tadqiqotdan olingan, uni tekshirish mumkin.",
            },
          },
          { en: "They picked up their phones about ninety times a day.", tr: { ru: "Они брали телефон в руки примерно девяносто раз в день.", uz: "Ular telefonni kuniga taxminan to‘qson marta qo‘lga olishgan." }, hl: "picked up" },
          {
            en: "Personally, I think phones are designed to keep us looking at them.", tr: { ru: "Лично я думаю, что телефоны специально сделаны так, чтобы мы не отрывались от них.", uz: "Shaxsan men telefonlar bizni o‘ziga tikilib turishga majbur qilish uchun yaratilgan deb o‘ylayman." }, hl: "Personally, I think",
            note: {
              en: "An opinion: Sara's personal view. Other people may disagree.",
              ru: "Мнение: личная точка зрения Сары. Другие могут не согласиться.",
              uz: "Fikr: Saraning shaxsiy qarashi. Boshqalar qo‘shilmasligi mumkin.",
            },
          },
          { en: "In my opinion, that's partly true.", tr: { ru: "По-моему, это отчасти правда.", uz: "Menimcha, bu qisman to‘g‘ri." }, hl: "In my opinion" },
          { en: "More than half of the students checked their phone in the first ten minutes after waking up.", tr: { ru: "Больше половины студентов проверяли телефон в первые десять минут после пробуждения.", uz: "Talabalarning yarmidan ko‘pi uyg‘ongach dastlabki o‘n daqiqada telefonini tekshirgan." }, hl: "More than half of" },
          { en: "Students who used their phones in bed slept, on average, forty minutes less.", tr: { ru: "Студенты, которые пользовались телефоном в постели, спали в среднем на сорок минут меньше.", uz: "To‘shakda telefondan foydalangan talabalar o‘rtacha qirq daqiqa kam uxlagan." }, hl: "on average" },
          { en: "Forty minutes every night. That adds up.", tr: { ru: "Сорок минут каждую ночь. Это набегает.", uz: "Har kecha qirq daqiqa. Bu yig‘ilib qoladi." }, hl: "adds up" },
          { en: "Turn off all notifications except messages from real people.", tr: { ru: "Выключите все уведомления, кроме сообщений от реальных людей.", uz: "Haqiqiy odamlardan keladigan xabarlardan boshqa barcha bildirishnomalarni o‘chiring." }, hl: "except" },
          { en: "I reckon the alarm clock idea is brilliant.", tr: { ru: "По-моему, идея с будильником — гениальная.", uz: "Menimcha, budilnik g‘oyasi ajoyib." }, hl: "I reckon" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "habit", ipa: "/ˈhæb.ɪt/", pos: "noun",
            def: { en: "something you do often, usually without thinking about it", ru: "то, что вы делаете часто, обычно не задумываясь; привычка", uz: "ko‘pincha o‘ylamasdan tez-tez qiladigan ishingiz; odat" },
            tr: { ru: "привычка", uz: "odat" },
            ex: "Checking my phone in bed is a bad habit.", exTr: { ru: "Проверять телефон в постели — плохая привычка.", uz: "To‘shakda telefonni tekshirish — yomon odat." },
          },
          {
            w: "psychologist", ipa: "/saɪˈkɒl.ə.dʒɪst/", pos: "noun",
            def: { en: "a scientist who studies how people think, feel and behave", ru: "учёный, который изучает, как люди думают, чувствуют и ведут себя; психолог", uz: "odamlar qanday o‘ylashi, his qilishi va o‘zini tutishini o‘rganadigan olim; psixolog" },
            tr: { ru: "психолог", uz: "psixolog" },
            ex: "The p in psychologist is silent.", exTr: { ru: "Буква p в слове psychologist не произносится.", uz: "psychologist so‘zidagi p harfi o‘qilmaydi." },
          },
          {
            w: "study", ipa: "/ˈstʌd.i/", pos: "noun",
            def: { en: "a piece of research that looks at a subject in detail", ru: "исследование, в котором подробно изучают какую-то тему", uz: "biror mavzuni batafsil o‘rganadigan tadqiqot" },
            tr: { ru: "исследование", uz: "tadqiqot" },
            ex: "A new study shows that teenagers need nine hours of sleep.", exTr: { ru: "Новое исследование показывает, что подросткам нужно девять часов сна.", uz: "Yangi tadqiqot o‘smirlarga to‘qqiz soat uyqu kerakligini ko‘rsatmoqda." },
          },
          {
            w: "on average", ipa: "/ɒn ˈæv.ər.ɪdʒ/", pos: "phrase",
            def: { en: "usually; when you add all the numbers and find the middle amount", ru: "в среднем; если сложить все числа и найти среднее значение", uz: "o‘rtacha; barcha raqamlarni qo‘shib, o‘rtacha miqdorni topganda" },
            tr: { ru: "в среднем", uz: "o‘rtacha" },
            ex: "On average, I sleep seven hours a night.", exTr: { ru: "В среднем я сплю семь часов за ночь.", uz: "O‘rtacha kechasi yetti soat uxlayman." },
          },
          {
            w: "pick up", ipa: "/ˌpɪk ˈʌp/", pos: "phrasal verb",
            def: { en: "to take something in your hand and lift it", ru: "взять что-то в руки, поднять", uz: "biror narsani qo‘lga olmoq, ko‘tarmoq" },
            tr: { ru: "брать в руки", uz: "qo‘lga olmoq" },
            ex: "He picks up his phone every time it beeps.", exTr: { ru: "Он берёт телефон в руки каждый раз, когда тот пищит.", uz: "Telefon har jiringlaganda u uni qo‘liga oladi." },
          },
          {
            w: "partly", ipa: "/ˈpɑːt.li/", pos: "adverb",
            def: { en: "not completely; in some ways", ru: "не полностью; в какой-то мере, отчасти", uz: "to‘liq emas; qisman" },
            tr: { ru: "отчасти", uz: "qisman" },
            ex: "The test was hard, partly because I was tired.", exTr: { ru: "Тест был трудным, отчасти потому что я устал.", uz: "Test qiyin bo‘ldi, qisman charchaganim uchun." },
          },
          {
            w: "endless", ipa: "/ˈend.ləs/", pos: "adjective",
            def: { en: "seeming to have no end", ru: "кажущийся бесконечным", uz: "oxiri yo‘qdek tuyuladigan; cheksiz" },
            tr: { ru: "бесконечный", uz: "cheksiz" },
            ex: "The endless videos make it hard to stop.", exTr: { ru: "Из-за бесконечных видео трудно остановиться.", uz: "Cheksiz videolar sabab to‘xtash qiyin." },
          },
          {
            w: "add up", ipa: "/ˌæd ˈʌp/", pos: "phrasal verb",
            def: { en: "(of small amounts) to become a large amount over time", ru: "(о небольших количествах) со временем складываться в большое; набегать", uz: "(kichik miqdorlar haqida) vaqt o‘tib katta miqdorga aylanmoq; yig‘ilmoq" },
            tr: { ru: "набегать, складываться", uz: "yig‘ilib qolmoq" },
            ex: "Ten minutes a day doesn't sound much, but it adds up.", exTr: { ru: "Десять минут в день — вроде немного, но это набегает.", uz: "Kuniga o‘n daqiqa ko‘p emasdek, lekin u yig‘ilib qoladi." },
          },
          {
            w: "except", ipa: "/ɪkˈsept/", pos: "preposition",
            def: { en: "not including; but not", ru: "не включая; кроме", uz: "qo‘shmaganda; ...dan tashqari" },
            tr: { ru: "кроме", uz: "...dan tashqari" },
            ex: "I've turned off everything except my alarm.", exTr: { ru: "Я выключил всё, кроме будильника.", uz: "Budilnikdan tashqari hammasini o‘chirib qo‘ydim." },
          },
          {
            w: "reckon", ipa: "/ˈrek.ən/", pos: "verb (informal)",
            def: { en: "to think or believe (informal)", ru: "думать, считать (разговорное)", uz: "o‘ylamoq, hisoblamoq (so‘zlashuv)" },
            tr: { ru: "считать, полагать", uz: "o‘ylamoq, hisoblamoq" },
            ex: "I reckon it's going to rain later.", exTr: { ru: "По-моему, позже пойдёт дождь.", uz: "Menimcha, keyinroq yomg‘ir yog‘adi." },
          },
          {
            w: "alarm clock", ipa: "/əˈlɑːm ˌklɒk/", pos: "noun",
            def: { en: "a clock that makes a noise to wake you up", ru: "часы, которые звонят, чтобы вас разбудить; будильник", uz: "sizni uyg‘otish uchun jiringlaydigan soat; budilnik" },
            tr: { ru: "будильник", uz: "budilnik" },
            ex: "I set my alarm clock for half past six.", exTr: { ru: "Я поставил будильник на половину седьмого.", uz: "Budilnikni oltiyu o‘ttizga qo‘ydim." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "According to me, phones are too addictive.", right: "In my opinion, phones are too addictive.",
            why: {
              en: "according to is for other people and sources (according to the study). For yourself say in my opinion or I think.",
              ru: "according to — о других людях и источниках (according to the study). О себе говорите in my opinion или I think.",
              uz: "according to boshqa odamlar va manbalar uchun (according to the study). O‘zingiz haqingizda in my opinion yoki I think deng.",
            },
          },
          {
            wrong: "On my opinion, the tips are useful.", right: "In my opinion, the tips are useful.",
            why: {
              en: "The preposition is in: in my opinion. Russian «по моему мнению» and Uzbek «mening fikrimcha» don't help here.",
              ru: "Предлог — in: in my opinion. Русское «по моему мнению» здесь не подсказка.",
              uz: "Predlog — in: in my opinion. O‘zbekcha «mening fikrimcha» bu yerda yordam bermaydi.",
            },
          },
          {
            wrong: "I am agree with Dilnoza.", right: "I agree with Dilnoza.",
            why: {
              en: "agree is a verb, not an adjective, so don't use am. Negative: I don't agree.",
              ru: "agree — глагол, а не прилагательное, поэтому am не нужен. Отрицание: I don't agree.",
              uz: "agree — sifat emas, fe’l, shuning uchun am kerak emas. Inkori: I don't agree.",
            },
          },
          {
            wrong: "They check their phones ninety times in day.", right: "They check their phones ninety times a day.",
            why: {
              en: "For frequency use a: three times a day, twice a week, once a month.",
              ru: "Для частоты используйте a: three times a day, twice a week, once a month.",
              uz: "Takrorlanish uchun a ishlatiladi: three times a day, twice a week, once a month.",
            },
          },
          {
            wrong: "In my opinion, I think the alarm clock idea is brilliant.", right: "I think the alarm clock idea is brilliant.",
            why: {
              en: "In my opinion and I think mean the same. Use one of them, not both.",
              ru: "In my opinion и I think значат одно и то же. Используйте одно, а не оба.",
              uz: "In my opinion va I think bir xil ma’noni bildiradi. Ikkalasini emas, bittasini ishlating.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e1", kind: "listen", instr: LISTEN,
          say: "Our guest today is Dr Dilnoza Karimova, a psychologist who studies how young people use technology.",
          prompt: "Who is Dilnoza Karimova?",
          options: ["a scientist who studies young people and technology", "a podcast host", "a student from Tashkent", "a doctor who treats eye problems"], answer: 0,
          wrong: { 3: { en: "Dr here means she has a doctorate in psychology, not that she is a medical doctor.", ru: "Dr здесь означает учёную степень по психологии, а не то, что она врач.", uz: "Bu yerda Dr — psixologiya bo‘yicha ilmiy daraja, u shifokor degani emas." } },
          hint: { en: "Listen for a psychologist who…", ru: "Слушайте a psychologist who…", uz: "a psychologist who… ga quloq soling." },
          why: { en: "She is a psychologist who studies how young people use technology.", ru: "Она психолог, изучающий, как молодёжь пользуется технологиями.", uz: "U yoshlar texnologiyadan qanday foydalanishini o‘rganadigan psixolog." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e2", kind: "listen", instr: LISTEN,
          say: "Last year our team asked six hundred students in Tashkent to share the screen time data from their phones. The average was just over five hours a day.",
          prompt: "How much screen time did the students have on average?",
          options: ["a little more than five hours a day", "exactly six hours a day", "a little less than five hours a day", "six hundred minutes a day"], answer: 0,
          wrong: { 2: { en: "just over = a little MORE than.", ru: "just over = чуть БОЛЬШЕ.", uz: "just over = biroz KO‘P." } },
          hint: { en: "just over five = ?", ru: "just over five = ?", uz: "just over five = ?" },
          why: { en: "just over five hours = a little more than five hours. 600 is the number of students.", ru: "just over five hours — чуть больше пяти часов. 600 — это число студентов.", uz: "just over five hours — besh soatdan biroz ko‘p. 600 — talabalar soni." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e3", kind: "listen", instr: LISTEN,
          say: "And they picked up their phones about ninety times a day.",
          prompt: "How often did the students pick up their phones?",
          options: ["about 90 times a day", "about 19 times a day", "about 90 times a week", "about 9 times an hour"], answer: 0,
          wrong: { 1: { en: "Listen to the stress: NINEty (90), not nineTEEN (19).", ru: "Слушайте ударение: NINEty (90), а не nineTEEN (19).", uz: "Urg‘uga quloq soling: NINEty (90), nineTEEN (19) emas." } },
          hint: { en: "ninety or nineteen? Listen to the stress.", ru: "ninety или nineteen? Слушайте ударение.", uz: "ninety yoki nineteen? Urg‘uga quloq soling." },
          why: { en: "ninety (stress on the first syllable) times a day.", ru: "ninety (ударение на первый слог) раз в день.", uz: "ninety (urg‘u birinchi bo‘g‘inda) — kuniga to‘qson marta." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e4", kind: "listen", instr: LISTEN,
          say: "In our study, more than half of the students checked their phone in the first ten minutes after waking up.",
          prompt: "What did more than half of the students do?",
          options: ["They looked at their phone very soon after they woke up.", "They didn't use their phone in the morning.", "They woke up ten minutes late.", "They turned off their phone at night."], answer: 0,
          hint: { en: "in the first ten minutes after…", ru: "in the first ten minutes after… — в первые десять минут после…", uz: "in the first ten minutes after… — ...dan keyingi dastlabki o‘n daqiqada" },
          why: { en: "They checked their phone in the first ten minutes after waking up.", ru: "Они проверяли телефон в первые десять минут после пробуждения.", uz: "Ular uyg‘ongach dastlabki o‘n daqiqada telefonini tekshirgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e5", kind: "listen", instr: LISTEN,
          say: "The real problem is sleep. Students who used their phones in bed slept, on average, forty minutes less than students who didn't.",
          prompt: "According to Dilnoza, what is the real problem?",
          options: ["Using phones in bed means less sleep.", "Learning languages on phones is a waste of time.", "Students don't chat with their families.", "Phones are too expensive."], answer: 0,
          wrong: { 1: { en: "She says learning a language can be really positive.", ru: "Она говорит, что изучение языка может быть очень полезным.", uz: "U til o‘rganish juda foydali bo‘lishi mumkinligini aytadi." } },
          hint: { en: "Listen for The real problem is…", ru: "Слушайте The real problem is…", uz: "The real problem is… ga quloq soling." },
          why: { en: "Students who used phones in bed slept forty minutes less on average.", ru: "Студенты, которые пользовались телефоном в постели, спали в среднем на сорок минут меньше.", uz: "To‘shakda telefondan foydalangan talabalar o‘rtacha qirq daqiqa kam uxlagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e6", kind: "listen", instr: LISTEN,
          say: "First, turn off all notifications except messages from real people. Second, leave your phone outside the bedroom at night and buy a cheap alarm clock. And third, try one phone-free hour every day, for example during dinner.",
          prompt: "Which tip does Dilnoza NOT give?",
          options: ["Delete all your social media apps.", "Turn off most notifications.", "Keep your phone out of the bedroom at night.", "Have one hour without your phone every day."], answer: 0,
          hint: { en: "Count the three tips: First… Second… Third…", ru: "Посчитайте три совета: First… Second… Third…", uz: "Uchta maslahatni sanang: First… Second… Third…" },
          why: { en: "Her tips: turn off notifications, phone outside the bedroom, one phone-free hour. She never says delete apps.", ru: "Её советы: выключить уведомления, телефон за пределами спальни, один час без телефона. Удалять приложения она не советует.", uz: "Uning maslahatlari: bildirishnomalarni o‘chirish, telefonni yotoqxonadan tashqarida qoldirish, bir soat telefonsiz. Ilovalarni o‘chirishni aytmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e7", kind: "listen",
          instr: { en: "Listen. Is it a fact or an opinion?", ru: "Послушайте. Это факт или мнение?", uz: "Tinglang. Bu faktmi yoki fikrmi?" },
          say: "Personally, I think phones are designed to keep us looking at them.",
          prompt: "What is this sentence?",
          options: ["an opinion", "a fact from research"], answer: 0,
          wrong: { 1: { en: "There is no research or number here, and it starts with Personally, I think.", ru: "Здесь нет исследования или числа, и предложение начинается с Personally, I think.", uz: "Bu yerda tadqiqot ham, raqam ham yo‘q, gap esa Personally, I think bilan boshlanadi." } },
          hint: { en: "Listen to the first two words.", ru: "Слушайте первые два слова.", uz: "Birinchi ikki so‘zga quloq soling." },
          why: { en: "Personally, I think = an opinion signal. Sara gives her own view.", ru: "Personally, I think — сигнал мнения. Сара высказывает свою точку зрения.", uz: "Personally, I think — fikr signali. Sara o‘z nuqtai nazarini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e8", kind: "multi",
          instr: { en: "Which sentences from the podcast are OPINIONS?", ru: "Какие предложения из подкаста являются МНЕНИЯМИ?", uz: "Podkastdagi qaysi gaplar FIKRLAR?" },
          prompt: "Choose all the opinions.",
          options: [
            "I think the phone-free dinner is the hardest one!",
            "The average was just over five hours a day.",
            "I reckon the alarm clock idea is brilliant.",
            "Students who used their phones in bed slept forty minutes less.",
            "Ninety times! That's crazy.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Look for I think, I reckon and strong adjectives.", ru: "Ищите I think, I reckon и сильные прилагательные.", uz: "I think, I reckon va kuchli sifatlarni qidiring." },
          why: {
            en: "1, 3 and 5 are opinions (I think, I reckon, crazy). 2 and 4 are research results: facts that can be checked.",
            ru: "1, 3 и 5 — мнения (I think, I reckon, crazy). 2 и 4 — результаты исследования, факты, которые можно проверить.",
            uz: "1, 3 va 5 — fikrlar (I think, I reckon, crazy). 2 va 4 — tadqiqot natijalari, ya’ni tekshirsa bo‘ladigan faktlar.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e9", kind: "match",
          instr: { en: "Match the words from the podcast with their meanings.", ru: "Соедините слова из подкаста с их значениями.", uz: "Podkastdagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "on average", m: { en: "usually, when you look at the middle number", ru: "в среднем", uz: "o‘rtacha hisobda" } },
            { en: "I reckon", m: { en: "I think (informal)", ru: "я считаю (разг.)", uz: "menimcha (so‘zl.)" } },
            { en: "partly true", m: { en: "true in some ways, but not completely", ru: "отчасти правда", uz: "qisman to‘g‘ri" } },
            { en: "add up", m: { en: "small amounts become a big amount", ru: "мелочи складываются в большое", uz: "kichik miqdorlar kattaga aylanadi" } },
            { en: "except", m: { en: "but not", ru: "кроме", uz: "...dan tashqari" } },
            { en: "Guilty!", m: { en: "I do that too! (said as a joke)", ru: "Я тоже так делаю! (в шутку)", uz: "Men ham shunday qilaman! (hazil tariqasida)" } },
          ],
          hint: { en: "Think about how each one was used in the podcast.", ru: "Вспомните, как каждое слово звучало в подкасте.", uz: "Har biri podkastda qanday ishlatilganini eslang." },
          why: { en: "These words help you follow informal speech in podcasts.", ru: "Эти слова помогают понимать неформальную речь в подкастах.", uz: "Bu so‘zlar podkastlardagi norasmiy nutqni tushunishga yordam beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e10", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Students who used their phones in bed slept, ___ average, forty minutes less.",
          answer: ["on"],
          tr: { ru: "Студенты, которые пользовались телефоном в постели, спали в среднем на сорок минут меньше.", uz: "To‘shakda telefondan foydalangan talabalar o‘rtacha qirq daqiqa kam uxlagan." },
          hint: { en: "___ average = usually.", ru: "___ average = в среднем.", uz: "___ average = o‘rtacha." },
          why: { en: "on average (not «in average»).", ru: "on average (а не «in average»).", uz: "on average («in average» emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e11", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "___ my opinion, the tips in the podcast are really useful.",
          answer: ["In"],
          tr: { ru: "По-моему, советы в подкасте очень полезные.", uz: "Menimcha, podkastdagi maslahatlar juda foydali." },
          hint: { en: "Which preposition goes with my opinion?", ru: "Какой предлог употребляется с my opinion?", uz: "my opinion bilan qaysi predlog keladi?" },
          why: { en: "In my opinion,… (not On, not According to me).", ru: "In my opinion,… (а не On и не According to me).", uz: "In my opinion,… (On ham, According to me ham emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e12", kind: "fix", instr: FIX,
          sentence: "The students picked up their phones about ninety times in day.", at: 9, answer: ["a", "per", "every", "each"],
          hint: { en: "How do we say frequency? three times ___ week.", ru: "Как выражается частота? three times ___ week.", uz: "Takrorlanish qanday ifodalanadi? three times ___ week." },
          why: { en: "ninety times a day (or per day).", ru: "ninety times a day (или per day).", uz: "ninety times a day (yoki per day)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e13", kind: "fix", instr: FIX,
          sentence: "On my opinion, the alarm clock idea is brilliant.", at: 0, answer: ["In"],
          hint: { en: "Check the first word.", ru: "Проверьте первое слово.", uz: "Birinchi so‘zni tekshiring." },
          why: { en: "In my opinion.", ru: "In my opinion.", uz: "In my opinion." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e14", kind: "order", instr: ORDER,
          words: ["Leave", "your", "phone", "outside", "the", "bedroom."],
          tr: { ru: "Оставляйте телефон за пределами спальни.", uz: "Telefoningizni yotoqxonadan tashqarida qoldiring." },
          hint: { en: "An instruction starts with the verb.", ru: "Совет-инструкция начинается с глагола.", uz: "Ko‘rsatma fe’ldan boshlanadi." },
          why: { en: "Imperative: verb + object + place.", ru: "Повелительное наклонение: глагол + дополнение + место.", uz: "Buyruq mayli: fe’l + to‘ldiruvchi + joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e15", kind: "dict", instr: DICT,
          say: "Turn off all notifications except messages from real people.",
          answer: ["Turn off all notifications except messages from real people."],
          hint: { en: "Nine words. except = but not.", ru: "Девять слов. except = кроме.", uz: "To‘qqizta so‘z. except = ...dan tashqari." },
          why: { en: "Dilnoza's first tip.", ru: "Первый совет Дильнозы.", uz: "Dilnozaning birinchi maslahati." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e16", kind: "dict", instr: DICT,
          say: "That's about four and a half hours a week.",
          answer: ["That's about four and a half hours a week.", "That is about four and a half hours a week.", "That's about 4.5 hours a week.", "That's about 4 and a half hours a week."],
          hint: { en: "four and a half = 4.5", ru: "four and a half = 4,5", uz: "four and a half = 4,5" },
          why: { en: "Forty minutes × seven nights ≈ four and a half hours a week.", ru: "Сорок минут × семь ночей ≈ четыре с половиной часа в неделю.", uz: "Qirq daqiqa × yetti kecha ≈ haftasiga to‘rt yarim soat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-online-listen-e17", kind: "mc",
          instr: { en: "Think about the whole podcast.", ru: "Подумайте о подкасте в целом.", uz: "Podkast haqida umumiy o‘ylang." },
          prompt: "What is the main message of the episode?",
          options: ["Phones are not all bad, but small changes can improve our habits and sleep.", "Young people should stop using phones completely.", "Psychologists don't understand technology.", "Podcasts are better than social media."], answer: 0,
          wrong: { 1: { en: "Dilnoza says some screen time, like chatting with family, can be positive.", ru: "Дильноза говорит, что часть экранного времени, например общение с семьёй, может быть полезной.", uz: "Dilnoza ekran vaqtining bir qismi, masalan oila bilan yozishish, foydali bo‘lishi mumkinligini aytadi." } },
          hint: { en: "Think about “Not all of it” and the three tips.", ru: "Вспомните «Not all of it» и три совета.", uz: "«Not all of it» va uchta maslahatni eslang." },
          why: { en: "She says not all screen time is bad and gives three simple changes.", ru: "Она говорит, что не всё экранное время вредно, и предлагает три простых изменения.", uz: "U ekran vaqtining hammasi ham zararli emasligini aytadi va uchta oddiy o‘zgarishni taklif qiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these opinions. Then give your own opinion about each tip, using In my opinion, Personally or I reckon.",
          ru: "Послушайте и повторите эти мнения. Затем выскажите своё мнение о каждом совете, используя In my opinion, Personally или I reckon.",
          uz: "Bu fikrlarni tinglang va takrorlang. Keyin In my opinion, Personally yoki I reckon yordamida har bir maslahat haqida o‘z fikringizni bildiring.",
        },
        lines: [
          { voice: "f", text: "In my opinion, turning off notifications is the easiest tip.", tr: { ru: "По-моему, выключить уведомления — самый простой совет.", uz: "Menimcha, bildirishnomalarni o‘chirish eng oson maslahat." } },
          { voice: "m", text: "Personally, I can't sleep without my phone next to me.", tr: { ru: "Лично я не могу спать без телефона рядом.", uz: "Shaxsan men telefonim yonimda bo‘lmasa uxlay olmayman." } },
          { voice: "f2", text: "I reckon a phone-free dinner is a great idea for families.", tr: { ru: "По-моему, ужин без телефонов — отличная идея для семей.", uz: "Menimcha, telefonsiz kechki ovqat oilalar uchun ajoyib g‘oya." } },
          { voice: "m2", text: "I agree with Dilnoza: not all screen time is bad.", tr: { ru: "Я согласен с Дильнозой: не всё экранное время вредно.", uz: "Dilnozaga qo‘shilaman: ekran vaqtining hammasi ham zararli emas." } },
          { voice: "f", text: "It seems to me that sleep is the most important thing.", tr: { ru: "Мне кажется, сон — это самое важное.", uz: "Menimcha, uyqu eng muhim narsa." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a message to the Switched On podcast (100–130 words) about your digital habits. Include at least two facts (for example, numbers from your phone's screen time) and at least two opinions about Dilnoza's tips. Say which tip you will try and why.",
          ru: "Напишите сообщение в подкаст Switched On (100–130 слов) о своих цифровых привычках. Приведите минимум два факта (например, числа из экранного времени вашего телефона) и минимум два мнения о советах Дильнозы. Напишите, какой совет вы попробуете и почему.",
          uz: "Switched On podkastiga raqamli odatlaringiz haqida xabar yozing (100–130 so‘z). Kamida ikkita fakt (masalan, telefoningizdagi ekran vaqti raqamlari) va Dilnozaning maslahatlari haqida kamida ikkita fikr keltiring. Qaysi maslahatni sinab ko‘rishingizni va nima uchun ekanini yozing.",
        },
        tips: [
          { en: "Facts: My screen time last week was… · On average, I… · I pick up my phone about… times a day.", ru: "Факты: My screen time last week was… · On average, I… · I pick up my phone about… times a day.", uz: "Faktlar: My screen time last week was… · On average, I… · I pick up my phone about… times a day." },
          { en: "Opinions: In my opinion… · Personally,… · I reckon… · I agree / don't agree with…", ru: "Мнения: In my opinion… · Personally,… · I reckon… · I agree / don't agree with…", uz: "Fikrlar: In my opinion… · Personally,… · I reckon… · I agree / don't agree with…" },
          { en: "Start like a real message: Hi Sara and Aziz, I listened to your episode about…", ru: "Начните как настоящее сообщение: Hi Sara and Aziz, I listened to your episode about…", uz: "Haqiqiy xabar kabi boshlang: Hi Sara and Aziz, I listened to your episode about…" },
        ],
        model: "Hi Sara and Aziz,\n\nI listened to your episode about digital habits, and then I checked my phone. My screen time last week was four hours and twenty minutes a day, and I picked up my phone about seventy times a day. On average, I spend more than an hour on videos before bed.\n\nPersonally, I think Dilnoza's first tip is the easiest. I don't need notifications from games or shops. But I don't agree that everyone should leave their phone outside the bedroom. In my opinion, some people need it, for example if their parents work at night.\n\nI reckon I'll try the phone-free hour. My family always has dinner together at seven, so we can put all our phones in a box in the kitchen. Wish me luck!\n\nDilnoza from Namangan",
        modelTr: {
          ru: "Привет, Сара и Азиз! Я послушала ваш выпуск о цифровых привычках, а потом проверила свой телефон. На прошлой неделе моё экранное время было четыре часа двадцать минут в день, и я брала телефон в руки примерно семьдесят раз в день. В среднем я трачу больше часа на видео перед сном. Лично я думаю, что первый совет Дильнозы самый простой. Мне не нужны уведомления от игр и магазинов. Но я не согласна, что всем стоит оставлять телефон за пределами спальни. По-моему, некоторым он нужен, например если их родители работают ночью. Пожалуй, я попробую час без телефона. Наша семья всегда ужинает вместе в семь, так что мы можем сложить все телефоны в коробку на кухне. Пожелайте мне удачи! Дильноза из Намангана",
          uz: "Salom, Sara va Aziz! Raqamli odatlar haqidagi sonlaringizni tingladim, keyin telefonimni tekshirdim. O‘tgan haftadagi ekran vaqtim kuniga to‘rt soat yigirma daqiqa bo‘lgan, telefonni esa kuniga taxminan yetmish marta qo‘limga olganman. O‘rtacha uxlashdan oldin videolarga bir soatdan ko‘proq vaqt sarflayman. Shaxsan men Dilnozaning birinchi maslahati eng oson deb o‘ylayman. Menga o‘yin va do‘konlardan bildirishnomalar kerak emas. Lekin hamma telefonini yotoqxonadan tashqarida qoldirishi kerakligiga qo‘shilmayman. Menimcha, ba’zilarga u kerak, masalan, ota-onasi kechasi ishlasa. O‘ylaymanki, telefonsiz bir soatni sinab ko‘raman. Oilamiz har doim soat yettida birga kechki ovqat qiladi, shuning uchun hamma telefonlarni oshxonadagi qutiga solib qo‘yishimiz mumkin. Menga omad tilang! Namanganlik Dilnoza",
        },
      },
    ],
    quiz: [
      {
        id: "b1-online-listen-q1", kind: "listen", instr: LISTEN,
        say: "Chatting with family or learning a language can be really positive.",
        prompt: "What does Dilnoza say about some screen time?",
        options: ["It can be good for you.", "It is always bad.", "It causes headaches.", "It is boring."], answer: 0,
        hint: { en: "positive = good.", ru: "positive = хороший, полезный.", uz: "positive = yaxshi, foydali." },
        why: { en: "Chatting with family or learning a language can be really positive.", ru: "Общение с семьёй или изучение языка может быть очень полезным.", uz: "Oila bilan yozishish yoki til o‘rganish juda foydali bo‘lishi mumkin." },
      },
      {
        id: "b1-online-listen-q2", kind: "mc",
        instr: { en: "Fact or opinion?", ru: "Факт или мнение?", uz: "Faktmi yoki fikrmi?" },
        prompt: "“More than half of the students checked their phone in the first ten minutes after waking up.”",
        options: ["a fact", "an opinion"], answer: 0,
        hint: { en: "Can it be checked?", ru: "Это можно проверить?", uz: "Buni tekshirsa bo‘ladimi?" },
        why: { en: "It is a research result from the study, so it can be checked.", ru: "Это результат исследования, его можно проверить.", uz: "Bu tadqiqot natijasi, uni tekshirish mumkin." },
      },
      {
        id: "b1-online-listen-q3", kind: "fix", instr: FIX,
        sentence: "Dilnoza said that we should turn of most notifications.", at: 6, answer: ["off"],
        hint: { en: "turn on / turn ___", ru: "turn on / turn ___", uz: "turn on / turn ___" },
        why: { en: "turn off notifications (off, with two f's).", ru: "turn off notifications (off — с двумя f).", uz: "turn off notifications (off — ikkita f bilan)." },
      },
      {
        id: "b1-online-listen-q4", kind: "dict", instr: DICT,
        say: "In my opinion, that's partly true.",
        answer: ["In my opinion, that's partly true.", "In my opinion, that is partly true."],
        hint: { en: "Five words. partly = not completely.", ru: "Пять слов. partly = не полностью.", uz: "Beshta so‘z. partly = to‘liq emas." },
        why: { en: "An opinion signal (In my opinion) + partly true.", ru: "Сигнал мнения (In my opinion) + partly true.", uz: "Fikr signali (In my opinion) + partly true." },
      },
      {
        id: "b1-online-listen-q5", kind: "listen", instr: LISTEN,
        say: "I reckon the alarm clock idea is brilliant. I'm going to try it tonight.",
        prompt: "What is Aziz going to do?",
        options: ["use an alarm clock instead of his phone tonight", "buy a new phone tonight", "stop listening to podcasts", "go to bed early every night"], answer: 0,
        hint: { en: "Which idea does he like?", ru: "Какая идея ему нравится?", uz: "Unga qaysi g‘oya yoqadi?" },
        why: { en: "He likes the alarm clock idea and will try it tonight.", ru: "Ему нравится идея с будильником, и он попробует её сегодня вечером.", uz: "Unga budilnik g‘oyasi yoqadi va bugun kechqurun sinab ko‘radi." },
      },
    ],
  },
  {
    id: "b1-summary", level: "b1", unit: "b1-u13", title: "Summarising",
    mins: 15, skills: ["writing", "reading", "speaking"],
    goal: {
      en: "You will be able to summarise an article or a talk in your own words: find the main ideas, leave out examples and details, use phrases like The article is about…, The main point is…, According to… and In short…, and keep your own opinion out of the summary.",
      ru: "Вы научитесь кратко пересказывать статью или выступление своими словами: находить главные мысли, опускать примеры и детали, использовать фразы The article is about…, The main point is…, According to…, In short… и не добавлять в краткое изложение собственное мнение.",
      uz: "Siz maqola yoki nutqni o‘z so‘zlaringiz bilan qisqacha bayon qilishni o‘rganasiz: asosiy fikrlarni topish, misol va tafsilotlarni tushirib qoldirish, The article is about…, The main point is…, According to…, In short… kabi iboralarni ishlatish va qisqacha bayonga o‘z fikringizni qo‘shmaslik.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to write a summary", ru: "Как написать краткое изложение", uz: "Qisqacha bayonni qanday yozish kerak" },
        body: {
          en: "A summary tells someone the main ideas of a text or a talk in a much shorter form, usually about a quarter or a third of the original. Step 1: read or listen to the whole text first. Step 2: find the main idea of each paragraph; it is often in the first sentence. Step 3: leave out examples, quotes, small numbers and anything repeated. Step 4: write the ideas in your own words: change the words (distract → stop people concentrating), change the grammar (they can't contact → they cannot reach), and join ideas with linkers. Step 5: check that you haven't added your own opinion. A summary reports what the writer or speaker says, not what you think.",
          ru: "Краткое изложение (summary) передаёт главные мысли текста или выступления в гораздо более короткой форме — обычно примерно в четверть или треть от оригинала. Шаг 1: сначала прочитайте или прослушайте весь текст. Шаг 2: найдите главную мысль каждого абзаца — часто она в первом предложении. Шаг 3: опустите примеры, цитаты, мелкие числа и повторы. Шаг 4: передайте мысли своими словами: замените слова (distract → stop people concentrating), измените грамматику (they can't contact → they cannot reach) и свяжите мысли связками. Шаг 5: проверьте, что вы не добавили своё мнение. Summary передаёт то, что говорит автор, а не то, что думаете вы.",
          uz: "Qisqacha bayon (summary) matn yoki nutqning asosiy fikrlarini ancha qisqa shaklda yetkazadi — odatda asl matnning to‘rtdan yoki uchdan bir qismi hajmida. 1-qadam: avval butun matnni o‘qing yoki tinglang. 2-qadam: har bir xatboshining asosiy fikrini toping — u ko‘pincha birinchi gapda bo‘ladi. 3-qadam: misollar, iqtiboslar, mayda raqamlar va takrorlarni tushirib qoldiring. 4-qadam: fikrlarni o‘z so‘zlaringiz bilan yozing: so‘zlarni almashtiring (distract → stop people concentrating), grammatikani o‘zgartiring (they can't contact → they cannot reach) va fikrlarni bog‘lovchilar bilan ulang. 5-qadam: o‘z fikringizni qo‘shmaganingizni tekshiring. Summary muallif nima deganini yetkazadi, siz nima deb o‘ylashingizni emas.",
        },
        rules: [
          {
            en: "Keep: the topic, the main idea of each paragraph, the conclusion.",
            ru: "Оставляйте: тему, главную мысль каждого абзаца, вывод.",
            uz: "Qoldiring: mavzuni, har bir xatboshining asosiy fikrini, xulosani.",
          },
          {
            en: "Leave out: examples (look up words, take photos of the board), quotes, small details, repetition, your opinion.",
            ru: "Опускайте: примеры (look up words, take photos of the board), цитаты, мелкие детали, повторы, своё мнение.",
            uz: "Tushirib qoldiring: misollar (look up words, take photos of the board), iqtiboslar, mayda tafsilotlar, takrorlar, o‘z fikringiz.",
          },
          {
            en: "Don't copy whole sentences. Copying three or more words in a row is usually too much: change them.",
            ru: "Не копируйте целые предложения. Три и более слова подряд из оригинала — обычно уже слишком много: перефразируйте.",
            uz: "Butun gaplarni ko‘chirmang. Asl matndan ketma-ket uch va undan ortiq so‘z odatda ko‘plik qiladi: ularni o‘zgartiring.",
          },
          {
            en: "Use the present simple to report: The writer says / explains / argues / suggests that…",
            ru: "Для пересказа используйте Present Simple: The writer says / explains / argues / suggests that…",
            uz: "Bayon qilish uchun Present Simple ishlating: The writer says / explains / argues / suggests that…",
          },
        ],
        pattern: "read all → main idea per paragraph → cut examples → own words → no opinion",
      },
      {
        t: "explain",
        head: { en: "Useful phrases for summaries", ru: "Полезные фразы для краткого изложения", uz: "Qisqacha bayon uchun foydali iboralar" },
        body: {
          en: "A summary has a simple shape. Begin with the topic: The article is about… / The talk deals with… Then give the main ideas and say whose ideas they are: According to the writer,… / The speaker explains that… / She also mentions that… Show the other side with However,… Then say the most important message: The main point is that… Finish with one short sentence: In short,… or To sum up,… Be careful with according to: it is followed by a source (according to the article, according to Dr Karimova) and never by me, and you don't add says after it.",
          ru: "У краткого изложения простая структура. Начните с темы: The article is about… / The talk deals with… Затем изложите главные мысли и укажите, чьи они: According to the writer,… / The speaker explains that… / She also mentions that… Другую точку зрения вводите с помощью However,… Потом сформулируйте самое важное: The main point is that… Закончите одним коротким предложением: In short,… или To sum up,… Осторожно с according to: после него идёт источник (according to the article, according to Dr Karimova), но никогда не me, и после него не добавляют says.",
          uz: "Qisqacha bayonning tuzilishi oddiy. Mavzudan boshlang: The article is about… / The talk deals with… Keyin asosiy fikrlarni bering va ular kimniki ekanini ayting: According to the writer,… / The speaker explains that… / She also mentions that… Boshqa nuqtai nazarni However,… bilan kiriting. So‘ng eng muhim xabarni ayting: The main point is that… Bitta qisqa gap bilan yakunlang: In short,… yoki To sum up,… according to bilan ehtiyot bo‘ling: undan keyin manba keladi (according to the article, according to Dr Karimova), lekin hech qachon me kelmaydi va undan keyin says qo‘shilmaydi.",
        },
        rules: [
          {
            en: "Start: The article / text / talk is about + noun. (not «tells about», not «is about that»)",
            ru: "Начало: The article / text / talk is about + существительное (а не «tells about» и не «is about that»).",
            uz: "Boshlanish: The article / text / talk is about + ot («tells about» ham, «is about that» ham emas).",
          },
          {
            en: "Middle: According to X, … · X says / explains / suggests that… · X also mentions… · However, …",
            ru: "Середина: According to X, … · X says / explains / suggests that… · X also mentions… · However, …",
            uz: "O‘rta qism: According to X, … · X says / explains / suggests that… · X also mentions… · However, …",
          },
          {
            en: "End: The main point is that… · In short, … · To sum up, …",
            ru: "Конец: The main point is that… · In short, … (короче говоря) · To sum up, … (подводя итог)",
            uz: "Yakun: The main point is that… · In short, … (qisqasi) · To sum up, … (xulosa qilib aytganda)",
          },
        ],
        pattern: "The article is about… → According to… / However… → The main point is that… → In short,…",
      },
      {
        t: "reading",
        title: "Phones in the classroom: ban them or use them?",
        text: "Last month, a secondary school in Tashkent decided to ban phones during lessons. Students now leave their phones in lockers in the morning and get them back at the end of the day. The decision has started a lively discussion among parents and teachers.\n\nSupporters of the ban say that phones distract students. Teachers at the school say that before the ban, students often checked messages or played games under their desks. Since the ban, the head teacher says, lessons have become quieter, and students talk to each other more during breaks.\n\nHowever, not everyone agrees. Some parents are worried because they can't contact their children during the day. Others point out that phones can be useful learning tools: students can look up words, take photos of the board or use educational apps.\n\nMany experts suggest a middle way. They say phones should be switched off and put away most of the time, but teachers can allow them for particular tasks. In their view, the goal is not to fight technology but to teach young people to use it wisely.",
        tr: {
          ru: "В прошлом месяце одна из школ Ташкента решила запретить телефоны на уроках. Теперь утром ученики оставляют телефоны в шкафчиках и забирают их в конце дня. Это решение вызвало оживлённую дискуссию среди родителей и учителей.\n\nСторонники запрета говорят, что телефоны отвлекают учеников. Учителя школы рассказывают, что до запрета ученики часто проверяли сообщения или играли в игры под партой. По словам директора, с момента запрета на уроках стало тише, а на переменах ученики больше общаются друг с другом.\n\nОднако согласны не все. Некоторые родители беспокоятся, потому что не могут связаться с детьми в течение дня. Другие отмечают, что телефоны могут быть полезным инструментом для учёбы: ученики могут искать слова, фотографировать доску или пользоваться обучающими приложениями.\n\nМногие эксперты предлагают золотую середину. Они считают, что большую часть времени телефоны должны быть выключены и убраны, но учителя могут разрешать их для определённых заданий. По их мнению, цель не в том, чтобы бороться с технологиями, а в том, чтобы научить молодёжь разумно ими пользоваться.",
          uz: "O‘tgan oy Toshkentdagi bir maktab darslarda telefonlarni taqiqlashga qaror qildi. Endi o‘quvchilar ertalab telefonlarini shkafchalarda qoldirib, kun oxirida qaytarib olishadi. Bu qaror ota-onalar va o‘qituvchilar orasida qizg‘in muhokamaga sabab bo‘ldi.\n\nTaqiq tarafdorlari telefonlar o‘quvchilarni chalg‘itadi, deyishadi. Maktab o‘qituvchilarining aytishicha, taqiqdan oldin o‘quvchilar ko‘pincha parta ostida xabarlarni tekshirgan yoki o‘yin o‘ynagan. Direktorning so‘zlariga ko‘ra, taqiqdan beri darslar tinchroq o‘tmoqda, tanaffuslarda esa o‘quvchilar bir-biri bilan ko‘proq gaplashmoqda.\n\nBiroq hamma ham rozi emas. Ba’zi ota-onalar kun davomida farzandlari bilan bog‘lana olmasliklaridan xavotirda. Boshqalar esa telefonlar foydali o‘quv vositasi bo‘lishi mumkinligini ta’kidlashadi: o‘quvchilar so‘zlarni qidirishi, doskani suratga olishi yoki ta’limiy ilovalardan foydalanishi mumkin.\n\nKo‘plab mutaxassislar o‘rtacha yo‘lni taklif qilishadi. Ularning fikricha, telefonlar ko‘p vaqt o‘chirilgan va olib qo‘yilgan bo‘lishi kerak, lekin o‘qituvchilar ma’lum vazifalar uchun ularga ruxsat berishi mumkin. Ularning nazarida, maqsad texnologiyaga qarshi kurashish emas, balki yoshlarni undan oqilona foydalanishga o‘rgatishdir.",
        },
        note: {
          en: "The original text: about 180 words, four paragraphs. Read it first, then compare it with the model summary below.",
          ru: "Исходный текст: около 180 слов, четыре абзаца. Сначала прочитайте его, а затем сравните с образцом краткого изложения ниже.",
          uz: "Asl matn: taxminan 180 so‘z, to‘rt xatboshi. Avval uni o‘qing, keyin quyidagi qisqacha bayon namunasi bilan solishtiring.",
        },
      },
      {
        t: "reading",
        title: "Model summary (about 90 words)",
        text: "The article is about a school in Tashkent that has stopped students from using phones in lessons. According to the teachers, the ban has made lessons calmer, and students now communicate more face to face. However, some parents disagree, because they cannot reach their children and because phones can help with learning. The main point of the article is that many experts prefer a compromise: phones should normally be put away, but teachers can let students use them for certain activities. In short, the aim is to teach students to use technology sensibly.",
        tr: {
          ru: "Статья рассказывает о школе в Ташкенте, которая запретила ученикам пользоваться телефонами на уроках. По словам учителей, после запрета уроки стали спокойнее, а ученики больше общаются вживую. Однако некоторые родители не согласны, потому что не могут связаться с детьми и потому что телефоны могут помогать в учёбе. Главная мысль статьи в том, что многие эксперты предпочитают компромисс: обычно телефоны должны быть убраны, но учителя могут разрешать ученикам пользоваться ими для определённых заданий. Короче говоря, цель — научить учеников разумно пользоваться технологиями.",
          uz: "Maqola Toshkentdagi o‘quvchilarga darslarda telefondan foydalanishni taqiqlagan maktab haqida. O‘qituvchilarning aytishicha, taqiq darslarni tinchroq qilgan va o‘quvchilar endi yuzma-yuz ko‘proq muloqot qilishmoqda. Biroq ba’zi ota-onalar bunga qo‘shilmaydi, chunki ular farzandlari bilan bog‘lana olmaydi va telefonlar o‘qishda yordam berishi mumkin. Maqolaning asosiy fikri shundaki, ko‘plab mutaxassislar murosani afzal ko‘radi: telefonlar odatda olib qo‘yilishi kerak, lekin o‘qituvchilar o‘quvchilarga ma’lum mashg‘ulotlar uchun ulardan foydalanishga ruxsat berishi mumkin. Qisqasi, maqsad o‘quvchilarni texnologiyadan oqilona foydalanishga o‘rgatishdir.",
        },
        note: {
          en: "Notice: one sentence per paragraph, no examples (photos of the board, games under desks), no quotes, new words (ban → stopped, contact → reach, wisely → sensibly) and no personal opinion.",
          ru: "Обратите внимание: одно предложение на абзац, без примеров (фото доски, игры под партой), без цитат, другие слова (ban → stopped, contact → reach, wisely → sensibly) и без личного мнения.",
          uz: "E’tibor bering: har bir xatboshiga bitta gap, misollarsiz (doskaning surati, parta ostidagi o‘yinlar), iqtiboslarsiz, boshqa so‘zlar bilan (ban → stopped, contact → reach, wisely → sensibly) va shaxsiy fikrsiz.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "The article is about a school that has banned phones in lessons.", tr: { ru: "Статья рассказывает о школе, которая запретила телефоны на уроках.", uz: "Maqola darslarda telefonlarni taqiqlagan maktab haqida." }, hl: "The article is about" },
          {
            en: "According to the teachers, lessons have become calmer.", tr: { ru: "По словам учителей, уроки стали спокойнее.", uz: "O‘qituvchilarning aytishicha, darslar tinchroq bo‘lib qolgan." }, hl: "According to",
            note: {
              en: "according to + source, comma, then the idea. No says after it.",
              ru: "according to + источник, запятая, затем мысль. says после него не нужно.",
              uz: "according to + manba, vergul, keyin fikr. Undan keyin says kerak emas.",
            },
          },
          { en: "The writer explains that some parents are worried.", tr: { ru: "Автор объясняет, что некоторые родители обеспокоены.", uz: "Muallif ba’zi ota-onalar xavotirda ekanini tushuntiradi." }, hl: "The writer explains that" },
          { en: "She also mentions that phones can be useful for learning.", tr: { ru: "Она также упоминает, что телефоны могут быть полезны для учёбы.", uz: "U telefonlar o‘qish uchun foydali bo‘lishi mumkinligini ham eslatib o‘tadi." }, hl: "also mentions" },
          { en: "However, not everyone agrees with the ban.", tr: { ru: "Однако не все согласны с запретом.", uz: "Biroq hamma ham taqiqqa qo‘shilmaydi." }, hl: "However" },
          { en: "The main point is that experts prefer a compromise.", tr: { ru: "Главная мысль в том, что эксперты предпочитают компромисс.", uz: "Asosiy fikr shundaki, mutaxassislar murosani afzal ko‘radi." }, hl: "The main point is that" },
          { en: "In short, students should learn to use technology sensibly.", tr: { ru: "Короче говоря, ученики должны научиться разумно пользоваться технологиями.", uz: "Qisqasi, o‘quvchilar texnologiyadan oqilona foydalanishni o‘rganishi kerak." }, hl: "In short" },
          { en: "To sum up, the podcast gives three simple tips for better sleep.", tr: { ru: "Подводя итог, в подкасте даются три простых совета для лучшего сна.", uz: "Xulosa qilib aytganda, podkastda yaxshiroq uxlash uchun uchta oddiy maslahat beriladi." }, hl: "To sum up" },
          {
            en: "Phones distract students. → Phones stop students from concentrating.", tr: { ru: "Телефоны отвлекают учеников. → Телефоны мешают ученикам сосредоточиться.", uz: "Telefonlar o‘quvchilarni chalg‘itadi. → Telefonlar o‘quvchilarga diqqatini jamlashga xalaqit beradi." }, hl: "stop students from concentrating",
            note: {
              en: "Paraphrasing: the same idea in different words.",
              ru: "Перефразирование: та же мысль другими словами.",
              uz: "Boshqacha ifodalash: o‘sha fikr boshqa so‘zlar bilan.",
            },
          },
          { en: "The speaker suggests that we leave our phones outside the bedroom.", tr: { ru: "Выступающая предлагает оставлять телефоны за пределами спальни.", uz: "So‘zlovchi telefonlarimizni yotoqxonadan tashqarida qoldirishni taklif qiladi." }, hl: "suggests that" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "summary", ipa: "/ˈsʌm.ər.i/", pos: "noun",
            def: { en: "a short text that gives only the main ideas of something longer", ru: "короткий текст, передающий только главные мысли более длинного; краткое изложение", uz: "uzunroq matnning faqat asosiy fikrlarini beradigan qisqa matn; qisqacha bayon" },
            tr: { ru: "краткое изложение, резюме", uz: "qisqacha bayon, xulosa" },
            ex: "Write a summary of the article in about eighty words.", exTr: { ru: "Напишите краткое изложение статьи примерно в восемьдесят слов.", uz: "Maqolaning taxminan sakson so‘zlik qisqacha bayonini yozing." },
          },
          {
            w: "summarise", ipa: "/ˈsʌm.ər.aɪz/", pos: "verb",
            def: { en: "to give only the main ideas of something in a few words", ru: "передать только главные мысли в нескольких словах; кратко изложить", uz: "faqat asosiy fikrlarni bir necha so‘z bilan bermoq; qisqacha bayon qilmoq" },
            tr: { ru: "кратко излагать", uz: "qisqacha bayon qilmoq" },
            ex: "Can you summarise the film in two sentences?", exTr: { ru: "Можешь пересказать фильм в двух предложениях?", uz: "Filmni ikki gapda qisqacha aytib bera olasanmi?" },
          },
          {
            w: "main idea", ipa: "/ˌmeɪn aɪˈdɪə/", pos: "noun",
            def: { en: "the most important thing a text or paragraph says", ru: "самое важное, что говорится в тексте или абзаце; главная мысль", uz: "matn yoki xatboshida aytilgan eng muhim narsa; asosiy fikr" },
            tr: { ru: "главная мысль", uz: "asosiy fikr" },
            ex: "The main idea is often in the first sentence of a paragraph.", exTr: { ru: "Главная мысль часто находится в первом предложении абзаца.", uz: "Asosiy fikr ko‘pincha xatboshining birinchi gapida bo‘ladi." },
          },
          {
            w: "according to", ipa: "/əˈkɔː.dɪŋ tuː/", pos: "preposition",
            def: { en: "as said by a person or a source", ru: "по словам кого-то или по данным какого-то источника", uz: "kimningdir so‘zlariga yoki biror manbaga ko‘ra" },
            tr: { ru: "по словам, согласно", uz: "...ga ko‘ra, ...ning aytishicha" },
            ex: "According to the weather forecast, it will snow tomorrow.", exTr: { ru: "Согласно прогнозу погоды, завтра будет снег.", uz: "Ob-havo ma’lumotiga ko‘ra, ertaga qor yog‘adi." },
          },
          {
            w: "in short", ipa: "/ɪn ˈʃɔːt/", pos: "phrase",
            def: { en: "used to give a very short version of what you have said", ru: "используется, чтобы очень кратко подвести итог сказанному; короче говоря", uz: "aytilganlarni juda qisqa qilib yakunlash uchun ishlatiladi; qisqasi" },
            tr: { ru: "короче говоря", uz: "qisqasi" },
            ex: "In short, the trip was a disaster.", exTr: { ru: "Короче говоря, поездка была катастрофой.", uz: "Qisqasi, sayohat falokat bilan tugadi." },
          },
          {
            w: "to sum up", ipa: "/tə ˌsʌm ˈʌp/", pos: "phrase",
            def: { en: "used at the end to repeat the most important points", ru: "используется в конце, чтобы повторить главное; подводя итог", uz: "oxirida eng muhim fikrlarni takrorlash uchun ishlatiladi; xulosa qilib aytganda" },
            tr: { ru: "подводя итог", uz: "xulosa qilib aytganda" },
            ex: "To sum up, both plans have good and bad points.", exTr: { ru: "Подводя итог, у обоих планов есть плюсы и минусы.", uz: "Xulosa qilib aytganda, ikkala rejaning ham yaxshi va yomon tomonlari bor." },
          },
          {
            w: "paraphrase", ipa: "/ˈpær.ə.freɪz/", pos: "verb",
            def: { en: "to say the same idea using different words", ru: "выразить ту же мысль другими словами; перефразировать", uz: "o‘sha fikrni boshqa so‘zlar bilan aytmoq" },
            tr: { ru: "перефразировать", uz: "boshqacha ifodalamoq" },
            ex: "Don't copy the sentence. Try to paraphrase it.", exTr: { ru: "Не копируй предложение. Попробуй перефразировать его.", uz: "Gapni ko‘chirma. Uni boshqacha ifodalashga harakat qil." },
          },
          {
            w: "mention", ipa: "/ˈmen.ʃən/", pos: "verb",
            def: { en: "to talk or write about something quickly, without many details", ru: "кратко сказать или написать о чём-то без подробностей; упомянуть", uz: "biror narsa haqida tafsilotlarsiz qisqa aytib o‘tmoq; eslatib o‘tmoq" },
            tr: { ru: "упоминать", uz: "eslatib o‘tmoq, tilga olmoq" },
            ex: "The article mentions the school but doesn't give its name.", exTr: { ru: "В статье упоминается школа, но не называется её номер.", uz: "Maqolada maktab tilga olinadi, lekin uning nomi aytilmaydi." },
          },
          {
            w: "point out", ipa: "/ˌpɔɪnt ˈaʊt/", pos: "phrasal verb",
            def: { en: "to tell someone a fact that they may not have noticed", ru: "обратить чьё-то внимание на факт, который он мог не заметить; отметить", uz: "kimningdir e’tiborini u payqamagan bo‘lishi mumkin bo‘lgan faktga qaratmoq; ta’kidlamoq" },
            tr: { ru: "указывать, отмечать", uz: "ta’kidlamoq" },
            ex: "My teacher pointed out two mistakes in my essay.", exTr: { ru: "Учитель указал на две ошибки в моём сочинении.", uz: "O‘qituvchim inshomdagi ikkita xatoni ko‘rsatib berdi." },
          },
          {
            w: "ban", ipa: "/bæn/", pos: "noun / verb",
            def: { en: "an official rule that says people must not do something; to make such a rule", ru: "официальное правило, запрещающее что-то делать; запрещать", uz: "biror narsa qilishni man etuvchi rasmiy qoida; taqiqlamoq" },
            tr: { ru: "запрет; запрещать", uz: "taqiq; taqiqlamoq" },
            ex: "The city has banned cars from the old town.", exTr: { ru: "Город запретил въезд машин в старый город.", uz: "Shahar eski shahar qismiga mashinalar kirishini taqiqladi." },
          },
          {
            w: "distract", ipa: "/dɪˈstrækt/", pos: "verb",
            def: { en: "to take someone's attention away from what they are doing", ru: "отвлекать чьё-то внимание от того, чем человек занят", uz: "kimningdir diqqatini qilayotgan ishidan chalg‘itmoq" },
            tr: { ru: "отвлекать", uz: "chalg‘itmoq" },
            ex: "Music distracts me when I'm reading.", exTr: { ru: "Музыка отвлекает меня, когда я читаю.", uz: "O‘qiyotganimda musiqa meni chalg‘itadi." },
          },
          {
            w: "compromise", ipa: "/ˈkɒm.prə.maɪz/", pos: "noun",
            def: { en: "an agreement where each side gets part of what it wants", ru: "соглашение, при котором каждая сторона получает часть желаемого; компромисс", uz: "har bir tomon istaganining bir qismini oladigan kelishuv; murosa" },
            tr: { ru: "компромисс", uz: "murosa, kelishuv" },
            ex: "After a long discussion, we found a compromise.", exTr: { ru: "После долгого обсуждения мы нашли компромисс.", uz: "Uzoq muhokamadan keyin murosaga keldik." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The text tells about a school in Tashkent.", right: "The text is about a school in Tashkent.",
            why: {
              en: "Don't translate «рассказывает о» / «haqida hikoya qiladi» word for word. Say is about, or tells us about / describes.",
              ru: "Не переводите «рассказывает о» дословно. Говорите is about или tells us about / describes.",
              uz: "«haqida hikoya qiladi»ni so‘zma-so‘z tarjima qilmang. is about yoki tells us about / describes deng.",
            },
          },
          {
            wrong: "According to the article says that phones distract students.", right: "According to the article, phones distract students.",
            why: {
              en: "Use according to X OR X says that, not both together.",
              ru: "Используйте либо according to X, либо X says that, но не оба сразу.",
              uz: "Yo according to X, yo X says that ishlating, ikkalasini birga emas.",
            },
          },
          {
            wrong: "According to me, the ban is a good idea.", right: "In my opinion, the ban is a good idea.",
            why: {
              en: "according to is for other people's ideas. For your own view use in my opinion or I think (and not in a summary!).",
              ru: "according to — для чужих мыслей. Для своего мнения — in my opinion или I think (и не в кратком изложении!).",
              uz: "according to — boshqalarning fikrlari uchun. O‘z fikringiz uchun in my opinion yoki I think (va qisqacha bayonda emas!).",
            },
          },
          {
            wrong: "The article is about that phones are bad.", right: "The article is about phones in schools. / The main point is that phones can be a problem.",
            why: {
              en: "about + noun (the topic). For a whole idea with a subject and verb, use The main point is that…",
              ru: "about + существительное (тема). Для целой мысли с подлежащим и сказуемым используйте The main point is that…",
              uz: "about + ot (mavzu). Ega va kesimli to‘liq fikr uchun The main point is that… ishlating.",
            },
          },
          {
            wrong: "In short, I think the school is right.", right: "In short, the writer believes the school should find a middle way.",
            why: {
              en: "A summary reports the writer's ideas. Your own opinion belongs in a separate response, not in the summary.",
              ru: "Краткое изложение передаёт мысли автора. Своё мнение высказывают отдельно, а не в summary.",
              uz: "Qisqacha bayon muallif fikrlarini yetkazadi. O‘z fikringiz alohida bo‘lishi kerak, summary ichida emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e1", kind: "mc",
          instr: { en: "Which sentence is the best summary of the WHOLE article?", ru: "Какое предложение лучше всего передаёт содержание ВСЕЙ статьи?", uz: "Qaysi gap BUTUN maqolani eng yaxshi umumlashtiradi?" },
          prompt: "Choose one.",
          options: [
            "A school has banned phones in lessons; some people like the ban, others don't, and experts suggest a compromise.",
            "Students in Tashkent leave their phones in lockers in the morning.",
            "Phones are the most useful learning tool in the world.",
            "Teachers say students played games under their desks.",
          ], answer: 0,
          wrong: {
            1: { en: "This is only one detail from paragraph 1.", ru: "Это лишь одна деталь из первого абзаца.", uz: "Bu 1-xatboshidagi bitta tafsilot, xolos." },
            3: { en: "This is an example, not the main idea.", ru: "Это пример, а не главная мысль.", uz: "Bu misol, asosiy fikr emas." },
          },
          hint: { en: "A summary of the whole text must cover all the paragraphs.", ru: "Изложение всего текста должно охватывать все абзацы.", uz: "Butun matnning bayoni barcha xatboshilarni qamrab olishi kerak." },
          why: { en: "Only the first option covers the ban, both sides and the experts' view.", ru: "Только первый вариант охватывает запрет, обе стороны и мнение экспертов.", uz: "Faqat birinchi variant taqiqni, ikkala tomonni va mutaxassislar fikrini qamrab oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e2", kind: "mc",
          instr: { en: "What is the main idea of paragraph 2?", ru: "Какова главная мысль второго абзаца?", uz: "2-xatboshining asosiy fikri nima?" },
          prompt: "Paragraph 2 (Supporters of the ban…)",
          options: ["People who support the ban say phones stop students concentrating, and lessons are better now.", "Students talk more during breaks.", "Games are bad for students.", "The head teacher wants to ban all technology."], answer: 0,
          wrong: { 1: { en: "This is a detail that supports the main idea.", ru: "Это деталь, подтверждающая главную мысль.", uz: "Bu asosiy fikrni tasdiqlovchi tafsilot." } },
          hint: { en: "The first sentence of the paragraph usually gives the main idea.", ru: "Первое предложение абзаца обычно содержит главную мысль.", uz: "Xatboshining birinchi gapi odatda asosiy fikrni beradi." },
          why: { en: "“Supporters of the ban say that phones distract students” + the result: quieter lessons.", ru: "«Сторонники запрета говорят, что телефоны отвлекают учеников» + результат: уроки стали тише.", uz: "«Taqiq tarafdorlari telefonlar o‘quvchilarni chalg‘itadi, deyishadi» + natija: darslar tinchroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e3", kind: "multi",
          instr: { en: "Which pieces of information would you LEAVE OUT of a short summary?", ru: "Какую информацию вы бы ОПУСТИЛИ в кратком изложении?", uz: "Qisqacha bayonda qaysi ma’lumotlarni TUSHIRIB QOLDIRASIZ?" },
          prompt: "Choose all the details to leave out.",
          options: [
            "Students can take photos of the board.",
            "A school has banned phones during lessons.",
            "Students used to play games under their desks.",
            "Experts suggest a middle way.",
            "Phones are kept in lockers until the end of the day.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Examples and small details go; main ideas stay.", ru: "Примеры и мелкие детали убираем, главные мысли оставляем.", uz: "Misollar va mayda tafsilotlar olib tashlanadi, asosiy fikrlar qoladi." },
          why: {
            en: "1, 3 and 5 are examples or details. 2 (the ban) and 4 (the experts' middle way) are main ideas.",
            ru: "1, 3 и 5 — примеры и детали. 2 (запрет) и 4 (золотая середина экспертов) — главные мысли.",
            uz: "1, 3 va 5 — misollar va tafsilotlar. 2 (taqiq) va 4 (mutaxassislarning o‘rtacha yo‘li) — asosiy fikrlar.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e4", kind: "mc",
          instr: { en: "Paraphrase: which sentence has the same meaning in different words?", ru: "Перефразирование: какое предложение передаёт тот же смысл другими словами?", uz: "Boshqacha ifodalash: qaysi gap o‘sha ma’noni boshqa so‘zlar bilan beradi?" },
          prompt: "Some parents are worried because they can't contact their children during the day.",
          options: [
            "Some parents are unhappy that they cannot reach their children while they are at school.",
            "Some parents are worried because they can't contact their children during the day, they say.",
            "Some parents never call their children.",
          ], answer: 0,
          wrong: { 1: { en: "This copies the original. A paraphrase uses new words.", ru: "Это копия оригинала. При перефразировании используют новые слова.", uz: "Bu asl matnning nusxasi. Boshqacha ifodalashda yangi so‘zlar ishlatiladi." } },
          hint: { en: "Same meaning, different words: contact → reach, during the day → while they are at school.", ru: "Тот же смысл, другие слова: contact → reach, during the day → while they are at school.", uz: "O‘sha ma’no, boshqa so‘zlar: contact → reach, during the day → while they are at school." },
          why: { en: "worried → unhappy, can't contact → cannot reach, during the day → while they are at school.", ru: "worried → unhappy, can't contact → cannot reach, during the day → while they are at school.", uz: "worried → unhappy, can't contact → cannot reach, during the day → while they are at school." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e5", kind: "match",
          instr: { en: "Match the summary phrases with what they do.", ru: "Соедините фразы с их функцией в кратком изложении.", uz: "Iboralarni qisqacha bayondagi vazifasi bilan moslang." },
          pairs: [
            { en: "The article is about…", m: { en: "introduces the topic", ru: "вводит тему", uz: "mavzuni kiritadi" } },
            { en: "According to the teachers,…", m: { en: "says whose idea it is", ru: "указывает, чья это мысль", uz: "fikr kimniki ekanini bildiradi" } },
            { en: "However,…", m: { en: "shows the other side", ru: "показывает другую сторону", uz: "boshqa tomonni ko‘rsatadi" } },
            { en: "The main point is that…", m: { en: "gives the most important message", ru: "передаёт самую важную мысль", uz: "eng muhim xabarni beradi" } },
            { en: "In short,…", m: { en: "ends with a very short conclusion", ru: "завершает очень коротким выводом", uz: "juda qisqa xulosa bilan yakunlaydi" } },
          ],
          hint: { en: "Think about where each phrase goes: start, middle or end.", ru: "Подумайте, где стоит каждая фраза: в начале, середине или конце.", uz: "Har bir ibora qayerda turishini o‘ylang: boshida, o‘rtasida yoki oxirida." },
          why: { en: "Start: The article is about… Middle: According to… / However… End: The main point is… / In short…", ru: "Начало: The article is about… Середина: According to… / However… Конец: The main point is… / In short…", uz: "Boshi: The article is about… O‘rtasi: According to… / However… Oxiri: The main point is… / In short…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "According ___ the head teacher, lessons have become quieter.",
          answer: ["to"],
          tr: { ru: "По словам директора, на уроках стало тише.", uz: "Direktorning aytishicha, darslar tinchroq bo‘lib qolgan." },
          hint: { en: "according + preposition.", ru: "according + предлог.", uz: "according + predlog." },
          why: { en: "according to + source.", ru: "according to + источник.", uz: "according to + manba." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "In ___, the writer thinks young people should learn to use phones wisely.",
          answer: ["short", "summary", "brief"],
          tr: { ru: "Короче говоря, автор считает, что молодёжь должна научиться разумно пользоваться телефонами.", uz: "Qisqasi, muallif yoshlar telefondan oqilona foydalanishni o‘rganishi kerak deb hisoblaydi." },
          hint: { en: "In ___ = to say it very briefly.", ru: "In ___ = если говорить очень кратко.", uz: "In ___ = juda qisqa qilib aytganda." },
          why: { en: "In short / In summary / In brief introduce a very short conclusion.", ru: "In short / In summary / In brief вводят очень краткий вывод.", uz: "In short / In summary / In brief juda qisqa xulosani kiritadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e8", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "The main ___ of the article is that experts prefer a compromise.",
          answer: ["point", "idea", "message"],
          tr: { ru: "Главная мысль статьи в том, что эксперты предпочитают компромисс.", uz: "Maqolaning asosiy fikri shundaki, mutaxassislar murosani afzal ko‘radi." },
          hint: { en: "The main ___ = the most important idea.", ru: "The main ___ = самая важная мысль.", uz: "The main ___ = eng muhim fikr." },
          why: { en: "The main point / idea / message is that…", ru: "The main point / idea / message is that… — главная мысль в том, что…", uz: "The main point / idea / message is that… — asosiy fikr shundaki…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e9", kind: "fix", instr: FIX,
          sentence: "The text tells about a school that banned phones.", at: 2, answer: ["is"],
          hint: { en: "How do we introduce the topic of a text?", ru: "Как вводится тема текста?", uz: "Matn mavzusi qanday kiritiladi?" },
          why: { en: "The text is about… (not «tells about»).", ru: "The text is about… (а не «tells about»).", uz: "The text is about… («tells about» emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e10", kind: "fix", instr: FIX,
          sentence: "According for the article, phones distract students.", at: 1, answer: ["to"],
          hint: { en: "according + which preposition?", ru: "according + какой предлог?", uz: "according + qaysi predlog?" },
          why: { en: "According to the article, …", ru: "According to the article, …", uz: "According to the article, …" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e11", kind: "fix", instr: FIX,
          sentence: "The writer explain that some parents are worried.", at: 2, answer: ["explains"],
          hint: { en: "the writer = he / she.", ru: "the writer = he / she.", uz: "the writer = he / she." },
          why: { en: "Present simple, third person: The writer explains / says / suggests.", ru: "Present Simple, третье лицо: The writer explains / says / suggests.", uz: "Present Simple, uchinchi shaxs: The writer explains / says / suggests." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "is", "the", "main", "point", "of", "the", "article?"],
          tr: { ru: "Какова главная мысль статьи?", uz: "Maqolaning asosiy fikri nima?" },
          hint: { en: "What + is + the main point…?", ru: "What + is + the main point…?", uz: "What + is + the main point…?" },
          why: { en: "A wh-question with be: What is the main point of…?", ru: "Специальный вопрос с be: What is the main point of…?", uz: "be bilan maxsus so‘roq: What is the main point of…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e13", kind: "order", instr: ORDER,
          words: ["The", "writer", "explains", "why", "some", "parents", "disagree."],
          extra: ["about"],
          tr: { ru: "Автор объясняет, почему некоторые родители не согласны.", uz: "Muallif nega ba’zi ota-onalar qo‘shilmasligini tushuntiradi." },
          hint: { en: "Subject + explains + why + subject + verb.", ru: "Подлежащее + explains + why + подлежащее + глагол.", uz: "Ega + explains + why + ega + fe’l." },
          why: { en: "After why in a statement, use normal word order: why some parents disagree (no do).", ru: "После why в утвердительном предложении — прямой порядок слов: why some parents disagree (без do).", uz: "Darak gapda why dan keyin oddiy so‘z tartibi: why some parents disagree (do siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e14", kind: "listen", instr: LISTEN,
          say: "To sum up, Dr Karimova believes that small changes, like keeping phones out of the bedroom, can help young people sleep better.",
          prompt: "What is the speaker doing?",
          options: ["summarising the main point of a talk", "giving her own opinion about phones", "telling a funny story", "asking a question"], answer: 0,
          wrong: { 1: { en: "She reports what Dr Karimova believes, not her own opinion.", ru: "Она передаёт мнение доктора Каримовой, а не своё.", uz: "U o‘z fikrini emas, doktor Karimovaning fikrini yetkazmoqda." } },
          hint: { en: "Listen to the first three words.", ru: "Слушайте первые три слова.", uz: "Birinchi uch so‘zga quloq soling." },
          why: { en: "To sum up + Dr Karimova believes… = a summary of someone else's ideas.", ru: "To sum up + Dr Karimova believes… — краткое изложение чужих мыслей.", uz: "To sum up + Dr Karimova believes… — boshqa odam fikrlarining qisqacha bayoni." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e15", kind: "listen", instr: LISTEN,
          say: "The article is about a new app made by students. According to one farmer, it helped him use a quarter less water.",
          prompt: "Whose idea is it that the app saved a quarter of the water?",
          options: ["one farmer's", "the speaker's", "the students' teacher's", "the government's"], answer: 0,
          hint: { en: "Listen to what comes after according to.", ru: "Слушайте, что идёт после according to.", uz: "according to dan keyin nima kelishiga quloq soling." },
          why: { en: "According to one farmer = this is what the farmer says.", ru: "According to one farmer — так говорит фермер.", uz: "According to one farmer — buni fermer aytmoqda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-summary-e16", kind: "dict", instr: DICT,
          say: "The main point is that phones should be used wisely.",
          answer: ["The main point is that phones should be used wisely."],
          hint: { en: "Ten words. should + be + V3.", ru: "Десять слов. should + be + V3.", uz: "O‘nta so‘z. should + be + V3." },
          why: { en: "The main point is that + a full sentence.", ru: "The main point is that + полное предложение.", uz: "The main point is that + to‘liq gap." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Summarise the podcast from the previous lesson aloud. Listen and repeat these sentences, then say the summary again without looking, in under one minute.",
          ru: "Устно перескажите подкаст из прошлого урока. Послушайте и повторите эти предложения, а затем ещё раз произнесите краткое изложение, не глядя, меньше чем за минуту.",
          uz: "Oldingi darsdagi podkastni og‘zaki qisqacha bayon qiling. Bu gaplarni tinglang va takrorlang, keyin qaramasdan, bir daqiqadan kam vaqtda yana aytib bering.",
        },
        lines: [
          { voice: "f", text: "The podcast is about young people's digital habits.", tr: { ru: "Подкаст посвящён цифровым привычкам молодёжи.", uz: "Podkast yoshlarning raqamli odatlari haqida." } },
          { voice: "m", text: "According to the guest, students spend about five hours a day on their phones.", tr: { ru: "По словам гостьи, студенты проводят в телефонах около пяти часов в день.", uz: "Mehmonning aytishicha, talabalar kuniga taxminan besh soatni telefonda o‘tkazadi." } },
          { voice: "f2", text: "She explains that using a phone in bed means less sleep.", tr: { ru: "Она объясняет, что телефон в постели означает меньше сна.", uz: "U to‘shakda telefondan foydalanish kamroq uyqu degani ekanini tushuntiradi." } },
          { voice: "m2", text: "The main point is that small changes can make a big difference.", tr: { ru: "Главная мысль в том, что небольшие изменения могут многое изменить.", uz: "Asosiy fikr shundaki, kichik o‘zgarishlar katta farq yaratishi mumkin." } },
          { voice: "f", text: "In short, we should control our phones, not let them control us.", tr: { ru: "Короче говоря, мы должны управлять телефонами, а не позволять им управлять нами.", uz: "Qisqasi, telefonlarimizni biz boshqarishimiz kerak, ular bizni emas." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a summary (100–120 words) of the news story “Teenagers' app helps farmers save water” from the lesson Reading: the news. Use your own words, include the main idea of each paragraph, leave out quotes and small details, and don't add your opinion. Use at least four phrases from this lesson.",
          ru: "Напишите краткое изложение (100–120 слов) новости «Teenagers' app helps farmers save water» из урока Reading: the news. Пишите своими словами, передайте главную мысль каждого абзаца, опустите цитаты и мелкие детали и не добавляйте своё мнение. Используйте минимум четыре фразы из этого урока.",
          uz: "Reading: the news darsidagi «Teenagers' app helps farmers save water» yangiligining qisqacha bayonini yozing (100–120 so‘z). O‘z so‘zlaringiz bilan yozing, har bir xatboshining asosiy fikrini bering, iqtiboslar va mayda tafsilotlarni tushirib qoldiring va o‘z fikringizni qo‘shmang. Bu darsdagi kamida to‘rtta iborani ishlating.",
        },
        tips: [
          { en: "Plan first: write one key idea for each paragraph of the article (seven ideas), then join them.", ru: "Сначала составьте план: запишите по одной ключевой мысли для каждого абзаца статьи (семь мыслей), а потом соедините их.", uz: "Avval reja tuzing: maqolaning har bir xatboshisi uchun bittadan asosiy fikr yozing (yettita fikr), keyin ularni bog‘lang." },
          { en: "Paraphrase: created → made / developed, use less water → save water, promising → encouraging.", ru: "Перефразируйте: created → made / developed, use less water → save water, promising → encouraging.", uz: "Boshqacha ifodalang: created → made / developed, use less water → save water, promising → encouraging." },
          { en: "Check: no “ ” quotes, no I think, verbs in the present simple (the article says, explains, mentions).", ru: "Проверьте: нет цитат в кавычках, нет I think, глаголы в Present Simple (the article says, explains, mentions).", uz: "Tekshiring: qo‘shtirnoqli iqtiboslar yo‘q, I think yo‘q, fe’llar Present Simple da (the article says, explains, mentions)." },
        ],
        model: "The article is about a free phone app that three school students in Bukhara have developed to help farmers save water. The app gets information from small sensors in the ground and tells farmers when their fields need water. According to the article, one of the students had the idea because her grandfather never knew how much to water his plants, so the team made the app very easy to use.\n\nThe writer explains that more and more farmers are using it, and one farmer says he now uses about twenty-five per cent less water. This matters because the region is hot and dry. In short, the students hope their simple idea will help farmers in other places too.",
        modelTr: {
          ru: "Статья рассказывает о бесплатном приложении для телефона, которое трое школьников из Бухары разработали, чтобы помочь фермерам экономить воду. Приложение получает данные от маленьких датчиков в земле и сообщает фермерам, когда полям нужен полив. Согласно статье, одной из учениц пришла эта идея, потому что её дедушка никогда не знал, сколько поливать растения, поэтому команда сделала приложение очень простым. Автор объясняет, что им пользуется всё больше фермеров, а один фермер говорит, что теперь расходует примерно на двадцать пять процентов меньше воды. Это важно, потому что регион жаркий и засушливый. Короче говоря, ученики надеются, что их простая идея поможет фермерам и в других местах.",
          uz: "Maqola Buxorodagi uch maktab o‘quvchisi fermerlarga suv tejashda yordam berish uchun ishlab chiqqan bepul telefon ilovasi haqida. Ilova yerdagi kichik datchiklardan ma’lumot oladi va dalalarni qachon sug‘orish kerakligini fermerlarga aytadi. Maqolaga ko‘ra, o‘quvchilardan biriga bu g‘oya bobosi o‘simliklarini qancha sug‘orishni hech qachon bilmagani uchun kelgan, shuning uchun jamoa ilovani juda oson qilib yaratgan. Muallif undan foydalanayotgan fermerlar tobora ko‘payayotganini tushuntiradi, bir fermer esa endi taxminan yigirma besh foiz kam suv sarflayotganini aytadi. Bu muhim, chunki viloyat issiq va quruq. Qisqasi, o‘quvchilar ularning oddiy g‘oyasi boshqa joylardagi fermerlarga ham yordam berishiga umid qilishadi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-summary-q1", kind: "mc", instr: CHOOSE,
        prompt: "What should you NOT put in a summary?",
        options: ["your own opinion", "the main idea", "the topic", "the conclusion"], answer: 0,
        hint: { en: "A summary reports the writer's ideas.", ru: "Краткое изложение передаёт мысли автора.", uz: "Qisqacha bayon muallif fikrlarini yetkazadi." },
        why: { en: "Leave out your opinion, examples, quotes and small details.", ru: "Опускайте своё мнение, примеры, цитаты и мелкие детали.", uz: "O‘z fikringiz, misollar, iqtiboslar va mayda tafsilotlarni tushirib qoldiring." },
      },
      {
        id: "b1-summary-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "According ___ the experts, phones should be put away most of the time.",
        answer: ["to"],
        tr: { ru: "По мнению экспертов, большую часть времени телефоны должны быть убраны.", uz: "Mutaxassislarning fikricha, telefonlar ko‘p vaqt olib qo‘yilgan bo‘lishi kerak." },
        hint: { en: "according + ?", ru: "according + ?", uz: "according + ?" },
        why: { en: "according to + source.", ru: "according to + источник.", uz: "according to + manba." },
      },
      {
        id: "b1-summary-q3", kind: "fix", instr: FIX,
        sentence: "The article tells about a phone ban in a school.", at: 2, answer: ["is"],
        hint: { en: "The article ___ about…", ru: "The article ___ about…", uz: "The article ___ about…" },
        why: { en: "The article is about + topic.", ru: "The article is about + тема.", uz: "The article is about + mavzu." },
      },
      {
        id: "b1-summary-q4", kind: "mc",
        instr: { en: "Which is the best paraphrase?", ru: "Какой вариант лучше всего перефразирует фразу?", uz: "Qaysi variant eng yaxshi boshqacha ifoda?" },
        prompt: "Phones distract students.",
        options: ["Phones make it hard for students to concentrate.", "Phones distract the students.", "Students like phones."], answer: 0,
        wrong: { 1: { en: "This only adds the: it's still a copy.", ru: "Здесь просто добавлено the — это всё ещё копия.", uz: "Bu yerda faqat the qo‘shilgan — bu hali ham nusxa." } },
        hint: { en: "Same meaning, different words.", ru: "Тот же смысл, другие слова.", uz: "O‘sha ma’no, boshqa so‘zlar." },
        why: { en: "distract = make it hard to concentrate.", ru: "distract = мешать сосредоточиться.", uz: "distract = diqqatni jamlashga xalaqit bermoq." },
      },
      {
        id: "b1-summary-q5", kind: "order", instr: ORDER,
        words: ["The", "main", "point", "is", "that", "experts", "want", "a", "compromise."],
        tr: { ru: "Главная мысль в том, что эксперты хотят компромисса.", uz: "Asosiy fikr shundaki, mutaxassislar murosani istashadi." },
        hint: { en: "The main point is that + subject + verb.", ru: "The main point is that + подлежащее + глагол.", uz: "The main point is that + ega + fe’l." },
        why: { en: "The main point is that… introduces the key message.", ru: "The main point is that… вводит главную мысль.", uz: "The main point is that… asosiy xabarni kiritadi." },
      },
    ],
  },
];
