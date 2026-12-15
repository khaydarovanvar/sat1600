/* English Academy · unit b1-u15 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-health-words", level: "b1", unit: "b1-u15", title: "Health and lifestyle",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to describe a lifestyle with words like balanced diet, nutrition, immune system and well-being, talk about symptoms, check-ups and treatment at the doctor's, and describe changing habits with give up, cut down on and put on / lose weight.",
      ru: "Вы научитесь описывать образ жизни словами balanced diet, nutrition, immune system, well-being, говорить о симптомах, осмотрах и лечении у врача, а также рассказывать об изменении привычек с помощью give up, cut down on и put on / lose weight.",
      uz: "Siz balanced diet, nutrition, immune system, well-being kabi so‘zlar bilan turmush tarzini tasvirlashni, shifokorda simptomlar, ko‘rikdan o‘tish va davolanish haqida gapirishni hamda give up, cut down on va put on / lose weight yordamida odatlarning o‘zgarishini aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A healthy lifestyle", ru: "Здоровый образ жизни", uz: "Sog‘lom turmush tarzi" },
        body: {
          en: "Your lifestyle is the way you live: what you eat, how much you move and how you rest. A balanced diet means eating a sensible amount of everything your body needs — not a short period of eating less (that is a diet in the other sense: I'm on a diet). Nutrition is the science of food and health; good nutrition keeps your immune system (the part of your body that fights illness) strong. Well-being is a wider idea: not only your body, but also your mind. Note that nutrition, stress, sleep, health and well-being are uncountable nouns: we say a lot of stress, not «a stress».",
          ru: "Lifestyle (образ жизни) — то, как вы живёте: что едите, сколько двигаетесь, как отдыхаете. A balanced diet (сбалансированное питание) — это разумное количество всего, что нужно организму, а не период, когда вы едите меньше (это diet в другом значении: I'm on a diet — я на диете). Nutrition — наука о питании и здоровье; хорошее питание держит immune system (иммунную систему, которая борется с болезнями) сильной. Well-being (благополучие) — понятие шире: не только тело, но и психика. Запомните: nutrition, stress, sleep, health и well-being — неисчисляемые существительные: говорим a lot of stress, а не «a stress».",
          uz: "Lifestyle (turmush tarzi) — qanday yashashingiz: nima yeyishingiz, qancha harakat qilishingiz, qanday dam olishingiz. A balanced diet (muvozanatli ovqatlanish) — tanangizga kerak bo‘lgan hamma narsani me’yorida yeyish, kamroq ovqatlanadigan davr emas (bu diet so‘zining boshqa ma’nosi: I'm on a diet — parhezdaman). Nutrition — ovqatlanish va sog‘liq haqidagi fan; yaxshi ovqatlanish immune system ni (kasallikka qarshi kurashadigan immunitetni) kuchli saqlaydi. Well-being (farovonlik) kengroq tushuncha: faqat tana emas, ruhiyat ham. Esda tuting: nutrition, stress, sleep, health va well-being sanalmaydigan otlar: a lot of stress deymiz, «a stress» emas.",
        },
        rules: [
          {
            en: "lead / have a healthy lifestyle · follow a balanced diet · get a good night's sleep · poor nutrition",
            ru: "lead / have a healthy lifestyle (вести здоровый образ жизни) · follow a balanced diet (придерживаться сбалансированного питания) · get a good night's sleep (хорошо выспаться) · poor nutrition (плохое питание)",
            uz: "lead / have a healthy lifestyle (sog‘lom turmush tarzini olib bormoq) · follow a balanced diet (muvozanatli ovqatlanishga amal qilmoq) · get a good night's sleep (yaxshi uxlab olmoq) · poor nutrition (yomon ovqatlanish)",
          },
          {
            en: "Uncountable: a lot of stress, too much sugar, enough sleep. NOT «a stress», NOT «many stresses».",
            ru: "Неисчисляемые: a lot of stress, too much sugar, enough sleep. НЕ «a stress», НЕ «many stresses».",
            uz: "Sanalmaydiganlar: a lot of stress, too much sugar, enough sleep. «a stress» yoki «many stresses» — XATO.",
          },
          {
            en: "healthy is the normal word for people AND food: a healthy child, healthy food. healthful exists but is rare and formal — don't use it.",
            ru: "healthy — обычное слово и о людях, И о еде: a healthy child, healthy food. Слово healthful существует, но оно редкое и книжное — не используйте его.",
            uz: "healthy — ham odam, ham ovqat haqidagi odatiy so‘z: a healthy child, healthy food. healthful so‘zi bor, lekin kam ishlatiladi va kitobiy — uni ishlatmang.",
          },
          {
            en: "healthy = generally well · fit = strong because you exercise. An athlete is fit; a person who never gets ill is healthy.",
            ru: "healthy — в целом здоровый · fit — в хорошей физической форме благодаря тренировкам. Спортсмен — fit; тот, кто не болеет, — healthy.",
            uz: "healthy — umuman sog‘lom · fit — mashq qilgani uchun chiniqqan. Sportchi — fit; kasal bo‘lmaydigan odam — healthy.",
          },
        ],
        pattern: "lead a healthy lifestyle · follow a balanced diet · good nutrition → a strong immune system",
      },
      {
        t: "explain",
        head: { en: "At the doctor's: symptoms, treatment, recovery", ru: "У врача: симптомы, лечение, выздоровление", uz: "Shifokorda: simptomlar, davolash, tuzalish" },
        body: {
          en: "A symptom is a sign of an illness that you can feel or see: a sore throat, a temperature, a headache, a cough. You describe symptoms with have or have got: I've got a sore throat. A check-up is a regular visit to the doctor when you feel fine, just to check that everything is all right. If something is wrong, the doctor gives you treatment for the problem, and after a while you recover from the illness. Be careful with the prepositions: treatment FOR an illness, recover FROM an illness or an operation.",
          ru: "Symptom (симптом) — признак болезни, который вы чувствуете или видите: a sore throat (боль в горле), a temperature (температура), a headache, a cough. О симптомах говорят с have или have got: I've got a sore throat. Check-up — регулярный визит к врачу, когда вы хорошо себя чувствуете, просто чтобы проверить, всё ли в порядке. Если что-то не так, врач назначает treatment (лечение) for этой проблемы, и через какое-то время вы recover from (выздоравливаете от) болезни. Осторожно с предлогами: treatment FOR an illness, recover FROM an illness or an operation.",
          uz: "Symptom (simptom) — kasallikning siz his qiladigan yoki ko‘radigan belgisi: a sore throat (tomoq og‘rig‘i), a temperature (harorat), a headache, a cough. Simptomlar have yoki have got bilan aytiladi: I've got a sore throat. Check-up — o‘zingizni yaxshi his qilganingizda ham shifokorga muntazam borib, hammasi joyidami yo‘qmi tekshirtirish. Agar biror narsa noto‘g‘ri bo‘lsa, shifokor muammoga treatment (davolash) beradi va bir muncha vaqtdan so‘ng siz kasallikdan recover from (tuzalib ketasiz). Predloglarga ehtiyot bo‘ling: treatment FOR an illness, recover FROM an illness or an operation.",
        },
        rules: [
          {
            en: "have / go for a check-up · see a doctor about something · describe a symptom: I've got a sore throat.",
            ru: "have / go for a check-up (пройти осмотр) · see a doctor about something (обратиться к врачу по поводу чего-то) · симптом: I've got a sore throat.",
            uz: "have / go for a check-up (ko‘rikdan o‘tmoq) · see a doctor about something (biror narsa yuzasidan shifokorga bormoq) · simptom: I've got a sore throat.",
          },
          {
            en: "treatment FOR a problem · recover FROM an illness · be off school / off work (= stay at home because you are ill)",
            ru: "treatment FOR a problem (лечение чего-то) · recover FROM an illness (выздороветь от болезни) · be off school / off work (не ходить в школу / на работу из-за болезни)",
            uz: "treatment FOR a problem (muammoni davolash) · recover FROM an illness (kasallikdan tuzalmoq) · be off school / off work (kasal bo‘lgani uchun maktab / ishga bormaslik)",
          },
          {
            en: "ill and sick both mean «not well» in British English, but before a noun we usually say a sick child.",
            ru: "ill и sick оба значат «нездоровый» в британском английском, но перед существительным обычно говорят a sick child.",
            uz: "Britaniya ingliz tilida ill va sick ikkalasi ham «sog‘ emas» degani, lekin otdan oldin odatda a sick child deyiladi.",
          },
        ],
        pattern: "symptom → see a doctor → treatment for … → recover from …",
      },
      {
        t: "explain",
        head: { en: "Changing habits: give up, cut down on, weight", ru: "Меняем привычки: give up, cut down on, вес", uz: "Odatlarni o‘zgartirish: give up, cut down on, vazn" },
        body: {
          en: "To stop a habit completely, use give up: he gave up smoking. After give up we use the -ing form, never an infinitive. To do less of something, but not stop, use cut down on + noun: I'm cutting down on sugar. For weight we use put on weight (become heavier) and lose weight (become lighter). Weight is uncountable: she lost a lot of weight. People often add a number: I've put on three kilos. Don't say «take weight» or «become fat» about yourself in a neutral conversation — it sounds unkind.",
          ru: "Чтобы полностью бросить привычку, используйте give up: he gave up smoking. После give up идёт форма -ing, а не инфинитив. Чтобы делать чего-то меньше, но не бросать совсем, — cut down on + существительное: I'm cutting down on sugar. О весе говорят put on weight (поправиться) и lose weight (похудеть). Weight неисчисляемо: she lost a lot of weight. Часто добавляют число: I've put on three kilos. Не говорите «take weight» или «become fat» о себе в нейтральном разговоре — это звучит грубо.",
          uz: "Odatni butunlay tashlash uchun give up ishlatiladi: he gave up smoking. give up dan keyin -ing shakli keladi, infinitiv emas. Biror narsani kamaytirish, lekin butunlay tashlamaslik uchun — cut down on + ot: I'm cutting down on sugar. Vazn haqida put on weight (vazn ortmoq) va lose weight (vazn tashlamoq) deyiladi. Weight sanalmaydi: she lost a lot of weight. Ko‘pincha raqam qo‘shiladi: I've put on three kilos. O‘zingiz haqingizda oddiy suhbatda «take weight» yoki «become fat» demang — bu qo‘pol eshitiladi.",
        },
        rules: [
          {
            en: "give up + -ing: give up smoking, give up eating late · give it up (pronoun in the middle)",
            ru: "give up + -ing: give up smoking, give up eating late · give it up (местоимение в середине)",
            uz: "give up + -ing: give up smoking, give up eating late · give it up (olmosh o‘rtada)",
          },
          {
            en: "cut down ON + noun: cut down on salt, on coffee, on screen time. The on is not optional.",
            ru: "cut down ON + существительное: cut down on salt, on coffee, on screen time. Предлог on обязателен.",
            uz: "cut down ON + ot: cut down on salt, on coffee, on screen time. on predlogi majburiy.",
          },
          {
            en: "put on weight / lose weight · put on three kilos · He's lost a lot of weight. NOT «take weight».",
            ru: "put on weight / lose weight · put on three kilos · He's lost a lot of weight. НЕ «take weight».",
            uz: "put on weight / lose weight · put on three kilos · He's lost a lot of weight. «take weight» — XATO.",
          },
        ],
        pattern: "give up smoking · cut down on sugar · put on / lose weight",
      },
      {
        t: "examples",
        items: [
          { en: "Dilnoza leads a very healthy lifestyle: she walks everywhere and goes to bed before eleven.", tr: { ru: "Дильноза ведёт очень здоровый образ жизни: она везде ходит пешком и ложится спать до одиннадцати.", uz: "Dilnoza juda sog‘lom turmush tarzini olib boradi: hamma yoqqa piyoda yuradi va soat o‘n birgacha uxlab qoladi." }, hl: "healthy lifestyle" },
          { en: "A balanced diet gives your body everything it needs.", tr: { ru: "Сбалансированное питание даёт организму всё, что ему нужно.", uz: "Muvozanatli ovqatlanish tanangizga kerak bo‘lgan hamma narsani beradi." }, hl: "balanced diet" },
          {
            en: "Good nutrition is especially important for growing children.", tr: { ru: "Хорошее питание особенно важно для растущих детей.", uz: "Yaxshi ovqatlanish o‘sib kelayotgan bolalar uchun ayniqsa muhim." }, hl: "Good nutrition",
            note: {
              en: "nutrition is uncountable: good nutrition, poor nutrition — never «a nutrition».",
              ru: "nutrition неисчисляемо: good nutrition, poor nutrition — никогда «a nutrition».",
              uz: "nutrition sanalmaydi: good nutrition, poor nutrition — «a nutrition» bo‘lmaydi.",
            },
          },
          { en: "When you don't sleep enough, your immune system gets weaker.", tr: { ru: "Когда вы мало спите, иммунная система слабеет.", uz: "Yetarli uxlamasangiz, immunitetingiz zaiflashadi." }, hl: "immune system" },
          {
            en: "Timur has a lot of stress at work, so he can't relax in the evening.", tr: { ru: "У Тимура много стресса на работе, поэтому вечером он не может расслабиться.", uz: "Temurda ishda stress ko‘p, shuning uchun u kechqurun dam ololmaydi." }, hl: "a lot of stress",
            note: {
              en: "stress is uncountable: a lot of stress, too much stress — not «a stress».",
              ru: "stress неисчисляемо: a lot of stress, too much stress — не «a stress».",
              uz: "stress sanalmaydi: a lot of stress, too much stress — «a stress» emas.",
            },
          },
          { en: "Sleep deprivation makes it very hard to concentrate in class.", tr: { ru: "Недосып очень мешает сосредоточиться на уроке.", uz: "Uyqusizlik darsda diqqatni jamlashni juda qiyinlashtiradi." }, hl: "Sleep deprivation" },
          { en: "I go for a check-up once a year, even when I feel fine.", tr: { ru: "Я прохожу осмотр раз в год, даже когда чувствую себя хорошо.", uz: "O‘zimni yaxshi his qilsam ham, yiliga bir marta ko‘rikdan o‘taman." }, hl: "a check-up" },
          { en: "My first symptom was a sore throat, and the next day I had a temperature.", tr: { ru: "Первым симптомом была боль в горле, а на следующий день поднялась температура.", uz: "Birinchi simptom tomoq og‘rig‘i bo‘ldi, ertasi kuni esa harorat ko‘tarildi." }, hl: "symptom" },
          { en: "The treatment for her back pain was six weeks of simple exercises.", tr: { ru: "Лечением её боли в спине были шесть недель простых упражнений.", uz: "Uning bel og‘rig‘ini davolash olti hafta oddiy mashqlardan iborat bo‘ldi." }, hl: "treatment for" },
          {
            en: "It took Olga two weeks to recover from the flu.", tr: { ru: "Ольге понадобилось две недели, чтобы поправиться после гриппа.", uz: "Olga grippdan tuzalib ketishi uchun ikki hafta kerak bo‘ldi." }, hl: "recover from",
            note: {
              en: "recover FROM an illness. Not «recover of» — that copies Russian «выздороветь от».",
              ru: "recover FROM an illness. Не «recover of» — это калька с «выздороветь от».",
              uz: "recover FROM an illness. «recover of» — XATO, bu so‘zma-so‘z tarjima.",
            },
          },
          { en: "My uncle gave up smoking three years ago and feels much better now.", tr: { ru: "Мой дядя бросил курить три года назад и теперь чувствует себя гораздо лучше.", uz: "Amakim uch yil oldin chekishni tashlagan va hozir o‘zini ancha yaxshi his qiladi." }, hl: "gave up smoking" },
          { en: "I'm trying to cut down on sugar, but I really love sweets.", tr: { ru: "Я стараюсь сократить сахар, но очень люблю сладкое.", uz: "Shakarni kamaytirishga harakat qilyapman, lekin shirinlikni juda yaxshi ko‘raman." }, hl: "cut down on" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "lifestyle", ipa: "/ˈlaɪf.staɪl/", pos: "noun",
            def: { en: "the way a person lives: what they eat, how they work and how they relax", ru: "то, как человек живёт: что ест, как работает и как отдыхает", uz: "odamning yashash tarzi: nima yeyishi, qanday ishlashi va qanday dam olishi" },
            tr: { ru: "образ жизни", uz: "turmush tarzi" },
            ex: "A busy lifestyle makes it hard to cook every day.", exTr: { ru: "При напряжённом образе жизни трудно готовить каждый день.", uz: "Shiddatli turmush tarzida har kuni ovqat pishirish qiyin." },
          },
          {
            w: "balanced diet", ipa: "/ˌbæl.ənst ˈdaɪ.ət/", pos: "noun",
            def: { en: "food that contains the right amount of everything your body needs", ru: "питание, в котором есть всё необходимое организму в нужном количестве", uz: "tanangizga kerak bo‘lgan hamma narsa yetarli miqdorda bo‘lgan ovqatlanish" },
            tr: { ru: "сбалансированное питание", uz: "muvozanatli ovqatlanish" },
            ex: "A balanced diet includes vegetables, fruit, bread and protein.", exTr: { ru: "Сбалансированное питание включает овощи, фрукты, хлеб и белок.", uz: "Muvozanatli ovqatlanishga sabzavot, meva, non va oqsil kiradi." },
          },
          {
            w: "nutrition", ipa: "/njuːˈtrɪʃ.ən/", pos: "noun (uncountable)",
            def: { en: "the food you eat and the way it keeps you healthy", ru: "питание и то, как оно поддерживает здоровье", uz: "ovqatlanish va uning sizni sog‘lom saqlashi" },
            tr: { ru: "питание", uz: "ovqatlanish" },
            ex: "Poor nutrition can slow down a child's growth.", exTr: { ru: "Плохое питание может замедлить рост ребёнка.", uz: "Yomon ovqatlanish bolaning o‘sishini sekinlashtirishi mumkin." },
          },
          {
            w: "immune system", ipa: "/ɪˈmjuːn ˌsɪs.təm/", pos: "noun",
            def: { en: "the part of your body that fights illness and infection", ru: "система организма, которая борется с болезнями и инфекциями", uz: "tanangizning kasallik va infeksiyaga qarshi kurashadigan tizimi" },
            tr: { ru: "иммунная система", uz: "immunitet tizimi" },
            ex: "Fresh air and sleep help your immune system.", exTr: { ru: "Свежий воздух и сон помогают иммунной системе.", uz: "Toza havo va uyqu immunitetingizga yordam beradi." },
          },
          {
            w: "stress", ipa: "/stres/", pos: "noun (uncountable)",
            def: { en: "the worried, tired feeling you get when life or work is too difficult", ru: "тревожное, усталое состояние, когда жизнь или работа слишком трудны", uz: "hayot yoki ish juda og‘ir bo‘lganda paydo bo‘ladigan xavotirli, charchagan holat" },
            tr: { ru: "стресс", uz: "stress" },
            ex: "Walking in the park helps me deal with stress.", exTr: { ru: "Прогулки в парке помогают мне справляться со стрессом.", uz: "Bog‘da yurish menga stressni yengishga yordam beradi." },
          },
          {
            w: "sleep deprivation", ipa: "/ˌsliːp ˌdep.rɪˈveɪ.ʃən/", pos: "noun (uncountable)",
            def: { en: "the state of not getting enough sleep over a long time", ru: "состояние, когда человек долго не высыпается; недосып", uz: "uzoq vaqt yetarli uxlamaslik holati; uyqusizlik" },
            tr: { ru: "недосып", uz: "uyqusizlik" },
            ex: "Sleep deprivation is common during the exam period.", exTr: { ru: "Недосып часто встречается во время экзаменов.", uz: "Imtihon paytida uyqusizlik ko‘p uchraydi." },
          },
          {
            w: "check-up", ipa: "/ˈtʃek.ʌp/", pos: "noun",
            def: { en: "a visit to the doctor or dentist to check that you are well", ru: "визит к врачу или стоматологу, чтобы проверить, всё ли в порядке; осмотр", uz: "sog‘ligingiz joyidami yo‘qmi tekshirish uchun shifokor yoki tish shifokoriga borish; ko‘rik" },
            tr: { ru: "осмотр", uz: "ko‘rik" },
            ex: "My dentist says I need a check-up every six months.", exTr: { ru: "Мой стоматолог говорит, что осмотр нужен каждые полгода.", uz: "Tish shifokorim har olti oyda ko‘rikdan o‘tishim kerakligini aytadi." },
          },
          {
            w: "symptom", ipa: "/ˈsɪmp.təm/", pos: "noun",
            def: { en: "a sign that shows you have an illness, for example a cough or a temperature", ru: "признак болезни, например кашель или температура", uz: "kasallik belgisi, masalan, yo‘tal yoki harorat" },
            tr: { ru: "симптом", uz: "simptom" },
            ex: "A sore throat is often the first symptom of a cold.", exTr: { ru: "Боль в горле часто бывает первым симптомом простуды.", uz: "Tomoq og‘rig‘i ko‘pincha shamollashning birinchi simptomi bo‘ladi." },
          },
          {
            w: "treatment", ipa: "/ˈtriːt.mənt/", pos: "noun",
            def: { en: "what a doctor does or gives you to make an illness better", ru: "то, что врач делает или назначает, чтобы вылечить болезнь", uz: "shifokor kasallikni tuzatish uchun qiladigan yoki beradigan narsa" },
            tr: { ru: "лечение", uz: "davolash" },
            ex: "The treatment for his knee was three months of physiotherapy.", exTr: { ru: "Лечением его колена были три месяца физиотерапии.", uz: "Uning tizzasini davolash uch oy fizioterapiyadan iborat bo‘ldi." },
          },
          {
            w: "recover from", ipa: "/rɪˈkʌv.ə frɒm/", pos: "phrasal verb",
            def: { en: "to become well again after an illness or an operation", ru: "снова стать здоровым после болезни или операции", uz: "kasallik yoki operatsiyadan keyin yana sog‘ayib ketmoq" },
            tr: { ru: "выздоравливать от", uz: "...dan tuzalmoq" },
            ex: "She recovered from the operation in ten days.", exTr: { ru: "Она восстановилась после операции за десять дней.", uz: "U operatsiyadan o‘n kunda tuzalib ketdi." },
          },
          {
            w: "give up", ipa: "/ˌɡɪv ˈʌp/", pos: "phrasal verb",
            def: { en: "to stop doing something you do regularly, especially a bad habit", ru: "перестать делать то, что делаешь регулярно, особенно вредную привычку; бросить", uz: "muntazam qiladigan ishni, ayniqsa yomon odatni to‘xtatmoq; tashlamoq" },
            tr: { ru: "бросить", uz: "tashlamoq" },
            ex: "He gave up coffee and started sleeping better.", exTr: { ru: "Он бросил кофе и стал лучше спать.", uz: "U kofeni tashladi va yaxshiroq uxlay boshladi." },
          },
          {
            w: "cut down on", ipa: "/ˌkʌt ˈdaʊn ɒn/", pos: "phrasal verb",
            def: { en: "to use or eat less of something, but not stop completely", ru: "употреблять чего-то меньше, но не отказываться полностью; сократить", uz: "biror narsani kamroq ishlatmoq yoki yemoq, lekin butunlay tashlamaslik" },
            tr: { ru: "сократить", uz: "kamaytirmoq" },
            ex: "The doctor told him to cut down on salt.", exTr: { ru: "Врач сказал ему сократить соль.", uz: "Shifokor unga tuzni kamaytirishni aytdi." },
          },
          {
            w: "put on weight", ipa: "/ˌpʊt ɒn ˈweɪt/", pos: "phrase",
            def: { en: "to become heavier", ru: "становиться тяжелее, набирать вес", uz: "vazni ortmoq, semirmoq" },
            tr: { ru: "набирать вес", uz: "vazn ortmoq" },
            ex: "I put on four kilos during the winter holidays.", exTr: { ru: "За зимние каникулы я набрал четыре килограмма.", uz: "Qishki ta’tilda to‘rt kilo vazn oldim." },
          },
          {
            w: "well-being", ipa: "/ˈwel.biː.ɪŋ/", pos: "noun (uncountable)",
            def: { en: "the state of being healthy and happy, in body and in mind", ru: "состояние здоровья и душевного благополучия", uz: "tana va ruhiyat jihatidan sog‘lom va baxtli bo‘lish holati" },
            tr: { ru: "благополучие", uz: "farovonlik" },
            ex: "Time with friends is important for your well-being.", exTr: { ru: "Время с друзьями важно для вашего благополучия.", uz: "Do‘stlar bilan o‘tkazilgan vaqt farovonligingiz uchun muhim." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "You look tired, Timur. Are you all right?", tr: { ru: "Ты выглядишь усталым, Тимур. Ты в порядке?", uz: "Charchagan ko‘rinasan, Temur. Yaxshimisan?" } },
          { who: "Timur", voice: "m", text: "Not really. I've got a sore throat and a bit of a temperature.", tr: { ru: "Не очень. У меня болит горло и немного поднялась температура.", uz: "Unchamas. Tomog‘im og‘riyapti va biroz haroratim bor." } },
          { who: "Madina", voice: "f", text: "Those are classic symptoms of a cold. Have you been to the doctor?", tr: { ru: "Это классические симптомы простуды. Ты был у врача?", uz: "Bular shamollashning klassik simptomlari. Shifokorga bordingmi?" } },
          { who: "Timur", voice: "m", text: "Yes, this morning. She says there's no special treatment — I just need rest and water.", tr: { ru: "Да, сегодня утром. Она говорит, особого лечения нет: нужны только отдых и вода.", uz: "Ha, bugun ertalab. Maxsus davolash kerak emas, faqat dam olish va suv kerak, dedi." } },
          { who: "Madina", voice: "f", text: "That's good news. Most people recover from a cold in about a week.", tr: { ru: "Это хорошая новость. Большинство людей выздоравливают от простуды примерно за неделю.", uz: "Bu yaxshi xabar. Ko‘pchilik shamollashdan taxminan bir haftada tuzalib ketadi." } },
          { who: "Timur", voice: "m", text: "I hope so. Honestly, my lifestyle isn't very healthy at the moment. I sit at the computer until two in the morning.", tr: { ru: "Надеюсь. Если честно, сейчас мой образ жизни не очень здоровый. Я сижу за компьютером до двух ночи.", uz: "Umid qilaman. Rostini aytsam, hozir turmush tarzim unchalik sog‘lom emas. Tungi soat ikkigacha kompyuterda o‘tiraman." } },
          { who: "Madina", voice: "f", text: "Sleep deprivation is probably half the problem. It makes your immune system weaker.", tr: { ru: "Недосып — наверное, половина проблемы. Он ослабляет иммунную систему.", uz: "Muammoning yarmi uyqusizlikda bo‘lsa kerak. U immunitetingizni zaiflashtiradi." } },
          { who: "Timur", voice: "m", text: "And I drink about six cups of tea with sugar every day. Not exactly a balanced diet.", tr: { ru: "И я выпиваю около шести чашек чая с сахаром в день. Не совсем сбалансированное питание.", uz: "Yana kuniga olti chashqa shakarli choy ichaman. Unchalik muvozanatli ovqatlanish emas." } },
          { who: "Madina", voice: "f", text: "Why don't you cut down on sugar first? You don't have to give up tea completely.", tr: { ru: "Почему бы сначала не сократить сахар? Совсем бросать чай не обязательно.", uz: "Avval shakarni kamaytirsang-chi? Choyni butunlay tashlashing shart emas." } },
          { who: "Timur", voice: "m", text: "That's more realistic. My brother gave up sugar completely and lasted four days.", tr: { ru: "Это реалистичнее. Мой брат совсем отказался от сахара и продержался четыре дня.", uz: "Bu realroq. Akam shakarni butunlay tashlab, to‘rt kun chidadi." } },
          { who: "Madina", voice: "f", text: "Exactly. Small changes are better for your well-being than big promises.", tr: { ru: "Вот именно. Маленькие изменения полезнее для благополучия, чем громкие обещания.", uz: "Aynan. Kichik o‘zgarishlar katta va’dalardan ko‘ra farovonligingiz uchun foydaliroq." } },
          { who: "Timur", voice: "m", text: "All right. First a long sleep, then a check-up next month. Thanks, Madina.", tr: { ru: "Хорошо. Сначала долгий сон, потом осмотр в следующем месяце. Спасибо, Мадина.", uz: "Mayli. Avval uzoq uyqu, keyin kelasi oy ko‘rik. Rahmat, Madina." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I don't feel myself well today.", right: "I don't feel well today.",
            why: {
              en: "feel is not reflexive in English. Russian «чувствовать себя» and Uzbek «o‘zini his qilmoq» add a reflexive word, but English just says I feel ill / I feel better.",
              ru: "В английском feel не возвратный глагол. В русском «чувствовать себя» есть «себя», а в английском просто I feel ill / I feel better.",
              uz: "Ingliz tilida feel o‘zlik fe’li emas. O‘zbekchada «o‘zini his qilmoq» deyiladi, inglizchada esa shunchaki I feel ill / I feel better.",
            },
          },
          {
            wrong: "She eats healthful food every day.", right: "She eats healthy food every day.",
            why: {
              en: "healthy is used for people and for food. healthful is rare and sounds strange in everyday English.",
              ru: "healthy используется и о людях, и о еде. healthful встречается редко и в обычной речи звучит странно.",
              uz: "healthy ham odam, ham ovqat haqida ishlatiladi. healthful kam uchraydi va kundalik nutqda g‘alati eshitiladi.",
            },
          },
          {
            wrong: "I have a stress because of my exams.", right: "I have a lot of stress because of my exams.",
            why: {
              en: "stress is uncountable, so it takes no a: a lot of stress, too much stress, under stress.",
              ru: "stress — неисчисляемое, поэтому без a: a lot of stress, too much stress, under stress.",
              uz: "stress sanalmaydi, shuning uchun a qo‘yilmaydi: a lot of stress, too much stress, under stress.",
            },
          },
          {
            wrong: "He recovered of a serious illness.", right: "He recovered from a serious illness.",
            why: {
              en: "recover takes from: recover from flu, from an operation, from an injury.",
              ru: "recover употребляется с from: recover from flu, from an operation, from an injury.",
              uz: "recover from bilan keladi: recover from flu, from an operation, from an injury.",
            },
          },
          {
            wrong: "I gave up to smoke last year.", right: "I gave up smoking last year.",
            why: {
              en: "give up is followed by the -ing form, not by to + verb: give up smoking, give up eating late.",
              ru: "После give up идёт форма -ing, а не to + глагол: give up smoking, give up eating late.",
              uz: "give up dan keyin -ing shakli keladi, to + fe’l emas: give up smoking, give up eating late.",
            },
          },
          {
            wrong: "I want to cut down sugar.", right: "I want to cut down on sugar.",
            why: {
              en: "The phrasal verb is cut down ON something. Without on the sentence is incomplete.",
              ru: "Фразовый глагол — cut down ON something. Без on предложение неполное.",
              uz: "Frazeologik fe’l — cut down ON something. on siz gap to‘liq emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e1", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "lifestyle", m: { en: "the way a person lives, works and relaxes", ru: "то, как человек живёт, работает и отдыхает", uz: "odamning yashashi, ishlashi va dam olishi" } },
            { en: "symptom", m: { en: "a sign that you are ill", ru: "признак того, что вы больны", uz: "kasal ekaningiz belgisi" } },
            { en: "check-up", m: { en: "a visit to the doctor when you feel fine", ru: "визит к врачу, когда вы хорошо себя чувствуете", uz: "o‘zingizni yaxshi his qilganingizda shifokorga borish" } },
            { en: "immune system", m: { en: "the part of the body that fights illness", ru: "часть организма, которая борется с болезнями", uz: "tananing kasallikka qarshi kurashadigan qismi" } },
            { en: "treatment", m: { en: "what the doctor gives you to get better", ru: "то, что врач назначает для выздоровления", uz: "shifokor tuzalishingiz uchun beradigan narsa" } },
            { en: "well-being", m: { en: "being healthy and happy in body and mind", ru: "здоровье и душевное благополучие", uz: "tana va ruhiyatan sog‘lom va baxtli bo‘lish" } },
          ],
          hint: { en: "Start with the words you are sure about.", ru: "Начните со слов, в которых уверены.", uz: "Ishonchingiz komil bo‘lgan so‘zlardan boshlang." },
          why: { en: "These six words come back in every text about health.", ru: "Эти шесть слов встречаются в любом тексте о здоровье.", uz: "Bu oltita so‘z sog‘liq haqidagi har bir matnda uchraydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "My grandfather ___ smoking when he was fifty, and he has never started again.",
          options: ["gave up", "cut down", "put on", "recovered"], answer: 0,
          wrong: { 1: { en: "cut down means «do less of it», not «stop completely» — and it needs on before a noun.", ru: "cut down значит «делать меньше», а не «бросить совсем», и перед существительным нужен on.", uz: "cut down «kamroq qilmoq» degani, «butunlay tashlamoq» emas, otdan oldin esa on kerak." } },
          hint: { en: "He stopped completely.", ru: "Он бросил совсем.", uz: "U butunlay tashladi." },
          why: { en: "give up + -ing = stop a habit completely.", ru: "give up + -ing — полностью бросить привычку.", uz: "give up + -ing — odatni butunlay tashlamoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "I sleep four or five hours a night during exams. The word for this is…",
          options: ["sleep deprivation.", "a balanced diet.", "a check-up.", "well-being."], answer: 0,
          hint: { en: "It means not getting enough sleep for a long time.", ru: "Это значит долго не высыпаться.", uz: "Bu uzoq vaqt yetarli uxlamaslik degani." },
          why: { en: "sleep deprivation = too little sleep over a long period.", ru: "sleep deprivation — слишком мало сна в течение долгого времени.", uz: "sleep deprivation — uzoq vaqt davomida juda kam uxlash." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e4", kind: "mc", instr: CHOOSE,
          prompt: "Aziz was in hospital for a week, but he ___ the operation very quickly.",
          options: ["recovered from", "recovered of", "recovered off", "recovered about"], answer: 0,
          hint: { en: "Which preposition goes with recover?", ru: "Какой предлог идёт с recover?", uz: "recover bilan qaysi predlog keladi?" },
          why: { en: "recover FROM an illness or an operation.", ru: "recover FROM an illness or an operation.", uz: "recover FROM an illness or an operation." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e5", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "My mother follows a ___ diet: she eats a little of everything and never skips breakfast.",
          answer: ["balanced"],
          tr: { ru: "Моя мама придерживается сбалансированного питания: она ест всего понемногу и никогда не пропускает завтрак.", uz: "Onam muvozanatli ovqatlanishga amal qiladi: hamma narsadan ozginadan yeydi va nonushtani hech qachon qoldirmaydi." },
          hint: { en: "A diet with the right amount of everything.", ru: "Питание, где всего в нужном количестве.", uz: "Hamma narsa kerakli miqdorda bo‘lgan ovqatlanish." },
          why: { en: "a balanced diet = the right amount of everything your body needs.", ru: "a balanced diet — нужное количество всего, что требуется организму.", uz: "a balanced diet — tanaga kerak bo‘lgan hamma narsaning kerakli miqdori." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "The doctor asked me to cut down ___ salt and fried food.",
          answer: ["on"],
          tr: { ru: "Врач попросил меня сократить соль и жареную еду.", uz: "Shifokor mendan tuz va qovurilgan ovqatni kamaytirishimni so‘radi." },
          hint: { en: "cut down ___ something", ru: "cut down ___ something", uz: "cut down ___ something" },
          why: { en: "cut down on + noun: on sugar, on coffee, on screen time.", ru: "cut down on + существительное: on sugar, on coffee, on screen time.", uz: "cut down on + ot: on sugar, on coffee, on screen time." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "I was ill for two days, so I had a lot of ___ about the test on Friday.",
          answer: ["stress"],
          tr: { ru: "Я два дня болел, поэтому сильно переживал из-за теста в пятницу.", uz: "Ikki kun kasal bo‘ldim, shuning uchun juma kuni bo‘ladigan test haqida juda xavotirlandim." },
          hint: { en: "a lot of ___ = the worried, tired feeling.", ru: "a lot of ___ — тревожное, усталое состояние.", uz: "a lot of ___ — xavotirli, charchagan holat." },
          why: { en: "stress is uncountable, so a lot of stress, not «a stress».", ru: "stress неисчисляемо: a lot of stress, а не «a stress».", uz: "stress sanalmaydi: a lot of stress, «a stress» emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "She gave up eating meat two years ago.",
            "I have a stress at work.",
            "He recovered from a bad cold.",
            "I put on three kilos in December.",
            "My sister eats very healthful food.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Check give up + -ing, the preposition after recover, and the uncountable nouns.", ru: "Проверьте give up + -ing, предлог после recover и неисчисляемые существительные.", uz: "give up + -ing, recover dan keyingi predlog va sanalmaydigan otlarni tekshiring." },
          why: {
            en: "1, 3 and 4 are correct. 2: a lot of stress (uncountable). 5: healthy food.",
            ru: "Верны 1, 3 и 4. 2: a lot of stress (неисчисляемое). 5: healthy food.",
            uz: "1, 3 va 4 to‘g‘ri. 2: a lot of stress (sanalmaydi). 5: healthy food.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e9", kind: "match",
          instr: { en: "Match the beginnings with the correct endings.", ru: "Соедините начала с правильными окончаниями.", uz: "Gap boshlarini to‘g‘ri yakunlari bilan moslang." },
          pairs: [
            { en: "give up", m: { en: "+ smoking (stop completely)", ru: "+ smoking (бросить совсем)", uz: "+ smoking (butunlay tashlamoq)" } },
            { en: "cut down on", m: { en: "+ sugar (do less of it)", ru: "+ sugar (сократить)", uz: "+ sugar (kamaytirmoq)" } },
            { en: "recover from", m: { en: "+ the flu (get well again)", ru: "+ the flu (выздороветь)", uz: "+ the flu (tuzalib ketmoq)" } },
            { en: "put on", m: { en: "+ weight (become heavier)", ru: "+ weight (набрать вес)", uz: "+ weight (vazn ortmoq)" } },
            { en: "go for", m: { en: "+ a check-up (visit the doctor)", ru: "+ a check-up (пройти осмотр)", uz: "+ a check-up (ko‘rikdan o‘tmoq)" } },
          ],
          hint: { en: "Think about which preposition each verb needs.", ru: "Подумайте, какой предлог нужен каждому глаголу.", uz: "Har bir fe’lga qaysi predlog kerakligini o‘ylang." },
          why: { en: "Learn these phrases as whole units, with the preposition.", ru: "Учите эти выражения целиком, вместе с предлогом.", uz: "Bu iboralarni predlogi bilan birga, butunligicha yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e10", kind: "fix", instr: FIX,
          sentence: "He recovered of a bad cold in three days.", at: 2, answer: ["from"],
          hint: { en: "recover + which preposition?", ru: "recover + какой предлог?", uz: "recover + qaysi predlog?" },
          why: { en: "recover from an illness.", ru: "recover from an illness.", uz: "recover from an illness." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e11", kind: "fix", instr: FIX,
          sentence: "My aunt only cooks healthful food for her children.", at: 4, answer: ["healthy"],
          hint: { en: "Which adjective do English speakers really use about food?", ru: "Какое прилагательное носители языка действительно используют о еде?", uz: "Ovqat haqida ingliz tilida so‘zlashuvchilar qaysi sifatni ishlatadi?" },
          why: { en: "healthy food is the normal phrase; healthful is rare and formal.", ru: "Обычное выражение — healthy food; healthful редкое и книжное.", uz: "Odatiy ibora — healthy food; healthful kam uchraydi va kitobiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "often", "do", "you", "go", "for", "a", "check-up?"],
          tr: { ru: "Как часто ты проходишь осмотр?", uz: "Qanchalik tez-tez ko‘rikdan o‘tasan?" },
          hint: { en: "How often + do + you + verb…?", ru: "How often + do + you + глагол…?", uz: "How often + do + you + fe’l…?" },
          why: { en: "go for a check-up is the usual collocation.", ru: "go for a check-up — обычное сочетание.", uz: "go for a check-up — odatiy birikma." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e13", kind: "order", instr: ORDER,
          words: ["A", "balanced", "diet", "keeps", "your", "immune", "system", "strong."],
          tr: { ru: "Сбалансированное питание держит иммунную систему сильной.", uz: "Muvozanatli ovqatlanish immunitetingizni kuchli saqlaydi." },
          hint: { en: "Subject (three words) + keeps + object + adjective.", ru: "Подлежащее (три слова) + keeps + дополнение + прилагательное.", uz: "Ega (uchta so‘z) + keeps + to‘ldiruvchi + sifat." },
          why: { en: "keep + object + adjective: keep your immune system strong, keep the room warm.", ru: "keep + дополнение + прилагательное: keep your immune system strong, keep the room warm.", uz: "keep + to‘ldiruvchi + sifat: keep your immune system strong, keep the room warm." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e14", kind: "listen", instr: LISTEN,
          say: "Doctors say that sleep deprivation makes your immune system weaker, so try to get eight hours a night.",
          prompt: "What does sleep deprivation do, according to the speaker?",
          options: ["It makes the immune system weaker.", "It gives you a sore throat.", "It helps you lose weight.", "It cures stress."], answer: 0,
          wrong: { 2: { en: "The speaker says nothing about weight.", ru: "Говорящий ничего не говорит о весе.", uz: "So‘zlovchi vazn haqida hech narsa demaydi." } },
          hint: { en: "Listen to the middle of the sentence.", ru: "Слушайте середину предложения.", uz: "Gapning o‘rtasiga quloq soling." },
          why: { en: "“Sleep deprivation makes your immune system weaker.”", ru: "«Недосып ослабляет иммунную систему».", uz: "«Uyqusizlik immunitetingizni zaiflashtiradi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-words-e15", kind: "dict", instr: DICT,
          say: "I'm trying to cut down on sugar and get more sleep.",
          answer: ["I'm trying to cut down on sugar and get more sleep.", "I am trying to cut down on sugar and get more sleep."],
          hint: { en: "Eleven words. Don't forget on after cut down.", ru: "Одиннадцать слов. Не забудьте on после cut down.", uz: "O‘n bitta so‘z. cut down dan keyin on ni unutmang." },
          why: { en: "cut down on sugar = eat less sugar, but not none at all.", ru: "cut down on sugar — есть меньше сахара, но не совсем отказаться.", uz: "cut down on sugar — shakarni kamroq yemoq, lekin butunlay tashlamaslik." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then change each sentence so that it is true for you.",
          ru: "Послушайте и повторите. Затем измените каждое предложение так, чтобы оно было верным для вас.",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingizga mos qilib o‘zgartiring.",
        },
        lines: [
          { voice: "f", text: "I think my lifestyle is quite healthy, but I don't sleep enough.", tr: { ru: "Думаю, мой образ жизни довольно здоровый, но я мало сплю.", uz: "Menimcha, turmush tarzim ancha sog‘lom, lekin yetarli uxlamayman." } },
          { voice: "m", text: "I'm trying to cut down on sugar this month.", tr: { ru: "В этом месяце я стараюсь сократить сахар.", uz: "Bu oy shakarni kamaytirishga harakat qilyapman." } },
          { voice: "f2", text: "I go for a check-up once a year, even when I feel fine.", tr: { ru: "Я прохожу осмотр раз в год, даже когда чувствую себя хорошо.", uz: "O‘zimni yaxshi his qilsam ham, yiliga bir marta ko‘rikdan o‘taman." } },
          { voice: "m2", text: "When I have a lot of stress, I go for a long walk.", tr: { ru: "Когда у меня много стресса, я иду на долгую прогулку.", uz: "Stressim ko‘p bo‘lsa, uzoq sayrga chiqaman." } },
          { voice: "f", text: "Good nutrition and enough sleep keep my immune system strong.", tr: { ru: "Хорошее питание и достаточный сон держат мой иммунитет сильным.", uz: "Yaxshi ovqatlanish va yetarli uyqu immunitetimni kuchli saqlaydi." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write about your lifestyle for a class project called “How healthy are we?” (110–140 words). Describe your diet and your sleep, say what causes you stress, mention one visit to the doctor, and finish with one habit you want to give up or cut down on.",
          ru: "Напишите о своём образе жизни для классного проекта «How healthy are we?» (110–140 слов). Опишите своё питание и сон, расскажите, что вызывает у вас стресс, упомяните один визит к врачу и закончите тем, какую привычку вы хотите бросить или сократить.",
          uz: "Sinf loyihasi «How healthy are we?» uchun turmush tarzingiz haqida yozing (110–140 so‘z). Ovqatlanishingiz va uyqungizni tasvirlang, nima sizda stress keltirib chiqarishini ayting, shifokorga bir borganingizni eslang va qaysi odatni tashlamoqchi yoki kamaytirmoqchi ekaningiz bilan yakunlang.",
        },
        tips: [
          { en: "Use at least six words from this lesson: lifestyle, balanced diet, nutrition, stress, sleep deprivation, check-up, cut down on…", ru: "Используйте минимум шесть слов из урока: lifestyle, balanced diet, nutrition, stress, sleep deprivation, check-up, cut down on…", uz: "Darsdagi kamida oltita so‘zni ishlating: lifestyle, balanced diet, nutrition, stress, sleep deprivation, check-up, cut down on…" },
          { en: "Remember: I feel ill (not «I feel myself ill»), a lot of stress (not «a stress»), recover from, cut down on.", ru: "Помните: I feel ill (не «I feel myself ill»), a lot of stress (не «a stress»), recover from, cut down on.", uz: "Esda tuting: I feel ill («I feel myself ill» emas), a lot of stress («a stress» emas), recover from, cut down on." },
          { en: "Write in paragraphs: food, sleep and stress, then your plan.", ru: "Пишите абзацами: еда, сон и стресс, затем ваш план.", uz: "Xatboshilar bilan yozing: ovqat, uyqu va stress, keyin rejangiz." },
        ],
        model: "I think my lifestyle is quite healthy, but it certainly isn't perfect. I try to follow a balanced diet: we eat vegetables and fruit every day, and my mother cooks most of our meals at home. However, I drink about five cups of tea with sugar, so this month I am trying to cut down on sugar.\n\nMy real problem is sleep. During the exam period I sleep only five or six hours, and sleep deprivation makes it very hard to concentrate. I also have a lot of stress before important tests.\n\nLast spring I went for a check-up. The doctor said I was fine, but she told me to walk more. Now I walk to college instead of taking the bus, and I feel better. Next month I want to give up eating late at night.",
        modelTr: {
          ru: "Думаю, мой образ жизни довольно здоровый, но, конечно, не идеальный. Я стараюсь придерживаться сбалансированного питания: мы каждый день едим овощи и фрукты, и мама готовит дома почти всю еду. Правда, я выпиваю около пяти чашек чая с сахаром, поэтому в этом месяце стараюсь сократить сахар. Моя настоящая проблема — сон. Во время экзаменов я сплю всего пять-шесть часов, и из-за недосыпа очень трудно сосредоточиться. Ещё у меня много стресса перед важными контрольными. Прошлой весной я прошёл осмотр. Врач сказала, что со мной всё в порядке, но посоветовала больше ходить пешком. Теперь я хожу в колледж пешком, а не еду на автобусе, и чувствую себя лучше. В следующем месяце я хочу бросить есть поздно вечером.",
          uz: "Menimcha, turmush tarzim ancha sog‘lom, lekin, albatta, mukammal emas. Muvozanatli ovqatlanishga harakat qilaman: har kuni sabzavot va meva yeymiz, onam ovqatlarimizning ko‘pini uyda pishiradi. Ammo kuniga beshta chashqaga yaqin shakarli choy ichaman, shuning uchun bu oy shakarni kamaytirmoqchiman. Asl muammom — uyqu. Imtihon paytida bor-yo‘g‘i besh-olti soat uxlayman va uyqusizlik diqqatni jamlashni juda qiyinlashtiradi. Muhim testlardan oldin stressim ham ko‘p bo‘ladi. O‘tgan bahorda ko‘rikdan o‘tdim. Shifokor sog‘lom ekanimni aytdi, lekin ko‘proq piyoda yurishni maslahat berdi. Endi kollejga avtobusda emas, piyoda boraman va o‘zimni yaxshiroq his qilyapman. Kelasi oy kechasi kech ovqatlanishni tashlamoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-health-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "After the operation it took him a month to ___ from it.",
        options: ["recover", "treat", "cure"], answer: 0,
        hint: { en: "Which verb goes with from?", ru: "Какой глагол идёт с from?", uz: "from bilan qaysi fe’l keladi?" },
        why: { en: "recover from an illness or an operation.", ru: "recover from an illness or an operation.", uz: "recover from an illness or an operation." },
      },
      {
        id: "b1-health-words-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "Sugar, salt and fried food are bad for you, so try to eat a ___ diet.",
        answer: ["balanced", "healthy"],
        tr: { ru: "Сахар, соль и жареное вредны, поэтому старайтесь питаться сбалансированно.", uz: "Shakar, tuz va qovurilgan ovqat zararli, shuning uchun muvozanatli ovqatlanishga harakat qiling." },
        hint: { en: "The opposite of eating only one kind of food.", ru: "Противоположность тому, чтобы есть только одно.", uz: "Faqat bir xil ovqat yeyishning teskarisi." },
        why: { en: "a balanced diet = the right amount of everything.", ru: "a balanced diet — нужное количество всего.", uz: "a balanced diet — hamma narsaning kerakli miqdori." },
      },
      {
        id: "b1-health-words-q3", kind: "fix", instr: FIX,
        sentence: "I want to cut down of sugar this winter.", at: 3, answer: ["on"],
        hint: { en: "cut down + which preposition?", ru: "cut down + какой предлог?", uz: "cut down + qaysi predlog?" },
        why: { en: "cut down on + noun.", ru: "cut down on + существительное.", uz: "cut down on + ot." },
      },
      {
        id: "b1-health-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "A cough and a temperature are two ___ of flu.",
        options: ["symptoms", "treatments", "check-ups", "lifestyles"], answer: 0,
        hint: { en: "Signs that show you are ill.", ru: "Признаки того, что вы больны.", uz: "Kasal ekaningizni ko‘rsatuvchi belgilar." },
        why: { en: "symptom = a sign of an illness.", ru: "symptom — признак болезни.", uz: "symptom — kasallik belgisi." },
      },
      {
        id: "b1-health-words-q5", kind: "order", instr: ORDER,
        words: ["Good", "nutrition", "keeps", "children", "healthy."],
        extra: ["healthful"],
        tr: { ru: "Хорошее питание сохраняет детей здоровыми.", uz: "Yaxshi ovqatlanish bolalarni sog‘lom saqlaydi." },
        hint: { en: "keep + object + adjective. One word is extra.", ru: "keep + дополнение + прилагательное. Одно слово лишнее.", uz: "keep + to‘ldiruvchi + sifat. Bitta so‘z ortiqcha." },
        why: { en: "healthy, not healthful, is the normal adjective.", ru: "Обычное прилагательное — healthy, а не healthful.", uz: "Odatiy sifat — healthy, healthful emas." },
      },
    ],
  },
  {
    id: "b1-fitness", level: "b1", unit: "b1-u15", title: "Fitness and sport",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to talk about exercise and sport with words like work out, warm up, stretch, strength and stamina, choose between do, go and play with sport names, describe injuries, and say how you want to get fit.",
      ru: "Вы научитесь говорить о тренировках и спорте словами work out, warm up, stretch, strength, stamina, выбирать между do, go и play с названиями видов спорта, рассказывать о травмах и говорить, как хотите привести себя в форму.",
      uz: "Siz work out, warm up, stretch, strength, stamina kabi so‘zlar bilan mashq va sport haqida gapirishni, sport turlari bilan do, go va play orasidan to‘g‘risini tanlashni, jarohatlarni tasvirlashni va qanday chiniqmoqchi ekaningizni aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A training session: warm up, work out, stretch", ru: "Тренировка: warm up, work out, stretch", uz: "Mashg‘ulot: warm up, work out, stretch" },
        body: {
          en: "A good session has three parts. First you warm up for five or ten minutes (walk fast, move your arms) so that your muscles are ready. Then you work out: you train, you run, you lift weights. At the end you cool down and stretch — you pull your muscles gently so that they stay long and flexible. Note the grammar: work out is two words as a verb (I work out every day), but a workout is one word as a noun (a hard workout). Work out has no object: we never say «I work out my body». Training builds two different things: strength (how heavy a thing you can lift) and stamina or endurance (how long you can keep going).",
          ru: "Хорошая тренировка состоит из трёх частей. Сначала вы warm up (разминаетесь) пять-десять минут (быстро идёте, двигаете руками), чтобы мышцы были готовы. Потом вы work out: тренируетесь, бегаете, поднимаете вес. В конце вы cool down (успокаиваете пульс) и stretch (тянетесь), чтобы мышцы оставались гибкими. Обратите внимание на грамматику: work out — два слова как глагол (I work out every day), а a workout — одно слово как существительное (a hard workout). У work out нет дополнения: нельзя сказать «I work out my body». Тренировки развивают две разные вещи: strength (силу — какой вес вы поднимете) и stamina или endurance (выносливость — как долго вы продержитесь).",
          uz: "Yaxshi mashg‘ulot uch qismdan iborat. Avval besh-o‘n daqiqa warm up qilasiz (tez yurasiz, qo‘llaringizni harakatlantirasiz), mushaklaringiz tayyor bo‘lishi uchun. Keyin work out qilasiz: mashq qilasiz, yugurasiz, tosh ko‘tarasiz. Oxirida cool down qilib, stretch qilasiz — mushaklar cho‘ziluvchan qolishi uchun ularni asta tortasiz. Grammatikaga e’tibor bering: work out fe’l sifatida ikki so‘z (I work out every day), a workout esa ot sifatida bitta so‘z (a hard workout). work out ga to‘ldiruvchi qo‘shilmaydi: «I work out my body» deyilmaydi. Mashq ikki xil narsani rivojlantiradi: strength (kuch — qancha og‘irlikni ko‘tara olasiz) va stamina yoki endurance (chidam — qancha vaqt davom eta olasiz).",
        },
        rules: [
          {
            en: "warm up (before) → work out (train) → cool down and stretch (after)",
            ru: "warm up (до) → work out (тренироваться) → cool down and stretch (после)",
            uz: "warm up (oldin) → work out (mashq qilmoq) → cool down va stretch (keyin)",
          },
          {
            en: "verb: work out, warm up, cool down (two words) · noun: a workout, a warm-up, a cool-down",
            ru: "глагол: work out, warm up, cool down (два слова) · существительное: a workout, a warm-up, a cool-down",
            uz: "fe’l: work out, warm up, cool down (ikki so‘z) · ot: a workout, a warm-up, a cool-down",
          },
          {
            en: "strength = how strong you are (strong → strength) · stamina / endurance = how long you can keep going",
            ru: "strength — сила (strong → strength) · stamina / endurance — выносливость",
            uz: "strength — kuch (strong → strength) · stamina / endurance — chidam",
          },
          {
            en: "Don't say «I work out my body» or «I make a workout». Say I work out or I do a workout.",
            ru: "Не говорите «I work out my body» или «I make a workout». Говорите I work out или I do a workout.",
            uz: "«I work out my body» yoki «I make a workout» demang. I work out yoki I do a workout deng.",
          },
        ],
        pattern: "warm up → work out → cool down → stretch",
      },
      {
        t: "explain",
        head: { en: "do, go or play? (and never «make sport»)", ru: "do, go или play? (и никогда «make sport»)", uz: "do, go yoki play? (va hech qachon «make sport» emas)" },
        body: {
          en: "English uses three different verbs with sports, and there is a simple logic. Use play with ball games and games with an opponent: play football, play tennis, play chess. Use go with activities that end in -ing, because you go somewhere to do them: go swimming, go running, go cycling, go skiing. Use do with most other activities, especially individual ones and martial arts: do yoga, do karate, do athletics, do exercise. The general words are also fixed: do sport (British) or play sport, and do exercise. The verb make is never used here: «make sport» and «make exercise» are two of the commonest mistakes of Russian and Uzbek speakers.",
          ru: "В английском с видами спорта используются три разных глагола, и в этом есть логика. Play — с играми с мячом и с соперником: play football, play tennis, play chess. Go — с занятиями на -ing, потому что вы куда-то идёте: go swimming, go running, go cycling, go skiing. Do — с большинством остальных занятий, особенно индивидуальных и с единоборствами: do yoga, do karate, do athletics, do exercise. Общие выражения тоже устойчивы: do sport (брит.) или play sport и do exercise. Глагол make здесь не используется никогда: «make sport» и «make exercise» — две самые частые ошибки русско- и узбекоязычных.",
          uz: "Ingliz tilida sport turlari bilan uchta turli fe’l ishlatiladi va bunda mantiq bor. Play — to‘p o‘yinlari va raqibli o‘yinlar bilan: play football, play tennis, play chess. Go — -ing bilan tugaydigan mashg‘ulotlar bilan, chunki ular uchun biror joyga borasiz: go swimming, go running, go cycling, go skiing. Do — qolgan ko‘p mashg‘ulotlar, ayniqsa yakka turlar va kurash turlari bilan: do yoga, do karate, do athletics, do exercise. Umumiy iboralar ham turg‘un: do sport (britancha) yoki play sport va do exercise. make fe’li bu yerda hech qachon ishlatilmaydi: «make sport» va «make exercise» — rus va o‘zbek tilida so‘zlashuvchilarning eng ko‘p xatolari.",
        },
        rules: [
          {
            en: "play + football, basketball, volleyball, tennis, chess (games with an opponent)",
            ru: "play + football, basketball, volleyball, tennis, chess (игры с соперником)",
            uz: "play + football, basketball, volleyball, tennis, chess (raqibli o‘yinlar)",
          },
          {
            en: "go + swimming, running, cycling, skiing, climbing (-ing activities)",
            ru: "go + swimming, running, cycling, skiing, climbing (занятия на -ing)",
            uz: "go + swimming, running, cycling, skiing, climbing (-ing mashg‘ulotlari)",
          },
          {
            en: "do + yoga, karate, athletics, gymnastics, exercise · but go TO the gym (with the)",
            ru: "do + yoga, karate, athletics, gymnastics, exercise · но go TO the gym (с артиклем the)",
            uz: "do + yoga, karate, athletics, gymnastics, exercise · lekin go TO the gym (the bilan)",
          },
          {
            en: "take up a sport = start it · give up a sport = stop it · get fit · keep fit · a personal best (your own record)",
            ru: "take up a sport — начать заниматься · give up a sport — бросить · get fit — привести себя в форму · keep fit — поддерживать форму · a personal best — личный рекорд",
            uz: "take up a sport — shug‘ullana boshlamoq · give up a sport — tashlamoq · get fit — chiniqmoq · keep fit — formani saqlamoq · a personal best — shaxsiy rekord",
          },
        ],
        pattern: "play football · go swimming · do yoga · do sport · NOT make sport",
      },
      {
        t: "explain",
        head: { en: "Coach, trainer and injuries", ru: "Coach, trainer и травмы", uz: "Coach, trainer va jarohatlar" },
        body: {
          en: "A coach trains a team or an athlete and decides the tactics: a football coach, a swimming coach. A personal trainer works with one person in a gym and plans their exercises. Careful: in British English trainers (plural) also means sports shoes. If something goes wrong, you get an injury (noun), you are injured (adjective) or you hurt your knee (verb + body part). A common small problem is to pull a muscle. Note that injury is used for sport and accidents, while illness is used for being ill: a knee injury, but a serious illness.",
          ru: "Coach тренирует команду или спортсмена и выбирает тактику: a football coach, a swimming coach. A personal trainer работает с одним человеком в зале и составляет ему программу. Осторожно: в британском английском trainers (мн. ч.) — ещё и кроссовки. Если что-то пошло не так, вы получаете an injury (травму, существительное), вы injured (травмированы, прилагательное) или вы hurt your knee (глагол + часть тела). Частая небольшая проблема — pull a muscle (потянуть мышцу). Обратите внимание: injury — о спорте и несчастных случаях, а illness — о болезни: a knee injury, но a serious illness.",
          uz: "Coach jamoa yoki sportchini mashq qildiradi va taktikani belgilaydi: a football coach, a swimming coach. A personal trainer zalda bitta odam bilan ishlaydi va unga mashq rejasini tuzadi. Ehtiyot bo‘ling: britancha inglizchada trainers (ko‘plik) krossovka ham degani. Biror narsa noto‘g‘ri ketsa, siz an injury (jarohat, ot) olasiz, injured (jarohatlangan, sifat) bo‘lasiz yoki hurt your knee (fe’l + tana qismi) qilasiz. Ko‘p uchraydigan kichik muammo — pull a muscle (mushakni tortib yubormoq). E’tibor bering: injury sport va baxtsiz hodisalar haqida, illness esa kasallik haqida: a knee injury, lekin a serious illness.",
        },
        rules: [
          {
            en: "a coach trains a team · a personal trainer plans your exercises · trainers (BrE) = sports shoes",
            ru: "a coach тренирует команду · a personal trainer составляет вам программу · trainers (брит.) — кроссовки",
            uz: "a coach jamoani mashq qildiradi · a personal trainer sizga mashq rejasini tuzadi · trainers (brit.) — krossovka",
          },
          {
            en: "get / have an injury · be injured · hurt your knee · pull a muscle · be out for three weeks",
            ru: "get / have an injury (получить травму) · be injured (быть травмированным) · hurt your knee (повредить колено) · pull a muscle (потянуть мышцу) · be out for three weeks (выбыть на три недели)",
            uz: "get / have an injury (jarohat olmoq) · be injured (jarohatlanmoq) · hurt your knee (tizzangni og‘ritmoq) · pull a muscle (mushakni tortib yubormoq) · be out for three weeks (uch haftaga o‘yindan chiqmoq)",
          },
          {
            en: "a gym membership = the money you pay to use a gym: join a gym, cancel your membership",
            ru: "a gym membership — абонемент в зал: join a gym (записаться), cancel your membership (отменить абонемент)",
            uz: "a gym membership — sport zaliga abonement: join a gym (a’zo bo‘lmoq), cancel your membership (abonementni bekor qilmoq)",
          },
        ],
        pattern: "coach (team) · trainer (one person) · injury → be out for …",
      },
      {
        t: "examples",
        items: [
          { en: "I work out at a small gym near my flat three times a week.", tr: { ru: "Я тренируюсь в маленьком зале рядом с домом три раза в неделю.", uz: "Haftasiga uch marta uyim yonidagi kichik zalda mashq qilaman." }, hl: "work out" },
          {
            en: "Always warm up for ten minutes before you run.", tr: { ru: "Всегда разминайтесь десять минут, прежде чем бежать.", uz: "Yugurishdan oldin har doim o‘n daqiqa qizdiruv mashqlarini bajaring." }, hl: "warm up",
            note: {
              en: "warm up is two words as a verb; the noun is a warm-up: a short warm-up.",
              ru: "warm up как глагол — два слова; существительное — a warm-up: a short warm-up.",
              uz: "warm up fe’l sifatida ikki so‘z; ot esa a warm-up: a short warm-up.",
            },
          },
          { en: "My coach makes us stretch for five minutes after every session.", tr: { ru: "Тренер заставляет нас тянуться пять минут после каждой тренировки.", uz: "Murabbiyimiz har mashg‘ulotdan keyin besh daqiqa cho‘zilishga majbur qiladi." }, hl: "stretch" },
          { en: "Swimming builds stamina, and lifting weights builds strength.", tr: { ru: "Плавание развивает выносливость, а поднятие тяжестей — силу.", uz: "Suzish chidamni, tosh ko‘tarish esa kuchni rivojlantiradi." }, hl: "strength" },
          { en: "His endurance improved a lot after six months of running.", tr: { ru: "Его выносливость сильно улучшилась после полугода бега.", uz: "Olti oy yugurgandan keyin uning chidami ancha yaxshilandi." }, hl: "endurance" },
          {
            en: "Madina does yoga on Tuesdays and plays volleyball at the weekend.", tr: { ru: "Мадина занимается йогой по вторникам, а в выходные играет в волейбол.", uz: "Madina seshanba kunlari yoga bilan shug‘ullanadi, dam olish kunlari esa voleybol o‘ynaydi." }, hl: "does yoga",
            note: {
              en: "do yoga (individual activity), play volleyball (team ball game).",
              ru: "do yoga (индивидуальное занятие), play volleyball (командная игра с мячом).",
              uz: "do yoga (yakka mashg‘ulot), play volleyball (jamoaviy to‘p o‘yini).",
            },
          },
          { en: "I go cycling along the canal every Sunday morning.", tr: { ru: "Каждое воскресное утро я катаюсь на велосипеде вдоль канала.", uz: "Har yakshanba ertalab kanal bo‘ylab velosipedda yuraman." }, hl: "go cycling" },
          { en: "Timur took up boxing last autumn and really enjoys it.", tr: { ru: "Тимур начал заниматься боксом прошлой осенью, и ему очень нравится.", uz: "Temur o‘tgan kuzda boks bilan shug‘ullana boshladi va bu unga juda yoqadi." }, hl: "took up" },
          { en: "She ran ten kilometres in fifty-two minutes, which is a personal best.", tr: { ru: "Она пробежала десять километров за пятьдесят две минуты — это личный рекорд.", uz: "U o‘n kilometrni ellik ikki daqiqada yugurdi — bu shaxsiy rekord." }, hl: "a personal best" },
          { en: "My gym membership costs about the same as two cinema tickets a month.", tr: { ru: "Мой абонемент в зал стоит примерно как два билета в кино в месяц.", uz: "Sport zali abonementim oyiga ikkita kino chiptasi narxida." }, hl: "gym membership" },
          { en: "He got a knee injury in the first match and was out for a month.", tr: { ru: "Он получил травму колена в первом матче и выбыл на месяц.", uz: "U birinchi o‘yinda tizzasini jarohatladi va bir oyga o‘yindan chiqdi." }, hl: "injury" },
          { en: "I started running because I wanted to get fit before the summer.", tr: { ru: "Я начал бегать, потому что хотел привести себя в форму до лета.", uz: "Yozdan oldin chiniqmoqchi bo‘lganim uchun yugura boshladim." }, hl: "get fit" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "work out", ipa: "/ˌwɜːk ˈaʊt/", pos: "phrasal verb",
            def: { en: "to do physical exercise, usually in a gym", ru: "заниматься физическими упражнениями, обычно в зале", uz: "odatda sport zalida jismoniy mashq qilmoq" },
            tr: { ru: "тренироваться", uz: "mashq qilmoq" },
            ex: "I work out before work, at half past six.", exTr: { ru: "Я тренируюсь до работы, в половине седьмого.", uz: "Ishdan oldin, oltiyu o‘ttizda mashq qilaman." },
          },
          {
            w: "warm up", ipa: "/ˌwɔːm ˈʌp/", pos: "phrasal verb",
            def: { en: "to do gentle exercise to get your body ready for training", ru: "делать лёгкие упражнения, чтобы подготовить тело к тренировке; разминаться", uz: "tanani mashqqa tayyorlash uchun yengil harakatlar qilmoq; qizdirmoq" },
            tr: { ru: "разминаться", uz: "qizdiruv qilmoq" },
            ex: "The team warms up for fifteen minutes before a match.", exTr: { ru: "Команда разминается пятнадцать минут перед матчем.", uz: "Jamoa o‘yindan oldin o‘n besh daqiqa qizdiruv qiladi." },
          },
          {
            w: "stretch", ipa: "/stretʃ/", pos: "verb",
            def: { en: "to pull your arms, legs or back gently so your muscles stay flexible", ru: "мягко тянуть руки, ноги или спину, чтобы мышцы оставались гибкими", uz: "mushaklar cho‘ziluvchan qolishi uchun qo‘l, oyoq yoki belni asta tortmoq" },
            tr: { ru: "тянуться", uz: "cho‘zilmoq" },
            ex: "Stretch for a few minutes when you finish.", exTr: { ru: "Потянитесь несколько минут, когда закончите.", uz: "Tugatganingizda bir necha daqiqa cho‘zilib oling." },
          },
          {
            w: "cool down", ipa: "/ˌkuːl ˈdaʊn/", pos: "phrasal verb",
            def: { en: "to slow down at the end of exercise so your body returns to normal", ru: "снижать нагрузку в конце тренировки, чтобы организм вернулся в норму", uz: "mashq oxirida tanani odatdagi holatiga qaytarish uchun sur’atni pasaytirmoq" },
            tr: { ru: "восстанавливаться после нагрузки", uz: "sovitish mashqlarini qilmoq" },
            ex: "Walk slowly for five minutes to cool down.", exTr: { ru: "Походите медленно пять минут, чтобы восстановиться.", uz: "Sovish uchun besh daqiqa sekin yuring." },
          },
          {
            w: "strength", ipa: "/streŋθ/", pos: "noun (uncountable)",
            def: { en: "how strong you are; the power of your muscles", ru: "то, насколько вы сильны; сила мышц", uz: "qanchalik kuchli ekaningiz; mushaklar kuchi" },
            tr: { ru: "сила", uz: "kuch" },
            ex: "Press-ups are good for upper body strength.", exTr: { ru: "Отжимания хороши для силы верхней части тела.", uz: "Qo‘lda turib bukilish tananing yuqori qismi kuchi uchun foydali." },
          },
          {
            w: "stamina", ipa: "/ˈstæm.ɪ.nə/", pos: "noun (uncountable)",
            def: { en: "the energy to keep doing something physical for a long time", ru: "способность долго выдерживать физическую нагрузку; выносливость", uz: "jismoniy mashqni uzoq davom ettirish quvvati; chidam" },
            tr: { ru: "выносливость", uz: "chidam" },
            ex: "Footballers need a lot of stamina.", exTr: { ru: "Футболистам нужна большая выносливость.", uz: "Futbolchilarga katta chidam kerak." },
          },
          {
            w: "endurance", ipa: "/ɪnˈdjʊə.rəns/", pos: "noun (uncountable)",
            def: { en: "the ability to continue a hard activity for a very long time", ru: "способность очень долго продолжать тяжёлое занятие", uz: "og‘ir mashg‘ulotni juda uzoq davom ettira olish qobiliyati" },
            tr: { ru: "выносливость", uz: "bardosh" },
            ex: "A marathon is a test of endurance.", exTr: { ru: "Марафон — испытание на выносливость.", uz: "Marafon — bardosh sinovi." },
          },
          {
            w: "gym membership", ipa: "/ˈdʒɪm ˌmem.bə.ʃɪp/", pos: "noun",
            def: { en: "the money you pay so that you can use a gym", ru: "плата за возможность пользоваться спортзалом; абонемент", uz: "sport zalidan foydalanish uchun to‘lanadigan pul; abonement" },
            tr: { ru: "абонемент в зал", uz: "zal abonementi" },
            ex: "My gym membership runs out in June.", exTr: { ru: "Мой абонемент заканчивается в июне.", uz: "Zal abonementim iyunda tugaydi." },
          },
          {
            w: "coach", ipa: "/kəʊtʃ/", pos: "noun",
            def: { en: "a person who trains a team or an athlete and chooses the tactics", ru: "человек, который тренирует команду или спортсмена и выбирает тактику", uz: "jamoa yoki sportchini mashq qildiradigan va taktikani tanlaydigan odam" },
            tr: { ru: "тренер (команды)", uz: "murabbiy" },
            ex: "Our coach never lets us train without a warm-up.", exTr: { ru: "Наш тренер никогда не разрешает тренироваться без разминки.", uz: "Murabbiyimiz qizdiruvsiz mashq qilishga hech qachon ruxsat bermaydi." },
          },
          {
            w: "trainer", ipa: "/ˈtreɪ.nər/", pos: "noun",
            def: { en: "a person who plans and watches one person's exercises in a gym", ru: "человек, который составляет программу и следит за занятиями одного человека в зале", uz: "zalda bir odamning mashqlarini rejalashtiradigan va kuzatadigan kishi" },
            tr: { ru: "персональный тренер", uz: "trener" },
            ex: "A trainer showed me how to lift the bar safely.", exTr: { ru: "Тренер показал мне, как безопасно поднимать штангу.", uz: "Trener menga shtangani xavfsiz ko‘tarishni ko‘rsatdi." },
          },
          {
            w: "injury", ipa: "/ˈɪn.dʒər.i/", pos: "noun",
            def: { en: "damage to your body from sport or an accident", ru: "повреждение тела из-за спорта или несчастного случая; травма", uz: "sport yoki baxtsiz hodisa tufayli tanaga yetgan shikast; jarohat" },
            tr: { ru: "травма", uz: "jarohat" },
            ex: "A shoulder injury kept him out of the team.", exTr: { ru: "Травма плеча не позволила ему играть за команду.", uz: "Yelka jarohati uni jamoadan chetda qoldirdi." },
          },
          {
            w: "get fit", ipa: "/ˌɡet ˈfɪt/", pos: "phrase",
            def: { en: "to become strong and healthy by exercising", ru: "стать сильным и здоровым благодаря тренировкам; привести себя в форму", uz: "mashq qilib kuchli va sog‘lom bo‘lmoq; chiniqmoq" },
            tr: { ru: "привести себя в форму", uz: "chiniqmoq" },
            ex: "I joined the club to get fit, not to win medals.", exTr: { ru: "Я записался в клуб, чтобы привести себя в форму, а не выигрывать медали.", uz: "Klubga medal yutish uchun emas, chiniqish uchun yozildim." },
          },
          {
            w: "take up", ipa: "/ˌteɪk ˈʌp/", pos: "phrasal verb",
            def: { en: "to start a new sport, hobby or activity", ru: "начать заниматься новым видом спорта, хобби или делом", uz: "yangi sport turi, mashg‘ulot yoki ish bilan shug‘ullana boshlamoq" },
            tr: { ru: "начать заниматься", uz: "shug‘ullana boshlamoq" },
            ex: "She took up running after her thirtieth birthday.", exTr: { ru: "Она начала бегать после тридцатилетия.", uz: "U o‘ttiz yoshdan keyin yugurishni boshladi." },
          },
          {
            w: "personal best", ipa: "/ˌpɜː.sən.əl ˈbest/", pos: "noun",
            def: { en: "your own best result in a sport, even if other people are faster", ru: "ваш лучший личный результат, даже если другие быстрее; личный рекорд", uz: "boshqalar tezroq bo‘lsa ham, o‘zingizning eng yaxshi natijangiz; shaxsiy rekord" },
            tr: { ru: "личный рекорд", uz: "shaxsiy rekord" },
            ex: "Twenty-six minutes for five kilometres is my personal best.", exTr: { ru: "Двадцать шесть минут на пять километров — мой личный рекорд.", uz: "Besh kilometrga yigirma olti daqiqa — mening shaxsiy rekordim." },
          },
        ],
      },
      {
        t: "reading",
        title: "Three months at the gym",
        text: "Last January, Aziz Rahimov decided to get fit. He was twenty-four, he worked in an office in Tashkent, and he could not run for more than two minutes without stopping.\n\nIn his first week he bought a gym membership and went every single evening. He lifted heavy weights, he ran fast, and he never warmed up properly. On the ninth day he hurt his shoulder and could not train for three weeks.\n\n“That injury taught me everything,” he says now. “I thought fitness was about working hard. In fact it is about working regularly.”\n\nWhen he came back, he changed his plan. A trainer at the gym showed him how to warm up for ten minutes, how to stretch after every session, and how to cool down slowly instead of stopping suddenly. Aziz decided to work out three times a week instead of seven, and to go swimming on Saturdays.\n\nThe results were slow but real. After three months his strength had improved: he could do twenty press-ups instead of five. His stamina was better too. In April he ran five kilometres in the park near his flat without stopping once, which was a personal best.\n\nHis advice to other beginners is simple. Start with two or three sessions a week, not seven. Always warm up, even when you are in a hurry. Choose something you enjoy, because nobody keeps a habit they hate. And remember that a gym membership is not the only answer: walking, cycling and playing football with friends cost nothing at all.",
        tr: {
          ru: "В прошлом январе Азиз Рахимов решил привести себя в форму. Ему было двадцать четыре, он работал в офисе в Ташкенте и не мог пробежать без остановки больше двух минут.\n\nВ первую неделю он купил абонемент в зал и ходил туда каждый вечер. Он поднимал тяжёлый вес, быстро бегал и никогда толком не разминался. На девятый день он повредил плечо и три недели не мог тренироваться.\n\n«Эта травма научила меня всему, — говорит он теперь. — Я думал, что фитнес — это тяжело работать. На самом деле это работать регулярно».\n\nКогда он вернулся, он изменил план. Тренер в зале показал ему, как разминаться десять минут, как тянуться после каждой тренировки и как постепенно восстанавливаться, а не останавливаться резко. Азиз решил тренироваться три раза в неделю вместо семи, а по субботам плавать.\n\nРезультаты были медленными, но настоящими. Через три месяца его сила выросла: он делал двадцать отжиманий вместо пяти. Выносливость тоже стала лучше. В апреле он пробежал пять километров в парке рядом с домом, ни разу не остановившись, — это был личный рекорд.\n\nЕго совет новичкам прост. Начинайте с двух-трёх тренировок в неделю, а не с семи. Всегда разминайтесь, даже если спешите. Выбирайте то, что нравится, потому что никто не сохраняет привычку, которую ненавидит. И помните, что абонемент — не единственный выход: ходьба, велосипед и футбол с друзьями не стоят ничего.",
          uz: "O‘tgan yanvarda Aziz Rahimov chiniqishga qaror qildi. U yigirma to‘rt yoshda edi, Toshkentdagi ofisda ishlardi va to‘xtamasdan ikki daqiqadan ko‘p yugura olmasdi.\n\nBirinchi haftada u zal abonementi sotib oldi va har kuni kechqurun bordi. Og‘ir tosh ko‘tardi, tez yugurdi va hech qachon durustroq qizdiruv qilmadi. To‘qqizinchi kuni yelkasini og‘ritib oldi va uch hafta mashq qila olmadi.\n\n“O‘sha jarohat menga hammasini o‘rgatdi, — deydi u hozir. — Men fitnes qattiq ishlash deb o‘ylagandim. Aslida u muntazam ishlash ekan”.\n\nQaytib kelganida rejasini o‘zgartirdi. Zaldagi trener unga o‘n daqiqa qanday qizdiruv qilishni, har mashg‘ulotdan keyin qanday cho‘zilishni va birdan to‘xtash o‘rniga asta soviyishni ko‘rsatdi. Aziz haftasiga yetti emas, uch marta mashq qilishga va shanba kunlari suzishga qaror qildi.\n\nNatijalar sekin, lekin haqiqiy bo‘ldi. Uch oydan keyin kuchi oshdi: beshta emas, yigirmata bukilish bajara oldi. Chidami ham yaxshilandi. Aprelda u uyi yonidagi bog‘da besh kilometrni bir marta ham to‘xtamasdan yugurdi — bu shaxsiy rekord edi.\n\nUning yangi boshlovchilarga maslahati oddiy. Haftasiga yetti emas, ikki-uch mashg‘ulotdan boshlang. Shoshayotgan bo‘lsangiz ham, doim qizdiruv qiling. O‘zingizga yoqadigan narsani tanlang, chunki hech kim yomon ko‘rgan odatini saqlab qolmaydi. Va esda tuting: abonement yagona yo‘l emas — yurish, velosiped va do‘stlar bilan futbol butunlay bepul.",
        },
        note: {
          en: "Aziz Rahimov is an invented character written for this lesson.",
          ru: "Азиз Рахимов — вымышленный персонаж, придуманный для этого урока.",
          uz: "Aziz Rahimov — bu dars uchun o‘ylab topilgan qahramon.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I make sport three times a week.", right: "I do sport three times a week.",
            why: {
              en: "English never uses make with sport or exercise. Say do sport, play sport, do exercise. Russian «заниматься спортом» and Uzbek «sport bilan shug‘ullanmoq» are the reason for this mistake.",
              ru: "С sport и exercise в английском никогда не используется make. Говорите do sport, play sport, do exercise. Ошибка идёт от «заниматься спортом».",
              uz: "Ingliz tilida sport va exercise bilan make ishlatilmaydi. do sport, play sport, do exercise deng. Xato «sport bilan shug‘ullanmoq» dan kelib chiqadi.",
            },
          },
          {
            wrong: "She plays yoga on Mondays.", right: "She does yoga on Mondays.",
            why: {
              en: "play is only for games with an opponent. Yoga, karate and athletics take do.",
              ru: "play — только для игр с соперником. С yoga, karate, athletics используется do.",
              uz: "play faqat raqibli o‘yinlar uchun. yoga, karate, athletics bilan do ishlatiladi.",
            },
          },
          {
            wrong: "I go to gym after work.", right: "I go to the gym after work.",
            why: {
              en: "gym needs the: go to the gym. Compare go to school / go to work, which have no article.",
              ru: "Со словом gym нужен артикль the: go to the gym. Сравните go to school / go to work — там артикля нет.",
              uz: "gym bilan the kerak: go to the gym. Taqqoslang: go to school / go to work — u yerda artikl yo‘q.",
            },
          },
          {
            wrong: "I took up to run last spring.", right: "I took up running last spring.",
            why: {
              en: "take up is followed by the -ing form: take up running, take up swimming, take up boxing.",
              ru: "После take up идёт форма -ing: take up running, take up swimming, take up boxing.",
              uz: "take up dan keyin -ing shakli keladi: take up running, take up swimming, take up boxing.",
            },
          },
          {
            wrong: "I work out my body every morning.", right: "I work out every morning.",
            why: {
              en: "work out has no object. Say I work out, or I train my legs / I do a workout.",
              ru: "У work out нет дополнения. Говорите I work out или I train my legs / I do a workout.",
              uz: "work out ga to‘ldiruvchi qo‘shilmaydi. I work out yoki I train my legs / I do a workout deng.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e1", kind: "match",
          instr: { en: "Match the words with their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "warm up", m: { en: "get your body ready before training", ru: "подготовить тело перед тренировкой", uz: "mashqdan oldin tanani tayyorlamoq" } },
            { en: "stretch", m: { en: "pull your muscles gently to stay flexible", ru: "мягко тянуть мышцы, чтобы сохранять гибкость", uz: "cho‘ziluvchan bo‘lish uchun mushaklarni asta tortmoq" } },
            { en: "strength", m: { en: "how much your muscles can lift", ru: "сколько могут поднять ваши мышцы", uz: "mushaklaringiz qancha ko‘tara olishi" } },
            { en: "stamina", m: { en: "how long you can keep going", ru: "как долго вы можете продолжать", uz: "qancha vaqt davom eta olishingiz" } },
            { en: "injury", m: { en: "damage to your body from sport", ru: "повреждение тела из-за спорта", uz: "sport tufayli tanaga yetgan shikast" } },
            { en: "personal best", m: { en: "your own best result so far", ru: "ваш лучший собственный результат", uz: "o‘zingizning hozirgacha eng yaxshi natijangiz" } },
          ],
          hint: { en: "Two of them are about the body's power and energy.", ru: "Два из них — о силе и энергии тела.", uz: "Ulardan ikkitasi tananing kuchi va quvvati haqida." },
          why: { en: "These words appear in every gym and every sports report.", ru: "Эти слова встречаются в любом зале и в любом спортивном репортаже.", uz: "Bu so‘zlar har bir zalda va har bir sport reportajida uchraydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e2", kind: "mc", instr: CHOOSE,
          prompt: "My sister ___ karate twice a week.",
          options: ["does", "plays", "makes", "plays at"], answer: 0,
          wrong: {
            1: { en: "play is for games with an opponent: play football, play chess.", ru: "play — для игр с соперником: play football, play chess.", uz: "play raqibli o‘yinlar uchun: play football, play chess." },
            2: { en: "make is never used with sports in English.", ru: "make со спортом в английском не используется никогда.", uz: "Ingliz tilida make sport bilan hech qachon ishlatilmaydi." },
          },
          hint: { en: "Martial arts take one special verb.", ru: "С единоборствами идёт один особый глагол.", uz: "Kurash turlari bilan bitta maxsus fe’l keladi." },
          why: { en: "do karate, do yoga, do athletics, do exercise.", ru: "do karate, do yoga, do athletics, do exercise.", uz: "do karate, do yoga, do athletics, do exercise." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e3", kind: "mc", instr: CHOOSE,
          prompt: "Every Saturday morning we ___ in the mountains above the city.",
          options: ["go climbing", "do climbing", "play climbing", "make climbing"], answer: 0,
          hint: { en: "Activities that end in -ing usually take one verb.", ru: "С занятиями на -ing обычно идёт один глагол.", uz: "-ing bilan tugaydigan mashg‘ulotlar bilan odatda bitta fe’l keladi." },
          why: { en: "go + -ing: go climbing, go swimming, go cycling.", ru: "go + -ing: go climbing, go swimming, go cycling.", uz: "go + -ing: go climbing, go swimming, go cycling." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e4", kind: "mc", instr: CHOOSE,
          prompt: "Aziz hurt his shoulder because he…",
          options: ["didn't warm up properly.", "swam on Saturdays.", "had no gym membership.", "did only twenty press-ups."], answer: 0,
          hint: { en: "Look at the second paragraph of the text.", ru: "Посмотрите второй абзац текста.", uz: "Matnning ikkinchi xatboshisiga qarang." },
          why: { en: "“He lifted heavy weights, he ran fast, and he never warmed up properly.”", ru: "«Он поднимал тяжёлый вес, быстро бегал и никогда толком не разминался».", uz: "«Og‘ir tosh ko‘tardi, tez yugurdi va hech qachon durustroq qizdiruv qilmadi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which things did the trainer teach Aziz to do?",
          options: [
            "Warm up for ten minutes.",
            "Stretch after every session.",
            "Cool down slowly.",
            "Train every single evening.",
            "Lift the heaviest weights in the gym.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Three things come from the trainer; two come from Aziz's first, bad week.", ru: "Три вещи — от тренера, две — из первой, неудачной недели Азиза.", uz: "Uchtasi trenerdan, ikkitasi Azizning birinchi, muvaffaqiyatsiz haftasidan." },
          why: {
            en: "The trainer showed him how to warm up, how to stretch and how to cool down. Training every evening and lifting heavy weights caused his injury.",
            ru: "Тренер показал, как разминаться, тянуться и восстанавливаться. Тренировки каждый вечер и тяжёлый вес привели к травме.",
            uz: "Trener qizdiruv, cho‘zilish va sovish mashqlarini ko‘rsatdi. Har kecha mashq qilish va og‘ir tosh ko‘tarish jarohatga olib keldi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Never run without a warm-___: your muscles need a few minutes to get ready.",
          answer: ["up"],
          tr: { ru: "Никогда не бегайте без разминки: мышцам нужно несколько минут, чтобы подготовиться.", uz: "Hech qachon qizdiruvsiz yugurmang: mushaklaringizga tayyorlanish uchun bir necha daqiqa kerak." },
          hint: { en: "The noun from the verb warm ___.", ru: "Существительное от глагола warm ___.", uz: "warm ___ fe’lidan yasalgan ot." },
          why: { en: "a warm-up (noun, with a hyphen) ← to warm up (verb, two words).", ru: "a warm-up (существительное, через дефис) ← to warm up (глагол, два слова).", uz: "a warm-up (ot, defis bilan) ← to warm up (fe’l, ikki so‘z)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Marathon runners need enormous ___, because the race lasts for hours.",
          answer: ["stamina", "endurance"],
          tr: { ru: "Марафонцам нужна огромная выносливость, потому что забег длится часами.", uz: "Marafonchilarga ulkan chidam kerak, chunki poyga soatlab davom etadi." },
          hint: { en: "Not power, but the ability to keep going.", ru: "Не сила, а способность долго продолжать.", uz: "Kuch emas, uzoq davom eta olish qobiliyati." },
          why: { en: "stamina / endurance = keeping going. strength = lifting heavy things.", ru: "stamina / endurance — продолжать долго. strength — поднимать тяжёлое.", uz: "stamina / endurance — uzoq davom etish. strength — og‘ir narsa ko‘tarish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e8", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Olga took ___ boxing last year and now she trains four times a week.",
          answer: ["up"],
          tr: { ru: "Ольга начала заниматься боксом в прошлом году и теперь тренируется четыре раза в неделю.", uz: "Olga o‘tgan yili boks bilan shug‘ullana boshladi va hozir haftasiga to‘rt marta mashq qiladi." },
          hint: { en: "take ___ a sport = start it.", ru: "take ___ a sport — начать заниматься.", uz: "take ___ a sport — shug‘ullana boshlamoq." },
          why: { en: "take up + sport or + -ing: take up boxing, take up running.", ru: "take up + вид спорта или + -ing: take up boxing, take up running.", uz: "take up + sport turi yoki + -ing: take up boxing, take up running." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e9", kind: "match",
          instr: { en: "Match each activity with the correct verb.", ru: "Соедините занятие с правильным глаголом.", uz: "Har bir mashg‘ulotni to‘g‘ri fe’l bilan moslang." },
          pairs: [
            { en: "basketball", m: { en: "play basketball", ru: "play basketball", uz: "play basketball" } },
            { en: "swimming", m: { en: "go swimming", ru: "go swimming", uz: "go swimming" } },
            { en: "yoga", m: { en: "do yoga", ru: "do yoga", uz: "do yoga" } },
            { en: "cycling", m: { en: "go cycling", ru: "go cycling", uz: "go cycling" } },
            { en: "athletics", m: { en: "do athletics", ru: "do athletics", uz: "do athletics" } },
            { en: "chess", m: { en: "play chess", ru: "play chess", uz: "play chess" } },
          ],
          hint: { en: "Games with an opponent → play. Words ending in -ing → go. The rest → do.", ru: "Игры с соперником → play. Слова на -ing → go. Остальное → do.", uz: "Raqibli o‘yinlar → play. -ing bilan tugaganlar → go. Qolgani → do." },
          why: { en: "play football · go swimming · do yoga. make is never correct here.", ru: "play football · go swimming · do yoga. make здесь всегда неверно.", uz: "play football · go swimming · do yoga. make bu yerda hech qachon to‘g‘ri emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e10", kind: "fix", instr: FIX,
          sentence: "I make sport three times a week.", at: 1, answer: ["do", "play"],
          hint: { en: "Which verb goes with sport in English?", ru: "Какой глагол идёт со словом sport в английском?", uz: "Ingliz tilida sport bilan qaysi fe’l keladi?" },
          why: { en: "do sport (British) or play sport. Never «make sport».", ru: "do sport (брит.) или play sport. Никогда «make sport».", uz: "do sport (britancha) yoki play sport. «make sport» hech qachon." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e11", kind: "fix", instr: FIX,
          sentence: "She does football for the school team.", at: 1, answer: ["plays"],
          hint: { en: "Football is a ball game with an opponent.", ru: "Футбол — игра с мячом и соперником.", uz: "Futbol — raqib bilan o‘ynaladigan to‘p o‘yini." },
          why: { en: "play football, play volleyball, play tennis.", ru: "play football, play volleyball, play tennis.", uz: "play football, play volleyball, play tennis." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "long", "have", "you", "had", "your", "gym", "membership?"],
          tr: { ru: "Как давно у тебя абонемент в зал?", uz: "Zal abonementing qachondan beri bor?" },
          hint: { en: "How long + have + you + past participle…?", ru: "How long + have + you + причастие…?", uz: "How long + have + you + sifatdosh…?" },
          why: { en: "Present perfect for something that started in the past and continues now.", ru: "Present Perfect — для того, что началось в прошлом и продолжается.", uz: "Present Perfect — o‘tmishda boshlanib, hozir ham davom etayotgan narsa uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e13", kind: "order", instr: ORDER,
          words: ["A", "good", "warm-up", "prevents", "most", "injuries."],
          tr: { ru: "Хорошая разминка предотвращает большинство травм.", uz: "Yaxshi qizdiruv ko‘p jarohatlarning oldini oladi." },
          hint: { en: "Subject (three words) + verb + object (two words).", ru: "Подлежащее (три слова) + глагол + дополнение (два слова).", uz: "Ega (uchta so‘z) + fe’l + to‘ldiruvchi (ikkita so‘z)." },
          why: { en: "a warm-up is the noun form, so it takes the article a.", ru: "a warm-up — существительное, поэтому с артиклем a.", uz: "a warm-up — ot shakli, shuning uchun a artikli bilan keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e14", kind: "listen", instr: LISTEN,
          say: "I warm up for ten minutes, then I work out for about forty, and I always stretch at the end.",
          prompt: "What does the speaker always do at the end of a session?",
          options: ["Stretch.", "Warm up.", "Run fast.", "Lift heavy weights."], answer: 0,
          wrong: { 1: { en: "He warms up at the beginning, not at the end.", ru: "Он разминается в начале, а не в конце.", uz: "U boshida qizdiruv qiladi, oxirida emas." } },
          hint: { en: "Listen for at the end.", ru: "Слушайте at the end.", uz: "at the end ga quloq soling." },
          why: { en: "“…and I always stretch at the end.”", ru: "«…и в конце я всегда тянусь».", uz: "«…va oxirida har doim cho‘zilaman»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e15", kind: "listen", instr: LISTEN,
          say: "My coach says my stamina is fine, but I need more strength in my arms and shoulders.",
          prompt: "What does the coach want the speaker to improve?",
          options: ["The strength of his arms.", "His stamina.", "His personal best.", "His gym membership."], answer: 0,
          hint: { en: "Listen for but.", ru: "Слушайте слово but.", uz: "but so‘ziga quloq soling." },
          why: { en: "His stamina is already fine; the problem is strength.", ru: "С выносливостью всё хорошо; проблема в силе.", uz: "Chidami yaxshi; muammo kuchda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-fitness-e16", kind: "dict", instr: DICT,
          say: "I took up swimming last winter to get fit.",
          answer: ["I took up swimming last winter to get fit."],
          hint: { en: "Eight words. take up + -ing.", ru: "Восемь слов. take up + -ing.", uz: "Sakkizta so‘z. take up + -ing." },
          why: { en: "take up swimming = start swimming as a regular activity.", ru: "take up swimming — начать регулярно плавать.", uz: "take up swimming — muntazam suzishni boshlamoq." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Stress the verb in each sentence (DO yoga, GO swimming, PLAY volleyball).",
          ru: "Послушайте и повторите. Выделяйте ударением глагол в каждом предложении (DO yoga, GO swimming, PLAY volleyball).",
          uz: "Tinglang va takrorlang. Har bir gapdagi fe’lni urg‘u bilan ayting (DO yoga, GO swimming, PLAY volleyball).",
        },
        lines: [
          { voice: "m", text: "I work out at the gym three times a week.", tr: { ru: "Я тренируюсь в зале три раза в неделю.", uz: "Haftasiga uch marta zalda mashq qilaman." } },
          { voice: "f", text: "I always warm up before I run, and I stretch afterwards.", tr: { ru: "Я всегда разминаюсь перед бегом, а потом тянусь.", uz: "Yugurishdan oldin doim qizdiruv qilaman, keyin cho‘zilaman." } },
          { voice: "m2", text: "My brother plays volleyball for the university team.", tr: { ru: "Мой брат играет в волейбол за университетскую команду.", uz: "Akam universitet jamoasida voleybol o‘ynaydi." } },
          { voice: "f2", text: "I do yoga on Mondays and go swimming on Fridays.", tr: { ru: "По понедельникам я занимаюсь йогой, а по пятницам хожу плавать.", uz: "Dushanba kunlari yoga bilan shug‘ullanaman, juma kunlari suzgani boraman." } },
          { voice: "m", text: "Last month I ran five kilometres and set a personal best.", tr: { ru: "В прошлом месяце я пробежал пять километров и поставил личный рекорд.", uz: "O‘tgan oy besh kilometr yugurib, shaxsiy rekord qo‘ydim." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write a short article for the college magazine: “How I keep fit” (110–140 words). Say which sports or activities you do and how often, describe one typical session (warm up, work out, stretch), mention an injury or a difficulty, and give one piece of advice to beginners.",
          ru: "Напишите короткую статью для журнала колледжа: «How I keep fit» (110–140 слов). Расскажите, какими видами спорта или занятиями вы занимаетесь и как часто, опишите одну типичную тренировку (разминка, тренировка, растяжка), упомяните травму или трудность и дайте один совет новичкам.",
          uz: "Kollej jurnali uchun qisqa maqola yozing: «How I keep fit» (110–140 so‘z). Qaysi sport turlari yoki mashg‘ulotlar bilan va qanchalik tez-tez shug‘ullanishingizni ayting, bitta odatiy mashg‘ulotni tasvirlang (qizdiruv, mashq, cho‘zilish), jarohat yoki qiyinchilikni eslang va yangi boshlovchilarga bitta maslahat bering.",
        },
        tips: [
          { en: "Choose the right verb every time: play football, go running, do yoga, do exercise. Never make sport.", ru: "Каждый раз выбирайте правильный глагол: play football, go running, do yoga, do exercise. Никогда make sport.", uz: "Har safar to‘g‘ri fe’lni tanlang: play football, go running, do yoga, do exercise. Hech qachon make sport emas." },
          { en: "Use at least five lesson words: work out, warm up, stretch, strength, stamina, injury, get fit, take up.", ru: "Используйте минимум пять слов урока: work out, warm up, stretch, strength, stamina, injury, get fit, take up.", uz: "Darsdagi kamida beshta so‘zni ishlating: work out, warm up, stretch, strength, stamina, injury, get fit, take up." },
          { en: "Finish with advice: Start slowly… · Always warm up… · Choose something you enjoy…", ru: "Закончите советом: Start slowly… · Always warm up… · Choose something you enjoy…", uz: "Maslahat bilan yakunlang: Start slowly… · Always warm up… · Choose something you enjoy…" },
        ],
        model: "I am not a serious athlete, but I do sport about four times a week. On Tuesdays and Thursdays I go running in the park near our house, and on Saturdays I play football with friends from college. In winter, when it is too cold outside, I work out at a small gym instead.\n\nA typical session is simple. I warm up for ten minutes, then I run for half an hour, and at the end I always stretch my legs and back. My trainer says that the stretching is just as important as the running.\n\nTwo years ago I had a knee injury because I trained every single day. I was out for a month, and it taught me a lot.\n\nSo my advice to beginners is this: start with two sessions a week, always warm up, and choose a sport you really enjoy.",
        modelTr: {
          ru: "Я не серьёзный спортсмен, но занимаюсь спортом примерно четыре раза в неделю. По вторникам и четвергам я бегаю в парке рядом с домом, а по субботам играю в футбол с друзьями из колледжа. Зимой, когда на улице слишком холодно, я вместо этого тренируюсь в маленьком зале. Типичная тренировка проста. Я разминаюсь десять минут, потом бегу полчаса, а в конце всегда тяну ноги и спину. Мой тренер говорит, что растяжка так же важна, как и бег. Два года назад я получил травму колена, потому что тренировался каждый день. Я выбыл на месяц, и это меня многому научило. Поэтому мой совет новичкам такой: начинайте с двух тренировок в неделю, всегда разминайтесь и выбирайте тот спорт, который вам действительно нравится.",
          uz: "Men jiddiy sportchi emasman, lekin haftasiga to‘rt marta sport bilan shug‘ullanaman. Seshanba va payshanba kunlari uyimiz yonidagi bog‘da yuguraman, shanba kunlari esa kollejdagi do‘stlarim bilan futbol o‘ynayman. Qishda, tashqarida juda sovuq bo‘lganda, buning o‘rniga kichik zalda mashq qilaman. Odatiy mashg‘ulotim oddiy. O‘n daqiqa qizdiruv qilaman, keyin yarim soat yuguraman, oxirida esa doim oyoq va belimni cho‘zaman. Trenerim cho‘zilish ham yugurish kabi muhim deydi. Ikki yil oldin har kuni mashq qilganim uchun tizzamni jarohatlagandim. Bir oy o‘yindan chiqib qoldim va bu menga ko‘p narsani o‘rgatdi. Shuning uchun yangi boshlovchilarga maslahatim shu: haftasiga ikki mashg‘ulotdan boshlang, doim qizdiruv qiling va o‘zingizga chindan yoqadigan sportni tanlang.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-fitness-q1", kind: "mc", instr: CHOOSE,
        prompt: "On Sundays my cousins ___ cycling along the river.",
        options: ["go", "do", "play"], answer: 0,
        hint: { en: "The activity ends in -ing.", ru: "Занятие заканчивается на -ing.", uz: "Mashg‘ulot -ing bilan tugaydi." },
        why: { en: "go + -ing: go cycling, go swimming, go running.", ru: "go + -ing: go cycling, go swimming, go running.", uz: "go + -ing: go cycling, go swimming, go running." },
      },
      {
        id: "b1-fitness-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "Lifting weights builds ___, while long runs build stamina.",
        answer: ["strength"],
        tr: { ru: "Поднятие тяжестей развивает силу, а долгий бег — выносливость.", uz: "Tosh ko‘tarish kuchni, uzoq yugurish esa chidamni rivojlantiradi." },
        hint: { en: "The noun from strong.", ru: "Существительное от strong.", uz: "strong dan yasalgan ot." },
        why: { en: "strong → strength (noun).", ru: "strong → strength (существительное).", uz: "strong → strength (ot)." },
      },
      {
        id: "b1-fitness-q3", kind: "fix", instr: FIX,
        sentence: "He plays yoga every morning before breakfast.", at: 1, answer: ["does"],
        hint: { en: "Yoga is not a game with an opponent.", ru: "Йога — не игра с соперником.", uz: "Yoga raqibli o‘yin emas." },
        why: { en: "do yoga, do karate, do athletics.", ru: "do yoga, do karate, do athletics.", uz: "do yoga, do karate, do athletics." },
      },
      {
        id: "b1-fitness-q4", kind: "mc", instr: CHOOSE,
        prompt: "The person who trains a football team and chooses the tactics is the…",
        options: ["coach.", "trainer.", "member.", "athlete."], answer: 0,
        wrong: { 1: { en: "A (personal) trainer works with one person in a gym.", ru: "(Персональный) trainer работает с одним человеком в зале.", uz: "(Shaxsiy) trainer zalda bitta odam bilan ishlaydi." } },
        hint: { en: "One word is for teams, the other for individuals in a gym.", ru: "Одно слово — о командах, другое — об индивидуальных занятиях в зале.", uz: "Bir so‘z jamoalar, ikkinchisi zaldagi yakka mashg‘ulotlar haqida." },
        why: { en: "a football coach, a swimming coach · a personal trainer at the gym.", ru: "a football coach, a swimming coach · a personal trainer в зале.", uz: "a football coach, a swimming coach · zaldagi a personal trainer." },
      },
      {
        id: "b1-fitness-q5", kind: "order", instr: ORDER,
        words: ["Swimming", "builds", "stamina", "and", "strength."],
        tr: { ru: "Плавание развивает выносливость и силу.", uz: "Suzish chidam va kuchni rivojlantiradi." },
        hint: { en: "Start with the activity.", ru: "Начните с названия занятия.", uz: "Mashg‘ulot nomidan boshlang." },
        why: { en: "The -ing form can be the subject of a sentence: Swimming builds…", ru: "Форма -ing может быть подлежащим: Swimming builds…", uz: "-ing shakli ega bo‘la oladi: Swimming builds…" },
      },
    ],
  },
  {
    id: "b1-suffix", level: "b1", unit: "b1-u15", title: "Word formation: -ment, -ness, -tion",
    mins: 15, skills: ["vocabulary", "reading", "writing"],
    goal: {
      en: "You will be able to build nouns from verbs and adjectives with -ment, -ion/-tion/-sion, -ness, -ity and -ance/-ence, build adjectives with -ful, -less and -able, deal with the spelling changes, and learn new words as whole families.",
      ru: "Вы научитесь образовывать существительные от глаголов и прилагательных с помощью -ment, -ion/-tion/-sion, -ness, -ity, -ance/-ence, образовывать прилагательные с -ful, -less и -able, справляться с изменениями в написании и учить слова целыми семьями.",
      uz: "Siz -ment, -ion/-tion/-sion, -ness, -ity va -ance/-ence yordamida fe’l va sifatlardan ot yasashni, -ful, -less va -able bilan sifat yasashni, imlodagi o‘zgarishlarni bilishni va yangi so‘zlarni butun oila sifatida o‘rganishni bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Verb → noun: -ment, -tion, -ance", ru: "Глагол → существительное: -ment, -tion, -ance", uz: "Fe’l → ot: -ment, -tion, -ance" },
        body: {
          en: "English builds most of its abstract nouns from verbs with three endings. With -ment the verb usually does not change at all: improve → improvement, treat → treatment, achieve → achievement, move → movement, agree → agreement, develop → development. With -ion / -tion / -ation the end of the verb often changes: decide → decision, discuss → discussion, inform → information, prepare → preparation, educate → education, relax → relaxation. With -ance / -ence you get performance, appearance, difference, preference. There is no perfect rule about which ending a verb takes, so write the noun down together with the verb when you meet it.",
          ru: "Большинство абстрактных существительных в английском образуется от глаголов тремя способами. С -ment глагол обычно не меняется: improve → improvement, treat → treatment, achieve → achievement, move → movement, agree → agreement, develop → development. С -ion / -tion / -ation конец глагола часто меняется: decide → decision, discuss → discussion, inform → information, prepare → preparation, educate → education, relax → relaxation. С -ance / -ence получаются performance, appearance, difference, preference. Идеального правила, какое окончание берёт глагол, нет, поэтому записывайте существительное сразу вместе с глаголом.",
          uz: "Ingliz tilidagi mavhum otlarning ko‘pi fe’llardan uchta qo‘shimcha bilan yasaladi. -ment bilan fe’l odatda umuman o‘zgarmaydi: improve → improvement, treat → treatment, achieve → achievement, move → movement, agree → agreement, develop → development. -ion / -tion / -ation bilan fe’l oxiri ko‘pincha o‘zgaradi: decide → decision, discuss → discussion, inform → information, prepare → preparation, educate → education, relax → relaxation. -ance / -ence bilan performance, appearance, difference, preference hosil bo‘ladi. Qaysi fe’l qaysi qo‘shimchani olishi haqida mukammal qoida yo‘q, shuning uchun otni fe’l bilan birga yozib qo‘ying.",
        },
        rules: [
          {
            en: "-ment (the verb stays the same): improve → improvement · treat → treatment · achieve → achievement · agree → agreement",
            ru: "-ment (глагол не меняется): improve → improvement · treat → treatment · achieve → achievement · agree → agreement",
            uz: "-ment (fe’l o‘zgarmaydi): improve → improvement · treat → treatment · achieve → achievement · agree → agreement",
          },
          {
            en: "-ion / -sion: decide → decision (d + e → s) · discuss → discussion · permit → permission",
            ru: "-ion / -sion: decide → decision (d + e → s) · discuss → discussion · permit → permission",
            uz: "-ion / -sion: decide → decision (d + e → s) · discuss → discussion · permit → permission",
          },
          {
            en: "-ation (drop the final -e): prepare → preparation · educate → education · relax → relaxation",
            ru: "-ation (конечная -e отпадает): prepare → preparation · educate → education · relax → relaxation",
            uz: "-ation (oxirgi -e tushadi): prepare → preparation · educate → education · relax → relaxation",
          },
          {
            en: "-ance / -ence: perform → performance · appear → appearance · differ → difference · prefer → preference",
            ru: "-ance / -ence: perform → performance · appear → appearance · differ → difference · prefer → preference",
            uz: "-ance / -ence: perform → performance · appear → appearance · differ → difference · prefer → preference",
          },
        ],
        pattern: "verb + -ment / -tion / -ance = noun",
      },
      {
        t: "explain",
        head: { en: "Adjective → noun: -ness and -ity", ru: "Прилагательное → существительное: -ness и -ity", uz: "Sifat → ot: -ness va -ity" },
        body: {
          en: "To make a noun from an adjective, the commonest ending is -ness: ill → illness, fit → fitness, weak → weakness, kind → kindness, dark → darkness, tired → tiredness. If the adjective ends in a consonant plus -y, the y becomes i: happy → happiness, lazy → laziness, busy → business. The other common ending is -ity: able → ability, active → activity, possible → possibility, popular → popularity. Note the stress: with -ity and -tion the stress moves to the syllable just before the ending — ABle but aBILity, EDucate but eduCAtion, PREpare but prepaRAtion. Say these pairs aloud; if you keep the old stress, listeners often don't recognise the word.",
          ru: "Чтобы сделать существительное из прилагательного, чаще всего используется -ness: ill → illness, fit → fitness, weak → weakness, kind → kindness, dark → darkness, tired → tiredness. Если прилагательное кончается на согласную + -y, то y переходит в i: happy → happiness, lazy → laziness, busy → business. Другое частое окончание — -ity: able → ability, active → activity, possible → possibility, popular → popularity. Обратите внимание на ударение: с -ity и -tion ударение переходит на слог прямо перед окончанием — ABle, но aBILity; EDucate, но eduCAtion; PREpare, но prepaRAtion. Проговаривайте такие пары вслух: если сохранить старое ударение, слушатель часто не узнаёт слово.",
          uz: "Sifatdan ot yasash uchun eng ko‘p ishlatiladigan qo‘shimcha — -ness: ill → illness, fit → fitness, weak → weakness, kind → kindness, dark → darkness, tired → tiredness. Agar sifat undosh + -y bilan tugasa, y harfi i ga aylanadi: happy → happiness, lazy → laziness, busy → business. Boshqa keng tarqalgan qo‘shimcha — -ity: able → ability, active → activity, possible → possibility, popular → popularity. Urg‘uga e’tibor bering: -ity va -tion bilan urg‘u qo‘shimchadan oldingi bo‘g‘inga ko‘chadi — ABle, lekin aBILity; EDucate, lekin eduCAtion; PREpare, lekin prepaRAtion. Bunday juftliklarni ovoz chiqarib ayting: eski urg‘uni saqlasangiz, tinglovchi ko‘pincha so‘zni tanimaydi.",
        },
        rules: [
          {
            en: "-ness: ill → illness · fit → fitness · weak → weakness · kind → kindness · dark → darkness",
            ru: "-ness: ill → illness · fit → fitness · weak → weakness · kind → kindness · dark → darkness",
            uz: "-ness: ill → illness · fit → fitness · weak → weakness · kind → kindness · dark → darkness",
          },
          {
            en: "consonant + y → i: happy → happiness · lazy → laziness · busy → business",
            ru: "согласная + y → i: happy → happiness · lazy → laziness · busy → business",
            uz: "undosh + y → i: happy → happiness · lazy → laziness · busy → business",
          },
          {
            en: "-ity: able → ability · active → activity · possible → possibility (and safe → safety, which is irregular)",
            ru: "-ity: able → ability · active → activity · possible → possibility (и safe → safety — исключение)",
            uz: "-ity: able → ability · active → activity · possible → possibility (va safe → safety — istisno)",
          },
          {
            en: "Stress moves before -ity and -tion: ABle → aBILity · EDucate → eduCAtion · PREpare → prepaRAtion",
            ru: "Перед -ity и -tion ударение смещается: ABle → aBILity · EDucate → eduCAtion · PREpare → prepaRAtion",
            uz: "-ity va -tion dan oldin urg‘u siljiydi: ABle → aBILity · EDucate → eduCAtion · PREpare → prepaRAtion",
          },
        ],
        pattern: "adjective + -ness / -ity = noun",
      },
      {
        t: "explain",
        head: { en: "Making adjectives: -ful, -less, -able", ru: "Образуем прилагательные: -ful, -less, -able", uz: "Sifat yasash: -ful, -less, -able" },
        body: {
          en: "Three endings turn nouns and verbs into adjectives. -ful means «full of»: care → careful, help → helpful, use → useful, power → powerful, success → successful. Remember that -ful has only one l (careful, NOT «carefull»), but the adverb has two: carefully. -less means «without»: care → careless, use → useless, home → homeless, end → endless. -able / -ible means «that can be …ed»: enjoy → enjoyable, accept → acceptable, comfort → comfortable; a silent final -e usually disappears: value → valuable. Finally, learn in families. For every new word, ask yourself: what is the noun, the verb, the adjective and the opposite? health – healthy – unhealthy – healthily is a family you now know completely.",
          ru: "Три окончания превращают существительные и глаголы в прилагательные. -ful значит «полный чего-то»: care → careful, help → helpful, use → useful, power → powerful, success → successful. Помните: в -ful одна l (careful, а не «carefull»), а в наречии — две: carefully. -less значит «без»: care → careless, use → useless, home → homeless, end → endless. -able / -ible значит «который можно …»: enjoy → enjoyable, accept → acceptable, comfort → comfortable; немая конечная -e обычно исчезает: value → valuable. И наконец, учите словами-семьями. С каждым новым словом спрашивайте себя: какое здесь существительное, глагол, прилагательное и противоположность? health – healthy – unhealthy – healthily — семья, которую вы теперь знаете полностью.",
          uz: "Uchta qo‘shimcha ot va fe’llarni sifatga aylantiradi. -ful «to‘la» degani: care → careful, help → helpful, use → useful, power → powerful, success → successful. Esda tuting: -ful da bitta l bo‘ladi (careful, «carefull» emas), ravishda esa ikkita: carefully. -less «...siz» degani: care → careless, use → useless, home → homeless, end → endless. -able / -ible «...sa bo‘ladigan» degani: enjoy → enjoyable, accept → acceptable, comfort → comfortable; oxiridagi o‘qilmaydigan -e odatda tushadi: value → valuable. Nihoyat, so‘zlarni oila bilan o‘rganing. Har bir yangi so‘z uchun o‘zingizdan so‘rang: oti nima, fe’li nima, sifati nima va qarama-qarshisi nima? health – healthy – unhealthy – healthily — endi siz to‘liq biladigan oila.",
        },
        rules: [
          {
            en: "-ful = full of (one l): careful, helpful, useful, powerful · adverb: carefully (two l)",
            ru: "-ful = полный чего-то (одна l): careful, helpful, useful, powerful · наречие: carefully (две l)",
            uz: "-ful = to‘la (bitta l): careful, helpful, useful, powerful · ravish: carefully (ikkita l)",
          },
          {
            en: "-less = without: careless, useless, homeless, endless, hopeless",
            ru: "-less = без: careless, useless, homeless, endless, hopeless",
            uz: "-less = ...siz: careless, useless, homeless, endless, hopeless",
          },
          {
            en: "-able = can be …ed: enjoyable, acceptable, comfortable · drop a silent -e: value → valuable",
            ru: "-able = который можно …: enjoyable, acceptable, comfortable · немая -e отпадает: value → valuable",
            uz: "-able = ...sa bo‘ladigan: enjoyable, acceptable, comfortable · o‘qilmaydigan -e tushadi: value → valuable",
          },
          {
            en: "Never invent a form you have not seen. There is no «informment» and no «enjoyment of a film» meaning «an enjoyable film».",
            ru: "Не придумывайте формы, которых не видели. Нет слова «informment», и enjoyment не значит «приятный фильм».",
            uz: "Ko‘rmagan shaklingizni o‘ylab topmang. «informment» degan so‘z yo‘q, enjoyment esa «yoqimli film» degani emas.",
          },
        ],
        pattern: "noun / verb + -ful / -less / -able = adjective",
      },
      {
        t: "examples",
        items: [
          { en: "There has been a big improvement in her fitness since January.", tr: { ru: "С января её физическая форма заметно улучшилась.", uz: "Yanvardan beri uning jismoniy tayyorgarligi sezilarli yaxshilangan." }, hl: "improvement" },
          { en: "Finishing the race was his greatest achievement.", tr: { ru: "Финиш в этой гонке был его величайшим достижением.", uz: "Poygani tugatish uning eng katta yutug‘i bo‘ldi." }, hl: "achievement" },
          {
            en: "We had a long discussion about sugar in school meals.", tr: { ru: "У нас была долгая дискуссия о сахаре в школьном питании.", uz: "Maktab ovqatlaridagi shakar haqida uzoq muhokama qildik." }, hl: "discussion",
            note: {
              en: "discuss → discussion: the final -ss stays and -ion is added.",
              ru: "discuss → discussion: конечное -ss сохраняется, добавляется -ion.",
              uz: "discuss → discussion: oxirgi -ss qoladi, -ion qo‘shiladi.",
            },
          },
          {
            en: "Giving up sugar was the best decision I have ever made.", tr: { ru: "Отказ от сахара — лучшее решение, которое я когда-либо принимал.", uz: "Shakarni tashlash men qilgan eng yaxshi qaror bo‘ldi." }, hl: "decision",
            note: {
              en: "decide → decision: the d changes to s. Say deciSION, with the stress on the second syllable.",
              ru: "decide → decision: d переходит в s. Говорите deciSION, с ударением на втором слоге.",
              uz: "decide → decision: d harfi s ga aylanadi. deciSION deb, ikkinchi bo‘g‘inga urg‘u bilan ayting.",
            },
          },
          { en: "Good preparation is half of a good exam result.", tr: { ru: "Хорошая подготовка — половина хорошего результата на экзамене.", uz: "Yaxshi tayyorgarlik — yaxshi imtihon natijasining yarmi." }, hl: "preparation" },
          { en: "Her fitness improved, but her weakness was still her shoulders.", tr: { ru: "Её форма улучшилась, но слабым местом оставались плечи.", uz: "Uning tayyorgarligi yaxshilandi, lekin zaif joyi hamon yelkalari edi." }, hl: "weakness" },
          { en: "A short illness in February stopped his training for two weeks.", tr: { ru: "Короткая болезнь в феврале остановила его тренировки на две недели.", uz: "Fevraldagi qisqa kasallik uning mashqlarini ikki haftaga to‘xtatdi." }, hl: "illness" },
          { en: "Thank you for your kindness while I was in hospital.", tr: { ru: "Спасибо за вашу доброту, пока я был в больнице.", uz: "Kasalxonada yotganimda ko‘rsatgan mehribonligingiz uchun rahmat." }, hl: "kindness" },
          { en: "Swimming improves your ability to breathe deeply.", tr: { ru: "Плавание улучшает способность глубоко дышать.", uz: "Suzish chuqur nafas olish qobiliyatini yaxshilaydi." }, hl: "ability" },
          { en: "Walking is the simplest physical activity of all.", tr: { ru: "Ходьба — самое простое физическое занятие из всех.", uz: "Yurish — eng oddiy jismoniy mashg‘ulot." }, hl: "activity" },
          { en: "The nurse was extremely helpful and explained everything twice.", tr: { ru: "Медсестра была крайне внимательной и всё объяснила дважды.", uz: "Hamshira juda yordamchil bo‘ldi va hammasini ikki marta tushuntirdi." }, hl: "helpful" },
          { en: "It was careless of me to run on ice without proper shoes.", tr: { ru: "Было безрассудно с моей стороны бежать по льду без подходящей обуви.", uz: "Muz ustida munosib poyabzalsiz yugurganim e’tiborsizlik bo‘ldi." }, hl: "careless" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "improvement", ipa: "/ɪmˈpruːv.mənt/", pos: "noun",
            def: { en: "the fact of getting better, or a change that makes something better", ru: "то, что стало лучше, или изменение к лучшему; улучшение", uz: "yaxshilanish yoki biror narsani yaxshilaydigan o‘zgarish" },
            tr: { ru: "улучшение", uz: "yaxshilanish" },
            ex: "There is a clear improvement in your pronunciation.", exTr: { ru: "В твоём произношении заметное улучшение.", uz: "Talaffuzingda aniq yaxshilanish bor." },
          },
          {
            w: "achievement", ipa: "/əˈtʃiːv.mənt/", pos: "noun",
            def: { en: "something difficult that you have succeeded in doing", ru: "что-то трудное, что вам удалось сделать; достижение", uz: "siz uddalagan qiyin ish; yutuq" },
            tr: { ru: "достижение", uz: "yutuq" },
            ex: "Running ten kilometres was a real achievement for her.", exTr: { ru: "Пробежать десять километров было для неё настоящим достижением.", uz: "O‘n kilometr yugurish u uchun haqiqiy yutuq bo‘ldi." },
          },
          {
            w: "discussion", ipa: "/dɪˈskʌʃ.ən/", pos: "noun",
            def: { en: "a conversation in which people talk about a subject seriously", ru: "разговор, в котором люди серьёзно обсуждают тему; обсуждение", uz: "odamlar mavzuni jiddiy muhokama qiladigan suhbat" },
            tr: { ru: "обсуждение", uz: "muhokama" },
            ex: "We had a long discussion about school lunches.", exTr: { ru: "У нас было долгое обсуждение школьных обедов.", uz: "Maktab tushliklari haqida uzoq muhokama qildik." },
          },
          {
            w: "decision", ipa: "/dɪˈsɪʒ.ən/", pos: "noun",
            def: { en: "a choice that you make after thinking about it", ru: "выбор, который вы делаете, подумав; решение", uz: "o‘ylab ko‘rib qilgan tanlovingiz; qaror" },
            tr: { ru: "решение", uz: "qaror" },
            ex: "Joining the swimming club was a good decision.", exTr: { ru: "Записаться в бассейн было хорошим решением.", uz: "Suzish klubiga yozilish yaxshi qaror bo‘ldi." },
          },
          {
            w: "preparation", ipa: "/ˌprep.ərˈeɪ.ʃən/", pos: "noun",
            def: { en: "the work you do to get ready for something", ru: "работа, которую вы делаете, чтобы подготовиться; подготовка", uz: "biror narsaga tayyorlanish uchun qiladigan ishingiz" },
            tr: { ru: "подготовка", uz: "tayyorgarlik" },
            ex: "Preparation for the race took four months.", exTr: { ru: "Подготовка к забегу заняла четыре месяца.", uz: "Poygaga tayyorgarlik to‘rt oy davom etdi." },
          },
          {
            w: "fitness", ipa: "/ˈfɪt.nəs/", pos: "noun (uncountable)",
            def: { en: "the condition of being strong and healthy because you exercise", ru: "состояние силы и здоровья благодаря тренировкам; физическая форма", uz: "mashq qilgani uchun kuchli va sog‘lom bo‘lish holati" },
            tr: { ru: "физическая форма", uz: "jismoniy tayyorgarlik" },
            ex: "My general fitness is better than last year.", exTr: { ru: "Моя общая форма лучше, чем в прошлом году.", uz: "Umumiy tayyorgarligim o‘tgan yilgidan yaxshiroq." },
          },
          {
            w: "illness", ipa: "/ˈɪl.nəs/", pos: "noun",
            def: { en: "a disease, or the state of being ill", ru: "болезнь или состояние болезни", uz: "kasallik yoki kasal bo‘lish holati" },
            tr: { ru: "болезнь", uz: "kasallik" },
            ex: "He missed a month of school because of illness.", exTr: { ru: "Он пропустил месяц школы из-за болезни.", uz: "Kasallik tufayli bir oy maktabga bormadi." },
          },
          {
            w: "weakness", ipa: "/ˈwiːk.nəs/", pos: "noun",
            def: { en: "the quality of not being strong; the part of you that needs work", ru: "отсутствие силы; то, над чем нужно работать; слабость", uz: "kuchsizlik; ustida ishlash kerak bo‘lgan tomoningiz" },
            tr: { ru: "слабость", uz: "zaiflik" },
            ex: "My weakness is getting up early.", exTr: { ru: "Моя слабость — рано вставать.", uz: "Mening zaif tomonim — erta turish." },
          },
          {
            w: "kindness", ipa: "/ˈkaɪnd.nəs/", pos: "noun (uncountable)",
            def: { en: "the quality of being friendly and caring about other people", ru: "качество человека, который добр и заботится о других; доброта", uz: "mehribon bo‘lish va boshqalarga g‘amxo‘rlik qilish fazilati" },
            tr: { ru: "доброта", uz: "mehribonlik" },
            ex: "I will never forget your kindness.", exTr: { ru: "Я никогда не забуду вашу доброту.", uz: "Mehribonligingizni hech qachon unutmayman." },
          },
          {
            w: "ability", ipa: "/əˈbɪl.ə.ti/", pos: "noun",
            def: { en: "the power or skill to do something", ru: "возможность или умение что-то делать; способность", uz: "biror ishni qila olish quvvati yoki mahorati" },
            tr: { ru: "способность", uz: "qobiliyat" },
            ex: "She has the ability to explain difficult ideas simply.", exTr: { ru: "У неё есть способность просто объяснять сложные идеи.", uz: "Uning qiyin fikrlarni sodda tushuntira olish qobiliyati bor." },
          },
          {
            w: "activity", ipa: "/ækˈtɪv.ə.ti/", pos: "noun",
            def: { en: "something that people do, especially for interest or exercise", ru: "занятие, которым люди занимаются, особенно для интереса или спорта", uz: "odamlar shug‘ullanadigan ish, ayniqsa qiziqish yoki sport uchun" },
            tr: { ru: "занятие", uz: "mashg‘ulot" },
            ex: "Swimming is my favourite activity in summer.", exTr: { ru: "Плавание — моё любимое занятие летом.", uz: "Suzish — yozdagi eng sevimli mashg‘ulotim." },
          },
          {
            w: "helpful", ipa: "/ˈhelp.fəl/", pos: "adjective",
            def: { en: "useful, or ready to help other people", ru: "полезный или готовый помогать другим", uz: "foydali yoki boshqalarga yordam berishga tayyor" },
            tr: { ru: "полезный", uz: "yordamchil" },
            ex: "The doctor's advice was very helpful.", exTr: { ru: "Совет врача был очень полезным.", uz: "Shifokorning maslahati juda foydali bo‘ldi." },
          },
          {
            w: "careless", ipa: "/ˈkeə.ləs/", pos: "adjective",
            def: { en: "not paying enough attention, so that you make mistakes", ru: "невнимательный, из-за чего допускают ошибки; небрежный", uz: "yetarli e’tibor bermaydigan, shu sababli xato qiladigan; beparvo" },
            tr: { ru: "небрежный", uz: "beparvo" },
            ex: "It was careless to train without warming up.", exTr: { ru: "Тренироваться без разминки было небрежно.", uz: "Qizdiruvsiz mashq qilish beparvolik edi." },
          },
          {
            w: "enjoyable", ipa: "/ɪnˈdʒɔɪ.ə.bəl/", pos: "adjective",
            def: { en: "giving you pleasure; that you like doing", ru: "приятный; такой, которым нравится заниматься", uz: "zavq beradigan; qilish yoqadigan" },
            tr: { ru: "приятный", uz: "yoqimli" },
            ex: "Cycling is more enjoyable than running for me.", exTr: { ru: "Для меня велосипед приятнее бега.", uz: "Men uchun velosiped yugurishdan ko‘ra yoqimliroq." },
          },
        ],
      },
      {
        t: "reading",
        title: "Small changes, big improvement",
        text: "Every January, gyms are full of new members. By March, most of them have disappeared. Why?\n\nAccording to Nodira Yusupova, a health teacher in Samarkand, the problem is not laziness; it is bad preparation. “People make a huge decision on the first of January,” she says. “They promise to go to the gym six times a week, to give up sugar and to read a book every month. After two weeks they are exhausted, and they feel like a failure.”\n\nHer own students work differently. In the first lesson they have a long discussion about what they actually enjoy. Then each student chooses one small change — only one — and keeps a simple record of it for a month. The results are often surprising. A boy who hated running discovered that he loved cycling; a girl with no confidence in the gym found that her favourite activity was dancing.\n\n“The secret is measurement,” the teacher explains. “You cannot see an improvement if you never write anything down. And you cannot build a habit if the activity is not enjoyable.”\n\nShe gives her classes three pieces of advice. First, be realistic: one change, not ten. Second, don't be careless with your sleep, because tiredness destroys motivation faster than anything else. Third, notice your own achievements, even the small ones.\n\n“Fitness is not an exam,” she says. “Nobody is giving you a mark out of a hundred. The only real failure is stopping completely, and even that can be fixed on any Monday of the year.”",
        tr: {
          ru: "Каждый январь спортзалы полны новых членов. К марту большинство из них исчезает. Почему?\n\nПо словам Нодиры Юсуповой, учительницы здоровья из Самарканда, дело не в лени, а в плохой подготовке. «Первого января люди принимают огромное решение, — говорит она. — Они обещают ходить в зал шесть раз в неделю, отказаться от сахара и читать по книге в месяц. Через две недели они измотаны и чувствуют себя неудачниками».\n\nЕё ученики работают иначе. На первом уроке у них долгое обсуждение того, что им действительно нравится. Затем каждый выбирает одно небольшое изменение — только одно — и месяц ведёт простые записи. Результаты часто удивляют. Мальчик, который ненавидел бег, обнаружил, что любит велосипед; девочка, не уверенная в себе в зале, поняла, что её любимое занятие — танцы.\n\n«Секрет — в измерении, — объясняет учительница. — Нельзя увидеть улучшение, если ничего не записывать. И нельзя построить привычку, если занятие не приносит удовольствия».\n\nСвоим классам она даёт три совета. Во-первых, будьте реалистичны: одно изменение, а не десять. Во-вторых, не относитесь небрежно ко сну, потому что усталость разрушает мотивацию быстрее всего. В-третьих, замечайте собственные достижения, даже маленькие.\n\n«Фитнес — это не экзамен, — говорит она. — Никто не ставит вам оценку из ста. Единственная настоящая неудача — бросить совсем, но и это можно исправить в любой понедельник года».",
          uz: "Har yanvarda sport zallari yangi a’zolarga to‘lib ketadi. Martga borib ularning ko‘pi g‘oyib bo‘ladi. Nega?\n\nSamarqandlik sog‘liq o‘qituvchisi Nodira Yusupovaning aytishicha, muammo dangasalikda emas, yomon tayyorgarlikda. “Odamlar birinchi yanvarda ulkan qaror qabul qiladi, — deydi u. — Haftasiga olti marta zalga borishga, shakarni tashlashga va oyiga bitta kitob o‘qishga va’da beradi. Ikki haftadan keyin holdan toyadi va o‘zini mag‘lub his qiladi”.\n\nUning o‘quvchilari boshqacha ishlaydi. Birinchi darsda ular aslida nimani yoqtirishlari haqida uzoq muhokama qiladi. Keyin har bir o‘quvchi bitta kichik o‘zgarishni — faqat bittasini — tanlaydi va bir oy davomida oddiy qayd yuritadi. Natijalar ko‘pincha hayratlanarli bo‘ladi. Yugurishni yomon ko‘rgan bola velosipedni sevishini bilib oldi; zalda o‘ziga ishonchi bo‘lmagan qiz esa eng sevimli mashg‘uloti raqs ekanini angladi.\n\n“Sir — o‘lchovda, — tushuntiradi o‘qituvchi. — Hech narsa yozib bormasangiz, yaxshilanishni ko‘ra olmaysiz. Mashg‘ulot yoqimli bo‘lmasa, odat ham hosil qila olmaysiz”.\n\nU sinflariga uchta maslahat beradi. Birinchidan, real bo‘ling: o‘nta emas, bitta o‘zgarish. Ikkinchidan, uyquga beparvo bo‘lmang, chunki charchoq motivatsiyani hamma narsadan tez yo‘q qiladi. Uchinchidan, o‘z yutuqlaringizni, hatto kichiklarini ham, sezib boring.\n\n“Fitnes imtihon emas, — deydi u. — Hech kim sizga yuz balldan baho qo‘ymaydi. Yagona haqiqiy mag‘lubiyat — butunlay to‘xtab qolish, buni ham yilning istalgan dushanbasida tuzatish mumkin”.",
        },
        note: {
          en: "Nodira Yusupova and her school are invented for this lesson. Notice how many nouns in the text end in -ment, -ion, -ness or -ity.",
          ru: "Нодира Юсупова и её школа придуманы для этого урока. Обратите внимание, сколько существительных в тексте оканчивается на -ment, -ion, -ness или -ity.",
          uz: "Nodira Yusupova va uning maktabi bu dars uchun o‘ylab topilgan. Matndagi qancha ot -ment, -ion, -ness yoki -ity bilan tugashiga e’tibor bering.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Her English has shown a big improve this year.", right: "Her English has shown a big improvement this year.",
            why: {
              en: "After an article and an adjective you need a noun, not a verb: a big improvement, an important decision.",
              ru: "После артикля и прилагательного нужно существительное, а не глагол: a big improvement, an important decision.",
              uz: "Artikl va sifatdan keyin fe’l emas, ot kerak: a big improvement, an important decision.",
            },
          },
          {
            wrong: "I was very carefull with the hot water.", right: "I was very careful with the hot water.",
            why: {
              en: "The ending -ful has one l. Only the adverb doubles it: careful → carefully.",
              ru: "В окончании -ful одна l. Удваивается только в наречии: careful → carefully.",
              uz: "-ful qo‘shimchasida bitta l bo‘ladi. Faqat ravishda ikkilanadi: careful → carefully.",
            },
          },
          {
            wrong: "Thank you for your kind.", right: "Thank you for your kindness.",
            why: {
              en: "After a possessive (your, his, their) you need a noun: your kindness, his illness, their happiness.",
              ru: "После притяжательного местоимения (your, his, their) нужно существительное: your kindness, his illness, their happiness.",
              uz: "Egalik olmoshidan keyin (your, his, their) ot kerak: your kindness, his illness, their happiness.",
            },
          },
          {
            wrong: "Swimming improves your fit.", right: "Swimming improves your fitness.",
            why: {
              en: "fit is an adjective (I feel fit); the noun is fitness. Compare ill → illness, weak → weakness.",
              ru: "fit — прилагательное (I feel fit); существительное — fitness. Сравните ill → illness, weak → weakness.",
              uz: "fit — sifat (I feel fit); oti esa fitness. Taqqoslang: ill → illness, weak → weakness.",
            },
          },
          {
            wrong: "The lesson was very enjoyble.", right: "The lesson was very enjoyable.",
            why: {
              en: "enjoy keeps its y and adds -able: enjoyable. Say it in four syllables: en-JOY-a-ble.",
              ru: "enjoy сохраняет y и добавляет -able: enjoyable. Произносите в четыре слога: en-JOY-a-ble.",
              uz: "enjoy o‘z y sini saqlab, -able qo‘shadi: enjoyable. To‘rt bo‘g‘inda ayting: en-JOY-a-ble.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e1", kind: "match",
          instr: { en: "Match each verb or adjective with its noun.", ru: "Соедините глагол или прилагательное с его существительным.", uz: "Har bir fe’l yoki sifatni uning oti bilan moslang." },
          pairs: [
            { en: "improve", m: { en: "improvement", ru: "improvement", uz: "improvement" } },
            { en: "decide", m: { en: "decision", ru: "decision", uz: "decision" } },
            { en: "prepare", m: { en: "preparation", ru: "preparation", uz: "preparation" } },
            { en: "ill", m: { en: "illness", ru: "illness", uz: "illness" } },
            { en: "able", m: { en: "ability", ru: "ability", uz: "ability" } },
            { en: "differ", m: { en: "difference", ru: "difference", uz: "difference" } },
          ],
          hint: { en: "Verbs take -ment, -ion or -ence; adjectives take -ness or -ity.", ru: "Глаголы берут -ment, -ion или -ence; прилагательные — -ness или -ity.", uz: "Fe’llar -ment, -ion yoki -ence oladi; sifatlar -ness yoki -ity oladi." },
          why: { en: "Learn the pair, not just the single word: decide – decision, able – ability.", ru: "Учите пару, а не одно слово: decide – decision, able – ability.", uz: "Bitta so‘zni emas, juftlikni yodlang: decide – decision, able – ability." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which noun comes from the verb achieve?",
          options: ["achievement", "achieveness", "achievation", "achievity"], answer: 0,
          hint: { en: "The verb does not change at all.", ru: "Глагол совсем не меняется.", uz: "Fe’l umuman o‘zgarmaydi." },
          why: { en: "achieve → achievement, like improve → improvement and agree → agreement.", ru: "achieve → achievement, как improve → improvement и agree → agreement.", uz: "achieve → achievement, xuddi improve → improvement va agree → agreement kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e3", kind: "mc", instr: CHOOSE,
          prompt: "Where is the stress in the noun education?",
          options: ["eduCAtion (3rd syllable)", "EDucation (1st syllable)", "educaTION (4th syllable)", "eDUcation (2nd syllable)"], answer: 0,
          hint: { en: "With -tion the stress is always on the syllable just before it.", ru: "С -tion ударение всегда на слоге прямо перед окончанием.", uz: "-tion bilan urg‘u doim undan oldingi bo‘g‘inda bo‘ladi." },
          why: { en: "EDucate → eduCAtion. The stress moves when the suffix is added.", ru: "EDucate → eduCAtion. При добавлении суффикса ударение смещается.", uz: "EDucate → eduCAtion. Qo‘shimcha qo‘shilganda urg‘u siljiydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e4", kind: "fill",
          instr: { en: "Write the noun from the verb in brackets.", ru: "Напишите существительное от глагола в скобках.", uz: "Qavsdagi fe’ldan ot yasab yozing." },
          prompt: "After three months of training there was a clear ___ in his stamina. (improve)",
          answer: ["improvement"],
          tr: { ru: "После трёх месяцев тренировок его выносливость заметно улучшилась.", uz: "Uch oylik mashqdan keyin uning chidamida aniq yaxshilanish bo‘ldi." },
          hint: { en: "improve + which ending?", ru: "improve + какое окончание?", uz: "improve + qaysi qo‘shimcha?" },
          why: { en: "improve → improvement (the verb does not change).", ru: "improve → improvement (глагол не меняется).", uz: "improve → improvement (fe’l o‘zgarmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e5", kind: "fill",
          instr: { en: "Write the noun from the adjective in brackets.", ru: "Напишите существительное от прилагательного в скобках.", uz: "Qavsdagi sifatdan ot yasab yozing." },
          prompt: "Thank you for all your help and ___ while I was in hospital. (kind)",
          answer: ["kindness"],
          tr: { ru: "Спасибо за всю вашу помощь и доброту, пока я был в больнице.", uz: "Kasalxonada yotganimda ko‘rsatgan yordamingiz va mehribonligingiz uchun rahmat." },
          hint: { en: "Adjectives often take -ness.", ru: "Прилагательные часто берут -ness.", uz: "Sifatlar ko‘pincha -ness oladi." },
          why: { en: "kind → kindness, like weak → weakness and ill → illness.", ru: "kind → kindness, как weak → weakness и ill → illness.", uz: "kind → kindness, xuddi weak → weakness va ill → illness kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e6", kind: "fill",
          instr: { en: "Write the adjective from the verb in brackets.", ru: "Напишите прилагательное от глагола в скобках.", uz: "Qavsdagi fe’ldan sifat yasab yozing." },
          prompt: "For me, cycling is much more ___ than running on a machine. (enjoy)",
          answer: ["enjoyable"],
          tr: { ru: "Для меня велосипед гораздо приятнее, чем бег на тренажёре.", uz: "Men uchun velosiped trenajyorda yugurishdan ancha yoqimliroq." },
          hint: { en: "Keep the y and add -able.", ru: "Сохраните y и добавьте -able.", uz: "y ni saqlab, -able qo‘shing." },
          why: { en: "enjoy → enjoyable. The -able ending means «that you can enjoy».", ru: "enjoy → enjoyable. Окончание -able значит «которым можно наслаждаться».", uz: "enjoy → enjoyable. -able qo‘shimchasi «zavqlansa bo‘ladigan» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which words are spelled correctly?",
          options: ["happiness", "carefull", "fitness", "decission", "ability"],
          answer: [0, 2, 4],
          hint: { en: "Check the double letters and the y → i change.", ru: "Проверьте двойные буквы и переход y → i.", uz: "Qo‘sh harflar va y → i o‘zgarishini tekshiring." },
          why: {
            en: "happiness, fitness and ability are right. careful has one l; decide → decision has one s before -ion.",
            ru: "Верны happiness, fitness и ability. В careful одна l; decide → decision — одна s перед -ion.",
            uz: "happiness, fitness va ability to‘g‘ri. careful da bitta l; decide → decision da -ion dan oldin bitta s.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e8", kind: "match",
          instr: { en: "Match each ending with what it does.", ru: "Соедините окончание с тем, что оно делает.", uz: "Har bir qo‘shimchani vazifasi bilan moslang." },
          pairs: [
            { en: "-ment", m: { en: "makes a noun from a verb (treat → treatment)", ru: "образует существительное от глагола (treat → treatment)", uz: "fe’ldan ot yasaydi (treat → treatment)" } },
            { en: "-ness", m: { en: "makes a noun from an adjective (weak → weakness)", ru: "образует существительное от прилагательного (weak → weakness)", uz: "sifatdan ot yasaydi (weak → weakness)" } },
            { en: "-ity", m: { en: "makes a noun and moves the stress (able → ability)", ru: "образует существительное и смещает ударение (able → ability)", uz: "ot yasaydi va urg‘uni siljitadi (able → ability)" } },
            { en: "-ful", m: { en: "makes an adjective meaning «full of» (help → helpful)", ru: "образует прилагательное со значением «полный» (help → helpful)", uz: "«to‘la» ma’noli sifat yasaydi (help → helpful)" } },
            { en: "-less", m: { en: "makes an adjective meaning «without» (care → careless)", ru: "образует прилагательное со значением «без» (care → careless)", uz: "«...siz» ma’noli sifat yasaydi (care → careless)" } },
          ],
          hint: { en: "Two of them make adjectives, three make nouns.", ru: "Два из них образуют прилагательные, три — существительные.", uz: "Ikkitasi sifat, uchtasi ot yasaydi." },
          why: { en: "Knowing what an ending does lets you guess the meaning of a new word.", ru: "Зная, что делает окончание, можно угадать значение нового слова.", uz: "Qo‘shimcha nima qilishini bilsangiz, yangi so‘z ma’nosini taxmin qila olasiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e9", kind: "fix", instr: FIX,
          sentence: "Her Russian has shown a big improve this term.", at: 6, answer: ["improvement"],
          hint: { en: "After a big we need a noun.", ru: "После a big нужно существительное.", uz: "a big dan keyin ot kerak." },
          why: { en: "improve is the verb; improvement is the noun.", ru: "improve — глагол; improvement — существительное.", uz: "improve — fe’l; improvement — ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e10", kind: "fix", instr: FIX,
          sentence: "This film was really enjoy and we watched it twice.", at: 4, answer: ["enjoyable"],
          hint: { en: "After was really we need an adjective.", ru: "После was really нужно прилагательное.", uz: "was really dan keyin sifat kerak." },
          why: { en: "enjoy is the verb; enjoyable is the adjective.", ru: "enjoy — глагол; enjoyable — прилагательное.", uz: "enjoy — fe’l; enjoyable — sifat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e11", kind: "order", instr: ORDER,
          words: ["Her", "greatest", "achievement", "was", "finishing", "the", "marathon."],
          tr: { ru: "Её величайшим достижением был финиш марафона.", uz: "Uning eng katta yutug‘i marafonni tugatish bo‘ldi." },
          hint: { en: "Possessive + superlative + noun + was + -ing form.", ru: "Притяжательное + превосходная степень + существительное + was + форма -ing.", uz: "Egalik + orttirma daraja + ot + was + -ing shakli." },
          why: { en: "achievement is the noun after her greatest.", ru: "achievement — существительное после her greatest.", uz: "achievement — her greatest dan keyingi ot." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "important", "is", "fitness", "in", "your", "daily", "life?"],
          tr: { ru: "Насколько важна физическая форма в твоей повседневной жизни?", uz: "Jismoniy tayyorgarlik kundalik hayotingda qanchalik muhim?" },
          hint: { en: "How + adjective + is + noun…?", ru: "How + прилагательное + is + существительное…?", uz: "How + sifat + is + ot…?" },
          why: { en: "fitness is the noun from fit, so it follows is.", ru: "fitness — существительное от fit, поэтому идёт после is.", uz: "fitness — fit dan yasalgan ot, shuning uchun is dan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e13", kind: "listen", instr: LISTEN,
          say: "After three months of training, the biggest improvement was in my stamina, not in my strength.",
          prompt: "Where was the biggest improvement?",
          options: ["In his stamina.", "In his strength.", "In his weight.", "In his training."], answer: 0,
          wrong: { 1: { en: "He says not in my strength.", ru: "Он говорит not in my strength.", uz: "U not in my strength deydi." } },
          hint: { en: "Listen for the word not.", ru: "Слушайте слово not.", uz: "not so‘ziga quloq soling." },
          why: { en: "“…the biggest improvement was in my stamina, not in my strength.”", ru: "«…самое большое улучшение было в выносливости, а не в силе».", uz: "«…eng katta yaxshilanish chidamda bo‘ldi, kuchda emas»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-suffix-e14", kind: "dict", instr: DICT,
          say: "Her kindness made a real difference to the whole class.",
          answer: ["Her kindness made a real difference to the whole class."],
          hint: { en: "Ten words. Two of them are nouns with suffixes.", ru: "Десять слов. Два из них — существительные с суффиксами.", uz: "O‘nta so‘z. Ulardan ikkitasi qo‘shimchali otlar." },
          why: { en: "kind → kindness, differ → difference.", ru: "kind → kindness, differ → difference.", uz: "kind → kindness, differ → difference." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat each pair. Move the stress, as the speaker does: EDucate → eduCAtion.",
          ru: "Послушайте и повторите каждую пару. Смещайте ударение, как говорящий: EDucate → eduCAtion.",
          uz: "Har bir juftlikni tinglang va takrorlang. So‘zlovchi kabi urg‘uni siljiting: EDucate → eduCAtion.",
        },
        lines: [
          { voice: "f", text: "educate, education. Education is free in our country.", tr: { ru: "educate, education. Образование в нашей стране бесплатное.", uz: "educate, education. Mamlakatimizda ta’lim bepul." } },
          { voice: "m", text: "able, ability. She has the ability to learn very fast.", tr: { ru: "able, ability. У неё есть способность очень быстро учиться.", uz: "able, ability. Uning juda tez o‘rganish qobiliyati bor." } },
          { voice: "f2", text: "decide, decision. It was a difficult decision for all of us.", tr: { ru: "decide, decision. Это было трудное решение для всех нас.", uz: "decide, decision. Bu hammamiz uchun qiyin qaror bo‘ldi." } },
          { voice: "m2", text: "prepare, preparation. Preparation takes longer than the exam itself.", tr: { ru: "prepare, preparation. Подготовка занимает больше времени, чем сам экзамен.", uz: "prepare, preparation. Tayyorgarlik imtihonning o‘zidan ko‘ra ko‘proq vaqt oladi." } },
          { voice: "f", text: "improve, improvement. There is a big improvement in your writing.", tr: { ru: "improve, improvement. В твоём письме большое улучшение.", uz: "improve, improvement. Yozuvingda katta yaxshilanish bor." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write about one change you have made in your life (110–140 words). Use at least six words with the suffixes from this lesson (-ment, -tion, -ness, -ity, -ful, -less, -able). Say what the decision was, what preparation you did, what the improvement has been, and what your weakness still is.",
          ru: "Напишите об одном изменении, которое вы сделали в своей жизни (110–140 слов). Используйте минимум шесть слов с суффиксами из урока (-ment, -tion, -ness, -ity, -ful, -less, -able). Расскажите, каким было решение, какую подготовку вы провели, какое произошло улучшение и в чём всё ещё ваша слабость.",
          uz: "Hayotingizda qilgan bitta o‘zgarish haqida yozing (110–140 so‘z). Darsdagi qo‘shimchalar bilan kamida oltita so‘z ishlating (-ment, -tion, -ness, -ity, -ful, -less, -able). Qaror qanday bo‘lgani, qanday tayyorgarlik ko‘rganingiz, qanday yaxshilanish bo‘lgani va zaif tomoningiz hamon nima ekanini ayting.",
        },
        tips: [
          { en: "Underline your suffix words when you finish and check the spelling: careful (one l), happiness (y → i), decision (one s).", ru: "В конце подчеркните слова с суффиксами и проверьте написание: careful (одна l), happiness (y → i), decision (одна s).", uz: "Yozib bo‘lgach, qo‘shimchali so‘zlaringizni ostiga chizing va imlosini tekshiring: careful (bitta l), happiness (y → i), decision (bitta s)." },
          { en: "Use a noun after an article, a possessive or an adjective: a big improvement, your kindness, my weakness.", ru: "После артикля, притяжательного местоимения или прилагательного ставьте существительное: a big improvement, your kindness, my weakness.", uz: "Artikl, egalik olmoshi yoki sifatdan keyin ot qo‘ying: a big improvement, your kindness, my weakness." },
          { en: "Try one adjective in -ful or -less and one in -able.", ru: "Попробуйте одно прилагательное на -ful или -less и одно на -able.", uz: "-ful yoki -less bilan bitta va -able bilan bitta sifat ishlatib ko‘ring." },
        ],
        model: "Two years ago I made a simple decision: I would walk to college instead of taking the bus. The preparation was not difficult — I only needed comfortable shoes and twenty-five extra minutes in the morning.\n\nThe first week was hard, and I was careless about the weather, so I arrived wet twice. After a month, though, the improvement was obvious. My fitness was better, I slept more deeply, and I felt much calmer before lessons. My teacher even said there was an improvement in my concentration.\n\nThe walk itself is enjoyable now. I listen to a podcast, and the thirty minutes are the quietest part of my day.\n\nMy weakness is still winter. When it is dark and cold at seven in the morning, the bus looks very attractive, so I allow myself one lazy day a week.",
        modelTr: {
          ru: "Два года назад я принял простое решение: ходить в колледж пешком, а не ездить на автобусе. Подготовка была несложной — нужны были только удобная обувь и лишние двадцать пять минут утром. Первая неделя далась тяжело, и я небрежно отнёсся к погоде, поэтому дважды пришёл мокрым. Однако через месяц улучшение стало очевидным. Моя форма стала лучше, я глубже спал и гораздо спокойнее чувствовал себя перед уроками. Преподаватель даже сказал, что моя концентрация улучшилась. Теперь сама прогулка приятна. Я слушаю подкаст, и эти тридцать минут — самая тихая часть моего дня. Моя слабость — по-прежнему зима. Когда в семь утра темно и холодно, автобус выглядит очень привлекательно, поэтому я разрешаю себе один ленивый день в неделю.",
          uz: "Ikki yil oldin oddiy qaror qabul qildim: kollejga avtobusda emas, piyoda boraman. Tayyorgarlik qiyin bo‘lmadi — faqat qulay poyabzal va ertalab yigirma besh daqiqa qo‘shimcha vaqt kerak bo‘ldi. Birinchi hafta og‘ir kechdi, ob-havoga beparvo bo‘lganim uchun ikki marta ho‘l bo‘lib yetib bordim. Ammo bir oydan keyin yaxshilanish ko‘zga tashlandi. Jismoniy tayyorgarligim oshdi, chuqurroq uxlaydigan bo‘ldim va darsdan oldin o‘zimni ancha xotirjam his qildim. Hatto o‘qituvchim diqqatimda yaxshilanish borligini aytdi. Endi piyoda yurishning o‘zi yoqimli. Podkast tinglayman va o‘sha o‘ttiz daqiqa kunimning eng tinch qismi. Zaif tomonim hamon qish. Ertalab soat yettida qorong‘i va sovuq bo‘lsa, avtobus juda jozibali ko‘rinadi, shuning uchun haftasiga bir kun o‘zimga dangasalik qilishga ruxsat beraman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-suffix-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which noun comes from the adjective weak?",
        options: ["weakness", "weakment", "weakity", "weakation"], answer: 0,
        hint: { en: "Adjectives usually take -ness.", ru: "Прилагательные обычно берут -ness.", uz: "Sifatlar odatda -ness oladi." },
        why: { en: "weak → weakness, like ill → illness.", ru: "weak → weakness, как ill → illness.", uz: "weak → weakness, xuddi ill → illness kabi." },
      },
      {
        id: "b1-suffix-q2", kind: "fill",
        instr: { en: "Write the noun from the verb in brackets.", ru: "Напишите существительное от глагола в скобках.", uz: "Qavsdagi fe’ldan ot yasab yozing." },
        prompt: "We had a long ___ about sugar in school meals. (discuss)",
        answer: ["discussion"],
        tr: { ru: "У нас было долгое обсуждение сахара в школьном питании.", uz: "Maktab ovqatlaridagi shakar haqida uzoq muhokama qildik." },
        hint: { en: "discuss + -ion, keeping the double s.", ru: "discuss + -ion, двойная s сохраняется.", uz: "discuss + -ion, qo‘sh s saqlanadi." },
        why: { en: "discuss → discussion.", ru: "discuss → discussion.", uz: "discuss → discussion." },
      },
      {
        id: "b1-suffix-q3", kind: "fix", instr: FIX,
        sentence: "Thank you for your kind during my illness.", at: 4, answer: ["kindness"],
        hint: { en: "After your we need a noun.", ru: "После your нужно существительное.", uz: "your dan keyin ot kerak." },
        why: { en: "kind is the adjective; kindness is the noun.", ru: "kind — прилагательное; kindness — существительное.", uz: "kind — sifat; kindness — ot." },
      },
      {
        id: "b1-suffix-q4", kind: "mc", instr: CHOOSE,
        prompt: "He never checks anything twice, so his work is full of mistakes. He is very…",
        options: ["careless.", "careful.", "helpful.", "powerful."], answer: 0,
        wrong: { 1: { en: "careful is the opposite: it means he pays attention.", ru: "careful — противоположность: значит, что он внимателен.", uz: "careful — teskarisi: u e’tiborli degani." } },
        hint: { en: "-less means «without».", ru: "-less значит «без».", uz: "-less «...siz» degani." },
        why: { en: "careless = without care; careful = with care.", ru: "careless — без внимания; careful — внимательный.", uz: "careless — e’tiborsiz; careful — e’tiborli." },
      },
      {
        id: "b1-suffix-q5", kind: "order", instr: ORDER,
        words: ["Good", "preparation", "makes", "every", "exam", "easier."],
        tr: { ru: "Хорошая подготовка делает любой экзамен легче.", uz: "Yaxshi tayyorgarlik har qanday imtihonni osonlashtiradi." },
        hint: { en: "Adjective + noun + verb + object + adjective.", ru: "Прилагательное + существительное + глагол + дополнение + прилагательное.", uz: "Sifat + ot + fe’l + to‘ldiruvchi + sifat." },
        why: { en: "preparation is the noun from prepare.", ru: "preparation — существительное от prepare.", uz: "preparation — prepare dan yasalgan ot." },
      },
    ],
  },
  {
    id: "b1-health-listen", level: "b1", unit: "b1-u15", title: "Listening: a radio health show",
    mins: 15, skills: ["listening", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to follow a radio health programme with a presenter, an expert and a caller, catch the numbers and the three pieces of advice, and use advice language such as I'd recommend, it's worth and if I were you.",
      ru: "Вы научитесь понимать радиопередачу о здоровье с ведущей, экспертом и дозвонившейся слушательницей, улавливать числа и три совета, а также использовать язык советов: I'd recommend, it's worth, if I were you.",
      uz: "Siz boshlovchi, mutaxassis va qo‘ng‘iroq qiluvchi ishtirokidagi radio sog‘liq ko‘rsatuvini tushunishni, raqamlar va uchta maslahatni ilg‘ashni hamda I'd recommend, it's worth, if I were you kabi maslahat berish iboralarini ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How a radio phone-in works", ru: "Как устроена радиопередача со звонками", uz: "Qo‘ng‘iroqli radio ko‘rsatuvi qanday quriladi" },
        body: {
          en: "A health phone-in always has the same shape, and knowing it helps you understand much more. First the presenter says the name of the programme, the station and their own name. Then they announce the topic and introduce the guest, usually a doctor or another expert: listen carefully here, because this tells you what the whole programme will be about. The presenter asks a few general questions, then says something like “Let's go to our first caller”. The caller gives their name, often the part of the city they live in, and asks one practical question. The expert answers with advice, usually in two or three numbered points. At the end the presenter thanks everybody and says what is coming next.",
          ru: "Передача о здоровье со звонками всегда построена одинаково, и знание этой схемы очень помогает. Сначала ведущий называет передачу, радиостанцию и своё имя. Потом объявляет тему и представляет гостя — обычно врача или другого эксперта: здесь слушайте внимательно, это подскажет, о чём будет вся передача. Ведущий задаёт несколько общих вопросов, а затем говорит что-то вроде «Let's go to our first caller». Дозвонившийся называет имя, часто район города, и задаёт один практический вопрос. Эксперт отвечает советами, обычно двумя-тремя пунктами. В конце ведущий всех благодарит и говорит, что будет дальше.",
          uz: "Qo‘ng‘iroqli sog‘liq ko‘rsatuvi doim bir xil tuzilishga ega va buni bilish tushunishga juda yordam beradi. Avval boshlovchi ko‘rsatuv nomini, radiostansiyani va o‘z ismini aytadi. Keyin mavzuni e’lon qilib, mehmonni — odatda shifokor yoki boshqa mutaxassisni tanishtiradi: bu yerda diqqat bilan tinglang, chunki bu butun ko‘rsatuv nima haqida bo‘lishini aytadi. Boshlovchi bir necha umumiy savol beradi, so‘ng “Let's go to our first caller” kabi gap aytadi. Qo‘ng‘iroq qiluvchi ismini, ko‘pincha shahar tumanini aytib, bitta amaliy savol beradi. Mutaxassis maslahat bilan javob beradi, odatda ikki-uch band qilib. Oxirida boshlovchi hammaga rahmat aytib, keyingi mavzuni e’lon qiladi.",
        },
        rules: [
          {
            en: "Shape: intro → topic and guest → general questions → caller → advice → close",
            ru: "Схема: вступление → тема и гость → общие вопросы → звонок → советы → завершение",
            uz: "Tuzilishi: kirish → mavzu va mehmon → umumiy savollar → qo‘ng‘iroq → maslahatlar → yakun",
          },
          {
            en: "Presenter: Welcome to… · Our guest today is… · Let's go to our first caller. · You're on the air.",
            ru: "Ведущий: Welcome to… · Our guest today is… · Let's go to our first caller. · You're on the air (вы в эфире).",
            uz: "Boshlovchi: Welcome to… · Our guest today is… · Let's go to our first caller. · You're on the air (efirdasiz).",
          },
          {
            en: "Caller: Hello, I'm … from … · My question is about… · What do you recommend?",
            ru: "Дозвонившийся: Hello, I'm … from … · My question is about… · What do you recommend?",
            uz: "Qo‘ng‘iroq qiluvchi: Hello, I'm … from … · My question is about… · What do you recommend?",
          },
          {
            en: "Numbers often matter: nine and a half hours, every thirty minutes, two thousand workers, two minutes.",
            ru: "Числа часто важны: nine and a half hours, every thirty minutes, two thousand workers, two minutes.",
            uz: "Raqamlar ko‘pincha muhim: nine and a half hours, every thirty minutes, two thousand workers, two minutes.",
          },
        ],
        pattern: "intro → guest → caller's question → advice (First… Second…) → close",
      },
      {
        t: "explain",
        head: { en: "Giving advice and opinions", ru: "Как давать советы и высказывать мнение", uz: "Maslahat berish va fikr bildirish" },
        body: {
          en: "Experts rarely give orders. They use softer advice forms. You should / you ought to + infinitive without to… wait: ought takes to (you ought to walk more), should does not (you should walk more). Why don't you…? is friendly and starts a question. If I were you, I'd… is the classic advice form — after if we use were for all persons, not was. Two forms need the -ing: it's worth + -ing (it's worth taking a break) and I'd recommend + -ing (I'd recommend standing up). Be careful: in English we do not say «I recommend you to stand up»; say I recommend standing up or I recommend that you stand up. Finally, advice is uncountable: some advice, a piece of advice — never «an advice» or «advices».",
          ru: "Эксперты редко приказывают. Они используют мягкие формы совета. You should + инфинитив без to (you should walk more), а you ought to — с to (you ought to walk more). Why don't you…? звучит дружелюбно и начинает вопрос. If I were you, I'd… — классическая форма совета: после if ставится were для всех лиц, а не was. Две конструкции требуют -ing: it's worth + -ing (it's worth taking a break) и I'd recommend + -ing (I'd recommend standing up). Осторожно: по-английски нельзя сказать «I recommend you to stand up»; говорите I recommend standing up или I recommend that you stand up. И наконец, advice неисчисляемо: some advice, a piece of advice — никогда «an advice» или «advices».",
          uz: "Mutaxassislar kamdan-kam buyruq beradi. Ular yumshoqroq maslahat shakllarini ishlatadi. You should dan keyin to siz infinitiv keladi (you should walk more), you ought to esa to bilan keladi (you ought to walk more). Why don't you…? do‘stona eshitiladi va savol bo‘lib boshlanadi. If I were you, I'd… — klassik maslahat shakli: if dan keyin barcha shaxslar uchun was emas, were ishlatiladi. Ikkita qurilma -ing talab qiladi: it's worth + -ing (it's worth taking a break) va I'd recommend + -ing (I'd recommend standing up). Ehtiyot bo‘ling: ingliz tilida «I recommend you to stand up» deyilmaydi; I recommend standing up yoki I recommend that you stand up deng. Nihoyat, advice sanalmaydi: some advice, a piece of advice — «an advice» yoki «advices» hech qachon.",
        },
        rules: [
          {
            en: "You should stand up. · You ought TO stand up. · Why don't you set a reminder?",
            ru: "You should stand up. · You ought TO stand up. · Why don't you set a reminder? (Почему бы тебе не поставить напоминание?)",
            uz: "You should stand up. · You ought TO stand up. · Why don't you set a reminder? (Eslatma qo‘ysangiz-chi?)",
          },
          {
            en: "If I were you, I'd see a doctor. (were for I / he / she, not was)",
            ru: "If I were you, I'd see a doctor. (were для I / he / she, а не was)",
            uz: "If I were you, I'd see a doctor. (I / he / she uchun was emas, were)",
          },
          {
            en: "It's worth + -ing · I'd recommend + -ing · NOT «I recommend you to…», NOT «It's worth to…»",
            ru: "It's worth + -ing · I'd recommend + -ing · НЕ «I recommend you to…», НЕ «It's worth to…»",
            uz: "It's worth + -ing · I'd recommend + -ing · «I recommend you to…» va «It's worth to…» — XATO",
          },
          {
            en: "advice is uncountable: some advice, a piece of advice, a lot of good advice.",
            ru: "advice неисчисляемо: some advice, a piece of advice, a lot of good advice.",
            uz: "advice sanalmaydi: some advice, a piece of advice, a lot of good advice.",
          },
        ],
        pattern: "I'd recommend + -ing · it's worth + -ing · if I were you, I'd + verb",
      },
      {
        t: "listen", title: "Health Matters: are we sitting too much?",
        intro: {
          en: "Olga Petrova presents Health Matters on City Radio. Her guest is Dr Rustam Yusupov, and a listener called Madina phones in with a question about her desk job. Listen for the numbers from the study and for the doctor's two main pieces of advice.",
          ru: "Ольга Петрова ведёт передачу Health Matters на City Radio. Её гость — доктор Рустам Юсупов, а слушательница Мадина звонит с вопросом о своей сидячей работе. Слушайте числа из исследования и два главных совета врача.",
          uz: "Olga Petrova City Radio da Health Matters ko‘rsatuvini olib boradi. Uning mehmoni — doktor Rustam Yusupov, Madina ismli tinglovchi esa ofisdagi ishi haqida savol bilan qo‘ng‘iroq qiladi. Tadqiqotdagi raqamlarga va shifokorning ikkita asosiy maslahatiga quloq soling.",
        },
        lines: [
          { who: "Olga", voice: "f", text: "Good afternoon, and welcome to Health Matters on City Radio. I'm Olga Petrova, and every Wednesday we answer your health questions.", tr: { ru: "Добрый день, добро пожаловать в Health Matters на City Radio. Я Ольга Петрова, и каждую среду мы отвечаем на ваши вопросы о здоровье.", uz: "Xayrli kun, City Radio dagi Health Matters ko‘rsatuviga xush kelibsiz. Men Olga Petrovaman, har chorshanba sog‘liq haqidagi savollaringizga javob beramiz." } },
          { who: "Olga", voice: "f", text: "Today's topic is simple: sitting. Our guest is Dr Rustam Yusupov from the city hospital. Welcome, doctor.", tr: { ru: "Тема сегодня простая: сидение. Наш гость — доктор Рустам Юсупов из городской больницы. Добро пожаловать, доктор.", uz: "Bugungi mavzu oddiy: o‘tirish. Mehmonimiz — shahar shifoxonasidan doktor Rustam Yusupov. Xush kelibsiz, doktor." } },
          { who: "Rustam", voice: "m", text: "Thank you, Olga. It's a pleasure to be here.", tr: { ru: "Спасибо, Ольга. Рад быть здесь.", uz: "Rahmat, Olga. Bu yerda bo‘lganimdan xursandman." } },
          { who: "Olga", voice: "f", text: "So, is sitting really as bad for us as the newspapers say?", tr: { ru: "Итак, сидение действительно так вредно, как пишут газеты?", uz: "Xo‘sh, o‘tirish gazetalar yozganchalik zararlimi?" } },
          { who: "Rustam", voice: "m", text: "Sitting itself is not the enemy. The problem is sitting without moving for hours. In a study of two thousand office workers last year, the average person sat for nine and a half hours a day.", tr: { ru: "Само по себе сидение не враг. Проблема — сидеть часами без движения. В исследовании двух тысяч офисных работников в прошлом году средний человек сидел девять с половиной часов в день.", uz: "O‘tirishning o‘zi dushman emas. Muammo — soatlab qimirlamay o‘tirish. O‘tgan yili ikki ming ofis xodimi ustida o‘tkazilgan tadqiqotda o‘rtacha odam kuniga to‘qqiz yarim soat o‘tirgan." } },
          { who: "Olga", voice: "f", text: "Nine and a half hours! That's longer than a working day.", tr: { ru: "Девять с половиной часов! Это дольше рабочего дня.", uz: "To‘qqiz yarim soat! Bu ish kunidan ham uzoqroq." } },
          { who: "Rustam", voice: "m", text: "It includes the journey to work, lunch and the evening in front of the television. And people with a desk job often have poor posture, so they get back pain and stiff shoulders.", tr: { ru: "Сюда входит дорога на работу, обед и вечер перед телевизором. И у людей с сидячей работой часто плохая осанка, поэтому у них болит спина и затекают плечи.", uz: "Bunga ishga borish yo‘li, tushlik va televizor oldidagi kech ham kiradi. Ofisda ishlaydiganlarning qomati ko‘pincha noto‘g‘ri bo‘ladi, shuning uchun beli og‘riydi va yelkalari qotib qoladi." } },
          { who: "Olga", voice: "f", text: "Let's go to our first caller. Madina from Chilanzar, you're on the air.", tr: { ru: "Перейдём к первому звонку. Мадина из Чиланзара, вы в эфире.", uz: "Birinchi qo‘ng‘iroqqa o‘tamiz. Chilonzordan Madina, siz efirdasiz." } },
          { who: "Madina", voice: "f2", text: "Hello. My question is about my job. I work at a computer from nine to six, and by Friday my back really hurts. What do you recommend?", tr: { ru: "Здравствуйте. Мой вопрос о работе. Я работаю за компьютером с девяти до шести, и к пятнице спина очень болит. Что вы посоветуете?", uz: "Assalomu alaykum. Savolim ishim haqida. To‘qqizdan oltigacha kompyuterda ishlayman, jumaga borib belim qattiq og‘riydi. Nima maslahat berasiz?" } },
          { who: "Rustam", voice: "m", text: "Thanks for your call, Madina. First, I'd recommend standing up every thirty minutes, even for two minutes. Two minutes of walking is enough to improve your circulation.", tr: { ru: "Спасибо за звонок, Мадина. Во-первых, я бы советовал вставать каждые тридцать минут, хотя бы на две минуты. Двух минут ходьбы достаточно, чтобы улучшить кровообращение.", uz: "Qo‘ng‘irog‘ingiz uchun rahmat, Madina. Birinchidan, har o‘ttiz daqiqada, hech bo‘lmasa ikki daqiqaga turishni maslahat beraman. Qon aylanishini yaxshilash uchun ikki daqiqa yurish kifoya." } },
          { who: "Madina", voice: "f2", text: "The trouble is that I always forget.", tr: { ru: "Беда в том, что я всё время забываю.", uz: "Muammo shundaki, men doim unutaman." } },
          { who: "Rustam", voice: "m", text: "Then set a reminder on your phone. Second, check your screen: the top of it ought to be at the level of your eyes, so that you aren't looking down all day.", tr: { ru: "Тогда поставьте напоминание на телефоне. Во-вторых, проверьте экран: его верх должен быть на уровне глаз, чтобы вы не смотрели вниз весь день.", uz: "Unda telefoningizga eslatma qo‘ying. Ikkinchidan, ekraningizni tekshiring: uning yuqori qismi ko‘z sathida bo‘lishi kerak, shunda kun bo‘yi pastga qaramaysiz." } },
          { who: "Olga", voice: "f", text: "And what about exercise after work? Is it worth going to the gym if you've been sitting all day?", tr: { ru: "А что насчёт тренировок после работы? Стоит ли идти в зал, если весь день просидел?", uz: "Ishdan keyingi mashq-chi? Kun bo‘yi o‘tirgan bo‘lsangiz, zalga borish arziydimi?" } },
          { who: "Rustam", voice: "m", text: "It's definitely worth going, but one hour in the gym doesn't cancel nine hours in a chair. If I were you, I'd do both: short breaks during the day and exercise in the evening.", tr: { ru: "Идти определённо стоит, но час в зале не отменяет девяти часов в кресле. На вашем месте я бы делал и то, и другое: короткие перерывы днём и тренировку вечером.", uz: "Borish, albatta, arziydi, lekin zaldagi bir soat kursidagi to‘qqiz soatni bekor qilmaydi. Sizning o‘rningizda bo‘lsam, ikkalasini ham qilardim: kunduzi qisqa tanaffuslar va kechqurun mashq." } },
          { who: "Madina", voice: "f2", text: "That's really helpful. Thank you very much.", tr: { ru: "Это очень полезно. Большое спасибо.", uz: "Bu juda foydali bo‘ldi. Katta rahmat." } },
          { who: "Olga", voice: "f", text: "Thank you, Madina, and thank you, Dr Yusupov. After the news we'll be talking about sleep. You're listening to Health Matters.", tr: { ru: "Спасибо, Мадина, и спасибо вам, доктор Юсупов. После новостей поговорим о сне. Вы слушаете Health Matters.", uz: "Rahmat, Madina, rahmat, doktor Yusupov. Yangiliklardan keyin uyqu haqida gaplashamiz. Siz Health Matters ni tinglayapsiz." } },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Welcome to Health Matters on City Radio.", tr: { ru: "Добро пожаловать в Health Matters на City Radio.", uz: "City Radio dagi Health Matters ko‘rsatuviga xush kelibsiz." }, hl: "Welcome to" },
          { en: "Our guest is Dr Rustam Yusupov from the city hospital.", tr: { ru: "Наш гость — доктор Рустам Юсупов из городской больницы.", uz: "Mehmonimiz — shahar shifoxonasidan doktor Rustam Yusupov." }, hl: "Our guest is" },
          {
            en: "The average person sat for nine and a half hours a day.", tr: { ru: "Средний человек сидел девять с половиной часов в день.", uz: "O‘rtacha odam kuniga to‘qqiz yarim soat o‘tirgan." }, hl: "The average person",
            note: {
              en: "A fact from research: it has a number and it can be checked.",
              ru: "Факт из исследования: есть число, и его можно проверить.",
              uz: "Tadqiqotdagi fakt: raqami bor va uni tekshirish mumkin.",
            },
          },
          { en: "People with a desk job often have poor posture.", tr: { ru: "У людей с сидячей работой часто плохая осанка.", uz: "Ofisda ishlaydiganlarning qomati ko‘pincha noto‘g‘ri bo‘ladi." }, hl: "poor posture" },
          { en: "They get back pain and stiff shoulders.", tr: { ru: "У них болит спина и затекают плечи.", uz: "Ularning beli og‘riydi va yelkalari qotib qoladi." }, hl: "stiff" },
          { en: "Let's go to our first caller.", tr: { ru: "Перейдём к первому звонку.", uz: "Birinchi qo‘ng‘iroqqa o‘tamiz." }, hl: "our first caller" },
          {
            en: "First, I'd recommend standing up every thirty minutes.", tr: { ru: "Во-первых, я бы советовал вставать каждые тридцать минут.", uz: "Birinchidan, har o‘ttiz daqiqada turishni maslahat beraman." }, hl: "I'd recommend standing up",
            note: {
              en: "recommend + -ing. Never «I recommend you to stand up».",
              ru: "recommend + -ing. Никогда «I recommend you to stand up».",
              uz: "recommend + -ing. «I recommend you to stand up» hech qachon.",
            },
          },
          { en: "Two minutes of walking is enough to improve your circulation.", tr: { ru: "Двух минут ходьбы достаточно, чтобы улучшить кровообращение.", uz: "Qon aylanishini yaxshilash uchun ikki daqiqa yurish kifoya." }, hl: "circulation" },
          { en: "Then set a reminder on your phone.", tr: { ru: "Тогда поставьте напоминание на телефоне.", uz: "Unda telefoningizga eslatma qo‘ying." }, hl: "a reminder" },
          { en: "The top of your screen ought to be at the level of your eyes.", tr: { ru: "Верх экрана должен быть на уровне глаз.", uz: "Ekraningizning yuqori qismi ko‘z sathida bo‘lishi kerak." }, hl: "ought to be" },
          {
            en: "It's definitely worth going to the gym after work.", tr: { ru: "В зал после работы определённо стоит ходить.", uz: "Ishdan keyin zalga borish, albatta, arziydi." }, hl: "worth going",
            note: {
              en: "it's worth + -ing. Not «it's worth to go».",
              ru: "it's worth + -ing. Не «it's worth to go».",
              uz: "it's worth + -ing. «it's worth to go» emas.",
            },
          },
          { en: "If I were you, I'd take short breaks during the day.", tr: { ru: "На вашем месте я бы делал короткие перерывы в течение дня.", uz: "Sizning o‘rningizda bo‘lsam, kun davomida qisqa tanaffuslar qilardim." }, hl: "If I were you" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "posture", ipa: "/ˈpɒs.tʃər/", pos: "noun (uncountable)",
            def: { en: "the way you hold your back, shoulders and head when you sit or stand", ru: "то, как вы держите спину, плечи и голову, когда сидите или стоите; осанка", uz: "o‘tirganda yoki turganda bel, yelka va boshni tutish holati; qomat" },
            tr: { ru: "осанка", uz: "qomat" },
            ex: "Her posture improved after a month of yoga.", exTr: { ru: "Её осанка улучшилась после месяца йоги.", uz: "Bir oylik yogadan keyin uning qomati yaxshilandi." },
          },
          {
            w: "desk job", ipa: "/ˈdesk dʒɒb/", pos: "noun",
            def: { en: "a job in which you sit at a desk most of the day", ru: "работа, при которой вы большую часть дня сидите за столом; сидячая работа", uz: "kunning ko‘p qismida stol yonida o‘tiriladigan ish" },
            tr: { ru: "сидячая работа", uz: "ofis ishi" },
            ex: "A desk job is comfortable, but it is not healthy.", exTr: { ru: "Сидячая работа удобна, но не полезна.", uz: "Ofis ishi qulay, lekin foydali emas." },
          },
          {
            w: "stiff", ipa: "/stɪf/", pos: "adjective",
            def: { en: "difficult to move, and often a little painful", ru: "трудно двигающийся и часто слегка болезненный; затёкший, одеревеневший", uz: "qimirlatish qiyin va ko‘pincha biroz og‘riyotgan; qotib qolgan" },
            tr: { ru: "затёкший", uz: "qotib qolgan" },
            ex: "My neck is stiff after sleeping on the sofa.", exTr: { ru: "У меня затекла шея после сна на диване.", uz: "Divanda uxlagach bo‘ynim qotib qoldi." },
          },
          {
            w: "back pain", ipa: "/ˈbæk peɪn/", pos: "noun (uncountable)",
            def: { en: "pain in the part of your body between your neck and your legs", ru: "боль в спине", uz: "bel og‘rig‘i" },
            tr: { ru: "боль в спине", uz: "bel og‘rig‘i" },
            ex: "Back pain is the commonest problem of office workers.", exTr: { ru: "Боль в спине — самая частая проблема офисных работников.", uz: "Bel og‘rig‘i — ofis xodimlarining eng keng tarqalgan muammosi." },
          },
          {
            w: "circulation", ipa: "/ˌsɜː.kjəˈleɪ.ʃən/", pos: "noun (uncountable)",
            def: { en: "the movement of blood around your body", ru: "движение крови по организму; кровообращение", uz: "qonning tana bo‘ylab harakati; qon aylanishi" },
            tr: { ru: "кровообращение", uz: "qon aylanishi" },
            ex: "Walking is very good for your circulation.", exTr: { ru: "Ходьба очень полезна для кровообращения.", uz: "Yurish qon aylanishi uchun juda foydali." },
          },
          {
            w: "reminder", ipa: "/rɪˈmaɪn.dər/", pos: "noun",
            def: { en: "a message or signal that helps you not to forget something", ru: "сообщение или сигнал, который помогает не забыть; напоминание", uz: "biror narsani unutmaslikka yordam beradigan xabar yoki signal; eslatma" },
            tr: { ru: "напоминание", uz: "eslatma" },
            ex: "I set a reminder for my dentist appointment.", exTr: { ru: "Я поставил напоминание о визите к стоматологу.", uz: "Tish shifokoriga borish uchun eslatma qo‘ydim." },
          },
          {
            w: "recommend", ipa: "/ˌrek.əˈmend/", pos: "verb",
            def: { en: "to say that something is good and that someone should try it", ru: "сказать, что что-то хорошо и это стоит попробовать; рекомендовать", uz: "biror narsa yaxshi ekanini va sinab ko‘rish kerakligini aytmoq; tavsiya qilmoq" },
            tr: { ru: "рекомендовать", uz: "tavsiya qilmoq" },
            ex: "I'd recommend walking for twenty minutes a day.", exTr: { ru: "Я бы советовал ходить пешком двадцать минут в день.", uz: "Kuniga yigirma daqiqa piyoda yurishni tavsiya qilardim." },
          },
          {
            w: "worth", ipa: "/wɜːθ/", pos: "adjective",
            def: { en: "good enough to spend time or money on; used as it's worth + -ing", ru: "стоящий того, чтобы потратить время или деньги; используется как it's worth + -ing", uz: "vaqt yoki pul sarflashga arziydigan; it's worth + -ing shaklida ishlatiladi" },
            tr: { ru: "стоящий", uz: "arziydigan" },
            ex: "It's worth asking your doctor first.", exTr: { ru: "Стоит сначала спросить врача.", uz: "Avval shifokoringizdan so‘rash arziydi." },
          },
          {
            w: "advice", ipa: "/ədˈvaɪs/", pos: "noun (uncountable)",
            def: { en: "an opinion about what someone should do", ru: "мнение о том, что следует сделать; совет", uz: "kimdir nima qilishi kerakligi haqidagi fikr; maslahat" },
            tr: { ru: "совет", uz: "maslahat" },
            ex: "She gave me some very good advice.", exTr: { ru: "Она дала мне очень хороший совет.", uz: "U menga juda yaxshi maslahat berdi." },
          },
          {
            w: "caller", ipa: "/ˈkɔː.lər/", pos: "noun",
            def: { en: "a person who telephones a radio programme or an office", ru: "человек, который звонит на радио или в офис; дозвонившийся", uz: "radio ko‘rsatuviga yoki ofisga qo‘ng‘iroq qiluvchi odam" },
            tr: { ru: "позвонивший", uz: "qo‘ng‘iroq qiluvchi" },
            ex: "Our next caller is Timur from Samarkand.", exTr: { ru: "Наш следующий звонок — Тимур из Самарканда.", uz: "Keyingi qo‘ng‘iroq qiluvchimiz — Samarqanddan Temur." },
          },
          {
            w: "on the air", ipa: "/ɒn ðiː ˈeə/", pos: "phrase",
            def: { en: "being broadcast on radio or television right now", ru: "в эфире прямо сейчас", uz: "hozir efirda bo‘lmoq" },
            tr: { ru: "в эфире", uz: "efirda" },
            ex: "You're on the air — go ahead with your question.", exTr: { ru: "Вы в эфире — задавайте свой вопрос.", uz: "Siz efirdasiz — savolingizni bering." },
          },
          {
            w: "average", ipa: "/ˈæv.ər.ɪdʒ/", pos: "adjective / noun",
            def: { en: "typical; the middle amount when you add numbers and divide them", ru: "типичный; среднее значение, если сложить числа и разделить", uz: "odatiy; raqamlarni qo‘shib bo‘lganda chiqadigan o‘rtacha miqdor" },
            tr: { ru: "средний", uz: "o‘rtacha" },
            ex: "The average student sleeps six hours a night.", exTr: { ru: "Средний студент спит шесть часов за ночь.", uz: "O‘rtacha talaba kechasiga olti soat uxlaydi." },
          },
          {
            w: "take a break", ipa: "/ˌteɪk ə ˈbreɪk/", pos: "phrase",
            def: { en: "to stop working for a short time and rest", ru: "ненадолго прекратить работу и отдохнуть; сделать перерыв", uz: "qisqa vaqtga ishni to‘xtatib, dam olmoq; tanaffus qilmoq" },
            tr: { ru: "сделать перерыв", uz: "tanaffus qilmoq" },
            ex: "Take a break every half an hour and walk a little.", exTr: { ru: "Делайте перерыв каждые полчаса и немного пройдитесь.", uz: "Har yarim soatda tanaffus qiling va biroz yuring." },
          },
          {
            w: "ought to", ipa: "/ˈɔːt tuː/", pos: "modal verb",
            def: { en: "should; used to say what is the right thing to do", ru: "следует; говорит о том, как правильно поступить", uz: "kerak; qanday qilish to‘g‘ri ekanini bildiradi" },
            tr: { ru: "следует", uz: "kerak" },
            ex: "You ought to see a doctor about that cough.", exTr: { ru: "Тебе следует показать этот кашель врачу.", uz: "O‘sha yo‘tal bo‘yicha shifokorga ko‘rinishing kerak." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He gave me an advice about my back.", right: "He gave me some advice about my back.",
            why: {
              en: "advice is uncountable: some advice, good advice, a piece of advice. Never «an advice» or «advices».",
              ru: "advice неисчисляемо: some advice, good advice, a piece of advice. Никогда «an advice» или «advices».",
              uz: "advice sanalmaydi: some advice, good advice, a piece of advice. «an advice» yoki «advices» hech qachon.",
            },
          },
          {
            wrong: "I recommend you to stand up every hour.", right: "I recommend standing up every hour.",
            why: {
              en: "recommend takes -ing or that + clause: I recommend standing up / I recommend that you stand up.",
              ru: "После recommend идёт -ing или that + придаточное: I recommend standing up / I recommend that you stand up.",
              uz: "recommend dan keyin -ing yoki that + ergash gap keladi: I recommend standing up / I recommend that you stand up.",
            },
          },
          {
            wrong: "You should to drink more water.", right: "You should drink more water.",
            why: {
              en: "should is followed by the bare infinitive. Only ought takes to: you ought to drink more water.",
              ru: "После should идёт инфинитив без to. Частица to нужна только с ought: you ought to drink more water.",
              uz: "should dan keyin to siz infinitiv keladi. to faqat ought bilan kerak: you ought to drink more water.",
            },
          },
          {
            wrong: "If I was you, I would see a doctor.", right: "If I were you, I would see a doctor.",
            why: {
              en: "In this advice form English keeps the old form were for every person: if I were you, if he were you.",
              ru: "В этой форме совета английский сохраняет старую форму were для всех лиц: if I were you, if he were you.",
              uz: "Bu maslahat shaklida ingliz tili barcha shaxslar uchun eski were shaklini saqlaydi: if I were you, if he were you.",
            },
          },
          {
            wrong: "It's worth to take a short break.", right: "It's worth taking a short break.",
            why: {
              en: "worth is always followed by the -ing form: it's worth trying, it's worth seeing, it's worth doing.",
              ru: "После worth всегда идёт форма -ing: it's worth trying, it's worth seeing, it's worth doing.",
              uz: "worth dan keyin doim -ing shakli keladi: it's worth trying, it's worth seeing, it's worth doing.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e1", kind: "mc", instr: CHOOSE,
          prompt: "Who is the guest on the programme?",
          options: ["A doctor from the city hospital.", "A caller from Chilanzar.", "A sports coach.", "A nutrition teacher."], answer: 0,
          hint: { en: "Listen to the second thing the presenter says.", ru: "Послушайте вторую реплику ведущей.", uz: "Boshlovchining ikkinchi gapini tinglang." },
          why: { en: "“Our guest is Dr Rustam Yusupov from the city hospital.”", ru: "«Наш гость — доктор Рустам Юсупов из городской больницы».", uz: "«Mehmonimiz — shahar shifoxonasidan doktor Rustam Yusupov»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e2", kind: "mc", instr: CHOOSE,
          prompt: "In the study, how long did the average office worker sit each day?",
          options: ["Nine and a half hours.", "Two hours.", "Six hours.", "Thirty minutes."], answer: 0,
          wrong: { 3: { en: "Thirty minutes is how often the doctor says you should stand up.", ru: "Тридцать минут — это как часто врач советует вставать.", uz: "O‘ttiz daqiqa — shifokor qanchalik tez-tez turishni maslahat bergani." } },
          hint: { en: "The number comes just after two thousand office workers.", ru: "Число идёт сразу после two thousand office workers.", uz: "Raqam two thousand office workers dan keyin keladi." },
          why: { en: "“The average person sat for nine and a half hours a day.”", ru: "«Средний человек сидел девять с половиной часов в день».", uz: "«O‘rtacha odam kuniga to‘qqiz yarim soat o‘tirgan»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e3", kind: "mc", instr: CHOOSE,
          prompt: "Why does Madina phone the programme?",
          options: ["Her back hurts by the end of the week.", "She has stopped going to the gym.", "She wants to change her job.", "She can't sleep at night."], answer: 0,
          hint: { en: "She describes her working day first.", ru: "Сначала она описывает свой рабочий день.", uz: "U avval ish kunini tasvirlaydi." },
          why: { en: "“I work at a computer from nine to six, and by Friday my back really hurts.”", ru: "«Я работаю за компьютером с девяти до шести, и к пятнице спина очень болит».", uz: "«To‘qqizdan oltigacha kompyuterda ishlayman, jumaga borib belim qattiq og‘riydi»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e4", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which pieces of advice does the doctor give Madina?",
          options: [
            "Stand up every thirty minutes.",
            "Set a reminder on your phone.",
            "Put the top of the screen at eye level.",
            "Stop going to the gym after work.",
            "Sit still for nine hours a day.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Three of them are real advice; two are the opposite of what he says.", ru: "Три из них — настоящие советы; два — противоположны тому, что он говорит.", uz: "Uchtasi haqiqiy maslahat; ikkitasi u aytganining teskarisi." },
          why: {
            en: "He recommends standing up, setting a reminder and raising the screen. He says the gym is definitely worth going to.",
            ru: "Он советует вставать, ставить напоминание и поднять экран. Он говорит, что в зал определённо стоит ходить.",
            uz: "U turishni, eslatma qo‘yishni va ekranni ko‘tarishni maslahat beradi. Zalga borish, albatta, arziydi, deydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e5", kind: "listen", instr: LISTEN,
          say: "First, I'd recommend standing up every thirty minutes, even for two minutes.",
          prompt: "How often does the doctor recommend standing up?",
          options: ["Every thirty minutes.", "Every two hours.", "Twice a day.", "Every nine hours."], answer: 0,
          hint: { en: "Listen for the word every.", ru: "Слушайте слово every.", uz: "every so‘ziga quloq soling." },
          why: { en: "Two minutes is how long; thirty minutes is how often.", ru: "Две минуты — сколько времени; тридцать минут — как часто.", uz: "Ikki daqiqa — qancha vaqt; o‘ttiz daqiqa — qanchalik tez-tez." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e6", kind: "listen", instr: LISTEN,
          say: "If I were you, I'd do both: short breaks during the day and exercise in the evening.",
          prompt: "What does the speaker advise?",
          options: ["Breaks in the day and exercise in the evening.", "Only exercise in the evening.", "Only short breaks in the day.", "Neither breaks nor exercise."], answer: 0,
          wrong: { 1: { en: "He says both, not only one of them.", ru: "Он говорит both — и то, и другое, а не что-то одно.", uz: "U both deydi — faqat bittasi emas, ikkalasi ham." } },
          hint: { en: "Listen for both.", ru: "Слушайте слово both.", uz: "both so‘ziga quloq soling." },
          why: { en: "If I were you, I'd… is a standard way of giving advice.", ru: "If I were you, I'd… — стандартный способ дать совет.", uz: "If I were you, I'd… — maslahat berishning odatiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e7", kind: "dict", instr: DICT,
          say: "It's worth taking a short break every half an hour.",
          answer: ["It's worth taking a short break every half an hour.", "It is worth taking a short break every half an hour."],
          hint: { en: "Nine words. After worth comes an -ing form.", ru: "Девять слов. После worth идёт форма -ing.", uz: "To‘qqizta so‘z. worth dan keyin -ing shakli keladi." },
          why: { en: "it's worth + -ing: worth taking, worth trying, worth seeing.", ru: "it's worth + -ing: worth taking, worth trying, worth seeing.", uz: "it's worth + -ing: worth taking, worth trying, worth seeing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e8", kind: "dict", instr: DICT,
          say: "If I were you, I would set a reminder on my phone.",
          answer: ["If I were you, I would set a reminder on my phone.", "If I were you, I'd set a reminder on my phone."],
          hint: { en: "Eleven words. After if we use were, not was.", ru: "Одиннадцать слов. После if ставим were, а не was.", uz: "O‘n bitta so‘z. if dan keyin was emas, were qo‘yamiz." },
          why: { en: "If I were you, I would… is the classic advice pattern.", ru: "If I were you, I would… — классическая формула совета.", uz: "If I were you, I would… — klassik maslahat qolipi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e9", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "The doctor gave me some very useful ___ about my posture.",
          answer: ["advice"],
          tr: { ru: "Врач дал мне очень полезный совет о моей осанке.", uz: "Shifokor qomatim haqida juda foydali maslahat berdi." },
          hint: { en: "An uncountable noun that cannot take a or -s.", ru: "Неисчисляемое существительное: без a и без -s.", uz: "Sanalmaydigan ot: a ham, -s ham olmaydi." },
          why: { en: "some advice, good advice, a piece of advice.", ru: "some advice, good advice, a piece of advice.", uz: "some advice, good advice, a piece of advice." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e10", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "It's ___ going to the gym, even after a long day at a desk.",
          answer: ["worth"],
          tr: { ru: "В зал стоит ходить, даже после долгого дня за столом.", uz: "Stol yonidagi uzun kundan keyin ham zalga borish arziydi." },
          hint: { en: "It's ___ + -ing = it is a good idea.", ru: "It's ___ + -ing — это хорошая идея.", uz: "It's ___ + -ing — bu yaxshi fikr." },
          why: { en: "it's worth going / taking / trying (always -ing).", ru: "it's worth going / taking / trying (всегда -ing).", uz: "it's worth going / taking / trying (doim -ing)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e11", kind: "match",
          instr: { en: "Match the advice phrases with the way they continue.", ru: "Соедините фразы-советы с их продолжением.", uz: "Maslahat iboralarini davomi bilan moslang." },
          pairs: [
            { en: "You should", m: { en: "+ stand up (no to)", ru: "+ stand up (без to)", uz: "+ stand up (to siz)" } },
            { en: "You ought", m: { en: "+ to stand up (with to)", ru: "+ to stand up (с to)", uz: "+ to stand up (to bilan)" } },
            { en: "It's worth", m: { en: "+ standing up (-ing form)", ru: "+ standing up (форма -ing)", uz: "+ standing up (-ing shakli)" } },
            { en: "Why don't you", m: { en: "+ stand up? (a question)", ru: "+ stand up? (вопрос)", uz: "+ stand up? (savol)" } },
            { en: "If I were you,", m: { en: "+ I'd stand up (a second clause)", ru: "+ I'd stand up (вторая часть предложения)", uz: "+ I'd stand up (ikkinchi qism)" } },
          ],
          hint: { en: "Only one of them needs to, and only one needs -ing.", ru: "Только одной нужна to, и только одной — -ing.", uz: "Faqat bittasiga to, faqat bittasiga -ing kerak." },
          why: { en: "These five patterns cover almost all the advice you will ever need.", ru: "Эти пять конструкций покрывают почти все нужные вам советы.", uz: "Bu beshta qolip sizga kerak bo‘ladigan deyarli barcha maslahatlarni qamrab oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e12", kind: "fix", instr: FIX,
          sentence: "If I was you, I would see a doctor.", at: 2, answer: ["were"],
          hint: { en: "This is the special advice form of be.", ru: "Это особая форма be в совете.", uz: "Bu maslahatdagi be fe’lining maxsus shakli." },
          why: { en: "If I were you… — were for all persons here.", ru: "If I were you… — здесь were для всех лиц.", uz: "If I were you… — bu yerda barcha shaxslar uchun were." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e13", kind: "fix", instr: FIX,
          sentence: "It is worth take a short break every hour.", at: 3, answer: ["taking"],
          hint: { en: "What form always follows worth?", ru: "Какая форма всегда идёт после worth?", uz: "worth dan keyin doim qaysi shakl keladi?" },
          why: { en: "it's worth + -ing: worth taking a break.", ru: "it's worth + -ing: worth taking a break.", uz: "it's worth + -ing: worth taking a break." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-health-listen-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "recommend", "for", "back", "pain?"],
          tr: { ru: "Что вы посоветуете при боли в спине?", uz: "Bel og‘rig‘ida nima maslahat berasiz?" },
          hint: { en: "What + do + you + verb + for + problem?", ru: "What + do + you + глагол + for + проблема?", uz: "What + do + you + fe’l + for + muammo?" },
          why: { en: "This is exactly how Madina asks her question on the programme.", ru: "Именно так Мадина задаёт свой вопрос в передаче.", uz: "Madina ko‘rsatuvda savolini aynan shunday beradi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat the doctor's advice. Keep the rhythm soft: advice sounds polite, not like an order.",
          ru: "Послушайте и повторите советы врача. Сохраняйте мягкий ритм: совет звучит вежливо, а не как приказ.",
          uz: "Shifokorning maslahatlarini tinglang va takrorlang. Ohangni yumshoq saqlang: maslahat buyruq emas, xushmuomala eshitilishi kerak.",
        },
        lines: [
          { voice: "m", text: "I'd recommend standing up every thirty minutes.", tr: { ru: "Я бы советовал вставать каждые тридцать минут.", uz: "Har o‘ttiz daqiqada turishni maslahat beraman." } },
          { voice: "f", text: "Why don't you set a reminder on your phone?", tr: { ru: "Почему бы не поставить напоминание на телефоне?", uz: "Telefoningizga eslatma qo‘ysangiz-chi?" } },
          { voice: "m2", text: "The top of your screen ought to be at the level of your eyes.", tr: { ru: "Верх экрана должен быть на уровне глаз.", uz: "Ekraningizning yuqori qismi ko‘z sathida bo‘lishi kerak." } },
          { voice: "f2", text: "It's definitely worth taking a short break every hour.", tr: { ru: "Короткий перерыв каждый час определённо стоит делать.", uz: "Har soatda qisqa tanaffus qilish, albatta, arziydi." } },
          { voice: "m", text: "If I were you, I'd do both: breaks and evening exercise.", tr: { ru: "На вашем месте я бы делал и то, и другое: перерывы и вечерние тренировки.", uz: "Sizning o‘rningizda bo‘lsam, ikkalasini ham qilardim: tanaffuslar va kechki mashq." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "A friend writes to you: “I sit at a computer nine hours a day and my back hurts.” Write a reply (110–140 words). Use at least four advice forms from this lesson (I'd recommend + -ing, it's worth + -ing, you should, you ought to, why don't you, if I were you), and explain the reason for each piece of advice.",
          ru: "Друг пишет вам: «Я сижу за компьютером девять часов в день, и у меня болит спина». Напишите ответ (110–140 слов). Используйте минимум четыре формы совета из урока (I'd recommend + -ing, it's worth + -ing, you should, you ought to, why don't you, if I were you) и объясните причину каждого совета.",
          uz: "Do‘stingiz sizga yozadi: «Kuniga to‘qqiz soat kompyuterda o‘tiraman va belim og‘riydi». Javob yozing (110–140 so‘z). Darsdagi kamida to‘rtta maslahat shaklidan foydalaning (I'd recommend + -ing, it's worth + -ing, you should, you ought to, why don't you, if I were you) va har bir maslahat sababini tushuntiring.",
        },
        tips: [
          { en: "Remember the forms: should + verb, ought TO + verb, worth + -ing, recommend + -ing, if I were you.", ru: "Помните формы: should + глагол, ought TO + глагол, worth + -ing, recommend + -ing, if I were you.", uz: "Shakllarni eslang: should + fe’l, ought TO + fe’l, worth + -ing, recommend + -ing, if I were you." },
          { en: "Use because or so that to give the reason: stand up every half an hour so that your circulation improves.", ru: "Используйте because или so that для причины: stand up every half an hour so that your circulation improves.", uz: "Sabab uchun because yoki so that ishlating: stand up every half an hour so that your circulation improves." },
          { en: "Finish in a friendly way: Let me know how it goes. · Hope that helps!", ru: "Закончите дружелюбно: Let me know how it goes. · Hope that helps!", uz: "Do‘stona yakunlang: Let me know how it goes. · Hope that helps!" },
        ],
        model: "Hi Jasur,\n\nSorry to hear about your back. I listened to a radio programme about exactly this problem last week, so here is what the doctor said.\n\nFirst, I'd recommend standing up every thirty minutes, even for two minutes. Two minutes of walking is enough to improve your circulation. If you always forget, why don't you set a reminder on your phone?\n\nSecond, you ought to check your screen. The top of it should be at the level of your eyes, because looking down all day is terrible for your posture.\n\nThird, it's worth doing some exercise in the evening, but one hour in the gym doesn't cancel nine hours in a chair. If I were you, I'd do both.\n\nLet me know how it goes.\n\nAziz",
        modelTr: {
          ru: "Привет, Жасур! Жаль слышать про твою спину. На прошлой неделе я слушал радиопередачу как раз об этой проблеме, так что вот что сказал врач. Во-первых, я бы советовал вставать каждые тридцать минут, хотя бы на две минуты. Двух минут ходьбы достаточно, чтобы улучшить кровообращение. Если ты всё время забываешь, почему бы не поставить напоминание на телефоне? Во-вторых, тебе стоит проверить экран. Его верх должен быть на уровне глаз, потому что смотреть вниз весь день ужасно для осанки. В-третьих, вечером стоит немного позаниматься, но час в зале не отменяет девяти часов в кресле. На твоём месте я бы делал и то, и другое. Расскажи, как пойдёт. Азиз",
          uz: "Salom, Jasur! Belingni eshitib, achindim. O‘tgan haftada aynan shu muammo haqidagi radio ko‘rsatuvini tingladim, shifokor nima deganini aytib beraman. Birinchidan, har o‘ttiz daqiqada, hech bo‘lmasa ikki daqiqaga turishni maslahat beraman. Qon aylanishini yaxshilash uchun ikki daqiqa yurish kifoya. Doim unutsang, telefoningga eslatma qo‘ysang-chi? Ikkinchidan, ekraningni tekshirishing kerak. Uning yuqori qismi ko‘z sathida bo‘lishi kerak, chunki kun bo‘yi pastga qarash qomating uchun juda yomon. Uchinchidan, kechqurun biroz mashq qilish arziydi, lekin zaldagi bir soat kursidagi to‘qqiz soatni bekor qilmaydi. Sening o‘rningda bo‘lsam, ikkalasini ham qilardim. Qanday ketayotganini ayt. Aziz",
        },
      },
    ],
    quiz: [
      {
        id: "b1-health-listen-q1", kind: "mc", instr: CHOOSE,
        prompt: "I'd recommend ___ up every half an hour.",
        options: ["standing", "to stand", "stand"], answer: 0,
        hint: { en: "Which form follows recommend?", ru: "Какая форма идёт после recommend?", uz: "recommend dan keyin qaysi shakl keladi?" },
        why: { en: "recommend + -ing: I'd recommend standing up.", ru: "recommend + -ing: I'd recommend standing up.", uz: "recommend + -ing: I'd recommend standing up." },
      },
      {
        id: "b1-health-listen-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "If I ___ you, I would take a short break every hour.",
        answer: ["were"],
        tr: { ru: "На твоём месте я бы делал короткий перерыв каждый час.", uz: "Sening o‘rningda bo‘lsam, har soatda qisqa tanaffus qilardim." },
        hint: { en: "The standard advice form uses the old plural form of be.", ru: "В стандартной форме совета используется старая форма be.", uz: "Odatiy maslahat shaklida be fe’lining eski shakli ishlatiladi." },
        why: { en: "If I were you… is the form to learn; was is heard in very informal speech.", ru: "Учите форму If I were you…; was встречается в очень неформальной речи.", uz: "If I were you… shaklini yodlang; was juda norasmiy nutqda uchraydi." },
      },
      {
        id: "b1-health-listen-q3", kind: "fix", instr: FIX,
        sentence: "She gave me a very good advice yesterday.", at: 3, answer: ["some"],
        hint: { en: "advice cannot take a.", ru: "С advice нельзя a.", uz: "advice a olmaydi." },
        why: { en: "some very good advice (uncountable). Or: a very good piece of advice.", ru: "some very good advice (неисчисляемое). Или: a very good piece of advice.", uz: "some very good advice (sanalmaydi). Yoki: a very good piece of advice." },
      },
      {
        id: "b1-health-listen-q4", kind: "mc", instr: CHOOSE,
        prompt: "The movement of blood around your body is your…",
        options: ["circulation.", "posture.", "reminder.", "average."], answer: 0,
        hint: { en: "Walking is good for it.", ru: "Ходьба для этого полезна.", uz: "Yurish shu uchun foydali." },
        why: { en: "circulation = how your blood moves. posture = how you hold your body.", ru: "circulation — кровообращение. posture — осанка.", uz: "circulation — qon aylanishi. posture — qomat." },
      },
      {
        id: "b1-health-listen-q5", kind: "order", instr: ORDER_Q,
        words: ["Why", "don't", "you", "set", "a", "reminder", "on", "your", "phone?"],
        tr: { ru: "Почему бы тебе не поставить напоминание на телефоне?", uz: "Telefoningga eslatma qo‘ysang-chi?" },
        hint: { en: "Why don't you + bare verb…?", ru: "Why don't you + глагол без to…?", uz: "Why don't you + to siz fe’l…?" },
        why: { en: "Why don't you…? is a friendly way of giving advice.", ru: "Why don't you…? — дружелюбный способ дать совет.", uz: "Why don't you…? — maslahat berishning do‘stona usuli." },
      },
    ],
  },
  {
    id: "b1-habit-speak", level: "b1", unit: "b1-u15", title: "Speaking: a healthier week",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to describe your old habits with used to, say what you are accustomed to with be used to and get used to, present a realistic plan for a healthier week with be going to, and give a reason for every change.",
      ru: "Вы научитесь описывать старые привычки с used to, говорить, к чему вы привыкли, с be used to и get used to, представлять реалистичный план более здоровой недели с be going to и объяснять причину каждого изменения.",
      uz: "Siz used to bilan eski odatlaringizni tasvirlashni, be used to va get used to bilan nimaga ko‘nikkaningizni aytishni, be going to bilan sog‘lomroq hafta uchun real reja taqdim etishni va har bir o‘zgarishning sababini aytishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "used to · be used to · be going to", ru: "used to · be used to · be going to", uz: "used to · be used to · be going to" },
        body: {
          en: "Three similar-looking forms do three different jobs. used to + infinitive describes a past habit that has stopped: I used to drink four coffees a day (but I don't now). In questions and negatives the d disappears: Did you use to…? I didn't use to… be used to + -ing or a noun means «this is normal for me now»: I'm used to getting up at five. get used to + -ing is the process of becoming accustomed: I'm getting used to the new timetable. And be going to + infinitive is a plan or decision you have already made: I'm going to join a gym. Use will for a decision you make at the moment of speaking, and going to for a plan you had before.",
          ru: "Три похожие формы делают три разные работы. used to + инфинитив описывает прошлую привычку, которой больше нет: I used to drink four coffees a day (а сейчас нет). В вопросах и отрицаниях d исчезает: Did you use to…? I didn't use to… be used to + -ing или существительное значит «для меня это теперь нормально»: I'm used to getting up at five. get used to + -ing — процесс привыкания: I'm getting used to the new timetable. А be going to + инфинитив — план или решение, принятое заранее: I'm going to join a gym. Will используют для решения, принятого прямо сейчас, а going to — для плана, который был раньше.",
          uz: "Uchta o‘xshash shakl uchta turli vazifani bajaradi. used to + infinitiv to‘xtagan o‘tmishdagi odatni bildiradi: I used to drink four coffees a day (hozir esa yo‘q). So‘roq va inkorda d tushib qoladi: Did you use to…? I didn't use to… be used to + -ing yoki ot «bu men uchun endi odatiy» degani: I'm used to getting up at five. get used to + -ing — ko‘nikish jarayoni: I'm getting used to the new timetable. be going to + infinitiv esa oldindan qabul qilingan reja yoki qaror: I'm going to join a gym. Will aynan gapirayotgan paytda qabul qilingan qaror uchun, going to esa oldindan bo‘lgan reja uchun ishlatiladi.",
        },
        rules: [
          {
            en: "used to + infinitive (past habit, finished): I used to skip breakfast. · Did you use to…? · I didn't use to…",
            ru: "used to + инфинитив (прошлая привычка, закончилась): I used to skip breakfast. · Did you use to…? · I didn't use to…",
            uz: "used to + infinitiv (tugagan o‘tmish odati): I used to skip breakfast. · Did you use to…? · I didn't use to…",
          },
          {
            en: "be used to + -ing (normal for me now): I'm used to walking home. NOT «I'm used to walk home».",
            ru: "be used to + -ing (для меня теперь нормально): I'm used to walking home. НЕ «I'm used to walk home».",
            uz: "be used to + -ing (men uchun endi odatiy): I'm used to walking home. «I'm used to walk home» — XATO.",
          },
          {
            en: "get used to + -ing (becoming accustomed): It took me a month to get used to the early start.",
            ru: "get used to + -ing (привыкать): It took me a month to get used to the early start.",
            uz: "get used to + -ing (ko‘nikmoq): It took me a month to get used to the early start.",
          },
          {
            en: "be going to + infinitive (plan already made): I'm going to cut down on sugar this month.",
            ru: "be going to + инфинитив (план, принятый заранее): I'm going to cut down on sugar this month.",
            uz: "be going to + infinitiv (oldindan tuzilgan reja): I'm going to cut down on sugar this month.",
          },
        ],
        pattern: "I used to + verb · I'm used to + -ing · I'm going to + verb",
      },
      {
        t: "explain",
        head: { en: "Making a plan and justifying it", ru: "Как изложить план и обосновать его", uz: "Rejani bayon qilish va asoslash" },
        body: {
          en: "A good spoken plan has four parts, and the fourth is the one students usually forget. 1) The old habit: I used to… 2) The plan: I'm going to… / My aim is to… 3) The reason: because…, so that…, The reason is that… 4) Being realistic: say how you will deal with the difficult days. Examiners and teachers like answers with reasons and numbers: not “I'm going to do more sport”, but “I'm going to walk home three times a week, because it takes forty minutes and it's free”. Use small, countable promises. If your plan sounds impossible, nobody believes it — including you.",
          ru: "Хороший устный план состоит из четырёх частей, и четвёртую студенты обычно забывают. 1) Старая привычка: I used to… 2) План: I'm going to… / My aim is to… 3) Причина: because…, so that…, The reason is that… 4) Реалистичность: скажите, как вы справитесь с трудными днями. Экзаменаторы и преподаватели любят ответы с причинами и числами: не «I'm going to do more sport», а «I'm going to walk home three times a week, because it takes forty minutes and it's free». Берите небольшие, измеримые обещания. Если план звучит невозможно, в него никто не верит — и вы сами тоже.",
          uz: "Yaxshi og‘zaki reja to‘rt qismdan iborat va to‘rtinchisini talabalar odatda unutadi. 1) Eski odat: I used to… 2) Reja: I'm going to… / My aim is to… 3) Sabab: because…, so that…, The reason is that… 4) Reallik: qiyin kunlarni qanday yengishingizni ayting. Imtihon oluvchilar va o‘qituvchilar sabab va raqamli javoblarni yaxshi ko‘radi: «I'm going to do more sport» emas, balki «I'm going to walk home three times a week, because it takes forty minutes and it's free». Kichik, o‘lchanadigan va’dalar bering. Rejangiz imkonsiz eshitilsa, unga hech kim ishonmaydi — siz ham.",
        },
        rules: [
          {
            en: "Plan: I'm going to… · My aim is to… · I'll probably… · I'm planning to…",
            ru: "План: I'm going to… · My aim is to… (моя цель —) · I'll probably… · I'm planning to…",
            uz: "Reja: I'm going to… · My aim is to… (maqsadim —) · I'll probably… · I'm planning to…",
          },
          {
            en: "Reason: because it's free · so that I sleep better · The reason is that I have no time in the morning.",
            ru: "Причина: because it's free · so that I sleep better · The reason is that I have no time in the morning.",
            uz: "Sabab: because it's free · so that I sleep better · The reason is that I have no time in the morning.",
          },
          {
            en: "Being realistic: I'm going to start with… · Three times a week is enough. · I won't give up if I miss a day.",
            ru: "Реалистичность: I'm going to start with… · Three times a week is enough. · I won't give up if I miss a day.",
            uz: "Reallik: I'm going to start with… · Three times a week is enough. · I won't give up if I miss a day.",
          },
          {
            en: "Reacting to someone's plan: That sounds realistic. · Good luck! · Why don't you start with two days?",
            ru: "Реакция на чужой план: That sounds realistic. · Good luck! · Why don't you start with two days?",
            uz: "Birovning rejasiga javob: That sounds realistic. · Good luck! · Why don't you start with two days?",
          },
        ],
        pattern: "old habit → plan → reason → how I'll deal with the hard days",
      },
      {
        t: "examples",
        items: [
          { en: "I used to skip breakfast almost every morning.", tr: { ru: "Я почти каждое утро пропускал завтрак.", uz: "Deyarli har kuni ertalab nonushtani qoldirardim." }, hl: "used to skip" },
          {
            en: "I didn't use to drink water at all, only tea.", tr: { ru: "Раньше я вообще не пил воду, только чай.", uz: "Ilgari umuman suv ichmasdim, faqat choy." }, hl: "didn't use to",
            note: {
              en: "In negatives and questions the d disappears: didn't use to, Did you use to…?",
              ru: "В отрицаниях и вопросах d исчезает: didn't use to, Did you use to…?",
              uz: "Inkor va so‘roq gaplarda d tushadi: didn't use to, Did you use to…?",
            },
          },
          {
            en: "I'm used to getting up at half past five, so it isn't difficult any more.", tr: { ru: "Я привык вставать в полшестого, так что это уже нетрудно.", uz: "Beshyu o‘ttizda turishga ko‘nikkanman, shuning uchun endi qiyin emas." }, hl: "used to getting up",
            note: {
              en: "be used to + -ing. Compare: I used to get up at five (past, finished).",
              ru: "be used to + -ing. Сравните: I used to get up at five (прошлое, закончилось).",
              uz: "be used to + -ing. Taqqoslang: I used to get up at five (o‘tmish, tugagan).",
            },
          },
          { en: "It took me two weeks to get used to the new timetable.", tr: { ru: "Мне понадобилось две недели, чтобы привыкнуть к новому расписанию.", uz: "Yangi jadvalga ko‘nikishim uchun ikki hafta kerak bo‘ldi." }, hl: "get used to" },
          { en: "This month I'm going to have breakfast every single morning.", tr: { ru: "В этом месяце я буду завтракать каждое утро без исключения.", uz: "Bu oy har kuni ertalab, bir kun qoldirmay nonushta qilaman." }, hl: "I'm going to have" },
          { en: "My aim is to walk home three times a week.", tr: { ru: "Моя цель — ходить домой пешком три раза в неделю.", uz: "Maqsadim — haftasiga uch marta uyga piyoda qaytish." }, hl: "My aim is to" },
          { en: "I'm going to swap two of my coffees for green tea.", tr: { ru: "Я заменю две чашки кофе на зелёный чай.", uz: "Ikkita kofeni ko‘k choyga almashtiraman." }, hl: "swap" },
          { en: "I chose walking because it's free and it fits into my day.", tr: { ru: "Я выбрал ходьбу, потому что это бесплатно и помещается в мой день.", uz: "Yurishni tanladim, chunki u bepul va kunimga bemalol sig‘adi." }, hl: "because" },
          { en: "I'm going to go to bed earlier so that I stop feeling tired at lunchtime.", tr: { ru: "Я буду ложиться раньше, чтобы перестать уставать к обеду.", uz: "Tushlik paytida charchamaslik uchun erta yotaman." }, hl: "so that" },
          { en: "Three sessions a week is realistic for me; seven is not.", tr: { ru: "Три тренировки в неделю для меня реалистичны, семь — нет.", uz: "Haftasiga uchta mashg‘ulot men uchun real, yettita esa yo‘q." }, hl: "realistic" },
          { en: "Sweet things are very tempting in the evening, so I don't buy them.", tr: { ru: "Вечером сладкое очень соблазнительно, поэтому я его не покупаю.", uz: "Kechqurun shirinlik juda vasvasali, shuning uchun uni sotib olmayman." }, hl: "tempting" },
          { en: "If I miss a day, I won't give up — I'll just start again.", tr: { ru: "Если я пропущу день, я не брошу — просто начну заново.", uz: "Bir kun qoldirsam, tashlab qo‘ymayman — shunchaki qaytadan boshlayman." }, hl: "I won't give up" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "routine", ipa: "/ruːˈtiːn/", pos: "noun",
            def: { en: "the usual order of the things you do every day", ru: "привычный порядок дел, которые вы делаете каждый день; распорядок", uz: "har kuni qiladigan ishlaringizning odatiy tartibi; kun tartibi" },
            tr: { ru: "распорядок", uz: "kun tartibi" },
            ex: "My morning routine takes about forty minutes.", exTr: { ru: "Мой утренний распорядок занимает около сорока минут.", uz: "Ertalabki tartibim qirq daqiqacha vaqt oladi." },
          },
          {
            w: "stick to", ipa: "/ˈstɪk tuː/", pos: "phrasal verb",
            def: { en: "to continue doing what you decided, even when it is difficult", ru: "продолжать делать то, что решил, даже когда трудно; придерживаться", uz: "qiyin bo‘lsa ham, qaror qilgan ishni davom ettirmoq; amal qilmoq" },
            tr: { ru: "придерживаться", uz: "amal qilmoq" },
            ex: "The hard part is sticking to the plan in week three.", exTr: { ru: "Самое трудное — придерживаться плана на третьей неделе.", uz: "Eng qiyini — uchinchi haftada rejaga amal qilish." },
          },
          {
            w: "aim", ipa: "/eɪm/", pos: "noun",
            def: { en: "the thing you are trying to achieve", ru: "то, чего вы стараетесь достичь; цель", uz: "erishmoqchi bo‘lgan narsangiz; maqsad" },
            tr: { ru: "цель", uz: "maqsad" },
            ex: "My aim is to sleep seven hours a night.", exTr: { ru: "Моя цель — спать семь часов за ночь.", uz: "Maqsadim — kechasiga yetti soat uxlash." },
          },
          {
            w: "swap", ipa: "/swɒp/", pos: "verb",
            def: { en: "to replace one thing with another, or exchange two things", ru: "заменить одно другим или обменяться", uz: "bir narsani boshqasiga almashtirmoq" },
            tr: { ru: "заменить", uz: "almashtirmoq" },
            ex: "Swap one fizzy drink for a glass of water.", exTr: { ru: "Замените одну газировку стаканом воды.", uz: "Bitta gazli ichimlikni bir stakan suvga almashtiring." },
          },
          {
            w: "gradually", ipa: "/ˈɡrædʒ.u.ə.li/", pos: "adverb",
            def: { en: "slowly, over a long period, in small steps", ru: "медленно, в течение долгого времени, небольшими шагами; постепенно", uz: "sekin, uzoq vaqt davomida, kichik qadamlar bilan; asta-sekin" },
            tr: { ru: "постепенно", uz: "asta-sekin" },
            ex: "Gradually, four coffees became two.", exTr: { ru: "Постепенно четыре кофе превратились в два.", uz: "Asta-sekin to‘rtta kofe ikkitaga aylandi." },
          },
          {
            w: "motivation", ipa: "/ˌməʊ.tɪˈveɪ.ʃən/", pos: "noun (uncountable)",
            def: { en: "the feeling that makes you want to keep doing something", ru: "чувство, из-за которого хочется продолжать; мотивация", uz: "biror ishni davom ettirgingiz keladigan his; motivatsiya" },
            tr: { ru: "мотивация", uz: "motivatsiya" },
            ex: "I lose all my motivation when it rains.", exTr: { ru: "Когда идёт дождь, я теряю всякую мотивацию.", uz: "Yomg‘ir yog‘sa, butun motivatsiyamni yo‘qotaman." },
          },
          {
            w: "realistic", ipa: "/ˌrɪəˈlɪs.tɪk/", pos: "adjective",
            def: { en: "sensible and possible, not too difficult to do", ru: "разумный и выполнимый, не слишком трудный; реалистичный", uz: "oqilona va amalga oshsa bo‘ladigan; real" },
            tr: { ru: "реалистичный", uz: "real" },
            ex: "Two sessions a week is a realistic start.", exTr: { ru: "Две тренировки в неделю — реалистичное начало.", uz: "Haftasiga ikkita mashg‘ulot — real boshlanish." },
          },
          {
            w: "tempting", ipa: "/ˈtemp.tɪŋ/", pos: "adjective",
            def: { en: "making you want something, even if you know it is a bad idea", ru: "вызывающий желание, даже если понимаешь, что это плохая идея; соблазнительный", uz: "yomon ekanini bilsangiz ham, xohlatib qo‘yadigan; vasvasali" },
            tr: { ru: "соблазнительный", uz: "vasvasali" },
            ex: "The lift is very tempting when you live on the ninth floor.", exTr: { ru: "Лифт очень соблазнителен, когда живёшь на девятом этаже.", uz: "To‘qqizinchi qavatda yashasangiz, lift juda vasvasali." },
          },
          {
            w: "energetic", ipa: "/ˌen.əˈdʒet.ɪk/", pos: "adjective",
            def: { en: "full of energy and ready to do things", ru: "полный энергии и готовый действовать; энергичный", uz: "quvvatga to‘la va ishga tayyor; g‘ayratli" },
            tr: { ru: "энергичный", uz: "g‘ayratli" },
            ex: "I feel much more energetic after a week of good sleep.", exTr: { ru: "После недели хорошего сна я чувствую себя гораздо энергичнее.", uz: "Bir hafta yaxshi uxlagach, o‘zimni ancha g‘ayratli his qilaman." },
          },
          {
            w: "cut out", ipa: "/ˌkʌt ˈaʊt/", pos: "phrasal verb",
            def: { en: "to stop eating, drinking or doing something completely", ru: "полностью исключить что-то из еды, питья или занятий", uz: "biror narsani butunlay to‘xtatmoq yoki chiqarib tashlamoq" },
            tr: { ru: "исключить", uz: "butunlay tashlamoq" },
            ex: "I cut out fizzy drinks, but I didn't cut out sugar.", exTr: { ru: "Я исключил газировку, но не исключил сахар.", uz: "Gazli ichimliklarni butunlay tashladim, lekin shakarni emas." },
          },
          {
            w: "be used to", ipa: "/bi ˈjuːst tuː/", pos: "phrase",
            def: { en: "to find something normal because you have done it many times", ru: "считать что-то привычным, потому что делали это много раз", uz: "ko‘p marta qilgani uchun biror narsani odatiy deb bilmoq" },
            tr: { ru: "быть привыкшим", uz: "ko‘nikkan bo‘lmoq" },
            ex: "I'm used to walking in all kinds of weather.", exTr: { ru: "Я привык ходить пешком в любую погоду.", uz: "Har qanday ob-havoda piyoda yurishga ko‘nikkanman." },
          },
          {
            w: "get used to", ipa: "/ˌɡet ˈjuːst tuː/", pos: "phrase",
            def: { en: "to become accustomed to something new, step by step", ru: "постепенно привыкать к чему-то новому", uz: "yangi narsaga asta-sekin ko‘nikmoq" },
            tr: { ru: "привыкать", uz: "ko‘nikmoq" },
            ex: "You will get used to the early mornings.", exTr: { ru: "Ты привыкнешь к ранним подъёмам.", uz: "Erta turishga ko‘nikib ketasan." },
          },
          {
            w: "willpower", ipa: "/ˈwɪlˌpaʊ.ər/", pos: "noun (uncountable)",
            def: { en: "the strength of mind to do something difficult or to say no", ru: "сила воли, чтобы сделать трудное или отказаться", uz: "qiyin ishni qilish yoki yo‘q deyish uchun iroda kuchi" },
            tr: { ru: "сила воли", uz: "iroda" },
            ex: "Don't rely on willpower: change your routine instead.", exTr: { ru: "Не полагайтесь на силу воли: лучше измените распорядок.", uz: "Irodaga tayanmang: yaxshisi kun tartibingizni o‘zgartiring." },
          },
          {
            w: "skip", ipa: "/skɪp/", pos: "verb",
            def: { en: "to miss a meal, a lesson or a session that you normally have", ru: "пропустить еду, занятие или тренировку, которые обычно бывают", uz: "odatda bo‘ladigan ovqat, dars yoki mashg‘ulotni qoldirmoq" },
            tr: { ru: "пропускать", uz: "qoldirmoq" },
            ex: "Never skip breakfast before an exam.", exTr: { ru: "Никогда не пропускай завтрак перед экзаменом.", uz: "Imtihondan oldin nonushtani hech qachon qoldirma." },
          },
        ],
      },
      {
        t: "listen", title: "A healthier week: Dilnoza's plan",
        intro: {
          en: "Dilnoza is talking to her teacher about her project, “A healthier week”. Listen for her three changes, for the reason she gives for each one, and for the difference between used to, be used to and going to.",
          ru: "Дильноза рассказывает преподавателю о своём проекте «A healthier week». Слушайте её три изменения, причину каждого из них и разницу между used to, be used to и going to.",
          uz: "Dilnoza o‘qituvchisiga «A healthier week» loyihasi haqida gapiryapti. Uning uchta o‘zgarishiga, har biriga keltirgan sababiga va used to, be used to hamda going to orasidagi farqqa quloq soling.",
        },
        lines: [
          { who: "Teacher", voice: "m2", text: "Dilnoza, you've chosen “A healthier week” for your project. What did your week use to look like?", tr: { ru: "Дильноза, ты выбрала для проекта тему «A healthier week». А как раньше выглядела твоя неделя?", uz: "Dilnoza, loyihang uchun «A healthier week» mavzusini tanlading. Ilgari haftang qanday o‘tardi?" } },
          { who: "Dilnoza", voice: "f", text: "Honestly, it was a mess. I used to skip breakfast, I used to drink four cups of coffee a day, and I never did any exercise at all.", tr: { ru: "Честно говоря, это был беспорядок. Я пропускала завтрак, пила четыре чашки кофе в день и вообще не занималась спортом.", uz: "Rostini aytsam, tartibsizlik edi. Nonushtani qoldirardim, kuniga to‘rt chashqa kofe ichardim va umuman sport bilan shug‘ullanmasdim." } },
          { who: "Teacher", voice: "m2", text: "And what's the plan?", tr: { ru: "И какой план?", uz: "Xo‘sh, reja qanday?" } },
          { who: "Dilnoza", voice: "f", text: "I'm going to change three things, not ten. First, I'm going to have breakfast every morning, even if it's only bread and eggs.", tr: { ru: "Я изменю три вещи, а не десять. Во-первых, я буду завтракать каждое утро, даже если это только хлеб и яйца.", uz: "O‘nta emas, uchta narsani o‘zgartiraman. Birinchidan, har kuni ertalab nonushta qilaman, hatto faqat non va tuxum bo‘lsa ham." } },
          { who: "Teacher", voice: "m2", text: "Is that going to be difficult for you?", tr: { ru: "Это будет для тебя трудно?", uz: "Bu sen uchun qiyin bo‘ladimi?" } },
          { who: "Dilnoza", voice: "f", text: "At the beginning, yes, because I'm used to leaving the house at seven with nothing in my stomach. But I'll get used to it.", tr: { ru: "Сначала да, потому что я привыкла выходить из дома в семь на голодный желудок. Но я привыкну.", uz: "Boshida ha, chunki soat yettida och qorinda uydan chiqishga ko‘nikkanman. Lekin ko‘nikib ketaman." } },
          { who: "Teacher", voice: "m2", text: "What's the second change?", tr: { ru: "Какое второе изменение?", uz: "Ikkinchi o‘zgarish qanday?" } },
          { who: "Dilnoza", voice: "f", text: "I'm going to cut down on coffee — two cups instead of four — and swap the other two for green tea. The reason is that I sleep badly, and I think the coffee is part of the problem.", tr: { ru: "Я сокращу кофе — две чашки вместо четырёх — а две другие заменю зелёным чаем. Причина в том, что я плохо сплю, и, думаю, кофе — часть проблемы.", uz: "Kofeni kamaytiraman — to‘rtta emas, ikkita chashqa — qolgan ikkitasini ko‘k choyga almashtiraman. Sababi: yomon uxlayman va menimcha, kofe muammoning bir qismi." } },
          { who: "Teacher", voice: "m2", text: "And the third?", tr: { ru: "А третье?", uz: "Uchinchisi-chi?" } },
          { who: "Dilnoza", voice: "f", text: "I'm going to walk home from college on Mondays, Wednesdays and Fridays. It takes forty minutes, so that's two hours of exercise a week, and it's completely free.", tr: { ru: "По понедельникам, средам и пятницам я буду ходить из колледжа домой пешком. Это занимает сорок минут, то есть два часа упражнений в неделю, и совершенно бесплатно.", uz: "Dushanba, chorshanba va juma kunlari kollejdan uyga piyoda qaytaman. Bu qirq daqiqa vaqt oladi, demak haftasiga ikki soat mashq, ustiga butunlay bepul." } },
          { who: "Teacher", voice: "m2", text: "That sounds realistic. How are you going to remember it all?", tr: { ru: "Звучит реалистично. А как ты всё это будешь помнить?", uz: "Real eshitilyapti. Bularning hammasini qanday eslab qolasan?" } },
          { who: "Dilnoza", voice: "f", text: "I've made a little chart on my wall, and I'm going to tick each day. If I miss a day, I won't give up — I'll just start again on the next one.", tr: { ru: "Я сделала маленькую таблицу на стене и буду отмечать каждый день. Если пропущу день, не брошу — просто начну заново на следующий.", uz: "Devorimga kichik jadval osdim, har kuni belgi qo‘yaman. Bir kun qoldirsam, tashlamayman — shunchaki ertasidan qayta boshlayman." } },
          { who: "Teacher", voice: "m2", text: "Good luck, Dilnoza. Come and tell me about it in a month.", tr: { ru: "Удачи, Дильноза. Приходи и расскажи об этом через месяц.", uz: "Omad, Dilnoza. Bir oydan keyin kelib, aytib ber." } },
          { who: "Dilnoza", voice: "f", text: "Thank you. Ask me again when the weather gets cold!", tr: { ru: "Спасибо. Спросите меня ещё раз, когда похолодает!", uz: "Rahmat. Havo sovuganda yana so‘rang!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm used to get up at six.", right: "I'm used to getting up at six.",
            why: {
              en: "After be used to the word to is a preposition, so the verb takes -ing: used to getting, used to walking, used to living.",
              ru: "После be used to слово to — предлог, поэтому глагол стоит в форме -ing: used to getting, used to walking, used to living.",
              uz: "be used to dan keyin to predlog bo‘ladi, shuning uchun fe’l -ing oladi: used to getting, used to walking, used to living.",
            },
          },
          {
            wrong: "I use to play football when I was a child.", right: "I used to play football when I was a child.",
            why: {
              en: "In a positive sentence it is always used to with d. The d only disappears after did or didn't.",
              ru: "В утвердительном предложении всегда used to с d. Буква d исчезает только после did или didn't.",
              uz: "Bo‘lishli gapda doim d bilan used to bo‘ladi. d faqat did yoki didn't dan keyin tushadi.",
            },
          },
          {
            wrong: "Did you used to smoke?", right: "Did you use to smoke?",
            why: {
              en: "did already shows the past, so use has no d: Did you use to…? I didn't use to…",
              ru: "did уже показывает прошедшее время, поэтому у use нет d: Did you use to…? I didn't use to…",
              uz: "did allaqachon o‘tgan zamonni ko‘rsatadi, shuning uchun use da d bo‘lmaydi: Did you use to…? I didn't use to…",
            },
          },
          {
            wrong: "I'm going to cut down sugar from Monday.", right: "I'm going to cut down on sugar from Monday.",
            why: {
              en: "cut down needs on before a noun: cut down on sugar, on coffee, on screen time.",
              ru: "cut down требует on перед существительным: cut down on sugar, on coffee, on screen time.",
              uz: "cut down otdan oldin on talab qiladi: cut down on sugar, on coffee, on screen time.",
            },
          },
          {
            wrong: "I decided yesterday, so I will join a gym next week.", right: "I decided yesterday, so I'm going to join a gym next week.",
            why: {
              en: "The decision was made before you spoke, so use going to. Will is for a decision made at the moment of speaking.",
              ru: "Решение принято до разговора, поэтому going to. Will — для решения, принятого в момент речи.",
              uz: "Qaror gapirishdan oldin qabul qilingan, shuning uchun going to. Will gapirayotgan paytdagi qaror uchun.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e1", kind: "match",
          instr: { en: "Match each form with what it means.", ru: "Соедините форму с её значением.", uz: "Har bir shaklni ma’nosi bilan moslang." },
          pairs: [
            { en: "I used to run.", m: { en: "I ran regularly in the past, but not now.", ru: "Раньше я регулярно бегал, а сейчас нет.", uz: "Ilgari muntazam yugurardim, hozir yo‘q." } },
            { en: "I'm used to running.", m: { en: "Running is normal for me now.", ru: "Бег для меня сейчас привычен.", uz: "Yugurish men uchun endi odatiy." } },
            { en: "I'm getting used to running.", m: { en: "It is becoming normal, step by step.", ru: "Это постепенно становится привычным.", uz: "Bu asta-sekin odatiy bo‘lib boryapti." } },
            { en: "I'm going to run.", m: { en: "That is my plan, decided before now.", ru: "Это мой план, принятый заранее.", uz: "Bu mening oldindan tuzgan rejam." } },
            { en: "I'll run.", m: { en: "I am deciding that right now.", ru: "Я решаю это прямо сейчас.", uz: "Men buni aynan hozir hal qilyapman." } },
          ],
          hint: { en: "Two of them are about the past, two about the future, one about now.", ru: "Две — о прошлом, две — о будущем, одна — о настоящем.", uz: "Ikkitasi o‘tmish, ikkitasi kelajak, bittasi hozir haqida." },
          why: { en: "The grammar looks similar, but the meanings are completely different.", ru: "Грамматика похожа, но значения совершенно разные.", uz: "Grammatikasi o‘xshash, lekin ma’nolari butunlay boshqa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e2", kind: "mc", instr: CHOOSE,
          prompt: "When I was a child, I ___ play football in the yard every evening.",
          options: ["used to", "am used to", "use to", "was used to"], answer: 0,
          wrong: { 1: { en: "am used to means «it is normal for me now», and it needs -ing.", ru: "am used to значит «сейчас это для меня привычно» и требует -ing.", uz: "am used to «bu hozir men uchun odatiy» degani va -ing talab qiladi." } },
          hint: { en: "A past habit that has finished.", ru: "Прошлая привычка, которой больше нет.", uz: "Tugagan o‘tmish odati." },
          why: { en: "used to + infinitive for past habits: I used to play.", ru: "used to + инфинитив для прошлых привычек: I used to play.", uz: "O‘tmish odatlari uchun used to + infinitiv: I used to play." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e3", kind: "mc", instr: CHOOSE,
          prompt: "I've lived next to the railway for ten years, so I ___ the noise.",
          options: ["am used to", "used to", "am using to", "use to"], answer: 0,
          hint: { en: "The noise is normal for him now.", ru: "Шум для него сейчас привычен.", uz: "Shovqin u uchun endi odatiy." },
          why: { en: "be used to + noun or -ing: I'm used to the noise / to hearing trains.", ru: "be used to + существительное или -ing: I'm used to the noise / to hearing trains.", uz: "be used to + ot yoki -ing: I'm used to the noise / to hearing trains." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e4", kind: "mc", instr: CHOOSE,
          prompt: "I decided last week: I ___ join the swimming club in September.",
          options: ["am going to", "will have to", "used to", "am used to"], answer: 0,
          hint: { en: "The decision was made before this conversation.", ru: "Решение принято до этого разговора.", uz: "Qaror bu suhbatdan oldin qabul qilingan." },
          why: { en: "going to for plans decided earlier; will for decisions made while speaking.", ru: "going to — для планов, принятых раньше; will — для решений в момент речи.", uz: "going to oldindan tuzilgan rejalar uchun; will gapirayotgan paytdagi qarorlar uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e5", kind: "fill",
          instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavsdagi fe’lning to‘g‘ri shaklini yozing." },
          prompt: "I'm used to ___ up at five, so the early train is no problem. (get)",
          answer: ["getting"],
          tr: { ru: "Я привык вставать в пять, поэтому ранний поезд для меня не проблема.", uz: "Beshda turishga ko‘nikkanman, shuning uchun erta poyezd muammo emas." },
          hint: { en: "After be used to, the verb takes -ing.", ru: "После be used to глагол стоит в форме -ing.", uz: "be used to dan keyin fe’l -ing oladi." },
          why: { en: "be used to + -ing: used to getting, used to working, used to living.", ru: "be used to + -ing: used to getting, used to working, used to living.", uz: "be used to + -ing: used to getting, used to working, used to living." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Did you ___ to do any sport when you were at school?",
          answer: ["use"],
          tr: { ru: "Ты занимался каким-нибудь спортом, когда учился в школе?", uz: "Maktabda o‘qiganingda biror sport bilan shug‘ullanarmidingiz?" },
          hint: { en: "After did there is no d.", ru: "После did буквы d нет.", uz: "did dan keyin d bo‘lmaydi." },
          why: { en: "Did you use to…? I didn't use to… (did already shows the past).", ru: "Did you use to…? I didn't use to… (did уже показывает прошедшее).", uz: "Did you use to…? I didn't use to… (did allaqachon o‘tmishni ko‘rsatadi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e7", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "My aim is to ___ two of my coffees for green tea.",
          answer: ["swap"],
          tr: { ru: "Моя цель — заменить две чашки кофе зелёным чаем.", uz: "Maqsadim — ikkita kofeni ko‘k choyga almashtirish." },
          hint: { en: "To replace one thing with another.", ru: "Заменить одно другим.", uz: "Bir narsani boshqasiga almashtirmoq." },
          why: { en: "swap A for B = replace A with B.", ru: "swap A for B — заменить A на B.", uz: "swap A for B — A ni B ga almashtirmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I used to walk to school every day.",
            "I'm used to walking in the rain.",
            "Did you used to live in Bukhara?",
            "I'm going to start swimming in May.",
            "I'm used to get up early.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Check the d after did, and the form after be used to.", ru: "Проверьте d после did и форму после be used to.", uz: "did dan keyingi d ni va be used to dan keyingi shaklni tekshiring." },
          why: {
            en: "1, 2 and 4 are correct. 3: Did you use to…? 5: I'm used to getting up early.",
            ru: "Верны 1, 2 и 4. 3: Did you use to…? 5: I'm used to getting up early.",
            uz: "1, 2 va 4 to‘g‘ri. 3: Did you use to…? 5: I'm used to getting up early.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e9", kind: "match",
          instr: { en: "Match the beginnings with the correct function.", ru: "Соедините начала фраз с их функцией.", uz: "Ibora boshlarini vazifasi bilan moslang." },
          pairs: [
            { en: "My aim is to…", m: { en: "introducing the plan", ru: "введение плана", uz: "rejani tanishtirish" } },
            { en: "The reason is that…", m: { en: "giving the reason", ru: "объяснение причины", uz: "sababni aytish" } },
            { en: "I'm going to start with…", m: { en: "being realistic", ru: "реалистичность", uz: "reallikni ko‘rsatish" } },
            { en: "I used to…", m: { en: "describing the old habit", ru: "описание старой привычки", uz: "eski odatni tasvirlash" } },
            { en: "That sounds realistic.", m: { en: "reacting to someone else's plan", ru: "реакция на чужой план", uz: "birovning rejasiga javob" } },
          ],
          hint: { en: "Think about the four parts of a good plan.", ru: "Подумайте о четырёх частях хорошего плана.", uz: "Yaxshi rejaning to‘rt qismini o‘ylang." },
          why: { en: "old habit → plan → reason → realistic step, plus a reaction from your partner.", ru: "старая привычка → план → причина → реалистичный шаг, плюс реакция собеседника.", uz: "eski odat → reja → sabab → real qadam, ustiga suhbatdoshning javobi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e10", kind: "fix", instr: FIX,
          sentence: "I am used to get up at half past five.", at: 4, answer: ["getting"],
          hint: { en: "What form follows be used to?", ru: "Какая форма идёт после be used to?", uz: "be used to dan keyin qaysi shakl keladi?" },
          why: { en: "be used to + -ing: I'm used to getting up early.", ru: "be used to + -ing: I'm used to getting up early.", uz: "be used to + -ing: I'm used to getting up early." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e11", kind: "fix", instr: FIX,
          sentence: "Did you used to play volleyball at school?", at: 2, answer: ["use"],
          hint: { en: "did already makes the question past.", ru: "did уже делает вопрос прошедшим.", uz: "did savolni allaqachon o‘tgan zamonga aylantiradi." },
          why: { en: "Did you use to…? — no d after did.", ru: "Did you use to…? — после did нет d.", uz: "Did you use to…? — did dan keyin d yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e12", kind: "order", instr: ORDER_Q,
          words: ["Did", "you", "use", "to", "eat", "a", "lot", "of", "sweets?"],
          extra: ["used"],
          tr: { ru: "Ты раньше ел много сладкого?", uz: "Ilgari ko‘p shirinlik yermidingiz?" },
          hint: { en: "One word is extra. After did we need use, not used.", ru: "Одно слово лишнее. После did нужно use, а не used.", uz: "Bitta so‘z ortiqcha. did dan keyin used emas, use kerak." },
          why: { en: "Did + subject + use to + infinitive?", ru: "Did + подлежащее + use to + инфинитив?", uz: "Did + ega + use to + infinitiv?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e13", kind: "order", instr: ORDER,
          words: ["I'm", "going", "to", "swap", "fizzy", "drinks", "for", "water."],
          tr: { ru: "Я заменю газировку водой.", uz: "Gazli ichimliklarni suvga almashtiraman." },
          hint: { en: "I'm going to + verb + A + for + B.", ru: "I'm going to + глагол + A + for + B.", uz: "I'm going to + fe’l + A + for + B." },
          why: { en: "swap something for something else.", ru: "swap something for something else.", uz: "swap something for something else." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e14", kind: "listen", instr: LISTEN,
          say: "I used to drink four cups of coffee a day, but from Monday I'm going to cut down to two.",
          prompt: "How many cups of coffee does she plan to drink?",
          options: ["Two.", "Four.", "None at all.", "Six."], answer: 0,
          wrong: { 1: { en: "Four was the old habit, before the plan.", ru: "Четыре — старая привычка, до плана.", uz: "To‘rtta — rejadan oldingi eski odat." } },
          hint: { en: "Listen for the difference between used to and going to.", ru: "Слушайте разницу между used to и going to.", uz: "used to va going to orasidagi farqqa quloq soling." },
          why: { en: "used to drink four = the past; going to cut down to two = the plan.", ru: "used to drink four — прошлое; going to cut down to two — план.", uz: "used to drink four — o‘tmish; going to cut down to two — reja." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-habit-speak-e15", kind: "dict", instr: DICT,
          say: "I'm going to walk home three times a week.",
          answer: ["I'm going to walk home three times a week.", "I am going to walk home three times a week."],
          hint: { en: "Nine words with the contraction. It is a plan, so use going to.", ru: "Девять слов с сокращением. Это план, поэтому going to.", uz: "Qisqartma bilan to‘qqizta so‘z. Bu reja, shuning uchun going to." },
          why: { en: "be going to + infinitive for a plan you have already made.", ru: "be going to + инфинитив — план, принятый заранее.", uz: "be going to + infinitiv — oldindan tuzilgan reja." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat Dilnoza's key sentences. Then say the same five sentences about your own week.",
          ru: "Послушайте и повторите ключевые фразы Дильнозы. Затем скажите те же пять предложений о своей неделе.",
          uz: "Dilnozaning asosiy gaplarini tinglang va takrorlang. Keyin shu beshta gapni o‘z haftangiz haqida ayting.",
        },
        lines: [
          { voice: "f", text: "I used to skip breakfast almost every day.", tr: { ru: "Раньше я почти каждый день пропускала завтрак.", uz: "Ilgari deyarli har kuni nonushtani qoldirardim." } },
          { voice: "f", text: "I'm going to change three things, not ten.", tr: { ru: "Я изменю три вещи, а не десять.", uz: "O‘nta emas, uchta narsani o‘zgartiraman." } },
          { voice: "f", text: "I'm used to leaving the house at seven, so this will be hard at first.", tr: { ru: "Я привыкла выходить из дома в семь, так что сначала будет трудно.", uz: "Soat yettida uydan chiqishga ko‘nikkanman, shuning uchun avvaliga qiyin bo‘ladi." } },
          { voice: "f", text: "I'm going to walk home three times a week, because it's free.", tr: { ru: "Я буду ходить домой пешком три раза в неделю, потому что это бесплатно.", uz: "Haftasiga uch marta uyga piyoda qaytaman, chunki bu bepul." } },
          { voice: "f", text: "If I miss a day, I won't give up. I'll just start again.", tr: { ru: "Если я пропущу день, я не брошу. Просто начну заново.", uz: "Bir kun qoldirsam, tashlamayman. Shunchaki qaytadan boshlayman." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are the student. Read the student's answers aloud, then answer the same four questions with YOUR own plan: old habit, plan, reason, and what you will do on a bad day.",
          ru: "Ролевая игра. Вы — студент. Прочитайте вслух ответы студента, затем ответьте на те же четыре вопроса о СВОЁМ плане: старая привычка, план, причина и что вы будете делать в неудачный день.",
          uz: "Rolli o‘yin. Siz talabasiz. Talabaning javoblarini ovoz chiqarib o‘qing, keyin shu to‘rtta savolga O‘Z rejangiz bilan javob bering: eski odat, reja, sabab va yomon kunda nima qilasiz.",
        },
        lines: [
          { who: "Teacher", voice: "m2", text: "What did your week use to look like?", tr: { ru: "Как раньше выглядела твоя неделя?", uz: "Ilgari haftang qanday o‘tardi?" } },
          { who: "Student", voice: "f2", text: "I used to study until two in the morning and sleep five hours. I never used to eat breakfast either.", tr: { ru: "Я занималась до двух ночи и спала по пять часов. И завтрак я тоже никогда не ела.", uz: "Tungi ikkigacha o‘qib, besh soat uxlardim. Nonushta ham hech qachon qilmasdim." } },
          { who: "Teacher", voice: "m2", text: "What are you going to change?", tr: { ru: "Что ты собираешься изменить?", uz: "Nimani o‘zgartirmoqchisan?" } },
          { who: "Student", voice: "f2", text: "I'm going to turn off my laptop at eleven and go to bed by half past. That's my only rule.", tr: { ru: "Я буду выключать ноутбук в одиннадцать и ложиться к половине двенадцатого. Это моё единственное правило.", uz: "Noutbukimni o‘n birda o‘chirib, o‘n bir yarimgacha uxlashga yotaman. Bu mening yagona qoidam." } },
          { who: "Teacher", voice: "m2", text: "Why that change and not another one?", tr: { ru: "Почему именно это изменение, а не другое?", uz: "Nega aynan shu o‘zgarish, boshqasi emas?" } },
          { who: "Student", voice: "f2", text: "The reason is that everything else depends on sleep. When I sleep well, I eat better and I feel more energetic.", tr: { ru: "Причина в том, что всё остальное зависит от сна. Когда я высыпаюсь, я лучше ем и чувствую себя энергичнее.", uz: "Sababi: qolgan hamma narsa uyquga bog‘liq. Yaxshi uxlasam, yaxshiroq ovqatlanaman va o‘zimni g‘ayratliroq his qilaman." } },
          { who: "Teacher", voice: "m2", text: "And what about the night before an exam?", tr: { ru: "А что насчёт ночи перед экзаменом?", uz: "Imtihon oldidagi tun-chi?" } },
          { who: "Student", voice: "f2", text: "Well, I'm realistic. On those nights I'll work late, but I'm not going to make it a habit again.", tr: { ru: "Ну, я реалистка. В такие ночи я буду работать допоздна, но превращать это снова в привычку не собираюсь.", uz: "Men realman. Bunday tunlarda kech ishlayman, lekin buni yana odatga aylantirmoqchi emasman." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write your plan for a healthier week (120–150 words). Describe two or three old habits with used to, say what you are already used to, present three changes with be going to, give a reason for each one, and say what you will do if you miss a day.",
          ru: "Напишите свой план более здоровой недели (120–150 слов). Опишите две-три старые привычки с used to, скажите, к чему вы уже привыкли, представьте три изменения с be going to, объясните причину каждого и скажите, что сделаете, если пропустите день.",
          uz: "Sog‘lomroq hafta uchun rejangizni yozing (120–150 so‘z). used to bilan ikki-uchta eski odatingizni tasvirlang, nimaga allaqachon ko‘nikkaningizni ayting, be going to bilan uchta o‘zgarishni taqdim eting, har biriga sabab keltiring va bir kun qoldirsangiz nima qilishingizni ayting.",
        },
        tips: [
          { en: "Check the three forms: I used to + verb, I'm used to + -ing, I'm going to + verb.", ru: "Проверьте три формы: I used to + глагол, I'm used to + -ing, I'm going to + глагол.", uz: "Uchta shaklni tekshiring: I used to + fe’l, I'm used to + -ing, I'm going to + fe’l." },
          { en: "Use numbers to sound realistic: three times a week, two cups instead of four, forty minutes.", ru: "Используйте числа, чтобы звучать реалистично: three times a week, two cups instead of four, forty minutes.", uz: "Real eshitilish uchun raqamlardan foydalaning: three times a week, two cups instead of four, forty minutes." },
          { en: "Give a reason for every change with because or so that.", ru: "Для каждого изменения дайте причину с because или so that.", uz: "Har bir o‘zgarishga because yoki so that bilan sabab keltiring." },
        ],
        model: "Until this term my week was not very healthy. I used to go to bed after midnight, I used to skip breakfast, and I didn't use to walk anywhere, because the bus stops right outside our building. I am used to drinking tea with two spoons of sugar, so that part will be the hardest.\n\nFrom Monday I'm going to change three things. First, I'm going to turn off my phone at eleven, so that I get seven hours of sleep. Second, I'm going to have breakfast every morning, even if it is only bread, eggs and a tomato. Third, I'm going to walk home from college on Mondays, Wednesdays and Fridays, because it takes forty minutes and it costs nothing.\n\nIf I miss a day, I won't give up. I'll simply start again the next morning.",
        modelTr: {
          ru: "До этого семестра моя неделя была не очень здоровой. Я ложился после полуночи, пропускал завтрак и никуда не ходил пешком, потому что остановка прямо у нашего дома. Я привык пить чай с двумя ложками сахара, так что эта часть будет самой трудной. С понедельника я изменю три вещи. Во-первых, я буду выключать телефон в одиннадцать, чтобы спать по семь часов. Во-вторых, я буду завтракать каждое утро, даже если это только хлеб, яйца и помидор. В-третьих, по понедельникам, средам и пятницам я буду ходить из колледжа домой пешком, потому что это сорок минут и совершенно бесплатно. Если я пропущу день, я не брошу. Просто начну заново на следующее утро.",
          uz: "Bu semestrgacha haftam unchalik sog‘lom emasdi. Yarim tundan keyin uxlashga yotardim, nonushtani qoldirardim va hech qayerga piyoda bormasdim, chunki bekat binomiz oldidayoq. Choyni ikki qoshiq shakar bilan ichishga ko‘nikkanman, shuning uchun shu qismi eng qiyini bo‘ladi. Dushanbadan uchta narsani o‘zgartiraman. Birinchidan, yetti soat uxlashim uchun telefonimni o‘n birda o‘chiraman. Ikkinchidan, har kuni ertalab nonushta qilaman, hatto faqat non, tuxum va pomidor bo‘lsa ham. Uchinchidan, dushanba, chorshanba va juma kunlari kollejdan uyga piyoda qaytaman, chunki bu qirq daqiqa vaqt oladi va hech narsa turmaydi. Bir kun qoldirsam, tashlab qo‘ymayman. Shunchaki ertasi ertalab qaytadan boshlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-habit-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "My grandparents ___ live in a village before they moved to Tashkent.",
        options: ["used to", "are used to", "use to"], answer: 0,
        hint: { en: "A finished situation in the past.", ru: "Законченная ситуация в прошлом.", uz: "O‘tmishdagi tugagan holat." },
        why: { en: "used to + infinitive for past habits and past states.", ru: "used to + инфинитив для прошлых привычек и состояний.", uz: "O‘tmish odatlari va holatlari uchun used to + infinitiv." },
      },
      {
        id: "b1-habit-speak-q2", kind: "fill",
        instr: { en: "Write the correct form of the verb in brackets.", ru: "Напишите правильную форму глагола в скобках.", uz: "Qavsdagi fe’lning to‘g‘ri shaklini yozing." },
        prompt: "After a month she got used to ___ home from work. (walk)",
        answer: ["walking"],
        tr: { ru: "Через месяц она привыкла ходить с работы домой пешком.", uz: "Bir oydan keyin u ishdan uyga piyoda qaytishga ko‘nikdi." },
        hint: { en: "get used to + which form?", ru: "get used to + какая форма?", uz: "get used to + qaysi shakl?" },
        why: { en: "get used to + -ing, like be used to + -ing.", ru: "get used to + -ing, как и be used to + -ing.", uz: "get used to + -ing, xuddi be used to + -ing kabi." },
      },
      {
        id: "b1-habit-speak-q3", kind: "fix", instr: FIX,
        sentence: "I am used to drink tea without sugar now.", at: 4, answer: ["drinking"],
        hint: { en: "The to in be used to is a preposition.", ru: "Частица to в be used to — предлог.", uz: "be used to dagi to — predlog." },
        why: { en: "I'm used to drinking tea without sugar.", ru: "I'm used to drinking tea without sugar.", uz: "I'm used to drinking tea without sugar." },
      },
      {
        id: "b1-habit-speak-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence describes a plan you decided on yesterday?",
        options: ["I'm going to start running on Monday.", "I used to run on Mondays.", "I'm used to running on Mondays."], answer: 0,
        wrong: { 2: { en: "I'm used to running means it is already normal for you.", ru: "I'm used to running значит, что это уже для вас привычно.", uz: "I'm used to running bu siz uchun allaqachon odatiy degani." } },
        hint: { en: "A plan made before the conversation.", ru: "План, принятый до разговора.", uz: "Suhbatdan oldin tuzilgan reja." },
        why: { en: "be going to = a plan or intention you already had.", ru: "be going to — план или намерение, которое уже было.", uz: "be going to — allaqachon bo‘lgan reja yoki niyat." },
      },
      {
        id: "b1-habit-speak-q5", kind: "order", instr: ORDER_Q,
        words: ["How", "are", "you", "going", "to", "change", "your", "routine?"],
        tr: { ru: "Как ты собираешься изменить свой распорядок?", uz: "Kun tartibingni qanday o‘zgartirmoqchisan?" },
        hint: { en: "How + are + you + going to + verb…?", ru: "How + are + you + going to + глагол…?", uz: "How + are + you + going to + fe’l…?" },
        why: { en: "The question form of be going to: are you going to…?", ru: "Вопросительная форма be going to: are you going to…?", uz: "be going to ning so‘roq shakli: are you going to…?" },
      },
    ],
  },
];
