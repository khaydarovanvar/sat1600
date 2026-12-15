/* English Academy · unit a2-u10 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-health", level: "a2", unit: "a2-u10", title: "Health and illness",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to say how you feel, name common illnesses and symptoms (a headache, a sore throat, a cough, a temperature, flu, a cold), say which part of your body hurts and talk about medicine and the pharmacy.",
      ru: "Вы научитесь говорить о своём самочувствии, называть частые болезни и симптомы (головная боль, боль в горле, кашель, температура, грипп, простуда), говорить, что у вас болит, и говорить о лекарствах и аптеке.",
      uz: "Siz o‘zingizni qanday his qilayotganingizni aytish, keng tarqalgan kasalliklar va alomatlarni (bosh og‘rig‘i, tomoq og‘rig‘i, yo‘tal, isitma, gripp, shamollash) nomlash, tanangizning qaysi qismi og‘riyotganini aytish hamda dori va dorixona haqida gapirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Saying what is wrong", ru: "Как сказать, что с вами", uz: "Nima bo‘lganini qanday aytish kerak" },
        body: {
          en: "When someone looks ill, people ask: What's the matter? or What's wrong? In English we usually HAVE an illness: I've got a headache. She has a cold. Most illnesses take the article a: a headache, a cold, a cough, a sore throat, a temperature. Flu is different: I've got flu or I've got the flu (never a flu). To talk about one part of your body, use hurt: My leg hurts. My eyes hurt. To talk about how you feel, use feel + adjective: I feel sick. I feel dizzy. I feel better today.",
          ru: "Если человек плохо выглядит, его спрашивают: What's the matter? или What's wrong? (Что случилось?) В английском болезнь «имеют» — глагол have: I've got a headache (У меня болит голова). She has a cold (Она простужена). С большинством болезней нужен артикль a: a headache, a cold, a cough, a sore throat, a temperature. Flu (грипп) — исключение: I've got flu или I've got the flu (никогда не a flu). Если болит часть тела, используйте hurt: My leg hurts (У меня болит нога). My eyes hurt. О самочувствии говорят feel + прилагательное: I feel sick (Меня тошнит), I feel dizzy (Кружится голова), I feel better today (Сегодня мне лучше).",
          uz: "Biror kishi kasal ko‘rinsa, undan What's the matter? yoki What's wrong? (Nima bo‘ldi?) deb so‘rashadi. Ingliz tilida kasallik «bor» bo‘ladi — have fe’li ishlatiladi: I've got a headache (Boshim og‘riyapti). She has a cold (U shamollagan). Ko‘pchilik kasalliklar bilan a artikli keladi: a headache, a cold, a cough, a sore throat, a temperature. Flu (gripp) — istisno: I've got flu yoki I've got the flu (hech qachon a flu emas). Tananing bir qismi og‘risa, hurt ishlatiladi: My leg hurts (Oyog‘im og‘riyapti). My eyes hurt. O‘zingizni qanday his qilishingizni feel + sifat bilan aytasiz: I feel sick (Ko‘nglim aynayapti), I feel dizzy (Boshim aylanyapti), I feel better today (Bugun o‘zimni yaxshiroq his qilyapman).",
        },
        rules: [
          { en: "have / have got + a + illness: I've got a cough. He has a sore throat. Do you have a temperature?", ru: "have / have got + a + болезнь: I've got a cough. He has a sore throat. Do you have a temperature? (У тебя есть температура?)", uz: "have / have got + a + kasallik: I've got a cough. He has a sore throat. Do you have a temperature? (Isitmang bormi?)" },
          { en: "No a with flu: I've got flu. / I've got the flu.", ru: "С flu нет артикля a: I've got flu. / I've got the flu.", uz: "flu bilan a ishlatilmaydi: I've got flu. / I've got the flu." },
          { en: "body part + hurts / hurt: My head hurts. My feet hurt. (one part → hurts, two or more → hurt)", ru: "часть тела + hurts / hurt: My head hurts. My feet hurt. (одна часть → hurts, несколько → hurt)", uz: "tana qismi + hurts / hurt: My head hurts. My feet hurt. (bitta qism → hurts, bir nechta → hurt)" },
          { en: "-ache words: headache, toothache, stomachache, backache, earache. ache sounds /eɪk/, like cake.", ru: "Слова на -ache: headache (головная боль), toothache (зубная боль), stomachache (боль в животе), backache (боль в спине), earache (боль в ухе). ache читается /eɪk/, как cake.", uz: "-ache bilan tugaydigan so‘zlar: headache (bosh og‘rig‘i), toothache (tish og‘rig‘i), stomachache (qorin og‘rig‘i), backache (bel og‘rig‘i), earache (quloq og‘rig‘i). ache /eɪk/ deb o‘qiladi, cake kabi." },
          { en: "Not: I feel myself bad. Say: I feel bad / ill / sick. (feel has no myself)", ru: "Не говорите I feel myself bad (дословно «чувствую себя»). Правильно: I feel bad / ill / sick. После feel не нужно myself.", uz: "I feel myself bad demang. To‘g‘ri: I feel bad / ill / sick. feel dan keyin myself kerak emas." },
        ],
        pattern: "I've got + a headache / a cold / a cough · I've got (the) flu · My + body part + hurts · I feel + sick / dizzy / ill",
      },
      {
        t: "explain",
        head: { en: "Injuries, medicine and getting better", ru: "Травмы, лекарства и выздоровление", uz: "Jarohatlar, dorilar va tuzalish" },
        body: {
          en: "An injury happens when you hurt yourself, for example in sport: I hurt my knee. He broke his arm. She cut her finger. When you are ill, you take medicine (tablets or syrup). You buy medicine at a pharmacy (in British English also a chemist's). For some medicine you need a prescription, a paper from the doctor. Useful phrases: I'm ill. I don't feel well. I need to stay in bed. I hope you get better soon! Strategy: when you explain a problem, say WHAT (I've got a cough), WHERE (it hurts here, in my chest) and HOW BAD (a bad cough, a high temperature).",
          ru: "Травма (injury) — это когда вы поранились, например на тренировке: I hurt my knee (Я ушиб колено). He broke his arm (Он сломал руку). She cut her finger (Она порезала палец). Когда болеете, вы принимаете лекарство — take medicine (таблетки или сироп). Лекарства покупают в аптеке — pharmacy (в британском английском также chemist's). На некоторые лекарства нужен рецепт — prescription, бумага от врача. Полезные фразы: I'm ill (Я болею). I don't feel well (Мне нехорошо). I need to stay in bed (Мне надо лежать в постели). I hope you get better soon! (Выздоравливай скорее!) Стратегия: объясняя проблему, скажите ЧТО (I've got a cough), ГДЕ (it hurts here, in my chest — болит здесь, в груди) и НАСКОЛЬКО СИЛЬНО (a bad cough — сильный кашель, a high temperature — высокая температура).",
          uz: "Jarohat (injury) — o‘zingizni shikastlaganingizda, masalan, sport paytida bo‘ladi: I hurt my knee (Tizzamni lat yedirdim). He broke his arm (U qo‘lini sindirdi). She cut her finger (U barmog‘ini kesib oldi). Kasal bo‘lganda dori ichasiz — take medicine (tabletka yoki sirop). Dori dorixonadan olinadi — pharmacy (Britaniya ingliz tilida chemist's ham deyiladi). Ba’zi dorilar uchun retsept — prescription, ya’ni shifokor yozib bergan qog‘oz kerak. Foydali iboralar: I'm ill (Kasalman). I don't feel well (O‘zimni yaxshi his qilmayapman). I need to stay in bed (To‘shakda yotishim kerak). I hope you get better soon! (Tezroq tuzalib keting!) Strategiya: muammoni tushuntirayotganda NIMA (I've got a cough), QAYERDA (it hurts here, in my chest — shu yerim, ko‘kragim og‘riyapti) va QANCHALIK KUCHLI (a bad cough — kuchli yo‘tal, a high temperature — yuqori isitma) ekanini ayting.",
        },
        rules: [
          { en: "hurt / break / cut + my / your / his / her + body part: I hurt my back. (past of hurt = hurt)", ru: "hurt / break / cut + my / your / his / her + часть тела: I hurt my back. (прошедшее от hurt = hurt). По-английски нужно притяжательное местоимение: my back, а не the back.", uz: "hurt / break / cut + my / your / his / her + tana qismi: I hurt my back. (hurt ning o‘tgan zamoni ham hurt). Ingliz tilida egalik olmoshi kerak: my back, the back emas." },
          { en: "ill / sick = not well. In British English I feel sick often means “I want to vomit”.", ru: "ill / sick = нездоров. В британском английском I feel sick чаще значит «меня тошнит».", uz: "ill / sick = kasal. Britaniya ingliz tilida I feel sick ko‘pincha «ko‘nglim aynayapti» degani." },
          { en: "I'm cold = I need a warm jumper. I've got a cold = I'm ill (a runny nose, sneezing).", ru: "I'm cold = мне холодно (я замёрз). I've got a cold = я простыл (насморк, чихаю).", uz: "I'm cold = sovqotyapman. I've got a cold = shamollaganman (burun oqyapti, aksiryapman)." },
          { en: "a high temperature (not a big temperature): I've got a high temperature, thirty-nine.", ru: "a high temperature — высокая температура (не big temperature): I've got a high temperature, thirty-nine.", uz: "a high temperature — yuqori isitma (big temperature emas): I've got a high temperature, thirty-nine." },
        ],
        pattern: "What's the matter? → I've got… / My … hurts / I feel… · take medicine · get a prescription · go to the pharmacy",
      },
      {
        t: "examples",
        items: [
          { en: "What's the matter, Aziz? You look pale.", tr: { ru: "Что случилось, Азиз? Ты бледный.", uz: "Nima bo‘ldi, Aziz? Rangingiz oqarib ketibdi." }, hl: "What's the matter" },
          {
            en: "I've got a terrible headache.", tr: { ru: "У меня ужасно болит голова.", uz: "Boshim qattiq og‘riyapti." }, hl: "a terrible headache",
            note: { en: "Remember a: I've got a headache, not “I've got headache”.", ru: "Не забудьте a: I've got a headache, а не «I've got headache».", uz: "a ni unutmang: I've got a headache, “I've got headache” emas." },
          },
          { en: "Madina has a sore throat and a bad cough.", tr: { ru: "У Мадины болит горло и сильный кашель.", uz: "Madinaning tomog‘i og‘riyapti va qattiq yo‘talyapti." }, hl: "a sore throat" },
          { en: "Do you have a temperature? — Yes, thirty-eight and a half.", tr: { ru: "У тебя есть температура? — Да, тридцать восемь с половиной.", uz: "Isitmang bormi? — Ha, o‘ttiz sakkiz yarim." }, hl: "a temperature" },
          {
            en: "Timur can't come to school. He's got flu.", tr: { ru: "Тимур не может прийти в школу. У него грипп.", uz: "Timur maktabga kela olmaydi. U gripp bo‘lib qolgan." }, hl: "He's got flu",
            note: { en: "flu or the flu, never a flu.", ru: "flu или the flu, но никогда не a flu.", uz: "flu yoki the flu, lekin hech qachon a flu emas." },
          },
          { en: "My back hurts after the football match.", tr: { ru: "После футбольного матча у меня болит спина.", uz: "Futbol o‘yinidan keyin belim og‘riyapti." }, hl: "My back hurts" },
          { en: "I feel dizzy when I stand up.", tr: { ru: "У меня кружится голова, когда я встаю.", uz: "O‘rnimdan turganimda boshim aylanadi." }, hl: "I feel dizzy" },
          { en: "Olga hurt her ankle on the stairs.", tr: { ru: "Ольга подвернула (ушибла) лодыжку на лестнице.", uz: "Olga zinada to‘pig‘ini lat yedirdi." }, hl: "hurt her ankle" },
          { en: "Take this medicine three times a day.", tr: { ru: "Принимайте это лекарство три раза в день.", uz: "Bu dorini kuniga uch mahal iching." }, hl: "Take this medicine" },
          { en: "You can't buy these tablets without a prescription.", tr: { ru: "Эти таблетки нельзя купить без рецепта.", uz: "Bu tabletkalarni retseptsiz sotib olib bo‘lmaydi." }, hl: "without a prescription" },
          { en: "Is there a pharmacy near here?", tr: { ru: "Здесь поблизости есть аптека?", uz: "Bu yerga yaqin dorixona bormi?" }, hl: "a pharmacy" },
          { en: "I hope you get better soon!", tr: { ru: "Надеюсь, ты скоро поправишься!", uz: "Tezroq tuzalib ketishingni tilayman!" }, hl: "get better soon" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "headache", ipa: "/ˈhed.eɪk/", pos: "noun", def: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" }, tr: { ru: "головная боль", uz: "bosh og‘rig‘i" }, ex: "I've got a headache. Can you turn off the music?", exTr: { ru: "У меня болит голова. Можешь выключить музыку?", uz: "Boshim og‘riyapti. Musiqani o‘chira olasanmi?" } },
          { w: "sore throat", ipa: "/ˌsɔː ˈθrəʊt/", pos: "noun", def: { en: "a pain in your throat, it hurts when you swallow", ru: "боль в горле, больно глотать", uz: "tomoqdagi og‘riq, yutganda og‘riydi" }, tr: { ru: "боль в горле", uz: "tomoq og‘rig‘i" }, ex: "Drink warm tea for your sore throat.", exTr: { ru: "Пей тёплый чай от боли в горле.", uz: "Tomog‘ing og‘rigani uchun iliq choy ich." } },
          { w: "cough", ipa: "/kɒf/", pos: "noun / verb", def: { en: "when air comes out of your throat with a loud noise", ru: "когда воздух с шумом выходит из горла", uz: "havo tomoqdan shovqin bilan chiqishi" }, tr: { ru: "кашель; кашлять", uz: "yo‘tal; yo‘talmoq" }, ex: "He has had a cough for a week.", exTr: { ru: "У него кашель уже неделю.", uz: "U bir haftadan beri yo‘talyapti." } },
          { w: "temperature", ipa: "/ˈtem.prə.tʃə/", pos: "noun", def: { en: "when your body is hotter than normal (also a fever)", ru: "когда тело горячее, чем обычно (также fever)", uz: "tana odatdagidan issiqroq bo‘lishi (fever ham deyiladi)" }, tr: { ru: "температура, жар", uz: "isitma, harorat" }, ex: "She's got a high temperature, so she's in bed.", exTr: { ru: "У неё высокая температура, поэтому она в постели.", uz: "Uning isitmasi baland, shuning uchun to‘shakda yotibdi." } },
          { w: "flu", ipa: "/fluː/", pos: "noun", def: { en: "an illness like a bad cold, with a temperature and pain in your body", ru: "болезнь, похожая на сильную простуду, с температурой и ломотой в теле", uz: "kuchli shamollashga o‘xshash, isitma va badan og‘rig‘i bilan kechadigan kasallik" }, tr: { ru: "грипп", uz: "gripp" }, ex: "Half of my class has got flu.", exTr: { ru: "Половина моего класса болеет гриппом.", uz: "Sinfimizning yarmi gripp bo‘lib qolgan." } },
          { w: "cold", ipa: "/kəʊld/", pos: "noun", def: { en: "a common illness: your nose runs and you sneeze", ru: "частая болезнь: течёт из носа, вы чихаете", uz: "keng tarqalgan kasallik: burun oqadi, aksirasiz" }, tr: { ru: "простуда", uz: "shamollash" }, ex: "I've got a cold, so I'm staying at home.", exTr: { ru: "Я простыл, поэтому сижу дома.", uz: "Shamollaganman, shuning uchun uyda qolyapman." } },
          { w: "sick", ipa: "/sɪk/", pos: "adjective", def: { en: "ill; in British English I feel sick = I want to vomit", ru: "больной; в британском английском I feel sick = меня тошнит", uz: "kasal; Britaniya ingliz tilida I feel sick = ko‘nglim aynayapti" }, tr: { ru: "больной; тошно", uz: "kasal; ko‘ngil aynishi" }, ex: "I ate too much cake and now I feel sick.", exTr: { ru: "Я съел слишком много торта, и теперь меня тошнит.", uz: "Juda ko‘p tort yeb qo‘ydim, endi ko‘nglim aynayapti." } },
          { w: "dizzy", ipa: "/ˈdɪz.i/", pos: "adjective", def: { en: "feeling that everything is going round", ru: "ощущение, что всё вокруг кружится", uz: "hamma narsa aylanayotgandek tuyg‘u" }, tr: { ru: "голова кружится", uz: "boshi aylanyapti" }, ex: "I feel dizzy. I need to sit down.", exTr: { ru: "У меня кружится голова. Мне надо сесть.", uz: "Boshim aylanyapti. O‘tirishim kerak." } },
          { w: "hurt", ipa: "/hɜːt/", pos: "verb", def: { en: "to give pain; also to injure a part of your body (hurt – hurt – hurt)", ru: "болеть; также поранить, ушибить часть тела (hurt – hurt – hurt)", uz: "og‘rimoq; shuningdek, tana qismini shikastlamoq (hurt – hurt – hurt)" }, tr: { ru: "болеть; ушибить", uz: "og‘rimoq; shikastlamoq" }, ex: "My feet hurt after the long walk.", exTr: { ru: "После долгой прогулки у меня болят ноги.", uz: "Uzoq sayrdan keyin oyoqlarim og‘riyapti." } },
          { w: "ache", ipa: "/eɪk/", pos: "noun / verb", def: { en: "a long, not very strong pain; often in words like headache", ru: "долгая, не очень сильная боль; часто в словах вроде headache", uz: "uzoq davom etadigan, unchalik kuchli bo‘lmagan og‘riq; ko‘pincha headache kabi so‘zlarda" }, tr: { ru: "ноющая боль; ныть", uz: "zirqirash; zirqiramoq" }, ex: "My legs ache after the gym.", exTr: { ru: "После спортзала у меня ноют ноги.", uz: "Sport zalidan keyin oyoqlarim zirqirayapti." } },
          { w: "injury", ipa: "/ˈɪn.dʒər.i/", pos: "noun", def: { en: "damage to your body, for example in an accident or in sport", ru: "повреждение тела, например при несчастном случае или в спорте", uz: "tananing shikastlanishi, masalan, baxtsiz hodisa yoki sportda" }, tr: { ru: "травма", uz: "jarohat" }, ex: "He can't play this week because of an injury.", exTr: { ru: "Он не может играть на этой неделе из-за травмы.", uz: "U jarohati sababli bu hafta o‘ynay olmaydi." } },
          { w: "medicine", ipa: "/ˈmed.sən/", pos: "noun", def: { en: "something you take (tablets, syrup) to get better", ru: "то, что принимают (таблетки, сироп), чтобы выздороветь", uz: "tuzalish uchun ichiladigan narsa (tabletka, sirop)" }, tr: { ru: "лекарство", uz: "dori" }, ex: "Don't forget to take your medicine.", exTr: { ru: "Не забудь принять лекарство.", uz: "Doringni ichishni unutma." } },
          { w: "pharmacy", ipa: "/ˈfɑː.mə.si/", pos: "noun", def: { en: "a shop that sells medicine (British also: chemist's)", ru: "магазин, где продают лекарства (в Британии также chemist's)", uz: "dori sotiladigan do‘kon (Britaniyada chemist's ham deyiladi)" }, tr: { ru: "аптека", uz: "dorixona" }, ex: "The pharmacy on the corner is open until ten.", exTr: { ru: "Аптека на углу открыта до десяти.", uz: "Burchakdagi dorixona soat o‘ngacha ochiq." } },
          { w: "prescription", ipa: "/prɪˈskrɪp.ʃən/", pos: "noun", def: { en: "a paper from a doctor that says which medicine you need", ru: "бумага от врача, где написано, какое лекарство вам нужно", uz: "qaysi dori kerakligi yozilgan shifokor qog‘ozi" }, tr: { ru: "рецепт", uz: "retsept" }, ex: "The doctor gave me a prescription for some tablets.", exTr: { ru: "Врач выписал мне рецепт на таблетки.", uz: "Shifokor menga tabletkalar uchun retsept yozib berdi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Mum", voice: "f", text: "Aziz, it's eight o'clock. Why are you still in bed? What's the matter?", tr: { ru: "Азиз, уже восемь часов. Почему ты ещё в постели? Что случилось?", uz: "Aziz, soat sakkiz bo‘ldi. Nega hali ham yotibsan? Nima bo‘ldi?" } },
          { who: "Aziz", voice: "m", text: "I don't feel well, Mum. I've got a terrible headache and a sore throat.", tr: { ru: "Мне нехорошо, мама. У меня ужасно болит голова и горло.", uz: "O‘zimni yaxshi his qilmayapman, oyi. Boshim qattiq og‘riyapti, tomog‘im ham og‘riyapti." } },
          { who: "Mum", voice: "f", text: "Oh dear. Have you got a temperature? Let me check… Yes, thirty-eight. That's quite high.", tr: { ru: "Ох. У тебя есть температура? Дай проверю… Да, тридцать восемь. Довольно высокая.", uz: "Voy. Isitmang bormi? Tekshirib ko‘ray… Ha, o‘ttiz sakkiz. Ancha baland." } },
          { who: "Aziz", voice: "m", text: "And my whole body aches. I feel a bit dizzy too.", tr: { ru: "И у меня всё тело ломит. И голова немного кружится.", uz: "Butun badanim zirqirayapti. Boshim ham biroz aylanyapti." } },
          { who: "Mum", voice: "f", text: "I think you've got flu. Half of your class is ill this week.", tr: { ru: "Думаю, у тебя грипп. На этой неделе половина твоего класса болеет.", uz: "Menimcha, gripp bo‘lib qolibsan. Bu hafta sinfingizning yarmi kasal." } },
          { who: "Aziz", voice: "m", text: "But I've got a football match on Saturday!", tr: { ru: "Но у меня в субботу футбольный матч!", uz: "Lekin shanba kuni futbol o‘yinim bor-ku!" } },
          { who: "Mum", voice: "f", text: "Sorry, no football. You need to stay in bed. I'll call the doctor and go to the pharmacy for some medicine.", tr: { ru: "Извини, никакого футбола. Тебе нужно лежать в постели. Я позвоню врачу и схожу в аптеку за лекарством.", uz: "Kechirasan, futbol yo‘q. To‘shakda yotishing kerak. Men shifokorga qo‘ng‘iroq qilaman va dorixonadan dori olib kelaman." } },
          { who: "Aziz", voice: "m", text: "OK. Can I have some hot tea with lemon, please?", tr: { ru: "Ладно. Можно мне горячего чая с лимоном?", uz: "Mayli. Limonli issiq choy bera olasizmi?" } },
          { who: "Mum", voice: "f", text: "Of course. I hope you get better soon.", tr: { ru: "Конечно. Надеюсь, ты скоро поправишься.", uz: "Albatta. Tezroq tuzalib ketgin." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have headache.", right: "I have a headache.",
            why: { en: "Russian and Uzbek have no articles, so learners forget a. Most illnesses need a: a headache, a cold, a cough.", ru: "В русском нет артиклей, поэтому a часто теряют. С большинством болезней нужен a: a headache, a cold, a cough.", uz: "O‘zbek tilida artikl yo‘q, shuning uchun a tushib qoladi. Ko‘pchilik kasalliklar bilan a kerak: a headache, a cold, a cough." },
          },
          {
            wrong: "I have a flu.", right: "I have flu. / I have the flu.",
            why: { en: "flu is different: no a. Say flu or the flu.", ru: "flu — исключение: без a. Говорите flu или the flu.", uz: "flu — istisno: a siz. flu yoki the flu deng." },
          },
          {
            wrong: "I feel myself bad.", right: "I feel bad. / I don't feel well.",
            why: { en: "Don't translate «чувствую себя» word for word. In English feel needs no myself.", ru: "Не переводите «чувствую себя» дословно. По-английски после feel не нужно myself.", uz: "«o‘zimni his qilyapman» ni so‘zma-so‘z tarjima qilmang. Ingliz tilida feel dan keyin myself kerak emas." },
          },
          {
            wrong: "My head is ill.", right: "My head hurts. / I've got a headache.",
            why: { en: "ill is about the whole person (I'm ill). For one part of the body use hurts or -ache.", ru: "ill говорят о человеке целиком (I'm ill). Если болит часть тела, используйте hurts или -ache.", uz: "ill butun odam haqida aytiladi (I'm ill). Tananing bir qismi og‘risa, hurts yoki -ache ishlating." },
          },
          {
            wrong: "I'm cold. I sneeze all day. (meaning: I'm ill)", right: "I've got a cold. I sneeze all day.",
            why: { en: "I'm cold = I feel the low temperature. I've got a cold = I have the illness.", ru: "I'm cold = мне холодно. I've got a cold = я простужен (болезнь).", uz: "I'm cold = sovqotyapman. I've got a cold = shamollaganman (kasallik)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-health-e1", kind: "match",
          instr: { en: "Match the illness with its meaning.", ru: "Соедините болезнь с её значением.", uz: "Kasallikni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "a headache", m: { en: "a pain in your head", ru: "боль в голове", uz: "boshdagi og‘riq" } },
            { en: "a sore throat", m: { en: "it hurts when you swallow", ru: "больно глотать", uz: "yutganda og‘riydi" } },
            { en: "a temperature", m: { en: "your body is too hot", ru: "тело слишком горячее", uz: "tana juda issiq" } },
            { en: "a cold", m: { en: "your nose runs and you sneeze", ru: "течёт из носа, вы чихаете", uz: "burun oqadi, aksirasiz" } },
            { en: "an injury", m: { en: "damage to your body, e.g. in sport", ru: "повреждение тела, например в спорте", uz: "tana shikastlanishi, masalan, sportda" } },
          ],
          hint: { en: "head → headache; throat → sore throat.", ru: "head (голова) → headache; throat (горло) → sore throat.", uz: "head (bosh) → headache; throat (tomoq) → sore throat." },
          why: { en: "headache = head pain; sore throat = throat pain; temperature = hot body; cold = runny nose; injury = damage from an accident or sport.", ru: "headache — боль в голове; sore throat — боль в горле; temperature — жар; cold — насморк, простуда; injury — травма.", uz: "headache — bosh og‘rig‘i; sore throat — tomoq og‘rig‘i; temperature — isitma; cold — shamollash; injury — jarohat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e2", kind: "mc", instr: CHOOSE,
          prompt: "I can't read any more. I've got ___ headache.",
          options: ["a", "the", "—", "an"], answer: 0,
          wrong: {
            2: { en: "headache is countable, so it needs an article.", ru: "headache — исчисляемое, ему нужен артикль.", uz: "headache sanaladigan ot, unga artikl kerak." },
            3: { en: "an goes before a vowel sound. headache starts with /h/.", ru: "an ставится перед гласным звуком, а headache начинается с /h/.", uz: "an unli tovushdan oldin keladi, headache esa /h/ bilan boshlanadi." },
          },
          hint: { en: "One headache, first time we talk about it.", ru: "Одна головная боль, упоминаем впервые.", uz: "Bitta bosh og‘rig‘i, birinchi marta aytilyapti." },
          why: { en: "I've got a headache. Most illnesses take a.", ru: "I've got a headache. С большинством болезней — артикль a.", uz: "I've got a headache. Ko‘pchilik kasalliklar bilan a keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e3", kind: "mc", instr: CHOOSE,
          prompt: "Aziz has a runny nose and he sneezes all the time. He says:",
          options: ["I'm cold.", "I've got a cold.", "I'm a cold.", "I have cold."], answer: 1,
          wrong: {
            0: { en: "I'm cold = the weather is cold for me. It's not an illness.", ru: "I'm cold = мне холодно. Это не болезнь.", uz: "I'm cold = sovqotyapman. Bu kasallik emas." },
            3: { en: "Don't forget the article: a cold.", ru: "Не забудьте артикль: a cold.", uz: "Artiklni unutmang: a cold." },
          },
          hint: { en: "We HAVE an illness.", ru: "Болезнь мы «имеем» — have.", uz: "Kasallik bilan have ishlatiladi." },
          why: { en: "I've got a cold = I'm ill with a runny nose and sneezing.", ru: "I've got a cold = я простужен: насморк, чихание.", uz: "I've got a cold = shamollaganman: burun oqishi, aksirish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e4", kind: "fill", instr: FILL_VERB,
          prompt: "I can't play football today. My back ___ (hurt).",
          answer: ["hurts", "aches"],
          tr: { ru: "Я не могу сегодня играть в футбол. У меня болит спина.", uz: "Bugun futbol o‘ynay olmayman. Belim og‘riyapti." },
          hint: { en: "my back = it. Present simple.", ru: "my back = it. Present Simple.", uz: "my back = it. Present Simple." },
          why: { en: "My back hurts. One part of the body = it, so add -s.", ru: "My back hurts. Одна часть тела = it, поэтому -s.", uz: "My back hurts. Tananing bitta qismi = it, shuning uchun -s qo‘shiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Everything is going round and round. I feel ___.",
          answer: ["dizzy"],
          tr: { ru: "Всё вокруг кружится. У меня кружится голова.", uz: "Hamma narsa aylanyapti. Boshim aylanyapti." },
          hint: { en: "It starts with d and has a double z.", ru: "Начинается на d, в середине двойная z.", uz: "d harfi bilan boshlanadi, o‘rtasida ikkita z bor." },
          why: { en: "I feel dizzy = my head is going round.", ru: "I feel dizzy = голова кружится.", uz: "I feel dizzy = boshim aylanyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e6", kind: "fix", instr: FIX,
          sentence: "My eyes hurts when I read in the evening.", at: 2, answer: ["hurt", "ache"],
          hint: { en: "my eyes = they.", ru: "my eyes = they.", uz: "my eyes = they." },
          why: { en: "My eyes hurt. Two eyes = plural, so no -s.", ru: "My eyes hurt. Два глаза — множественное число, поэтому без -s.", uz: "My eyes hurt. Ikki ko‘z — ko‘plik, shuning uchun -s yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e7", kind: "fix", instr: FIX,
          sentence: "Olga has a flu and a high temperature.", at: 2, answer: ["the"],
          hint: { en: "flu is different from a cold.", ru: "flu — не как a cold.", uz: "flu — a cold kabi emas." },
          why: { en: "Olga has the flu (or Olga has flu). Never a flu.", ru: "Olga has the flu (или Olga has flu). Никогда не a flu.", uz: "Olga has the flu (yoki Olga has flu). Hech qachon a flu emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I've got a sore throat.", "My stomach hurts.", "I've got headache.", "I feel myself ill.", "She has a bad cough."], answer: [0, 1, 4],
          hint: { en: "Check the articles and the verb feel.", ru: "Проверьте артикли и глагол feel.", uz: "Artikllar va feel fe’lini tekshiring." },
          why: { en: "“I've got headache” needs a; “I feel myself ill” should be I feel ill.", ru: "В «I've got headache» нужен a; вместо «I feel myself ill» говорят I feel ill.", uz: "“I've got headache” da a kerak; “I feel myself ill” o‘rniga I feel ill deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e9", kind: "order", instr: ORDER_Q,
          words: ["What's", "the", "matter", "with", "your", "leg?"],
          tr: { ru: "Что у тебя с ногой?", uz: "Oyog‘ingga nima bo‘ldi?" },
          hint: { en: "What's the matter + with + body part?", ru: "What's the matter + with + часть тела?", uz: "What's the matter + with + tana qismi?" },
          why: { en: "What's the matter with your leg? — a common question when someone looks hurt.", ru: "What's the matter with your leg? — частый вопрос, если человек выглядит травмированным.", uz: "What's the matter with your leg? — biror kishi jarohatlangan ko‘rinsa beriladigan odatiy savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e10", kind: "order", instr: ORDER,
          words: ["She", "took", "some", "medicine", "for", "her", "cough."],
          tr: { ru: "Она приняла лекарство от кашля.", uz: "U yo‘tal uchun dori ichdi." },
          hint: { en: "take medicine FOR an illness.", ru: "take medicine FOR + болезнь (лекарство ОТ…).", uz: "take medicine FOR + kasallik (…ga qarshi dori)." },
          why: { en: "She took some medicine for her cough. In English: medicine for (not from) a cough.", ru: "She took some medicine for her cough. По-английски medicine for, а не from («от кашля»).", uz: "She took some medicine for her cough. Ingliz tilida medicine for deyiladi, from emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e11", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "The doctor gave me a ___, and I took it to the pharmacy to get my tablets.",
          answer: ["prescription"],
          tr: { ru: "Врач выписал мне рецепт, и я отнёс его в аптеку, чтобы получить таблетки.", uz: "Shifokor menga retsept yozib berdi, men uni tabletkalarni olish uchun dorixonaga olib bordim." },
          hint: { en: "A paper from the doctor. It starts with pre-.", ru: "Бумага от врача. Начинается на pre-.", uz: "Shifokordan qog‘oz. pre- bilan boshlanadi." },
          why: { en: "prescription = the doctor's paper for medicine. Careful: Russian «рецепт» for cooking is recipe.", ru: "prescription — рецепт врача. Осторожно: кулинарный «рецепт» — это recipe.", uz: "prescription — shifokor retsepti. Ehtiyot bo‘ling: taom retsepti — recipe." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e12", kind: "mc", instr: CHOOSE,
          prompt: "How do you say the end of headache and stomachache?",
          options: ["/eɪk/, like cake", "/eɪtʃ/, like the letter H", "/ɑːtʃ/, like March"], answer: 0,
          hint: { en: "ch in ache sounds like k.", ru: "ch в ache звучит как k.", uz: "ache dagi ch k kabi eshitiladi." },
          why: { en: "ache /eɪk/: headache /ˈhed.eɪk/, toothache /ˈtuːθ.eɪk/.", ru: "ache /eɪk/: headache /ˈhed.eɪk/, toothache /ˈtuːθ.eɪk/.", uz: "ache /eɪk/: headache /ˈhed.eɪk/, toothache /ˈtuːθ.eɪk/." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e13", kind: "listen", instr: LISTEN,
          say: "I've got a terrible headache and a high temperature, so I'm staying in bed today.",
          prompt: "What's wrong with the speaker?",
          options: ["A headache and a temperature", "A sore throat and a cough", "A pain in his leg", "A stomachache"], answer: 0,
          hint: { en: "Listen for two problems after I've got.", ru: "Слушайте две проблемы после I've got.", uz: "I've got dan keyingi ikkita muammoga quloq soling." },
          why: { en: "I've got a terrible headache and a high temperature.", ru: "I've got a terrible headache and a high temperature — головная боль и высокая температура.", uz: "I've got a terrible headache and a high temperature — bosh og‘rig‘i va yuqori isitma." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e14", kind: "listen", instr: LISTEN,
          say: "Doctor, I feel dizzy when I stand up, and I feel sick in the mornings.",
          prompt: "When does the woman feel sick?",
          options: ["In the mornings", "In the evenings", "When she stands up", "After lunch"], answer: 0,
          wrong: {
            2: { en: "That's when she feels dizzy, not sick.", ru: "Тогда у неё кружится голова, а не тошнит.", uz: "O‘shanda uning boshi aylanadi, ko‘ngli aynimaydi." },
          },
          hint: { en: "Two problems: dizzy and sick. Listen to the end.", ru: "Две проблемы: dizzy и sick. Дослушайте до конца.", uz: "Ikki muammo: dizzy va sick. Oxirigacha tinglang." },
          why: { en: "I feel dizzy when I stand up, and I feel sick in the mornings.", ru: "Голова кружится, когда она встаёт, а тошнит по утрам.", uz: "O‘rnidan turganda boshi aylanadi, ertalab esa ko‘ngli aynaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e15", kind: "dict", instr: DICT,
          say: "I've got a sore throat and a bad cough.",
          answer: ["I've got a sore throat and a bad cough.", "I have got a sore throat and a bad cough."],
          hint: { en: "Two illnesses, each with a.", ru: "Две болезни, обе с a.", uz: "Ikkita kasallik, har biri a bilan." },
          why: { en: "I've got a sore throat and a bad cough. Spelling: throat, cough.", ru: "I've got a sore throat and a bad cough. Обратите внимание на написание: throat, cough.", uz: "I've got a sore throat and a bad cough. Yozilishiga e’tibor bering: throat, cough." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-e16", kind: "mc", instr: CHOOSE,
          prompt: "Your friend says: “I've got flu.” What do you say?",
          options: ["Oh no! I hope you get better soon.", "Congratulations!", "Me too, I'm cold.", "Have a nice flu!"], answer: 0,
          hint: { en: "Be kind and wish good health.", ru: "Проявите сочувствие и пожелайте здоровья.", uz: "Hamdardlik bildiring va sog‘lik tilang." },
          why: { en: "I hope you get better soon! / Get well soon! are the normal replies.", ru: "I hope you get better soon! / Get well soon! (Выздоравливай!) — обычные ответы.", uz: "I hope you get better soon! / Get well soon! (Tuzalib ket!) — odatiy javoblar." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Say ache as /eɪk/ and th in throat with your tongue between your teeth.",
          ru: "Послушайте и повторите. Произносите ache как /eɪk/, а th в throat — с языком между зубами.",
          uz: "Tinglang va takrorlang. ache ni /eɪk/ deb, throat dagi th ni tilni tishlar orasiga qo‘yib ayting.",
        },
        lines: [
          { voice: "f", text: "What's the matter? You don't look well.", tr: { ru: "Что случилось? Ты плохо выглядишь.", uz: "Nima bo‘ldi? Ko‘rinishing yaxshi emas." } },
          { voice: "m", text: "I've got a headache and a sore throat.", tr: { ru: "У меня болит голова и горло.", uz: "Boshim va tomog‘im og‘riyapti." } },
          { voice: "f", text: "Have you got a temperature?", tr: { ru: "У тебя есть температура?", uz: "Isitmang bormi?" } },
          { voice: "m", text: "Yes, I feel hot and a bit dizzy.", tr: { ru: "Да, мне жарко, и немного кружится голова.", uz: "Ha, o‘zimni issiq his qilyapman, boshim ham biroz aylanyapti." } },
          { voice: "f", text: "Stay in bed. I'll get some medicine from the pharmacy.", tr: { ru: "Лежи в постели. Я куплю лекарство в аптеке.", uz: "To‘shakda yot. Dorixonadan dori olib kelaman." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "You are ill and you can't go to school or work tomorrow. Write a message to your teacher or boss. Say what is wrong, how you feel and what you are going to do (see a doctor, stay in bed, take medicine).",
          ru: "Вы заболели и завтра не сможете прийти на учёбу или работу. Напишите сообщение учителю или начальнику. Напишите, что с вами, как вы себя чувствуете и что собираетесь делать (сходить к врачу, лежать в постели, принимать лекарства).",
          uz: "Siz kasal bo‘lib qoldingiz va ertaga o‘qishga yoki ishga bora olmaysiz. O‘qituvchingiz yoki rahbaringizga xabar yozing. Nima bo‘lganini, o‘zingizni qanday his qilayotganingizni va nima qilmoqchi ekaningizni (shifokorga borish, to‘shakda yotish, dori ichish) yozing.",
        },
        tips: [
          { en: "Use I've got a… for illnesses and My … hurts for parts of the body.", ru: "Используйте I've got a… для болезней и My … hurts для частей тела.", uz: "Kasalliklar uchun I've got a…, tana qismlari uchun My … hurts ishlating." },
          { en: "Say sorry: I'm sorry, but I can't come to… tomorrow.", ru: "Извинитесь: I'm sorry, but I can't come to… tomorrow.", uz: "Uzr so‘rang: I'm sorry, but I can't come to… tomorrow." },
          { en: "Finish politely: I hope to be back on Monday. Best wishes, + your name.", ru: "Закончите вежливо: I hope to be back on Monday. Best wishes, + ваше имя.", uz: "Xushmuomala tugating: I hope to be back on Monday. Best wishes, + ismingiz." },
        ],
        model: "Dear Mrs Karimova,\nI'm sorry, but I can't come to school tomorrow. I'm ill. I've got a bad cough and a sore throat, and last night I had a high temperature. I feel very tired and a bit dizzy. My mum is taking me to the doctor in the morning, and I'm going to stay in bed and take my medicine. I'll do the homework at home. I hope to be back on Monday.\nBest wishes,\nMadina",
        modelTr: {
          ru: "Уважаемая госпожа Каримова! Извините, но завтра я не смогу прийти в школу. Я болею. У меня сильный кашель и болит горло, а вчера вечером была высокая температура. Я чувствую сильную усталость, и немного кружится голова. Утром мама отведёт меня к врачу, и я буду лежать в постели и принимать лекарство. Домашнее задание я сделаю дома. Надеюсь вернуться в понедельник. С наилучшими пожеланиями, Мадина",
          uz: "Hurmatli Karimova opa! Kechirasiz, ertaga maktabga kela olmayman. Kasalman. Qattiq yo‘talyapman, tomog‘im og‘riyapti, kecha kechqurun isitmam ham baland edi. O‘zimni juda charchagan his qilyapman, boshim biroz aylanyapti. Ertalab oyim meni shifokorga olib boradi, men esa to‘shakda yotib, dorimni ichaman. Uy vazifasini uyda bajaraman. Dushanba kuni qaytishga umid qilaman. Eng yaxshi tilaklar bilan, Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a2-health-q1", kind: "mc", instr: CHOOSE,
        prompt: "Dilnoza can't sing today. She's got ___ sore throat.",
        options: ["a", "—", "the", "an"], answer: 0,
        hint: { en: "Most illnesses take the same article.", ru: "У большинства болезней один и тот же артикль.", uz: "Ko‘pchilik kasalliklar bir xil artikl bilan keladi." },
        why: { en: "She's got a sore throat. — a + illness.", ru: "She's got a sore throat. — a + болезнь.", uz: "She's got a sore throat. — a + kasallik." },
      },
      {
        id: "a2-health-q2", kind: "fill", instr: FILL_VERB,
        prompt: "My head ___ (hurt). Have you got any medicine?",
        answer: ["hurts", "aches"],
        tr: { ru: "У меня болит голова. У тебя есть какое-нибудь лекарство?", uz: "Boshim og‘riyapti. Senda biror dori bormi?" },
        hint: { en: "my head = it.", ru: "my head = it.", uz: "my head = it." },
        why: { en: "My head hurts. — it + verb-s.", ru: "My head hurts. — it + глагол с -s.", uz: "My head hurts. — it + -s qo‘shilgan fe’l." },
      },
      {
        id: "a2-health-q3", kind: "mc", instr: CHOOSE,
        prompt: "Where do you buy medicine?",
        options: ["at a pharmacy", "at a gym", "at a stadium", "at a bakery"], answer: 0,
        hint: { en: "Its name comes from the Greek word for medicine.", ru: "Название похоже на русское «фармацевт».", uz: "Nomi «farmatsevt» so‘ziga o‘xshaydi." },
        why: { en: "A pharmacy (or a chemist's) sells medicine.", ru: "Лекарства продаются в аптеке — pharmacy (или chemist's).", uz: "Dori dorixonada — pharmacy (yoki chemist's) da sotiladi." },
      },
      {
        id: "a2-health-q4", kind: "fix", instr: FIX,
        sentence: "My brother has got a bad cough and a sore throats.", at: 10, answer: ["throat"],
        hint: { en: "Look at the article a before the last noun.", ru: "Посмотрите на артикль a перед последним существительным.", uz: "Oxirgi ot oldidagi a artikliga qarang." },
        why: { en: "a sore throat — singular after a.", ru: "a sore throat — после a единственное число.", uz: "a sore throat — a dan keyin birlik." },
      },
      {
        id: "a2-health-q5", kind: "listen", instr: LISTEN,
        say: "Olga can't come to school today. She's got flu and a temperature of thirty-nine.",
        prompt: "What's wrong with Olga?",
        options: ["She's got flu.", "She's hurt her leg.", "She's got toothache.", "She feels dizzy."], answer: 0,
        hint: { en: "Listen after She's got.", ru: "Слушайте после She's got.", uz: "She's got dan keyin tinglang." },
        why: { en: "She's got flu and a temperature of thirty-nine.", ru: "She's got flu and a temperature of thirty-nine — грипп и температура 39.", uz: "She's got flu and a temperature of thirty-nine — gripp va 39 isitma." },
      },
    ],
  },
  {
    id: "a2-sports", level: "a2", unit: "a2-u10", title: "Sports",
    mins: 15, skills: ["vocabulary", "speaking", "grammar"],
    goal: {
      en: "You will be able to talk about sports with the right verb (play football, go swimming, do yoga), name sports places and equipment, and talk about results: win, lose, beat, score.",
      ru: "Вы научитесь говорить о спорте с правильным глаголом (play football, go swimming, do yoga), называть спортивные места и снаряжение и говорить о результатах: win, lose, beat, score.",
      uz: "Siz sport haqida to‘g‘ri fe’l bilan gapirishni (play football, go swimming, do yoga), sport joylari va jihozlarini nomlashni hamda natijalar haqida gapirishni o‘rganasiz: win, lose, beat, score.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "play, go or do?", ru: "play, go или do?", uz: "play, go yoki do?" },
        body: {
          en: "In Russian you can «заниматься» almost any sport, and in Uzbek you can say “… bilan shug‘ullanmoq”. English uses three different verbs. PLAY: ball games and games against another person or team: play football, play tennis, play basketball, play volleyball, play chess. GO: activities that end in -ing, often where you move from place to place: go swimming, go running, go cycling, go skiing, go hiking. DO: other sports and exercise without a ball, including martial arts: do yoga, do karate, do judo, do gymnastics, do exercise. In general: I do sport (British) / I play sports (American).",
          ru: "По-русски можно «заниматься» почти любым спортом, а в английском три разных глагола. PLAY — игры с мячом и игры против соперника или команды: play football, play tennis, play basketball, play volleyball, play chess (шахматы). GO — занятия на -ing, обычно с передвижением: go swimming (плавать), go running (бегать), go cycling (кататься на велосипеде), go skiing (кататься на лыжах), go hiking (ходить в походы). DO — остальные виды спорта без мяча, включая единоборства: do yoga, do karate, do judo, do gymnastics, do exercise (делать упражнения). В целом: I do sport (брит.) / I play sports (амер.) — «я занимаюсь спортом».",
          uz: "O‘zbek tilida deyarli har qanday sport bilan «shug‘ullanish» mumkin, ingliz tilida esa uchta turli fe’l bor. PLAY — to‘p o‘yinlari va raqib yoki jamoaga qarshi o‘yinlar: play football, play tennis, play basketball, play volleyball, play chess (shaxmat). GO — -ing bilan tugaydigan, odatda bir joydan boshqa joyga harakatlanadigan mashg‘ulotlar: go swimming (suzish), go running (yugurish), go cycling (velosiped haydash), go skiing (chang‘i uchish), go hiking (sayohatga, piyoda yurishga chiqish). DO — to‘psiz boshqa sport turlari, jang san’atlari ham: do yoga, do karate, do judo, do gymnastics, do exercise (mashq qilish). Umuman: I do sport (Britaniya) / I play sports (Amerika) — «sport bilan shug‘ullanaman».",
        },
        rules: [
          { en: "play + ball game / game: play football, play tennis, play chess (no the!)", ru: "play + игра с мячом / игра: play football, play tennis, play chess (без the!)", uz: "play + to‘p o‘yini / o‘yin: play football, play tennis, play chess (the siz!)" },
          { en: "go + -ing: go swimming, go running, go cycling (no to: not go to swimming)", ru: "go + -ing: go swimming, go running, go cycling (без to: не go to swimming)", uz: "go + -ing: go swimming, go running, go cycling (to siz: go to swimming emas)" },
          { en: "do + yoga / karate / judo / gymnastics / exercise", ru: "do + yoga / karate / judo / gymnastics / exercise", uz: "do + yoga / karate / judo / gymnastics / exercise" },
          { en: "Careful: play the piano (music has the), but play football (sport has no the).", ru: "Осторожно: play the piano (с музыкальными инструментами the), но play football (со спортом без the).", uz: "Ehtiyot bo‘ling: play the piano (cholg‘u asboblari bilan the), lekin play football (sport bilan the yo‘q)." },
        ],
        pattern: "play + football / tennis / chess · go + swimming / running / cycling · do + yoga / karate / exercise",
      },
      {
        t: "explain",
        head: { en: "Places, equipment and results", ru: "Места, снаряжение и результаты", uz: "Joylar, jihozlar va natijalar" },
        body: {
          en: "Places: you play football on a pitch, tennis and basketball on a court, you swim in a swimming pool, you do exercise in a gym, and big matches happen in a stadium. Equipment: a ball, a racket (tennis), a net, a goal, boots. Results: WIN a match / a game / a medal / a cup. BEAT a person or a team. LOSE a match, or lose to a team. If nobody wins, it's a draw. You score a goal or score points, and the score is the result in numbers: The score was 2–1 (say two–one). Past forms: win → won, lose → lost, beat → beat.",
          ru: "Места: в футбол играют на поле — pitch, в теннис и баскетбол — на корте/площадке — court, плавают в бассейне — swimming pool, тренируются в спортзале — gym, большие матчи проходят на стадионе — stadium. Снаряжение: ball (мяч), racket (ракетка), net (сетка), goal (ворота; также «гол»), boots (бутсы). Результаты: WIN — выиграть матч, игру, медаль, кубок (win a match / a medal). BEAT — обыграть человека или команду. LOSE — проиграть матч или проиграть команде (lose to a team). Если никто не выиграл — a draw (ничья). Score a goal — забить гол, score points — набрать очки; the score — счёт: The score was 2–1 (читается two–one). Формы прошедшего: win → won, lose → lost, beat → beat.",
          uz: "Joylar: futbol maydonda — pitch, tennis va basketbol kortda — court o‘ynaladi, basseynda — swimming pool suziladi, sport zalida — gym mashq qilinadi, katta o‘yinlar stadionda — stadium o‘tadi. Jihozlar: ball (to‘p), racket (raketka), net (to‘r), goal (darvoza; shuningdek «gol»), boots (butsa). Natijalar: WIN — o‘yinda, medal yoki kubokda g‘alaba qozonmoq (win a match / a medal). BEAT — odamni yoki jamoani yengmoq. LOSE — o‘yinda yutqazmoq yoki jamoaga yutqazmoq (lose to a team). Hech kim yutmasa — a draw (durang). Score a goal — gol urmoq, score points — ochko to‘plamoq; the score — hisob: The score was 2–1 (two–one deb o‘qiladi). O‘tgan zamon shakllari: win → won, lose → lost, beat → beat.",
        },
        rules: [
          { en: "win + the match / the game / a medal: We won the match. (NOT We won them.)", ru: "win + матч / игра / медаль: We won the match. (НЕ We won them — «выиграли у них» = We beat them.)", uz: "win + o‘yin / medal: We won the match. (We won them — XATO; «ularni yutdik» = We beat them.)" },
          { en: "beat + person / team: Uzbekistan beat Japan 2–1.", ru: "beat + человек / команда: Uzbekistan beat Japan 2–1. (Узбекистан обыграл Японию 2:1)", uz: "beat + odam / jamoa: Uzbekistan beat Japan 2–1. (O‘zbekiston Yaponiyani 2:1 hisobida yengdi)" },
          { en: "lose (/luːz/, lost) the match / lose to a team. Don't mix up lose /luːz/ and loose /luːs/ (not tight).", ru: "lose (/luːz/, lost) the match / lose to a team. Не путайте lose /luːz/ (проиграть, потерять) и loose /luːs/ (свободный, нетугой).", uz: "lose (/luːz/, lost) the match / lose to a team. lose /luːz/ (yutqazmoq, yo‘qotmoq) va loose /luːs/ (bo‘sh, keng) ni adashtirmang." },
          { en: "on a pitch / on a court · in a pool / in a gym / in a stadium", ru: "on a pitch / on a court (на поле, на корте) · in a pool / in a gym / in a stadium (в бассейне, в зале, на стадионе)", uz: "on a pitch / on a court (maydonda, kortda) · in a pool / in a gym / in a stadium (basseynda, zalda, stadionda)" },
        ],
        pattern: "We won the match. · We beat Samarkand 3–1. · We lost (to them). · It was a draw.",
      },
      {
        t: "examples",
        items: [
          { en: "Timur plays football with his friends every Sunday.", tr: { ru: "Тимур играет в футбол с друзьями каждое воскресенье.", uz: "Timur har yakshanba do‘stlari bilan futbol o‘ynaydi." }, hl: "plays football" },
          { en: "Do you want to go swimming after school?", tr: { ru: "Хочешь пойти поплавать после школы?", uz: "Maktabdan keyin suzgani borishni xohlaysanmi?" }, hl: "go swimming" },
          {
            en: "My sister does karate. She's got a black belt!", tr: { ru: "Моя сестра занимается карате. У неё чёрный пояс!", uz: "Singlim karate bilan shug‘ullanadi. Uning qora kamari bor!" }, hl: "does karate",
            note: { en: "Martial arts take do: do karate, do judo, do taekwondo.", ru: "С единоборствами используется do: do karate, do judo, do taekwondo.", uz: "Jang san’atlari bilan do ishlatiladi: do karate, do judo, do taekwondo." },
          },
          { en: "Anna does yoga in the morning before work.", tr: { ru: "Анна занимается йогой утром перед работой.", uz: "Anna ertalab ishdan oldin yoga qiladi." }, hl: "does yoga" },
          { en: "We usually go running in the park.", tr: { ru: "Мы обычно бегаем в парке.", uz: "Biz odatda parkda yuguramiz." }, hl: "go running" },
          { en: "The tennis courts are behind the sports centre.", tr: { ru: "Теннисные корты находятся за спортивным центром.", uz: "Tennis kortlari sport markazining orqasida." }, hl: "tennis courts" },
          {
            en: "Our school team beat Samarkand three–one.", tr: { ru: "Наша школьная команда обыграла Самарканд 3:1.", uz: "Maktabimiz jamoasi Samarqandni 3:1 hisobida yengdi." }, hl: "beat Samarkand",
            note: { en: "beat + the other team. win + the match.", ru: "beat + другая команда (обыграть кого). win + матч (выиграть что).", uz: "beat + boshqa jamoa (kimnidir yengmoq). win + o‘yin (nimanidir yutmoq)." },
          },
          { en: "We won the match, and Aziz scored two goals.", tr: { ru: "Мы выиграли матч, а Азиз забил два гола.", uz: "Biz o‘yinda g‘alaba qozondik, Aziz esa ikkita gol urdi." }, hl: "scored two goals" },
          { en: "They lost the final, but they played well.", tr: { ru: "Они проиграли финал, но сыграли хорошо.", uz: "Ular finalda yutqazishdi, lekin yaxshi o‘ynashdi." }, hl: "lost the final" },
          { en: "What's the score? — It's two–two. It's a draw at the moment.", tr: { ru: "Какой счёт? — Два–два. Пока ничья.", uz: "Hisob qanday? — Ikki–ikki. Hozircha durang." }, hl: "What's the score" },
          { en: "I go to the gym three times a week.", tr: { ru: "Я хожу в спортзал три раза в неделю.", uz: "Men haftada uch marta sport zaliga boraman." }, hl: "go to the gym" },
          { en: "Don't forget your racket and your trainers!", tr: { ru: "Не забудь ракетку и кроссовки!", uz: "Raketkang va krossovkangni unutma!" }, hl: "your racket" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "team", ipa: "/tiːm/", pos: "noun", def: { en: "a group of people who play together", ru: "группа людей, которые играют вместе", uz: "birga o‘ynaydigan odamlar guruhi" }, tr: { ru: "команда", uz: "jamoa" }, ex: "There are eleven players in a football team.", exTr: { ru: "В футбольной команде одиннадцать игроков.", uz: "Futbol jamoasida o‘n bitta o‘yinchi bor." } },
          { w: "player", ipa: "/ˈpleɪ.ə/", pos: "noun", def: { en: "a person who plays a sport or game", ru: "человек, который играет в спортивную игру", uz: "sport o‘yinini o‘ynaydigan odam" }, tr: { ru: "игрок", uz: "o‘yinchi" }, ex: "He's the best player in our school.", exTr: { ru: "Он лучший игрок в нашей школе.", uz: "U maktabimizdagi eng yaxshi o‘yinchi." } },
          { w: "match", ipa: "/mætʃ/", pos: "noun", def: { en: "a sports event where two players or teams play against each other", ru: "спортивное событие, где два игрока или две команды играют друг против друга", uz: "ikki o‘yinchi yoki jamoa bir-biriga qarshi o‘ynaydigan sport tadbiri" }, tr: { ru: "матч", uz: "o‘yin, uchrashuv" }, ex: "Did you watch the match last night?", exTr: { ru: "Ты смотрел матч вчера вечером?", uz: "Kecha kechqurun o‘yinni ko‘rdingmi?" } },
          { w: "pitch", ipa: "/pɪtʃ/", pos: "noun", def: { en: "a field for football, rugby or cricket", ru: "поле для футбола, регби или крикета", uz: "futbol, regbi yoki kriket maydoni" }, tr: { ru: "поле", uz: "maydon" }, ex: "The players are coming onto the pitch.", exTr: { ru: "Игроки выходят на поле.", uz: "O‘yinchilar maydonga chiqib kelishyapti." } },
          { w: "court", ipa: "/kɔːt/", pos: "noun", def: { en: "a place with lines for tennis, basketball or volleyball", ru: "площадка с разметкой для тенниса, баскетбола или волейбола", uz: "tennis, basketbol yoki voleybol uchun chiziqli maydoncha" }, tr: { ru: "корт, площадка", uz: "kort, maydoncha" }, ex: "We booked a tennis court for Saturday.", exTr: { ru: "Мы забронировали теннисный корт на субботу.", uz: "Shanba kuniga tennis korti bron qildik." } },
          { w: "swimming pool", ipa: "/ˈswɪm.ɪŋ ˌpuːl/", pos: "noun", def: { en: "a large place with water for swimming", ru: "большой резервуар с водой для плавания", uz: "suzish uchun katta suvli joy" }, tr: { ru: "бассейн", uz: "basseyn" }, ex: "The new swimming pool opens next month.", exTr: { ru: "Новый бассейн открывается в следующем месяце.", uz: "Yangi basseyn keyingi oy ochiladi." } },
          { w: "gym", ipa: "/dʒɪm/", pos: "noun", def: { en: "a room or building with machines for exercise", ru: "зал или здание с тренажёрами", uz: "trenajyorlar bor xona yoki bino" }, tr: { ru: "спортзал", uz: "sport zali" }, ex: "My dad goes to the gym after work.", exTr: { ru: "Мой папа ходит в спортзал после работы.", uz: "Dadam ishdan keyin sport zaliga boradi." } },
          { w: "racket", ipa: "/ˈræk.ɪt/", pos: "noun", def: { en: "you hit the ball with it in tennis or badminton", ru: "ею бьют по мячу в теннисе или бадминтоне", uz: "tennis yoki badmintonda to‘pni u bilan urasiz" }, tr: { ru: "ракетка", uz: "raketka" }, ex: "I need a new tennis racket.", exTr: { ru: "Мне нужна новая теннисная ракетка.", uz: "Menga yangi tennis raketkasi kerak." } },
          { w: "win", ipa: "/wɪn/", pos: "verb", def: { en: "to be the best in a game or competition (win – won – won)", ru: "оказаться лучшим в игре или соревновании (win – won – won)", uz: "o‘yin yoki musobaqada eng yaxshi bo‘lmoq (win – won – won)" }, tr: { ru: "выигрывать, побеждать", uz: "yutmoq, g‘alaba qozonmoq" }, ex: "Madina won a gold medal in judo.", exTr: { ru: "Мадина выиграла золотую медаль по дзюдо.", uz: "Madina dzyudo bo‘yicha oltin medal yutdi." } },
          { w: "lose", ipa: "/luːz/", pos: "verb", def: { en: "not to win (lose – lost – lost)", ru: "не выиграть (lose – lost – lost)", uz: "yutmaslik (lose – lost – lost)" }, tr: { ru: "проигрывать", uz: "yutqazmoq" }, ex: "We lost the game, but it was fun.", exTr: { ru: "Мы проиграли игру, но было весело.", uz: "O‘yinda yutqazdik, lekin qiziqarli bo‘ldi." } },
          { w: "beat", ipa: "/biːt/", pos: "verb", def: { en: "to win against a person or team (beat – beat – beaten)", ru: "победить человека или команду (beat – beat – beaten)", uz: "odam yoki jamoani yengmoq (beat – beat – beaten)" }, tr: { ru: "обыгрывать, побеждать (кого-то)", uz: "yengmoq" }, ex: "Tom always beats me at chess.", exTr: { ru: "Том всегда обыгрывает меня в шахматы.", uz: "Tom meni shaxmatda doim yutadi." } },
          { w: "score", ipa: "/skɔː/", pos: "verb / noun", def: { en: "to get a goal or a point; also the result in numbers", ru: "забить гол или набрать очко; также счёт", uz: "gol urmoq yoki ochko olmoq; shuningdek hisob" }, tr: { ru: "забивать; счёт", uz: "gol urmoq; hisob" }, ex: "Who scored the first goal?", exTr: { ru: "Кто забил первый гол?", uz: "Birinchi golni kim urdi?" } },
          { w: "goal", ipa: "/ɡəʊl/", pos: "noun", def: { en: "the net where the ball must go; also a point in football", ru: "ворота, куда должен попасть мяч; также гол", uz: "to‘p kirishi kerak bo‘lgan darvoza; shuningdek gol" }, tr: { ru: "ворота; гол", uz: "darvoza; gol" }, ex: "What a fantastic goal!", exTr: { ru: "Какой потрясающий гол!", uz: "Qanday ajoyib gol!" } },
          { w: "coach", ipa: "/kəʊtʃ/", pos: "noun", def: { en: "a person who trains a player or a team", ru: "человек, который тренирует спортсмена или команду", uz: "sportchi yoki jamoani mashq qildiradigan odam" }, tr: { ru: "тренер", uz: "murabbiy" }, ex: "Our coach says we must train harder.", exTr: { ru: "Наш тренер говорит, что нам нужно больше тренироваться.", uz: "Murabbiyimiz ko‘proq mashq qilishimiz kerakligini aytadi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Hi, Timur! Why are you so happy today?", tr: { ru: "Привет, Тимур! Почему ты сегодня такой радостный?", uz: "Salom, Timur! Nega bugun bunchalik xursandsan?" } },
          { who: "Timur", voice: "m", text: "We had a football match yesterday. We beat Samarkand three–one!", tr: { ru: "Вчера у нас был футбольный матч. Мы обыграли Самарканд 3:1!", uz: "Kecha futbol o‘yinimiz bo‘ldi. Samarqandni 3:1 hisobida yengdik!" } },
          { who: "Sara", voice: "f", text: "Well done! Did you score?", tr: { ru: "Молодцы! Ты забил?", uz: "Barakalla! Gol urdingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, I scored the second goal. Our coach was really pleased. What about you? Do you do any sport?", tr: { ru: "Да, я забил второй гол. Наш тренер был очень доволен. А ты? Ты занимаешься каким-нибудь спортом?", uz: "Ha, ikkinchi golni men urdim. Murabbiyimiz juda xursand bo‘ldi. Sen-chi? Biror sport bilan shug‘ullanasanmi?" } },
          { who: "Sara", voice: "f", text: "I go swimming twice a week, and I play tennis on Saturdays.", tr: { ru: "Я хожу плавать два раза в неделю, а по субботам играю в теннис.", uz: "Haftada ikki marta suzgani boraman, shanba kunlari esa tennis o‘ynayman." } },
          { who: "Timur", voice: "m", text: "Where do you play?", tr: { ru: "Где ты играешь?", uz: "Qayerda o‘ynaysan?" } },
          { who: "Sara", voice: "f", text: "There are two courts at the sports centre near my house. Do you want to play with me? I've got an extra racket.", tr: { ru: "Возле моего дома в спортивном центре есть два корта. Хочешь сыграть со мной? У меня есть лишняя ракетка.", uz: "Uyim yonidagi sport markazida ikkita kort bor. Men bilan o‘ynashni xohlaysanmi? Menda ortiqcha raketka bor." } },
          { who: "Timur", voice: "m", text: "Sure, but I'm not very good. You'll probably beat me!", tr: { ru: "Конечно, но я играю не очень хорошо. Ты наверняка меня обыграешь!", uz: "Albatta, lekin men unchalik yaxshi o‘ynamayman. Sen meni yutib qo‘yasan, shekilli!" } },
          { who: "Sara", voice: "f", text: "It doesn't matter if you win or lose. It's just for fun.", tr: { ru: "Неважно, выиграешь ты или проиграешь. Это просто для удовольствия.", uz: "Yutasanmi yoki yutqazasanmi — farqi yo‘q. Shunchaki maza qilish uchun." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I play swimming every week.", right: "I go swimming every week.",
            why: { en: "Activities with -ing take go: go swimming, go running, go cycling.", ru: "С занятиями на -ing используется go: go swimming, go running, go cycling.", uz: "-ing bilan tugaydigan mashg‘ulotlar go bilan keladi: go swimming, go running, go cycling." },
          },
          {
            wrong: "My brother does football.", right: "My brother plays football.",
            why: { en: "Ball games take play: play football, play basketball.", ru: "С играми с мячом используется play: play football, play basketball.", uz: "To‘p o‘yinlari play bilan keladi: play football, play basketball." },
          },
          {
            wrong: "We play the football after school.", right: "We play football after school.",
            why: { en: "No the with sports. (But play the guitar — with music, the is needed.)", ru: "Со спортом артикль the не нужен. (А вот play the guitar — с инструментом нужен.)", uz: "Sport bilan the ishlatilmaydi. (Lekin play the guitar — cholg‘u bilan the kerak.)" },
          },
          {
            wrong: "We won the Bukhara team 2–0.", right: "We beat the Bukhara team 2–0. / We won the match 2–0.",
            why: { en: "Russian «выиграть у кого-то» and Uzbek “…ni yutmoq” are beat in English. You win a match, a game or a prize.", ru: "«Выиграть у кого-то» по-английски — beat. Выигрывают (win) матч, игру или приз.", uz: "«Kimnidir yutmoq» ingliz tilida beat bo‘ladi. win esa o‘yin, uchrashuv yoki sovrin bilan ishlatiladi." },
          },
          {
            wrong: "Yesterday our team winned.", right: "Yesterday our team won.",
            why: { en: "win is irregular: win – won – won. Also lose – lost, beat – beat.", ru: "win — неправильный глагол: win – won – won. А также lose – lost, beat – beat.", uz: "win — noto‘g‘ri fe’l: win – won – won. Shuningdek lose – lost, beat – beat." },
          },
          {
            wrong: "I go to swimming on Mondays.", right: "I go swimming on Mondays.",
            why: { en: "go + -ing has no to. But go to the gym / go to the pool (a place) has to.", ru: "В go + -ing нет to. Но go to the gym / go to the pool (место) — с to.", uz: "go + -ing da to yo‘q. Lekin go to the gym / go to the pool (joy) — to bilan." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e1", kind: "match",
          instr: { en: "Match the verb with the activities.", ru: "Соедините глагол с занятиями.", uz: "Fe’lni mashg‘ulotlar bilan moslang." },
          pairs: [
            { en: "play", m: { en: "football, tennis, chess", ru: "football, tennis, chess", uz: "football, tennis, chess" } },
            { en: "go", m: { en: "swimming, running, cycling", ru: "swimming, running, cycling", uz: "swimming, running, cycling" } },
            { en: "do", m: { en: "yoga, karate, gymnastics", ru: "yoga, karate, gymnastics", uz: "yoga, karate, gymnastics" } },
          ],
          hint: { en: "Ball games / -ing activities / other sports.", ru: "Игры с мячом / занятия на -ing / прочие виды спорта.", uz: "To‘p o‘yinlari / -ing mashg‘ulotlar / boshqa sport turlari." },
          why: { en: "play + games, go + -ing, do + other sports and martial arts.", ru: "play + игры, go + -ing, do + прочие виды спорта и единоборства.", uz: "play + o‘yinlar, go + -ing, do + boshqa sport turlari va jang san’atlari." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e2", kind: "mc", instr: CHOOSE,
          prompt: "Dilnoza ___ judo at a sports club in Bukhara.",
          options: ["does", "plays", "goes"], answer: 0,
          wrong: {
            1: { en: "play is for ball games and games against someone with a ball or board.", ru: "play — для игр с мячом и настольных игр.", uz: "play — to‘p va stol o‘yinlari uchun." },
            2: { en: "go is for -ing activities: go swimming.", ru: "go — для занятий на -ing: go swimming.", uz: "go — -ing mashg‘ulotlar uchun: go swimming." },
          },
          hint: { en: "judo is a martial art.", ru: "Дзюдо — единоборство.", uz: "Dzyudo — jang san’ati." },
          why: { en: "Martial arts take do: She does judo.", ru: "С единоборствами — do: She does judo.", uz: "Jang san’atlari do bilan: She does judo." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e3", kind: "fill",
          instr: { en: "Write play, go or do in the correct form.", ru: "Впишите play, go или do в правильной форме.", uz: "play, go yoki do ni to‘g‘ri shaklda yozing." },
          prompt: "In winter my family ___ skiing in Chimgan.",
          answer: ["goes"],
          tr: { ru: "Зимой моя семья катается на лыжах в Чимгане.", uz: "Qishda oilam Chimyonda chang‘i uchadi." },
          hint: { en: "skiing ends in -ing. my family = it.", ru: "skiing на -ing. my family = it.", uz: "skiing -ing bilan tugaydi. my family = it." },
          why: { en: "go + -ing: My family goes skiing. (it → goes)", ru: "go + -ing: My family goes skiing. (it → goes)", uz: "go + -ing: My family goes skiing. (it → goes)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e4", kind: "fill",
          instr: { en: "Write play, go or do in the correct form.", ru: "Впишите play, go или do в правильной форме.", uz: "play, go yoki do ni to‘g‘ri shaklda yozing." },
          prompt: "Aziz and Tom ___ basketball after school on Tuesdays.",
          answer: ["play"],
          tr: { ru: "Азиз и Том играют в баскетбол после школы по вторникам.", uz: "Aziz va Tom seshanba kunlari maktabdan keyin basketbol o‘ynashadi." },
          hint: { en: "A ball game. Aziz and Tom = they.", ru: "Игра с мячом. Aziz and Tom = they.", uz: "To‘p o‘yini. Aziz and Tom = they." },
          why: { en: "play + ball game; they → no -s: They play basketball.", ru: "play + игра с мячом; they → без -s: They play basketball.", uz: "play + to‘p o‘yini; they → -s siz: They play basketball." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e5", kind: "mc", instr: CHOOSE,
          prompt: "Where do people play tennis?",
          options: ["on a court", "on a pitch", "in a pool", "on a track"], answer: 0,
          wrong: {
            1: { en: "A pitch is a big field for football.", ru: "Pitch — большое поле для футбола.", uz: "Pitch — futbol uchun katta maydon." },
          },
          hint: { en: "Tennis, basketball and volleyball use the same word.", ru: "У тенниса, баскетбола и волейбола одно и то же слово.", uz: "Tennis, basketbol va voleybol uchun bir xil so‘z." },
          why: { en: "a tennis court, a basketball court; a football pitch.", ru: "a tennis court, a basketball court; но a football pitch.", uz: "a tennis court, a basketball court; lekin a football pitch." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e6", kind: "mc", instr: CHOOSE,
          prompt: "Uzbekistan ___ Iran two–nil in the last match.",
          options: ["beat", "won", "lost", "scored"], answer: 0,
          wrong: {
            1: { en: "We win a match, not a team.", ru: "Выигрывают (win) матч, а не команду.", uz: "win o‘yin bilan ishlatiladi, jamoa bilan emas." },
            3: { en: "You score a goal, not a team.", ru: "Забивают (score) гол, а не команду.", uz: "score gol bilan ishlatiladi, jamoa bilan emas." },
          },
          hint: { en: "After the gap comes a team (Iran).", ru: "После пропуска стоит команда (Iran).", uz: "Bo‘sh joydan keyin jamoa (Iran) keladi." },
          why: { en: "beat + team: Uzbekistan beat Iran 2–0. (They won the match.)", ru: "beat + команда: Uzbekistan beat Iran 2–0. (Они выиграли матч — won the match.)", uz: "beat + jamoa: Uzbekistan beat Iran 2–0. (Ular o‘yinda g‘alaba qozonishdi — won the match.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e7", kind: "fill", instr: FILL_VERB,
          prompt: "Last Saturday our team ___ (win) the final!",
          answer: ["won"],
          tr: { ru: "В прошлую субботу наша команда выиграла финал!", uz: "O‘tgan shanba jamoamiz finalda g‘alaba qozondi!" },
          hint: { en: "Past simple. win is irregular.", ru: "Past Simple. win — неправильный глагол.", uz: "Past Simple. win — noto‘g‘ri fe’l." },
          why: { en: "win – won – won: Our team won the final.", ru: "win – won – won: Our team won the final.", uz: "win – won – won: Our team won the final." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e8", kind: "fix", instr: FIX,
          sentence: "My cousin plays swimming every morning before school.", at: 2, answer: ["goes"],
          hint: { en: "swimming ends in -ing.", ru: "swimming оканчивается на -ing.", uz: "swimming -ing bilan tugaydi." },
          why: { en: "go + -ing: My cousin goes swimming every morning.", ru: "go + -ing: My cousin goes swimming every morning.", uz: "go + -ing: My cousin goes swimming every morning." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e9", kind: "fix", instr: FIX,
          sentence: "We won the Tashkent team three–one on Sunday.", at: 1, answer: ["beat"],
          hint: { en: "After the verb comes a team, not a match.", ru: "После глагола идёт команда, а не матч.", uz: "Fe’ldan keyin o‘yin emas, jamoa keladi." },
          why: { en: "beat + team: We beat the Tashkent team. (We won the match.)", ru: "beat + команда: We beat the Tashkent team. (А матч — won the match.)", uz: "beat + jamoa: We beat the Tashkent team. (O‘yin esa — won the match.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e10", kind: "order", instr: ORDER_Q,
          words: ["How", "often", "do", "you", "go", "to", "the", "gym?"],
          tr: { ru: "Как часто ты ходишь в спортзал?", uz: "Sport zaliga qanchalik tez-tez borasan?" },
          hint: { en: "How often + do + you + verb…?", ru: "How often + do + you + глагол…?", uz: "How often + do + you + fe’l…?" },
          why: { en: "How often do you go to the gym? — gym is a place, so go to the gym.", ru: "How often do you go to the gym? — gym — это место, поэтому go to the gym.", uz: "How often do you go to the gym? — gym — joy, shuning uchun go to the gym." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e11", kind: "order", instr: ORDER_Q,
          words: ["Who", "scored", "the", "first", "goal?"],
          extra: ["did"],
          tr: { ru: "Кто забил первый гол?", uz: "Birinchi golni kim urdi?" },
          hint: { en: "Who is the subject here, so no did.", ru: "Здесь Who — подлежащее, поэтому did не нужен.", uz: "Bu yerda Who — ega, shuning uchun did kerak emas." },
          why: { en: "Who scored the first goal? — a subject question: no did.", ru: "Who scored the first goal? — вопрос к подлежащему: без did.", uz: "Who scored the first goal? — egaga savol: did siz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I do yoga on Fridays.", "We play the volleyball at school.", "She goes cycling at the weekend.", "They lost the match.", "He does football."], answer: [0, 2, 3],
          hint: { en: "Check the verb and the article.", ru: "Проверьте глагол и артикль.", uz: "Fe’l va artiklni tekshiring." },
          why: { en: "play volleyball (no the); play football (not do).", ru: "play volleyball (без the); play football (а не do).", uz: "play volleyball (the siz); play football (do emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e13", kind: "listen", instr: LISTEN,
          say: "What a game! The score was two–two at half time, but then Aziz scored again. We won three–two!",
          prompt: "What was the final score?",
          options: ["3–2", "2–2", "2–3", "3–1"], answer: 0,
          wrong: {
            1: { en: "2–2 was the score at half time, not at the end.", ru: "2:2 был счёт в перерыве, а не в конце.", uz: "2:2 tanaffusdagi hisob edi, oxirida emas." },
            2: { en: "They won, so they have more goals: 3–2.", ru: "Они выиграли, значит, у них больше голов: 3:2.", uz: "Ular yutishdi, demak ularning goli ko‘proq: 3:2." },
          },
          hint: { en: "Listen for We won…", ru: "Слушайте после We won…", uz: "We won… dan keyin tinglang." },
          why: { en: "We won three–two. At half time it was two–two.", ru: "We won three–two — выиграли 3:2. В перерыве было 2:2.", uz: "We won three–two — 3:2 hisobida yutishdi. Tanaffusda 2:2 edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e14", kind: "listen", instr: LISTEN,
          say: "I go swimming on Mondays and Wednesdays, and on Saturdays I play tennis with my brother.",
          prompt: "What does the speaker do on Saturdays?",
          options: ["She plays tennis.", "She goes swimming.", "She does yoga.", "She goes to the gym."], answer: 0,
          hint: { en: "Listen for on Saturdays.", ru: "Слушайте после on Saturdays.", uz: "on Saturdays dan keyin tinglang." },
          why: { en: "On Saturdays I play tennis with my brother.", ru: "On Saturdays I play tennis with my brother — по субботам теннис с братом.", uz: "On Saturdays I play tennis with my brother — shanba kunlari akasi bilan tennis." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e15", kind: "dict", instr: DICT,
          say: "Our team lost the match, but we played well.",
          answer: ["Our team lost the match, but we played well."],
          hint: { en: "Past of lose = lost. Past of play = played.", ru: "Прошедшее от lose — lost, от play — played.", uz: "lose ning o‘tgan zamoni — lost, play niki — played." },
          why: { en: "Our team lost the match, but we played well.", ru: "Our team lost the match, but we played well. — Наша команда проиграла, но мы сыграли хорошо.", uz: "Our team lost the match, but we played well. — Jamoamiz yutqazdi, lekin yaxshi o‘ynadik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-sports-e16", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Nobody won. The score was one–one, so it was a ___.",
          answer: ["draw"],
          tr: { ru: "Никто не выиграл. Счёт был 1:1, так что это была ничья.", uz: "Hech kim yutmadi. Hisob 1:1 edi, demak durang bo‘ldi." },
          hint: { en: "It's also a verb meaning “to make a picture”.", ru: "Это слово также значит «рисовать».", uz: "Bu so‘z «rasm chizmoq» degani ham." },
          why: { en: "a draw = nobody wins: The match ended in a draw.", ru: "a draw = ничья: The match ended in a draw.", uz: "a draw = durang: The match ended in a draw." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then answer the questions about yourself.",
          ru: "Послушайте и повторите. Затем ответьте на вопросы о себе.",
          uz: "Tinglang va takrorlang. Keyin o‘zingiz haqidagi savollarga javob bering.",
        },
        lines: [
          { voice: "f", text: "Do you do any sport?", tr: { ru: "Ты занимаешься каким-нибудь спортом?", uz: "Biror sport bilan shug‘ullanasanmi?" } },
          { voice: "m", text: "Yes, I play football and I go swimming.", tr: { ru: "Да, я играю в футбол и хожу плавать.", uz: "Ha, futbol o‘ynayman va suzgani boraman." } },
          { voice: "f", text: "My sister does karate three times a week.", tr: { ru: "Моя сестра занимается карате три раза в неделю.", uz: "Singlim haftada uch marta karate bilan shug‘ullanadi." } },
          { voice: "m", text: "We beat their team and won the cup!", tr: { ru: "Мы обыграли их команду и выиграли кубок!", uz: "Biz ularning jamoasini yengib, kubokni yutdik!" } },
          { voice: "f", text: "It doesn't matter if you win or lose.", tr: { ru: "Неважно, выиграешь ты или проиграешь.", uz: "Yutasanmi yoki yutqazasanmi — farqi yo‘q." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about sport in your life. Which sports do you play, do or go? Where and how often? Describe a match you played or watched: who won, what was the score?",
          ru: "Напишите о спорте в вашей жизни. Какими видами спорта вы занимаетесь (play, do, go)? Где и как часто? Опишите матч, в котором вы играли или который смотрели: кто выиграл, какой был счёт?",
          uz: "Hayotingizdagi sport haqida yozing. Qaysi sport turlari bilan shug‘ullanasiz (play, do, go)? Qayerda va qanchalik tez-tez? O‘zingiz o‘ynagan yoki tomosha qilgan o‘yinni tasvirlang: kim yutdi, hisob qanday bo‘ldi?",
        },
        tips: [
          { en: "Check every sport: play football, go swimming, do yoga.", ru: "Проверьте каждый вид спорта: play football, go swimming, do yoga.", uz: "Har bir sport turini tekshiring: play football, go swimming, do yoga." },
          { en: "Use won / lost / beat in the past: We beat them 2–1.", ru: "Используйте won / lost / beat в прошедшем: We beat them 2–1.", uz: "O‘tgan zamonda won / lost / beat ishlating: We beat them 2–1." },
          { en: "Add how often: twice a week, every Sunday, in summer.", ru: "Добавьте, как часто: twice a week, every Sunday, in summer.", uz: "Qanchalik tez-tez ekanini qo‘shing: twice a week, every Sunday, in summer." },
        ],
        model: "I love sport. I play football with my friends every Sunday on the pitch behind our school, and I go swimming twice a week at the sports centre. My sister does karate and she has a brown belt. Last month our school team played in the city cup. We beat Chilanzar School three–one in the semi-final, but we lost the final two–nil. I didn't score, but our coach said we played very well.",
        modelTr: {
          ru: "Я люблю спорт. Каждое воскресенье я играю в футбол с друзьями на поле за школой и два раза в неделю хожу плавать в спортивный центр. Моя сестра занимается карате, у неё коричневый пояс. В прошлом месяце наша школьная команда играла в городском кубке. В полуфинале мы обыграли школу Чиланзара 3:1, но финал проиграли 0:2. Я не забил, но тренер сказал, что мы сыграли очень хорошо.",
          uz: "Men sportni yaxshi ko‘raman. Har yakshanba maktabimiz orqasidagi maydonda do‘stlarim bilan futbol o‘ynayman, haftada ikki marta esa sport markazida suzaman. Singlim karate bilan shug‘ullanadi, uning jigarrang kamari bor. O‘tgan oy maktab jamoamiz shahar kubogida o‘ynadi. Yarim finalda Chilonzor maktabini 3:1 hisobida yengdik, lekin finalda 0:2 hisobida yutqazdik. Men gol urmadim, lekin murabbiyimiz juda yaxshi o‘ynaganimizni aytdi.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-sports-q1", kind: "mc", instr: CHOOSE,
        prompt: "Olga ___ running in the park every morning.",
        options: ["goes", "plays", "does"], answer: 0,
        hint: { en: "running ends in -ing.", ru: "running на -ing.", uz: "running -ing bilan tugaydi." },
        why: { en: "go + -ing: She goes running.", ru: "go + -ing: She goes running.", uz: "go + -ing: She goes running." },
      },
      {
        id: "a2-sports-q2", kind: "mc", instr: CHOOSE,
        prompt: "Our team ___ the match five–nil!",
        options: ["won", "beat", "scored"], answer: 0,
        hint: { en: "After the gap comes the match, not a team.", ru: "После пропуска — матч, а не команда.", uz: "Bo‘sh joydan keyin jamoa emas, o‘yin keladi." },
        why: { en: "win + the match: Our team won the match 5–0.", ru: "win + матч: Our team won the match 5–0.", uz: "win + o‘yin: Our team won the match 5–0." },
      },
      {
        id: "a2-sports-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "You need a ___ to play tennis or badminton.",
        answer: ["racket", "racquet"],
        tr: { ru: "Чтобы играть в теннис или бадминтон, нужна ракетка.", uz: "Tennis yoki badminton o‘ynash uchun raketka kerak." },
        hint: { en: "You hit the ball with it.", ru: "Ею бьют по мячу.", uz: "To‘pni u bilan urasiz." },
        why: { en: "racket (also spelled racquet).", ru: "racket (также пишется racquet) — ракетка.", uz: "racket (racquet deb ham yoziladi) — raketka." },
      },
      {
        id: "a2-sports-q4", kind: "fix", instr: FIX,
        sentence: "Madina does tennis with her father on Sundays.", at: 1, answer: ["plays"],
        hint: { en: "tennis is a ball game.", ru: "Теннис — игра с мячом.", uz: "Tennis — to‘p o‘yini." },
        why: { en: "play + ball game: Madina plays tennis.", ru: "play + игра с мячом: Madina plays tennis.", uz: "play + to‘p o‘yini: Madina plays tennis." },
      },
      {
        id: "a2-sports-q5", kind: "listen", instr: LISTEN,
        say: "Bad news, I'm afraid. We lost to Bukhara one–nil. They scored in the last minute.",
        prompt: "What happened?",
        options: ["Bukhara won one–nil.", "Bukhara lost one–nil.", "It was a draw.", "We won one–nil."], answer: 0,
        hint: { en: "We lost to Bukhara = Bukhara beat us.", ru: "We lost to Bukhara = Бухара нас обыграла.", uz: "We lost to Bukhara = Buxoro bizni yengdi." },
        why: { en: "lose to a team = that team wins. Bukhara won 1–0.", ru: "lose to a team = эта команда выиграла. Бухара выиграла 1:0.", uz: "lose to a team = o‘sha jamoa yutadi. Buxoro 1:0 hisobida yutdi." },
      },
    ],
  },
  {
    id: "a2-reflexive", level: "a2", unit: "a2-u10", title: "Reflexive and possessive pronouns",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to use reflexive pronouns (myself, yourself, themselves…), say by myself, tell the difference between each other and themselves, know which verbs are NOT reflexive in English, and use possessive pronouns (mine, yours, hers…).",
      ru: "Вы научитесь употреблять возвратные местоимения (myself, yourself, themselves…), говорить by myself («сам, один»), различать each other и themselves, узнаете, какие глаголы НЕ возвратные в английском, и научитесь употреблять притяжательные местоимения (mine, yours, hers…).",
      uz: "Siz o‘zlik olmoshlarini (myself, yourself, themselves…) ishlatishni, by myself («o‘zim, yolg‘iz») deyishni, each other va themselves farqini, ingliz tilida qaysi fe’llar o‘zlik shaklida EMASligini bilib olasiz hamda egalik olmoshlarini (mine, yours, hers…) ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Reflexive pronouns: myself, yourself…", ru: "Возвратные местоимения: myself, yourself…", uz: "O‘zlik olmoshlari: myself, yourself…" },
        body: {
          en: "We use a reflexive pronoun when the subject and the object are the same person: I hurt myself (I hurt me). Russian uses «себя» or -ся for everyone; Uzbek uses “o‘zimni, o‘zingni…”. English has a different form for each person. Singular forms end in -self, plural forms end in -selves. We also use them: 1) after by to mean “alone, without help”: I live by myself. 2) to say “I did it, not another person”: I painted the room myself. Common phrases: hurt yourself, cut yourself, enjoy yourself (have a good time), help yourself (take some food or drink), look after yourself, introduce yourself, teach yourself.",
          ru: "Возвратное местоимение нужно, когда подлежащее и дополнение — один и тот же человек: I hurt myself (Я ушибся / поранился). В русском для всех лиц одно «себя» или -ся, а в английском у каждого лица своя форма. В единственном числе окончание -self, во множественном — -selves. Также их используют: 1) после by в значении «один, без помощи»: I live by myself (Я живу один). 2) чтобы подчеркнуть «сам, а не кто-то другой»: I painted the room myself (Я сам покрасил комнату). Частые выражения: hurt yourself (ушибиться), cut yourself (порезаться), enjoy yourself (хорошо провести время), help yourself (угощайся), look after yourself (береги себя), introduce yourself (представиться), teach yourself (научиться самостоятельно).",
          uz: "Ega va to‘ldiruvchi bir xil shaxs bo‘lsa, o‘zlik olmoshi ishlatiladi: I hurt myself (O‘zimni shikastladim / lat yedim). O‘zbek tilida “o‘zimni, o‘zingni, o‘zini…” deyiladi, ingliz tilida ham har bir shaxsning o‘z shakli bor. Birlikda -self, ko‘plikda -selves qo‘shimchasi. Ular yana: 1) by dan keyin «yolg‘iz, yordamsiz» ma’nosida ishlatiladi: I live by myself (Yolg‘iz yashayman). 2) «boshqa birov emas, o‘zim» deb ta’kidlash uchun: I painted the room myself (Xonani o‘zim bo‘yadim). Ko‘p ishlatiladigan iboralar: hurt yourself (lat yemoq), cut yourself (biror yeringni kesib olmoq), enjoy yourself (yaxshi vaqt o‘tkazmoq), help yourself (oling, marhamat), look after yourself (o‘zingizni ehtiyot qiling), introduce yourself (o‘zini tanishtirmoq), teach yourself (mustaqil o‘rganmoq).",
        },
        rules: [
          { en: "I → myself · you → yourself · he → himself · she → herself · it → itself", ru: "I → myself · you → yourself · he → himself · she → herself · it → itself", uz: "I → myself · you → yourself · he → himself · she → herself · it → itself" },
          { en: "we → ourselves · you (plural) → yourselves · they → themselves", ru: "we → ourselves · you (несколько человек) → yourselves · they → themselves", uz: "we → ourselves · you (bir necha kishi) → yourselves · they → themselves" },
          { en: "Spelling: himself (NOT hisself), themselves (NOT theirselves), -self → -selves.", ru: "Написание: himself (НЕ hisself), themselves (НЕ theirselves), во множественном -self → -selves.", uz: "Yozilishi: himself (hisself — XATO), themselves (theirselves — XATO), ko‘plikda -self → -selves." },
          { en: "by + reflexive = alone / without help: She did it by herself.", ru: "by + возвратное местоимение = один, без помощи: She did it by herself (Она сделала это сама).", uz: "by + o‘zlik olmoshi = yolg‘iz / yordamsiz: She did it by herself (U buni o‘zi qildi)." },
        ],
        pattern: "subject + verb + myself / yourself / himself / herself / itself / ourselves / yourselves / themselves",
      },
      {
        t: "explain",
        head: { en: "Not reflexive in English! And each other", ru: "В английском не возвратные! И each other", uz: "Ingliz tilida o‘zlik shaklida emas! Va each other" },
        body: {
          en: "Many Russian verbs with -ся and Uzbek verbs with -n-/-l- (yuvinmoq, kiyinmoq) are NOT reflexive in English. Don't add myself to them: wash (мыться / yuvinmoq) → I wash / I have a shower. dress (одеваться / kiyinmoq) → I get dressed. feel (чувствовать себя) → I feel tired. relax (расслабляться) → Relax! meet (встречаться) → We met at six. worry (беспокоиться) → Don't worry. Each other means one person does it to the other person, and the other person does it back (Russian «друг друга», Uzbek “bir-birini”). Compare: Aziz and Tom looked at each other (Aziz looked at Tom, Tom looked at Aziz). Aziz and Tom looked at themselves in the mirror (each looked at his own face).",
          ru: "Многие русские глаголы на -ся в английском НЕ возвратные. Не добавляйте к ним myself: мыться → I wash / I have a shower. Одеваться → I get dressed. Чувствовать себя → I feel tired. Расслабляться → Relax! Встречаться → We met at six. Беспокоиться → Don't worry. Each other значит «друг друга»: один делает что-то другому, а тот — ему. Сравните: Aziz and Tom looked at each other (Азиз посмотрел на Тома, а Том — на Азиза). Aziz and Tom looked at themselves in the mirror (каждый посмотрел на себя в зеркало).",
          uz: "O‘zbek tilidagi -n-/-l- li ko‘p fe’llar (yuvinmoq, kiyinmoq) ingliz tilida o‘zlik shaklida EMAS. Ularga myself qo‘shmang: yuvinmoq → I wash / I have a shower. Kiyinmoq → I get dressed. O‘zini his qilmoq → I feel tired. Bo‘shashmoq, dam olmoq → Relax! Uchrashmoq → We met at six. Xavotirlanmoq → Don't worry. Each other «bir-birini» degani: biri ikkinchisiga, ikkinchisi esa unga nimadir qiladi. Solishtiring: Aziz and Tom looked at each other (Aziz Tomga, Tom esa Azizga qaradi). Aziz and Tom looked at themselves in the mirror (har biri ko‘zguda o‘ziga qaradi).",
        },
        rules: [
          { en: "No myself: I get dressed · I wash / have a shower · I feel well · I relax · we meet · I worry", ru: "Без myself: I get dressed (одеваюсь) · I wash / have a shower (моюсь) · I feel well (чувствую себя хорошо) · I relax (отдыхаю) · we meet (встречаемся) · I worry (волнуюсь)", uz: "myself siz: I get dressed (kiyinaman) · I wash / have a shower (yuvinaman) · I feel well (o‘zimni yaxshi his qilaman) · I relax (dam olaman) · we meet (uchrashamiz) · I worry (xavotirlanaman)" },
          { en: "each other = друг друга / bir-birini: They help each other.", ru: "each other = друг друга: They help each other (Они помогают друг другу).", uz: "each other = bir-birini: They help each other (Ular bir-biriga yordam berishadi)." },
          { en: "themselves = each person to himself or herself: They hurt themselves.", ru: "themselves = каждый сам себе: They hurt themselves (Они ушиблись).", uz: "themselves = har kim o‘ziga: They hurt themselves (Ular lat yeyishdi)." },
        ],
        pattern: "They looked at each other. (A → B, B → A) · They looked at themselves. (A → A, B → B)",
      },
      {
        t: "explain",
        head: { en: "Possessive pronouns: mine, yours, hers…", ru: "Притяжательные местоимения: mine, yours, hers…", uz: "Egalik olmoshlari: mine, yours, hers…" },
        body: {
          en: "Before a noun we use my, your, his, her, our, their: This is my racket. When there is NO noun after it, we use mine, yours, his, hers, ours, theirs: This racket is mine. We often use them to answer Whose…? (= Чей? / Kimniki?): Whose bag is this? — It's hers. Possessive pronouns have no apostrophe and no article: yours (not your's), it's mine (not the mine).",
          ru: "Перед существительным ставим my, your, his, her, our, their: This is my racket. Если существительного ПОСЛЕ нет, используем mine, yours, his, hers, ours, theirs: This racket is mine (Эта ракетка моя). Часто они отвечают на вопрос Whose…? (Чей?): Whose bag is this? — It's hers (Её). У этих местоимений нет апострофа и артикля: yours (не your's), it's mine (не the mine).",
          uz: "Otdan oldin my, your, his, her, our, their ishlatiladi: This is my racket. Agar ulardan KEYIN ot bo‘lmasa, mine, yours, his, hers, ours, theirs ishlatiladi: This racket is mine (Bu raketka meniki). Ular ko‘pincha Whose…? (Kimniki?) savoliga javob bo‘ladi: Whose bag is this? — It's hers (Uniki). Bu olmoshlarda apostrof va artikl bo‘lmaydi: yours (your's emas), it's mine (the mine emas).",
        },
        rules: [
          { en: "my → mine · your → yours · his → his · her → hers · our → ours · their → theirs", ru: "my → mine · your → yours · his → his · her → hers · our → ours · their → theirs", uz: "my → mine · your → yours · his → his · her → hers · our → ours · their → theirs" },
          { en: "my + noun: It's my towel. · mine alone: It's mine.", ru: "my + существительное: It's my towel. · mine без существительного: It's mine.", uz: "my + ot: It's my towel. · mine otsiz: It's mine." },
          { en: "Whose + noun + is this? — It's mine / Timur's.", ru: "Whose + существительное + is this? — It's mine / Timur's. (Чей это…? — Мой / Тимура.)", uz: "Whose + ot + is this? — It's mine / Timur's. (Bu kimning…? — Meniki / Timurniki.)" },
        ],
        pattern: "This is my ball. = This ball is mine. · Whose is it? — It's yours / hers / ours / theirs.",
      },
      {
        t: "examples",
        items: [
          { en: "I hurt myself when I fell off my bike.", tr: { ru: "Я ушибся, когда упал с велосипеда.", uz: "Velosipeddan yiqilib, lat yedim." }, hl: "hurt myself" },
          { en: "Be careful with that knife! Don't cut yourself.", tr: { ru: "Осторожно с этим ножом! Не порежься.", uz: "U pichoqqa ehtiyot bo‘l! Qo‘lingni kesib olma." }, hl: "cut yourself" },
          {
            en: "Did you enjoy yourselves at the match?", tr: { ru: "Вам понравилось на матче? (Хорошо провели время?)", uz: "O‘yinda yaxshi vaqt o‘tkazdingizmi?" }, hl: "enjoy yourselves",
            note: { en: "yourselves = you (more than one person).", ru: "yourselves — когда «вы» — это несколько человек.", uz: "yourselves — «siz» bir necha kishi bo‘lganda." },
          },
          {
            en: "My little brother can get dressed by himself now.", tr: { ru: "Мой младший брат теперь умеет одеваться сам.", uz: "Ukam endi o‘zi kiyina oladi." }, hl: "by himself",
            note: { en: "get dressed (no himself), but by himself = without help.", ru: "get dressed — без himself, а by himself = сам, без помощи.", uz: "get dressed — himself siz, by himself esa = yordamsiz, o‘zi." },
          },
          { en: "Help yourself to some tea and fruit!", tr: { ru: "Угощайся чаем и фруктами!", uz: "Choy va mevadan oling, marhamat!" }, hl: "Help yourself" },
          { en: "The cat is washing itself on the sofa.", tr: { ru: "Кошка умывается на диване.", uz: "Mushuk divanda yuvinyapti." }, hl: "itself" },
          { en: "Sara and Tom looked at each other and laughed.", tr: { ru: "Сара и Том посмотрели друг на друга и засмеялись.", uz: "Sara va Tom bir-biriga qarab kulib yuborishdi." }, hl: "each other" },
          {
            en: "I usually have a shower and get dressed in ten minutes.", tr: { ru: "Обычно я принимаю душ и одеваюсь за десять минут.", uz: "Odatda o‘n daqiqada dush qabul qilib, kiyinib olaman." }, hl: "get dressed",
            note: { en: "Not “I wash myself and dress myself”. English doesn't need myself here.", ru: "Не «I wash myself and dress myself». Здесь myself не нужен.", uz: "“I wash myself and dress myself” emas. Bu yerda myself kerak emas." },
          },
          { en: "We met at the stadium at six.", tr: { ru: "Мы встретились у стадиона в шесть.", uz: "Biz soat oltida stadion oldida uchrashdik." }, hl: "We met" },
          { en: "Is this racket yours? — No, mine is in my bag.", tr: { ru: "Это твоя ракетка? — Нет, моя у меня в сумке.", uz: "Bu raketka senikimi? — Yo‘q, meniki sumkamda." }, hl: "yours" },
          { en: "These trainers aren't Madina's. Hers are white.", tr: { ru: "Это не кроссовки Мадины. Её — белые.", uz: "Bu krossovkalar Madinaniki emas. Uniki oq." }, hl: "Hers" },
          { en: "Whose ball is this? — It's ours.", tr: { ru: "Чей это мяч? — Наш.", uz: "Bu kimning to‘pi? — Bizniki." }, hl: "ours" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "hurt yourself", ipa: "/ˌhɜːt jɔːˈself/", pos: "phrase", def: { en: "to injure your own body by accident", ru: "случайно повредить себе что-то, ушибиться", uz: "tasodifan o‘zini shikastlamoq, lat yemoq" }, tr: { ru: "ушибиться, пораниться", uz: "lat yemoq" }, ex: "Did you hurt yourself when you fell?", exTr: { ru: "Ты ушибся, когда упал?", uz: "Yiqilganingda lat yedingmi?" } },
          { w: "cut yourself", ipa: "/ˌkʌt jɔːˈself/", pos: "phrase", def: { en: "to make a small cut on your skin by accident", ru: "случайно порезать кожу", uz: "tasodifan terini kesib olmoq" }, tr: { ru: "порезаться", uz: "kesib olmoq" }, ex: "Dad cut himself while he was cooking.", exTr: { ru: "Папа порезался, когда готовил.", uz: "Dadam ovqat pishirayotib qo‘lini kesib oldi." } },
          { w: "enjoy yourself", ipa: "/ɪnˌdʒɔɪ jɔːˈself/", pos: "phrase", def: { en: "to have a good time", ru: "хорошо провести время", uz: "yaxshi vaqt o‘tkazmoq" }, tr: { ru: "хорошо провести время", uz: "maza qilmoq" }, ex: "Enjoy yourselves at the party!", exTr: { ru: "Хорошо вам повеселиться на вечеринке!", uz: "Bazmda yaxshi dam oling!" } },
          { w: "help yourself", ipa: "/ˌhelp jɔːˈself/", pos: "phrase", def: { en: "take some food or drink, you don't need to ask", ru: "берите еду или напитки, не спрашивая", uz: "so‘ramasdan ovqat yoki ichimlik oling" }, tr: { ru: "угощайся", uz: "oling, marhamat" }, ex: "Help yourself to some plov.", exTr: { ru: "Угощайся пловом.", uz: "Palovdan oling, marhamat." } },
          { w: "look after yourself", ipa: "/ˌlʊk ˈɑːf.tə jɔːˈself/", pos: "phrase", def: { en: "to keep yourself healthy and safe", ru: "заботиться о своём здоровье и безопасности", uz: "o‘z sog‘lig‘i va xavfsizligiga g‘amxo‘rlik qilmoq" }, tr: { ru: "береги себя", uz: "o‘zingni ehtiyot qil" }, ex: "Goodbye, and look after yourself!", exTr: { ru: "До свидания и береги себя!", uz: "Xayr, o‘zingni ehtiyot qil!" } },
          { w: "introduce yourself", ipa: "/ˌɪn.trəˈdjuːs jɔːˈself/", pos: "phrase", def: { en: "to tell people your name when you meet them", ru: "назвать своё имя при знакомстве", uz: "tanishganda ismingizni aytmoq" }, tr: { ru: "представиться", uz: "o‘zini tanishtirmoq" }, ex: "The new player introduced himself to the team.", exTr: { ru: "Новый игрок представился команде.", uz: "Yangi o‘yinchi jamoaga o‘zini tanishtirdi." } },
          { w: "teach yourself", ipa: "/ˌtiːtʃ jɔːˈself/", pos: "phrase", def: { en: "to learn something without a teacher", ru: "научиться чему-то без учителя", uz: "o‘qituvchisiz nimanidir o‘rganmoq" }, tr: { ru: "научиться самому", uz: "mustaqil o‘rganmoq" }, ex: "She taught herself to play chess.", exTr: { ru: "Она сама научилась играть в шахматы.", uz: "U shaxmat o‘ynashni mustaqil o‘rgandi." } },
          { w: "by myself", ipa: "/baɪ maɪˈself/", pos: "phrase", def: { en: "alone, or without help", ru: "один, в одиночку или без помощи", uz: "yolg‘iz yoki yordamsiz" }, tr: { ru: "сам, один", uz: "o‘zim, yolg‘iz" }, ex: "I go running by myself in the morning.", exTr: { ru: "По утрам я бегаю один.", uz: "Ertalab yolg‘iz yuguraman." } },
          { w: "each other", ipa: "/ˌiːtʃ ˈʌð.ə/", pos: "pronoun", def: { en: "A does it to B and B does it to A", ru: "А делает что-то Б, а Б — А", uz: "A B ga, B esa A ga nimadir qiladi" }, tr: { ru: "друг друга", uz: "bir-birini" }, ex: "Madina and Olga call each other every evening.", exTr: { ru: "Мадина и Ольга звонят друг другу каждый вечер.", uz: "Madina va Olga har kuni kechqurun bir-biriga qo‘ng‘iroq qilishadi." } },
          { w: "get dressed", ipa: "/ˌɡet ˈdrest/", pos: "phrase", def: { en: "to put your clothes on", ru: "надеть одежду", uz: "kiyimini kiymoq" }, tr: { ru: "одеваться", uz: "kiyinmoq" }, ex: "Get dressed quickly. We're late!", exTr: { ru: "Одевайся быстрее. Мы опаздываем!", uz: "Tezroq kiyin. Kechikyapmiz!" } },
          { w: "relax", ipa: "/rɪˈlæks/", pos: "verb", def: { en: "to rest and become calm", ru: "отдыхать, успокоиться", uz: "dam olmoq, tinchlanmoq" }, tr: { ru: "расслабляться", uz: "bo‘shashmoq, dam olmoq" }, ex: "After training I relax in the sauna.", exTr: { ru: "После тренировки я расслабляюсь в сауне.", uz: "Mashg‘ulotdan keyin saunada dam olaman." } },
          { w: "whose", ipa: "/huːz/", pos: "question word", def: { en: "asks who something belongs to", ru: "спрашивает, кому принадлежит вещь", uz: "narsa kimga tegishli ekanini so‘raydi" }, tr: { ru: "чей", uz: "kimning" }, ex: "Whose towel is this?", exTr: { ru: "Чьё это полотенце?", uz: "Bu kimning sochig‘i?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Madina, is this towel yours?", tr: { ru: "Мадина, это твоё полотенце?", uz: "Madina, bu sochiq senikimi?" } },
          { who: "Madina", voice: "f2", text: "No, it isn't mine. Mine is green. I think it's Sara's. Yes, look, her name is on it. It's hers.", tr: { ru: "Нет, не моё. Моё зелёное. Думаю, это Сары. Да, смотри, на нём её имя. Это её.", uz: "Yo‘q, meniki emas. Meniki yashil. Menimcha, Saraniki. Ha, qara, ustida uning ismi bor. Uniki." } },
          { who: "Olga", voice: "f", text: "How's your knee? You fell in the second half.", tr: { ru: "Как твоё колено? Ты упала во втором тайме.", uz: "Tizzang qalay? Ikkinchi taymda yiqilding-ku." } },
          { who: "Madina", voice: "f2", text: "I hurt myself a bit, but it's OK. I can walk by myself.", tr: { ru: "Я немного ушиблась, но всё нормально. Могу идти сама.", uz: "Biroz lat yedim, lekin hammasi joyida. O‘zim yura olaman." } },
          { who: "Coach", voice: "m", text: "Well done, girls! That was a great game. Did you enjoy yourselves?", tr: { ru: "Молодцы, девочки! Отличная игра. Вам понравилось?", uz: "Barakalla, qizlar! Ajoyib o‘yin bo‘ldi. Yaxshi vaqt o‘tkazdingizmi?" } },
          { who: "Olga", voice: "f", text: "Yes, we did! We really helped each other today.", tr: { ru: "Да! Сегодня мы правда помогали друг другу.", uz: "Ha! Bugun haqiqatan ham bir-birimizga yordam berdik." } },
          { who: "Coach", voice: "m", text: "You did. Now get dressed, relax and look after yourselves. Madina, put some ice on that knee.", tr: { ru: "Это точно. А теперь одевайтесь, отдыхайте и берегите себя. Мадина, приложи лёд к колену.", uz: "Ha, shunday. Endi kiyininglar, dam olinglar va o‘zlaringizni ehtiyot qilinglar. Madina, tizzangga muz qo‘y." } },
          { who: "Madina", voice: "f2", text: "OK, I will. Olga, whose bottle is this? Is it yours?", tr: { ru: "Хорошо. Ольга, чья это бутылка? Твоя?", uz: "Xo‘p. Olga, bu kimning shishasi? Senikimi?" } },
          { who: "Olga", voice: "f", text: "Yes, it's mine. Thanks!", tr: { ru: "Да, моя. Спасибо!", uz: "Ha, meniki. Rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I feel myself much better today.", right: "I feel much better today.",
            why: { en: "Russian «чувствую себя» is just feel in English. No myself.", ru: "«Чувствую себя» по-английски — просто feel. Без myself.", uz: "«O‘zimni his qilyapman» ingliz tilida shunchaki feel. myself siz." },
          },
          {
            wrong: "He hurt hisself at football.", right: "He hurt himself at football.",
            why: { en: "The correct form is himself. hisself is not standard English.", ru: "Правильно himself. Формы hisself в нормальном английском нет.", uz: "To‘g‘risi himself. hisself standart ingliz tilida yo‘q." },
          },
          {
            wrong: "The children enjoyed theirselves.", right: "The children enjoyed themselves.",
            why: { en: "they → themselves (them + selves), not theirselves.", ru: "they → themselves (them + selves), а не theirselves.", uz: "they → themselves (them + selves), theirselves emas." },
          },
          {
            wrong: "We met ourselves at the café.", right: "We met at the café.",
            why: { en: "«Встречаться» / “uchrashmoq” is just meet. Don't add ourselves.", ru: "«Встречаться» — просто meet. Не добавляйте ourselves.", uz: "«Uchrashmoq» — shunchaki meet. ourselves qo‘shmang." },
          },
          {
            wrong: "Olga and Anna phone themselves every day. (meaning: Olga phones Anna, Anna phones Olga)", right: "Olga and Anna phone each other every day.",
            why: { en: "When A phones B and B phones A, use each other.", ru: "Если А звонит Б, а Б — А, нужно each other (друг другу).", uz: "A B ga, B esa A ga qo‘ng‘iroq qilsa, each other (bir-biriga) ishlatiladi." },
          },
          {
            wrong: "Is this pen your? — Yes, it's my.", right: "Is this pen yours? — Yes, it's mine.",
            why: { en: "With no noun after it, use yours / mine (not your / my).", ru: "Если после местоимения нет существительного, нужны yours / mine (а не your / my).", uz: "Olmoshdan keyin ot bo‘lmasa, yours / mine kerak (your / my emas)." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e1", kind: "match",
          instr: { en: "Match the pronoun with its reflexive form.", ru: "Соедините местоимение с его возвратной формой.", uz: "Olmoshni uning o‘zlik shakli bilan moslang." },
          pairs: [
            { en: "I", m: { en: "myself", ru: "myself", uz: "myself" } },
            { en: "he", m: { en: "himself", ru: "himself", uz: "himself" } },
            { en: "she", m: { en: "herself", ru: "herself", uz: "herself" } },
            { en: "we", m: { en: "ourselves", ru: "ourselves", uz: "ourselves" } },
            { en: "they", m: { en: "themselves", ru: "themselves", uz: "themselves" } },
          ],
          hint: { en: "Singular → -self, plural → -selves.", ru: "Единственное число → -self, множественное → -selves.", uz: "Birlik → -self, ko‘plik → -selves." },
          why: { en: "I – myself, he – himself, she – herself, we – ourselves, they – themselves.", ru: "I – myself, he – himself, she – herself, we – ourselves, they – themselves.", uz: "I – myself, he – himself, she – herself, we – ourselves, they – themselves." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e2", kind: "mc", instr: CHOOSE,
          prompt: "Be careful with that knife, Aziz! Don't cut ___.",
          options: ["yourself", "you", "yourselves", "your"], answer: 0,
          wrong: {
            1: { en: "The subject (you) and the object are the same person, so use the reflexive form.", ru: "Подлежащее (you) и дополнение — один человек, нужна возвратная форма.", uz: "Ega (you) va to‘ldiruvchi bir kishi, o‘zlik shakli kerak." },
            2: { en: "yourselves is for more than one person. Aziz is one person.", ru: "yourselves — для нескольких человек, а Азиз один.", uz: "yourselves — bir necha kishi uchun, Aziz esa bitta." },
          },
          hint: { en: "One person: you → ?", ru: "Один человек: you → ?", uz: "Bir kishi: you → ?" },
          why: { en: "Don't cut yourself. (one person → yourself)", ru: "Don't cut yourself — Не порежься. (один человек → yourself)", uz: "Don't cut yourself — Qo‘lingni kesib olma. (bir kishi → yourself)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e3", kind: "fill",
          instr: { en: "Write the reflexive pronoun.", ru: "Впишите возвратное местоимение.", uz: "O‘zlik olmoshini yozing." },
          prompt: "Tom fell off his bike and hurt ___.",
          answer: ["himself"],
          tr: { ru: "Том упал с велосипеда и ушибся.", uz: "Tom velosipeddan yiqilib, lat yedi." },
          hint: { en: "Tom = he.", ru: "Tom = he.", uz: "Tom = he." },
          why: { en: "he → himself: Tom hurt himself.", ru: "he → himself: Tom hurt himself.", uz: "he → himself: Tom hurt himself." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e4", kind: "fill",
          instr: { en: "Write the reflexive pronoun.", ru: "Впишите возвратное местоимение.", uz: "O‘zlik olmoshini yozing." },
          prompt: "Hi, boys! Did you enjoy ___ at the football camp?",
          answer: ["yourselves"],
          tr: { ru: "Привет, ребята! Вам понравилось в футбольном лагере?", uz: "Salom, bolalar! Futbol lagerida yaxshi dam oldingizmi?" },
          hint: { en: "you = more than one person.", ru: "you = несколько человек.", uz: "you = bir necha kishi." },
          why: { en: "you (plural) → yourselves: Did you enjoy yourselves?", ru: "you (мн. ч.) → yourselves: Did you enjoy yourselves?", uz: "you (ko‘plik) → yourselves: Did you enjoy yourselves?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e5", kind: "fill",
          instr: { en: "Write the reflexive pronoun.", ru: "Впишите возвратное местоимение.", uz: "O‘zlik olmoshini yozing." },
          prompt: "Nobody helped Dilnoza. She made the cake by ___.",
          answer: ["herself"],
          tr: { ru: "Дильнозе никто не помогал. Она испекла торт сама.", uz: "Dilnozaga hech kim yordam bermadi. U tortni o‘zi pishirdi." },
          hint: { en: "by + reflexive = without help. Dilnoza = she.", ru: "by + возвратное = без помощи. Dilnoza = she.", uz: "by + o‘zlik olmoshi = yordamsiz. Dilnoza = she." },
          why: { en: "She made it by herself = alone, without help.", ru: "She made it by herself — сама, без помощи.", uz: "She made it by herself — o‘zi, yordamsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e6", kind: "mc", instr: CHOOSE,
          prompt: "Aziz and Timur are best friends. They help ___ with their homework.",
          options: ["each other", "themselves", "theirselves", "them"], answer: 0,
          wrong: {
            1: { en: "themselves = each boy helps only himself. Friends help one another.", ru: "themselves = каждый помогает только себе. А друзья помогают друг другу.", uz: "themselves = har biri faqat o‘ziga yordam beradi. Do‘stlar esa bir-biriga yordam berishadi." },
            2: { en: "theirselves is not correct English.", ru: "Формы theirselves нет.", uz: "theirselves shakli yo‘q." },
          },
          hint: { en: "Aziz helps Timur, and Timur helps Aziz.", ru: "Азиз помогает Тимуру, а Тимур — Азизу.", uz: "Aziz Timurga, Timur esa Azizga yordam beradi." },
          why: { en: "A ↔ B = each other: They help each other.", ru: "A ↔ Б = each other: They help each other (друг другу).", uz: "A ↔ B = each other: They help each other (bir-biriga)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e7", kind: "mc", instr: CHOOSE,
          prompt: "I had a cold last week, but I feel ___ now.",
          options: ["much better", "myself much better", "me much better"], answer: 0,
          wrong: {
            1: { en: "feel is not reflexive in English: I feel better.", ru: "feel в английском не возвратный: I feel better.", uz: "feel ingliz tilida o‘zlik shaklida emas: I feel better." },
          },
          hint: { en: "Don't translate «чувствую себя» word for word.", ru: "Не переводите «чувствую себя» дословно.", uz: "«O‘zimni his qilyapman» ni so‘zma-so‘z tarjima qilmang." },
          why: { en: "I feel much better now. No myself after feel.", ru: "I feel much better now. После feel не нужно myself.", uz: "I feel much better now. feel dan keyin myself kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e8", kind: "fix", instr: FIX,
          sentence: "He looked at hisself in the mirror and smiled.", at: 3, answer: ["himself"],
          hint: { en: "he → him + self.", ru: "he → him + self.", uz: "he → him + self." },
          why: { en: "himself, not hisself.", ru: "himself, а не hisself.", uz: "himself, hisself emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e9", kind: "fix", instr: FIX,
          sentence: "The children enjoyed theirselves at the swimming pool.", at: 3, answer: ["themselves"],
          hint: { en: "they → them + selves.", ru: "they → them + selves.", uz: "they → them + selves." },
          why: { en: "The children enjoyed themselves. (themselves, not theirselves)", ru: "The children enjoyed themselves. (themselves, а не theirselves)", uz: "The children enjoyed themselves. (themselves, theirselves emas)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I get dressed quickly in the morning.", "We relaxed ourselves on the beach.", "They looked at each other and smiled.", "Do you feel yourself OK?", "Help yourself to some tea!"], answer: [0, 2, 4],
          hint: { en: "relax and feel are not reflexive in English.", ru: "relax и feel в английском не возвратные.", uz: "relax va feel ingliz tilida o‘zlik shaklida emas." },
          why: { en: "We relaxed on the beach. Do you feel OK? — no reflexive pronoun.", ru: "We relaxed on the beach. Do you feel OK? — без возвратного местоимения.", uz: "We relaxed on the beach. Do you feel OK? — o‘zlik olmoshisiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e11", kind: "mc", instr: CHOOSE,
          prompt: "Whose towel is this? — It's ___. Her name is on it.",
          options: ["hers", "her", "her's", "she's"], answer: 0,
          wrong: {
            1: { en: "her needs a noun after it: her towel.", ru: "После her нужно существительное: her towel.", uz: "her dan keyin ot kerak: her towel." },
            2: { en: "Possessive pronouns have no apostrophe.", ru: "У притяжательных местоимений нет апострофа.", uz: "Egalik olmoshlarida apostrof yo‘q." },
          },
          hint: { en: "No noun after the gap.", ru: "После пропуска нет существительного.", uz: "Bo‘sh joydan keyin ot yo‘q." },
          why: { en: "It's hers. (= It's her towel.)", ru: "It's hers. (= It's her towel. — Это её.)", uz: "It's hers. (= It's her towel. — Uniki.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e12", kind: "fill",
          instr: { en: "Write a possessive pronoun (mine, yours, his, hers, ours, theirs).", ru: "Впишите притяжательное местоимение (mine, yours, his, hers, ours, theirs).", uz: "Egalik olmoshini yozing (mine, yours, his, hers, ours, theirs)." },
          prompt: "This isn't my racket. Mine is blue. Is this one ___, Sara?",
          answer: ["yours"],
          tr: { ru: "Это не моя ракетка. Моя синяя. Эта твоя, Сара?", uz: "Bu mening raketkam emas. Meniki ko‘k. Bunisi senikimi, Sara?" },
          hint: { en: "You are asking Sara: your racket → ?", ru: "Вы спрашиваете Сару: your racket → ?", uz: "Siz Saradan so‘rayapsiz: your racket → ?" },
          why: { en: "your racket → yours: Is this one yours?", ru: "your racket → yours: Is this one yours? (Эта твоя?)", uz: "your racket → yours: Is this one yours? (Bunisi senikimi?)" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e13", kind: "fix", instr: FIX,
          sentence: "Is this ball your or Timur's?", at: 3, answer: ["yours"],
          hint: { en: "There is no noun after the pronoun.", ru: "После местоимения нет существительного.", uz: "Olmoshdan keyin ot yo‘q." },
          why: { en: "Is this ball yours or Timur's? — no noun → yours.", ru: "Is this ball yours or Timur's? — нет существительного → yours.", uz: "Is this ball yours or Timur's? — ot yo‘q → yours." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e14", kind: "order", instr: ORDER,
          words: ["She", "taught", "herself", "to", "play", "the", "guitar."],
          tr: { ru: "Она сама научилась играть на гитаре.", uz: "U gitara chalishni mustaqil o‘rgandi." },
          hint: { en: "teach yourself + to + verb.", ru: "teach yourself + to + глагол.", uz: "teach yourself + to + fe’l." },
          why: { en: "She taught herself to play the guitar = she learned with no teacher.", ru: "She taught herself to play the guitar — научилась без учителя.", uz: "She taught herself to play the guitar — o‘qituvchisiz o‘rgandi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e15", kind: "order", instr: ORDER_Q,
          words: ["How", "did", "you", "hurt", "yourself?"],
          extra: ["myself"],
          tr: { ru: "Как ты ушибся?", uz: "Qanday qilib lat yeding?" },
          hint: { en: "How + did + you + verb…? The pronoun must match you.", ru: "How + did + you + глагол…? Местоимение должно соответствовать you.", uz: "How + did + you + fe’l…? Olmosh you ga mos bo‘lishi kerak." },
          why: { en: "How did you hurt yourself? — you → yourself (not myself).", ru: "How did you hurt yourself? — you → yourself (а не myself).", uz: "How did you hurt yourself? — you → yourself (myself emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e16", kind: "listen", instr: LISTEN,
          say: "My grandmother lives by herself in Samarkand, but she can still look after herself very well.",
          prompt: "Who does the grandmother live with?",
          options: ["Nobody. She lives alone.", "With her son.", "With a nurse.", "With the speaker."], answer: 0,
          hint: { en: "by herself = alone.", ru: "by herself = одна.", uz: "by herself = yolg‘iz." },
          why: { en: "She lives by herself = she lives alone.", ru: "She lives by herself — она живёт одна.", uz: "She lives by herself — u yolg‘iz yashaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e17", kind: "listen", instr: LISTEN,
          say: "Anna and Olga didn't say a word. They just looked at each other and laughed.",
          prompt: "What did Anna and Olga do?",
          options: ["Anna looked at Olga, and Olga looked at Anna.", "Each girl looked at herself in a mirror.", "They looked at the speaker.", "They talked a lot."], answer: 0,
          wrong: {
            1: { en: "That would be themselves. You heard each other.", ru: "Это было бы themselves. А вы слышали each other.", uz: "Bu themselves bo‘lardi. Siz esa each other ni eshitdingiz." },
          },
          hint: { en: "Listen for each other or themselves.", ru: "Слушайте: each other или themselves?", uz: "Tinglang: each other mi yoki themselves mi?" },
          why: { en: "each other: A looked at B and B looked at A.", ru: "each other: А посмотрела на Б, а Б — на А.", uz: "each other: A B ga, B esa A ga qaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-reflexive-e18", kind: "dict", instr: DICT,
          say: "Help yourself to some fruit.",
          answer: ["Help yourself to some fruit."],
          hint: { en: "A polite offer: five words.", ru: "Вежливое предложение угоститься: пять слов.", uz: "Xushmuomala taklif: besh so‘z." },
          why: { en: "Help yourself to… = please take some…", ru: "Help yourself to… = угощайтесь…", uz: "Help yourself to… = …dan oling, marhamat." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Stress the second part: my-SELF, them-SELVES, each OTH-er.",
          ru: "Послушайте и повторите. Ударение на вторую часть: my-SELF, them-SELVES, each OTH-er.",
          uz: "Tinglang va takrorlang. Urg‘u ikkinchi qismga tushadi: my-SELF, them-SELVES, each OTH-er.",
        },
        lines: [
          { voice: "m", text: "Be careful! Don't hurt yourself.", tr: { ru: "Осторожно! Не ушибись.", uz: "Ehtiyot bo‘l! Lat yeb qolma." } },
          { voice: "f", text: "I made this cake by myself.", tr: { ru: "Я сама испекла этот торт.", uz: "Bu tortni o‘zim pishirdim." } },
          { voice: "m", text: "Did you enjoy yourselves at the match?", tr: { ru: "Вам понравилось на матче?", uz: "O‘yinda yaxshi vaqt o‘tkazdingizmi?" } },
          { voice: "f", text: "The players helped each other a lot.", tr: { ru: "Игроки очень помогали друг другу.", uz: "O‘yinchilar bir-biriga ko‘p yordam berishdi." } },
          { voice: "m", text: "Is this bottle yours? — No, mine is red.", tr: { ru: "Это твоя бутылка? — Нет, моя красная.", uz: "Bu shisha senikimi? — Yo‘q, meniki qizil." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Write about a sports day, a match or a trip with friends. Use at least three reflexive pronouns (myself, ourselves…), each other, and two possessive pronouns (mine, theirs…). Did anyone hurt themselves? Did you enjoy yourselves?",
          ru: "Напишите о дне спорта, матче или поездке с друзьями. Используйте не менее трёх возвратных местоимений (myself, ourselves…), each other и два притяжательных местоимения (mine, theirs…). Кто-нибудь ушибся? Вам понравилось?",
          uz: "Sport kuni, o‘yin yoki do‘stlar bilan sayohat haqida yozing. Kamida uchta o‘zlik olmoshi (myself, ourselves…), each other va ikkita egalik olmoshi (mine, theirs…) ishlating. Kimdir lat yedimi? Yaxshi vaqt o‘tkazdingizmi?",
        },
        tips: [
          { en: "Check the person: we → ourselves, they → themselves.", ru: "Проверьте лицо: we → ourselves, they → themselves.", uz: "Shaxsni tekshiring: we → ourselves, they → themselves." },
          { en: "Don't add myself to feel, relax, meet, get dressed.", ru: "Не добавляйте myself к feel, relax, meet, get dressed.", uz: "feel, relax, meet, get dressed ga myself qo‘shmang." },
          { en: "mine / yours / hers stand alone, with no noun after them.", ru: "mine / yours / hers стоят без существительного после них.", uz: "mine / yours / hers dan keyin ot kelmaydi." },
        ],
        model: "Last Saturday my class had a sports day in the park. We met at the gate at nine o'clock. First we played volleyball. Our team won, and we really helped each other. Then Aziz tried to do a handstand and hurt himself, but only a little. At lunch the teacher said, \"Help yourselves!\" and we ate plov. My water bottle was empty, so Madina gave me hers. In the afternoon I went running by myself. Everyone enjoyed themselves, and I felt tired but happy.",
        modelTr: {
          ru: "В прошлую субботу у нашего класса был день спорта в парке. Мы встретились у ворот в девять часов. Сначала мы играли в волейбол. Наша команда выиграла, и мы правда помогали друг другу. Потом Азиз попробовал встать на руки и ушибся, но совсем немного. За обедом учитель сказал: «Угощайтесь!», и мы ели плов. Моя бутылка с водой была пустой, поэтому Мадина дала мне свою. После обеда я бегал один. Всем понравилось, а я устал, но был счастлив.",
          uz: "O‘tgan shanba sinfimiz parkda sport kunini o‘tkazdi. Soat to‘qqizda darvoza oldida uchrashdik. Avval voleybol o‘ynadik. Jamoamiz yutdi, biz haqiqatan bir-birimizga yordam berdik. Keyin Aziz qo‘lida turishga urinib, lat yedi, lekin ozgina. Tushlikda o‘qituvchi «Marhamat, olinglar!» dedi va biz palov yedik. Suv shisham bo‘sh edi, shuning uchun Madina menga o‘zinikini berdi. Tushdan keyin yolg‘iz yugurdim. Hamma yaxshi vaqt o‘tkazdi, men esa charchagan, lekin baxtli edim.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-reflexive-q1", kind: "mc", instr: CHOOSE,
        prompt: "I cut ___ while I was cooking dinner.",
        options: ["myself", "me", "mine", "my"], answer: 0,
        hint: { en: "I did it to I.", ru: "Я сделал это сам себе.", uz: "Men buni o‘zimga qildim." },
        why: { en: "I cut myself. Subject and object are the same person.", ru: "I cut myself — Я порезался. Подлежащее и дополнение — одно лицо.", uz: "I cut myself — Qo‘limni kesib oldim. Ega va to‘ldiruvchi bir shaxs." },
      },
      {
        id: "a2-reflexive-q2", kind: "fill",
        instr: { en: "Write the reflexive pronoun.", ru: "Впишите возвратное местоимение.", uz: "O‘zlik olmoshini yozing." },
        prompt: "The twins are only six, but they can get dressed by ___.",
        answer: ["themselves"],
        tr: { ru: "Близнецам всего шесть, но они умеют одеваться сами.", uz: "Egizaklar atigi olti yoshda, lekin o‘zlari kiyina olishadi." },
        hint: { en: "they → ?", ru: "they → ?", uz: "they → ?" },
        why: { en: "they → themselves: by themselves = without help.", ru: "they → themselves: by themselves = сами, без помощи.", uz: "they → themselves: by themselves = o‘zlari, yordamsiz." },
      },
      {
        id: "a2-reflexive-q3", kind: "mc", instr: CHOOSE,
        prompt: "Olga lives in Moscow and Anna lives in London, but they phone ___ every week.",
        options: ["each other", "themselves", "ourselves"], answer: 0,
        hint: { en: "Olga phones Anna, Anna phones Olga.", ru: "Ольга звонит Анне, Анна — Ольге.", uz: "Olga Annaga, Anna Olgaga qo‘ng‘iroq qiladi." },
        why: { en: "A ↔ B = each other.", ru: "A ↔ Б = each other (друг другу).", uz: "A ↔ B = each other (bir-biriga)." },
      },
      {
        id: "a2-reflexive-q4", kind: "fix", instr: FIX,
        sentence: "This isn't my phone. My is black.", at: 4, answer: ["mine"],
        hint: { en: "There is no noun after the second pronoun.", ru: "После второго местоимения нет существительного.", uz: "Ikkinchi olmoshdan keyin ot yo‘q." },
        why: { en: "Mine is black. (= My phone is black.)", ru: "Mine is black. (= My phone is black. — Мой чёрный.)", uz: "Mine is black. (= My phone is black. — Meniki qora.)" },
      },
      {
        id: "a2-reflexive-q5", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["We met at the stadium.", "We met ourselves at the stadium.", "We met us at the stadium."], answer: 0,
        hint: { en: "meet is not reflexive in English.", ru: "meet в английском не возвратный.", uz: "meet ingliz tilida o‘zlik shaklida emas." },
        why: { en: "We met at the stadium. «Встречаться» = meet.", ru: "We met at the stadium. «Встречаться» = просто meet.", uz: "We met at the stadium. «Uchrashmoq» = shunchaki meet." },
      },
    ],
  },
  {
    id: "a2-doctor-f", level: "a2", unit: "a2-u10", title: "At the pharmacy and the doctor",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to describe your symptoms to a doctor, say how long you have had them (for three days, since Monday), understand the doctor's advice with should and must, and buy medicine at a pharmacy.",
      ru: "Вы научитесь описывать врачу свои симптомы, говорить, как долго они у вас (for three days, since Monday), понимать советы врача с should и must и покупать лекарства в аптеке.",
      uz: "Siz shifokorga alomatlaringizni tasvirlab berishni, ular qancha vaqtdan beri borligini aytishni (for three days, since Monday), shifokorning should va must bilan bergan maslahatlarini tushunishni va dorixonadan dori sotib olishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "At the doctor's: describing the problem", ru: "У врача: как описать проблему", uz: "Shifokor qabulida: muammoni tasvirlash" },
        body: {
          en: "First you make an appointment (a time to see the doctor): I'd like to make an appointment with the doctor, please. The doctor asks: What seems to be the problem? / What's the matter? Where does it hurt? How long have you had it? Are you allergic to anything? You answer with the words from the first lesson: I've got a cough. It hurts here. To say how long, learn this phrase as a block: I've had it for + a period (for three days, for a week) or I've had it since + the start (since Monday, since yesterday). A simple way too: It started three days ago.",
          ru: "Сначала нужно записаться на приём — make an appointment: I'd like to make an appointment with the doctor, please (Я хотел бы записаться к врачу). Врач спрашивает: What seems to be the problem? / What's the matter? (На что жалуетесь?) Where does it hurt? (Где болит?) How long have you had it? (Как давно это у вас?) Are you allergic to anything? (У вас есть на что-нибудь аллергия?) Отвечайте словами из первого урока: I've got a cough. It hurts here (Болит здесь). Чтобы сказать, как давно, выучите фразу целиком: I've had it for + срок (for three days — уже три дня, for a week — неделю) или I've had it since + начало (since Monday — с понедельника, since yesterday — со вчерашнего дня). Можно и проще: It started three days ago (Это началось три дня назад).",
          uz: "Avval qabulga yoziling — make an appointment: I'd like to make an appointment with the doctor, please (Shifokor qabuliga yozilmoqchi edim). Shifokor so‘raydi: What seems to be the problem? / What's the matter? (Nimadan shikoyat qilyapsiz?) Where does it hurt? (Qayeringiz og‘riyapti?) How long have you had it? (Qachondan beri?) Are you allergic to anything? (Biror narsaga allergiyangiz bormi?) Birinchi darsdagi so‘zlar bilan javob bering: I've got a cough. It hurts here (Shu yerim og‘riyapti). Qancha vaqtdan beri ekanini aytish uchun iborani to‘liq yodlang: I've had it for + muddat (for three days — uch kundan beri, for a week — bir haftadan beri) yoki I've had it since + boshlanish (since Monday — dushanbadan beri, since yesterday — kechadan beri). Oddiyroq yo‘li ham bor: It started three days ago (Uch kun oldin boshlandi).",
        },
        rules: [
          { en: "for + a period: for two days, for a week, for a month", ru: "for + срок: for two days, for a week, for a month", uz: "for + muddat: for two days, for a week, for a month" },
          { en: "since + the start: since Monday, since yesterday, since 8 o'clock, since last week", ru: "since + момент начала: since Monday, since yesterday, since 8 o'clock, since last week", uz: "since + boshlanish vaqti: since Monday, since yesterday, since 8 o'clock, since last week" },
          { en: "I've had a cough for three days. (NOT I have a cough since three days.)", ru: "I've had a cough for three days. (НЕ I have a cough since three days — по-русски «уже три дня», но в английском for и have had.)", uz: "I've had a cough for three days. (I have a cough since three days — XATO; o‘zbekcha «uch kundan beri», lekin inglizchada for va have had.)" },
          { en: "make an appointment WITH the doctor · go TO the doctor's", ru: "make an appointment WITH the doctor (записаться к врачу) · go TO the doctor's (пойти к врачу)", uz: "make an appointment WITH the doctor (shifokor qabuliga yozilmoq) · go TO the doctor's (shifokorga bormoq)" },
        ],
        pattern: "What seems to be the problem? → I've got… · How long have you had it? → For three days. / Since Monday.",
      },
      {
        t: "explain",
        head: { en: "The doctor's advice and the pharmacy", ru: "Советы врача и аптека", uz: "Shifokor maslahati va dorixona" },
        body: {
          en: "The doctor gives advice with should and rules with must. You should rest = it's a good idea. You shouldn't go out = it's not a good idea. You must take this medicine = it's very important, it's the doctor's rule. You mustn't drive = it's dangerous, don't do it! After should and must use the verb with no to and no -s. At the pharmacy, ask: Have you got anything for a sore throat? Can I have something for a headache, please? Do I need a prescription? How often should I take it? The pharmacist says: Take two tablets three times a day, after meals. Strategy: repeat the instructions to check: So, two tablets three times a day?",
          ru: "Врач даёт советы с should и правила с must. You should rest = вам стоит отдохнуть (хорошая идея). You shouldn't go out = вам не стоит выходить. You must take this medicine = вы обязательно должны принимать это лекарство (очень важно, правило врача). You mustn't drive = вам нельзя водить машину (опасно!). После should и must глагол стоит без to и без -s. В аптеке спрашивайте: Have you got anything for a sore throat? (У вас есть что-нибудь от боли в горле?) Can I have something for a headache, please? (Дайте, пожалуйста, что-нибудь от головной боли.) Do I need a prescription? (Нужен рецепт?) How often should I take it? (Как часто принимать?) Фармацевт говорит: Take two tablets three times a day, after meals (По две таблетки три раза в день после еды). Стратегия: повторите инструкцию, чтобы проверить: So, two tablets three times a day?",
          uz: "Shifokor should bilan maslahat, must bilan qoida beradi. You should rest = dam olganingiz yaxshi (yaxshi fikr). You shouldn't go out = tashqariga chiqmaganingiz ma’qul. You must take this medicine = bu dorini albatta ichishingiz kerak (juda muhim, shifokor qoidasi). You mustn't drive = mashina haydash mumkin emas (xavfli!). should va must dan keyin fe’l to siz va -s siz keladi. Dorixonada so‘rang: Have you got anything for a sore throat? (Tomoq og‘rig‘iga biror narsa bormi?) Can I have something for a headache, please? (Bosh og‘rig‘iga biror narsa bering, iltimos.) Do I need a prescription? (Retsept kerakmi?) How often should I take it? (Qanchalik tez-tez ichish kerak?) Farmatsevt aytadi: Take two tablets three times a day, after meals (Kuniga uch mahal, ovqatdan keyin ikkitadan tabletka iching). Strategiya: tekshirish uchun ko‘rsatmani takrorlang: So, two tablets three times a day?",
        },
        rules: [
          { en: "should / shouldn't + verb = advice: You should drink a lot of water.", ru: "should / shouldn't + глагол = совет: You should drink a lot of water (Вам стоит пить много воды).", uz: "should / shouldn't + fe’l = maslahat: You should drink a lot of water (Ko‘p suv ichganingiz ma’qul)." },
          { en: "must + verb = very important: You must finish all the tablets. · mustn't = it's not allowed: You mustn't take more than four a day.", ru: "must + глагол = очень важно, обязательно: You must finish all the tablets. · mustn't = нельзя: You mustn't take more than four a day.", uz: "must + fe’l = juda muhim, albatta: You must finish all the tablets. · mustn't = mumkin emas: You mustn't take more than four a day." },
          { en: "No to after should / must: You should rest. (NOT should to rest)", ru: "После should / must нет to: You should rest. (НЕ should to rest)", uz: "should / must dan keyin to yo‘q: You should rest. (should to rest — XATO)" },
          { en: "three times a day, twice a day, once a day, every six hours, before / after meals", ru: "three times a day (три раза в день), twice a day (два раза), once a day (один раз), every six hours (каждые шесть часов), before / after meals (до / после еды)", uz: "three times a day (kuniga uch mahal), twice a day (ikki mahal), once a day (bir mahal), every six hours (har olti soatda), before / after meals (ovqatdan oldin / keyin)" },
        ],
        pattern: "You should / shouldn't + verb · You must / mustn't + verb · Have you got anything for + illness?",
      },
      {
        t: "examples",
        items: [
          { en: "I'd like to make an appointment with Dr Usmanova, please.", tr: { ru: "Я хотел бы записаться на приём к доктору Усмановой.", uz: "Doktor Usmonova qabuliga yozilmoqchi edim." }, hl: "make an appointment" },
          { en: "What seems to be the problem?", tr: { ru: "На что жалуетесь?", uz: "Nimadan shikoyat qilyapsiz?" }, hl: "What seems to be the problem" },
          { en: "It hurts here, on the right side.", tr: { ru: "Болит вот здесь, справа.", uz: "Mana shu yerim og‘riyapti, o‘ng tomonda." }, hl: "It hurts here" },
          {
            en: "I've had this cough for five days.", tr: { ru: "У меня этот кашель уже пять дней.", uz: "Besh kundan beri yo‘talyapman." }, hl: "for five days",
            note: { en: "for + a period of time.", ru: "for + отрезок времени.", uz: "for + vaqt oralig‘i." },
          },
          {
            en: "I've had a temperature since Sunday.", tr: { ru: "У меня температура с воскресенья.", uz: "Yakshanbadan beri isitmam bor." }, hl: "since Sunday",
            note: { en: "since + the day or time when it started.", ru: "since + день или время, когда это началось.", uz: "since + boshlangan kun yoki vaqt." },
          },
          { en: "Are you allergic to any medicine?", tr: { ru: "У вас есть аллергия на какие-нибудь лекарства?", uz: "Biror doriga allergiyangiz bormi?" }, hl: "allergic to" },
          { en: "You should stay in bed and drink a lot of water.", tr: { ru: "Вам стоит полежать в постели и пить много воды.", uz: "To‘shakda yotib, ko‘p suv ichganingiz ma’qul." }, hl: "You should stay" },
          { en: "You shouldn't go to the gym this week.", tr: { ru: "На этой неделе вам не стоит ходить в спортзал.", uz: "Bu hafta sport zaliga bormaganingiz ma’qul." }, hl: "You shouldn't" },
          {
            en: "You must take all the tablets, even when you feel better.", tr: { ru: "Вы обязательно должны выпить все таблетки, даже когда станет лучше.", uz: "O‘zingizni yaxshi his qilsangiz ham, barcha tabletkalarni albatta ichishingiz kerak." }, hl: "You must take",
            note: { en: "must = very important, a rule. It's stronger than should.", ru: "must = очень важно, правило. Сильнее, чем should.", uz: "must = juda muhim, qoida. should dan kuchliroq." },
          },
          { en: "You mustn't drive after you take this medicine.", tr: { ru: "После приёма этого лекарства нельзя водить машину.", uz: "Bu dorini ichgandan keyin mashina haydash mumkin emas." }, hl: "You mustn't drive" },
          { en: "Have you got anything for a sore throat?", tr: { ru: "У вас есть что-нибудь от боли в горле?", uz: "Tomoq og‘rig‘iga biror narsangiz bormi?" }, hl: "anything for a sore throat" },
          { en: "Take two tablets three times a day, after meals.", tr: { ru: "Принимайте по две таблетки три раза в день после еды.", uz: "Kuniga uch mahal, ovqatdan keyin ikkitadan tabletka iching." }, hl: "three times a day" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "appointment", ipa: "/əˈpɔɪnt.mənt/", pos: "noun", def: { en: "a time that you arrange to see a doctor or another person", ru: "назначенное время визита к врачу или другому человеку", uz: "shifokor yoki boshqa odam bilan uchrashish uchun belgilangan vaqt" }, tr: { ru: "запись (на приём)", uz: "qabul vaqti" }, ex: "My appointment is at half past ten.", exTr: { ru: "Мой приём в половине одиннадцатого.", uz: "Qabulim soat o‘n yarimda." } },
          { w: "patient", ipa: "/ˈpeɪ.ʃənt/", pos: "noun", def: { en: "a person who is seeing a doctor or is in hospital", ru: "человек, которого лечит врач или который лежит в больнице", uz: "shifokor davolayotgan yoki kasalxonada yotgan odam" }, tr: { ru: "пациент", uz: "bemor" }, ex: "The doctor sees thirty patients a day.", exTr: { ru: "Врач принимает тридцать пациентов в день.", uz: "Shifokor kuniga o‘ttizta bemorni qabul qiladi." } },
          { w: "symptom", ipa: "/ˈsɪmp.təm/", pos: "noun", def: { en: "a sign of an illness, like a cough or a temperature", ru: "признак болезни, например кашель или температура", uz: "kasallik belgisi, masalan, yo‘tal yoki isitma" }, tr: { ru: "симптом", uz: "alomat" }, ex: "What are your symptoms?", exTr: { ru: "Какие у вас симптомы?", uz: "Qanday alomatlaringiz bor?" } },
          { w: "painkiller", ipa: "/ˈpeɪnˌkɪl.ə/", pos: "noun", def: { en: "medicine that stops pain", ru: "лекарство, которое снимает боль", uz: "og‘riqni qoldiradigan dori" }, tr: { ru: "обезболивающее", uz: "og‘riq qoldiruvchi dori" }, ex: "Take a painkiller for your headache.", exTr: { ru: "Прими обезболивающее от головной боли.", uz: "Bosh og‘rig‘ingga og‘riq qoldiruvchi dori ich." } },
          { w: "tablet", ipa: "/ˈtæb.lət/", pos: "noun", def: { en: "a small hard piece of medicine (also a pill)", ru: "маленький твёрдый кусочек лекарства (также pill)", uz: "dorining kichik qattiq bo‘lagi (pill ham deyiladi)" }, tr: { ru: "таблетка", uz: "tabletka" }, ex: "Take one tablet before bed.", exTr: { ru: "Принимайте одну таблетку перед сном.", uz: "Uxlashdan oldin bitta tabletka iching." } },
          { w: "cough syrup", ipa: "/ˈkɒf ˌsɪr.əp/", pos: "noun", def: { en: "sweet liquid medicine for a cough", ru: "сладкое жидкое лекарство от кашля", uz: "yo‘talga qarshi shirin suyuq dori" }, tr: { ru: "сироп от кашля", uz: "yo‘tal siropi" }, ex: "Have one spoon of cough syrup at night.", exTr: { ru: "Выпей одну ложку сиропа от кашля на ночь.", uz: "Kechasi bir qoshiq yo‘tal siropi ich." } },
          { w: "allergic", ipa: "/əˈlɜː.dʒɪk/", pos: "adjective", def: { en: "becoming ill when you eat, touch or take something", ru: "заболевающий, когда ест, трогает или принимает что-то", uz: "biror narsani yeganda, ushlaganda yoki ichganda kasal bo‘ladigan" }, tr: { ru: "с аллергией", uz: "allergiyasi bor" }, ex: "I'm allergic to cats.", exTr: { ru: "У меня аллергия на кошек.", uz: "Mushuklarga allergiyam bor." } },
          { w: "rest", ipa: "/rest/", pos: "verb / noun", def: { en: "to relax, sleep or do nothing so your body can get better", ru: "отдыхать, спать или ничего не делать, чтобы организм восстановился", uz: "tana tiklanishi uchun dam olmoq, uxlamoq yoki hech narsa qilmaslik" }, tr: { ru: "отдыхать; отдых", uz: "dam olmoq; dam" }, ex: "You need to rest for a few days.", exTr: { ru: "Вам нужно отдохнуть несколько дней.", uz: "Bir necha kun dam olishingiz kerak." } },
          { w: "pharmacist", ipa: "/ˈfɑː.mə.sɪst/", pos: "noun", def: { en: "a person who works in a pharmacy and knows about medicine", ru: "человек, который работает в аптеке и разбирается в лекарствах", uz: "dorixonada ishlaydigan va dorilarni yaxshi biladigan odam" }, tr: { ru: "фармацевт", uz: "farmatsevt" }, ex: "Ask the pharmacist which medicine is best.", exTr: { ru: "Спроси у фармацевта, какое лекарство лучше.", uz: "Qaysi dori yaxshiroq ekanini farmatsevtdan so‘ra." } },
          { w: "should", ipa: "/ʃʊd/", pos: "modal verb", def: { en: "used to give advice: it's a good idea", ru: "используется для совета: «стоит, следует»", uz: "maslahat berish uchun ishlatiladi: «…gani ma’qul»" }, tr: { ru: "следует, стоит", uz: "kerak, ma’qul" }, ex: "You should see a doctor.", exTr: { ru: "Тебе стоит сходить к врачу.", uz: "Shifokorga borganing ma’qul." } },
          { w: "must", ipa: "/mʌst/", pos: "modal verb", def: { en: "used for rules and very important things", ru: "используется для правил и очень важных вещей: «обязательно нужно»", uz: "qoidalar va juda muhim narsalar uchun: «albatta kerak»" }, tr: { ru: "должен, обязан", uz: "shart, albatta kerak" }, ex: "You must keep this medicine in the fridge.", exTr: { ru: "Это лекарство обязательно нужно хранить в холодильнике.", uz: "Bu dorini albatta muzlatgichda saqlash kerak." } },
          { w: "get better", ipa: "/ˌɡet ˈbet.ə/", pos: "phrase", def: { en: "to become healthy again", ru: "снова стать здоровым", uz: "yana sog‘ayib ketmoq" }, tr: { ru: "поправляться", uz: "tuzalmoq" }, ex: "Come back if you don't get better in a week.", exTr: { ru: "Приходите снова, если за неделю не станет лучше.", uz: "Bir haftada tuzalmasangiz, yana keling." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Doctor", voice: "m", text: "Good morning. Come in and sit down. What seems to be the problem?", tr: { ru: "Доброе утро. Проходите, садитесь. На что жалуетесь?", uz: "Xayrli tong. Kiring, o‘tiring. Nimadan shikoyat qilyapsiz?" } },
          { who: "Olga", voice: "f", text: "I've got a bad cough and a sore throat.", tr: { ru: "У меня сильный кашель и болит горло.", uz: "Qattiq yo‘talyapman va tomog‘im og‘riyapti." } },
          { who: "Doctor", voice: "m", text: "How long have you had the cough?", tr: { ru: "Как давно у вас кашель?", uz: "Qachondan beri yo‘talyapsiz?" } },
          { who: "Olga", voice: "f", text: "For about a week. And I've had a temperature since Saturday.", tr: { ru: "Примерно неделю. А температура у меня с субботы.", uz: "Taxminan bir haftadan beri. Isitmam esa shanbadan beri bor." } },
          { who: "Doctor", voice: "m", text: "Let me have a look. Open your mouth, please… Yes, your throat is very red. Are you allergic to any medicine?", tr: { ru: "Давайте посмотрю. Откройте рот, пожалуйста… Да, горло очень красное. У вас есть аллергия на лекарства?", uz: "Ko‘rib chiqay. Og‘zingizni oching, iltimos… Ha, tomog‘ingiz juda qizarib ketgan. Biror doriga allergiyangiz bormi?" } },
          { who: "Olga", voice: "f", text: "No, I'm not allergic to anything.", tr: { ru: "Нет, у меня ни на что нет аллергии.", uz: "Yo‘q, hech narsaga allergiyam yo‘q." } },
          { who: "Doctor", voice: "m", text: "Good. Here's a prescription for some tablets. You must take them twice a day for five days.", tr: { ru: "Хорошо. Вот рецепт на таблетки. Вы обязательно должны принимать их два раза в день пять дней.", uz: "Yaxshi. Mana tabletkalar uchun retsept. Ularni besh kun davomida kuniga ikki mahal albatta ichishingiz kerak." } },
          { who: "Olga", voice: "f", text: "Should I stay at home?", tr: { ru: "Мне стоит оставаться дома?", uz: "Uyda qolishim kerakmi?" } },
          { who: "Doctor", voice: "m", text: "Yes. You should rest and drink a lot of warm water. And you mustn't go to work with a temperature.", tr: { ru: "Да. Вам стоит отдыхать и пить много тёплой воды. И нельзя ходить на работу с температурой.", uz: "Ha. Dam olib, ko‘p iliq suv ichganingiz ma’qul. Isitma bilan ishga borish esa mumkin emas." } },
          { who: "Olga", voice: "f", text: "OK. So, two tablets a day for five days?", tr: { ru: "Хорошо. Значит, две таблетки в день пять дней?", uz: "Xo‘p. Demak, besh kun davomida kuniga ikkita tabletka?" } },
          { who: "Doctor", voice: "m", text: "That's right. Come back if you don't get better.", tr: { ru: "Верно. Приходите снова, если не станет лучше.", uz: "To‘g‘ri. Tuzalmasangiz, yana keling." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I have a cough since three days.", right: "I've had a cough for three days.",
            why: { en: "For a period use for, not since. And use I've had (not I have) for something that started in the past and continues now.", ru: "Для срока нужен for, а не since. И нужно I've had (а не I have), если это началось в прошлом и продолжается сейчас.", uz: "Muddat uchun since emas, for ishlatiladi. O‘tmishda boshlanib, hozir ham davom etayotgan narsa uchun I have emas, I've had deyiladi." },
          },
          {
            wrong: "I'm ill from Monday.", right: "I've been ill since Monday.",
            why: { en: "«С понедельника» / “dushanbadan beri” = since Monday, not from Monday. Use I've been.", ru: "«С понедельника» = since Monday, а не from Monday. И нужно I've been.", uz: "«Dushanbadan beri» = since Monday, from Monday emas. I've been ishlatiladi." },
          },
          {
            wrong: "You should to drink more water.", right: "You should drink more water.",
            why: { en: "No to after should and must.", ru: "После should и must частица to не нужна.", uz: "should va must dan keyin to kerak emas." },
          },
          {
            wrong: "Take it three times in a day.", right: "Take it three times a day.",
            why: { en: "In English: three times a day, twice a week. No in.", ru: "По-английски: three times a day, twice a week. Без in.", uz: "Ingliz tilida: three times a day, twice a week. in siz." },
          },
          {
            wrong: "Give me medicine from headache.", right: "Have you got anything for a headache, please?",
            why: { en: "medicine FOR a headache (not from). And ask politely: Have you got anything for…? / Can I have something for…?", ru: "Лекарство ОТ головной боли = medicine FOR a headache (не from). И спрашивайте вежливо: Have you got anything for…? / Can I have something for…?", uz: "Bosh og‘rig‘iga qarshi dori = medicine FOR a headache (from emas). Xushmuomala so‘rang: Have you got anything for…? / Can I have something for…?" },
          },
          {
            wrong: "I want to make an appointment to the doctor.", right: "I'd like to make an appointment with the doctor.",
            why: { en: "an appointment WITH someone. And I'd like is more polite than I want.", ru: "an appointment WITH someone (запись к кому-то). И I'd like вежливее, чем I want.", uz: "an appointment WITH someone (kimningdir qabuliga). I'd like esa I want dan xushmuomalaroq." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e1", kind: "match",
          instr: { en: "Match the doctor's question with what it asks about.", ru: "Соедините вопрос врача с тем, о чём он спрашивает.", uz: "Shifokor savolini nima haqida so‘rayotgani bilan moslang." },
          pairs: [
            { en: "What seems to be the problem?", m: { en: "your symptoms", ru: "ваши симптомы", uz: "alomatlaringiz" } },
            { en: "How long have you had it?", m: { en: "when it started", ru: "когда это началось", uz: "qachon boshlangani" } },
            { en: "Where does it hurt?", m: { en: "the place of the pain", ru: "где болит", uz: "og‘riq joyi" } },
            { en: "Are you allergic to anything?", m: { en: "medicine or food that makes you ill", ru: "лекарства или еда, от которых вам плохо", uz: "sizga yomon ta’sir qiladigan dori yoki ovqat" } },
            { en: "How often should I take it?", m: { en: "how many times a day", ru: "сколько раз в день", uz: "kuniga necha mahal" } },
          ],
          hint: { en: "Look at the question words: what, how long, where, how often.", ru: "Обратите внимание на вопросительные слова: what, how long, where, how often.", uz: "So‘roq so‘zlariga qarang: what, how long, where, how often." },
          why: { en: "How long → time; where → place; how often → how many times.", ru: "How long → как долго; where → где; how often → как часто.", uz: "How long → qancha vaqt; where → qayerda; how often → qanchalik tez-tez." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e2", kind: "mc", instr: CHOOSE,
          prompt: "I've had this headache ___ Monday.",
          options: ["since", "for", "from", "ago"], answer: 0,
          wrong: {
            1: { en: "for goes with a period: for three days.", ru: "for — с отрезком времени: for three days.", uz: "for — vaqt oralig‘i bilan: for three days." },
            2: { en: "«С понедельника» is since Monday in English.", ru: "«С понедельника» по-английски — since Monday.", uz: "«Dushanbadan beri» inglizcha since Monday." },
          },
          hint: { en: "Monday is the start.", ru: "Понедельник — момент начала.", uz: "Dushanba — boshlanish vaqti." },
          why: { en: "since + the start: since Monday.", ru: "since + начало: since Monday.", uz: "since + boshlanish: since Monday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e3", kind: "mc", instr: CHOOSE,
          prompt: "Timur has had a bad back ___ two weeks.",
          options: ["for", "since", "ago", "from"], answer: 0,
          wrong: {
            1: { en: "since goes with a start: since last Friday.", ru: "since — с моментом начала: since last Friday.", uz: "since — boshlanish bilan: since last Friday." },
          },
          hint: { en: "two weeks is a period.", ru: "two weeks — это срок.", uz: "two weeks — bu muddat." },
          why: { en: "for + a period: for two weeks.", ru: "for + срок: for two weeks.", uz: "for + muddat: for two weeks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e4", kind: "fill",
          instr: { en: "Write for or since.", ru: "Впишите for или since.", uz: "for yoki since ni yozing." },
          prompt: "I've had a temperature ___ yesterday morning.",
          answer: ["since"],
          tr: { ru: "У меня температура со вчерашнего утра.", uz: "Kecha ertalabdan beri isitmam bor." },
          hint: { en: "yesterday morning = the start.", ru: "yesterday morning = начало.", uz: "yesterday morning = boshlanish vaqti." },
          why: { en: "since yesterday morning (start point).", ru: "since yesterday morning — с какого момента.", uz: "since yesterday morning — qachondan beri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e5", kind: "mc", instr: CHOOSE,
          prompt: "The doctor thinks it's a good idea to sleep more. She says: “You ___ go to bed earlier.”",
          options: ["should", "shouldn't", "mustn't"], answer: 0,
          hint: { en: "A good idea = advice.", ru: "Хорошая идея = совет.", uz: "Yaxshi fikr = maslahat." },
          why: { en: "should = advice: You should go to bed earlier.", ru: "should = совет: You should go to bed earlier.", uz: "should = maslahat: You should go to bed earlier." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e6", kind: "mc", instr: CHOOSE,
          prompt: "The box says: DO NOT TAKE MORE THAN FOUR TABLETS A DAY. → You ___ take more than four tablets a day.",
          options: ["mustn't", "must", "should"], answer: 0,
          wrong: {
            1: { en: "must = you have to. The box says DO NOT.", ru: "must = обязательно нужно. А на коробке написано DO NOT (нельзя).", uz: "must = albatta kerak. Qutida esa DO NOT (mumkin emas) deb yozilgan." },
          },
          hint: { en: "It's a rule: it's dangerous.", ru: "Это правило: это опасно.", uz: "Bu qoida: xavfli." },
          why: { en: "mustn't = it's not allowed, it's dangerous.", ru: "mustn't = нельзя, опасно.", uz: "mustn't = mumkin emas, xavfli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e7", kind: "fix", instr: FIX,
          sentence: "You must takes this medicine after meals.", at: 2, answer: ["take"],
          hint: { en: "What form of the verb comes after must?", ru: "Какая форма глагола идёт после must?", uz: "must dan keyin fe’lning qaysi shakli keladi?" },
          why: { en: "must + verb with no -s: You must take…", ru: "must + глагол без -s: You must take…", uz: "must + -s siz fe’l: You must take…" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e8", kind: "fix", instr: FIX,
          sentence: "I've had this cough since three days.", at: 4, answer: ["for"],
          hint: { en: "three days is a period.", ru: "three days — это срок.", uz: "three days — bu muddat." },
          why: { en: "for three days (a period). since is for a start: since Friday.", ru: "for three days (срок). since — с моментом начала: since Friday.", uz: "for three days (muddat). since esa boshlanish bilan: since Friday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e9", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "have", "you", "had", "the", "pain?"],
          tr: { ru: "Как давно у вас эта боль?", uz: "Bu og‘riq qachondan beri bor?" },
          hint: { en: "How long + have + you + had…?", ru: "How long + have + you + had…?", uz: "How long + have + you + had…?" },
          why: { en: "How long have you had the pain? — the doctor's question about time.", ru: "How long have you had the pain? — вопрос врача о том, как давно.", uz: "How long have you had the pain? — shifokorning vaqt haqidagi savoli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e10", kind: "order", instr: ORDER_Q,
          words: ["Have", "you", "got", "anything", "for", "a", "sore", "throat?"],
          tr: { ru: "У вас есть что-нибудь от боли в горле?", uz: "Tomoq og‘rig‘iga biror narsangiz bormi?" },
          hint: { en: "Have you got + anything + for + illness?", ru: "Have you got + anything + for + болезнь?", uz: "Have you got + anything + for + kasallik?" },
          why: { en: "Have you got anything for a sore throat? — a polite question at the pharmacy.", ru: "Have you got anything for a sore throat? — вежливый вопрос в аптеке.", uz: "Have you got anything for a sore throat? — dorixonadagi xushmuomala savol." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e11", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Take one tablet three times a ___, before meals.",
          answer: ["day"],
          tr: { ru: "Принимайте по одной таблетке три раза в день перед едой.", uz: "Kuniga uch mahal, ovqatdan oldin bittadan tabletka iching." },
          hint: { en: "three times + a + ?", ru: "three times + a + ?", uz: "three times + a + ?" },
          why: { en: "three times a day (no in).", ru: "three times a day — три раза в день (без in).", uz: "three times a day — kuniga uch mahal (in siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e12", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Hello, I'd like to make an ___ with Dr Rakhimova for tomorrow, please.",
          answer: ["appointment"],
          tr: { ru: "Здравствуйте, я хотел бы записаться к доктору Рахимовой на завтра.", uz: "Assalomu alaykum, ertaga doktor Rahimova qabuliga yozilmoqchi edim." },
          hint: { en: "make an a…", ru: "make an a… (запись на приём)", uz: "make an a… (qabulga yozilish)" },
          why: { en: "make an appointment with a doctor.", ru: "make an appointment with a doctor — записаться к врачу.", uz: "make an appointment with a doctor — shifokor qabuliga yozilmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which are good things to say at a pharmacy?",
          options: ["Have you got anything for a cough?", "Can I have something for a headache, please?", "Give me pills.", "Do I need a prescription?", "I want medicine now!"], answer: [0, 1, 3],
          hint: { en: "Choose the polite questions.", ru: "Выберите вежливые вопросы.", uz: "Xushmuomala savollarni tanlang." },
          why: { en: "Give me pills and I want medicine now! sound rude.", ru: "Give me pills и I want medicine now! звучат грубо.", uz: "Give me pills va I want medicine now! qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e14", kind: "listen", instr: LISTEN,
          say: "You should stay in bed for two days, and you mustn't go to school until your temperature is normal.",
          prompt: "What mustn't the patient do?",
          options: ["Go to school", "Stay in bed", "Drink water", "Take the tablets"], answer: 0,
          hint: { en: "Listen after mustn't.", ru: "Слушайте после mustn't.", uz: "mustn't dan keyin tinglang." },
          why: { en: "You mustn't go to school until your temperature is normal.", ru: "You mustn't go to school — в школу ходить нельзя, пока не нормализуется температура.", uz: "You mustn't go to school — isitma tushmaguncha maktabga borish mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e15", kind: "listen", instr: LISTEN,
          say: "Take two of these tablets three times a day, after meals.",
          prompt: "How many tablets is that in one day?",
          options: ["six", "two", "three", "five"], answer: 0,
          wrong: {
            1: { en: "Two tablets each time, but three times a day.", ru: "Две таблетки за раз, но три раза в день.", uz: "Har safar ikkita, lekin kuniga uch mahal." },
            2: { en: "Three times a day, but two tablets each time.", ru: "Три раза в день, но по две таблетки.", uz: "Kuniga uch mahal, lekin ikkitadan." },
          },
          hint: { en: "two × three = ?", ru: "две × три = ?", uz: "ikki × uch = ?" },
          why: { en: "Two tablets three times a day = six tablets a day.", ru: "По две таблетки три раза в день = шесть таблеток в день.", uz: "Kuniga uch mahal ikkitadan = kuniga oltita tabletka." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-doctor-f-e16", kind: "dict", instr: DICT,
          say: "How often should I take this medicine?",
          answer: ["How often should I take this medicine?"],
          hint: { en: "A question to the pharmacist: How often…?", ru: "Вопрос фармацевту: How often…?", uz: "Farmatsevtga savol: How often…?" },
          why: { en: "How often should I take this medicine? — should + I + verb.", ru: "How often should I take this medicine? — should + I + глагол.", uz: "How often should I take this medicine? — should + I + fe’l." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play at the pharmacy. Read the Customer's lines aloud. Then do it again with a different problem (a cough, a cold, a stomachache).",
          ru: "Ролевая игра в аптеке. Прочитайте вслух реплики покупателя (Customer). Затем повторите с другой проблемой (кашель, простуда, боль в животе).",
          uz: "Dorixonada rolli o‘yin. Xaridor (Customer) gaplarini ovoz chiqarib o‘qing. Keyin boshqa muammo bilan (yo‘tal, shamollash, qorin og‘rig‘i) qaytadan bajaring.",
        },
        lines: [
          { who: "Pharmacist", voice: "f2", text: "Hello. Can I help you?", tr: { ru: "Здравствуйте. Чем могу помочь?", uz: "Assalomu alaykum. Yordam bera olamanmi?" } },
          { who: "Customer", voice: "m", text: "Yes, please. Have you got anything for a headache?", tr: { ru: "Да, пожалуйста. У вас есть что-нибудь от головной боли?", uz: "Ha, iltimos. Bosh og‘rig‘iga biror narsangiz bormi?" } },
          { who: "Pharmacist", voice: "f2", text: "These painkillers are very good. Are you allergic to anything?", tr: { ru: "Эти обезболивающие очень хорошие. У вас есть на что-нибудь аллергия?", uz: "Bu og‘riq qoldiruvchi dorilar juda yaxshi. Biror narsaga allergiyangiz bormi?" } },
          { who: "Customer", voice: "m", text: "No, I'm not. How often should I take them?", tr: { ru: "Нет. Как часто их принимать?", uz: "Yo‘q. Ularni qanchalik tez-tez ichishim kerak?" } },
          { who: "Pharmacist", voice: "f2", text: "One tablet every six hours. You mustn't take more than four a day.", tr: { ru: "Одну таблетку каждые шесть часов. Нельзя принимать больше четырёх в день.", uz: "Har olti soatda bitta tabletka. Kuniga to‘rttadan ko‘p ichish mumkin emas." } },
          { who: "Customer", voice: "m", text: "So, one every six hours. Do I need a prescription?", tr: { ru: "Значит, по одной каждые шесть часов. Нужен рецепт?", uz: "Demak, har olti soatda bittadan. Retsept kerakmi?" } },
          { who: "Pharmacist", voice: "f2", text: "No, you don't. And you should drink some water and rest.", tr: { ru: "Нет, не нужен. И вам стоит попить воды и отдохнуть.", uz: "Yo‘q, kerak emas. Biroz suv ichib, dam olganingiz ma’qul." } },
          { who: "Customer", voice: "m", text: "Thank you very much.", tr: { ru: "Большое спасибо.", uz: "Katta rahmat." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Your friend has a cold and a sore throat and has had a temperature since yesterday. Write a message to them. Say you are sorry, give advice with should / shouldn't, tell them what they must or mustn't do, and offer to help (go to the pharmacy, bring homework).",
          ru: "Ваш друг простужен, у него болит горло, а со вчерашнего дня температура. Напишите ему сообщение. Посочувствуйте, дайте советы с should / shouldn't, скажите, что он обязательно должен или не должен делать (must / mustn't), и предложите помощь (сходить в аптеку, принести домашнее задание).",
          uz: "Do‘stingiz shamollagan, tomog‘i og‘riyapti va kechadan beri isitmasi bor. Unga xabar yozing. Hamdardlik bildiring, should / shouldn't bilan maslahat bering, nima qilishi shart yoki mumkin emasligini ayting (must / mustn't) va yordam taklif qiling (dorixonaga borish, uy vazifasini olib borish).",
        },
        tips: [
          { en: "Start kindly: Oh no, I'm sorry you're ill!", ru: "Начните с сочувствия: Oh no, I'm sorry you're ill!", uz: "Hamdardlik bilan boshlang: Oh no, I'm sorry you're ill!" },
          { en: "should = good idea; must = very important; mustn't = don't do it.", ru: "should = хорошая идея; must = очень важно; mustn't = нельзя.", uz: "should = yaxshi fikr; must = juda muhim; mustn't = mumkin emas." },
          { en: "Finish with Get well soon! or I hope you feel better soon.", ru: "Закончите фразой Get well soon! или I hope you feel better soon.", uz: "Get well soon! yoki I hope you feel better soon. bilan tugating." },
        ],
        model: "Hi Timur,\nOh no, I'm sorry you're ill! You should stay in bed and sleep a lot. You should drink warm tea with honey and lemon for your sore throat. You shouldn't play computer games all night! If you go to the doctor's and get a prescription, you must take all the tablets. And you mustn't come to football training with a temperature. I can go to the pharmacy for you after school and bring you the homework. Get well soon!\nAziz",
        modelTr: {
          ru: "Привет, Тимур! Ох, мне жаль, что ты заболел! Тебе стоит лежать в постели и много спать. Пей тёплый чай с мёдом и лимоном от боли в горле. Не стоит играть в компьютерные игры всю ночь! Если пойдёшь к врачу и получишь рецепт, обязательно выпей все таблетки. И нельзя приходить на тренировку по футболу с температурой. Я могу после школы сходить для тебя в аптеку и принести домашнее задание. Выздоравливай скорее! Азиз",
          uz: "Salom, Timur! Voy, kasal bo‘lib qolganingdan afsusdaman! To‘shakda yotib, ko‘p uxlaganing ma’qul. Tomog‘ing uchun asal va limonli iliq choy ich. Tun bo‘yi kompyuter o‘yinlari o‘ynamaganing ma’qul! Shifokorga borib retsept olsang, barcha tabletkalarni albatta ichishing kerak. Isitma bilan futbol mashg‘ulotiga kelish esa mumkin emas. Maktabdan keyin sen uchun dorixonaga borib, uy vazifasini olib kelishim mumkin. Tezroq tuzalib ket! Aziz",
        },
      },
    ],
    quiz: [
      {
        id: "a2-doctor-f-q1", kind: "mc", instr: CHOOSE,
        prompt: "I've had a sore throat ___ Friday.",
        options: ["since", "for", "from"], answer: 0,
        hint: { en: "Friday = the start.", ru: "Пятница — начало.", uz: "Juma — boshlanish vaqti." },
        why: { en: "since + the start: since Friday.", ru: "since + начало: since Friday.", uz: "since + boshlanish: since Friday." },
      },
      {
        id: "a2-doctor-f-q2", kind: "mc", instr: CHOOSE,
        prompt: "This medicine makes you sleepy. You ___ drive after you take it. It's dangerous.",
        options: ["mustn't", "must", "should"], answer: 0,
        hint: { en: "dangerous → don't do it.", ru: "Опасно → нельзя.", uz: "Xavfli → mumkin emas." },
        why: { en: "mustn't = it's dangerous, don't do it.", ru: "mustn't = нельзя, это опасно.", uz: "mustn't = mumkin emas, xavfli." },
      },
      {
        id: "a2-doctor-f-q3", kind: "mc", instr: CHOOSE,
        prompt: "You look very tired. You ___ go to bed early tonight.",
        options: ["should", "shouldn't", "mustn't"], answer: 0,
        hint: { en: "It's a good idea → advice.", ru: "Это хорошая идея → совет.", uz: "Bu yaxshi fikr → maslahat." },
        why: { en: "should = advice: You should go to bed early.", ru: "should = совет: You should go to bed early.", uz: "should = maslahat: You should go to bed early." },
      },
      {
        id: "a2-doctor-f-q4", kind: "order", instr: ORDER_Q,
        words: ["Do", "I", "need", "a", "prescription?"],
        tr: { ru: "Мне нужен рецепт?", uz: "Menga retsept kerakmi?" },
        hint: { en: "Do + I + verb…?", ru: "Do + I + глагол…?", uz: "Do + I + fe’l…?" },
        why: { en: "Do I need a prescription? — ask this at the pharmacy.", ru: "Do I need a prescription? — этот вопрос задают в аптеке.", uz: "Do I need a prescription? — bu savol dorixonada beriladi." },
      },
      {
        id: "a2-doctor-f-q5", kind: "listen", instr: LISTEN,
        say: "Good morning, City Health Centre. The first appointment with the doctor is on Thursday at ten past nine.",
        prompt: "When is the appointment?",
        options: ["Thursday at 9:10", "Tuesday at 9:10", "Thursday at 10:09", "Thursday at 9:50"], answer: 0,
        wrong: {
          2: { en: "ten past nine = 9:10, not 10:09.", ru: "ten past nine = 9:10 (десять минут десятого), а не 10:09.", uz: "ten past nine = 9:10 (to‘qqizdan o‘n daqiqa o‘tdi), 10:09 emas." },
        },
        hint: { en: "ten past nine = ten minutes after nine.", ru: "ten past nine = десять минут после девяти.", uz: "ten past nine = to‘qqizdan o‘n daqiqa o‘tgach." },
        why: { en: "on Thursday at ten past nine = Thursday, 9:10.", ru: "on Thursday at ten past nine = в четверг в 9:10.", uz: "on Thursday at ten past nine = payshanba, 9:10." },
      },
    ],
  },
  {
    id: "a2-health-listen", level: "a2", unit: "a2-u10", title: "Listening: health advice",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to understand short health advice on the radio, a conversation between a doctor and a patient, and a sports coach's instructions, catching the key numbers, advice words and actions.",
      ru: "Вы научитесь понимать короткий совет о здоровье по радио, разговор врача с пациентом и указания спортивного тренера, улавливая главные числа, слова-советы и действия.",
      uz: "Siz radiodagi sog‘liq haqidagi qisqa maslahatni, shifokor va bemor suhbatini hamda sport murabbiyining ko‘rsatmalarini tushunishni, asosiy raqamlar, maslahat so‘zlari va harakatlarni ilg‘ab olishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to listen to health advice", ru: "Как слушать советы о здоровье", uz: "Sog‘liq haqidagi maslahatlarni qanday tinglash kerak" },
        body: {
          en: "You don't need to understand every word. Before you listen, read the question and think: what words will I hear? While you listen, catch three kinds of key words. 1) Advice words: you should…, try to…, it's a good idea to…, make sure you…, don't… 2) Numbers: eight glasses of water, thirty minutes, three times a day. 3) Order words: first, second, then, after that, finally. Be careful with numbers like 13 and 30: in thirTEEN the stress is at the end, in THIRty it is at the beginning.",
          ru: "Не нужно понимать каждое слово. Перед прослушиванием прочитайте вопрос и подумайте: какие слова я услышу? Во время прослушивания ловите три вида ключевых слов. 1) Слова-советы: you should… (вам стоит), try to… (постарайтесь), it's a good idea to… (хорошо бы), make sure you… (обязательно), don't… (не…). 2) Числа: eight glasses of water (восемь стаканов воды), thirty minutes, three times a day. 3) Слова порядка: first (сначала), second (во-вторых), then (потом), after that (после этого), finally (наконец). Осторожно с числами вроде 13 и 30: в thirTEEN ударение в конце, в THIRty — в начале.",
          uz: "Har bir so‘zni tushunish shart emas. Tinglashdan oldin savolni o‘qing va o‘ylang: qanday so‘zlarni eshitaman? Tinglayotganda uch turdagi kalit so‘zlarni ilg‘ang. 1) Maslahat so‘zlari: you should… (…ganingiz ma’qul), try to… (…ishga harakat qiling), it's a good idea to… (…sa yaxshi bo‘ladi), make sure you… (albatta…), don't… (…mang). 2) Raqamlar: eight glasses of water (sakkiz stakan suv), thirty minutes, three times a day. 3) Tartib so‘zlari: first (avval), second (ikkinchidan), then (keyin), after that (shundan so‘ng), finally (nihoyat). 13 va 30 kabi sonlarga ehtiyot bo‘ling: thirTEEN da urg‘u oxirida, THIRty da boshida.",
        },
        rules: [
          { en: "Advice: You should… · Try to… · It's a good idea to… · Make sure you… · Don't…", ru: "Совет: You should… · Try to… · It's a good idea to… · Make sure you… · Don't…", uz: "Maslahat: You should… · Try to… · It's a good idea to… · Make sure you… · Don't…" },
          { en: "Numbers: thirTEEN (13) – THIRty (30), fifTEEN (15) – FIFty (50)", ru: "Числа: thirTEEN (13) – THIRty (30), fifTEEN (15) – FIFty (50). Слушайте, где ударение.", uz: "Sonlar: thirTEEN (13) – THIRty (30), fifTEEN (15) – FIFty (50). Urg‘u qayerda ekaniga quloq soling." },
          { en: "Order: first → second → then → after that → finally", ru: "Порядок: first → second → then → after that → finally", uz: "Tartib: first → second → then → after that → finally" },
          { en: "Listen twice: first for the main idea, then for the details (numbers, times).", ru: "Слушайте дважды: сначала для общей идеи, потом для деталей (числа, время).", uz: "Ikki marta tinglang: avval umumiy fikr uchun, keyin tafsilotlar (raqamlar, vaqt) uchun." },
        ],
        pattern: "advice word + verb: You should / Try to / Make sure you / Don't + verb",
      },
      {
        t: "explain",
        head: { en: "A coach's instructions", ru: "Указания тренера", uz: "Murabbiy ko‘rsatmalari" },
        body: {
          en: "Coaches and doctors often give instructions with the imperative: just the verb, with no subject: Warm up. Bend your knees. Keep your back straight. Breathe in. Stretch your arms. For “don't do it”, put Don't before the verb: Don't run fast. Don't stop. Notice your: in English we say bend YOUR knees, touch YOUR toes, not “bend the knees”. Breathe /briːð/ is the verb; breath /breθ/ is the noun: Take a deep breath, then breathe out.",
          ru: "Тренеры и врачи часто дают указания в повелительном наклонении — только глагол, без подлежащего: Warm up (Разомнитесь). Bend your knees (Согните колени). Keep your back straight (Держите спину прямо). Breathe in (Вдох). Stretch your arms (Потянитесь руками). Чтобы сказать «не делайте», поставьте Don't перед глаголом: Don't run fast. Don't stop. Обратите внимание на your: по-английски bend YOUR knees, touch YOUR toes, а не «bend the knees». Breathe /briːð/ — глагол «дышать», breath /breθ/ — существительное «дыхание, вдох»: Take a deep breath, then breathe out (Глубоко вдохните, потом выдохните).",
          uz: "Murabbiylar va shifokorlar ko‘pincha buyruq maylida ko‘rsatma berishadi — faqat fe’l, egasiz: Warm up (Qiziib oling). Bend your knees (Tizzalaringizni buking). Keep your back straight (Belingizni tik tuting). Breathe in (Nafas oling). Stretch your arms (Qo‘llaringizni cho‘zing). «Qilmang» deyish uchun fe’ldan oldin Don't qo‘ying: Don't run fast. Don't stop. your ga e’tibor bering: ingliz tilida bend YOUR knees, touch YOUR toes deyiladi, “bend the knees” emas. Breathe /briːð/ — fe’l «nafas olmoq», breath /breθ/ — ot «nafas»: Take a deep breath, then breathe out (Chuqur nafas oling, keyin chiqaring).",
        },
        rules: [
          { en: "Imperative = verb: Stand up. Run. Stretch. · Negative: Don't + verb: Don't stop.", ru: "Повелительное наклонение = глагол: Stand up. Run. Stretch. · Отрицание: Don't + глагол: Don't stop.", uz: "Buyruq mayli = fe’l: Stand up. Run. Stretch. · Inkor: Don't + fe’l: Don't stop." },
          { en: "Body parts take your: bend your knees, touch your toes, raise your arms.", ru: "С частями тела нужно your: bend your knees, touch your toes, raise your arms.", uz: "Tana qismlari bilan your kerak: bend your knees, touch your toes, raise your arms." },
          { en: "breathe /briːð/ (verb) ≠ breath /breθ/ (noun)", ru: "breathe /briːð/ (глагол «дышать») ≠ breath /breθ/ (существительное «дыхание»)", uz: "breathe /briːð/ (fe’l «nafas olmoq») ≠ breath /breθ/ (ot «nafas»)" },
        ],
        pattern: "Verb + your + body part: Bend your knees. · Don't + verb: Don't stop.",
      },
      {
        t: "examples",
        items: [
          { en: "Try to drink at least eight glasses of water a day.", tr: { ru: "Старайтесь пить не меньше восьми стаканов воды в день.", uz: "Kuniga kamida sakkiz stakan suv ichishga harakat qiling." }, hl: "at least eight glasses" },
          { en: "It's a good idea to walk for thirty minutes every day.", tr: { ru: "Хорошо бы гулять по тридцать минут каждый день.", uz: "Har kuni o‘ttiz daqiqa piyoda yurish yaxshi fikr." }, hl: "It's a good idea to" },
          { en: "Make sure you sleep seven to nine hours a night.", tr: { ru: "Обязательно спите семь–девять часов в сутки.", uz: "Kechasi albatta yetti-to‘qqiz soat uxlang." }, hl: "Make sure you" },
          { en: "Don't look at your phone just before bed.", tr: { ru: "Не смотрите в телефон прямо перед сном.", uz: "Uxlashdan oldin telefonga qaramang." }, hl: "Don't look" },
          { en: "First, warm up for ten minutes.", tr: { ru: "Сначала разомнитесь десять минут.", uz: "Avval o‘n daqiqa qizib oling." }, hl: "warm up" },
          {
            en: "Bend your knees and keep your back straight.", tr: { ru: "Согните колени и держите спину прямо.", uz: "Tizzalaringizni buking va belingizni tik tuting." }, hl: "Bend your knees",
            note: { en: "The k in knee is silent: /niː/.", ru: "Буква k в knee не читается: /niː/.", uz: "knee dagi k o‘qilmaydi: /niː/." },
          },
          {
            en: "Breathe in through your nose and breathe out through your mouth.", tr: { ru: "Вдыхайте через нос и выдыхайте через рот.", uz: "Burun orqali nafas oling va og‘iz orqali chiqaring." }, hl: "Breathe in",
            note: { en: "breathe ends in /ð/, like the.", ru: "breathe оканчивается на /ð/, как в слове the.", uz: "breathe /ð/ bilan tugaydi, the dagi kabi." },
          },
          { en: "Stretch your arms above your head.", tr: { ru: "Вытяните руки над головой.", uz: "Qo‘llaringizni boshingiz ustiga cho‘zing." }, hl: "Stretch your arms" },
          { en: "After that, run slowly around the pitch.", tr: { ru: "После этого медленно пробегите вокруг поля.", uz: "Shundan so‘ng maydon atrofida sekin yuguring." }, hl: "After that" },
          { en: "Finally, drink some water and relax.", tr: { ru: "Наконец, выпейте воды и расслабьтесь.", uz: "Nihoyat, biroz suv iching va dam oling." }, hl: "Finally" },
          { en: "You should eat more fruit and vegetables.", tr: { ru: "Вам стоит есть больше фруктов и овощей.", uz: "Ko‘proq meva va sabzavot yeganingiz ma’qul." }, hl: "You should eat" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun", def: { en: "an idea from someone about what you should do (uncountable: some advice, NOT an advice)", ru: "мнение о том, что вам стоит сделать (неисчисляемое: some advice, НЕ an advice)", uz: "nima qilishingiz kerakligi haqidagi fikr (sanalmaydi: some advice, an advice — XATO)" }, tr: { ru: "совет", uz: "maslahat" }, ex: "Can I give you some advice?", exTr: { ru: "Можно дать тебе совет?", uz: "Senga bir maslahat bersam bo‘ladimi?" } },
          { w: "healthy", ipa: "/ˈhel.θi/", pos: "adjective", def: { en: "good for your body; not ill", ru: "полезный для тела; здоровый", uz: "tanaga foydali; sog‘lom" }, tr: { ru: "здоровый, полезный", uz: "sog‘lom, foydali" }, ex: "Fruit is a healthy snack.", exTr: { ru: "Фрукты — полезный перекус.", uz: "Meva — foydali yengil tamaddi." } },
          { w: "exercise", ipa: "/ˈek.sə.saɪz/", pos: "noun / verb", def: { en: "moving your body to stay healthy", ru: "движение тела, чтобы оставаться здоровым", uz: "sog‘lom bo‘lish uchun tanani harakatlantirish" }, tr: { ru: "физические упражнения", uz: "jismoniy mashq" }, ex: "Do some exercise every day.", exTr: { ru: "Делайте упражнения каждый день.", uz: "Har kuni biroz mashq qiling." } },
          { w: "at least", ipa: "/ət ˈliːst/", pos: "phrase", def: { en: "not less than", ru: "не меньше чем", uz: "kamida" }, tr: { ru: "по крайней мере, не меньше", uz: "kamida" }, ex: "Sleep at least eight hours.", exTr: { ru: "Спите не меньше восьми часов.", uz: "Kamida sakkiz soat uxlang." } },
          { w: "warm up", ipa: "/ˌwɔːm ˈʌp/", pos: "phrasal verb", def: { en: "to do easy exercise before sport", ru: "сделать лёгкие упражнения перед спортом", uz: "sportdan oldin yengil mashq qilmoq" }, tr: { ru: "разминаться", uz: "qizib olmoq (razminka qilmoq)" }, ex: "Always warm up before you run.", exTr: { ru: "Всегда разминайтесь перед бегом.", uz: "Yugurishdan oldin doim qizib oling." } },
          { w: "stretch", ipa: "/stretʃ/", pos: "verb", def: { en: "to make your arms, legs or body as long as possible", ru: "вытянуть руки, ноги или тело как можно сильнее", uz: "qo‘l, oyoq yoki tanani iloji boricha cho‘zmoq" }, tr: { ru: "тянуться, растягиваться", uz: "cho‘zilmoq" }, ex: "Stretch your legs after training.", exTr: { ru: "Сделайте растяжку ног после тренировки.", uz: "Mashg‘ulotdan keyin oyoqlaringizni cho‘zing." } },
          { w: "breathe", ipa: "/briːð/", pos: "verb", def: { en: "to take air into your body and let it out", ru: "вдыхать и выдыхать воздух", uz: "havoni ichga olib, tashqariga chiqarmoq" }, tr: { ru: "дышать", uz: "nafas olmoq" }, ex: "Breathe slowly and relax.", exTr: { ru: "Дышите медленно и расслабьтесь.", uz: "Sekin nafas oling va bo‘shashing." } },
          { w: "bend", ipa: "/bend/", pos: "verb", def: { en: "to make a part of your body not straight (bend – bent – bent)", ru: "согнуть часть тела (bend – bent – bent)", uz: "tana qismini bukmoq (bend – bent – bent)" }, tr: { ru: "сгибать", uz: "bukmoq, egmoq" }, ex: "Bend your arms and touch your shoulders.", exTr: { ru: "Согните руки и коснитесь плеч.", uz: "Qo‘llaringizni bukib, yelkalaringizga tekkizing." } },
          { w: "knee", ipa: "/niː/", pos: "noun", def: { en: "the middle part of your leg, where it bends", ru: "середина ноги, где она сгибается", uz: "oyoqning bukiladigan o‘rta qismi" }, tr: { ru: "колено", uz: "tizza" }, ex: "I hurt my knee at football.", exTr: { ru: "Я ушиб колено на футболе.", uz: "Futbolda tizzamni lat yedirdim." } },
          { w: "straight", ipa: "/streɪt/", pos: "adjective / adverb", def: { en: "not bent, not curved", ru: "не согнутый, ровный", uz: "bukilmagan, tekis" }, tr: { ru: "прямой, прямо", uz: "tik, to‘g‘ri" }, ex: "Sit up straight at your desk.", exTr: { ru: "Сиди прямо за партой.", uz: "Partada tik o‘tir." } },
          { w: "avoid", ipa: "/əˈvɔɪd/", pos: "verb", def: { en: "to stay away from something; not to do it", ru: "держаться подальше от чего-то, не делать этого", uz: "biror narsadan uzoq turmoq, uni qilmaslik" }, tr: { ru: "избегать", uz: "qochmoq, saqlanmoq" }, ex: "Try to avoid sugary drinks.", exTr: { ru: "Старайтесь избегать сладких напитков.", uz: "Shirin ichimliklardan saqlanishga harakat qiling." } },
          { w: "regularly", ipa: "/ˈreɡ.jə.lə.li/", pos: "adverb", def: { en: "often and at the same times, for example every day or every week", ru: "часто и в одно и то же время, например каждый день или каждую неделю", uz: "tez-tez va bir xil vaqtda, masalan, har kuni yoki har hafta" }, tr: { ru: "регулярно", uz: "muntazam" }, ex: "She goes to the gym regularly.", exTr: { ru: "Она регулярно ходит в спортзал.", uz: "U sport zaliga muntazam boradi." } },
        ],
      },
      {
        t: "listen",
        title: "Health Minute: stop that cold!",
        intro: {
          en: "Listen to a short health tip on the radio. It's about colds in winter. Listen for the advice and the numbers.",
          ru: "Послушайте короткий совет о здоровье по радио. Он о зимних простудах. Слушайте советы и числа.",
          uz: "Radiodagi sog‘liq haqidagi qisqa maslahatni tinglang. U qishki shamollash haqida. Maslahatlar va raqamlarga quloq soling.",
        },
        lines: [
          { who: "Presenter", voice: "f", text: "Good morning, and welcome to Health Minute. Today's tip is about winter colds.", tr: { ru: "Доброе утро, и добро пожаловать в «Минуту здоровья». Сегодняшний совет — о зимних простудах.", uz: "Xayrli tong, «Sog‘liq daqiqasi»ga xush kelibsiz. Bugungi maslahat qishki shamollash haqida." } },
          { who: "Presenter", voice: "f", text: "First, wash your hands often, especially before you eat.", tr: { ru: "Во-первых, часто мойте руки, особенно перед едой.", uz: "Birinchidan, qo‘llaringizni tez-tez yuving, ayniqsa ovqatdan oldin." } },
          { who: "Presenter", voice: "f", text: "Second, try to sleep seven to eight hours every night. Tired people catch colds more easily.", tr: { ru: "Во-вторых, старайтесь спать семь–восемь часов каждую ночь. Уставшие люди легче простужаются.", uz: "Ikkinchidan, har kecha yetti-sakkiz soat uxlashga harakat qiling. Charchagan odamlar osonroq shamollaydi." } },
          { who: "Presenter", voice: "f", text: "Third, eat fruit and vegetables every day: oranges, apples, carrots, and of course onions and garlic.", tr: { ru: "В-третьих, ешьте фрукты и овощи каждый день: апельсины, яблоки, морковь и, конечно, лук и чеснок.", uz: "Uchinchidan, har kuni meva va sabzavot yeng: apelsin, olma, sabzi va, albatta, piyoz bilan sarimsoq." } },
          { who: "Presenter", voice: "f", text: "And drink a lot of water, at least eight glasses a day.", tr: { ru: "И пейте много воды, не меньше восьми стаканов в день.", uz: "Ko‘p suv iching, kuniga kamida sakkiz stakan." } },
          { who: "Presenter", voice: "f", text: "If you catch a cold, don't go to school or work. Stay at home and rest, and drink warm tea with lemon and honey.", tr: { ru: "Если вы простудились, не ходите в школу или на работу. Оставайтесь дома, отдыхайте и пейте тёплый чай с лимоном и мёдом.", uz: "Agar shamollab qolsangiz, maktabga yoki ishga bormang. Uyda qolib dam oling va limon hamda asalli iliq choy iching." } },
          { who: "Presenter", voice: "f", text: "You don't usually need medicine for a cold. But if you have a high temperature for more than three days, you should see a doctor.", tr: { ru: "Обычно при простуде лекарства не нужны. Но если высокая температура держится больше трёх дней, вам стоит обратиться к врачу.", uz: "Odatda shamollashga dori kerak emas. Lekin yuqori isitma uch kundan ortiq davom etsa, shifokorga borganingiz ma’qul." } },
          { who: "Presenter", voice: "f", text: "That's all for today. Stay healthy!", tr: { ru: "На сегодня всё. Будьте здоровы!", uz: "Bugun shu yetarli. Sog‘ bo‘ling!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Breath in slowly.", right: "Breathe in slowly.",
            why: { en: "breathe /briːð/ is the verb; breath /breθ/ is the noun (take a deep breath).", ru: "breathe /briːð/ — глагол; breath /breθ/ — существительное (take a deep breath).", uz: "breathe /briːð/ — fe’l; breath /breθ/ — ot (take a deep breath)." },
          },
          {
            wrong: "Try sleep eight hours.", right: "Try to sleep eight hours.",
            why: { en: "try + to + verb: Try to sleep, try to drink.", ru: "try + to + глагол: Try to sleep, try to drink.", uz: "try + to + fe’l: Try to sleep, try to drink." },
          },
          {
            wrong: "Don't to run fast.", right: "Don't run fast.",
            why: { en: "Don't + verb, with no to.", ru: "Don't + глагол, без to.", uz: "Don't + fe’l, to siz." },
          },
          {
            wrong: "Drink at least eight glass of water.", right: "Drink at least eight glasses of water.",
            why: { en: "After a number, the noun is plural: eight glasses. Russian and Uzbek don't always show this, but English always does.", ru: "После числа существительное во множественном числе: eight glasses.", uz: "Sondan keyin ot ko‘plikda bo‘ladi: eight glasses (o‘zbek tilidagi «sakkiz stakan» dan farqli)." },
          },
          {
            wrong: "Run for thirteen minutes. (The coach said THIRty.)", right: "Run for thirty minutes.",
            why: { en: "Listen for the stress: THIRty (30) has stress at the start, thirTEEN (13) at the end.", ru: "Слушайте ударение: в THIRty (30) — в начале, в thirTEEN (13) — в конце.", uz: "Urg‘uga quloq soling: THIRty (30) da boshida, thirTEEN (13) da oxirida." },
          },
          {
            wrong: "The doctor gave me an advice.", right: "The doctor gave me some advice.",
            why: { en: "advice is uncountable: some advice, a piece of advice. Not an advice or advices.", ru: "advice — неисчисляемое: some advice, a piece of advice. Нельзя an advice или advices.", uz: "advice — sanalmaydigan ot: some advice, a piece of advice. an advice yoki advices — XATO." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e1", kind: "listen", instr: LISTEN,
          say: "First, wash your hands often, especially before you eat.",
          prompt: "What is the first tip?",
          options: ["Wash your hands often.", "Sleep more.", "Eat oranges.", "Drink a lot of water."], answer: 0,
          hint: { en: "Listen after First.", ru: "Слушайте после First.", uz: "First dan keyin tinglang." },
          why: { en: "First, wash your hands often, especially before you eat.", ru: "Первый совет: часто мойте руки, особенно перед едой.", uz: "Birinchi maslahat: qo‘llarni tez-tez yuving, ayniqsa ovqatdan oldin." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e2", kind: "listen", instr: LISTEN,
          say: "Second, try to sleep seven to eight hours every night. Tired people catch colds more easily.",
          prompt: "How many hours should you sleep?",
          options: ["7–8 hours", "8–9 hours", "6–7 hours", "17–18 hours"], answer: 0,
          wrong: {
            3: { en: "You heard seven, not seventeen. Listen for -teen at the end.", ru: "Вы слышали seven, а не seventeen. Окончание -teen не прозвучало.", uz: "Siz seventeen emas, seven ni eshitdingiz. Oxirida -teen yo‘q edi." },
          },
          hint: { en: "Listen for two numbers after sleep.", ru: "После sleep звучат два числа.", uz: "sleep dan keyin ikkita son eshitiladi." },
          why: { en: "try to sleep seven to eight hours every night.", ru: "try to sleep seven to eight hours — семь–восемь часов.", uz: "try to sleep seven to eight hours — yetti-sakkiz soat." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e3", kind: "listen", instr: LISTEN,
          say: "And drink a lot of water, at least eight glasses a day.",
          prompt: "How much water should you drink?",
          options: ["At least eight glasses a day", "Eight litres a day", "At least eighteen glasses a day", "Two glasses a day"], answer: 0,
          hint: { en: "at least = not less than.", ru: "at least = не меньше.", uz: "at least = kamida." },
          why: { en: "at least eight glasses a day.", ru: "at least eight glasses a day — не меньше восьми стаканов в день.", uz: "at least eight glasses a day — kuniga kamida sakkiz stakan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e4", kind: "listen", instr: LISTEN,
          say: "You don't usually need medicine for a cold. But if you have a high temperature for more than three days, you should see a doctor.",
          prompt: "When should you see a doctor?",
          options: ["When you have a high temperature for more than three days", "When you catch a cold", "When you feel tired", "After three hours"], answer: 0,
          wrong: {
            1: { en: "She says you don't usually need medicine for a cold.", ru: "Она говорит, что при простуде лекарства обычно не нужны.", uz: "U shamollashga odatda dori kerak emasligini aytadi." },
          },
          hint: { en: "Listen after if… you should see a doctor.", ru: "Слушайте условие перед you should see a doctor.", uz: "you should see a doctor dan oldingi shartga quloq soling." },
          why: { en: "if you have a high temperature for more than three days, you should see a doctor.", ru: "Если высокая температура держится больше трёх дней — к врачу.", uz: "Yuqori isitma uch kundan ortiq davom etsa — shifokorga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e5", kind: "fill",
          instr: { en: "Complete the radio tip with one word.", ru: "Дополните совет из радиопередачи одним словом.", uz: "Radiodagi maslahatni bitta so‘z bilan to‘ldiring." },
          prompt: "If you catch a cold, stay at home and ___, and drink warm tea with lemon and honey.",
          answer: ["rest", "relax"],
          tr: { ru: "Если вы простудились, оставайтесь дома, отдыхайте и пейте тёплый чай с лимоном и мёдом.", uz: "Agar shamollasangiz, uyda qolib dam oling va limon hamda asalli iliq choy iching." },
          hint: { en: "A four-letter verb: do nothing so your body gets better.", ru: "Глагол из четырёх букв: ничего не делать, чтобы организм восстановился.", uz: "To‘rt harfli fe’l: tana tiklanishi uchun hech narsa qilmaslik." },
          why: { en: "Stay at home and rest.", ru: "Stay at home and rest — оставайтесь дома и отдыхайте.", uz: "Stay at home and rest — uyda qolib, dam oling." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e6", kind: "dict", instr: DICT,
          say: "Try to sleep seven to eight hours every night.",
          answer: ["Try to sleep seven to eight hours every night.", "Try to sleep 7 to 8 hours every night.", "Try to sleep 7-8 hours every night."],
          hint: { en: "Advice: Try to + verb… You can write the numbers as words.", ru: "Совет: Try to + глагол… Числа можно писать словами.", uz: "Maslahat: Try to + fe’l… Sonlarni so‘z bilan yozish mumkin." },
          why: { en: "Try to sleep seven to eight hours every night. — try TO sleep.", ru: "Try to sleep seven to eight hours every night. — не забудьте to после try.", uz: "Try to sleep seven to eight hours every night. — try dan keyin to ni unutmang." },
        },
      },
      {
        t: "listen",
        title: "At the doctor's: a basketball injury",
        intro: {
          en: "Timur hurt himself playing basketball. Listen to him and the doctor. What's the problem and what must he do?",
          ru: "Тимур травмировался, играя в баскетбол. Послушайте его разговор с врачом. В чём проблема и что ему нужно делать?",
          uz: "Timur basketbol o‘ynayotib jarohat oldi. Uning shifokor bilan suhbatini tinglang. Muammo nima va u nima qilishi kerak?",
        },
        lines: [
          { who: "Doctor", voice: "f2", text: "Hello, Timur. Come in. What happened?", tr: { ru: "Здравствуй, Тимур. Заходи. Что случилось?", uz: "Salom, Timur. Kiring. Nima bo‘ldi?" } },
          { who: "Timur", voice: "m", text: "I hurt my ankle playing basketball yesterday. I jumped and fell on it.", tr: { ru: "Я повредил лодыжку вчера на баскетболе. Прыгнул и упал на неё.", uz: "Kecha basketbol o‘ynayotib to‘pig‘imni shikastladim. Sakrab, uning ustiga yiqildim." } },
          { who: "Doctor", voice: "f2", text: "Does it hurt when you walk?", tr: { ru: "Больно, когда ходишь?", uz: "Yurganda og‘riydimi?" } },
          { who: "Timur", voice: "m", text: "Yes, a lot. And it's bigger than the other one.", tr: { ru: "Да, очень. И она больше, чем другая.", uz: "Ha, juda. Boshqasidan kattaroq ham bo‘lib qoldi." } },
          { who: "Doctor", voice: "f2", text: "Let me have a look… I don't think it's broken. You've twisted it.", tr: { ru: "Давай посмотрю… Думаю, перелома нет. Ты её подвернул.", uz: "Ko‘rib chiqay… Menimcha, singan emas. Uni qayirib olibsan." } },
          { who: "Timur", voice: "m", text: "Can I play in the match on Saturday?", tr: { ru: "Можно мне играть в субботнем матче?", uz: "Shanba kungi o‘yinda o‘ynasam bo‘ladimi?" } },
          { who: "Doctor", voice: "f2", text: "No, I'm afraid not. You mustn't play basketball for two weeks.", tr: { ru: "Нет, боюсь, что нет. Тебе нельзя играть в баскетбол две недели.", uz: "Yo‘q, afsuski. Ikki hafta basketbol o‘ynash mumkin emas." } },
          { who: "Doctor", voice: "f2", text: "You should rest and put ice on it for fifteen minutes three times a day. And keep your foot up on a chair when you sit.", tr: { ru: "Тебе стоит отдыхать и прикладывать лёд на пятнадцать минут три раза в день. И когда сидишь, клади ногу на стул.", uz: "Dam olib, kuniga uch mahal o‘n besh daqiqadan muz qo‘yganing ma’qul. O‘tirganda oyog‘ingni stulga qo‘yib tur." } },
          { who: "Timur", voice: "m", text: "Do I need any medicine?", tr: { ru: "Мне нужны какие-нибудь лекарства?", uz: "Menga biror dori kerakmi?" } },
          { who: "Doctor", voice: "f2", text: "You can take a painkiller if it hurts a lot, but not more than three a day. Come back and see me in a week.", tr: { ru: "Можешь принять обезболивающее, если сильно болит, но не больше трёх в день. Приходи ко мне снова через неделю.", uz: "Qattiq og‘risa, og‘riq qoldiruvchi dori ichishing mumkin, lekin kuniga uchtadan ko‘p emas. Bir haftadan keyin yana kel." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e7", kind: "listen", instr: LISTEN,
          say: "I hurt my ankle playing basketball yesterday. I jumped and fell on it.",
          prompt: "How did Timur hurt his ankle?",
          options: ["Playing basketball", "Playing football", "Running in the park", "On the stairs"], answer: 0,
          hint: { en: "Listen for the name of a sport.", ru: "Слушайте название вида спорта.", uz: "Sport turi nomiga quloq soling." },
          why: { en: "I hurt my ankle playing basketball. He jumped and fell on it.", ru: "I hurt my ankle playing basketball — на баскетболе: прыгнул и упал на ногу.", uz: "I hurt my ankle playing basketball — basketbolda: sakrab, oyog‘i ustiga yiqildi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e8", kind: "listen", instr: LISTEN,
          say: "No, I'm afraid not. You mustn't play basketball for two weeks.",
          prompt: "For how long mustn't Timur play basketball?",
          options: ["Two weeks", "Two days", "One week", "Three weeks"], answer: 0,
          wrong: {
            2: { en: "In a week he must come back to the doctor. He can't play for two weeks.", ru: "Через неделю ему нужно снова прийти к врачу. А играть нельзя две недели.", uz: "Bir haftadan keyin shifokorga qaytishi kerak. O‘ynash esa ikki hafta mumkin emas." },
          },
          hint: { en: "Listen after mustn't play basketball for…", ru: "Слушайте после mustn't play basketball for…", uz: "mustn't play basketball for… dan keyin tinglang." },
          why: { en: "You mustn't play basketball for two weeks.", ru: "You mustn't play basketball for two weeks — две недели нельзя.", uz: "You mustn't play basketball for two weeks — ikki hafta mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e9", kind: "listen", instr: LISTEN,
          say: "You should rest and put ice on it for fifteen minutes three times a day.",
          prompt: "How long should he put ice on his ankle each time?",
          options: ["15 minutes", "50 minutes", "3 minutes", "5 minutes"], answer: 0,
          wrong: {
            1: { en: "FIFty has the stress at the start. You heard fifTEEN.", ru: "В FIFty ударение в начале. А вы слышали fifTEEN.", uz: "FIFty da urg‘u boshida. Siz esa fifTEEN ni eshitdingiz." },
            2: { en: "Three is how many times a day, not the minutes.", ru: "Три — это сколько раз в день, а не минуты.", uz: "Uch — kuniga necha marta ekani, daqiqalar emas." },
          },
          hint: { en: "fifTEEN or FIFty? Listen for the stress.", ru: "fifTEEN или FIFty? Слушайте ударение.", uz: "fifTEEN mi yoki FIFty mi? Urg‘uga quloq soling." },
          why: { en: "for fifteen minutes three times a day.", ru: "for fifteen minutes three times a day — по пятнадцать минут три раза в день.", uz: "for fifteen minutes three times a day — kuniga uch mahal o‘n besh daqiqadan." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e10", kind: "fill",
          instr: { en: "Complete the doctor's words. Write a number.", ru: "Дополните слова врача. Напишите число.", uz: "Shifokor gapini to‘ldiring. Son yozing." },
          prompt: "You can take a painkiller if it hurts a lot, but not more than ___ a day.",
          answer: ["three", "3"],
          tr: { ru: "Можешь принять обезболивающее, если сильно болит, но не больше трёх в день.", uz: "Qattiq og‘risa, og‘riq qoldiruvchi dori ichishing mumkin, lekin kuniga uchtadan ko‘p emas." },
          hint: { en: "The same number as the times for ice.", ru: "То же число, что и для льда (сколько раз в день).", uz: "Muz uchun aytilgan son bilan bir xil (kuniga necha marta)." },
          why: { en: "not more than three a day.", ru: "not more than three a day — не больше трёх в день.", uz: "not more than three a day — kuniga uchtadan ko‘p emas." },
        },
      },
      {
        t: "listen",
        title: "Coach Rustam's warm-up",
        intro: {
          en: "A football coach is talking to his young players before training. Listen to the instructions. What do they do first, and what is the rule about pain?",
          ru: "Футбольный тренер говорит с юными игроками перед тренировкой. Послушайте указания. Что они делают сначала и какое правило насчёт боли?",
          uz: "Futbol murabbiyi mashg‘ulot oldidan yosh o‘yinchilari bilan gaplashyapti. Ko‘rsatmalarni tinglang. Avval nima qilishadi va og‘riq haqida qanday qoida bor?",
        },
        lines: [
          { who: "Coach", voice: "m2", text: "OK, everyone, listen to me! Before we start, we're going to warm up.", tr: { ru: "Так, все, слушайте меня! Перед началом мы разомнёмся.", uz: "Xo‘sh, hamma, meni tinglang! Boshlashdan oldin qizib olamiz." } },
          { who: "Coach", voice: "m2", text: "First, run slowly around the pitch two times. Don't run fast. This is just a warm-up.", tr: { ru: "Сначала медленно пробегите вокруг поля два раза. Не бегите быстро. Это просто разминка.", uz: "Avval maydon atrofida ikki marta sekin yuguring. Tez yugurmang. Bu shunchaki razminka." } },
          { who: "Coach", voice: "m2", text: "Good. Now stand in a line. Put your feet apart and bend your knees. Keep your back straight!", tr: { ru: "Хорошо. Теперь встаньте в линию. Поставьте ноги врозь и согните колени. Спину держите прямо!", uz: "Yaxshi. Endi bir qatorga turing. Oyoqlaringizni kerib, tizzalaringizni buking. Belingizni tik tuting!" } },
          { who: "Coach", voice: "m2", text: "Now stretch your arms above your head. Breathe in… and breathe out. Again: breathe in… and breathe out.", tr: { ru: "Теперь вытяните руки над головой. Вдох… и выдох. Ещё раз: вдох… и выдох.", uz: "Endi qo‘llaringizni boshingiz ustiga cho‘zing. Nafas oling… va chiqaring. Yana: nafas oling… va chiqaring." } },
          { who: "Coach", voice: "m2", text: "Now touch your toes, but don't bend your knees this time. Hold it for ten seconds.", tr: { ru: "Теперь дотроньтесь до пальцев ног, но на этот раз не сгибайте колени. Задержитесь на десять секунд.", uz: "Endi oyoq barmoqlaringizga teging, lekin bu safar tizzalaringizni bukmang. O‘n soniya shunday turing." } },
          { who: "Coach", voice: "m2", text: "Great. After that, we'll play a short match, five against five.", tr: { ru: "Отлично. После этого сыграем короткий матч, пять на пять.", uz: "Zo‘r. Shundan so‘ng beshga besh qisqa o‘yin o‘ynaymiz." } },
          { who: "Coach", voice: "m2", text: "And remember: drink some water every fifteen minutes. If something hurts, stop and tell me. Don't try to be a hero!", tr: { ru: "И помните: пейте воду каждые пятнадцать минут. Если что-то болит, остановитесь и скажите мне. Не пытайтесь геройствовать!", uz: "Va yodda tuting: har o‘n besh daqiqada biroz suv iching. Biror joyingiz og‘risa, to‘xtang va menga ayting. Qahramon bo‘lishga urinmang!" } },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e11", kind: "listen", instr: LISTEN,
          say: "First, run slowly around the pitch two times. Don't run fast. This is just a warm-up.",
          prompt: "What do the players do first?",
          options: ["Run slowly around the pitch twice", "Run fast around the pitch", "Play a short match", "Touch their toes"], answer: 0,
          wrong: {
            1: { en: "The coach says: Don't run fast.", ru: "Тренер говорит: Don't run fast — не бегите быстро.", uz: "Murabbiy aytadi: Don't run fast — tez yugurmang." },
          },
          hint: { en: "Listen after First.", ru: "Слушайте после First.", uz: "First dan keyin tinglang." },
          why: { en: "First, run slowly around the pitch two times.", ru: "Сначала — медленно два круга вокруг поля.", uz: "Avval — maydon atrofida ikki marta sekin yugurish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e12", kind: "listen", instr: LISTEN,
          say: "Put your feet apart and bend your knees. Keep your back straight!",
          prompt: "What must the players keep straight?",
          options: ["Their backs", "Their knees", "Their arms", "Their toes"], answer: 0,
          wrong: {
            1: { en: "They bend their knees. Bend = not straight.", ru: "Колени они сгибают (bend). Bend = не прямо.", uz: "Tizzalarini bukishadi (bend). Bend = tik emas." },
          },
          hint: { en: "Listen after Keep your…", ru: "Слушайте после Keep your…", uz: "Keep your… dan keyin tinglang." },
          why: { en: "Keep your back straight!", ru: "Keep your back straight! — Спину держите прямо!", uz: "Keep your back straight! — Belingizni tik tuting!" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e13", kind: "listen", instr: LISTEN,
          say: "And remember: drink some water every fifteen minutes. If something hurts, stop and tell me. Don't try to be a hero!",
          prompt: "What should a player do if something hurts?",
          options: ["Stop and tell the coach", "Drink some water", "Play on like a hero", "Go home"], answer: 0,
          wrong: {
            2: { en: "Don't try to be a hero = don't keep playing with pain.", ru: "Don't try to be a hero = не играйте через боль.", uz: "Don't try to be a hero = og‘riq bilan o‘ynashda davom etmang." },
          },
          hint: { en: "Listen after If something hurts…", ru: "Слушайте после If something hurts…", uz: "If something hurts… dan keyin tinglang." },
          why: { en: "If something hurts, stop and tell me.", ru: "Если что-то болит, остановитесь и скажите тренеру.", uz: "Biror joy og‘risa, to‘xtab, murabbiyga ayting." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e14", kind: "match",
          instr: { en: "Match the coach's instruction with its meaning.", ru: "Соедините указание тренера с его значением.", uz: "Murabbiy ko‘rsatmasini uning ma’nosi bilan moslang." },
          pairs: [
            { en: "Warm up.", m: { en: "Do easy exercise before sport.", ru: "Сделайте лёгкую разминку перед спортом.", uz: "Sportdan oldin yengil mashq qiling." } },
            { en: "Bend your knees.", m: { en: "Make your legs not straight.", ru: "Согните ноги в коленях.", uz: "Oyoqlaringizni tizzadan buking." } },
            { en: "Breathe out.", m: { en: "Let the air out of your body.", ru: "Выпустите воздух.", uz: "Havoni chiqaring." } },
            { en: "Stretch your arms.", m: { en: "Make your arms as long as possible.", ru: "Вытяните руки как можно сильнее.", uz: "Qo‘llaringizni iloji boricha cho‘zing." } },
            { en: "Hold it.", m: { en: "Don't move for a few seconds.", ru: "Не двигайтесь несколько секунд.", uz: "Bir necha soniya qimirlamang." } },
          ],
          hint: { en: "Think of the actions in Coach Rustam's warm-up.", ru: "Вспомните движения из разминки тренера Рустама.", uz: "Murabbiy Rustamning razminkasidagi harakatlarni eslang." },
          why: { en: "warm up = easy exercise first; bend = not straight; breathe out = air out; stretch = make long; hold = stay still.", ru: "warm up — разминка; bend — согнуть; breathe out — выдохнуть; stretch — потянуться; hold — задержаться.", uz: "warm up — qizib olish; bend — bukish; breathe out — nafas chiqarish; stretch — cho‘zilish; hold — qimirlamay turish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e15", kind: "order", instr: ORDER,
          words: ["Breathe", "in", "through", "your", "nose."],
          extra: ["Breath"],
          tr: { ru: "Вдыхайте через нос.", uz: "Burun orqali nafas oling." },
          hint: { en: "Imperative: verb first. Which spelling is the verb?", ru: "Повелительное наклонение: глагол первым. Какое написание — глагол?", uz: "Buyruq mayli: fe’l birinchi. Qaysi yozilish fe’l?" },
          why: { en: "Breathe in through your nose. — breathe (verb), not breath (noun).", ru: "Breathe in through your nose. — breathe (глагол), а не breath (существительное).", uz: "Breathe in through your nose. — breathe (fe’l), breath (ot) emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e16", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which phrases tell you that a speaker is giving advice?",
          options: ["You should…", "Try to…", "It's a good idea to…", "Yesterday I…", "Make sure you…"], answer: [0, 1, 2, 4],
          hint: { en: "One phrase talks about the past, not advice.", ru: "Одна фраза — о прошлом, а не совет.", uz: "Bitta ibora o‘tmish haqida, maslahat emas." },
          why: { en: "should, try to, it's a good idea to and make sure you all give advice. Yesterday I… tells a story.", ru: "should, try to, it's a good idea to и make sure you — это советы. Yesterday I… — рассказ о прошлом.", uz: "should, try to, it's a good idea to va make sure you — maslahat. Yesterday I… — o‘tmish haqida hikoya." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-health-listen-e17", kind: "dict", instr: DICT,
          say: "Bend your knees and keep your back straight.",
          answer: ["Bend your knees and keep your back straight."],
          hint: { en: "Two instructions. knee has a silent k; straight has -aight.", ru: "Два указания. В knee k не читается; straight пишется с -aight.", uz: "Ikkita ko‘rsatma. knee da k o‘qilmaydi; straight -aight bilan yoziladi." },
          why: { en: "Bend your knees and keep your back straight.", ru: "Bend your knees and keep your back straight. — Согните колени и держите спину прямо.", uz: "Bend your knees and keep your back straight. — Tizzalaringizni buking va belingizni tik tuting." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "You are the coach! Listen and repeat the instructions in a loud, clear voice. Do the actions too.",
          ru: "Вы — тренер! Послушайте и повторите указания громко и чётко. Выполняйте движения.",
          uz: "Siz murabbiysiz! Ko‘rsatmalarni tinglang va baland, aniq ovozda takrorlang. Harakatlarni ham bajaring.",
        },
        lines: [
          { voice: "m2", text: "First, warm up for ten minutes.", tr: { ru: "Сначала разомнитесь десять минут.", uz: "Avval o‘n daqiqa qizib oling." } },
          { voice: "m2", text: "Bend your knees and keep your back straight.", tr: { ru: "Согните колени и держите спину прямо.", uz: "Tizzalaringizni buking va belingizni tik tuting." } },
          { voice: "m2", text: "Stretch your arms above your head.", tr: { ru: "Вытяните руки над головой.", uz: "Qo‘llaringizni boshingiz ustiga cho‘zing." } },
          { voice: "m2", text: "Breathe in… and breathe out.", tr: { ru: "Вдох… и выдох.", uz: "Nafas oling… va chiqaring." } },
          { voice: "m2", text: "If something hurts, stop and tell me.", tr: { ru: "Если что-то болит, остановитесь и скажите мне.", uz: "Biror joyingiz og‘risa, to‘xtang va menga ayting." } },
        ],
      },
      {
        t: "write", min: 60,
        prompt: {
          en: "Your school radio wants a “Health Minute” for students. Write five tips for staying healthy during exams. Use first, second, then, finally and advice words (try to, you should, make sure you, don't).",
          ru: "Школьное радио хочет выпуск «Минута здоровья» для учеников. Напишите пять советов, как оставаться здоровым во время экзаменов. Используйте first, second, then, finally и слова-советы (try to, you should, make sure you, don't).",
          uz: "Maktab radiosi o‘quvchilar uchun «Sog‘liq daqiqasi» tayyorlamoqchi. Imtihonlar paytida sog‘lom bo‘lish uchun beshta maslahat yozing. first, second, then, finally va maslahat so‘zlarini (try to, you should, make sure you, don't) ishlating.",
        },
        tips: [
          { en: "Give a number in some tips: at least eight hours, thirty minutes.", ru: "В некоторых советах укажите число: at least eight hours, thirty minutes.", uz: "Ba’zi maslahatlarda son keltiring: at least eight hours, thirty minutes." },
          { en: "try to + verb; don't + verb (no to).", ru: "try to + глагол; don't + глагол (без to).", uz: "try to + fe’l; don't + fe’l (to siz)." },
          { en: "Start and finish like a radio presenter: Good morning! … Stay healthy!", ru: "Начните и закончите как ведущий: Good morning! … Stay healthy!", uz: "Boshlovchi kabi boshlang va tugating: Good morning! … Stay healthy!" },
        ],
        model: "Good morning, everyone! Exams are coming, so here are five tips to stay healthy. First, make sure you sleep at least eight hours every night. Second, don't forget breakfast: eat some bread, eggs or fruit before school. Then try to drink water, not sweet drinks, while you study. You should also go for a walk or play football for thirty minutes every day. Finally, don't look at your phone late at night. Good luck, and stay healthy!",
        modelTr: {
          ru: "Доброе утро всем! Скоро экзамены, поэтому вот пять советов, как оставаться здоровыми. Во-первых, обязательно спите не меньше восьми часов каждую ночь. Во-вторых, не забывайте о завтраке: съешьте хлеб, яйца или фрукты перед школой. Затем старайтесь во время учёбы пить воду, а не сладкие напитки. Также вам стоит каждый день гулять или играть в футбол тридцать минут. И наконец, не смотрите в телефон поздно ночью. Удачи и будьте здоровы!",
          uz: "Hammaga xayrli tong! Imtihonlar yaqinlashyapti, shuning uchun sog‘lom bo‘lish uchun beshta maslahat. Birinchidan, har kecha kamida sakkiz soat albatta uxlang. Ikkinchidan, nonushtani unutmang: maktabdan oldin non, tuxum yoki meva yeng. Keyin dars qilayotganda shirin ichimlik emas, suv ichishga harakat qiling. Shuningdek, har kuni o‘ttiz daqiqa sayr qilganingiz yoki futbol o‘ynaganingiz ma’qul. Nihoyat, kechasi kech telefonga qaramang. Omad, sog‘ bo‘ling!",
        },
      },
    ],
    quiz: [
      {
        id: "a2-health-listen-q1", kind: "listen", instr: LISTEN,
        say: "Try to walk for at least thirty minutes every day.",
        prompt: "How long should you walk every day?",
        options: ["At least 30 minutes", "At least 13 minutes", "Exactly 3 hours"], answer: 0,
        wrong: {
          1: { en: "You heard THIRty (stress at the start), not thirTEEN.", ru: "Вы слышали THIRty (ударение в начале), а не thirTEEN.", uz: "Siz thirTEEN emas, THIRty ni (urg‘u boshida) eshitdingiz." },
        },
        hint: { en: "Listen for the stress in the number.", ru: "Слушайте ударение в числе.", uz: "Sondagi urg‘uga quloq soling." },
        why: { en: "at least thirty minutes every day.", ru: "at least thirty minutes — не меньше тридцати минут.", uz: "at least thirty minutes — kamida o‘ttiz daqiqa." },
      },
      {
        id: "a2-health-listen-q2", kind: "dict", instr: DICT,
        say: "Breathe in and breathe out slowly.",
        answer: ["Breathe in and breathe out slowly."],
        hint: { en: "The verb is breathe, with an e at the end.", ru: "Глагол breathe — с e на конце.", uz: "Fe’l breathe — oxirida e bor." },
        why: { en: "Breathe in and breathe out slowly. — breathe (verb), not breath.", ru: "Breathe in and breathe out slowly. — breathe (глагол), а не breath.", uz: "Breathe in and breathe out slowly. — breathe (fe’l), breath emas." },
      },
      {
        id: "a2-health-listen-q3", kind: "mc", instr: CHOOSE,
        prompt: "The coach says: “Warm up first.” What does warm up mean?",
        options: ["Do easy exercise before sport", "Drink something hot", "Put on a warm jacket"], answer: 0,
        hint: { en: "It's about sport, not clothes or tea.", ru: "Это о спорте, а не об одежде или чае.", uz: "Bu sport haqida, kiyim yoki choy haqida emas." },
        why: { en: "warm up = easy exercise to get your body ready.", ru: "warm up = лёгкие упражнения, чтобы подготовить тело.", uz: "warm up = tanani tayyorlash uchun yengil mashq." },
      },
      {
        id: "a2-health-listen-q4", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "You should drink at ___ eight glasses of water a day.",
        answer: ["least"],
        tr: { ru: "Вам стоит пить не меньше восьми стаканов воды в день.", uz: "Kuniga kamida sakkiz stakan suv ichganingiz ma’qul." },
        hint: { en: "at ___ = not less than.", ru: "at ___ = не меньше.", uz: "at ___ = kamida." },
        why: { en: "at least = not less than.", ru: "at least = не меньше, по крайней мере.", uz: "at least = kamida." },
      },
      {
        id: "a2-health-listen-q5", kind: "listen", instr: LISTEN,
        say: "You mustn't play football for two weeks, but you can go swimming next week.",
        prompt: "What can the patient do next week?",
        options: ["Go swimming", "Play football", "Go running"], answer: 0,
        wrong: {
          1: { en: "Football is not allowed for two weeks: mustn't.", ru: "Футбол нельзя две недели: mustn't.", uz: "Futbol ikki hafta mumkin emas: mustn't." },
        },
        hint: { en: "Listen after but you can…", ru: "Слушайте после but you can…", uz: "but you can… dan keyin tinglang." },
        why: { en: "You can go swimming next week.", ru: "You can go swimming next week — на следующей неделе можно плавать.", uz: "You can go swimming next week — keyingi hafta suzish mumkin." },
      },
    ],
  },
];
