/* English Academy · unit b1-u20 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import type { L3 } from "../../../types";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

const MATCH: L3 = { en: "Match the two parts.", ru: "Соедините пары.", uz: "Juftliklarni moslang." };
const ONE_WORD: L3 = { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." };
const STRESS: L3 = { en: "Choose the stressed syllable.", ru: "Выберите ударный слог.", uz: "Urg‘uli bo‘g‘inni tanlang." };
const SILENT: L3 = { en: "Write the silent letter.", ru: "Напишите непроизносимую букву.", uz: "O‘qilmaydigan harfni yozing." };

export const LESSONS: ELesson[] = [
  {
    id: "b1-silent", level: "b1", unit: "b1-u20", title: "Silent letters; PHOto, phoTOgrapher",
    mins: 15, skills: ["pronunciation", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to read common words with silent letters (know, island, castle, receipt, Wednesday) and to move the stress correctly inside word families such as PHOtograph — phoTOgrapher — photoGRAPHic.",
      ru: "Вы научитесь читать частые слова с непроизносимыми буквами (know, island, castle, receipt, Wednesday) и правильно переносить ударение внутри групп однокоренных слов: PHOtograph — phoTOgrapher — photoGRAPHic.",
      uz: "Siz o‘qilmaydigan harfli keng tarqalgan so‘zlarni (know, island, castle, receipt, Wednesday) to‘g‘ri o‘qishni va PHOtograph — phoTOgrapher — photoGRAPHic kabi bir o‘zakli so‘zlarda urg‘uni to‘g‘ri ko‘chirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Letters you write but never say", ru: "Буквы, которые пишут, но не произносят", uz: "Yoziladigan, lekin aytilmaydigan harflar" },
        body: {
          en: "English spelling is older than English pronunciation. Hundreds of years ago people said the k in know and the l in half; today the letters stay in writing but the sounds have gone. Silent letters are not random: they come in families, so once you learn the family you can read a new word correctly. Dictionaries are your proof — always check the IPA, not the spelling.",
          ru: "Английская орфография старше английского произношения. Сотни лет назад k в know и l в half действительно произносили; сегодня буквы остались на письме, а звуки исчезли. Непроизносимые буквы не случайны: они образуют группы, и, выучив группу, вы правильно прочитаете новое слово. Проверяйте не написание, а транскрипцию в словаре.",
          uz: "Ingliz imlosi ingliz talaffuzidan ko‘ra qadimiyroq. Yuz yillar oldin know dagi k va half dagi l haqiqatan aytilgan; bugun harflar yozuvda qolgan, tovushlar esa yo‘qolgan. O‘qilmaydigan harflar tasodifiy emas: ular guruh-guruh bo‘lib keladi, guruhni o‘rgansangiz, yangi so‘zni ham to‘g‘ri o‘qiysiz. Imloga emas, lug‘atdagi transkripsiyaga ishoning.",
        },
        rules: [
          { en: "kn- = /n/: know /nəʊ/, knee, knife, knock. wr- = /r/: write /raɪt/, wrong, wrist.", ru: "kn- = /n/: know /nəʊ/, knee, knife, knock. wr- = /r/: write /raɪt/, wrong, wrist.", uz: "kn- = /n/: know /nəʊ/, knee, knife, knock. wr- = /r/: write /raɪt/, wrong, wrist." },
          { en: "Silent b after m and before t: climb, comb, thumb, debt /det/, doubt /daʊt/.", ru: "Непроизносимая b после m и перед t: climb, comb, thumb, debt /det/, doubt /daʊt/.", uz: "m dan keyin va t dan oldin o‘qilmaydigan b: climb, comb, thumb, debt /det/, doubt /daʊt/." },
          { en: "Silent l before k, f and m: talk, walk, half /hɑːf/, calm. Silent t in -stle / -sten: castle /ˈkɑːsl/, listen /ˈlɪsn/, whistle, fasten.", ru: "Непроизносимая l перед k, f и m: talk, walk, half /hɑːf/, calm. Непроизносимая t в -stle / -sten: castle /ˈkɑːsl/, listen /ˈlɪsn/, whistle, fasten.", uz: "k, f va m dan oldin o‘qilmaydigan l: talk, walk, half /hɑːf/, calm. -stle / -sten dagi o‘qilmaydigan t: castle /ˈkɑːsl/, listen /ˈlɪsn/, whistle, fasten." },
          { en: "Odd ones to learn by heart: island /ˈaɪlənd/ (no s), receipt /rɪˈsiːt/ (no p), muscle /ˈmʌsl/ (no c), honest /ˈɒnɪst/ and hour /ˈaʊə/ (no h), answer /ˈɑːnsə/ (no w).", ru: "Отдельные слова надо запомнить: island /ˈaɪlənd/ (без s), receipt /rɪˈsiːt/ (без p), muscle /ˈmʌsl/ (без c), honest /ˈɒnɪst/ и hour /ˈaʊə/ (без h), answer /ˈɑːnsə/ (без w).", uz: "Ayrim so‘zlarni yod olish kerak: island /ˈaɪlənd/ (s siz), receipt /rɪˈsiːt/ (p siz), muscle /ˈmʌsl/ (c siz), honest /ˈɒnɪst/ va hour /ˈaʊə/ (h siz), answer /ˈɑːnsə/ (w siz)." },
          { en: "Whole syllables disappear: Wednesday = WENZ-day (2), comfortable = COMF-ta-ble (3), vegetable = VEJ-ta-ble (3), chocolate = CHOK-lat (2), business = BIZ-nis (2).", ru: "Исчезают целые слоги: Wednesday = WENZ-day (2), comfortable = COMF-ta-ble (3), vegetable = VEJ-ta-ble (3), chocolate = CHOK-lat (2), business = BIZ-nis (2).", uz: "Butun bo‘g‘inlar ham yo‘qoladi: Wednesday = WENZ-day (2), comfortable = COMF-ta-ble (3), vegetable = VEJ-ta-ble (3), chocolate = CHOK-lat (2), business = BIZ-nis (2)." },
        ],
        pattern: "know · write · half · castle · island · receipt · Wednesday = WENZ-day",
      },
      {
        t: "explain",
        head: { en: "One family, three places for the stress", ru: "Одна семья слов — три места ударения", uz: "Bitta so‘z oilasi — urg‘u uchta joyda" },
        body: {
          en: "In English the stress is part of the word. When you add an ending, the stress often jumps to a new syllable, and the unstressed vowels become a weak /ə/. The word photograph has three syllables and the stress on the first: PHO-to-graph. Add -er and you get four syllables with the stress on the second: pho-TO-gra-pher. Add -ic and the stress goes to the third: pho-to-GRA-phic. If you keep the stress in one place, listeners often hear a different word — or no word at all.",
          ru: "В английском ударение — часть слова. При добавлении суффикса оно часто перескакивает на другой слог, а безударные гласные превращаются в слабый /ə/. В слове photograph три слога и ударение на первом: PHO-to-graph. Добавьте -er — получится четыре слога с ударением на втором: pho-TO-gra-pher. Добавьте -ic — ударение уходит на третий: pho-to-GRA-phic. Если ударение не двигать, слушатель услышит другое слово или не поймёт вообще.",
          uz: "Ingliz tilida urg‘u — so‘zning bir qismi. Qo‘shimcha qo‘shilganda urg‘u ko‘pincha boshqa bo‘g‘inga sakraydi, urg‘usiz unlilar esa kuchsiz /ə/ ga aylanadi. photograph so‘zida uchta bo‘g‘in bor va urg‘u birinchisida: PHO-to-graph. -er qo‘shsangiz, to‘rt bo‘g‘in va urg‘u ikkinchisida bo‘ladi: pho-TO-gra-pher. -ic qo‘shsangiz, urg‘u uchinchisiga ko‘chadi: pho-to-GRA-phic. Urg‘uni ko‘chirmasangiz, tinglovchi boshqa so‘zni eshitadi yoki umuman tushunmaydi.",
        },
        rules: [
          { en: "-er / -y endings pull the stress one syllable before -graph-, -nom-, -lit-: phoTOgrapher, eCOnomy, geOGraphy.", ru: "Окончания -er / -y тянут ударение на слог перед -graph-, -nom-, -lit-: phoTOgrapher, eCOnomy, geOGraphy.", uz: "-er / -y qo‘shimchalari urg‘uni -graph-, -nom-, -lit- dan oldingi bo‘g‘inga tortadi: phoTOgrapher, eCOnomy, geOGraphy." },
          { en: "-ic and -ical put the stress on the syllable just before them: photoGRAPHic, ecoNOMic, hisTORical, poLItical.", ru: "-ic и -ical ставят ударение на слог прямо перед собой: photoGRAPHic, ecoNOMic, hisTORical, poLItical.", uz: "-ic va -ical o‘zidan oldingi bo‘g‘inga urg‘u qo‘yadi: photoGRAPHic, ecoNOMic, hisTORical, poLItical." },
          { en: "-ion and -ity work the same way: com-mu-ni-CA-tion, pos-si-BI-li-ty, u-ni-VER-si-ty.", ru: "-ion и -ity ведут себя так же: com-mu-ni-CA-tion, pos-si-BI-li-ty, u-ni-VER-si-ty.", uz: "-ion va -ity ham shunday: com-mu-ni-CA-tion, pos-si-BI-li-ty, u-ni-VER-si-ty." },
          { en: "POlitics (noun, 1st) → poLItical (adjective, 2nd) → politiCIAN (person, 3rd). Learn the family, not one word.", ru: "POlitics (существительное, 1-й) → poLItical (прилагательное, 2-й) → politiCIAN (человек, 3-й). Учите всю группу, а не одно слово.", uz: "POlitics (ot, 1-chi) → poLItical (sifat, 2-chi) → politiCIAN (shaxs, 3-chi). Bitta so‘zni emas, butun oilani o‘rganing." },
          { en: "The unstressed vowels weaken: photographer = /fəˈtɒɡrəfə/ — the first o and the a are both /ə/.", ru: "Безударные гласные ослабевают: photographer = /fəˈtɒɡrəfə/ — и первая o, и a звучат как /ə/.", uz: "Urg‘usiz unlilar kuchsizlanadi: photographer = /fəˈtɒɡrəfə/ — birinchi o ham, a ham /ə/ bo‘lib eshitiladi." },
        ],
        pattern: "PHO-to-graph → pho-TO-gra-pher → pho-to-GRA-phic · E-co-no-my → e-co-NO-mic",
      },
      {
        t: "examples",
        items: [
          {
            en: "I know the answer, but I can't explain it in English.", tr: { ru: "Я знаю ответ, но не могу объяснить его по-английски.", uz: "Javobni bilaman, lekin uni ingliz tilida tushuntira olmayman." }, hl: "know",
            note: { en: "know /nəʊ/ and answer /ˈɑːnsə/ — two silent letters in one sentence.", ru: "know /nəʊ/ и answer /ˈɑːnsə/ — две непроизносимые буквы в одном предложении.", uz: "know /nəʊ/ va answer /ˈɑːnsə/ — bitta gapda ikkita o‘qilmaydigan harf." },
          },
          { en: "Last summer we walked around an old castle near Samarkand.", tr: { ru: "Прошлым летом мы гуляли вокруг старой крепости недалеко от Самарканда.", uz: "O‘tgan yozda Samarqand yaqinidagi qadimiy qal’a atrofida sayr qildik." }, hl: "castle" },
          { en: "Keep the receipt in case you want to change the camera.", tr: { ru: "Сохрани чек на случай, если захочешь поменять камеру.", uz: "Kamerani almashtirmoqchi bo‘lsang, chekni saqlab qo‘y." }, hl: "receipt" },
          {
            en: "My uncle paid all his debts before he opened the shop.", tr: { ru: "Мой дядя выплатил все долги, прежде чем открыл магазин.", uz: "Amakim do‘konni ochishdan oldin barcha qarzlarini to‘lagan." }, hl: "debts",
            note: { en: "debt = /det/. The b is a silent letter borrowed from Latin spelling.", ru: "debt = /det/. Буква b попала сюда из латинского написания и не произносится.", uz: "debt = /det/. b harfi lotin imlosidan kelgan va o‘qilmaydi." },
          },
          { en: "Dilnoza is a wedding photographer in Tashkent.", tr: { ru: "Дилноза — свадебный фотограф в Ташкенте.", uz: "Dilnoza Toshkentda to‘y fotografi." }, hl: "photographer" },
          { en: "He took a photograph of the bridge at sunset.", tr: { ru: "Он сфотографировал мост на закате.", uz: "U quyosh botganda ko‘prikni suratga oldi." }, hl: "photograph" },
          {
            en: "The photographic equipment was far too expensive for a student.", tr: { ru: "Фотооборудование было слишком дорогим для студента.", uz: "Fototexnika talaba uchun juda qimmat edi." }, hl: "photographic",
            note: { en: "Three words, three different stresses: PHOtograph, phoTOgrapher, photoGRAPHic.", ru: "Три слова — три разных ударения: PHOtograph, phoTOgrapher, photoGRAPHic.", uz: "Uchta so‘z — uchta turli urg‘u: PHOtograph, phoTOgrapher, photoGRAPHic." },
          },
          { en: "The country is going through a difficult economic period.", tr: { ru: "Страна переживает трудный экономический период.", uz: "Mamlakat qiyin iqtisodiy davrni boshdan kechirmoqda." }, hl: "economic" },
          { en: "Politics is not my subject, but that political speech was interesting.", tr: { ru: "Политика — не моя тема, но та политическая речь была интересной.", uz: "Siyosat mening mavzuyim emas, lekin o‘sha siyosiy nutq qiziqarli edi." }, hl: "political" },
          { en: "This armchair looks old, but it is extremely comfortable.", tr: { ru: "Это кресло выглядит старым, но оно необыкновенно удобное.", uz: "Bu kreslo eski ko‘rinadi, lekin juda ham qulay." }, hl: "comfortable" },
          { en: "Our test is on Wednesday, so please listen carefully today.", tr: { ru: "Наш тест в среду, поэтому, пожалуйста, слушайте сегодня внимательно.", uz: "Testimiz chorshanba kuni, shuning uchun bugun diqqat bilan tinglang." }, hl: "Wednesday" },
          { en: "Be honest: did you spend half an hour on this exercise?", tr: { ru: "Будь честен: ты потратил полчаса на это упражнение?", uz: "Rostini ayt: bu mashqqa yarim soat sarfladingmi?" }, hl: "honest" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "island", ipa: "/ˈaɪlənd/", pos: "noun", def: { en: "land with water all around it; the s is silent", ru: "остров; буква s не произносится", uz: "orol; s harfi o‘qilmaydi" }, tr: { ru: "остров", uz: "orol" }, ex: "They spent two weeks on a small island.", exTr: { ru: "Они провели две недели на маленьком острове.", uz: "Ular kichik orolda ikki hafta o‘tkazdilar." } },
          { w: "castle", ipa: "/ˈkɑːsl/", pos: "noun", def: { en: "a large old building with thick walls; the t is silent", ru: "замок, крепость; буква t не произносится", uz: "qal’a, qasr; t harfi o‘qilmaydi" }, tr: { ru: "замок", uz: "qal’a" }, ex: "The castle is six hundred years old.", exTr: { ru: "Замку шестьсот лет.", uz: "Qal’aga olti yuz yil bo‘lgan." } },
          { w: "receipt", ipa: "/rɪˈsiːt/", pos: "noun", def: { en: "the small paper a shop gives you after you pay; the p is silent", ru: "чек, который дают в магазине после оплаты; буква p не произносится", uz: "to‘lovdan keyin do‘kon beradigan chek; p harfi o‘qilmaydi" }, tr: { ru: "чек", uz: "chek" }, ex: "Can I have a receipt, please?", exTr: { ru: "Можно мне чек, пожалуйста?", uz: "Iltimos, chek bera olasizmi?" } },
          { w: "debt", ipa: "/det/", pos: "noun", def: { en: "money that you owe to somebody; the b is silent", ru: "долг, деньги, которые вы должны; буква b не произносится", uz: "qarz, kimgadir to‘lanishi kerak bo‘lgan pul; b harfi o‘qilmaydi" }, tr: { ru: "долг", uz: "qarz" }, ex: "She paid her debt to the bank.", exTr: { ru: "Она выплатила долг банку.", uz: "U bankka qarzini to‘ladi." } },
          { w: "muscle", ipa: "/ˈmʌsl/", pos: "noun", def: { en: "the part of the body that makes you move; the c is silent", ru: "мышца; буква c не произносится", uz: "mushak; c harfi o‘qilmaydi" }, tr: { ru: "мышца", uz: "mushak" }, ex: "Swimming is good for every muscle.", exTr: { ru: "Плавание полезно для каждой мышцы.", uz: "Suzish har bir mushak uchun foydali." } },
          { w: "honest", ipa: "/ˈɒnɪst/", pos: "adjective", def: { en: "always telling the truth; the h is silent, so it takes an", ru: "честный; буква h не произносится, поэтому перед словом ставится an", uz: "halol, rostgo‘y; h o‘qilmaydi, shuning uchun oldidan an keladi" }, tr: { ru: "честный", uz: "halol" }, ex: "He is an honest man.", exTr: { ru: "Он честный человек.", uz: "U halol inson." } },
          { w: "whistle", ipa: "/ˈwɪsl/", pos: "verb", def: { en: "to make a high sound with your lips; the t is silent", ru: "свистеть; буква t не произносится", uz: "hushtak chalmoq; t harfi o‘qilmaydi" }, tr: { ru: "свистеть", uz: "hushtak chalmoq" }, ex: "The referee began to whistle.", exTr: { ru: "Судья начал свистеть.", uz: "Hakam hushtak chala boshladi." } },
          { w: "comfortable", ipa: "/ˈkʌmftəbl/", pos: "adjective", def: { en: "pleasant to sit in or wear; say three syllables: COMF-ta-ble", ru: "удобный; произносится в три слога: COMF-ta-ble", uz: "qulay; uch bo‘g‘in bilan aytiladi: COMF-ta-ble" }, tr: { ru: "удобный", uz: "qulay" }, ex: "These shoes are very comfortable.", exTr: { ru: "Эта обувь очень удобная.", uz: "Bu oyoq kiyim juda qulay." } },
          { w: "photographer", ipa: "/fəˈtɒɡrəfə/", pos: "noun", def: { en: "a person who takes photographs; stress on the second syllable", ru: "фотограф; ударение на втором слоге", uz: "fotograf, suratkash; urg‘u ikkinchi bo‘g‘inda" }, tr: { ru: "фотограф", uz: "fotograf" }, ex: "The photographer asked us to smile.", exTr: { ru: "Фотограф попросил нас улыбнуться.", uz: "Fotograf bizdan tabassum qilishni so‘radi." } },
          { w: "photographic", ipa: "/ˌfəʊtəˈɡræfɪk/", pos: "adjective", def: { en: "connected with photography; stress on the third syllable", ru: "фотографический, связанный с фотографией; ударение на третьем слоге", uz: "fotografiyaga oid; urg‘u uchinchi bo‘g‘inda" }, tr: { ru: "фотографический", uz: "fotografik" }, ex: "He sold all his photographic equipment.", exTr: { ru: "Он продал всё своё фотооборудование.", uz: "U butun fototexnikasini sotdi." } },
          { w: "economic", ipa: "/ˌiːkəˈnɒmɪk/", pos: "adjective", def: { en: "connected with money, trade and industry; stress on the third syllable", ru: "экономический, связанный с деньгами и промышленностью; ударение на третьем слоге", uz: "iqtisodiy, pul va sanoatga oid; urg‘u uchinchi bo‘g‘inda" }, tr: { ru: "экономический", uz: "iqtisodiy" }, ex: "The government published a new economic plan.", exTr: { ru: "Правительство опубликовало новый экономический план.", uz: "Hukumat yangi iqtisodiy rejani e’lon qildi." } },
          { w: "political", ipa: "/pəˈlɪtɪkl/", pos: "adjective", def: { en: "connected with politics; stress on the second syllable", ru: "политический; ударение на втором слоге", uz: "siyosiy; urg‘u ikkinchi bo‘g‘inda" }, tr: { ru: "политический", uz: "siyosiy" }, ex: "They had a long political discussion.", exTr: { ru: "У них был долгий политический спор.", uz: "Ular uzoq siyosiy munozara qilishdi." } },
          { w: "stress", ipa: "/stres/", pos: "noun", def: { en: "the syllable you say louder and longer in a word", ru: "ударение: слог, который произносят громче и дольше", uz: "urg‘u: so‘zda balandroq va cho‘ziqroq aytiladigan bo‘g‘in" }, tr: { ru: "ударение", uz: "urg‘u" }, ex: "Put the stress on the second syllable.", exTr: { ru: "Поставьте ударение на второй слог.", uz: "Urg‘uni ikkinchi bo‘g‘inga qo‘ying." } },
        ],
      },
      {
        t: "listen", title: "A photographer's week",
        intro: {
          en: "Dilnoza is a photographer. Listen once for the general idea, then again for the words with silent letters and for the stress in her job words.",
          ru: "Дилноза — фотограф. Послушайте один раз ради общего смысла, а затем ещё раз — ради слов с непроизносимыми буквами и ударения в названиях профессии.",
          uz: "Dilnoza — fotograf. Avval umumiy mazmun uchun, so‘ng o‘qilmaydigan harfli so‘zlar va kasb nomlaridagi urg‘u uchun tinglang.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "People think a photographer only presses a button. That is not honest.", tr: { ru: "Люди думают, что фотограф только нажимает на кнопку. Это нечестно.", uz: "Odamlar fotograf faqat tugmani bosadi, deb o‘ylashadi. Bu halol gap emas." } },
          { who: "Dilnoza", voice: "f", text: "On Wednesday I photograph a wedding, and I am on my feet for nine hours.", tr: { ru: "В среду я снимаю свадьбу и девять часов на ногах.", uz: "Chorshanba kuni to‘yni suratga olaman va to‘qqiz soat oyoqda bo‘laman." } },
          { who: "Dilnoza", voice: "f", text: "My muscles hurt, and my camera bag is not comfortable at all.", tr: { ru: "У меня болят мышцы, а сумка с камерой совсем неудобная.", uz: "Mushaklarim og‘riydi, kamera sumkam esa umuman qulay emas." } },
          { who: "Dilnoza", voice: "f", text: "Last year I bought new photographic equipment and I am still paying the debt.", tr: { ru: "В прошлом году я купила новое фотооборудование и до сих пор выплачиваю долг.", uz: "O‘tgan yili yangi fototexnika sotib oldim va hamon qarzini to‘layapman." } },
          { who: "Dilnoza", voice: "f", text: "I keep every receipt, because the economic situation is difficult.", tr: { ru: "Я храню каждый чек, потому что экономическая ситуация сложная.", uz: "Har bir chekni saqlab qo‘yaman, chunki iqtisodiy vaziyat og‘ir." } },
          { who: "Dilnoza", voice: "f", text: "But when a family sees the photographs, they know why I do this work.", tr: { ru: "Но когда семья видит фотографии, они понимают, зачем я этим занимаюсь.", uz: "Lekin oila suratlarni ko‘rganda, bu ishni nega qilishimni tushunadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I k-now /kənəʊ/ the answer.", right: "I know /nəʊ/ the answer.",
            why: { en: "In kn- the k is completely silent. Start the word with /n/: know, knee, knife, knock.", ru: "В сочетании kn- буква k вообще не произносится. Начинайте слово со звука /n/: know, knee, knife, knock.", uz: "kn- birikmasida k umuman aytilmaydi. So‘zni /n/ tovushi bilan boshlang: know, knee, knife, knock." },
          },
          {
            wrong: "We stayed on a small /ˈaɪzlənd/.", right: "We stayed on a small island /ˈaɪlənd/.",
            why: { en: "island has no /s/ or /z/ sound at all: EYE-land. Compare Iceland, which does have /s/.", ru: "В island вообще нет звука /s/ или /z/: EYE-land. Сравните с Iceland, где /s/ есть.", uz: "island da /s/ yoki /z/ tovushi umuman yo‘q: EYE-land. Iceland bilan solishtiring — unda /s/ bor." },
          },
          {
            wrong: "The test is on /ˈwednezdeɪ/.", right: "The test is on Wednesday /ˈwenzdeɪ/.",
            why: { en: "Wednesday has only two syllables: WENZ-day. The d in the middle is silent.", ru: "В Wednesday всего два слога: WENZ-day. Буква d в середине не произносится.", uz: "Wednesday da atigi ikkita bo‘g‘in bor: WENZ-day. O‘rtadagi d o‘qilmaydi." },
          },
          {
            wrong: "She is a PHO-to-gra-pher.", right: "She is a pho-TO-gra-pher.",
            why: { en: "The noun photograph has the stress first, but photographer moves it to the second syllable: /fəˈtɒɡrəfə/.", ru: "В существительном photograph ударение на первом слоге, но в photographer оно переходит на второй: /fəˈtɒɡrəfə/.", uz: "photograph otida urg‘u birinchi bo‘g‘inda, photographer da esa ikkinchisiga ko‘chadi: /fəˈtɒɡrəfə/." },
          },
          {
            wrong: "This chair is com-for-ta-ble.", right: "This chair is COMF-ta-ble.",
            why: { en: "Native speakers say three syllables, not four. The or is swallowed: /ˈkʌmftəbl/.", ru: "Носители произносят три слога, а не четыре. Сочетание or проглатывается: /ˈkʌmftəbl/.", uz: "Ona tili sohiblari to‘rt emas, uch bo‘g‘in aytadi. or yutib yuboriladi: /ˈkʌmftəbl/." },
          },
          {
            wrong: "It is an /ˈekənɒmɪk/ problem.", right: "It is an economic /ˌiːkəˈnɒmɪk/ problem.",
            why: { en: "The ending -ic pulls the stress to the syllable before it: e-co-NO-mic, although the noun is e-CO-no-my.", ru: "Окончание -ic притягивает ударение на предыдущий слог: e-co-NO-mic, хотя существительное — e-CO-no-my.", uz: "-ic qo‘shimchasi urg‘uni o‘zidan oldingi bo‘g‘inga tortadi: e-co-NO-mic, garchi ot e-CO-no-my bo‘lsa ham." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which letter is silent in the word island?",
          options: ["the s", "the l", "the d"], answer: 0,
          wrong: { 1: { en: "The l is pronounced: /ˈaɪlənd/.", ru: "Буква l произносится: /ˈaɪlənd/.", uz: "l harfi aytiladi: /ˈaɪlənd/." } },
          hint: { en: "Say it: EYE-land.", ru: "Произнесите: EYE-land.", uz: "Ayting: EYE-land." },
          why: { en: "island = /ˈaɪlənd/. The s was added to the spelling by scholars; it was never pronounced.", ru: "island = /ˈaɪlənd/. Букву s добавили в написание учёные, её никогда не произносили.", uz: "island = /ˈaɪlənd/. s harfini imloga olimlar qo‘shgan, u hech qachon aytilmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e2", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which words contain a silent letter?",
          options: ["castle", "receipt", "pocket", "honest", "garden"], answer: [0, 1, 3],
          hint: { en: "Three words lose a letter when you say them.", ru: "В трёх словах при произношении теряется буква.", uz: "Uchta so‘zda aytilganda bitta harf yo‘qoladi." },
          why: { en: "castle /ˈkɑːsl/ (no t), receipt /rɪˈsiːt/ (no p), honest /ˈɒnɪst/ (no h). pocket and garden are read exactly as written.", ru: "castle /ˈkɑːsl/ (без t), receipt /rɪˈsiːt/ (без p), honest /ˈɒnɪst/ (без h). pocket и garden читаются ровно так, как пишутся.", uz: "castle /ˈkɑːsl/ (t siz), receipt /rɪˈsiːt/ (p siz), honest /ˈɒnɪst/ (h siz). pocket va garden qanday yozilsa, shunday o‘qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e3", kind: "match", instr: MATCH,
          pairs: [
            { en: "know", m: { en: "silent k before n", ru: "непроизносимая k перед n", uz: "n dan oldin o‘qilmaydigan k" } },
            { en: "half", m: { en: "silent l before f", ru: "непроизносимая l перед f", uz: "f dan oldin o‘qilmaydigan l" } },
            { en: "doubt", m: { en: "silent b before t", ru: "непроизносимая b перед t", uz: "t dan oldin o‘qilmaydigan b" } },
            { en: "muscle", m: { en: "silent c before l", ru: "непроизносимая c перед l", uz: "l dan oldin o‘qilmaydigan c" } },
            { en: "hour", m: { en: "silent h at the beginning", ru: "непроизносимая h в начале слова", uz: "so‘z boshidagi o‘qilmaydigan h" } },
          ],
          hint: { en: "Say each word aloud and find the letter you do not hear.", ru: "Произнесите каждое слово вслух и найдите букву, которую не слышно.", uz: "Har bir so‘zni ovoz chiqarib ayting va eshitilmaydigan harfni toping." },
          why: { en: "know /nəʊ/, half /hɑːf/, doubt /daʊt/, muscle /ˈmʌsl/, hour /ˈaʊə/.", ru: "know /nəʊ/, half /hɑːf/, doubt /daʊt/, muscle /ˈmʌsl/, hour /ˈaʊə/.", uz: "know /nəʊ/, half /hɑːf/, doubt /daʊt/, muscle /ˈmʌsl/, hour /ˈaʊə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e4", kind: "mc", instr: CHOOSE,
          prompt: "How many syllables do we actually say in comfortable?",
          options: ["three: COMF-ta-ble", "four: com-for-ta-ble", "two: COM-ble"], answer: 0,
          wrong: { 1: { en: "That is the spelling, not the pronunciation. The or disappears.", ru: "Это написание, а не произношение. Сочетание or исчезает.", uz: "Bu imlo, talaffuz emas. or yo‘qoladi." } },
          hint: { en: "Listen to the IPA: /ˈkʌmftəbl/.", ru: "Посмотрите на транскрипцию: /ˈkʌmftəbl/.", uz: "Transkripsiyaga qarang: /ˈkʌmftəbl/." },
          why: { en: "comfortable = /ˈkʌmftəbl/, three syllables with the stress on the first.", ru: "comfortable = /ˈkʌmftəbl/, три слога с ударением на первом.", uz: "comfortable = /ˈkʌmftəbl/, urg‘u birinchi bo‘g‘inda bo‘lgan uch bo‘g‘in." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e5", kind: "fill", instr: SILENT,
          prompt: "In the word listen, the silent letter is ___.",
          answer: ["t", "the t"],
          hint: { en: "listen rhymes with Christen: /ˈlɪsn/.", ru: "listen произносится /ˈlɪsn/.", uz: "listen /ˈlɪsn/ deb o‘qiladi." },
          why: { en: "The t between s and e is silent: listen /ˈlɪsn/, castle, whistle, fasten.", ru: "Буква t между s и e не произносится: listen /ˈlɪsn/, castle, whistle, fasten.", uz: "s va e orasidagi t o‘qilmaydi: listen /ˈlɪsn/, castle, whistle, fasten." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e6", kind: "fill", instr: SILENT,
          prompt: "In the word receipt, the silent letter is ___.",
          answer: ["p", "the p"],
          hint: { en: "The word sounds like /rɪˈsiːt/.", ru: "Слово звучит как /rɪˈsiːt/.", uz: "So‘z /rɪˈsiːt/ bo‘lib eshitiladi." },
          why: { en: "receipt /rɪˈsiːt/ — the p is silent, exactly as in debt /det/ and doubt /daʊt/ the b is silent.", ru: "receipt /rɪˈsiːt/ — буква p не произносится, как и b в debt /det/ и doubt /daʊt/.", uz: "receipt /rɪˈsiːt/ — p o‘qilmaydi, xuddi debt /det/ va doubt /daʊt/ dagi b kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e7", kind: "mc", instr: STRESS,
          prompt: "Where is the stress in photographer?",
          options: ["pho-TO-gra-pher (2nd syllable)", "PHO-to-gra-pher (1st syllable)", "pho-to-GRA-pher (3rd syllable)"], answer: 0,
          wrong: { 1: { en: "That is the stress of the noun photograph, not of the person.", ru: "Так звучит существительное photograph, а не название профессии.", uz: "Bu photograph otining urg‘usi, kasb nomining emas." } },
          hint: { en: "The ending -er pulls the stress back to the second syllable.", ru: "Окончание -er переносит ударение на второй слог.", uz: "-er qo‘shimchasi urg‘uni ikkinchi bo‘g‘inga tortadi." },
          why: { en: "photographer = /fəˈtɒɡrəfə/: pho-TO-gra-pher, four syllables, stress on the second.", ru: "photographer = /fəˈtɒɡrəfə/: pho-TO-gra-pher, четыре слога, ударение на втором.", uz: "photographer = /fəˈtɒɡrəfə/: pho-TO-gra-pher, to‘rt bo‘g‘in, urg‘u ikkinchisida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e8", kind: "mc", instr: STRESS,
          prompt: "Where is the stress in photographic?",
          options: ["pho-to-GRA-phic (3rd syllable)", "PHO-to-gra-phic (1st syllable)", "pho-TO-gra-phic (2nd syllable)"], answer: 0,
          hint: { en: "-ic always puts the stress on the syllable just before it.", ru: "-ic всегда ставит ударение на слог прямо перед собой.", uz: "-ic doim o‘zidan oldingi bo‘g‘inga urg‘u qo‘yadi." },
          why: { en: "photographic = /ˌfəʊtəˈɡræfɪk/, stress on GRA, like ecoNOMic and hisTORic.", ru: "photographic = /ˌfəʊtəˈɡræfɪk/, ударение на GRA, как в ecoNOMic и hisTORic.", uz: "photographic = /ˌfəʊtəˈɡræfɪk/, urg‘u GRA da, xuddi ecoNOMic va hisTORic kabi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e9", kind: "multi",
          instr: { en: "Choose all the words with the stress on the SECOND syllable.", ru: "Выберите все слова с ударением на ВТОРОМ слоге.", uz: "Urg‘usi IKKINCHI bo‘g‘inda bo‘lgan barcha so‘zlarni tanlang." },
          prompt: "Which words are stressed on the second syllable?",
          options: ["photographer", "economy", "economic", "political", "photograph"], answer: [0, 1, 3],
          hint: { en: "Say each word and tap the table on the loud syllable.", ru: "Произнесите каждое слово и стукните по столу на ударном слоге.", uz: "Har bir so‘zni ayting va urg‘uli bo‘g‘inda stolni bir urib qo‘ying." },
          why: { en: "phoTOgrapher, eCOnomy and poLItical take the stress second. ecoNOMic takes it third and PHOtograph first.", ru: "phoTOgrapher, eCOnomy и poLItical — ударение на втором слоге. В ecoNOMic — на третьем, в PHOtograph — на первом.", uz: "phoTOgrapher, eCOnomy va poLItical da urg‘u ikkinchi bo‘g‘inda. ecoNOMic da uchinchisida, PHOtograph da birinchisida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e10", kind: "listen",
          instr: { en: "Listen. Which word do you hear?", ru: "Послушайте. Какое слово вы слышите?", uz: "Tinglang. Qaysi so‘zni eshitasiz?" },
          say: "My sister works as a photographer.",
          prompt: "Which word do you hear?",
          options: ["photographer", "photograph", "photographic"], answer: 0,
          wrong: { 1: { en: "photograph has three syllables and the stress on the first.", ru: "В photograph три слога и ударение на первом.", uz: "photograph da uch bo‘g‘in va urg‘u birinchisida." } },
          hint: { en: "Count the syllables after works as a…", ru: "Посчитайте слоги после works as a…", uz: "works as a… dan keyingi bo‘g‘inlarni sanang." },
          why: { en: "You hear four syllables with the stress on the second: pho-TO-gra-pher — the person, not the picture.", ru: "Слышно четыре слога с ударением на втором: pho-TO-gra-pher — человек, а не снимок.", uz: "Urg‘usi ikkinchi bo‘g‘inda bo‘lgan to‘rt bo‘g‘in eshitiladi: pho-TO-gra-pher — bu shaxs, surat emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e11", kind: "listen", instr: LISTEN,
          say: "On Wednesday I photograph a wedding, and I am on my feet for nine hours.",
          prompt: "How long is Dilnoza on her feet on Wednesday?",
          options: ["nine hours", "two hours", "the whole night"], answer: 0,
          hint: { en: "Listen to the number at the end.", ru: "Послушайте число в конце.", uz: "Oxiridagi sonni tinglang." },
          why: { en: "She says nine hours. Note hour /ˈaʊə/ with a silent h, and the verb photograph with the stress on PHO.", ru: "Она говорит nine hours. Обратите внимание: hour /ˈaʊə/ с непроизносимой h и глагол photograph с ударением на PHO.", uz: "U nine hours deydi. Diqqat: hour /ˈaʊə/ — h o‘qilmaydi, photograph fe’lida esa urg‘u PHO da." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e12", kind: "listen", instr: LISTEN,
          say: "I keep every receipt, because the economic situation is difficult.",
          prompt: "Why does she keep every receipt?",
          options: ["because the economic situation is difficult", "because she likes paper", "because the shop asks for it"], answer: 0,
          hint: { en: "Listen for the word after because.", ru: "Послушайте, что идёт после because.", uz: "because dan keyingi so‘zga quloq soling." },
          why: { en: "receipt /rɪˈsiːt/ has a silent p, and economic is stressed on the third syllable: e-co-NO-mic.", ru: "В receipt /rɪˈsiːt/ p не произносится, а в economic ударение на третьем слоге: e-co-NO-mic.", uz: "receipt /rɪˈsiːt/ da p o‘qilmaydi, economic da esa urg‘u uchinchi bo‘g‘inda: e-co-NO-mic." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e13", kind: "fix", instr: FIX,
          sentence: "On Wenesday we walked around the old castle.", at: 1, answer: ["Wednesday"],
          hint: { en: "The d is silent, but you still write it.", ru: "Буква d не произносится, но её всё равно пишут.", uz: "d o‘qilmaydi, lekin baribir yoziladi." },
          why: { en: "Write Wednesday with the silent d, and say WENZ-day.", ru: "Пишите Wednesday с непроизносимой d, а говорите WENZ-day.", uz: "Wednesday ni o‘qilmaydigan d bilan yozing, aytganda esa WENZ-day deng." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e14", kind: "fix", instr: FIX,
          sentence: "He is a famous photograph who works for a magazine.", at: 4, answer: ["photographer"],
          hint: { en: "A person, not a picture.", ru: "Речь о человеке, а не о снимке.", uz: "Gap shaxs haqida, surat haqida emas." },
          why: { en: "A photograph is the picture; the person is a photographer /fəˈtɒɡrəfə/, with the stress on TO.", ru: "photograph — это снимок, а человек — photographer /fəˈtɒɡrəfə/, с ударением на TO.", uz: "photograph — bu surat, shaxs esa photographer /fəˈtɒɡrəfə/, urg‘u TO da." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e15", kind: "order", instr: ORDER,
          words: ["My", "cousin", "works", "as", "a", "photographer", "in", "Bukhara."],
          tr: { ru: "Мой двоюродный брат работает фотографом в Бухаре.", uz: "Amakivachcham Buxoroda fotograf bo‘lib ishlaydi." },
          hint: { en: "work as a + job.", ru: "work as a + профессия.", uz: "work as a + kasb." },
          why: { en: "My cousin works as a photographer in Bukhara. Remember the stress: pho-TO-gra-pher.", ru: "My cousin works as a photographer in Bukhara. Помните про ударение: pho-TO-gra-pher.", uz: "My cousin works as a photographer in Bukhara. Urg‘uni unutmang: pho-TO-gra-pher." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e16", kind: "dict", instr: DICT,
          say: "On Wednesday I listened to an interesting talk.",
          answer: ["On Wednesday I listened to an interesting talk.", "On Wednesday I listened to an interesting talk"],
          hint: { en: "Three silent letters are hiding in this sentence.", ru: "В этом предложении спрятались три непроизносимые буквы.", uz: "Bu gapda uchta o‘qilmaydigan harf yashiringan." },
          why: { en: "Wednesday (silent d), listened (silent t), talk (silent l) — you hear none of them, but you write all of them.", ru: "Wednesday (непроизносимая d), listened (непроизносимая t), talk (непроизносимая l) — их не слышно, но все они пишутся.", uz: "Wednesday (o‘qilmaydigan d), listened (o‘qilmaydigan t), talk (o‘qilmaydigan l) — eshitilmaydi, lekin yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-silent-e17", kind: "dict", instr: DICT,
          say: "Please keep the receipt for the new camera.",
          answer: ["Please keep the receipt for the new camera.", "Please keep the receipt for the new camera"],
          hint: { en: "/rɪˈsiːt/ — but there is a letter you cannot hear.", ru: "/rɪˈsiːt/ — но там есть буква, которую не слышно.", uz: "/rɪˈsiːt/ — lekin u yerda eshitilmaydigan harf bor." },
          why: { en: "receipt keeps a silent p from Latin. Never write resit or reseet.", ru: "В receipt сохраняется непроизносимая p из латыни. Никогда не пишите resit или reseet.", uz: "receipt lotin tilidan kelgan o‘qilmaydigan p ni saqlaydi. Hech qachon resit yoki reseet deb yozmang." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Drop the silent letters completely and move the stress in each family.",
          ru: "Послушайте и повторите. Полностью убирайте непроизносимые буквы и переносите ударение внутри каждой группы слов.",
          uz: "Tinglang va takrorlang. O‘qilmaydigan harflarni butunlay tashlang va har bir so‘z oilasida urg‘uni ko‘chiring.",
        },
        lines: [
          { voice: "f", text: "I know the answer; I wrote it half an hour ago.", tr: { ru: "Я знаю ответ; я написал его полчаса назад.", uz: "Javobni bilaman; uni yarim soat oldin yozganman." } },
          { voice: "m", text: "We listened quietly in the old castle on the island.", tr: { ru: "Мы тихо слушали в старом замке на острове.", uz: "Oroldagi qadimiy qal’ada jimgina tingladik." } },
          { voice: "f2", text: "A photograph, a photographer, a photographic studio.", tr: { ru: "Фотография, фотограф, фотостудия.", uz: "Surat, fotograf, foto studiya." } },
          { voice: "m2", text: "The economy is weak, so these are economic problems.", tr: { ru: "Экономика слабая, поэтому это экономические проблемы.", uz: "Iqtisodiyot kuchsiz, shuning uchun bular iqtisodiy muammolar." } },
          { voice: "f", text: "Politics, political parties, a young politician.", tr: { ru: "Политика, политические партии, молодой политик.", uz: "Siyosat, siyosiy partiyalar, yosh siyosatchi." } },
          { voice: "m", text: "On Wednesday I felt comfortable and honest about my debt.", tr: { ru: "В среду я чувствовал себя спокойно и честно говорил о своём долге.", uz: "Chorshanba kuni o‘zimni xotirjam his qildim va qarzim haqida rostini aytdim." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Describe a photograph you really like (100–130 words). Say who took it, where and when, and why it matters to you. Use at least six words with silent letters and at least two words from the photograph family. Then read your text aloud and mark the stressed syllables.",
          ru: "Опишите фотографию, которая вам нравится (100–130 слов). Расскажите, кто её сделал, где и когда, и почему она вам дорога. Используйте не меньше шести слов с непроизносимыми буквами и не меньше двух слов из группы photograph. Потом прочитайте текст вслух и отметьте ударные слоги.",
          uz: "O‘zingizga yoqqan suratni tasvirlang (100–130 so‘z). Uni kim, qayerda va qachon olganini hamda u siz uchun nega qadrli ekanini yozing. Kamida oltita o‘qilmaydigan harfli so‘z va photograph oilasidan kamida ikkita so‘z ishlating. So‘ng matnni ovoz chiqarib o‘qing va urg‘uli bo‘g‘inlarni belgilang.",
        },
        tips: [
          { en: "Useful silent-letter words: know, write, half, hour, honest, listen, castle, island, Wednesday, comfortable.", ru: "Полезные слова с непроизносимыми буквами: know, write, half, hour, honest, listen, castle, island, Wednesday, comfortable.", uz: "Foydali o‘qilmaydigan harfli so‘zlar: know, write, half, hour, honest, listen, castle, island, Wednesday, comfortable." },
          { en: "Use the family: photograph (the picture), photographer (the person), photography (the art), photographic (the adjective).", ru: "Используйте всю группу: photograph (снимок), photographer (человек), photography (искусство), photographic (прилагательное).", uz: "Butun oilani ishlating: photograph (surat), photographer (shaxs), photography (san’at), photographic (sifat)." },
          { en: "Check the stress in a dictionary before you read your text aloud.", ru: "Перед чтением вслух проверьте ударение в словаре.", uz: "Ovoz chiqarib o‘qishdan oldin urg‘uni lug‘atdan tekshiring." },
        ],
        model: "My favourite photograph is more than thirty years old. My grandmother keeps it in a comfortable old armchair in the living room, inside a small box with every receipt she has ever kept. In the picture my grandfather is standing in front of a castle wall in Samarkand, and he is laughing. A family friend took it; he was a wedding photographer and he had very good photographic equipment for that time. Nobody knows the exact day, but my grandmother says it was a Wednesday in spring. I like this photograph because my grandfather looks honest and completely relaxed. When I listen to her stories about that afternoon, half an hour disappears and I do not notice it.",
        modelTr: {
          ru: "Моей любимой фотографии больше тридцати лет. Бабушка хранит её в старом удобном кресле в гостиной, в маленькой коробке вместе со всеми чеками, которые она когда-либо сохранила. На снимке мой дедушка стоит у стены крепости в Самарканде и смеётся. Снимал друг семьи: он был свадебным фотографом, и для того времени у него было очень хорошее фотооборудование. Точный день никто не знает, но бабушка говорит, что это была среда весной. Мне нравится эта фотография, потому что дедушка выглядит честным и совершенно расслабленным. Когда я слушаю её рассказы о том дне, полчаса пролетают незаметно.",
          uz: "Eng yoqtirgan suratimga o‘ttiz yildan oshdi. Buvim uni mehmonxonadagi eski, qulay kresloda, o‘zi saqlab kelgan barcha cheklar bilan birga kichik qutida saqlaydi. Suratda bobom Samarqanddagi qal’a devori oldida turib kulyapti. Uni oila do‘sti olgan; u to‘y fotografi edi va o‘sha davr uchun juda yaxshi fototexnikasi bor edi. Aniq kunni hech kim bilmaydi, lekin buvim bu bahorgi chorshanba kuni bo‘lgan deydi. Bu surat menga yoqadi, chunki bobom halol va tamoman xotirjam ko‘rinadi. Buvimning o‘sha kun haqidagi hikoyalarini tinglasam, yarim soat sezilmay o‘tib ketadi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-silent-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which word has a silent b?",
        options: ["debt", "table", "problem"], answer: 0,
        hint: { en: "Which one sounds like /det/?", ru: "Какое из них звучит как /det/?", uz: "Qaysi biri /det/ bo‘lib eshitiladi?" },
        why: { en: "debt = /det/, like doubt = /daʊt/. In table and problem the b is pronounced.", ru: "debt = /det/, как и doubt = /daʊt/. В table и problem буква b произносится.", uz: "debt = /det/, xuddi doubt = /daʊt/ kabi. table va problem da b aytiladi." },
      },
      {
        id: "b1-silent-q2", kind: "fill", instr: SILENT,
        prompt: "In the word muscle, the silent letter is ___.",
        answer: ["c", "the c"],
        hint: { en: "The word sounds like /ˈmʌsl/.", ru: "Слово звучит как /ˈmʌsl/.", uz: "So‘z /ˈmʌsl/ bo‘lib eshitiladi." },
        why: { en: "muscle /ˈmʌsl/ — no /k/ sound at all, although muscular does have one.", ru: "muscle /ˈmʌsl/ — звука /k/ вообще нет, хотя в muscular он есть.", uz: "muscle /ˈmʌsl/ — /k/ tovushi umuman yo‘q, garchi muscular da u bor." },
      },
      {
        id: "b1-silent-q3", kind: "mc", instr: STRESS,
        prompt: "Where is the stress in economic?",
        options: ["e-co-NO-mic (3rd syllable)", "E-co-no-mic (1st syllable)", "e-CO-no-mic (2nd syllable)"], answer: 0,
        wrong: { 2: { en: "That is the noun e-CO-no-my. The adjective moves the stress.", ru: "Так звучит существительное e-CO-no-my. У прилагательного ударение сдвигается.", uz: "Bu e-CO-no-my oti. Sifatda urg‘u ko‘chadi." } },
        hint: { en: "What does the ending -ic do?", ru: "Что делает окончание -ic?", uz: "-ic qo‘shimchasi nima qiladi?" },
        why: { en: "-ic puts the stress on the syllable before it: ecoNOMic, photoGRAPHic, hisTORic.", ru: "-ic ставит ударение на предыдущий слог: ecoNOMic, photoGRAPHic, hisTORic.", uz: "-ic urg‘uni o‘zidan oldingi bo‘g‘inga qo‘yadi: ecoNOMic, photoGRAPHic, hisTORic." },
      },
      {
        id: "b1-silent-q4", kind: "fix", instr: FIX,
        sentence: "She is an honest woman who always pay her debts.", at: 7, answer: ["pays"],
        hint: { en: "who = she, so the verb needs -s.", ru: "who = she, значит глаголу нужно -s.", uz: "who = she, demak fe’lga -s kerak." },
        why: { en: "She is an honest woman who always pays her debts. Note the silent h in honest and the silent b in debts.", ru: "She is an honest woman who always pays her debts. Обратите внимание на непроизносимую h в honest и b в debts.", uz: "She is an honest woman who always pays her debts. honest dagi o‘qilmaydigan h va debts dagi b ga e’tibor bering." },
      },
      {
        id: "b1-silent-q5", kind: "multi",
        instr: { en: "Choose all the words in which the l is silent.", ru: "Выберите все слова, в которых l не произносится.", uz: "l o‘qilmaydigan barcha so‘zlarni tanlang." },
        prompt: "In which words is the letter l silent?",
        options: ["walk", "half", "calm", "milk", "plan"], answer: [0, 1, 2],
        hint: { en: "The l goes quiet before k, f and m.", ru: "Буква l замолкает перед k, f и m.", uz: "l harfi k, f va m dan oldin jim bo‘ladi." },
        why: { en: "walk /wɔːk/, half /hɑːf/, calm /kɑːm/. In milk and plan the l is clearly pronounced.", ru: "walk /wɔːk/, half /hɑːf/, calm /kɑːm/. В milk и plan буква l отчётливо произносится.", uz: "walk /wɔːk/, half /hɑːf/, calm /kɑːm/. milk va plan da l aniq aytiladi." },
      },
    ],
  },
  {
    id: "b1-tag-inton", level: "b1", unit: "b1-u20", title: "Intonation: lists and question tags",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to say lists with a rise on every item and a fall on the last one, and to choose a falling tag when you are sure or a rising tag when you are really asking.",
      ru: "Вы научитесь произносить перечисления с повышением тона на каждом пункте и понижением на последнем, а также выбирать падающую интонацию в разделительном вопросе, когда вы уверены, и восходящую, когда вы действительно спрашиваете.",
      uz: "Siz sanab o‘tishda har bir bo‘lakda ohangni ko‘tarib, oxirgisida pasaytirishni hamda ishonchingiz komil bo‘lganda pasayuvchi, haqiqatan so‘rayotganingizda esa ko‘tariluvchi so‘roq qo‘shimchasini tanlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Lists: rise, rise, rise — then fall", ru: "Перечисление: вверх, вверх, вверх — и вниз", uz: "Sanash: yuqoriga, yuqoriga, yuqoriga — keyin pastga" },
        body: {
          en: "Your voice does the punctuation. When you read out a list, your voice goes UP on every item: this means «wait, there is more». On the last item your voice goes DOWN: this means «that is all». If you let your voice fall too early, your listener thinks you have finished and starts speaking. If you never let it fall, you sound as if you have forgotten something. The same tune works for a list of plans, reasons or names, not only shopping.",
          ru: "Интонация работает как знаки препинания. Когда вы читаете перечисление, голос идёт ВВЕРХ на каждом пункте: это значит «подождите, дальше ещё будет». На последнем пункте голос идёт ВНИЗ: это значит «всё». Если понизить голос слишком рано, собеседник решит, что вы закончили, и начнёт говорить. Если не понижать вовсе, покажется, что вы что-то забыли. Так же звучат перечисления планов, причин и имён, а не только покупок.",
          uz: "Ohang tinish belgilari vazifasini bajaradi. Sanab o‘tayotganingizda ovoz har bir bo‘lakda YUQORIGA ko‘tariladi: bu «kuting, davomi bor» degani. Oxirgi bo‘lakda ovoz PASTGA tushadi: bu «hammasi shu» degani. Ovozni juda erta pasaytirsangiz, suhbatdosh gapingiz tugadi deb o‘ylab, gapira boshlaydi. Umuman pasaytirmasangiz, nimadir esdan chiqqandek eshitiladi. Bu ohang nafaqat xaridlar, balki rejalar, sabablar va ismlar ro‘yxatiga ham tegishli.",
        },
        rules: [
          { en: "List tune: We need bread (up), milk (up), cheese (up) and tea (DOWN).", ru: "Мелодия перечисления: We need bread (вверх), milk (вверх), cheese (вверх) and tea (ВНИЗ).", uz: "Sanash ohangi: We need bread (yuqoriga), milk (yuqoriga), cheese (yuqoriga) and tea (PASTGA)." },
          { en: "A closed choice (only these two) falls on the last word: Would you like tea or COFFEE (down)? — Coffee, please.", ru: "Закрытый выбор (только два варианта) заканчивается понижением: Would you like tea or COFFEE (вниз)? — Coffee, please.", uz: "Yopiq tanlov (faqat shu ikkitasi) oxirgi so‘zda pasayadi: Would you like tea or COFFEE (pastga)? — Coffee, please." },
          { en: "An open yes/no question rises: Would you like a drink (up)? — Yes, please.", ru: "Открытый общий вопрос идёт вверх: Would you like a drink (вверх)? — Yes, please.", uz: "Ochiq umumiy savol yuqoriga ko‘tariladi: Would you like a drink (yuqoriga)? — Yes, please." },
          { en: "Wh- questions normally fall: Where do you LIVE (down)? Falling does not sound rude here; rising sounds surprised.", ru: "Вопросы с вопросительным словом обычно падают: Where do you LIVE (вниз)? Это не грубо; восходящий тон звучит удивлённо.", uz: "So‘roq so‘zli savollar odatda pasayadi: Where do you LIVE (pastga)? Bu qo‘pol emas; ko‘tariluvchi ohang hayratlangandek eshitiladi." },
        ],
        pattern: "bread ↗ milk ↗ cheese ↗ and tea ↘ · tea or coffee ↘? · a drink ↗?",
      },
      {
        t: "explain",
        head: { en: "Question tags: two tunes, two meanings", ru: "Разделительные вопросы: две мелодии — два смысла", uz: "So‘roq qo‘shimchalari: ikki ohang, ikki ma’no" },
        body: {
          en: "A question tag is the short question at the end: …, isn't it? …, do you? The grammar is mechanical: take the auxiliary from the sentence (or do / does / did if there is none), change positive to negative and negative to positive, and use a pronoun. The MEANING, though, comes from the tune. A falling tag is not a real question: you are sure and you want the other person to agree. A rising tag is a real question: you are not sure and you want information.",
          ru: "Разделительный вопрос — это короткий «хвостик» в конце: …, isn't it? …, do you? Грамматика механическая: берём вспомогательный глагол из предложения (или do / does / did, если его нет), меняем плюс на минус и минус на плюс и ставим местоимение. А СМЫСЛ задаёт интонация. Падающий хвостик — не настоящий вопрос: вы уверены и ждёте согласия. Восходящий хвостик — настоящий вопрос: вы не уверены и хотите узнать.",
          uz: "So‘roq qo‘shimchasi — gap oxiridagi qisqa savol: …, isn't it? …, do you? Grammatikasi mexanik: gapdagi yordamchi fe’lni olasiz (yoki u bo‘lmasa do / does / did), tasdiqni inkorga, inkorni tasdiqqa aylantirasiz va olmosh qo‘yasiz. MA’NOni esa ohang beradi. Pasayuvchi qo‘shimcha — haqiqiy savol emas: siz ishonchingiz komil va rozilik kutasiz. Ko‘tariluvchi qo‘shimcha — haqiqiy savol: ishonchingiz yo‘q va ma’lumot so‘rayapsiz.",
        },
        rules: [
          { en: "Positive sentence → negative tag: You're a student, aren't you? She works here, doesn't she? They came late, didn't they?", ru: "Утверждение → отрицательный хвостик: You're a student, aren't you? She works here, doesn't she? They came late, didn't they?", uz: "Tasdiq gap → inkor qo‘shimcha: You're a student, aren't you? She works here, doesn't she? They came late, didn't they?" },
          { en: "Negative sentence → positive tag: You haven't eaten, have you? He can't drive, can he? Nobody phoned, did they?", ru: "Отрицание → положительный хвостик: You haven't eaten, have you? He can't drive, can he? Nobody phoned, did they?", uz: "Inkor gap → tasdiq qo‘shimcha: You haven't eaten, have you? He can't drive, can he? Nobody phoned, did they?" },
          { en: "Falling tag ↘ = «I'm sure, agree with me»: Lovely weather, isn't it ↘ (small talk, no answer needed).", ru: "Падающий хвостик ↘ = «я уверен, согласитесь»: Lovely weather, isn't it ↘ (светская беседа, ответ не нужен).", uz: "Pasayuvchi qo‘shimcha ↘ = «ishonchim komil, rozi bo‘ling»: Lovely weather, isn't it ↘ (oddiy suhbat, javob shart emas)." },
          { en: "Rising tag ↗ = «I'm really asking»: You're Aziz's sister, aren't you ↗ (I think so, but tell me).", ru: "Восходящий хвостик ↗ = «я правда спрашиваю»: You're Aziz's sister, aren't you ↗ (кажется, да, но скажите мне).", uz: "Ko‘tariluvchi qo‘shimcha ↗ = «men chindan so‘rayapman»: You're Aziz's sister, aren't you ↗ (shunday deb o‘ylayman, lekin ayting)." },
          { en: "Special forms: I'm late, aren't I? · Let's go, shall we? · Open the window, will you? · Nothing happened, did it?", ru: "Особые формы: I'm late, aren't I? · Let's go, shall we? · Open the window, will you? · Nothing happened, did it?", uz: "Maxsus shakllar: I'm late, aren't I? · Let's go, shall we? · Open the window, will you? · Nothing happened, did it?" },
        ],
        pattern: "+ sentence → − tag · − sentence → + tag · ↘ = I'm sure · ↗ = I'm asking",
      },
      {
        t: "explain",
        head: { en: "When a tag is the wrong choice", ru: "Когда «хвостик» не подходит", uz: "Qachon qo‘shimcha ishlatilmaydi" },
        body: {
          en: "Tags belong to speech and to friendly messages. Do not put them in an essay, a report or a formal letter: there you write Many people believe that… instead. Do not use a tag to attack somebody («You didn't study, did you?» with a hard falling tone sounds like an accusation). And never copy the Russian «не так ли?» or the Uzbek «shundaymi?» with one fixed English phrase: English changes the tag with the verb, so isn't it? only fits a sentence with it + is.",
          ru: "«Хвостики» живут в устной речи и в дружеских сообщениях. Не ставьте их в эссе, отчёт или официальное письмо — там пишут Many people believe that…. Не используйте хвостик для нападения: «You didn't study, did you?» с резким понижением звучит как обвинение. И не переводите «не так ли?» одной застывшей английской фразой: в английском хвостик меняется вместе с глаголом, и isn't it? подходит только к предложению с it + is.",
          uz: "Qo‘shimchalar og‘zaki nutq va do‘stona xabarlarga xos. Ularni insho, hisobot yoki rasmiy xatga qo‘ymang — u yerda Many people believe that… deb yoziladi. Qo‘shimchani hujum qilish uchun ishlatmang: keskin pasayuvchi ohang bilan aytilgan «You didn't study, did you?» ayblovdek eshitiladi. «Shundaymi?» ni bitta qotib qolgan inglizcha ibora bilan tarjima qilmang: ingliz tilida qo‘shimcha fe’lga qarab o‘zgaradi, isn't it? esa faqat it + is bo‘lgan gapga to‘g‘ri keladi.",
        },
        rules: [
          { en: "Spoken English: You're coming, aren't you? · Written essay: It is likely that you will come.", ru: "Устная речь: You're coming, aren't you? · Эссе: It is likely that you will come.", uz: "Og‘zaki nutq: You're coming, aren't you? · Insho: It is likely that you will come." },
          { en: "The tag copies the auxiliary, never the words «isn't it»: She speaks Arabic, doesn't she? (not isn't it)", ru: "Хвостик повторяет вспомогательный глагол, а не фразу «isn't it»: She speaks Arabic, doesn't she? (не isn't it)", uz: "Qo‘shimcha yordamchi fe’lni takrorlaydi, «isn't it» iborasini emas: She speaks Arabic, doesn't she? (isn't it emas)" },
        ],
      },
      {
        t: "examples",
        items: [
          {
            en: "We need bread, milk, cheese and green tea.", tr: { ru: "Нам нужны хлеб, молоко, сыр и зелёный чай.", uz: "Bizga non, sut, pishloq va ko‘k choy kerak." }, hl: "and green tea",
            note: { en: "Rise on bread, milk and cheese; fall on tea — that fall says the list is complete.", ru: "Повышение на bread, milk и cheese; понижение на tea — именно оно говорит, что список закончен.", uz: "bread, milk va cheese da ko‘tarilish; tea da pasayish — aynan shu pasayish ro‘yxat tugaganini bildiradi." },
          },
          { en: "I visited Samarkand, Bukhara and Khiva last spring.", tr: { ru: "Прошлой весной я побывал в Самарканде, Бухаре и Хиве.", uz: "O‘tgan bahorda Samarqand, Buxoro va Xivada bo‘ldim." }, hl: "and Khiva" },
          {
            en: "Would you like tea or coffee?", tr: { ru: "Вам чай или кофе?", uz: "Choy ichasizmi yoki qahva?" }, hl: "tea or coffee",
            note: { en: "Falling on coffee = these are the only two drinks I am offering.", ru: "Понижение на coffee = я предлагаю только эти два напитка.", uz: "coffee da pasayish = men faqat shu ikki ichimlikni taklif qilyapman." },
          },
          { en: "You're coming to the party on Saturday, aren't you?", tr: { ru: "Ты ведь придёшь в субботу на вечеринку?", uz: "Shanba kuni bazmga kelasan-a?" }, hl: "aren't you" },
          {
            en: "You haven't booked the tickets yet, have you?", tr: { ru: "Ты ведь ещё не купил билеты?", uz: "Chiptalarni hali bron qilmagansan-a?" }, hl: "have you",
            note: { en: "A negative sentence takes a positive tag. With a rise it is a real question.", ru: "После отрицания идёт положительный хвостик. С повышением это настоящий вопрос.", uz: "Inkor gapdan keyin tasdiq qo‘shimcha keladi. Ko‘tarilish bilan aytilsa, bu haqiqiy savol." },
          },
          { en: "Madina works at the children's hospital, doesn't she?", tr: { ru: "Мадина ведь работает в детской больнице?", uz: "Madina bolalar shifoxonasida ishlaydi-a?" }, hl: "doesn't she" },
          { en: "Nobody told you about the change of room, did they?", tr: { ru: "Тебе ведь никто не сказал о смене аудитории?", uz: "Xona o‘zgargani haqida senga hech kim aytmadi-a?" }, hl: "did they" },
          { en: "Let's meet at the station at seven, shall we?", tr: { ru: "Давай встретимся на вокзале в семь, хорошо?", uz: "Soat yettida vokzalda uchrashaylik, maylimi?" }, hl: "shall we" },
          { en: "I'm not late, am I?", tr: { ru: "Я ведь не опоздал?", uz: "Kechikmadim-a?" }, hl: "am I" },
          { en: "Pass me the salt, will you?", tr: { ru: "Передай мне соль, пожалуйста.", uz: "Tuzni uzatib yuborasanmi?" }, hl: "will you" },
          { en: "It's a beautiful evening, isn't it?", tr: { ru: "Прекрасный вечер, не правда ли?", uz: "Ajoyib oqshom-a?" }, hl: "isn't it" },
          { en: "Your brother studies economics in Moscow, doesn't he?", tr: { ru: "Твой брат ведь изучает экономику в Москве?", uz: "Akang Moskvada iqtisodni o‘qiyapti-a?" }, hl: "doesn't he" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "intonation", ipa: "/ˌɪntəˈneɪʃn/", pos: "noun", def: { en: "the music of a sentence: how your voice goes up and down", ru: "интонация: как голос поднимается и опускается в предложении", uz: "ohang: gapda ovozning ko‘tarilib-pasayishi" }, tr: { ru: "интонация", uz: "ohang" }, ex: "Your grammar is good, but your intonation is flat.", exTr: { ru: "Грамматика у вас хорошая, но интонация ровная.", uz: "Grammatikangiz yaxshi, lekin ohangingiz tekis." } },
          { w: "pitch", ipa: "/pɪtʃ/", pos: "noun", def: { en: "how high or low a voice sounds", ru: "высота голоса", uz: "ovozning balandligi yoki pastligi" }, tr: { ru: "высота тона", uz: "ovoz balandligi" }, ex: "Her pitch rises at the end of the question.", exTr: { ru: "В конце вопроса её тон повышается.", uz: "Savol oxirida uning ovozi ko‘tariladi." } },
          { w: "rise", ipa: "/raɪz/", pos: "verb", def: { en: "to go up; your voice rises when you are not finished", ru: "подниматься; голос поднимается, когда вы ещё не закончили", uz: "ko‘tarilmoq; gap tugamaganda ovoz ko‘tariladi" }, tr: { ru: "повышаться", uz: "ko‘tarilmoq" }, ex: "Let your voice rise on each item of the list.", exTr: { ru: "Повышайте голос на каждом пункте перечисления.", uz: "Ro‘yxatning har bir bo‘lagida ovozingizni ko‘taring." } },
          { w: "fall", ipa: "/fɔːl/", pos: "verb", def: { en: "to go down; your voice falls when you are sure or finished", ru: "понижаться; голос понижается, когда вы уверены или закончили", uz: "pasaymoq; ishonchingiz komil yoki gap tugaganda ovoz pasayadi" }, tr: { ru: "понижаться", uz: "pasaymoq" }, ex: "Your voice should fall on the last name in the list.", exTr: { ru: "На последнем имени в перечислении голос должен понизиться.", uz: "Ro‘yxatdagi oxirgi ismda ovoz pasayishi kerak." } },
          { w: "question tag", ipa: "/ˈkwestʃən tæɡ/", pos: "phrase", def: { en: "the short question at the end of a sentence: …, isn't it?", ru: "разделительный вопрос — короткий «хвостик» в конце предложения: …, isn't it?", uz: "gap oxiridagi qisqa savol: …, isn't it?" }, tr: { ru: "разделительный вопрос", uz: "so‘roq qo‘shimchasi" }, ex: "English uses a question tag where Russian uses «не так ли».", exTr: { ru: "Английский использует разделительный вопрос там, где русский — «не так ли».", uz: "Ingliz tili «shundaymi» o‘rniga so‘roq qo‘shimchasidan foydalanadi." } },
          { w: "auxiliary", ipa: "/ɔːɡˈzɪliəri/", pos: "noun", def: { en: "a helping verb such as be, do, have, can — the tag copies it", ru: "вспомогательный глагол: be, do, have, can — именно его повторяет хвостик", uz: "yordamchi fe’l: be, do, have, can — qo‘shimcha aynan shuni takrorlaydi" }, tr: { ru: "вспомогательный глагол", uz: "yordamchi fe’l" }, ex: "Find the auxiliary first, then build the tag.", exTr: { ru: "Сначала найдите вспомогательный глагол, потом стройте хвостик.", uz: "Avval yordamchi fe’lni toping, keyin qo‘shimchani tuzing." } },
          { w: "confirm", ipa: "/kənˈfɜːm/", pos: "verb", def: { en: "to check that something is true", ru: "подтвердить, уточнить, что это так", uz: "tasdiqlamoq, to‘g‘riligini aniqlamoq" }, tr: { ru: "подтвердить", uz: "tasdiqlamoq" }, ex: "I just want to confirm the time of the meeting.", exTr: { ru: "Я просто хочу уточнить время встречи.", uz: "Uchrashuv vaqtini aniqlab olmoqchiman." } },
          { w: "agreement", ipa: "/əˈɡriːmənt/", pos: "noun", def: { en: "when people have the same opinion", ru: "согласие: когда мнения совпадают", uz: "rozilik: fikrlar bir xil bo‘lganda" }, tr: { ru: "согласие", uz: "rozilik" }, ex: "A falling tag invites agreement.", exTr: { ru: "Падающий хвостик приглашает согласиться.", uz: "Pasayuvchi qo‘shimcha rozilikka undaydi." } },
          { w: "pause", ipa: "/pɔːz/", pos: "noun", def: { en: "a short stop in speaking", ru: "короткая остановка в речи, пауза", uz: "nutqdagi qisqa to‘xtash" }, tr: { ru: "пауза", uz: "pauza" }, ex: "Make a small pause before the last item.", exTr: { ru: "Сделайте небольшую паузу перед последним пунктом.", uz: "Oxirgi bo‘lakdan oldin kichik pauza qiling." } },
          { w: "item", ipa: "/ˈaɪtəm/", pos: "noun", def: { en: "one thing in a list", ru: "пункт, предмет в списке", uz: "ro‘yxatdagi bitta narsa, bo‘lak" }, tr: { ru: "пункт", uz: "bo‘lak" }, ex: "There are five items on my shopping list.", exTr: { ru: "В моём списке покупок пять пунктов.", uz: "Xaridlar ro‘yxatimda beshta narsa bor." } },
          { w: "certain", ipa: "/ˈsɜːtn/", pos: "adjective", def: { en: "completely sure", ru: "совершенно уверенный", uz: "ishonchi komil" }, tr: { ru: "уверенный", uz: "ishonchli" }, ex: "Use a falling tag when you are certain.", exTr: { ru: "Используйте падающий хвостик, когда вы уверены.", uz: "Ishonchingiz komil bo‘lsa, pasayuvchi qo‘shimchani ishlating." } },
          { w: "polite", ipa: "/pəˈlaɪt/", pos: "adjective", def: { en: "showing good manners to other people", ru: "вежливый", uz: "xushmuomala, odobli" }, tr: { ru: "вежливый", uz: "xushmuomala" }, ex: "Will you? makes an order more polite.", exTr: { ru: "Will you? делает просьбу вежливее.", uz: "Will you? buyruqni yumshatadi." } },
        ],
      },
      {
        t: "listen", title: "Planning a picnic",
        intro: {
          en: "Olga and Aziz are planning a picnic. Listen for the shopping list and for the question tags: which tags are real questions?",
          ru: "Ольга и Азиз планируют пикник. Слушайте список покупок и разделительные вопросы: какие из них — настоящие вопросы?",
          uz: "Olga va Aziz sayr-piknikni rejalashtirmoqda. Xaridlar ro‘yxati va so‘roq qo‘shimchalariga quloq soling: qaysilari haqiqiy savol?",
        },
        lines: [
          { who: "Olga", voice: "f", text: "We need bread, cheese, tomatoes and a big bottle of water.", tr: { ru: "Нам нужны хлеб, сыр, помидоры и большая бутылка воды.", uz: "Bizga non, pishloq, pomidor va katta shisha suv kerak." } },
          { who: "Aziz", voice: "m", text: "You've already bought the bread, haven't you?", tr: { ru: "Ты ведь уже купила хлеб?", uz: "Nonni allaqachon olding-a?" } },
          { who: "Olga", voice: "f", text: "No, I haven't. The shop was closed. You can go this evening, can't you?", tr: { ru: "Нет. Магазин был закрыт. Ты ведь можешь сходить сегодня вечером?", uz: "Yo‘q. Do‘kon yopiq edi. Bugun kechqurun borsang bo‘ladi-a?" } },
          { who: "Aziz", voice: "m", text: "Of course. Shall I bring some fruit as well — apples, grapes and melon?", tr: { ru: "Конечно. Мне ещё фруктов принести — яблоки, виноград и дыню?", uz: "Albatta. Meva ham olib kelaymi — olma, uzum va qovun?" } },
          { who: "Olga", voice: "f", text: "Good idea. Timur doesn't eat melon, does he?", tr: { ru: "Хорошая мысль. Тимур ведь не ест дыню?", uz: "Yaxshi fikr. Temur qovun yemaydi-a?" } },
          { who: "Aziz", voice: "m", text: "He loves it, actually. Let's meet at the bus stop at nine, shall we?", tr: { ru: "Вообще-то он её обожает. Давай встретимся на остановке в девять, хорошо?", uz: "Aslida u qovunni juda yaxshi ko‘radi. Soat to‘qqizda bekatda uchrashaylik, maylimi?" } },
          { who: "Olga", voice: "f", text: "Nine is fine. It won't rain tomorrow, will it?", tr: { ru: "Девять подходит. Завтра ведь не будет дождя?", uz: "To‘qqiz bo‘laveradi. Ertaga yomg‘ir yog‘maydi-a?" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "You are from Tashkent, isn't it?", right: "You are from Tashkent, aren't you?",
            why: { en: "English does not have one fixed tag like «не так ли» or «shundaymi». Copy the auxiliary (are) and the subject (you).", ru: "В английском нет одного застывшего хвостика, как «не так ли». Повторите вспомогательный глагол (are) и подлежащее (you).", uz: "Ingliz tilida «shundaymi» kabi bitta qotib qolgan qo‘shimcha yo‘q. Yordamchi fe’l (are) va egani (you) takrorlang." },
          },
          {
            wrong: "She can't drive, can't she?", right: "She can't drive, can she?",
            why: { en: "A negative sentence needs a POSITIVE tag. Two negatives cancel the question.", ru: "После отрицательного предложения нужен ПОЛОЖИТЕЛЬНЫЙ хвостик. Два отрицания убивают вопрос.", uz: "Inkor gapdan keyin TASDIQ qo‘shimcha kerak. Ikki inkor savolni yo‘qqa chiqaradi." },
          },
          {
            wrong: "We need bread ↘, milk ↘, cheese ↘ and tea ↘.", right: "We need bread ↗, milk ↗, cheese ↗ and tea ↘.",
            why: { en: "Falling on every item sounds like four separate sentences, and your listener interrupts you.", ru: "Понижение на каждом пункте звучит как четыре отдельных предложения, и собеседник вас перебивает.", uz: "Har bir bo‘lakda pasaytirish to‘rtta alohida gapdek eshitiladi va suhbatdosh so‘zingizni bo‘ladi." },
          },
          {
            wrong: "Lovely weather, isn't it ↗?", right: "Lovely weather, isn't it ↘?",
            why: { en: "Small talk is not a real question. A rise here means «Is it? I'm not sure», which confuses people.", ru: "Светская фраза — не настоящий вопрос. Повышение здесь значит «Разве? Я не уверен», и это сбивает с толку.", uz: "Oddiy suhbat haqiqiy savol emas. Bu yerda ko‘tarilish «Shundaymi? Ishonchim yo‘q» degani bo‘lib, odamni chalg‘itadi." },
          },
          {
            wrong: "Let's start now, don't we?", right: "Let's start now, shall we?",
            why: { en: "After Let's the tag is always shall we? After an imperative it is will you? or can you?", ru: "После Let's хвостик всегда shall we? После повелительного наклонения — will you? или can you?", uz: "Let's dan keyin qo‘shimcha doim shall we? Buyruq gapdan keyin esa will you? yoki can you?" },
          },
          {
            wrong: "Would you like tea or coffee ↗?", right: "Would you like tea or coffee ↘?",
            why: { en: "With a rise you are asking «do you want anything to drink?»; with a fall you are offering exactly these two.", ru: "С повышением вы спрашиваете «хотите ли вы чего-нибудь попить?», с понижением предлагаете именно эти два напитка.", uz: "Ko‘tarilish bilan «umuman ichimlik xohlaysizmi?» deb so‘raysiz; pasayish bilan aynan shu ikkitasini taklif qilasiz." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e1", kind: "mc", instr: CHOOSE,
          prompt: "You've met Timur before, haven't you? — said with a FALLING tag. What does the speaker mean?",
          options: ["I'm almost sure you have; please agree.", "I have no idea and I need the information.", "I don't believe you at all."], answer: 0,
          wrong: { 1: { en: "That is the meaning of a rising tag.", ru: "Это значение восходящего хвостика.", uz: "Bu ko‘tariluvchi qo‘shimchaning ma’nosi." } },
          hint: { en: "Falling = sure.", ru: "Понижение = уверенность.", uz: "Pasayish = ishonch." },
          why: { en: "A falling tag is a comment, not a question: the speaker already knows and wants agreement.", ru: "Падающий хвостик — это замечание, а не вопрос: говорящий уже знает и ждёт согласия.", uz: "Pasayuvchi qo‘shimcha — savol emas, mulohaza: so‘zlovchi allaqachon biladi va rozilik kutadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which tune do you use when you really do not know the answer?",
          options: ["a rising tag", "a falling tag", "no tag at all"], answer: 0,
          hint: { en: "Which tune sounds like a yes/no question?", ru: "Какая мелодия похожа на общий вопрос?", uz: "Qaysi ohang umumiy savolga o‘xshaydi?" },
          why: { en: "Rising tags behave like yes/no questions and ask for information; falling tags ask for agreement.", ru: "Восходящие хвостики ведут себя как общие вопросы и просят информацию; падающие просят согласия.", uz: "Ko‘tariluvchi qo‘shimchalar umumiy savol kabi ma’lumot so‘raydi; pasayuvchilari rozilik so‘raydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e3", kind: "mc", instr: CHOOSE,
          prompt: "How do you say the list bread, milk, cheese and tea?",
          options: ["rise on bread, milk and cheese; fall on tea", "fall on every word", "rise on every word, including tea"], answer: 0,
          wrong: { 2: { en: "Then the listener waits for a fifth item that never comes.", ru: "Тогда слушатель ждёт пятый пункт, которого не будет.", uz: "Unda tinglovchi hech qachon kelmaydigan beshinchi bo‘lakni kutib qoladi." } },
          hint: { en: "The fall is the full stop of a list.", ru: "Понижение — это точка в конце перечисления.", uz: "Pasayish — ro‘yxat oxiridagi nuqta." },
          why: { en: "Each item rises to say «there is more»; the last one falls to say «that is all».", ru: "Каждый пункт идёт вверх — «есть ещё»; последний идёт вниз — «это всё».", uz: "Har bir bo‘lak «davomi bor» deb yuqoriga ko‘tariladi; oxirgisi «hammasi shu» deb pastga tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e4", kind: "mc", instr: CHOOSE,
          prompt: "Would you like tea or coffee? — with a FALL on coffee. What does it mean?",
          options: ["Choose one of these two drinks.", "Do you want anything to drink?", "I am surprised that you are thirsty."], answer: 0,
          wrong: { 1: { en: "That is the rising version: Would you like a drink ↗?", ru: "Это вариант с повышением: Would you like a drink ↗?", uz: "Bu ko‘tarilishli variant: Would you like a drink ↗?" } },
          hint: { en: "A fall closes the choice.", ru: "Понижение закрывает выбор.", uz: "Pasayish tanlovni yopadi." },
          why: { en: "A falling choice question offers a closed list: tea or coffee, nothing else. The natural answer is one of them, not yes.", ru: "Альтернативный вопрос с понижением предлагает закрытый список: чай или кофе, больше ничего. Естественный ответ — один из них, а не yes.", uz: "Pasayuvchi tanlov savoli yopiq ro‘yxatni taklif qiladi: choy yoki qahva, boshqasi emas. Tabiiy javob — ulardan biri, yes emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e5", kind: "fill", instr: ONE_WORD,
          prompt: "Madina works at the hospital, ___ she?",
          answer: ["doesn't", "does not"],
          tr: { ru: "Мадина ведь работает в больнице?", uz: "Madina shifoxonada ishlaydi-a?" },
          hint: { en: "There is no auxiliary in the sentence, so use do / does / did.", ru: "В предложении нет вспомогательного глагола, значит берём do / does / did.", uz: "Gapda yordamchi fe’l yo‘q, demak do / does / did olinadi." },
          why: { en: "works is present simple, third person → the negative tag is doesn't she?", ru: "works — Present Simple, третье лицо → отрицательный хвостик doesn't she?", uz: "works — Present Simple, uchinchi shaxs → inkor qo‘shimcha doesn't she?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e6", kind: "fill", instr: ONE_WORD,
          prompt: "You haven't finished your essay, ___ you?",
          answer: ["have"],
          tr: { ru: "Ты ведь ещё не дописал эссе?", uz: "Inshoyingni hali tugatmadingmi?" },
          hint: { en: "The sentence is negative, so the tag is positive.", ru: "Предложение отрицательное, значит хвостик положительный.", uz: "Gap inkor, demak qo‘shimcha tasdiq." },
          why: { en: "haven't finished → have you? Never repeat the negative: haven't you? is wrong here.", ru: "haven't finished → have you? Не повторяйте отрицание: haven't you? здесь неверно.", uz: "haven't finished → have you? Inkorni takrorlamang: bu yerda haven't you? xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e7", kind: "fill", instr: ONE_WORD,
          prompt: "Let's take a taxi to the airport, ___ we?",
          answer: ["shall"],
          tr: { ru: "Давай поедем в аэропорт на такси, хорошо?", uz: "Aeroportga taksida boraylik, maylimi?" },
          hint: { en: "Let's has its own special tag.", ru: "У Let's есть свой особый хвостик.", uz: "Let's ning o‘z maxsus qo‘shimchasi bor." },
          why: { en: "Let's + verb always takes shall we?, because it is a suggestion for both speakers.", ru: "После Let's + глагол всегда shall we?, потому что это предложение для обоих собеседников.", uz: "Let's + fe’l doim shall we? oladi, chunki bu ikkala suhbatdosh uchun taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e8", kind: "fill", instr: ONE_WORD,
          prompt: "I'm the last person in the queue, ___ I?",
          answer: ["aren't", "are not"],
          tr: { ru: "Я ведь последний в очереди?", uz: "Navbatda oxirgi odam menman-a?" },
          hint: { en: "English has no «amn't».", ru: "В английском нет формы «amn't».", uz: "Ingliz tilida «amn't» shakli yo‘q." },
          why: { en: "The tag for I am is aren't I? — an exception you simply learn.", ru: "Хвостик для I am — aren't I?, это исключение, которое надо запомнить.", uz: "I am uchun qo‘shimcha — aren't I?, bu yod olinadigan istisno." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e9", kind: "match", instr: MATCH,
          pairs: [
            { en: "Lovely weather, isn't it? (falling)", m: { en: "small talk: I expect you to agree", ru: "светская беседа: жду согласия", uz: "oddiy suhbat: rozilik kutyapman" } },
            { en: "You're Aziz's sister, aren't you? (rising)", m: { en: "a real question: I think so, but I am not sure", ru: "настоящий вопрос: кажется, да, но я не уверен", uz: "haqiqiy savol: shekilli, lekin ishonchim yo‘q" } },
            { en: "Pass me the salt, will you?", m: { en: "a polite request after an imperative", ru: "вежливая просьба после повелительного наклонения", uz: "buyruq gapdan keyingi xushmuomala iltimos" } },
            { en: "Let's leave at six, shall we?", m: { en: "a suggestion for both of us", ru: "предложение для нас обоих", uz: "ikkalamiz uchun taklif" } },
            { en: "Nobody phoned, did they?", m: { en: "a positive tag after a negative word", ru: "положительный хвостик после отрицательного слова", uz: "inkor so‘zdan keyingi tasdiq qo‘shimcha" } },
          ],
          hint: { en: "Look at the first words: Let's, an imperative, Nobody…", ru: "Смотрите на начало: Let's, повелительное наклонение, Nobody…", uz: "Boshiga qarang: Let's, buyruq shakli, Nobody…" },
          why: { en: "The grammar of the tag depends on the sentence; the meaning depends on the tune.", ru: "Грамматика хвостика зависит от предложения, а смысл — от интонации.", uz: "Qo‘shimchaning grammatikasi gapga, ma’nosi esa ohangga bog‘liq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences have a correct question tag?",
          options: ["You're coming with us, aren't you?", "He is a teacher, isn't it?", "They live in Bukhara, don't they?", "She can swim, can't she?", "You didn't call me, didn't you?"], answer: [0, 2, 3],
          hint: { en: "Check the auxiliary and the plus/minus balance.", ru: "Проверьте вспомогательный глагол и баланс «плюс — минус».", uz: "Yordamchi fe’lni va «qo‘shuv — ayiruv» muvozanatini tekshiring." },
          why: { en: "isn't it? must be isn't he?; didn't you? after a negative must be did you?", ru: "isn't it? должно быть isn't he?; после отрицания вместо didn't you? нужно did you?", uz: "isn't it? o‘rniga isn't he? bo‘lishi kerak; inkordan keyin didn't you? emas, did you? kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e11", kind: "fix", instr: FIX,
          sentence: "You're from Tashkent, aren't it?", at: 4, answer: ["you?", "you"],
          hint: { en: "The tag repeats the subject of the sentence.", ru: "Хвостик повторяет подлежащее предложения.", uz: "Qo‘shimcha gapning egasini takrorlaydi." },
          why: { en: "You're from Tashkent, aren't you? The pronoun must match you, not it.", ru: "You're from Tashkent, aren't you? Местоимение должно совпадать с you, а не с it.", uz: "You're from Tashkent, aren't you? Olmosh it ga emas, you ga mos kelishi kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e12", kind: "fix", instr: FIX,
          sentence: "Timur can swim very well, can he?", at: 5, answer: ["can't"],
          hint: { en: "A positive sentence takes a negative tag.", ru: "После утверждения идёт отрицательный хвостик.", uz: "Tasdiq gapdan keyin inkor qo‘shimcha keladi." },
          why: { en: "Timur can swim very well, can't he? Positive sentence + negative tag.", ru: "Timur can swim very well, can't he? Утверждение + отрицательный хвостик.", uz: "Timur can swim very well, can't he? Tasdiq gap + inkor qo‘shimcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e13", kind: "order", instr: ORDER_Q,
          words: ["Madina", "works", "at", "the", "hospital,", "doesn't", "she?"],
          tr: { ru: "Мадина ведь работает в больнице?", uz: "Madina shifoxonada ishlaydi-a?" },
          hint: { en: "Statement first, tag last.", ru: "Сначала утверждение, в конце хвостик.", uz: "Avval gap, oxirida qo‘shimcha." },
          why: { en: "Madina works at the hospital, doesn't she? The tag always comes after the full sentence.", ru: "Madina works at the hospital, doesn't she? Хвостик всегда идёт после полного предложения.", uz: "Madina works at the hospital, doesn't she? Qo‘shimcha doim to‘liq gapdan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e14", kind: "order", instr: ORDER_Q,
          words: ["Nobody", "told", "you", "about", "the", "change,", "did", "they?"],
          tr: { ru: "Тебе ведь никто не сказал об изменении?", uz: "O‘zgarish haqida senga hech kim aytmadi-a?" },
          hint: { en: "Nobody is a negative word, so the tag is positive and plural.", ru: "Nobody — отрицательное слово, поэтому хвостик положительный и во множественном числе.", uz: "Nobody — inkor so‘z, shuning uchun qo‘shimcha tasdiq va ko‘plikda bo‘ladi." },
          why: { en: "Nobody told you about the change, did they? With nobody / somebody / everybody we use they in the tag.", ru: "Nobody told you about the change, did they? С nobody / somebody / everybody в хвостике используется they.", uz: "Nobody told you about the change, did they? nobody / somebody / everybody bilan qo‘shimchada they ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e15", kind: "listen", instr: LISTEN,
          say: "We need bread, cheese, tomatoes and a big bottle of water.",
          prompt: "How many items are on Olga's list?",
          options: ["four", "three", "five"], answer: 0,
          hint: { en: "The fall at the end tells you where the list stops.", ru: "Понижение в конце показывает, где список заканчивается.", uz: "Oxirdagi pasayish ro‘yxat qayerda tugaganini ko‘rsatadi." },
          why: { en: "bread, cheese, tomatoes (rising) and water (falling) — four items in all.", ru: "bread, cheese, tomatoes (вверх) и water (вниз) — всего четыре пункта.", uz: "bread, cheese, tomatoes (yuqoriga) va water (pastga) — jami to‘rtta bo‘lak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e16", kind: "listen", instr: LISTEN,
          say: "He loves it, actually. Let's meet at the bus stop at nine, shall we?",
          prompt: "Where do Aziz and Olga agree to meet?",
          options: ["at the bus stop", "at the market", "at Olga's house"], answer: 0,
          hint: { en: "Listen to the suggestion after Let's.", ru: "Послушайте предложение после Let's.", uz: "Let's dan keyingi taklifni tinglang." },
          why: { en: "Let's meet at the bus stop at nine, shall we? — a suggestion, so the tag is shall we?", ru: "Let's meet at the bus stop at nine, shall we? — это предложение, поэтому хвостик shall we?", uz: "Let's meet at the bus stop at nine, shall we? — bu taklif, shuning uchun qo‘shimcha shall we?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e17", kind: "dict", instr: DICT,
          say: "You haven't booked the tickets yet, have you?",
          answer: ["You haven't booked the tickets yet, have you?", "You have not booked the tickets yet, have you?", "You haven't booked the tickets yet have you?"],
          hint: { en: "Negative sentence, positive tag — and a comma before it.", ru: "Отрицательное предложение, положительный хвостик — и запятая перед ним.", uz: "Inkor gap, tasdiq qo‘shimcha — va undan oldin vergul." },
          why: { en: "Write the comma: the tag is a separate little question. haven't → have you?", ru: "Ставьте запятую: хвостик — отдельный маленький вопрос. haven't → have you?", uz: "Vergul qo‘ying: qo‘shimcha — alohida kichik savol. haven't → have you?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-tag-inton-e18", kind: "dict", instr: DICT,
          say: "It won't rain tomorrow, will it?",
          answer: ["It won't rain tomorrow, will it?", "It will not rain tomorrow, will it?", "It won't rain tomorrow will it?"],
          hint: { en: "won't is the negative of will.", ru: "won't — отрицательная форма will.", uz: "won't — will ning inkor shakli." },
          why: { en: "It won't rain tomorrow, will it? A rising tag here shows that the speaker is worried and really asking.", ru: "It won't rain tomorrow, will it? Восходящий тон здесь показывает, что говорящий беспокоится и правда спрашивает.", uz: "It won't rain tomorrow, will it? Bu yerda ko‘tariluvchi ohang so‘zlovchi xavotirda va chindan so‘rayotganini ko‘rsatadi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Let your voice climb on every item of the list and drop clearly on the last one; make the first three tags fall and the last two rise.",
          ru: "Послушайте и повторите. Поднимайте голос на каждом пункте перечисления и чётко понижайте на последнем; первые три хвостика произнесите с понижением, последние два — с повышением.",
          uz: "Tinglang va takrorlang. Ro‘yxatning har bir bo‘lagida ovozingizni ko‘taring, oxirgisida aniq pasaytiring; birinchi uchta qo‘shimchani pasayish, oxirgi ikkitasini ko‘tarilish bilan ayting.",
        },
        lines: [
          { voice: "f", text: "We need bread, milk, cheese and green tea.", tr: { ru: "Нам нужны хлеб, молоко, сыр и зелёный чай.", uz: "Bizga non, sut, pishloq va ko‘k choy kerak." } },
          { voice: "m", text: "I've invited Aziz, Madina, Timur and Olga.", tr: { ru: "Я пригласил Азиза, Мадину, Тимура и Ольгу.", uz: "Men Aziz, Madina, Temur va Olgani taklif qildim." } },
          { voice: "f2", text: "It's a beautiful evening, isn't it?", tr: { ru: "Прекрасный вечер, не правда ли?", uz: "Ajoyib oqshom-a?" } },
          { voice: "m2", text: "You work in the city centre, don't you?", tr: { ru: "Вы ведь работаете в центре города?", uz: "Siz shahar markazida ishlaysiz-a?" } },
          { voice: "f", text: "You haven't seen my keys, have you?", tr: { ru: "Ты ведь не видел мои ключи?", uz: "Kalitlarimni ko‘rmadingmi?" } },
          { voice: "m", text: "Let's take the early bus, shall we?", tr: { ru: "Давай поедем на раннем автобусе, хорошо?", uz: "Erta avtobusda ketaylik, maylimi?" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short conversation (100–130 words) between two friends who are organising a trip. Include one list of at least four things and at least four question tags. After each tag write an arrow: ↘ if the speaker is sure, ↗ if it is a real question.",
          ru: "Напишите короткий диалог (100–130 слов) двух друзей, которые организуют поездку. Включите одно перечисление минимум из четырёх пунктов и не меньше четырёх разделительных вопросов. После каждого хвостика поставьте стрелку: ↘, если говорящий уверен, ↗, если это настоящий вопрос.",
          uz: "Sayohat uyushtirayotgan ikki do‘stning qisqa suhbatini yozing (100–130 so‘z). Kamida to‘rt bo‘lakli bitta ro‘yxat va kamida to‘rtta so‘roq qo‘shimchasi bo‘lsin. Har bir qo‘shimchadan keyin strelka qo‘ying: so‘zlovchi ishonchi komil bo‘lsa ↘, haqiqiy savol bo‘lsa ↗.",
        },
        tips: [
          { en: "Find the auxiliary first (am / is / have / can / will); if there is none, use do, does or did.", ru: "Сначала найдите вспомогательный глагол (am / is / have / can / will); если его нет, берите do, does или did.", uz: "Avval yordamchi fe’lni toping (am / is / have / can / will); u bo‘lmasa, do, does yoki did ishlating." },
          { en: "Remember the exceptions: I'm…, aren't I? · Let's…, shall we? · Open it, will you?", ru: "Помните об исключениях: I'm…, aren't I? · Let's…, shall we? · Open it, will you?", uz: "Istisnolarni eslang: I'm…, aren't I? · Let's…, shall we? · Open it, will you?" },
          { en: "Put a comma before every tag and keep the list items short.", ru: "Ставьте запятую перед каждым хвостиком и делайте пункты перечисления короткими.", uz: "Har bir qo‘shimchadan oldin vergul qo‘ying va ro‘yxat bo‘laklarini qisqa saqlang." },
        ],
        model: "Olga: We're going to Khiva on Friday, aren't we ↘? Aziz: Yes, the tickets are booked. You haven't packed yet, have you ↗? Olga: Not yet. I still need a jacket, a hat, sun cream and a good book. Aziz: You don't need sun cream in November, do you ↗? Olga: Of course I do. The sun is strong there, isn't it ↘? Aziz: Maybe. Let's leave the flat at six, shall we ↘? The train won't wait for us. Olga: Six is very early, but fine. Your brother is driving us to the station, isn't he ↗? Aziz: He promised. Don't forget your passport, will you ↘?",
        modelTr: {
          ru: "Ольга: Мы ведь едем в Хиву в пятницу? Азиз: Да, билеты куплены. Ты ведь ещё не собрала вещи? Ольга: Нет. Мне ещё нужны куртка, шапка, крем от солнца и хорошая книга. Азиз: В ноябре крем от солнца не нужен, разве нет? Ольга: Конечно нужен. Солнце там сильное, правда ведь? Азиз: Может быть. Давай выйдем из квартиры в шесть, хорошо? Поезд нас не подождёт. Ольга: Шесть — очень рано, но ладно. Твой брат ведь отвезёт нас на вокзал? Азиз: Он обещал. Не забудь паспорт, хорошо?",
          uz: "Olga: Juma kuni Xivaga ketyapmiz-a? Aziz: Ha, chiptalar bron qilingan. Hali narsalaringni yig‘madingmi? Olga: Yo‘q. Menga hamon kurtka, shapka, quyoshdan himoya kremi va yaxshi kitob kerak. Aziz: Noyabrda quyoshdan himoya kremi kerak emas-ku? Olga: Albatta kerak. U yerda quyosh kuchli-ku, to‘g‘rimi? Aziz: Balki. Uydan oltida chiqaylik, maylimi? Poyezd bizni kutmaydi. Olga: Olti juda erta, lekin mayli. Akang bizni vokzalga olib boradi-a? Aziz: Va’da bergan. Pasportingni unutma, xo‘pmi?",
        },
      },
    ],
    quiz: [
      {
        id: "b1-tag-inton-q1", kind: "fill", instr: ONE_WORD,
        prompt: "Your parents came from Bukhara, ___ they?",
        answer: ["didn't", "did not"],
        hint: { en: "came is past simple.", ru: "came — Past Simple.", uz: "came — Past Simple." },
        why: { en: "A past simple sentence with no auxiliary takes didn't in the tag: didn't they?", ru: "Предложение в Past Simple без вспомогательного глагола получает didn't в хвостике: didn't they?", uz: "Yordamchi fe’lsiz Past Simple gapi qo‘shimchada didn't oladi: didn't they?" },
      },
      {
        id: "b1-tag-inton-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence shows that the speaker is NOT sure and wants an answer?",
        options: ["You've got my number, haven't you? (rising)", "You've got my number, haven't you? (falling)", "You've got my number."], answer: 0,
        hint: { en: "Which tune is a real question?", ru: "Какая мелодия — настоящий вопрос?", uz: "Qaysi ohang haqiqiy savol?" },
        why: { en: "The rise turns the tag into a genuine question; the fall only asks for agreement.", ru: "Повышение превращает хвостик в настоящий вопрос; понижение лишь просит согласия.", uz: "Ko‘tarilish qo‘shimchani haqiqiy savolga aylantiradi; pasayish faqat rozilik so‘raydi." },
      },
      {
        id: "b1-tag-inton-q3", kind: "mc", instr: CHOOSE,
        prompt: "Where does your voice fall in the list apples, grapes, melon and bread?",
        options: ["on bread", "on apples", "on every item"], answer: 0,
        hint: { en: "The fall marks the end.", ru: "Понижение отмечает конец.", uz: "Pasayish oxirni bildiradi." },
        why: { en: "Only the last item falls; the others rise to show that the list continues.", ru: "Понижается только последний пункт; остальные идут вверх, показывая, что перечисление продолжается.", uz: "Faqat oxirgi bo‘lak pasayadi; qolganlari ro‘yxat davom etishini ko‘rsatib, yuqoriga ko‘tariladi." },
      },
      {
        id: "b1-tag-inton-q4", kind: "fix", instr: FIX,
        sentence: "It's a beautiful day, isn't he?", at: 5, answer: ["it?", "it"],
        hint: { en: "What is the subject of the sentence?", ru: "Какое в предложении подлежащее?", uz: "Gapning egasi qaysi?" },
        why: { en: "It's a beautiful day, isn't it? The tag pronoun copies the subject it.", ru: "It's a beautiful day, isn't it? Местоимение в хвостике повторяет подлежащее it.", uz: "It's a beautiful day, isn't it? Qo‘shimchadagi olmosh ega — it ni takrorlaydi." },
      },
      {
        id: "b1-tag-inton-q5", kind: "multi",
        instr: { en: "Choose all the sentences where a rising tag is the better choice.", ru: "Выберите все предложения, где уместнее восходящий хвостик.", uz: "Ko‘tariluvchi qo‘shimcha mos keladigan barcha gaplarni tanlang." },
        prompt: "In which situations is a rising tag better?",
        options: ["You think a stranger is your new neighbour and you want to check.", "You are not sure whether the shop opens on Sunday.", "You and your friend are both enjoying a sunny day and you start a chat."], answer: [0, 1],
        hint: { en: "Rising = I need information.", ru: "Повышение = мне нужна информация.", uz: "Ko‘tarilish = menga ma’lumot kerak." },
        why: { en: "The first two are real questions, so they rise. Small talk about the weather takes a falling tag.", ru: "Первые две ситуации — настоящие вопросы, поэтому интонация восходящая. Светская фраза о погоде требует падающего хвостика.", uz: "Birinchi ikkitasi haqiqiy savol, shuning uchun ohang ko‘tariladi. Ob-havo haqidagi oddiy suhbat pasayuvchi qo‘shimcha oladi." },
      },
    ],
  },
  {
    id: "b1-opinion-essay", level: "b1", unit: "b1-u20", title: "Writing: an opinion essay",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to plan and write a four-paragraph opinion essay: an introduction with your position, two body paragraphs with a reason and an example each, and a conclusion — in formal English with clear linkers.",
      ru: "Вы научитесь планировать и писать эссе-мнение из четырёх абзацев: вступление с вашей позицией, два основных абзаца, в каждом по аргументу и примеру, и заключение — формальным английским с чёткими связками.",
      uz: "Siz to‘rt xatboshili fikr-insho rejalashtirish va yozishni o‘rganasiz: o‘z pozitsiyangiz bayon qilingan kirish, har birida bitta dalil va misol bo‘lgan ikkita asosiy xatboshi va xulosa — aniq bog‘lovchilar bilan rasmiy ingliz tilida.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The four-paragraph plan", ru: "План из четырёх абзацев", uz: "To‘rt xatboshili reja" },
        body: {
          en: "An opinion essay answers one question: what do YOU think, and why? The reader must know your position after the first three lines and must not be surprised at the end. The safest shape is four paragraphs. Paragraph 1 introduces the topic in one sentence and then states your opinion clearly. Paragraphs 2 and 3 each give ONE reason, explained and supported by an example. Paragraph 4 repeats your position in different words and closes the text. One paragraph, one idea: if you start a new reason, start a new paragraph.",
          ru: "Эссе-мнение отвечает на один вопрос: что думаете ВЫ и почему? Читатель должен понять вашу позицию уже после первых трёх строк и не должен удивляться в конце. Самая надёжная структура — четыре абзаца. Абзац 1: одно предложение о теме, затем ясная формулировка вашего мнения. Абзацы 2 и 3: в каждом ОДИН аргумент, раскрытый и подкреплённый примером. Абзац 4: та же позиция другими словами и завершение текста. Один абзац — одна мысль: новый аргумент — новый абзац.",
          uz: "Fikr-insho bitta savolga javob beradi: SIZ nima deb o‘ylaysiz va nega? O‘quvchi dastlabki uch qatordan keyinoq pozitsiyangizni bilishi va oxirida hayratlanmasligi kerak. Eng ishonchli tuzilma — to‘rt xatboshi. 1-xatboshi: bitta gapda mavzu, so‘ng fikringiz aniq bayon qilinadi. 2- va 3-xatboshilar: har birida BITTA dalil, izohi va misoli bilan. 4-xatboshi: xuddi shu pozitsiya boshqa so‘zlar bilan va matnning yakuni. Bir xatboshi — bir fikr: yangi dalil boshlansa, yangi xatboshi boshlanadi.",
        },
        rules: [
          { en: "Paragraph 1: topic sentence + your position. In my opinion, phones should be collected during lessons.", ru: "Абзац 1: предложение о теме + ваша позиция. In my opinion, phones should be collected during lessons.", uz: "1-xatboshi: mavzu gapi + pozitsiyangiz. In my opinion, phones should be collected during lessons." },
          { en: "Paragraphs 2–3: reason → explanation → example. Firstly, … This means that … For instance, in my own class …", ru: "Абзацы 2–3: аргумент → объяснение → пример. Firstly, … This means that … For instance, in my own class …", uz: "2–3-xatboshilar: dalil → izoh → misol. Firstly, … This means that … For instance, in my own class …" },
          { en: "You may answer the other side in paragraph 3: On the other hand, some parents say… This argument is reasonable, but…", ru: "В абзаце 3 можно ответить противоположной стороне: On the other hand, some parents say… This argument is reasonable, but…", uz: "3-xatboshida qarama-qarshi tomonga javob berish mumkin: On the other hand, some parents say… This argument is reasonable, but…" },
          { en: "Paragraph 4: In conclusion, I firmly believe that… — no new reasons, no new examples.", ru: "Абзац 4: In conclusion, I firmly believe that… — никаких новых аргументов и примеров.", uz: "4-xatboshi: In conclusion, I firmly believe that… — yangi dalil va misol yo‘q." },
        ],
        pattern: "intro + position · reason 1 + example · reason 2 / other side · conclusion",
      },
      {
        t: "explain",
        head: { en: "Formal register: how an essay sounds", ru: "Формальный стиль: как звучит эссе", uz: "Rasmiy uslub: insho qanday eshitiladi" },
        body: {
          en: "An essay is not a message to a friend. Write every verb in full: do not, cannot, it is — never don't, can't, it's. Avoid very informal words (kids, stuff, a lot of, guys) and replace them with children, things, many, people. Do not write questions to the reader or exclamation marks. Say your opinion once, with a strong phrase, and then argue: In my opinion / From my point of view / I am convinced that. The linkers are the signposts of your text, so use a different one in each paragraph and always put a comma after it.",
          ru: "Эссе — не сообщение другу. Пишите глаголы полностью: do not, cannot, it is — никогда don't, can't, it's. Избегайте разговорных слов (kids, stuff, a lot of, guys) и заменяйте их на children, things, many, people. Не задавайте вопросов читателю и не ставьте восклицательных знаков. Сформулируйте мнение один раз сильной фразой и дальше аргументируйте: In my opinion / From my point of view / I am convinced that. Связки — указатели в тексте, поэтому в каждом абзаце берите новую и всегда ставьте после неё запятую.",
          uz: "Insho — do‘stga yozilgan xabar emas. Fe’llarni to‘liq yozing: do not, cannot, it is — hech qachon don't, can't, it's emas. Juda og‘zaki so‘zlardan (kids, stuff, a lot of, guys) qoching va ularni children, things, many, people bilan almashtiring. O‘quvchiga savol bermang, undov belgisi qo‘ymang. Fikringizni bir marta kuchli ibora bilan ayting, keyin dalil keltiring: In my opinion / From my point of view / I am convinced that. Bog‘lovchilar — matningizning yo‘l ko‘rsatkichlari, shuning uchun har bir xatboshida boshqasini ishlating va doim undan keyin vergul qo‘ying.",
        },
        rules: [
          { en: "Adding a reason: Firstly, … Secondly, … Moreover, … Furthermore, … In addition, …", ru: "Добавить аргумент: Firstly, … Secondly, … Moreover, … Furthermore, … In addition, …", uz: "Dalil qo‘shish: Firstly, … Secondly, … Moreover, … Furthermore, … In addition, …" },
          { en: "Contrast: However, … On the other hand, … Although many people disagree, … Despite this argument, …", ru: "Противопоставление: However, … On the other hand, … Although many people disagree, … Despite this argument, …", uz: "Qarama-qarshilik: However, … On the other hand, … Although many people disagree, … Despite this argument, …" },
          { en: "Examples and results: For instance, … For example, … As a result, … This means that …", ru: "Примеры и следствия: For instance, … For example, … As a result, … This means that …", uz: "Misol va natija: For instance, … For example, … As a result, … This means that …" },
          { en: "Impersonal openings keep the text formal: It is often said that… · Many people believe that… · There is no doubt that…", ru: "Безличные обороты делают текст формальным: It is often said that… · Many people believe that… · There is no doubt that…", uz: "Shaxssiz tuzilmalar matnni rasmiy saqlaydi: It is often said that… · Many people believe that… · There is no doubt that…" },
          { en: "Finishing: In conclusion, … To sum up, … — then one strong final sentence.", ru: "Завершение: In conclusion, … To sum up, … — и одно сильное финальное предложение.", uz: "Yakun: In conclusion, … To sum up, … — so‘ng bitta kuchli yakuniy gap." },
        ],
        pattern: "Firstly · Moreover · On the other hand · In conclusion",
      },
      {
        t: "explain",
        head: { en: "Before you write: five minutes that save the essay", ru: "Перед письмом: пять минут, которые спасут эссе", uz: "Yozishdan oldin: inshoni qutqaradigan besh daqiqa" },
        body: {
          en: "Do not begin with the first sentence; begin with a plan. Read the question twice and underline exactly what it asks. Then write two reasons in your own language if you need to, choose your best example for each, and only then write in English. Keep thirty words in reserve for the conclusion, and check the word limit: an essay of 180 words when 150 are asked for is fine, but 90 words is an unfinished essay. Leave two minutes at the end to hunt for three things: contractions, missing -s on verbs, and articles.",
          ru: "Не начинайте с первого предложения — начинайте с плана. Прочитайте задание дважды и подчеркните, о чём именно спрашивают. Затем запишите два аргумента (можно на родном языке), выберите к каждому лучший пример и только потом пишите по-английски. Оставьте слов тридцать на заключение и проверьте объём: 180 слов там, где просят 150, — нормально, а 90 слов — незаконченное эссе. В конце оставьте две минуты, чтобы поймать три вещи: сокращения, пропущенное -s у глаголов и артикли.",
          uz: "Birinchi gapdan emas, rejadan boshlang. Topshiriqni ikki marta o‘qing va aynan nima so‘ralayotganini belgilang. So‘ng, kerak bo‘lsa, ona tilingizda ikkita dalil yozing, har biriga eng yaxshi misolni tanlang va shundan keyingina ingliz tilida yozing. Xulosaga o‘ttizta so‘z zaxira qoldiring va hajmni tekshiring: 150 so‘z so‘ralganda 180 so‘z bo‘lsa yaxshi, 90 so‘z esa tugallanmagan insho. Oxirida uch narsani ovlash uchun ikki daqiqa qoldiring: qisqartmalar, fe’ldagi tushib qolgan -s va artikllar.",
        },
        rules: [
          { en: "Plan: position → reason 1 + example → reason 2 + example → conclusion. Four lines on paper.", ru: "План: позиция → аргумент 1 + пример → аргумент 2 + пример → заключение. Четыре строчки на бумаге.", uz: "Reja: pozitsiya → 1-dalil + misol → 2-dalil + misol → xulosa. Qog‘ozda to‘rt qator." },
          { en: "One example beats three general sentences. Use your school, your city, your family.", ru: "Один пример лучше трёх общих фраз. Берите свою школу, свой город, свою семью.", uz: "Bitta misol uchta umumiy gapdan afzal. O‘z maktabingiz, shahringiz, oilangizdan foydalaning." },
          { en: "Do not change your mind in the middle: the position in paragraph 1 must be the position in paragraph 4.", ru: "Не меняйте мнение в середине: позиция из абзаца 1 должна остаться в абзаце 4.", uz: "O‘rtada fikringizni o‘zgartirmang: 1-xatboshidagi pozitsiya 4-xatboshida ham o‘sha bo‘lishi kerak." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "In my opinion, students should wear a school uniform.", tr: { ru: "По моему мнению, школьники должны носить форму.", uz: "Mening fikrimcha, o‘quvchilar maktab formasini kiyishi kerak." }, hl: "In my opinion" },
          {
            en: "It is often said that technology makes young people lazy.", tr: { ru: "Часто говорят, что техника делает молодёжь ленивой.", uz: "Texnika yoshlarni dangasa qiladi, deb tez-tez aytishadi." }, hl: "It is often said that",
            note: { en: "An impersonal opening: you present a popular idea without saying «I».", ru: "Безличное начало: вы излагаете распространённое мнение, не говоря «я».", uz: "Shaxssiz boshlanish: «men» demasdan keng tarqalgan fikrni bayon qilasiz." },
          },
          { en: "Firstly, a uniform saves families a great deal of money.", tr: { ru: "Во-первых, форма экономит семьям немало денег.", uz: "Birinchidan, forma oilalarga ancha pulni tejaydi." }, hl: "Firstly" },
          { en: "Moreover, children stop comparing expensive clothes in the playground.", tr: { ru: "Более того, дети перестают сравнивать дорогую одежду на школьном дворе.", uz: "Bundan tashqari, bolalar maktab hovlisida qimmat kiyimlarni solishtirishni bas qiladi." }, hl: "Moreover" },
          { en: "For instance, my cousin's school introduced a uniform two years ago.", tr: { ru: "Например, в школе моего двоюродного брата форму ввели два года назад.", uz: "Masalan, amakivachchamning maktabida forma ikki yil oldin joriy etilgan." }, hl: "For instance" },
          {
            en: "On the other hand, some parents believe that a uniform is uncomfortable.", tr: { ru: "С другой стороны, некоторые родители считают, что форма неудобная.", uz: "Boshqa tomondan, ba’zi ota-onalar formani noqulay deb hisoblaydi." }, hl: "On the other hand",
            note: { en: "Answer the other side politely, then explain why your opinion still stands.", ru: "Вежливо ответьте противоположной стороне, а затем объясните, почему ваше мнение не меняется.", uz: "Qarama-qarshi tomonga xushmuomalalik bilan javob bering, so‘ng fikringiz nega o‘zgarmasligini tushuntiring." },
          },
          { en: "However, modern uniforms are made of light cotton and cost very little.", tr: { ru: "Однако современная форма шьётся из лёгкого хлопка и стоит совсем немного.", uz: "Biroq zamonaviy formalar yengil paxtadan tikiladi va juda arzon turadi." }, hl: "However" },
          { en: "This argument is reasonable, but it does not change the main point.", tr: { ru: "Этот аргумент разумен, но он не меняет главного.", uz: "Bu dalil o‘rinli, lekin u asosiy fikrni o‘zgartirmaydi." }, hl: "This argument is reasonable" },
          { en: "As a result, the atmosphere in the classroom became much calmer.", tr: { ru: "В результате атмосфера в классе стала гораздо спокойнее.", uz: "Natijada sinfdagi muhit ancha xotirjam bo‘ldi." }, hl: "As a result" },
          { en: "In conclusion, I firmly believe that uniforms should stay in our schools.", tr: { ru: "В заключение я твёрдо убеждён, что форма должна остаться в наших школах.", uz: "Xulosa qilib aytganda, formalar maktablarimizda qolishi kerakligiga qat’iy ishonaman." }, hl: "In conclusion" },
          { en: "There is no doubt that a good education changes a whole family.", tr: { ru: "Нет сомнений, что хорошее образование меняет всю семью.", uz: "Yaxshi ta’lim butun bir oilani o‘zgartirishiga shubha yo‘q." }, hl: "There is no doubt that" },
          { en: "From my point of view, the advantages are stronger than the drawbacks.", tr: { ru: "С моей точки зрения, преимущества сильнее недостатков.", uz: "Mening nuqtayi nazarimcha, afzalliklar kamchiliklardan kuchliroq." }, hl: "From my point of view" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "opinion", ipa: "/əˈpɪnjən/", pos: "noun", def: { en: "what you think about something", ru: "мнение, то, что вы думаете о чём-либо", uz: "fikr, biror narsa haqida o‘ylaganingiz" }, tr: { ru: "мнение", uz: "fikr" }, ex: "In my opinion, the law should change.", exTr: { ru: "По моему мнению, закон надо изменить.", uz: "Mening fikrimcha, qonun o‘zgarishi kerak." } },
          { w: "argument", ipa: "/ˈɑːɡjumənt/", pos: "noun", def: { en: "a reason you give to support an opinion", ru: "довод, аргумент в поддержку мнения", uz: "fikrni qo‘llab-quvvatlovchi dalil" }, tr: { ru: "аргумент", uz: "dalil" }, ex: "His strongest argument was about money.", exTr: { ru: "Его самый сильный аргумент был о деньгах.", uz: "Uning eng kuchli dalili pul haqida edi." } },
          { w: "advantage", ipa: "/ədˈvɑːntɪdʒ/", pos: "noun", def: { en: "a good thing about a plan or a situation", ru: "преимущество, плюс плана или ситуации", uz: "reja yoki vaziyatning yaxshi tomoni" }, tr: { ru: "преимущество", uz: "afzallik" }, ex: "The main advantage is the low price.", exTr: { ru: "Главное преимущество — низкая цена.", uz: "Asosiy afzalligi — arzon narxi." } },
          { w: "drawback", ipa: "/ˈdrɔːbæk/", pos: "noun", def: { en: "a disadvantage; a bad side of something good", ru: "недостаток, минус чего-то в целом хорошего", uz: "kamchilik, yaxshi narsaning yomon tomoni" }, tr: { ru: "недостаток", uz: "kamchilik" }, ex: "The only drawback is the distance.", exTr: { ru: "Единственный недостаток — расстояние.", uz: "Yagona kamchiligi — masofa." } },
          { w: "moreover", ipa: "/mɔːrˈəʊvə/", pos: "adverb", def: { en: "a formal way to add a second, stronger reason", ru: "более того: формальный способ добавить второй, более сильный довод", uz: "bundan tashqari: ikkinchi, kuchliroq dalil qo‘shishning rasmiy usuli" }, tr: { ru: "более того", uz: "bundan tashqari" }, ex: "Moreover, the project costs nothing.", exTr: { ru: "Более того, проект ничего не стоит.", uz: "Bundan tashqari, loyiha hech narsa turmaydi." } },
          { w: "furthermore", ipa: "/ˌfɜːðəˈmɔː/", pos: "adverb", def: { en: "in addition; used like moreover in formal writing", ru: "кроме того; используется как moreover в формальном письме", uz: "shuningdek; rasmiy yozuvda moreover kabi ishlatiladi" }, tr: { ru: "кроме того", uz: "shuningdek" }, ex: "Furthermore, the results were published.", exTr: { ru: "Кроме того, результаты были опубликованы.", uz: "Shuningdek, natijalar e’lon qilindi." } },
          { w: "however", ipa: "/haʊˈevə/", pos: "adverb", def: { en: "but; it introduces the opposite idea and takes a comma", ru: "однако; вводит противоположную мысль и отделяется запятой", uz: "biroq; qarama-qarshi fikrni kiritadi va vergul bilan ajratiladi" }, tr: { ru: "однако", uz: "biroq" }, ex: "However, not everybody agrees.", exTr: { ru: "Однако согласны не все.", uz: "Biroq hamma ham rozi emas." } },
          { w: "convinced", ipa: "/kənˈvɪnst/", pos: "adjective", def: { en: "completely sure about an opinion", ru: "убеждённый, совершенно уверенный в своём мнении", uz: "o‘z fikriga qat’iy ishongan" }, tr: { ru: "убеждённый", uz: "ishongan" }, ex: "I am convinced that this is the best solution.", exTr: { ru: "Я убеждён, что это лучшее решение.", uz: "Bu eng yaxshi yechim ekaniga ishonaman." } },
          { w: "evidence", ipa: "/ˈevɪdəns/", pos: "noun", def: { en: "facts that show that something is true", ru: "факты, доказательства того, что это так", uz: "biror narsaning to‘g‘riligini ko‘rsatadigan dalillar" }, tr: { ru: "доказательства", uz: "dalil" }, ex: "There is clear evidence that reading helps.", exTr: { ru: "Есть ясные доказательства, что чтение помогает.", uz: "O‘qish foyda berishiga aniq dalillar bor." } },
          { w: "state", ipa: "/steɪt/", pos: "verb", def: { en: "to say something clearly and officially", ru: "заявить, чётко и официально сформулировать", uz: "aniq va rasmiy aytmoq, bayon qilmoq" }, tr: { ru: "заявить", uz: "bayon qilmoq" }, ex: "State your opinion in the first paragraph.", exTr: { ru: "Сформулируйте своё мнение в первом абзаце.", uz: "Fikringizni birinchi xatboshida bayon qiling." } },
          { w: "viewpoint", ipa: "/ˈvjuːpɔɪnt/", pos: "noun", def: { en: "the way a person looks at a question", ru: "точка зрения, взгляд человека на вопрос", uz: "nuqtayi nazar, insonning masalaga qarashi" }, tr: { ru: "точка зрения", uz: "nuqtayi nazar" }, ex: "Try to understand the other viewpoint.", exTr: { ru: "Попробуйте понять другую точку зрения.", uz: "Boshqa nuqtayi nazarni tushunishga harakat qiling." } },
          { w: "conclusion", ipa: "/kənˈkluːʒn/", pos: "noun", def: { en: "the last part of a text, where you repeat your position", ru: "заключение, последняя часть текста, где вы повторяете свою позицию", uz: "xulosa, matnning pozitsiyangiz takrorlanadigan oxirgi qismi" }, tr: { ru: "заключение", uz: "xulosa" }, ex: "Write only two sentences in the conclusion.", exTr: { ru: "В заключении напишите всего два предложения.", uz: "Xulosada atigi ikkita gap yozing." } },
          { w: "formal", ipa: "/ˈfɔːml/", pos: "adjective", def: { en: "serious in style; no contractions and no slang", ru: "формальный по стилю: без сокращений и сленга", uz: "uslubi jiddiy: qisqartma va jargon yo‘q" }, tr: { ru: "формальный", uz: "rasmiy" }, ex: "An essay needs formal language.", exTr: { ru: "Эссе требует формального языка.", uz: "Insho rasmiy tilni talab qiladi." } },
        ],
      },
      {
        t: "reading",
        title: "Model essay: Should mobile phones be banned in lessons?",
        text: "Mobile phones are now part of every teenager's life, and many schools in Uzbekistan and Russia are discussing whether students should be allowed to carry them into the classroom. In my opinion, phones should be collected at the beginning of the school day and returned at the end of it.\n\nFirstly, phones make concentration almost impossible. A message arrives, the screen lights up, and the student stops thinking about the lesson. Teachers say that it takes up to twenty minutes to return to deep concentration after a short interruption, so in a forty-five-minute lesson one notification can destroy half of the learning time. My own class is a good example: when our teacher started collecting phones, our test results improved within two months.\n\nMoreover, phones change the way students treat each other. During the break, a class with phones is silent, because everybody is looking down at a screen. A class without phones argues about football, shares food and learns how to speak to people who are not friends yet. These noisy fifteen minutes teach social skills that no application can teach.\n\nOn the other hand, parents often say that they need to contact their children at any time. This argument is reasonable, but the school office can pass on an urgent message in two minutes, exactly as it did ten years ago.\n\nIn conclusion, I firmly believe that mobile phones belong in a bag or a box during lessons. Schools exist to teach young people to concentrate and to talk to one another, and both of these skills grow much faster when the screens are switched off.",
        note: {
          en: "Find the four parts: the position (paragraph 1), reason 1 with an example (paragraph 2), reason 2 (paragraph 3), the other side and the answer to it (paragraph 4), and the conclusion. Notice that there is not a single contraction in the whole text.",
          ru: "Найдите части: позиция (абзац 1), аргумент 1 с примером (абзац 2), аргумент 2 (абзац 3), противоположное мнение и ответ на него (абзац 4) и заключение. Обратите внимание: во всём тексте нет ни одного сокращения.",
          uz: "Qismlarni toping: pozitsiya (1-xatboshi), misolli 1-dalil (2-xatboshi), 2-dalil (3-xatboshi), qarama-qarshi fikr va unga javob (4-xatboshi) hamda xulosa. E’tibor bering: butun matnda birorta ham qisqartma yo‘q.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am agree with this opinion.", right: "I agree with this opinion.",
            why: { en: "agree is a verb in English, not an adjective. There is no be before it: I agree, he agrees, we agreed.", ru: "agree в английском — глагол, а не прилагательное. Перед ним нет be: I agree, he agrees, we agreed.", uz: "agree ingliz tilida fe’l, sifat emas. Undan oldin be qo‘yilmaydi: I agree, he agrees, we agreed." },
          },
          {
            wrong: "In my opinion, I think that uniforms are useful.", right: "In my opinion, uniforms are useful.",
            why: { en: "In my opinion and I think mean the same thing. Use one of them, never both in one sentence.", ru: "In my opinion и I think значат одно и то же. Используйте что-то одно, а не оба в одном предложении.", uz: "In my opinion va I think bir xil ma’noni bildiradi. Bitta gapda ikkalasini emas, bittasini ishlating." },
          },
          {
            wrong: "From one side it is cheap, from other side it is slow.", right: "On the one hand it is cheap; on the other hand it is slow.",
            why: { en: "A direct translation of «с одной стороны / с другой стороны» does not work. The fixed English phrases are on the one hand and on the other hand.", ru: "Дословный перевод «с одной стороны / с другой стороны» не работает. Устойчивые английские обороты — on the one hand и on the other hand.", uz: "«Bir tomondan / boshqa tomondan» ning so‘zma-so‘z tarjimasi ishlamaydi. Inglizchada barqaror iboralar — on the one hand va on the other hand." },
          },
          {
            wrong: "Phones don't help students, and they can't concentrate.", right: "Phones do not help students, and they cannot concentrate.",
            why: { en: "Contractions belong to speech and to messages. In an essay write every form in full.", ru: "Сокращения уместны в речи и в сообщениях. В эссе пишите все формы полностью.", uz: "Qisqartmalar og‘zaki nutq va xabarlarga xos. Inshoda barcha shakllarni to‘liq yozing." },
          },
          {
            wrong: "In the conclusion, I want to tell about my opinion.", right: "In conclusion, I am convinced that phones should be banned.",
            why: { en: "The phrase has no article: in conclusion. And do not announce your opinion again — simply state it.", ru: "В этом обороте нет артикля: in conclusion. И не объявляйте о своём мнении ещё раз — просто сформулируйте его.", uz: "Bu iborada artikl yo‘q: in conclusion. Fikringiz haqida yana e’lon qilmang — shunchaki uni bayon qiling." },
          },
          {
            wrong: "Also, uniforms are cheap. Also, they look smart. Also, parents like them.", right: "Firstly, uniforms are cheap. Moreover, they look smart. Parents also like them.",
            why: { en: "One linker repeated three times makes the text sound like a list. Vary them, and remember that also normally stands inside the sentence.", ru: "Одна и та же связка трижды превращает текст в список. Меняйте их и помните, что also обычно стоит внутри предложения.", uz: "Bitta bog‘lovchining uch marta takrorlanishi matnni ro‘yxatga aylantiradi. Ularni almashtiring va also odatda gap ichida kelishini eslang." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e1", kind: "mc", instr: CHOOSE,
          prompt: "What must the first paragraph of an opinion essay contain?",
          options: ["the topic and your position", "your two best examples", "the answer to the other side"], answer: 0,
          wrong: { 1: { en: "Examples belong to the body paragraphs, next to the reason they support.", ru: "Примеры идут в основных абзацах, рядом с аргументом, который они подкрепляют.", uz: "Misollar asosiy xatboshilarda, o‘zi qo‘llab-quvvatlayotgan dalil yonida bo‘ladi." } },
          hint: { en: "The reader should know what you think after three lines.", ru: "Читатель должен понять вашу позицию уже после трёх строк.", uz: "O‘quvchi uch qatordan keyin fikringizni bilishi kerak." },
          why: { en: "Introduction = one sentence about the topic + a clear statement of your opinion.", ru: "Вступление = одно предложение о теме + ясная формулировка мнения.", uz: "Kirish = mavzu haqida bitta gap + fikrning aniq bayoni." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e2", kind: "mc", instr: CHOOSE,
          prompt: "How many main reasons should ONE body paragraph contain?",
          options: ["one reason, explained and illustrated", "three or four short reasons", "no reasons, only examples"], answer: 0,
          hint: { en: "One paragraph, one idea.", ru: "Один абзац — одна мысль.", uz: "Bir xatboshi — bir fikr." },
          why: { en: "A paragraph with four reasons explains none of them. Give one reason, explain it, then show an example.", ru: "Абзац с четырьмя аргументами не раскрывает ни одного. Дайте один аргумент, объясните его и приведите пример.", uz: "To‘rt dalilli xatboshi hech birini ochib bermaydi. Bitta dalil bering, izohlang, so‘ng misol keltiring." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e3", kind: "match", instr: MATCH,
          pairs: [
            { en: "Firstly,", m: { en: "introduces your first reason", ru: "вводит первый аргумент", uz: "birinchi dalilni kiritadi" } },
            { en: "Moreover,", m: { en: "adds another, stronger reason", ru: "добавляет ещё один, более сильный довод", uz: "yana bir, kuchliroq dalil qo‘shadi" } },
            { en: "However,", m: { en: "introduces the opposite idea", ru: "вводит противоположную мысль", uz: "qarama-qarshi fikrni kiritadi" } },
            { en: "For instance,", m: { en: "introduces an example", ru: "вводит пример", uz: "misolni kiritadi" } },
            { en: "In conclusion,", m: { en: "opens the last paragraph", ru: "открывает последний абзац", uz: "oxirgi xatboshini ochadi" } },
          ],
          hint: { en: "Think about where in the essay each linker appears.", ru: "Подумайте, в каком месте эссе появляется каждая связка.", uz: "Har bir bog‘lovchi inshoning qayerida kelishini o‘ylang." },
          why: { en: "Linkers are signposts: they tell the reader whether a reason, a contrast, an example or the ending is coming.", ru: "Связки — указатели: они сообщают читателю, что дальше — аргумент, противопоставление, пример или финал.", uz: "Bog‘lovchilar — yo‘l ko‘rsatkichlari: ular o‘quvchiga keyin dalil, qarama-qarshilik, misol yoki yakun kelishini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e4", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are suitable for a formal essay?",
          options: ["It is often said that young people read less than before.", "Kids don't read a lot of books these days, right?", "Many people believe that libraries are still necessary.", "Reading stuff on a phone is not the same as reading a novel.", "There is no doubt that reading improves vocabulary."], answer: [0, 2, 4],
          hint: { en: "Look for contractions, slang and questions to the reader.", ru: "Ищите сокращения, сленг и вопросы к читателю.", uz: "Qisqartma, jargon va o‘quvchiga qaratilgan savollarni qidiring." },
          why: { en: "Kids, don't, a lot of, right? and stuff are informal. The formal versions are children, do not, many, and things.", ru: "Kids, don't, a lot of, right? и stuff — разговорные. Формальные варианты: children, do not, many, things.", uz: "Kids, don't, a lot of, right? va stuff — og‘zaki. Rasmiy variantlari: children, do not, many, things." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e5", kind: "fill", instr: ONE_WORD,
          prompt: "In ___, I firmly believe that school uniforms should stay.",
          answer: ["conclusion"],
          tr: { ru: "В заключение я твёрдо убеждён, что школьная форма должна остаться.", uz: "Xulosa qilib aytganda, maktab formasi qolishi kerakligiga qat’iy ishonaman." },
          hint: { en: "The opening of the last paragraph — with no article.", ru: "Начало последнего абзаца — без артикля.", uz: "Oxirgi xatboshining boshlanishi — artiklsiz." },
          why: { en: "In conclusion, … is a fixed phrase: no the, no my.", ru: "In conclusion, … — устойчивый оборот: без the и без my.", uz: "In conclusion, … — barqaror ibora: the ham, my ham qo‘yilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e6", kind: "fill", instr: ONE_WORD,
          prompt: "On the one hand, the course is cheap. On the other ___, it is very short.",
          answer: ["hand"],
          tr: { ru: "С одной стороны, курс дешёвый. С другой стороны, он очень короткий.", uz: "Bir tomondan, kurs arzon. Boshqa tomondan, u juda qisqa." },
          hint: { en: "The English idiom uses a part of the body.", ru: "В английском обороте есть часть тела.", uz: "Inglizcha iborada tana a’zosi bor." },
          why: { en: "on the one hand … on the other hand … — never «from one side».", ru: "on the one hand … on the other hand … — никогда «from one side».", uz: "on the one hand … on the other hand … — hech qachon «from one side» emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e7", kind: "fill", instr: ONE_WORD,
          prompt: "Make it formal: «Phones don't belong in class.» → Phones do ___ belong in class.",
          answer: ["not"],
          tr: { ru: "Сделайте формально: «Phones don't belong in class.» → Phones do not belong in class.", uz: "Rasmiy qiling: «Phones don't belong in class.» → Phones do not belong in class." },
          hint: { en: "Open the contraction.", ru: "Раскройте сокращение.", uz: "Qisqartmani yoying." },
          why: { en: "In an essay every contraction is written in full: don't → do not, can't → cannot, it's → it is.", ru: "В эссе все сокращения пишутся полностью: don't → do not, can't → cannot, it's → it is.", uz: "Inshoda barcha qisqartmalar to‘liq yoziladi: don't → do not, can't → cannot, it's → it is." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e8", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence states a position most clearly?",
          options: ["In my opinion, part-time jobs are good for teenagers.", "This essay is about part-time jobs for teenagers.", "Many teenagers in my city have part-time jobs."], answer: 0,
          wrong: {
            1: { en: "That only announces the topic; the reader still does not know what you think.", ru: "Это лишь объявляет тему; читатель по-прежнему не знает вашего мнения.", uz: "Bu faqat mavzuni e’lon qiladi; o‘quvchi fikringizni hamon bilmaydi." },
            2: { en: "That is a fact, not an opinion.", ru: "Это факт, а не мнение.", uz: "Bu fakt, fikr emas." },
          },
          hint: { en: "Which sentence tells the reader what YOU think?", ru: "Какое предложение сообщает, что думаете ВЫ?", uz: "Qaysi gap SIZ nima deb o‘ylashingizni aytadi?" },
          why: { en: "A thesis statement contains an opinion word (should, good, better) and your own position.", ru: "В тезисе есть оценочное слово (should, good, better) и ваша собственная позиция.", uz: "Tezisda baho beruvchi so‘z (should, good, better) va o‘z pozitsiyangiz bo‘ladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e9", kind: "mc",
          instr: { en: "Read the model essay again and choose the answer.", ru: "Перечитайте образец эссе и выберите ответ.", uz: "Namunaviy inshoni qayta o‘qing va javobni tanlang." },
          prompt: "What is the writer's position in the model essay?",
          options: ["Phones should be collected during the school day.", "Phones should be allowed in every lesson.", "Phones should be banned from the school building for ever."], answer: 0,
          wrong: { 2: { en: "The essay says «in a bag or a box during lessons», not «out of the building».", ru: "В эссе сказано «в сумке или в коробке во время уроков», а не «вне здания».", uz: "Inshoda «darslar vaqtida sumkada yoki qutida» deyilgan, «binodan tashqarida» emas." } },
          hint: { en: "Read the last sentence of paragraph 1 and the first sentence of the conclusion.", ru: "Прочитайте последнее предложение первого абзаца и первое предложение заключения.", uz: "1-xatboshining oxirgi gapi va xulosaning birinchi gapini o‘qing." },
          why: { en: "A good essay says the same thing at the beginning and at the end, in different words.", ru: "В хорошем эссе начало и конец говорят одно и то же разными словами.", uz: "Yaxshi inshoda boshlanish va yakun bir xil fikrni boshqa so‘zlar bilan aytadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e10", kind: "fill",
          instr: { en: "Find the answer in the model essay and write one word.", ru: "Найдите ответ в образце эссе и впишите одно слово.", uz: "Javobni namunaviy inshodan toping va bitta so‘z yozing." },
          prompt: "According to the essay, the writer's class improved its test results within two ___.",
          answer: ["months", "month"],
          tr: { ru: "По тексту, класс автора улучшил результаты тестов за два месяца.", uz: "Matnga ko‘ra, muallifning sinfi test natijalarini ikki oyda yaxshiladi." },
          hint: { en: "Look at the end of the second paragraph.", ru: "Посмотрите в конец второго абзаца.", uz: "Ikkinchi xatboshining oxiriga qarang." },
          why: { en: "«our test results improved within two months» — a personal example makes a reason believable.", ru: "«our test results improved within two months» — личный пример делает аргумент убедительным.", uz: "«our test results improved within two months» — shaxsiy misol dalilni ishonarli qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e11", kind: "multi",
          instr: { en: "Choose all the linkers that ADD a reason.", ru: "Выберите все связки, которые ДОБАВЛЯЮТ аргумент.", uz: "Dalil QO‘SHADIGAN barcha bog‘lovchilarni tanlang." },
          prompt: "Which linkers add another reason?",
          options: ["Moreover", "Furthermore", "However", "In addition", "On the other hand"], answer: [0, 1, 3],
          hint: { en: "Two of them introduce the opposite idea.", ru: "Две из них вводят противоположную мысль.", uz: "Ulardan ikkitasi qarama-qarshi fikrni kiritadi." },
          why: { en: "Moreover, Furthermore and In addition add; However and On the other hand contrast.", ru: "Moreover, Furthermore и In addition добавляют; However и On the other hand противопоставляют.", uz: "Moreover, Furthermore va In addition qo‘shadi; However va On the other hand qarama-qarshi qo‘yadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e12", kind: "fix", instr: FIX,
          sentence: "Firstly, school uniform are cheaper than fashionable clothes.", at: 3, answer: ["is"],
          hint: { en: "uniform here is a singular, uncountable idea.", ru: "uniform здесь — единственное число, неисчисляемое понятие.", uz: "Bu yerda uniform — birlik, sanalmaydigan tushuncha." },
          why: { en: "Firstly, school uniform is cheaper than fashionable clothes. Watch subject–verb agreement in every essay sentence.", ru: "Firstly, school uniform is cheaper than fashionable clothes. Следите за согласованием подлежащего и сказуемого в каждом предложении эссе.", uz: "Firstly, school uniform is cheaper than fashionable clothes. Inshoning har bir gapida ega va kesim moslashuviga e’tibor bering." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e13", kind: "fix", instr: FIX,
          sentence: "Moreover, children can't concentrate when the television is on.", at: 2, answer: ["cannot"],
          hint: { en: "An essay has no contractions.", ru: "В эссе нет сокращений.", uz: "Inshoda qisqartmalar bo‘lmaydi." },
          why: { en: "Moreover, children cannot concentrate when the television is on. Note that cannot is one word.", ru: "Moreover, children cannot concentrate when the television is on. Обратите внимание: cannot пишется одним словом.", uz: "Moreover, children cannot concentrate when the television is on. Diqqat: cannot bitta so‘z bo‘lib yoziladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e14", kind: "fix", instr: FIX,
          sentence: "In conclusion, I am convinced that this change will benefits everyone.", at: 9, answer: ["benefit"],
          hint: { en: "After will the verb has no ending.", ru: "После will у глагола нет окончания.", uz: "will dan keyin fe’lga qo‘shimcha qo‘shilmaydi." },
          why: { en: "In conclusion, I am convinced that this change will benefit everyone. will + base verb.", ru: "In conclusion, I am convinced that this change will benefit everyone. will + начальная форма.", uz: "In conclusion, I am convinced that this change will benefit everyone. will + asosiy fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e15", kind: "order", instr: ORDER,
          words: ["In", "conclusion,", "I", "firmly", "believe", "that", "uniforms", "should", "stay."],
          tr: { ru: "В заключение я твёрдо убеждён, что форма должна остаться.", uz: "Xulosa qilib aytganda, forma qolishi kerakligiga qat’iy ishonaman." },
          hint: { en: "Linker first, then subject, adverb, verb.", ru: "Сначала связка, потом подлежащее, наречие, глагол.", uz: "Avval bog‘lovchi, keyin ega, ravish, fe’l." },
          why: { en: "In conclusion, I firmly believe that uniforms should stay. The adverb firmly stands between the subject and the verb.", ru: "In conclusion, I firmly believe that uniforms should stay. Наречие firmly стоит между подлежащим и глаголом.", uz: "In conclusion, I firmly believe that uniforms should stay. firmly ravishi ega bilan fe’l orasida turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e16", kind: "order", instr: ORDER,
          words: ["Moreover,", "a", "uniform", "saves", "families", "a", "great", "deal", "of", "money."],
          tr: { ru: "Более того, форма экономит семьям немало денег.", uz: "Bundan tashqari, forma oilalarga ancha pulni tejaydi." },
          hint: { en: "save somebody a great deal of money.", ru: "save somebody a great deal of money.", uz: "save somebody a great deal of money." },
          why: { en: "Moreover, a uniform saves families a great deal of money. a great deal of + uncountable noun is a formal way to say «much».", ru: "Moreover, a uniform saves families a great deal of money. a great deal of + неисчисляемое — формальный способ сказать «много».", uz: "Moreover, a uniform saves families a great deal of money. a great deal of + sanalmaydigan ot — «ko‘p» ning rasmiy shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e17", kind: "dict", instr: DICT,
          say: "There is no doubt that a good education changes a whole family.",
          answer: ["There is no doubt that a good education changes a whole family.", "There is no doubt that a good education changes a whole family"],
          hint: { en: "An impersonal opening for a strong claim.", ru: "Безличное начало для сильного утверждения.", uz: "Kuchli da’vo uchun shaxssiz boshlanish." },
          why: { en: "There is no doubt that… is a formal way to introduce an idea you are sure about.", ru: "There is no doubt that… — формальный способ ввести мысль, в которой вы уверены.", uz: "There is no doubt that… — ishonchingiz komil fikrni kiritishning rasmiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-opinion-essay-e18", kind: "dict", instr: DICT,
          say: "However, this argument does not change the main point.",
          answer: ["However, this argument does not change the main point.", "However this argument does not change the main point.", "However, this argument doesn't change the main point."],
          hint: { en: "Do not forget the comma after the linker.", ru: "Не забудьте запятую после связки.", uz: "Bog‘lovchidan keyin vergulni unutmang." },
          why: { en: "However at the start of a sentence always takes a comma, and in an essay you write does not, not doesn't.", ru: "However в начале предложения всегда отделяется запятой, а в эссе пишут does not, а не doesn't.", uz: "Gap boshidagi However doim vergul oladi, inshoda esa doesn't emas, does not yoziladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read these essay sentences aloud in a calm, formal voice. Pause after each linker, exactly where the comma is.",
          ru: "Прочитайте эти предложения из эссе вслух спокойным формальным голосом. Делайте паузу после каждой связки — ровно там, где стоит запятая.",
          uz: "Bu insho gaplarini xotirjam, rasmiy ohangda ovoz chiqarib o‘qing. Har bir bog‘lovchidan keyin — aynan vergul turgan joyda — pauza qiling.",
        },
        lines: [
          { voice: "f", text: "In my opinion, mobile phones should be collected during lessons.", tr: { ru: "По моему мнению, мобильные телефоны следует собирать на время уроков.", uz: "Mening fikrimcha, mobil telefonlar darslar vaqtida yig‘ib olinishi kerak." } },
          { voice: "m", text: "Firstly, phones make deep concentration almost impossible.", tr: { ru: "Во-первых, телефоны делают глубокую концентрацию почти невозможной.", uz: "Birinchidan, telefonlar chuqur diqqatni deyarli imkonsiz qiladi." } },
          { voice: "f2", text: "Moreover, screens change the way students talk to each other.", tr: { ru: "Более того, экраны меняют то, как ученики общаются друг с другом.", uz: "Bundan tashqari, ekranlar o‘quvchilarning bir-biri bilan muloqotini o‘zgartiradi." } },
          { voice: "m2", text: "On the other hand, parents need to reach their children.", tr: { ru: "С другой стороны, родителям нужно связываться с детьми.", uz: "Boshqa tomondan, ota-onalar farzandlari bilan bog‘lana olishi kerak." } },
          { voice: "f", text: "This argument is reasonable, but the school office can help.", tr: { ru: "Этот аргумент разумен, но школьная канцелярия может помочь.", uz: "Bu dalil o‘rinli, lekin maktab kotibiyati yordam bera oladi." } },
          { voice: "m", text: "In conclusion, I am convinced that the screens should be switched off.", tr: { ru: "В заключение я убеждён, что экраны должны быть выключены.", uz: "Xulosa qilib aytganda, ekranlar o‘chirilishi kerakligiga ishonaman." } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "Write an opinion essay of 150–180 words: «Is it better to study at a university in your own country or abroad?» Use four paragraphs, state your position in the introduction, give two reasons with examples, answer the other side once, and finish with a conclusion. No contractions.",
          ru: "Напишите эссе-мнение на 150–180 слов: «Где лучше учиться в университете — в своей стране или за границей?» Четыре абзаца: в вступлении сформулируйте позицию, приведите два аргумента с примерами, один раз ответьте противоположной стороне и завершите заключением. Без сокращений.",
          uz: "150–180 so‘zlik fikr-insho yozing: «Universitetda o‘z yurtingizda o‘qigan ma’qulmi yoki chet elda?» To‘rt xatboshi: kirishda pozitsiyangizni bayon qiling, misolli ikkita dalil keltiring, qarama-qarshi tomonga bir marta javob bering va xulosa bilan yakunlang. Qisqartmalarsiz.",
        },
        tips: [
          { en: "Plan on paper first: position, reason 1 + example, reason 2 + example, conclusion.", ru: "Сначала составьте план на бумаге: позиция, аргумент 1 + пример, аргумент 2 + пример, заключение.", uz: "Avval qog‘ozda reja tuzing: pozitsiya, 1-dalil + misol, 2-dalil + misol, xulosa." },
          { en: "Use a different linker in each paragraph: Firstly, Moreover, On the other hand, In conclusion.", ru: "В каждом абзаце берите новую связку: Firstly, Moreover, On the other hand, In conclusion.", uz: "Har bir xatboshida boshqa bog‘lovchi ishlating: Firstly, Moreover, On the other hand, In conclusion." },
          { en: "At the end, hunt for three errors: contractions, missing -s on verbs, missing articles.", ru: "В конце поохотьтесь на три ошибки: сокращения, пропущенное -s у глаголов, пропущенные артикли.", uz: "Oxirida uchta xatoni ovlang: qisqartmalar, fe’ldagi tushib qolgan -s, tushib qolgan artikllar." },
        ],
        model: "Every year thousands of students from Tashkent and Moscow apply to universities abroad, while others stay in their home city. In my opinion, the wisest plan is to take a first degree at home and to go abroad later, for a master's course.\n\nFirstly, a local university is far cheaper. A family that spends all its savings on one year of foreign tuition cannot support a student for four years. With the money saved, a student can buy books, pay for extra courses and finish without any debt.\n\nMoreover, young people who stay at home keep the people who support them. Living alone in a foreign city at eighteen is stressful, and many first-year students spend more energy on loneliness than on their subject.\n\nOn the other hand, foreign universities often have better laboratories and wider international contacts. This argument is reasonable, and it is exactly why a master's degree abroad, after a solid local education, makes sense.\n\nIn conclusion, I am convinced that a strong first degree at home followed by postgraduate study abroad gives a student the advantages of both worlds.",
        modelTr: {
          ru: "Каждый год тысячи студентов из Ташкента и Москвы подают документы в зарубежные университеты, а другие остаются в родном городе. По моему мнению, самый разумный план — получить первое образование дома, а за границу поехать позже, в магистратуру. Во-первых, местный университет гораздо дешевле. Семья, которая тратит все сбережения на один год обучения за рубежом, не сможет содержать студента четыре года. На сэкономленные деньги можно купить книги, оплатить дополнительные курсы и закончить учёбу без долгов. Более того, те, кто остаётся дома, сохраняют рядом людей, которые их поддерживают. Жить одному в чужом городе в восемнадцать лет тяжело, и многие первокурсники тратят на одиночество больше сил, чем на предмет. С другой стороны, у зарубежных университетов часто лучше лаборатории и шире международные связи. Этот аргумент разумен — именно поэтому магистратура за границей после крепкого местного образования имеет смысл. В заключение я убеждён, что сильное первое образование дома и затем магистратура за рубежом дают студенту преимущества обоих миров.",
          uz: "Har yili Toshkent va Moskvadan minglab talaba chet el universitetlariga hujjat topshiradi, boshqalari esa o‘z shahrida qoladi. Mening fikrimcha, eng oqilona reja — birinchi ta’limni yurtda olish va keyinroq magistraturaga chet elga borish. Birinchidan, mahalliy universitet ancha arzon. Butun jamg‘armasini chet eldagi bir yillik o‘qishga sarflagan oila talabani to‘rt yil boqa olmaydi. Tejalgan pulga talaba kitob olishi, qo‘shimcha kurslarga to‘lashi va qarzsiz bitirishi mumkin. Bundan tashqari, uyda qolgan yoshlar o‘ziga suyanch bo‘lgan odamlarni yonida saqlaydi. O‘n sakkiz yoshda begona shaharda yolg‘iz yashash og‘ir, ko‘p birinchi kurs talabalari kuchini fanga emas, yolg‘izlikka sarflaydi. Boshqa tomondan, chet el universitetlarida ko‘pincha laboratoriyalar yaxshiroq va xalqaro aloqalar kengroq. Bu dalil o‘rinli — aynan shuning uchun mustahkam mahalliy ta’limdan keyin chet eldagi magistratura mantiqli. Xulosa qilib aytganda, yurtdagi kuchli birinchi ta’lim va undan keyingi chet eldagi magistratura talabaga ikkala dunyoning afzalliklarini beradi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-opinion-essay-q1", kind: "mc", instr: CHOOSE,
        prompt: "What should NOT appear in the conclusion?",
        options: ["a brand-new reason with an example", "your position in different words", "a short final sentence"], answer: 0,
        hint: { en: "The conclusion closes the text.", ru: "Заключение закрывает текст.", uz: "Xulosa matnni yakunlaydi." },
        why: { en: "New arguments in the last paragraph leave the reader with an unfinished thought. Keep them for the body.", ru: "Новые аргументы в последнем абзаце оставляют читателя с незаконченной мыслью. Их место — в основной части.", uz: "Oxirgi xatboshidagi yangi dalillar o‘quvchini tugallanmagan fikr bilan qoldiradi. Ularning o‘rni — asosiy qismda." },
      },
      {
        id: "b1-opinion-essay-q2", kind: "fill", instr: ONE_WORD,
        prompt: "___, students who have a part-time job learn to manage money.",
        answer: ["Firstly", "First"],
        tr: { ru: "Во-первых, студенты, у которых есть подработка, учатся распоряжаться деньгами.", uz: "Birinchidan, yarim kunlik ishi bor talabalar pulni boshqarishni o‘rganadi." },
        hint: { en: "This is the first reason in the essay.", ru: "Это первый аргумент эссе.", uz: "Bu inshodagi birinchi dalil." },
        why: { en: "Firstly, … opens the first body paragraph, and Secondly, / Moreover, … opens the next one.", ru: "Firstly, … открывает первый основной абзац, а Secondly, / Moreover, … — следующий.", uz: "Firstly, … birinchi asosiy xatboshini ochadi, Secondly, / Moreover, … esa keyingisini." },
      },
      {
        id: "b1-opinion-essay-q3", kind: "fix", instr: FIX,
        sentence: "Firstly, many students has part-time jobs in the summer.", at: 3, answer: ["have"],
        hint: { en: "many students = they.", ru: "many students = they.", uz: "many students = they." },
        why: { en: "Firstly, many students have part-time jobs in the summer. A plural subject takes have.", ru: "Firstly, many students have part-time jobs in the summer. С подлежащим во множественном числе — have.", uz: "Firstly, many students have part-time jobs in the summer. Ko‘plikdagi ega have oladi." },
      },
      {
        id: "b1-opinion-essay-q4", kind: "multi",
        instr: { en: "Choose all the sentences that are formal enough for an essay.", ru: "Выберите все предложения, достаточно формальные для эссе.", uz: "Insho uchun yetarlicha rasmiy bo‘lgan barcha gaplarni tanlang." },
        prompt: "Which sentences can stay in an essay?",
        options: ["It is widely believed that exams are necessary.", "Exams aren't fair, are they?", "Many researchers have studied this problem.", "Teachers don't like marking tons of papers."], answer: [0, 2],
        hint: { en: "Look for contractions, tags and slang.", ru: "Ищите сокращения, «хвостики» и сленг.", uz: "Qisqartma, so‘roq qo‘shimchasi va jargonni qidiring." },
        why: { en: "aren't, are they? and tons of belong to speech. The formal versions are are not, and a great deal of work.", ru: "aren't, are they? и tons of — разговорные. Формальные варианты: are not, a great deal of work.", uz: "aren't, are they? va tons of — og‘zaki. Rasmiy variantlari: are not, a great deal of work." },
      },
      {
        id: "b1-opinion-essay-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which linker introduces the opposite opinion?",
        options: ["On the other hand,", "In addition,", "For instance,"], answer: 0,
        hint: { en: "Which one prepares a «but»?", ru: "Какая связка готовит «но»?", uz: "Qaysi biri «lekin» ga tayyorlaydi?" },
        why: { en: "On the other hand, and However, signal contrast; In addition, adds; For instance, gives an example.", ru: "On the other hand, и However, сигналят о противопоставлении; In addition, добавляет; For instance, вводит пример.", uz: "On the other hand, va However, qarama-qarshilikni bildiradi; In addition, qo‘shadi; For instance, misol keltiradi." },
      },
    ],
  },
  {
    id: "b1-discussion", level: "b1", unit: "b1-u20", title: "Speaking: a discussion",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to take part in a group discussion: give your opinion, invite quiet people to speak, interrupt politely, build on somebody's point, disagree without offending anyone, and help the group reach a conclusion.",
      ru: "Вы научитесь участвовать в групповом обсуждении: высказывать мнение, приглашать к разговору молчаливых участников, вежливо перебивать, развивать чужую мысль, не обижая, возражать и помогать группе прийти к выводу.",
      uz: "Siz guruh muhokamasida qatnashishni o‘rganasiz: fikr bildirish, jim o‘tirganlarni gapga tortish, xushmuomalalik bilan so‘zni bo‘lish, birovning fikrini rivojlantirish, xafa qilmasdan e’tiroz bildirish va guruhga xulosaga kelishda yordam berish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The six moves of a discussion", ru: "Шесть ходов в обсуждении", uz: "Muhokamaning oltita yurishi" },
        body: {
          en: "A discussion is not a series of speeches. It is a game with six moves, and a good speaker uses all of them. You give your own opinion; you invite somebody who has not spoken; you interrupt politely when you have something urgent; you build on what another person has said; you disagree softly when you see things differently; and at the end you help the group say what it has decided. Examiners and teachers listen for these moves, not for long perfect sentences.",
          ru: "Обсуждение — это не серия докладов. Это игра с шестью ходами, и хороший собеседник использует их все. Вы высказываете своё мнение; приглашаете того, кто ещё не говорил; вежливо перебиваете, если есть что-то срочное; развиваете мысль другого; мягко возражаете, если видите иначе; и в конце помогаете группе сформулировать решение. Экзаменаторы и преподаватели слушают именно эти ходы, а не длинные идеальные предложения.",
          uz: "Muhokama — ma’ruzalar ketma-ketligi emas. Bu oltita yurishli o‘yin va yaxshi suhbatdosh ularning barchasidan foydalanadi. Siz o‘z fikringizni aytasiz; hali gapirmaganni gapga taklif qilasiz; shoshilinch gap bo‘lsa, xushmuomalalik bilan so‘zni bo‘lasiz; boshqaning fikrini rivojlantirasiz; boshqacha o‘ylasangiz, yumshoq e’tiroz bildirasiz; oxirida esa guruhga qaror aytishda yordam berasiz. Imtihon oluvchilar va o‘qituvchilar uzun mukammal gaplarni emas, aynan shu yurishlarni tinglaydi.",
        },
        rules: [
          { en: "Give an opinion: In my view, … · As far as I'm concerned, … · I'd say that … · Personally, I think …", ru: "Высказать мнение: In my view, … · As far as I'm concerned, … · I'd say that … · Personally, I think …", uz: "Fikr bildirish: In my view, … · As far as I'm concerned, … · I'd say that … · Personally, I think …" },
          { en: "Invite somebody: What do you think, Aziz? · How about you, Madina? · Do you agree with that, Olga?", ru: "Пригласить к разговору: What do you think, Aziz? · How about you, Madina? · Do you agree with that, Olga?", uz: "Gapga taklif qilish: What do you think, Aziz? · How about you, Madina? · Do you agree with that, Olga?" },
          { en: "Interrupt politely: Sorry, can I just say something? · Could I come in here? · Can I add one thing?", ru: "Вежливо перебить: Sorry, can I just say something? · Could I come in here? · Can I add one thing?", uz: "Xushmuomalalik bilan so‘zni bo‘lish: Sorry, can I just say something? · Could I come in here? · Can I add one thing?" },
          { en: "Build on a point: That's a good point, and … · Exactly, and what is more, … · I'd like to add that …", ru: "Развить мысль: That's a good point, and … · Exactly, and what is more, … · I'd like to add that …", uz: "Fikrni rivojlantirish: That's a good point, and … · Exactly, and what is more, … · I'd like to add that …" },
          { en: "Disagree politely: I see what you mean, but … · I'm afraid I don't quite agree. · That may be true, however …", ru: "Вежливо возразить: I see what you mean, but … · I'm afraid I don't quite agree. · That may be true, however …", uz: "Xushmuomalalik bilan e’tiroz: I see what you mean, but … · I'm afraid I don't quite agree. · That may be true, however …" },
          { en: "Reach a conclusion: So, shall we say that …? · We all seem to agree that … · Let's agree on a compromise.", ru: "Прийти к выводу: So, shall we say that …? · We all seem to agree that … · Let's agree on a compromise.", uz: "Xulosaga kelish: So, shall we say that …? · We all seem to agree that … · Let's agree on a compromise." },
        ],
        pattern: "opinion → invite → interrupt → build → disagree → conclude",
      },
      {
        t: "explain",
        head: { en: "How to sound like a good partner", ru: "Как звучать как хороший собеседник", uz: "Yaxshi suhbatdoshdek eshitilish yo‘li" },
        body: {
          en: "Share the air. If you speak for three minutes without stopping, you lose marks even if your English is perfect — and if you say nothing, you lose more. Aim for short turns of two or three sentences, and then pass the ball with a question. Use people's names: it is the fastest way to bring a quiet person into the conversation. Show that you are listening with small sounds and words — Right. Mm. Exactly. I see. And never say You are wrong: in English you attack the idea, not the person.",
          ru: "Делите эфир. Если вы говорите три минуты без остановки, баллы снижаются, даже если английский идеален, — а если молчите, снижаются ещё сильнее. Стремитесь к коротким репликам в два-три предложения, а потом передавайте мяч вопросом. Называйте людей по имени: это самый быстрый способ втянуть молчуна в разговор. Показывайте, что слушаете, короткими словами — Right. Mm. Exactly. I see. И никогда не говорите You are wrong: в английском критикуют идею, а не человека.",
          uz: "Efirni bo‘lishing. Uch daqiqa to‘xtamasdan gapirsangiz, ingliz tilingiz mukammal bo‘lsa ham ball yo‘qotasiz — jim o‘tirsangiz, yanada ko‘proq yo‘qotasiz. Ikki-uch gaplik qisqa navbatlarni maqsad qiling, so‘ng savol bilan to‘pni uzating. Odamlarning ismini ishlating: bu jim o‘tirganni suhbatga tortishning eng tez yo‘li. Tinglayotganingizni kichik so‘zlar bilan ko‘rsating — Right. Mm. Exactly. I see. Va hech qachon You are wrong demang: ingliz tilida odamga emas, fikrga qarshi chiqiladi.",
        },
        rules: [
          { en: "Two or three sentences, then a question. Long monologues kill a discussion.", ru: "Два-три предложения — и вопрос. Длинные монологи убивают обсуждение.", uz: "Ikki-uch gap, so‘ng savol. Uzun monolog muhokamani o‘ldiradi." },
          { en: "Soften disagreement with I'm afraid…, I'm not sure…, I see your point, but…", ru: "Смягчайте несогласие: I'm afraid…, I'm not sure…, I see your point, but…", uz: "E’tirozni yumshating: I'm afraid…, I'm not sure…, I see your point, but…" },
          { en: "Do not interrupt in the middle of a word. Wait for a small pause, then say Sorry, can I just…?", ru: "Не перебивайте на середине слова. Дождитесь маленькой паузы и скажите Sorry, can I just…?", uz: "So‘zning o‘rtasida bo‘lmang. Kichik pauzani kuting va Sorry, can I just…? deng." },
          { en: "When nobody is talking, invite somebody. Silence is the group's problem, not only the teacher's.", ru: "Если никто не говорит — пригласите кого-нибудь. Молчание — проблема группы, а не только преподавателя.", uz: "Hech kim gapirmayotgan bo‘lsa, kimnidir taklif qiling. Jimlik — faqat o‘qituvchining emas, guruhning muammosi." },
        ],
        pattern: "short turn + name + question · idea ≠ person",
      },
      {
        t: "examples",
        items: [
          { en: "In my view, the school day should start an hour later.", tr: { ru: "На мой взгляд, учебный день должен начинаться на час позже.", uz: "Mening nazarimda, o‘quv kuni bir soat kechroq boshlanishi kerak." }, hl: "In my view" },
          { en: "As far as I'm concerned, the current timetable is too hard for teenagers.", tr: { ru: "Что касается меня, нынешнее расписание слишком тяжёлое для подростков.", uz: "Menga kelsak, hozirgi dars jadvali o‘smirlar uchun juda og‘ir." }, hl: "As far as I'm concerned" },
          {
            en: "What do you think about this, Aziz?", tr: { ru: "А ты что об этом думаешь, Азиз?", uz: "Sen bu haqda nima deb o‘ylaysan, Aziz?" }, hl: "What do you think",
            note: { en: "Add the name: it tells a quiet person that it is their turn.", ru: "Добавьте имя: так молчаливый участник понимает, что очередь его.", uz: "Ismni qo‘shing: jim o‘tirgan odam navbat o‘ziniki ekanini shunda tushunadi." },
          },
          { en: "Sorry, can I just say something here?", tr: { ru: "Простите, можно я кое-что скажу?", uz: "Kechirasiz, bir narsa aytsam maylimi?" }, hl: "Sorry, can I just say" },
          {
            en: "That's a good point, and I'd like to add one thing.", tr: { ru: "Это хорошая мысль, и я хотел бы кое-что добавить.", uz: "Bu yaxshi fikr, men bitta narsa qo‘shmoqchiman." }, hl: "That's a good point",
            note: { en: "Build before you add: the other speaker feels heard and the group moves forward.", ru: "Сначала поддержите, потом добавляйте: собеседник чувствует, что его услышали, и группа движется дальше.", uz: "Qo‘shishdan oldin qo‘llab-quvvatlang: suhbatdosh eshitilganini his qiladi va guruh oldinga siljiydi." },
          },
          { en: "I see what you mean, but I'm afraid I don't quite agree.", tr: { ru: "Я понимаю, что вы имеете в виду, но, боюсь, не совсем согласен.", uz: "Nima demoqchiligingizni tushunaman, lekin, afsuski, to‘liq rozi emasman." }, hl: "I don't quite agree" },
          { en: "That may be true, however, the buses do not run before seven.", tr: { ru: "Возможно, это так, однако автобусы не ходят раньше семи.", uz: "Bu to‘g‘ri bo‘lishi mumkin, biroq avtobuslar yettigacha yurmaydi." }, hl: "That may be true" },
          { en: "Could I come in here for a moment?", tr: { ru: "Можно я вмешаюсь на минутку?", uz: "Bir daqiqaga gapga qo‘shilsam bo‘ladimi?" }, hl: "Could I come in here" },
          { en: "How about you, Madina? You haven't said anything yet.", tr: { ru: "А ты, Мадина? Ты ещё ничего не сказала.", uz: "Sen-chi, Madina? Hali hech narsa demading." }, hl: "How about you" },
          { en: "So, shall we say that we all support a later start?", tr: { ru: "Итак, можем ли мы сказать, что все мы за более поздний старт?", uz: "Demak, hammamiz kechroq boshlanishni qo‘llab-quvvatlaymiz, deb ayta olamizmi?" }, hl: "shall we say that" },
          { en: "We all seem to agree that the morning is the hardest part of the day.", tr: { ru: "Похоже, мы все согласны, что утро — самая трудная часть дня.", uz: "Hammamiz ertalab kunning eng og‘ir qismi ekaniga rozidek ko‘rinamiz." }, hl: "We all seem to agree" },
          { en: "Perhaps we can find a compromise and start half an hour later.", tr: { ru: "Возможно, мы найдём компромисс и начнём на полчаса позже.", uz: "Balki murosaga kelib, yarim soat kechroq boshlasak bo‘lar." }, hl: "find a compromise" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "discussion", ipa: "/dɪˈskʌʃn/", pos: "noun", def: { en: "a conversation in which people exchange opinions", ru: "обсуждение: разговор, в котором люди обмениваются мнениями", uz: "muhokama: odamlar fikr almashadigan suhbat" }, tr: { ru: "обсуждение", uz: "muhokama" }, ex: "We had a long discussion about the timetable.", exTr: { ru: "У нас было долгое обсуждение расписания.", uz: "Dars jadvali haqida uzoq muhokama qildik." } },
          { w: "interrupt", ipa: "/ˌɪntəˈrʌpt/", pos: "verb", def: { en: "to start speaking while another person is speaking", ru: "перебивать, начинать говорить, пока говорит другой", uz: "so‘zini bo‘lmoq, boshqa gapirayotganda gapira boshlamoq" }, tr: { ru: "перебивать", uz: "so‘zini bo‘lmoq" }, ex: "Please don't interrupt me in the middle of a sentence.", exTr: { ru: "Пожалуйста, не перебивай меня на середине предложения.", uz: "Iltimos, gapimning o‘rtasida so‘zimni bo‘lma." } },
          { w: "point", ipa: "/pɔɪnt/", pos: "noun", def: { en: "one idea or argument in a discussion", ru: "мысль, довод в обсуждении", uz: "muhokamadagi bitta fikr yoki dalil" }, tr: { ru: "довод", uz: "fikr" }, ex: "That is a very good point.", exTr: { ru: "Это очень хороший довод.", uz: "Bu juda yaxshi fikr." } },
          { w: "disagree", ipa: "/ˌdɪsəˈɡriː/", pos: "verb", def: { en: "to have a different opinion", ru: "не соглашаться, иметь другое мнение", uz: "rozi bo‘lmaslik, boshqacha fikrda bo‘lmoq" }, tr: { ru: "не соглашаться", uz: "rozi bo‘lmaslik" }, ex: "I disagree with you about the price.", exTr: { ru: "Я не согласен с вами насчёт цены.", uz: "Narx borasida siz bilan rozi emasman." } },
          { w: "concerned", ipa: "/kənˈsɜːnd/", pos: "adjective", def: { en: "in the phrase as far as I'm concerned = in my opinion", ru: "в обороте as far as I'm concerned = «что касается меня, по-моему»", uz: "as far as I'm concerned iborasida = «menga kelsak, mening fikrimcha»" }, tr: { ru: "касающийся", uz: "aloqador" }, ex: "As far as I'm concerned, the plan is too expensive.", exTr: { ru: "Что касается меня, план слишком дорогой.", uz: "Menga kelsak, reja juda qimmat." } },
          { w: "suggest", ipa: "/səˈdʒest/", pos: "verb", def: { en: "to offer an idea for the group to consider", ru: "предлагать идею на обсуждение группы", uz: "guruh muhokamasiga fikr taklif qilmoq" }, tr: { ru: "предлагать", uz: "taklif qilmoq" }, ex: "I suggest starting at nine o'clock.", exTr: { ru: "Я предлагаю начать в девять.", uz: "Soat to‘qqizda boshlashni taklif qilaman." } },
          { w: "compromise", ipa: "/ˈkɒmprəmaɪz/", pos: "noun", def: { en: "an agreement in which each side gives up something", ru: "компромисс: соглашение, в котором каждая сторона чем-то поступается", uz: "murosa: har bir tomon nimadandir voz kechadigan kelishuv" }, tr: { ru: "компромисс", uz: "murosa" }, ex: "Half an hour later is a fair compromise.", exTr: { ru: "На полчаса позже — справедливый компромисс.", uz: "Yarim soat kechroq — adolatli murosa." } },
          { w: "raise", ipa: "/reɪz/", pos: "verb", def: { en: "to mention a question or a problem for the first time", ru: "поднять, впервые упомянуть вопрос или проблему", uz: "masala yoki muammoni birinchi marta ko‘tarmoq" }, tr: { ru: "поднимать", uz: "ko‘tarmoq" }, ex: "Timur raised an important question about transport.", exTr: { ru: "Тимур поднял важный вопрос о транспорте.", uz: "Temur transport haqida muhim masala ko‘tardi." } },
          { w: "view", ipa: "/vjuː/", pos: "noun", def: { en: "an opinion; in my view = in my opinion", ru: "взгляд, мнение; in my view = по моему мнению", uz: "qarash, fikr; in my view = mening fikrimcha" }, tr: { ru: "взгляд", uz: "qarash" }, ex: "In my view, both sides are partly right.", exTr: { ru: "На мой взгляд, обе стороны отчасти правы.", uz: "Mening nazarimda, ikkala tomon ham qisman haq." } },
          { w: "add", ipa: "/æd/", pos: "verb", def: { en: "to say one more thing after somebody else", ru: "добавить, сказать ещё что-то после другого", uz: "qo‘shimcha qilmoq, boshqadan keyin yana bir narsa aytmoq" }, tr: { ru: "добавить", uz: "qo‘shmoq" }, ex: "Can I add one thing to what Olga said?", exTr: { ru: "Можно я кое-что добавлю к словам Ольги?", uz: "Olga aytganlariga bir narsa qo‘shsam maylimi?" } },
          { w: "turn", ipa: "/tɜːn/", pos: "noun", def: { en: "the time when it is your moment to speak", ru: "очередь: момент, когда говорить ваша очередь", uz: "navbat: gapirish sizning navbatingiz bo‘lgan payt" }, tr: { ru: "очередь", uz: "navbat" }, ex: "Keep your turn short so that everybody can speak.", exTr: { ru: "Говорите коротко, чтобы успели все.", uz: "Navbatingizni qisqa qiling, toki hamma gapira olsin." } },
          { w: "summarise", ipa: "/ˈsʌməraɪz/", pos: "verb", def: { en: "to say the main points again in a few words", ru: "подвести итог, кратко повторить главное", uz: "asosiy fikrlarni qisqacha yakunlab aytmoq" }, tr: { ru: "подводить итог", uz: "yakunlamoq" }, ex: "Let me summarise what we have decided.", exTr: { ru: "Позвольте подвести итог тому, что мы решили.", uz: "Qaror qilganlarimizni yakunlab aytay." } },
        ],
      },
      {
        t: "listen", title: "Should lessons start later?",
        intro: {
          en: "Four students are discussing the school timetable. Listen for the six moves: who gives an opinion, who invites a quiet person, who interrupts, who builds on a point, who disagrees and who sums up.",
          ru: "Четверо учеников обсуждают школьное расписание. Слушайте шесть ходов: кто высказывает мнение, кто приглашает молчуна, кто перебивает, кто развивает мысль, кто возражает и кто подводит итог.",
          uz: "To‘rt o‘quvchi maktab jadvalini muhokama qilmoqda. Oltita yurishga quloq soling: kim fikr bildiradi, kim jim o‘tirganni taklif qiladi, kim so‘zni bo‘ladi, kim fikrni rivojlantiradi, kim e’tiroz bildiradi va kim yakunlaydi.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "In my view, lessons should start at nine instead of eight. Nobody can think at eight in the morning.", tr: { ru: "На мой взгляд, уроки должны начинаться в девять, а не в восемь. В восемь утра никто не может думать.", uz: "Mening nazarimda, darslar sakkizda emas, to‘qqizda boshlanishi kerak. Ertalab sakkizda hech kim o‘ylay olmaydi." } },
          { who: "Timur", voice: "m2", text: "That's a good point, and I'd like to add that most of us go to bed after midnight.", tr: { ru: "Это хорошая мысль, и я хотел бы добавить, что большинство из нас ложится спать после полуночи.", uz: "Bu yaxshi fikr, men yana shuni qo‘shardimki, ko‘pchiligimiz yarim tundan keyin uxlaymiz." } },
          { who: "Aziz", voice: "m", text: "Sorry, can I just say something? If we start at nine, we finish at four, and the sports club starts at four.", tr: { ru: "Простите, можно я скажу? Если начнём в девять, закончим в четыре, а спортивный клуб начинается в четыре.", uz: "Kechirasiz, bir narsa aytsam maylimi? To‘qqizda boshlasak, to‘rtda tugatamiz, sport to‘garagi esa to‘rtda boshlanadi." } },
          { who: "Madina", voice: "f", text: "I see what you mean, but we could make the lunch break shorter.", tr: { ru: "Я понимаю, о чём ты, но можно сократить обеденный перерыв.", uz: "Nima demoqchiligingni tushunaman, lekin tushlik tanaffusini qisqartirsak bo‘ladi." } },
          { who: "Timur", voice: "m2", text: "What do you think, Olga? You haven't said anything yet.", tr: { ru: "А ты что думаешь, Ольга? Ты ещё ничего не сказала.", uz: "Sen nima deb o‘ylaysan, Olga? Hali hech narsa demading." } },
          { who: "Olga", voice: "f2", text: "I'm afraid I don't quite agree with a nine o'clock start. My bus comes at half past seven and there is no later one.", tr: { ru: "Боюсь, я не совсем согласна с началом в девять. Мой автобус приходит в половине восьмого, позже автобусов нет.", uz: "Afsuski, to‘qqizda boshlanishga to‘liq rozi emasman. Mening avtobusim yetti yarimda keladi, kechrog‘i yo‘q." } },
          { who: "Aziz", voice: "m", text: "That's exactly my worry. Perhaps we can find a compromise.", tr: { ru: "Как раз это меня и беспокоит. Возможно, мы найдём компромисс.", uz: "Aynan shu meni tashvishlantiryapti. Balki murosaga kelsak bo‘lar." } },
          { who: "Madina", voice: "f", text: "So, shall we say half past eight? Later for me, early enough for Olga's bus.", tr: { ru: "Тогда, может, в полдевятого? Позже для меня и достаточно рано для автобуса Ольги.", uz: "Unda, sakkiz yarimda deylikmi? Men uchun kechroq, Olganing avtobusi uchun yetarlicha erta." } },
          { who: "Olga", voice: "f2", text: "We all seem to agree on that. Half past eight it is.", tr: { ru: "Похоже, мы все согласны. Значит, в полдевятого.", uz: "Shunda hammamiz rozidek ko‘rinamiz. Demak, sakkiz yarimda." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am agree with Madina.", right: "I agree with Madina.",
            why: { en: "agree is a full verb: I agree, she agrees, we agreed. The be verb has no place in front of it.", ru: "agree — полноценный глагол: I agree, she agrees, we agreed. Глаголу be перед ним места нет.", uz: "agree — to‘liq fe’l: I agree, she agrees, we agreed. Undan oldin be fe’liga o‘rin yo‘q." },
          },
          {
            wrong: "I am not agree with this idea.", right: "I'm afraid I don't quite agree with this idea.",
            why: { en: "The negative is I don't agree or I disagree. Adding I'm afraid and quite makes it polite instead of hard.", ru: "Отрицание — I don't agree или I disagree. Слова I'm afraid и quite делают возражение вежливым, а не резким.", uz: "Inkor shakli — I don't agree yoki I disagree. I'm afraid va quite so‘zlari e’tirozni keskin emas, xushmuomala qiladi." },
          },
          {
            wrong: "By my opinion, the timetable is wrong.", right: "In my opinion, the timetable is wrong.",
            why: { en: "The preposition is in: in my opinion, in my view. From my point of view also works.", ru: "Предлог — in: in my opinion, in my view. Ещё можно сказать from my point of view.", uz: "Predlog — in: in my opinion, in my view. From my point of view ham mumkin." },
          },
          {
            wrong: "No, you are wrong. Listen to me!", right: "That may be true, however, I see it differently.",
            why: { en: "In English you argue with the idea, not with the person. A direct «you are wrong» ends the conversation.", ru: "В английском спорят с идеей, а не с человеком. Прямое «you are wrong» заканчивает разговор.", uz: "Ingliz tilida odam bilan emas, fikr bilan bahslashiladi. To‘g‘ridan to‘g‘ri aytilgan «you are wrong» suhbatni tugatadi." },
          },
          {
            wrong: "I think… I think… I think… (for two minutes)", right: "I'd say that… What do you think, Aziz? … That's a good point, and…",
            why: { en: "Vary your phrases and pass the ball. Long monologues with one repeated phrase lose marks in every speaking exam.", ru: "Меняйте формулировки и передавайте слово. Долгие монологи с одной и той же фразой снижают баллы на любом устном экзамене.", uz: "Iboralarni almashtiring va so‘zni uzating. Bitta takrorlanadigan ibora bilan uzoq monolog har qanday og‘zaki imtihonda ball yo‘qotadi." },
          },
          {
            wrong: "Stop! Now I speak.", right: "Sorry, can I just come in here?",
            why: { en: "Interrupting needs an apology and a question form. Sorry, can I…? / Could I come in here? sound normal; an order does not.", ru: "Чтобы перебить, нужны извинение и вопросительная форма. Sorry, can I…? / Could I come in here? звучат нормально, а приказ — нет.", uz: "So‘zni bo‘lish uchun uzr va so‘roq shakli kerak. Sorry, can I…? / Could I come in here? odatiy eshitiladi, buyruq esa yo‘q." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e1", kind: "listen", instr: LISTEN,
          say: "In my view, lessons should start at nine instead of eight. Nobody can think at eight in the morning.",
          prompt: "What does Madina suggest at the beginning?",
          options: ["starting lessons at nine", "finishing lessons at four", "closing the sports club"], answer: 0,
          hint: { en: "Listen to the time after should start at.", ru: "Послушайте время после should start at.", uz: "should start at dan keyingi vaqtni tinglang." },
          why: { en: "She opens with an opinion phrase, In my view, and a clear proposal: nine instead of eight.", ru: "Она начинает с фразы мнения In my view и ясного предложения: девять вместо восьми.", uz: "U In my view fikr iborasi va aniq taklif bilan boshlaydi: sakkiz emas, to‘qqiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e2", kind: "listen", instr: LISTEN,
          say: "Sorry, can I just say something? If we start at nine, we finish at four, and the sports club starts at four.",
          prompt: "Why is Aziz worried about a nine o'clock start?",
          options: ["Lessons would finish when the sports club begins.", "He wakes up very early anyway.", "His bus comes at half past seven."], answer: 0,
          wrong: { 2: { en: "That is Olga's problem, not Aziz's.", ru: "Это проблема Ольги, а не Азиза.", uz: "Bu Olganing muammosi, Azizning emas." } },
          hint: { en: "Listen for the word sports club.", ru: "Послушайте слова sports club.", uz: "sports club so‘zlarini tinglang." },
          why: { en: "He interrupts politely with Sorry, can I just say something? and then gives a practical objection.", ru: "Он вежливо перебивает фразой Sorry, can I just say something? и приводит практическое возражение.", uz: "U Sorry, can I just say something? bilan xushmuomalalik bilan so‘zni bo‘ladi va amaliy e’tiroz bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e3", kind: "listen", instr: LISTEN,
          say: "So, shall we say half past eight? Later for me, early enough for Olga's bus.",
          prompt: "What do the students finally agree on?",
          options: ["half past eight", "nine o'clock", "eight o'clock"], answer: 0,
          hint: { en: "The last suggestion is the compromise.", ru: "Последнее предложение и есть компромисс.", uz: "Oxirgi taklif — murosaning o‘zi." },
          why: { en: "Shall we say…? is the classic way to close a discussion with a compromise everybody can accept.", ru: "Shall we say…? — классический способ завершить обсуждение компромиссом, который устраивает всех.", uz: "Shall we say…? — muhokamani hamma qabul qila oladigan murosa bilan yakunlashning mumtoz usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e4", kind: "mc", instr: CHOOSE,
          prompt: "Olga has said nothing for five minutes. What is the best thing to say?",
          options: ["What do you think, Olga?", "Olga, why are you silent?", "Olga must speak now."], answer: 0,
          wrong: { 1: { en: "That sounds like criticism and makes a shy person even quieter.", ru: "Это звучит как упрёк и делает застенчивого человека ещё молчаливее.", uz: "Bu tanbehdek eshitiladi va uyatchan odamni battar jim qiladi." } },
          hint: { en: "Invite, don't accuse.", ru: "Приглашайте, а не обвиняйте.", uz: "Ayblamang, taklif qiling." },
          why: { en: "A short question with the person's name is the friendly, standard way to bring somebody in.", ru: "Короткий вопрос с именем — дружелюбный и стандартный способ вовлечь человека.", uz: "Ism bilan aytilgan qisqa savol — odamni suhbatga tortishning do‘stona va odatiy yo‘li." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e5", kind: "mc", instr: CHOOSE,
          prompt: "Which reply disagrees most politely?",
          options: ["I see your point, but I'm not sure that would work.", "That is completely wrong.", "No. Next question."], answer: 0,
          hint: { en: "Polite disagreement starts by recognising the other idea.", ru: "Вежливое несогласие начинается с признания чужой мысли.", uz: "Xushmuomala e’tiroz boshqaning fikrini tan olishdan boshlanadi." },
          why: { en: "I see your point, but… accepts the person and questions only the idea.", ru: "I see your point, but… принимает человека и ставит под сомнение только идею.", uz: "I see your point, but… odamni qabul qiladi va faqat fikrga shubha bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e6", kind: "match", instr: MATCH,
          pairs: [
            { en: "As far as I'm concerned, …", m: { en: "giving your own opinion", ru: "высказать своё мнение", uz: "o‘z fikringizni bildirish" } },
            { en: "How about you, Madina?", m: { en: "inviting somebody to speak", ru: "пригласить кого-то высказаться", uz: "kimnidir gapga taklif qilish" } },
            { en: "Could I come in here?", m: { en: "interrupting politely", ru: "вежливо перебить", uz: "xushmuomalalik bilan so‘zni bo‘lish" } },
            { en: "That's a good point, and …", m: { en: "building on what was said", ru: "развить сказанное", uz: "aytilganni rivojlantirish" } },
            { en: "We all seem to agree that …", m: { en: "reaching a conclusion", ru: "прийти к выводу", uz: "xulosaga kelish" } },
          ],
          hint: { en: "Think about the six moves of a discussion.", ru: "Вспомните шесть ходов обсуждения.", uz: "Muhokamaning oltita yurishini eslang." },
          why: { en: "Each phrase has one job. Learn the job, and the phrase comes automatically.", ru: "У каждой фразы своя задача. Запомните задачу — и фраза придёт сама.", uz: "Har bir iboraning o‘z vazifasi bor. Vazifani eslab qolsangiz, ibora o‘zi keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which phrases are polite ways to interrupt?",
          options: ["Sorry, can I just say something?", "Could I come in here?", "Stop talking, please.", "Can I add one thing?", "Listen to me now."], answer: [0, 1, 3],
          hint: { en: "Polite interruptions are questions, not orders.", ru: "Вежливое вмешательство — это вопрос, а не приказ.", uz: "Xushmuomala aralashuv — buyruq emas, savol." },
          why: { en: "Sorry, can I…?, Could I…? and Can I add…? ask permission. Orders sound rude in any language.", ru: "Sorry, can I…?, Could I…? и Can I add…? просят разрешения. Приказы звучат грубо на любом языке.", uz: "Sorry, can I…?, Could I…? va Can I add…? ruxsat so‘raydi. Buyruq har qanday tilda qo‘pol eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e8", kind: "fill", instr: ONE_WORD,
          prompt: "Sorry, can I just ___ something?",
          answer: ["say", "add", "ask"],
          tr: { ru: "Простите, можно я кое-что скажу?", uz: "Kechirasiz, bir narsa aytsam maylimi?" },
          hint: { en: "After can I just, use a base verb.", ru: "После can I just идёт начальная форма глагола.", uz: "can I just dan keyin fe’lning asosiy shakli keladi." },
          why: { en: "Sorry, can I just say / add / ask something? — the softest way to take the floor.", ru: "Sorry, can I just say / add / ask something? — самый мягкий способ взять слово.", uz: "Sorry, can I just say / add / ask something? — so‘z olishning eng yumshoq yo‘li." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e9", kind: "fill", instr: ONE_WORD,
          prompt: "That's a very good ___, and I'd like to add something to it.",
          answer: ["point"],
          tr: { ru: "Это очень хороший довод, и я хотел бы кое-что к нему добавить.", uz: "Bu juda yaxshi fikr, unga bir narsa qo‘shmoqchiman." },
          hint: { en: "A one-syllable word for «an idea in an argument».", ru: "Односложное слово со значением «довод в споре».", uz: "«Bahsdagi dalil» ma’nosidagi bir bo‘g‘inli so‘z." },
          why: { en: "a good point is the standard compliment before you build on somebody's idea.", ru: "a good point — стандартная похвала перед тем, как развить чужую мысль.", uz: "a good point — birovning fikrini rivojlantirishdan oldingi odatiy maqtov." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e10", kind: "fill", instr: ONE_WORD,
          prompt: "As far as I'm ___, the current timetable is too hard.",
          answer: ["concerned"],
          tr: { ru: "Что касается меня, нынешнее расписание слишком тяжёлое.", uz: "Menga kelsak, hozirgi jadval juda og‘ir." },
          hint: { en: "A fixed phrase that means «in my opinion».", ru: "Устойчивая фраза со значением «по моему мнению».", uz: "«Mening fikrimcha» ma’nosidagi barqaror ibora." },
          why: { en: "As far as I'm concerned, … is a strong opinion phrase. Learn it as one block.", ru: "As far as I'm concerned, … — сильная фраза мнения. Учите её целиком.", uz: "As far as I'm concerned, … — kuchli fikr iborasi. Uni yaxlit holda yod oling." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e11", kind: "fix", instr: FIX,
          sentence: "By my opinion, we should start lessons later.", at: 0, answer: ["In"],
          hint: { en: "Which preposition goes with my opinion?", ru: "Какой предлог идёт с my opinion?", uz: "my opinion bilan qaysi predlog keladi?" },
          why: { en: "In my opinion, we should start lessons later. The phrase is in my opinion / in my view.", ru: "In my opinion, we should start lessons later. Оборот — in my opinion / in my view.", uz: "In my opinion, we should start lessons later. Ibora — in my opinion / in my view." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e12", kind: "fix", instr: FIX,
          sentence: "Sorry, can I just saying something about the buses?", at: 4, answer: ["say"],
          hint: { en: "What form follows can?", ru: "Какая форма идёт после can?", uz: "can dan keyin qaysi shakl keladi?" },
          why: { en: "Sorry, can I just say something about the buses? After a modal verb we use the base form.", ru: "Sorry, can I just say something about the buses? После модального глагола — начальная форма.", uz: "Sorry, can I just say something about the buses? Modal fe’ldan keyin asosiy shakl ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e13", kind: "fix", instr: FIX,
          sentence: "I don't quite agree to you, but I understand your point.", at: 4, answer: ["with"],
          hint: { en: "agree + which preposition for a person?", ru: "agree + какой предлог перед человеком?", uz: "agree + shaxs oldidan qaysi predlog?" },
          why: { en: "I don't quite agree with you. We agree WITH a person and ON a plan.", ru: "I don't quite agree with you. Мы agree WITH с человеком и ON по поводу плана.", uz: "I don't quite agree with you. Shaxs bilan agree WITH, reja bo‘yicha esa agree ON ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "think", "about", "this", "idea,", "Aziz?"],
          tr: { ru: "Что ты думаешь об этой идее, Азиз?", uz: "Bu fikr haqida nima deb o‘ylaysan, Aziz?" },
          hint: { en: "Wh- word, auxiliary, subject, verb — and the name at the end.", ru: "Вопросительное слово, вспомогательный глагол, подлежащее, глагол — и имя в конце.", uz: "So‘roq so‘zi, yordamchi fe’l, ega, fe’l — va oxirida ism." },
          why: { en: "What do you think about this idea, Aziz? The name comes after a comma at the end of the question.", ru: "What do you think about this idea, Aziz? Имя ставится после запятой в конце вопроса.", uz: "What do you think about this idea, Aziz? Ism savol oxirida verguldan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e15", kind: "order", instr: ORDER_Q,
          words: ["Could", "I", "come", "in", "here", "for", "a", "moment?"],
          tr: { ru: "Можно я вмешаюсь на минутку?", uz: "Bir daqiqaga gapga qo‘shilsam bo‘ladimi?" },
          hint: { en: "The modal verb starts a polite question.", ru: "Вежливый вопрос начинается с модального глагола.", uz: "Xushmuomala savol modal fe’l bilan boshlanadi." },
          why: { en: "Could I come in here for a moment? come in here means «join the conversation».", ru: "Could I come in here for a moment? come in here значит «вступить в разговор».", uz: "Could I come in here for a moment? come in here — «suhbatga qo‘shilmoq» degani." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e16", kind: "dict", instr: DICT,
          say: "That's a good point, and I'd like to add one thing.",
          answer: ["That's a good point, and I'd like to add one thing.", "That is a good point, and I would like to add one thing."],
          hint: { en: "Two contractions: that is and I would.", ru: "Два сокращения: that is и I would.", uz: "Ikkita qisqartma: that is va I would." },
          why: { en: "Support first, then add: this is the politest way to take the floor after somebody else.", ru: "Сначала поддержка, потом добавление: это самый вежливый способ взять слово после другого.", uz: "Avval qo‘llab-quvvatlash, keyin qo‘shimcha: boshqadan keyin so‘z olishning eng xushmuomala yo‘li." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-discussion-e17", kind: "dict", instr: DICT,
          say: "I'm afraid I don't quite agree with you.",
          answer: ["I'm afraid I don't quite agree with you.", "I am afraid I do not quite agree with you."],
          hint: { en: "Three softeners in one short sentence.", ru: "Три смягчителя в одном коротком предложении.", uz: "Bitta qisqa gapda uchta yumshatuvchi." },
          why: { en: "I'm afraid + don't + quite together make a disagreement that nobody can take as an attack.", ru: "I'm afraid + don't + quite вместе превращают возражение в то, что нельзя принять за нападение.", uz: "I'm afraid + don't + quite birgalikda e’tirozni hech kim hujum deb qabul qilmaydigan holga keltiradi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these discussion phrases. Keep them light and friendly: the apology and the question tune are what make them polite.",
          ru: "Послушайте и повторите эти фразы для обсуждения. Произносите их легко и дружелюбно: вежливыми их делают извинение и вопросительная интонация.",
          uz: "Bu muhokama iboralarini tinglang va takrorlang. Ularni yengil va do‘stona ayting: uzr va so‘roq ohangi ularni xushmuomala qiladi.",
        },
        lines: [
          { voice: "f", text: "As far as I'm concerned, the morning is the worst time for exams.", tr: { ru: "Что касается меня, утро — худшее время для экзаменов.", uz: "Menga kelsak, ertalab imtihon uchun eng yomon vaqt." } },
          { voice: "m", text: "Sorry, can I just say something here?", tr: { ru: "Простите, можно я кое-что скажу?", uz: "Kechirasiz, bir narsa aytsam maylimi?" } },
          { voice: "f2", text: "That's a good point, and I'd like to add one thing.", tr: { ru: "Это хорошая мысль, и я хотел бы кое-что добавить.", uz: "Bu yaxshi fikr, men bitta narsa qo‘shmoqchiman." } },
          { voice: "m2", text: "I see what you mean, but I'm not sure it would work.", tr: { ru: "Я понимаю, о чём вы, но не уверен, что это сработает.", uz: "Nima demoqchiligingizni tushunaman, lekin bu ish beradi deb ishonmayman." } },
          { voice: "f", text: "What do you think, Timur? You know the timetable well.", tr: { ru: "А ты что думаешь, Тимур? Ты хорошо знаешь расписание.", uz: "Sen nima deb o‘ylaysan, Temur? Jadvalni yaxshi bilasan." } },
          { voice: "m", text: "So, shall we say that we all support a later start?", tr: { ru: "Итак, можем ли мы сказать, что все мы за более поздний старт?", uz: "Demak, hammamiz kechroq boshlanishni qo‘llab-quvvatlaymiz, deb ayta olamizmi?" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play. You are in a group of four discussing whether your school should have a sports hour every day. Take the part of B: give your opinion, invite the quiet student, and disagree politely at least once.",
          ru: "Ролевая игра. Вы в группе из четырёх человек обсуждаете, нужен ли школе ежедневный спортивный час. Возьмите роль B: выскажите мнение, пригласите молчаливого участника и хотя бы раз вежливо возразите.",
          uz: "Rolli o‘yin. Siz to‘rt kishilik guruhda maktabda har kuni sport soati bo‘lishi kerakmi, degan mavzuni muhokama qilyapsiz. B rolini oling: fikringizni ayting, jim o‘tirgan o‘quvchini taklif qiling va kamida bir marta xushmuomalalik bilan e’tiroz bildiring.",
        },
        lines: [
          { who: "A", voice: "f", text: "I think a sports hour every day would be a waste of time. We have exams in June.", tr: { ru: "Я думаю, что ежедневный спортивный час — это трата времени. У нас экзамены в июне.", uz: "Menimcha, har kungi sport soati vaqtni behuda sarflash. Iyunda imtihonlarimiz bor." } },
          { who: "B (you)", voice: "m", text: "I see what you mean, but students who move every day concentrate better. What do you think, Madina?", tr: { ru: "Я понимаю, о чём ты, но те, кто двигается каждый день, лучше концентрируются. А ты что думаешь, Мадина?", uz: "Nima demoqchiligingni tushunaman, lekin har kuni harakat qiladigan o‘quvchilar yaxshiroq diqqat qiladi. Sen nima deb o‘ylaysan, Madina?" } },
          { who: "Madina", voice: "f2", text: "I'd say one hour is too much. Thirty minutes would be enough.", tr: { ru: "Я бы сказала, что час — это слишком. Тридцати минут хватит.", uz: "Menimcha, bir soat ko‘p. O‘ttiz daqiqa yetarli bo‘lardi." } },
          { who: "B (you)", voice: "m", text: "That's a good point. So, shall we say thirty minutes four times a week?", tr: { ru: "Это хорошая мысль. Тогда, может, тридцать минут четыре раза в неделю?", uz: "Bu yaxshi fikr. Unda, haftasiga to‘rt marta o‘ttiz daqiqadan deylikmi?" } },
          { who: "A", voice: "f", text: "Yes, I could accept that. It is a fair compromise.", tr: { ru: "Да, с этим я могу согласиться. Это справедливый компромисс.", uz: "Ha, bunga rozi bo‘la olaman. Bu adolatli murosa." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Your group has discussed whether students should wear a uniform. Write a short report of the discussion (100–130 words): who said what, where the group disagreed, and what you finally decided. Use at least five discussion phrases and reported speech (said that, added that, suggested).",
          ru: "Ваша группа обсуждала, нужна ли школьникам форма. Напишите короткий отчёт об обсуждении (100–130 слов): кто что сказал, в чём группа разошлась и к чему вы в итоге пришли. Используйте не меньше пяти фраз обсуждения и косвенную речь (said that, added that, suggested).",
          uz: "Guruhingiz o‘quvchilar forma kiyishi kerakmi, degan mavzuni muhokama qildi. Muhokama haqida qisqa hisobot yozing (100–130 so‘z): kim nima dedi, guruh qayerda kelisha olmadi va oxirida nimaga kelindi. Kamida beshta muhokama iborasi va o‘zlashtirma gap (said that, added that, suggested) ishlating.",
        },
        tips: [
          { en: "Name the speakers: Aziz said that…, Madina added that…, Olga disagreed and suggested…", ru: "Называйте говорящих: Aziz said that…, Madina added that…, Olga disagreed and suggested…", uz: "So‘zlovchilarni nomlang: Aziz said that…, Madina added that…, Olga disagreed and suggested…" },
          { en: "Report the compromise at the end: In the end we all agreed that…", ru: "В конце опишите компромисс: In the end we all agreed that…", uz: "Oxirida murosani yozing: In the end we all agreed that…" },
          { en: "In reported speech the tense usually moves back: «I agree» → he said that he agreed.", ru: "В косвенной речи время обычно сдвигается назад: «I agree» → he said that he agreed.", uz: "O‘zlashtirma gapda zamon odatda orqaga suriladi: «I agree» → he said that he agreed." },
        ],
        model: "Our group discussed school uniforms for fifteen minutes. Madina started and said that a uniform was cheaper for families, because parents did not have to buy fashionable clothes. Timur agreed with her and added that nobody compared expensive jackets in the playground any more. Then Aziz interrupted politely and said that he could not accept a uniform in summer, because the jacket was too warm in July. Olga, who had been quiet, finally came in and suggested a lighter summer shirt. I said that this was a good point, although I did not quite agree about the cost. In the end we all agreed that the school should keep the uniform but allow a short-sleeved shirt from May to September.",
        modelTr: {
          ru: "Наша группа пятнадцать минут обсуждала школьную форму. Мадина начала и сказала, что форма дешевле для семей, потому что родителям не приходится покупать модную одежду. Тимур с ней согласился и добавил, что никто больше не сравнивает дорогие куртки на школьном дворе. Затем Азиз вежливо вмешался и сказал, что не может принять форму летом, потому что в июле куртка слишком тёплая. Ольга, которая молчала, наконец вступила в разговор и предложила более лёгкую летнюю рубашку. Я сказал, что это хорошая мысль, хотя насчёт стоимости не совсем согласен. В итоге мы все согласились, что школе стоит сохранить форму, но разрешить рубашку с коротким рукавом с мая по сентябрь.",
          uz: "Guruhimiz o‘n besh daqiqa maktab formasini muhokama qildi. Madina boshladi va forma oilalar uchun arzonroq ekanini, chunki ota-onalar moda kiyim olishga majbur emasligini aytdi. Temur unga qo‘shildi va maktab hovlisida endi hech kim qimmat kurtkalarni solishtirmasligini qo‘shimcha qildi. So‘ng Aziz xushmuomalalik bilan so‘zni bo‘ldi va yozda formani qabul qila olmasligini, chunki iyulda kurtka juda issiq bo‘lishini aytdi. Jim o‘tirgan Olga nihoyat gapga qo‘shildi va yengilroq yozgi ko‘ylakni taklif qildi. Men buni yaxshi fikr deb aytdim, garchi narx borasida to‘liq rozi bo‘lmasam ham. Oxirida hammamiz maktab formani saqlab qolishi, lekin maydan sentabrgacha kalta yengli ko‘ylakka ruxsat berishi kerakligiga kelishdik.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-discussion-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which phrase invites another person to speak?",
        options: ["How about you, Olga?", "As far as I'm concerned, …", "That may be true, however …"], answer: 0,
        hint: { en: "Look for a question with a name.", ru: "Ищите вопрос с именем.", uz: "Ism bilan aytilgan savolni qidiring." },
        why: { en: "How about you, …? passes the turn. The other two give an opinion and disagree.", ru: "How about you, …? передаёт слово. Остальные две фразы высказывают мнение и возражают.", uz: "How about you, …? navbatni uzatadi. Qolgan ikkitasi fikr bildiradi va e’tiroz qiladi." },
      },
      {
        id: "b1-discussion-q2", kind: "fill", instr: ONE_WORD,
        prompt: "I'm ___ I don't quite agree with that.",
        answer: ["afraid"],
        tr: { ru: "Боюсь, я не совсем с этим согласен.", uz: "Afsuski, bunga to‘liq rozi emasman." },
        hint: { en: "A softener that literally means «frightened».", ru: "Смягчитель, который буквально значит «испуганный».", uz: "So‘zma-so‘z «qo‘rqqan» degan ma’nodagi yumshatuvchi." },
        why: { en: "I'm afraid… warns the listener that bad news or a disagreement is coming, and that makes it polite.", ru: "I'm afraid… предупреждает собеседника, что дальше плохая новость или возражение, и этим смягчает фразу.", uz: "I'm afraid… tinglovchini yomon xabar yoki e’tiroz kelishidan ogohlantiradi va shu bilan iborani yumshatadi." },
      },
      {
        id: "b1-discussion-q3", kind: "fix", instr: FIX,
        sentence: "I am agree with Timur about the sports hour.", at: 1, answer: ["totally", "completely", "really"],
        hint: { en: "agree is already a verb, so am cannot stand before it.", ru: "agree — уже глагол, поэтому am перед ним стоять не может.", uz: "agree allaqachon fe’l, shuning uchun undan oldin am tura olmaydi." },
        why: { en: "Replace the extra am with an adverb: I totally agree with Timur. Never say I am agree.", ru: "Замените лишнее am наречием: I totally agree with Timur. Никогда не говорите I am agree.", uz: "Ortiqcha am o‘rniga ravish qo‘ying: I totally agree with Timur. Hech qachon I am agree demang." },
      },
      {
        id: "b1-discussion-q4", kind: "multi",
        instr: { en: "Choose all the things a good discussion partner does.", ru: "Выберите всё, что делает хороший собеседник.", uz: "Yaxshi suhbatdosh qiladigan barcha ishlarni tanlang." },
        prompt: "What does a good discussion partner do?",
        options: ["keeps each turn short and asks a question", "uses the other people's names", "speaks for three minutes without stopping", "softens disagreement with I'm afraid or I'm not sure"], answer: [0, 1, 3],
        hint: { en: "Share the air.", ru: "Делите эфир.", uz: "Efirni bo‘lishing." },
        why: { en: "Long monologues block the discussion; short turns, names and softeners keep it alive.", ru: "Длинные монологи блокируют обсуждение; короткие реплики, имена и смягчители поддерживают его.", uz: "Uzun monolog muhokamani to‘xtatadi; qisqa navbatlar, ismlar va yumshatuvchilar uni jonlantiradi." },
      },
      {
        id: "b1-discussion-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence closes a discussion with a compromise?",
        options: ["So, shall we say thirty minutes four times a week?", "Could I come in here?", "I'd say that you are completely wrong."], answer: 0,
        hint: { en: "A conclusion names a concrete agreement.", ru: "В выводе называют конкретную договорённость.", uz: "Xulosa aniq kelishuvni nomlaydi." },
        why: { en: "Shall we say…? offers the group a final, concrete agreement that everybody can accept.", ru: "Shall we say…? предлагает группе конкретную итоговую договорённость, с которой все могут согласиться.", uz: "Shall we say…? guruhga hamma qabul qila oladigan aniq yakuniy kelishuvni taklif qiladi." },
      },
    ],
  },
  {
    id: "b1-review", level: "b1", unit: "b1-u20", title: "B1 review",
    mins: 15, skills: ["grammar", "writing", "speaking"],
    goal: {
      en: "You will review the key grammar of the whole B1 level — perfect and narrative tenses, used to / be used to, future forms, the second conditional and wishes, the passive, reported speech, modals of deduction, relative clauses, verb patterns, although / despite and purpose clauses — and check that you are ready for B2.",
      ru: "Вы повторите ключевую грамматику всего уровня B1 — перфектные и повествовательные времена, used to / be used to, формы будущего, второй тип условных и wish, страдательный залог, косвенную речь, модальные глаголы предположения, относительные придаточные, конструкции с глаголами, although / despite и придаточные цели — и проверите, готовы ли вы к B2.",
      uz: "Siz butun B1 darajasining asosiy grammatikasini takrorlaysiz — perfekt va hikoya zamonlari, used to / be used to, kelasi zamon shakllari, ikkinchi tur shart gaplar va wish, majhul nisbat, o‘zlashtirma gap, taxmin modallari, nisbiy ergash gaplar, fe’l konstruksiyalari, although / despite va maqsad ergash gaplari — va B2 ga tayyorligingizni tekshirasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Looking back: perfect tenses, narrative tenses, used to", ru: "Взгляд назад: перфектные времена, повествовательные времена, used to", uz: "Orqaga nazar: perfekt zamonlar, hikoya zamonlari, used to" },
        body: {
          en: "B1 gave you four ways to look back. The present perfect connects the past with now: experience, news, and unfinished time with for and since. The present perfect continuous stresses how long an activity has been going on and often explains a present result. In a story, the past simple carries the events, the past continuous paints the background, and the past perfect goes one step further back to what had happened before. Finally, used to + base verb describes a past habit that has stopped, while be used to + -ing means «this is normal for me now».",
          ru: "Уровень B1 дал вам четыре способа смотреть в прошлое. Present Perfect связывает прошлое с настоящим: опыт, новости и незавершённый период с for и since. Present Perfect Continuous подчёркивает, как долго длится действие, и часто объясняет результат в настоящем. В рассказе Past Simple несёт события, Past Continuous рисует фон, а Past Perfect делает шаг ещё дальше назад — к тому, что произошло раньше. Наконец, used to + начальная форма — прошлая привычка, которой больше нет, а be used to + -ing значит «сейчас это для меня привычно».",
          uz: "B1 sizga o‘tmishga qarashning to‘rt usulini berdi. Present Perfect o‘tmishni hozir bilan bog‘laydi: tajriba, yangilik va for hamda since bilan tugamagan davr. Present Perfect Continuous harakat qancha davom etayotganini ta’kidlaydi va ko‘pincha hozirgi natijani izohlaydi. Hikoyada Past Simple voqealarni olib boradi, Past Continuous fonni chizadi, Past Perfect esa bundan ham orqaga — avval sodir bo‘lganiga qaytadi. Nihoyat, used to + asosiy fe’l to‘xtagan o‘tmish odatini bildiradi, be used to + -ing esa «bu endi men uchun odatiy» degani.",
        },
        rules: [
          { en: "I have lived here since 2019. · She has just finished. · Have you ever been to Khiva? — but I went there in 2022 (time given → past simple).", ru: "I have lived here since 2019. · She has just finished. · Have you ever been to Khiva? — но I went there in 2022 (время указано → Past Simple).", uz: "I have lived here since 2019. · She has just finished. · Have you ever been to Khiva? — lekin I went there in 2022 (vaqt aytilgan → Past Simple)." },
          { en: "I've been studying for three hours — that's why I'm tired. (how long + present result)", ru: "I've been studying for three hours — вот почему я устал. (как долго + результат сейчас)", uz: "I've been studying for three hours — shuning uchun charchadim. (qancha vaqt + hozirgi natija)" },
          { en: "Narrative: While I was walking home, I met Aziz. When we arrived, the film had already started.", ru: "Повествование: While I was walking home, I met Aziz. When we arrived, the film had already started.", uz: "Hikoya: While I was walking home, I met Aziz. When we arrived, the film had already started." },
          { en: "used to live = a habit that stopped. be / get used to living = it feels normal now. Note the -ing after to.", ru: "used to live — привычка, которой больше нет. be / get used to living — сейчас это привычно. Обратите внимание на -ing после to.", uz: "used to live — to‘xtagan odat. be / get used to living — hozir bu odatiy. to dan keyingi -ing ga e’tibor bering." },
        ],
        pattern: "have + V3 · have been + V-ing · was -ing / V2 / had + V3 · used to + verb ≠ be used to + -ing",
      },
      {
        t: "explain",
        head: { en: "Looking forward: future, conditionals, wishes, deduction", ru: "Взгляд вперёд: будущее, условные, желания, предположения", uz: "Oldinga nazar: kelasi zamon, shart gaplar, orzular, taxmin" },
        body: {
          en: "For the future, will makes decisions, promises and predictions; be going to states plans and visible evidence; the present continuous fixes arrangements with other people; and the present simple runs timetables. The second conditional talks about an unreal present or an unlikely future: If + past simple, would + base verb. Wishes work the same way: I wish + past simple for the present, I wish + past perfect for regret about the past. For deduction, must means «I am sure it is true», can't means «I am sure it is not true», and might / may / could mean «perhaps».",
          ru: "О будущем: will — решения, обещания и прогнозы; be going to — планы и видимые признаки; Present Continuous — договорённости с другими людьми; Present Simple — расписания. Второй тип условных говорит о нереальном настоящем или маловероятном будущем: If + Past Simple, would + начальная форма. Желания устроены так же: I wish + Past Simple о настоящем, I wish + Past Perfect о сожалении о прошлом. Для предположений: must — «я уверен, что это так», can't — «я уверен, что это не так», might / may / could — «возможно».",
          uz: "Kelajak uchun: will — qaror, va’da va bashorat; be going to — reja va ko‘rinib turgan dalil; Present Continuous — boshqalar bilan kelishuv; Present Simple — jadval. Ikkinchi tur shart gap noreal hozir yoki ehtimoli kam kelajak haqida: If + Past Simple, would + asosiy fe’l. Orzular ham shunday: hozir haqida I wish + Past Simple, o‘tmishdagi afsus uchun I wish + Past Perfect. Taxmin uchun: must — «ishonchim komil, shunday», can't — «ishonchim komil, bunday emas», might / may / could — «balki».",
        },
        rules: [
          { en: "I'll help you. (decision now) · I'm going to study medicine. (plan) · I'm meeting Olga at six. (arrangement) · The train leaves at 7.15. (timetable)", ru: "I'll help you. (решение сейчас) · I'm going to study medicine. (план) · I'm meeting Olga at six. (договорённость) · The train leaves at 7.15. (расписание)", uz: "I'll help you. (hozirgi qaror) · I'm going to study medicine. (reja) · I'm meeting Olga at six. (kelishuv) · The train leaves at 7.15. (jadval)" },
          { en: "If I had more time, I would learn Arabic. · If I were you, I would apologise. (not «If I would have»)", ru: "If I had more time, I would learn Arabic. · If I were you, I would apologise. (не «If I would have»)", uz: "If I had more time, I would learn Arabic. · If I were you, I would apologise. («If I would have» emas)" },
          { en: "I wish I had a car. (now) · I wish I could swim. · I wish I had studied harder. (past regret)", ru: "I wish I had a car. (сейчас) · I wish I could swim. · I wish I had studied harder. (сожаление о прошлом)", uz: "I wish I had a car. (hozir) · I wish I could swim. · I wish I had studied harder. (o‘tmishdagi afsus)" },
          { en: "Deduction: She must be at home — the light is on. · That can't be Timur; he is in Moscow. · He might be asleep.", ru: "Предположение: She must be at home — свет горит. · That can't be Timur; он в Москве. · He might be asleep.", uz: "Taxmin: She must be at home — chiroq yoniq. · That can't be Timur; u Moskvada. · He might be asleep." },
        ],
        pattern: "will / going to / am -ing · If + past, would + verb · I wish + past · must / can't / might + be",
      },
      {
        t: "explain",
        head: { en: "Longer sentences: passive, reported speech, clauses", ru: "Длинные предложения: пассив, косвенная речь, придаточные", uz: "Uzun gaplar: majhul nisbat, o‘zlashtirma gap, ergash gaplar" },
        body: {
          en: "B1 also taught you to join ideas. The passive (be + past participle) moves the important thing to the front when the doer is unknown or unimportant. Reported speech moves the tense one step back and changes the pronouns: «I am tired» → She said that she was tired; remember tell somebody but say something. Relative clauses add information with who, which, that and whose. Verbs follow fixed patterns: enjoy / avoid / finish + -ing, decide / hope / manage + to. And you can contrast ideas with although + clause or despite + noun or -ing, and give a purpose with to, in order to or so that.",
          ru: "На B1 вы также научились соединять мысли. Пассив (be + третья форма) выносит вперёд то, что важно, когда исполнитель неизвестен или неважен. Косвенная речь сдвигает время на шаг назад и меняет местоимения: «I am tired» → She said that she was tired; помните: tell somebody, но say something. Относительные придаточные добавляют информацию с who, which, that и whose. У глаголов есть устойчивые модели: enjoy / avoid / finish + -ing, decide / hope / manage + to. Противопоставлять можно через although + предложение или despite + существительное либо -ing, а цель выражать через to, in order to или so that.",
          uz: "B1 sizga fikrlarni bog‘lashni ham o‘rgatdi. Majhul nisbat (be + uchinchi shakl) bajaruvchi noma’lum yoki muhim bo‘lmaganda muhim narsani oldinga chiqaradi. O‘zlashtirma gap zamonni bir qadam orqaga suradi va olmoshlarni o‘zgartiradi: «I am tired» → She said that she was tired; esda tuting: tell somebody, lekin say something. Nisbiy ergash gaplar who, which, that va whose bilan ma’lumot qo‘shadi. Fe’llarning qat’iy modellari bor: enjoy / avoid / finish + -ing, decide / hope / manage + to. Fikrlarni although + gap yoki despite + ot/-ing bilan qarama-qarshi qo‘yish, maqsadni esa to, in order to yoki so that bilan ifodalash mumkin.",
        },
        rules: [
          { en: "Passive: The bridge was built in 1954. · English is spoken here. · My phone has been stolen.", ru: "Пассив: The bridge was built in 1954. · English is spoken here. · My phone has been stolen.", uz: "Majhul nisbat: The bridge was built in 1954. · English is spoken here. · My phone has been stolen." },
          { en: "Reported: «I will call you» → He said that he would call me. · He told me that he was busy. (tell + person)", ru: "Косвенная речь: «I will call you» → He said that he would call me. · He told me that he was busy. (tell + человек)", uz: "O‘zlashtirma gap: «I will call you» → He said that he would call me. · He told me that he was busy. (tell + shaxs)" },
          { en: "Relatives: the man who lives next door · the book which I bought · the woman whose car was stolen.", ru: "Относительные: the man who lives next door · the book which I bought · the woman whose car was stolen.", uz: "Nisbiylar: the man who lives next door · the book which I bought · the woman whose car was stolen." },
          { en: "Contrast: Although it was raining, we walked. = Despite the rain, we walked. (despite + noun / -ing, never despite of)", ru: "Противопоставление: Although it was raining, we walked. = Despite the rain, we walked. (despite + существительное / -ing, никогда despite of)", uz: "Qarama-qarshilik: Although it was raining, we walked. = Despite the rain, we walked. (despite + ot / -ing, hech qachon despite of emas)" },
          { en: "Purpose: She went to London to improve her English / in order to improve it / so that she could improve it.", ru: "Цель: She went to London to improve her English / in order to improve it / so that she could improve it.", uz: "Maqsad: She went to London to improve her English / in order to improve it / so that she could improve it." },
        ],
        pattern: "be + V3 · said that + past · who / which / whose · enjoy + -ing / decide + to · although + clause / despite + noun · to + verb",
      },
      {
        t: "examples",
        items: [
          { en: "I have lived in this neighbourhood since 2019.", tr: { ru: "Я живу в этом районе с 2019 года.", uz: "Men bu mahallada 2019-yildan beri yashayman." }, hl: "have lived" },
          { en: "She has been studying for three hours, so she needs a break.", tr: { ru: "Она занимается уже три часа, поэтому ей нужен перерыв.", uz: "U uch soatdan beri o‘qiyapti, shuning uchun unga tanaffus kerak." }, hl: "has been studying" },
          {
            en: "When we arrived at the cinema, the film had already started.", tr: { ru: "Когда мы приехали в кинотеатр, фильм уже начался.", uz: "Biz kinoteatrga yetib borganimizda, film allaqachon boshlangan edi." }, hl: "had already started",
            note: { en: "Two past events: the film started FIRST, so it takes the past perfect.", ru: "Два события в прошлом: фильм начался РАНЬШЕ, поэтому здесь Past Perfect.", uz: "O‘tmishdagi ikki voqea: film AVVAL boshlangan, shuning uchun Past Perfect." },
          },
          { en: "I used to be afraid of dogs, but now I have two.", tr: { ru: "Раньше я боялся собак, а теперь у меня их две.", uz: "Ilgari itlardan qo‘rqardim, hozir esa ikkitasi bor." }, hl: "used to be" },
          { en: "Dilnoza is not used to driving on the left yet.", tr: { ru: "Дилноза ещё не привыкла ездить по левой стороне.", uz: "Dilnoza hali chap tomonda haydashga ko‘nikmagan." }, hl: "used to driving" },
          { en: "If I had more free time, I would learn Arabic.", tr: { ru: "Если бы у меня было больше свободного времени, я бы выучил арабский.", uz: "Bo‘sh vaqtim ko‘proq bo‘lganda, arab tilini o‘rganardim." }, hl: "would learn" },
          {
            en: "I wish I had studied harder before the exam.", tr: { ru: "Жаль, что я не занимался усерднее перед экзаменом.", uz: "Imtihon oldidan qattiqroq o‘qimaganimga afsuslanaman." }, hl: "had studied",
            note: { en: "I wish + past perfect = regret about something that is finished.", ru: "I wish + Past Perfect = сожаление о том, что уже произошло.", uz: "I wish + Past Perfect = tugab bo‘lgan narsa haqidagi afsus." },
          },
          { en: "This bridge was built almost seventy years ago.", tr: { ru: "Этот мост построили почти семьдесят лет назад.", uz: "Bu ko‘prik qariyb yetmish yil oldin qurilgan." }, hl: "was built" },
          { en: "Timur told me that he would call me after the lesson.", tr: { ru: "Тимур сказал мне, что позвонит после урока.", uz: "Temur menga darsdan keyin qo‘ng‘iroq qilishini aytdi." }, hl: "told me that" },
          { en: "That can't be Olga — she is in Moscow this week.", tr: { ru: "Это не может быть Ольга — она на этой неделе в Москве.", uz: "Bu Olga bo‘lishi mumkin emas — u bu hafta Moskvada." }, hl: "can't be" },
          { en: "The woman whose car was stolen called the police immediately.", tr: { ru: "Женщина, у которой угнали машину, сразу позвонила в полицию.", uz: "Mashinasi o‘g‘irlangan ayol darhol politsiyaga qo‘ng‘iroq qildi." }, hl: "whose car" },
          { en: "Although it was raining, we walked to the museum.", tr: { ru: "Хотя шёл дождь, мы пошли в музей пешком.", uz: "Yomg‘ir yog‘ayotgan bo‘lsa-da, biz muzeyga piyoda bordik." }, hl: "Although" },
          { en: "She moved to Tashkent in order to study at the conservatory.", tr: { ru: "Она переехала в Ташкент, чтобы учиться в консерватории.", uz: "U konservatoriyada o‘qish uchun Toshkentga ko‘chib keldi." }, hl: "in order to study" },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Madina! I haven't seen you since the summer. What have you been doing?", tr: { ru: "Мадина! Я не видел тебя с лета. Чем ты занималась?", uz: "Madina! Seni yozdan beri ko‘rmadim. Nimalar qilding?" } },
          { who: "Madina", voice: "f", text: "I've been preparing for my B1 exam. I took it on Monday and I passed!", tr: { ru: "Я готовилась к экзамену B1. Сдавала в понедельник — и сдала!", uz: "B1 imtihoniga tayyorlanyapgandim. Dushanba kuni topshirdim va o‘tdim!" } },
          { who: "Tom", voice: "m", text: "Congratulations! You used to say that English grammar was impossible.", tr: { ru: "Поздравляю! Раньше ты говорила, что английская грамматика невозможна.", uz: "Tabriklayman! Ilgari ingliz grammatikasi imkonsiz deb aytarding." } },
          { who: "Madina", voice: "f", text: "I did. But my teacher told me that I should read something in English every day, and it worked.", tr: { ru: "Говорила. Но учительница сказала мне, что нужно каждый день что-то читать по-английски, и это сработало.", uz: "Aytardim. Lekin o‘qituvchim har kuni ingliz tilida biror narsa o‘qishim kerakligini aytdi va bu ish berdi." } },
          { who: "Tom", voice: "m", text: "That's good advice. Despite the hard work, you look happy.", tr: { ru: "Хороший совет. Несмотря на тяжёлую работу, ты выглядишь счастливой.", uz: "Yaxshi maslahat. Og‘ir mehnatga qaramay, baxtli ko‘rinasan." } },
          { who: "Madina", voice: "f", text: "I am. If I had started reading a year earlier, I would have finished the level in the spring.", tr: { ru: "Так и есть. Если бы я начала читать на год раньше, я бы закончила уровень весной.", uz: "Shundayman. Bir yil oldinroq o‘qishni boshlaganimda, darajani bahorda tugatgan bo‘lardim." } },
          { who: "Tom", voice: "m", text: "Never mind. So what are you going to do next — B2?", tr: { ru: "Ничего страшного. И что ты собираешься делать дальше — B2?", uz: "Zarari yo‘q. Xo‘sh, endi nima qilmoqchisan — B2mi?" } },
          { who: "Madina", voice: "f", text: "Yes. I'm starting the new course in October so that I can apply to university next year.", tr: { ru: "Да. В октябре начинаю новый курс, чтобы в следующем году подать документы в университет.", uz: "Ha. Kelgusi yil universitetga hujjat topshirishim uchun oktabrda yangi kursni boshlayman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am living in Tashkent since 2019.", right: "I have lived in Tashkent since 2019.",
            why: { en: "With for and since, English uses the present perfect, not the present continuous: the period started in the past and is still open.", ru: "С for и since в английском используется Present Perfect, а не Present Continuous: период начался в прошлом и ещё не закрыт.", uz: "for va since bilan ingliz tilida Present Continuous emas, Present Perfect ishlatiladi: davr o‘tmishda boshlangan va hamon ochiq." },
          },
          {
            wrong: "If I would have more time, I would travel.", right: "If I had more time, I would travel.",
            why: { en: "would never appears in the if-part. The second conditional is If + past simple, would + base verb.", ru: "would никогда не стоит в части с if. Второй тип: If + Past Simple, would + начальная форма.", uz: "would hech qachon if qismida kelmaydi. Ikkinchi tur: If + Past Simple, would + asosiy fe’l." },
          },
          {
            wrong: "He said me that he was tired.", right: "He told me that he was tired.",
            why: { en: "say does not take a person directly: say something (to somebody) but tell somebody something.", ru: "say не берёт человека напрямую: say something (to somebody), но tell somebody something.", uz: "say shaxsni to‘g‘ridan to‘g‘ri olmaydi: say something (to somebody), lekin tell somebody something." },
          },
          {
            wrong: "I am used to get up at six.", right: "I am used to getting up at six.",
            why: { en: "In be / get used to, the word to is a preposition, so a verb after it takes -ing. Compare: I used to get up at six (a past habit).", ru: "В be / get used to слово to — предлог, поэтому глагол после него получает -ing. Сравните: I used to get up at six (прошлая привычка).", uz: "be / get used to dagi to — predlog, shuning uchun undan keyingi fe’l -ing oladi. Solishtiring: I used to get up at six (o‘tmish odati)." },
          },
          {
            wrong: "Despite of the rain, we went out.", right: "Despite the rain, we went out.",
            why: { en: "despite takes no of. Use despite / in spite of + noun or -ing, and although + a full clause.", ru: "После despite нет of. Используйте despite / in spite of + существительное или -ing и although + целое предложение.", uz: "despite dan keyin of kelmaydi. despite / in spite of + ot yoki -ing, although + to‘liq gap ishlating." },
          },
          {
            wrong: "My phone was stole last week.", right: "My phone was stolen last week.",
            why: { en: "The passive needs the third form (past participle), not the past simple: steal – stole – stolen.", ru: "Пассиву нужна третья форма (причастие), а не Past Simple: steal – stole – stolen.", uz: "Majhul nisbatga Past Simple emas, uchinchi shakl (sifatdosh) kerak: steal – stole – stolen." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-review-e1", kind: "mc", instr: CHOOSE,
          prompt: "Choose the correct sentence.",
          options: ["I have known Aziz since we were at school.", "I know Aziz since we were at school.", "I am knowing Aziz since we were at school."], answer: 0,
          wrong: { 1: { en: "With since you need the present perfect: have known.", ru: "С since нужен Present Perfect: have known.", uz: "since bilan Present Perfect kerak: have known." } },
          hint: { en: "since opens a period that is still going on.", ru: "since открывает период, который ещё продолжается.", uz: "since hamon davom etayotgan davrni ochadi." },
          why: { en: "for and since + present perfect. know is a state verb, so no continuous form.", ru: "for и since + Present Perfect. know — глагол состояния, поэтому continuous не используется.", uz: "for va since + Present Perfect. know — holat fe’li, shuning uchun continuous ishlatilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e2", kind: "fill", instr: FILL_VERB,
          prompt: "Olga is exhausted. She ___ (work) in the garden all morning.",
          answer: ["has been working", "'s been working"],
          hint: { en: "How long + a visible result now.", ru: "Как долго + видимый результат сейчас.", uz: "Qancha vaqt + hozirgi ko‘rinib turgan natija." },
          why: { en: "has been working: the present perfect continuous explains why she is tired now.", ru: "has been working: Present Perfect Continuous объясняет, почему она устала сейчас.", uz: "has been working: Present Perfect Continuous u nega hozir charchaganini izohlaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e3", kind: "fill", instr: FILL_VERB,
          prompt: "When we got to the station, the train ___ (already / leave).",
          answer: ["had already left", "'d already left"],
          hint: { en: "Which event happened first?", ru: "Какое событие произошло раньше?", uz: "Qaysi voqea avvalroq sodir bo‘lgan?" },
          why: { en: "had already left — the past perfect marks the earlier of two past events.", ru: "had already left — Past Perfect отмечает более раннее из двух прошлых событий.", uz: "had already left — Past Perfect o‘tmishdagi ikki voqeadan avvalgisini belgilaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence means «this is normal for me now»?",
          options: ["I'm used to working at night.", "I used to work at night.", "I would work at night."], answer: 0,
          wrong: { 1: { en: "That means it was a habit in the past and it has stopped.", ru: "Это значит, что раньше была привычка, а теперь её нет.", uz: "Bu ilgari odat bo‘lgan, endi esa yo‘q degani." } },
          hint: { en: "Look for be + used to + -ing.", ru: "Ищите be + used to + -ing.", uz: "be + used to + -ing ni qidiring." },
          why: { en: "be used to + -ing = the situation feels normal. used to + base verb = a finished past habit.", ru: "be used to + -ing — ситуация привычна. used to + начальная форма — завершившаяся прошлая привычка.", uz: "be used to + -ing — vaziyat odatiy. used to + asosiy fe’l — tugagan o‘tmish odati." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Dilnoza has just moved to London and she isn't used to ___ (drive) on the left.",
          answer: ["driving"],
          hint: { en: "After the preposition to we need -ing.", ru: "После предлога to нужен -ing.", uz: "to predlogidan keyin -ing kerak." },
          why: { en: "be used to + -ing: isn't used to driving. Compare didn't use to drive (a past habit).", ru: "be used to + -ing: isn't used to driving. Сравните didn't use to drive (прошлая привычка).", uz: "be used to + -ing: isn't used to driving. didn't use to drive (o‘tmish odati) bilan solishtiring." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e6", kind: "mc", instr: CHOOSE,
          prompt: "Look at those black clouds! It ___ rain.",
          options: ["is going to", "will", "is raining"], answer: 0,
          wrong: { 1: { en: "will is for a prediction without evidence; here the evidence is in the sky.", ru: "will — прогноз без доказательств; здесь доказательство прямо в небе.", uz: "will — dalilsiz bashorat; bu yerda dalil osmonda turibdi." } },
          hint: { en: "You can see the evidence right now.", ru: "Доказательство видно прямо сейчас.", uz: "Dalil hozirning o‘zida ko‘rinib turibdi." },
          why: { en: "be going to is used when something you can see makes the future obvious.", ru: "be going to используется, когда будущее очевидно по тому, что вы видите.", uz: "Ko‘rib turgan narsa kelajakni aniq qilib tursa, be going to ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e7", kind: "fill", instr: FILL_VERB,
          prompt: "If I ___ (be) you, I would apologise to Timur.",
          answer: ["were", "was"],
          hint: { en: "Second conditional: the if-part is in the past form.", ru: "Второй тип: в части с if — прошедшая форма.", uz: "Ikkinchi tur: if qismida o‘tgan zamon shakli." },
          why: { en: "If I were you… is the classic advice pattern. was is also heard in speech, but were is the safe written form.", ru: "If I were you… — классическая формула совета. was встречается в речи, но were — надёжная письменная форма.", uz: "If I were you… — maslahatning mumtoz shakli. Og‘zaki nutqda was ham uchraydi, lekin yozma shakli were ishonchli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e8", kind: "fill", instr: FILL_VERB,
          prompt: "I didn't revise enough. I wish I ___ (study) harder for this test.",
          answer: ["had studied", "'d studied"],
          hint: { en: "The test is over: this is a regret about the past.", ru: "Тест уже позади: это сожаление о прошлом.", uz: "Test tugadi: bu o‘tmishdagi afsus." },
          why: { en: "I wish + past perfect for a past regret; I wish + past simple for a present wish.", ru: "I wish + Past Perfect — сожаление о прошлом; I wish + Past Simple — желание о настоящем.", uz: "I wish + Past Perfect — o‘tmishdagi afsus; I wish + Past Simple — hozirgi orzu." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is a correct passive?",
          options: ["The letters are delivered every morning.", "The letters are deliver every morning.", "The letters delivering every morning."], answer: 0,
          hint: { en: "be + third form.", ru: "be + третья форма.", uz: "be + uchinchi shakl." },
          why: { en: "The passive is be + past participle: are delivered, was built, has been stolen.", ru: "Пассив — это be + причастие: are delivered, was built, has been stolen.", uz: "Majhul nisbat — be + sifatdosh: are delivered, was built, has been stolen." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e10", kind: "fill", instr: FILL_VERB,
          prompt: "The old bridge over the river ___ (build) in 1954.",
          answer: ["was built"],
          hint: { en: "We do not know or care who built it.", ru: "Мы не знаем или не важно, кто его построил.", uz: "Uni kim qurganini bilmaymiz yoki bu muhim emas." },
          why: { en: "was built: past passive = was / were + past participle.", ru: "was built: пассив в прошедшем = was / were + причастие.", uz: "was built: o‘tgan zamon majhul nisbati = was / were + sifatdosh." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e11", kind: "fill", instr: FILL_VERB,
          prompt: "«I am waiting for you outside.» → She said that she ___ (wait) for me outside.",
          answer: ["was waiting"],
          hint: { en: "In reported speech every tense steps back.", ru: "В косвенной речи каждое время сдвигается назад.", uz: "O‘zlashtirma gapda har bir zamon orqaga suriladi." },
          why: { en: "am waiting → was waiting, and you → me. The tense and the pronouns both move.", ru: "am waiting → was waiting, а you → me. Сдвигаются и время, и местоимения.", uz: "am waiting → was waiting, you → me. Zamon ham, olmoshlar ham o‘zgaradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e12", kind: "mc", instr: CHOOSE,
          prompt: "The lights are on and the car is outside. Somebody ___ be at home.",
          options: ["must", "can't", "needn't"], answer: 0,
          wrong: { 1: { en: "can't means you are sure it is NOT true, but the evidence says the opposite.", ru: "can't значит «уверен, что это НЕ так», а доказательства говорят об обратном.", uz: "can't «ishonchim komil, bunday EMAS» degani, dalillar esa teskarisini aytadi." } },
          hint: { en: "The evidence makes you sure it IS true.", ru: "Доказательства убеждают, что это ТАК.", uz: "Dalillar bunday ekaniga ishontiradi." },
          why: { en: "must + be = I am sure it is true. can't + be = I am sure it is not. might / could = perhaps.", ru: "must + be — уверен, что это так. can't + be — уверен, что нет. might / could — возможно.", uz: "must + be — shunday ekaniga ishonaman. can't + be — emasligiga ishonaman. might / could — balki." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences with relative clauses are correct?",
          options: ["The man who lives next door is a photographer.", "The book which I bought yesterday is excellent.", "The woman which teaches us English is from Moscow.", "The city where I was born is very small.", "The student whose phone rang left the room."], answer: [0, 1, 3, 4],
          hint: { en: "which is for things, who for people.", ru: "which — для предметов, who — для людей.", uz: "which — narsalar uchun, who — odamlar uchun." },
          why: { en: "The woman WHO teaches us English… Use who or that for people, which or that for things, where for places and whose for possession.", ru: "The woman WHO teaches us English… Для людей — who или that, для предметов — which или that, для мест — where, для принадлежности — whose.", uz: "The woman WHO teaches us English… Odamlar uchun who yoki that, narsalar uchun which yoki that, joylar uchun where, egalik uchun whose." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e14", kind: "fill", instr: ONE_WORD,
          prompt: "That is the neighbour ___ dog barks all night.",
          answer: ["whose"],
          tr: { ru: "Это тот сосед, чья собака лает всю ночь.", uz: "Bu — iti tun bo‘yi huradigan qo‘shni." },
          hint: { en: "The dog belongs to the neighbour.", ru: "Собака принадлежит соседу.", uz: "It qo‘shnining iti." },
          why: { en: "whose shows possession inside a relative clause: the neighbour whose dog…", ru: "whose показывает принадлежность внутри относительного придаточного: the neighbour whose dog…", uz: "whose nisbiy ergash gap ichida egalikni ko‘rsatadi: the neighbour whose dog…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e15", kind: "match", instr: MATCH,
          pairs: [
            { en: "I enjoy", m: { en: "+ -ing: I enjoy reading in the evening.", ru: "+ -ing: I enjoy reading in the evening.", uz: "+ -ing: I enjoy reading in the evening." } },
            { en: "I decided", m: { en: "+ to: I decided to change my job.", ru: "+ to: I decided to change my job.", uz: "+ to: I decided to change my job." } },
            { en: "I'm good at", m: { en: "preposition + -ing: I'm good at swimming.", ru: "предлог + -ing: I'm good at swimming.", uz: "predlog + -ing: I'm good at swimming." } },
            { en: "My parents let me", m: { en: "+ base verb: They let me stay out late.", ru: "+ начальная форма: They let me stay out late.", uz: "+ asosiy fe’l: They let me stay out late." } },
            { en: "I managed", m: { en: "+ to for a difficult success: I managed to finish on time.", ru: "+ to для трудного успеха: I managed to finish on time.", uz: "+ to qiyin erishilgan natija uchun: I managed to finish on time." } },
          ],
          hint: { en: "Each verb has a fixed pattern you simply learn.", ru: "У каждого глагола своя устойчивая модель, её надо просто запомнить.", uz: "Har bir fe’lning qat’iy modeli bor, uni shunchaki yod olish kerak." },
          why: { en: "enjoy / avoid / finish + -ing · decide / hope / manage + to · let / make somebody + base verb · preposition + -ing.", ru: "enjoy / avoid / finish + -ing · decide / hope / manage + to · let / make somebody + начальная форма · предлог + -ing.", uz: "enjoy / avoid / finish + -ing · decide / hope / manage + to · let / make somebody + asosiy fe’l · predlog + -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e16", kind: "fix", instr: FIX,
          sentence: "Although the heavy rain, the match continued.", at: 0, answer: ["Despite"],
          hint: { en: "although needs a subject and a verb; here there is only a noun phrase.", ru: "после although нужны подлежащее и сказуемое; здесь только именная группа.", uz: "although dan keyin ega va kesim kerak; bu yerda esa faqat ot birikmasi bor." },
          why: { en: "Despite the heavy rain, the match continued. Use despite / in spite of + noun, but although + subject + verb (although it was raining). Never write despite of.", ru: "Despite the heavy rain, the match continued. despite / in spite of + существительное, а although + подлежащее + сказуемое (although it was raining). И никогда не пишите despite of.", uz: "Despite the heavy rain, the match continued. despite / in spite of + ot, although esa + ega + kesim (although it was raining). Hech qachon despite of deb yozmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e17", kind: "fix", instr: FIX,
          sentence: "Aziz said me that he had forgotten his notebook.", at: 1, answer: ["told"],
          hint: { en: "Which reporting verb takes a person straight after it?", ru: "Какой глагол речи берёт человека сразу после себя?", uz: "Qaysi nutq fe’li o‘zidan keyin darhol shaxsni oladi?" },
          why: { en: "Aziz told me that he had forgotten his notebook. tell somebody something, but say something to somebody.", ru: "Aziz told me that he had forgotten his notebook. tell somebody something, но say something to somebody.", uz: "Aziz told me that he had forgotten his notebook. tell somebody something, lekin say something to somebody." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e18", kind: "order", instr: ORDER,
          words: ["She", "went", "to", "London", "to", "improve", "her", "English."],
          tr: { ru: "Она поехала в Лондон, чтобы улучшить свой английский.", uz: "U ingliz tilini yaxshilash uchun Londonga bordi." },
          hint: { en: "The purpose comes after the main action.", ru: "Цель идёт после основного действия.", uz: "Maqsad asosiy harakatdan keyin keladi." },
          why: { en: "She went to London to improve her English. to + base verb answers the question «why?».", ru: "She went to London to improve her English. to + начальная форма отвечает на вопрос «зачем?».", uz: "She went to London to improve her English. to + asosiy fe’l «nima uchun?» savoliga javob beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e19", kind: "order", instr: ORDER,
          words: ["Although", "it", "was", "raining,", "we", "walked", "to", "the", "museum."],
          tr: { ru: "Хотя шёл дождь, мы пошли в музей пешком.", uz: "Yomg‘ir yog‘ayotgan bo‘lsa-da, biz muzeyga piyoda bordik." },
          hint: { en: "Although + clause, then the main clause after the comma.", ru: "Although + придаточное, затем после запятой — главное предложение.", uz: "Although + ergash gap, verguldan keyin esa bosh gap." },
          why: { en: "Although it was raining, we walked to the museum. Although is followed by a subject and a verb, not by a noun.", ru: "Although it was raining, we walked to the museum. После although идут подлежащее и сказуемое, а не существительное.", uz: "Although it was raining, we walked to the museum. Although dan keyin ot emas, ega va kesim keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-review-e20", kind: "dict", instr: DICT,
          say: "I have been learning English for three years and I have just passed my exam.",
          answer: ["I have been learning English for three years and I have just passed my exam.", "I've been learning English for three years and I've just passed my exam."],
          hint: { en: "Two perfect forms: one continuous, one simple.", ru: "Две перфектные формы: одна длительная, одна простая.", uz: "Ikkita perfekt shakl: biri davomli, biri oddiy." },
          why: { en: "have been learning for three years (how long) + have just passed (news). Both connect the past with now.", ru: "have been learning for three years (как долго) + have just passed (новость). Обе формы связывают прошлое с настоящим.", uz: "have been learning for three years (qancha vaqt) + have just passed (yangilik). Ikkalasi ham o‘tmishni hozir bilan bog‘laydi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Say these six sentences aloud. Each one uses a different B1 structure — stress the grammar word in the middle of the sentence.",
          ru: "Произнесите эти шесть предложений вслух. В каждом — своя грамматическая конструкция уровня B1; выделяйте голосом грамматическое слово в середине предложения.",
          uz: "Bu oltita gapni ovoz chiqarib ayting. Har birida B1 darajasining boshqa konstruksiyasi bor — gap o‘rtasidagi grammatik so‘zni ohang bilan ajrating.",
        },
        lines: [
          { voice: "f", text: "I have been learning English since I was twelve.", tr: { ru: "Я учу английский с двенадцати лет.", uz: "Men o‘n ikki yoshimdan beri ingliz tilini o‘rganaman." } },
          { voice: "m", text: "When I arrived, everybody had already gone home.", tr: { ru: "Когда я пришёл, все уже ушли домой.", uz: "Men kelganimda, hamma allaqachon uyiga ketgan edi." } },
          { voice: "f2", text: "If I lived in London, I would speak English every day.", tr: { ru: "Если бы я жил в Лондоне, я бы говорил по-английски каждый день.", uz: "Londonda yashaganimda, har kuni ingliz tilida gapirardim." } },
          { voice: "m2", text: "This mosque was built more than five hundred years ago.", tr: { ru: "Эта мечеть была построена более пятисот лет назад.", uz: "Bu masjid besh yuz yildan ko‘proq vaqt oldin qurilgan." } },
          { voice: "f", text: "She told me that she would call me after the lesson.", tr: { ru: "Она сказала мне, что позвонит после урока.", uz: "U menga darsdan keyin qo‘ng‘iroq qilishini aytdi." } },
          { voice: "m", text: "Although the exam was difficult, I managed to pass it.", tr: { ru: "Хотя экзамен был трудным, мне удалось его сдать.", uz: "Imtihon qiyin bo‘lsa-da, uni topshira oldim." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write about your year of learning English (120–150 words). Use at least six different B1 structures and underline them: a present perfect, a past perfect, used to or be used to, a second conditional or a wish, a passive, reported speech, a relative clause, although or despite, and a purpose clause.",
          ru: "Напишите о своём годе изучения английского (120–150 слов). Используйте не меньше шести разных конструкций уровня B1 и подчеркните их: Present Perfect, Past Perfect, used to или be used to, второй тип условного или wish, пассив, косвенную речь, относительное придаточное, although или despite и придаточное цели.",
          uz: "Ingliz tilini o‘rgangan yilingiz haqida yozing (120–150 so‘z). B1 darajasining kamida oltita turli konstruksiyasidan foydalaning va ularni tagiga chizing: Present Perfect, Past Perfect, used to yoki be used to, ikkinchi tur shart gap yoki wish, majhul nisbat, o‘zlashtirma gap, nisbiy ergash gap, although yoki despite va maqsad ergash gapi.",
        },
        tips: [
          { en: "Start with the present perfect: I have been studying English for…", ru: "Начните с Present Perfect: I have been studying English for…", uz: "Present Perfect bilan boshlang: I have been studying English for…" },
          { en: "Add one sentence with although or despite — it instantly makes your writing sound B1.", ru: "Добавьте предложение с although или despite — текст сразу зазвучит на уровне B1.", uz: "although yoki despite bilan bitta gap qo‘shing — matn darhol B1 darajasida eshitiladi." },
          { en: "Finish with a purpose clause: I am starting B2 so that I can…", ru: "Закончите придаточным цели: I am starting B2 so that I can…", uz: "Maqsad ergash gapi bilan yakunlang: I am starting B2 so that I can…" },
        ],
        model: "I have been learning English seriously for about a year. Before that I used to think that grammar was a wall that nobody could climb. When I started this level, I had already forgotten most of the irregular verbs, so the first month was hard. My teacher told me that I should read one short article every day, and I am now used to reading in English before I go to sleep. The exercise that helped me most was dictation, because it was corrected immediately. Although I still make mistakes with articles, I can understand films without subtitles. If I had more free time, I would also join a speaking club. Next month I am starting the B2 course so that I can apply to a university abroad.",
        modelTr: {
          ru: "Я серьёзно учу английский уже около года. До этого я считал, что грамматика — это стена, на которую никто не может забраться. Когда я начал этот уровень, я уже забыл большинство неправильных глаголов, поэтому первый месяц был трудным. Преподаватель сказал мне, что надо каждый день читать по одной короткой статье, и теперь я привык читать по-английски перед сном. Больше всего мне помогли диктанты, потому что их сразу проверяли. Хотя я всё ещё ошибаюсь в артиклях, я понимаю фильмы без субтитров. Если бы у меня было больше свободного времени, я бы ещё записался в разговорный клуб. В следующем месяце я начинаю курс B2, чтобы подать документы в зарубежный университет.",
          uz: "Men ingliz tilini bir yilcha vaqtdan beri jiddiy o‘rganyapman. Undan oldin grammatikani hech kim chiqa olmaydigan devor deb o‘ylardim. Bu darajani boshlaganimda, noto‘g‘ri fe’llarning ko‘pini allaqachon unutgan edim, shuning uchun birinchi oy og‘ir kechdi. O‘qituvchim menga har kuni bitta qisqa maqola o‘qishim kerakligini aytdi va endi uxlashdan oldin ingliz tilida o‘qishga ko‘nikib qoldim. Menga eng ko‘p yordam bergan mashq — diktant, chunki u darhol tekshirilardi. Artikllarda hamon xato qilsam-da, filmlarni subtitrlarsiz tushunaman. Bo‘sh vaqtim ko‘proq bo‘lganda, suhbat klubiga ham yozilardim. Kelgusi oy chet el universitetiga hujjat topshirishim uchun B2 kursini boshlayman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-review-q1", kind: "mc", instr: CHOOSE,
        prompt: "Choose the correct sentence.",
        options: ["If I were rich, I would travel around the world.", "If I would be rich, I would travel around the world.", "If I am rich, I would travel around the world."], answer: 0,
        hint: { en: "The if-part of the second conditional uses a past form.", ru: "В части с if второго типа — прошедшая форма.", uz: "Ikkinchi turdagi if qismida o‘tgan zamon shakli bo‘ladi." },
        why: { en: "If + past simple, would + base verb. would never goes inside the if-clause.", ru: "If + Past Simple, would + начальная форма. would никогда не ставится внутри придаточного с if.", uz: "If + Past Simple, would + asosiy fe’l. would hech qachon if ergash gapi ichiga qo‘yilmaydi." },
      },
      {
        id: "b1-review-q2", kind: "fill", instr: FILL_VERB,
        prompt: "My bicycle ___ (steal) last night, and I have not found it yet.",
        answer: ["was stolen"],
        hint: { en: "We do not know who did it.", ru: "Мы не знаем, кто это сделал.", uz: "Buni kim qilganini bilmaymiz." },
        why: { en: "was stolen: past passive = was + past participle. steal – stole – stolen.", ru: "was stolen: пассив в прошедшем = was + причастие. steal – stole – stolen.", uz: "was stolen: o‘tgan zamon majhuli = was + sifatdosh. steal – stole – stolen." },
      },
      {
        id: "b1-review-q3", kind: "fix", instr: FIX,
        sentence: "Madina said me that she had passed the exam.", at: 1, answer: ["told"],
        hint: { en: "say or tell before a person?", ru: "say или tell перед человеком?", uz: "Shaxsdan oldin say yoki tell?" },
        why: { en: "Madina told me that she had passed the exam. tell + person; say + (to) person.", ru: "Madina told me that she had passed the exam. tell + человек; say + (to) человек.", uz: "Madina told me that she had passed the exam. tell + shaxs; say + (to) shaxs." },
      },
      {
        id: "b1-review-q4", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct?",
        options: ["I'm used to getting up at five.", "I enjoy to read before bed.", "Despite the noise, I slept well.", "She managed to finish the report.", "Although of the rain, we went out."], answer: [0, 2, 3],
        hint: { en: "Check the pattern after each word: used to, enjoy, despite, manage, although.", ru: "Проверьте модель после каждого слова: used to, enjoy, despite, manage, although.", uz: "Har bir so‘zdan keyingi modelni tekshiring: used to, enjoy, despite, manage, although." },
        why: { en: "enjoy + -ing (enjoy reading) and although + a clause (although it was raining). The other three are correct as they stand.", ru: "enjoy + -ing (enjoy reading) и although + предложение (although it was raining). Остальные три верны.", uz: "enjoy + -ing (enjoy reading) va although + gap (although it was raining). Qolgan uchtasi to‘g‘ri." },
      },
      {
        id: "b1-review-q5", kind: "order", instr: ORDER,
        words: ["I", "have", "never", "been", "to", "Khiva,", "but", "my", "sister", "has."],
        tr: { ru: "Я никогда не был в Хиве, а моя сестра была.", uz: "Men hech qachon Xivada bo‘lmaganman, lekin singlim bo‘lgan." },
        hint: { en: "never goes between have and the past participle.", ru: "never стоит между have и причастием.", uz: "never have bilan sifatdosh orasida turadi." },
        why: { en: "I have never been to Khiva, but my sister has. The short answer has avoids repeating been to Khiva.", ru: "I have never been to Khiva, but my sister has. Краткий ответ has позволяет не повторять been to Khiva.", uz: "I have never been to Khiva, but my sister has. Qisqa javob has been to Khiva ni takrorlamaslikka imkon beradi." },
      },
    ],
  },
];
