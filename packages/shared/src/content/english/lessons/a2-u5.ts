/* English Academy · unit a2-u5 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a2-comp", level: "a2", unit: "a2-u5", title: "Comparatives",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to compare two people, places or things with -er and more … than, spell comparatives correctly and use better, worse and further.",
      ru: "Вы сможете сравнивать двух людей, два места или предмета с помощью -er и more … than, правильно писать сравнительные формы и использовать better, worse и further.",
      uz: "Siz -er va more … than yordamida ikki kishi, ikki joy yoki ikki narsani taqqoslay olasiz, qiyosiy darajani to‘g‘ri yoza olasiz hamda better, worse va further so‘zlarini ishlata olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Short adjectives: -er + than", ru: "Короткие прилагательные: -er + than", uz: "Qisqa sifatlar: -er + than" },
        body: {
          en: "To compare two things, we use the comparative form of the adjective + than. Short adjectives (one syllable, and two-syllable adjectives ending in -y) add -er: tall → taller, cheap → cheaper, easy → easier. Than links the two things: Tashkent is bigger than Samarkand.",
          ru: "Чтобы сравнить два предмета, используют сравнительную степень прилагательного + than (чем). Короткие прилагательные (односложные и двусложные на -y) получают окончание -er: tall → taller, cheap → cheaper, easy → easier. Than соединяет то, что сравниваем: Tashkent is bigger than Samarkand — Ташкент больше, чем Самарканд.",
          uz: "Ikki narsani taqqoslash uchun sifatning qiyosiy darajasi + than ishlatiladi. O‘zbek tilida biz -roq va -dan qo‘shimchalarini ishlatamiz: Toshkent Samarqanddan kattaroq. Ingliz tilida esa qisqa sifatlarga (bir bo‘g‘inli va -y bilan tugaydigan ikki bo‘g‘inli sifatlarga) -er qo‘shiladi: tall → taller, cheap → cheaper, easy → easier. O‘zbekcha -dan o‘rniga than keladi: Tashkent is bigger than Samarkand.",
        },
        rules: [
          { en: "Most short adjectives: + -er: tall → taller, old → older, fast → faster.", ru: "Большинство коротких прилагательных: + -er: tall → taller, old → older, fast → faster.", uz: "Ko‘pchilik qisqa sifatlar: + -er: tall → taller, old → older, fast → faster." },
          { en: "Ending in -e: + -r: nice → nicer, large → larger.", ru: "На -e: + -r: nice → nicer, large → larger.", uz: "-e bilan tugasa: + -r: nice → nicer, large → larger." },
          { en: "One vowel + one consonant at the end: double the consonant: big → bigger, hot → hotter, thin → thinner.", ru: "Одна гласная + одна согласная в конце: согласная удваивается: big → bigger, hot → hotter, thin → thinner.", uz: "Oxirida bitta unli + bitta undosh bo‘lsa, undosh ikkilanadi: big → bigger, hot → hotter, thin → thinner." },
          { en: "Consonant + -y: y → -ier: easy → easier, busy → busier, happy → happier.", ru: "Согласная + -y: y → -ier: easy → easier, busy → busier, happy → happier.", uz: "Undosh + -y: y → -ier: easy → easier, busy → busier, happy → happier." },
        ],
        pattern: "A + is + adjective-er + than + B",
      },
      {
        t: "explain",
        head: { en: "Long adjectives and irregular forms", ru: "Длинные прилагательные и исключения", uz: "Uzun sifatlar va istisnolar" },
        body: {
          en: "Longer adjectives (two or more syllables, not ending in -y) do not take -er. We put more in front: expensive → more expensive, interesting → more interesting. Three very common adjectives are irregular: good → better, bad → worse, far → further (also farther). Use -er OR more, never both: more better is wrong.",
          ru: "Длинные прилагательные (из двух и более слогов, не на -y) не получают -er. Перед ними ставится more: expensive → more expensive, interesting → more interesting. Три очень частых прилагательных — исключения: good → better, bad → worse, far → further (также farther). Используйте ИЛИ -er, ИЛИ more, но не оба сразу: more better — ошибка (как «более лучше» по-русски).",
          uz: "Uzun sifatlar (ikki va undan ortiq bo‘g‘inli, -y bilan tugamaydigan) -er olmaydi. Ularning oldiga more qo‘yiladi: expensive → more expensive, interesting → more interesting. Juda ko‘p ishlatiladigan uchta sifat istisno: good → better, bad → worse, far → further (farther ham bo‘ladi). -er YOKI more ishlatiladi, ikkalasi birga emas: more better — xato.",
        },
        rules: [
          { en: "Long adjectives: more + adjective: more expensive, more comfortable, more modern.", ru: "Длинные прилагательные: more + прилагательное: more expensive, more comfortable, more modern.", uz: "Uzun sifatlar: more + sifat: more expensive, more comfortable, more modern." },
          { en: "Irregular: good → better · bad → worse · far → further / farther.", ru: "Исключения: good → better · bad → worse · far → further / farther.", uz: "Istisnolar: good → better · bad → worse · far → further / farther." },
          { en: "Never -er and more together: NOT more bigger, NOT more better.", ru: "Никогда не -er и more вместе: НЕ more bigger, НЕ more better.", uz: "Hech qachon -er va more birga emas: more bigger — XATO, more better — XATO." },
        ],
        pattern: "more + long adjective + than · good → better · bad → worse · far → further",
      },
      {
        t: "explain",
        head: { en: "than me, much bigger, a bit cheaper", ru: "than me, much bigger, a bit cheaper", uz: "than me, much bigger, a bit cheaper" },
        body: {
          en: "After than we use an object pronoun (me, him, her, us, them) or a pronoun + verb: She is taller than me. = She is taller than I am. To say how big the difference is, put much / a lot (big difference) or a bit / a little (small difference) before the comparative. Do not use very with comparatives.",
          ru: "После than ставится объектное местоимение (me, him, her, us, them) или местоимение + глагол: She is taller than me. = She is taller than I am. Чтобы показать, насколько велика разница, перед сравнительной степенью ставят much / a lot (намного) или a bit / a little (немного). Very со сравнительной степенью не используется: НЕ very bigger.",
          uz: "than dan keyin obyekt olmoshi (me, him, her, us, them) yoki olmosh + fe’l keladi: She is taller than me. = She is taller than I am. Farq qanchalik katta ekanini aytish uchun qiyosiy darajadan oldin much / a lot (ancha, ko‘p) yoki a bit / a little (biroz) qo‘yiladi. Very qiyosiy daraja bilan ishlatilmaydi: very bigger — XATO.",
        },
        rules: [
          { en: "than + me / him / her / us / them: He runs faster than her.", ru: "than + me / him / her / us / them: He runs faster than her.", uz: "than + me / him / her / us / them: He runs faster than her." },
          { en: "Big difference: much / a lot + comparative: much bigger, a lot more expensive.", ru: "Большая разница: much / a lot + сравнительная степень: much bigger, a lot more expensive.", uz: "Katta farq: much / a lot + qiyosiy daraja: much bigger, a lot more expensive." },
          { en: "Small difference: a bit / a little + comparative: a bit cheaper, a little older.", ru: "Небольшая разница: a bit / a little + сравнительная степень: a bit cheaper, a little older.", uz: "Kichik farq: a bit / a little + qiyosiy daraja: a bit cheaper, a little older." },
          { en: "Don't forget the -er form: NOT Tashkent is big than Khiva. In Uzbek the adjective can stay the same (Xivadan katta), in English it cannot.", ru: "Не забывайте форму на -er: НЕ Tashkent is big than Khiva.", uz: "-er shaklini unutmang: Tashkent is big than Khiva — XATO. O‘zbekchada “Xivadan katta” deyish mumkin, inglizchada esa sifat albatta o‘zgaradi: bigger than." },
        ],
        pattern: "much / a lot / a bit / a little + comparative",
      },
      {
        t: "examples",
        items: [
          { en: "Tashkent is bigger than Samarkand.", tr: { ru: "Ташкент больше Самарканда.", uz: "Toshkent Samarqanddan kattaroq." }, hl: "bigger than" },
          {
            en: "My brother is taller than me.", tr: { ru: "Мой брат выше меня.", uz: "Akam mendan bo‘yliroq." }, hl: "taller than me",
            note: { en: "than me = than I am. Both are correct; than me is more common in speech.", ru: "than me = than I am. Оба варианта правильные; в разговоре чаще than me.", uz: "than me = than I am. Ikkalasi ham to‘g‘ri; og‘zaki nutqda than me ko‘proq ishlatiladi." },
          },
          { en: "Today's lesson is easier than yesterday's.", tr: { ru: "Сегодняшний урок легче вчерашнего.", uz: "Bugungi dars kechagisidan osonroq." }, hl: "easier" },
          { en: "The metro is faster than the bus.", tr: { ru: "Метро быстрее автобуса.", uz: "Metro avtobusdan tezroq." }, hl: "faster than" },
          { en: "Moscow is more expensive than Tashkent.", tr: { ru: "Москва дороже Ташкента.", uz: "Moskva Toshkentdan qimmatroq." }, hl: "more expensive" },
          { en: "Your new phone is better than my old one.", tr: { ru: "Твой новый телефон лучше моего старого.", uz: "Sening yangi telefoning mening eski telefonimdan yaxshiroq." }, hl: "better" },
          { en: "The weather today is worse than yesterday.", tr: { ru: "Погода сегодня хуже, чем вчера.", uz: "Bugun havo kechagidan yomonroq." }, hl: "worse" },
          { en: "Bukhara is further from Tashkent than Samarkand.", tr: { ru: "Бухара дальше от Ташкента, чем Самарканд.", uz: "Buxoro Toshkentdan Samarqandga qaraganda uzoqroq." }, hl: "further" },
          {
            en: "London is much bigger than Bukhara.", tr: { ru: "Лондон намного больше Бухары.", uz: "London Buxorodan ancha katta." }, hl: "much bigger",
            note: { en: "much = a big difference. Not very bigger.", ru: "much = большая разница. Не very bigger.", uz: "much = katta farq. very bigger deyilmaydi." },
          },
          { en: "This bag is a bit cheaper than that one.", tr: { ru: "Эта сумка немного дешевле той.", uz: "Bu sumka anavi sumkadan biroz arzonroq." }, hl: "a bit cheaper" },
          { en: "Dilnoza is more careful than her sister.", tr: { ru: "Дильноза аккуратнее своей сестры.", uz: "Dilnoza singlisidan ehtiyotkorroq." }, hl: "more careful" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "cheap", ipa: "/tʃiːp/", pos: "adjective", def: { en: "costing little money", ru: "стоящий мало денег", uz: "kam pul turadigan" }, tr: { ru: "дешёвый", uz: "arzon" }, ex: "Fruit is cheaper in summer.", exTr: { ru: "Летом фрукты дешевле.", uz: "Yozda mevalar arzonroq." } },
          { w: "expensive", ipa: "/ɪkˈspen.sɪv/", pos: "adjective", def: { en: "costing a lot of money", ru: "стоящий много денег", uz: "ko‘p pul turadigan" }, tr: { ru: "дорогой", uz: "qimmat" }, ex: "A taxi is more expensive than the metro.", exTr: { ru: "Такси дороже метро.", uz: "Taksi metrodan qimmatroq." } },
          { w: "modern", ipa: "/ˈmɒd.ən/", pos: "adjective", def: { en: "new, of our time", ru: "новый, современный", uz: "yangi, hozirgi zamonga oid" }, tr: { ru: "современный", uz: "zamonaviy" }, ex: "The new airport is more modern than the old one.", exTr: { ru: "Новый аэропорт современнее старого.", uz: "Yangi aeroport eskisidan zamonaviyroq." } },
          { w: "comfortable", ipa: "/ˈkʌmf.tə.bəl/", pos: "adjective", def: { en: "nice to sit in, wear or use; not hard or tight", ru: "удобный, в котором приятно сидеть, носить и т. д.", uz: "o‘tirish, kiyish yoki ishlatish yoqimli bo‘lgan" }, tr: { ru: "удобный", uz: "qulay" }, ex: "This chair is more comfortable than the sofa.", exTr: { ru: "Это кресло удобнее дивана.", uz: "Bu stul divandan qulayroq." } },
          { w: "heavy", ipa: "/ˈhev.i/", pos: "adjective", def: { en: "weighing a lot; hard to carry", ru: "много весящий; трудно нести", uz: "og‘irligi ko‘p; ko‘tarish qiyin" }, tr: { ru: "тяжёлый", uz: "og‘ir" }, ex: "My bag is heavier than yours.", exTr: { ru: "Моя сумка тяжелее твоей.", uz: "Mening sumkam seningkidan og‘irroq." } },
          { w: "quiet", ipa: "/ˈkwaɪ.ət/", pos: "adjective", def: { en: "with little noise", ru: "с небольшим шумом", uz: "shovqini kam" }, tr: { ru: "тихий", uz: "tinch, sokin" }, ex: "The library is quieter than the café.", exTr: { ru: "В библиотеке тише, чем в кафе.", uz: "Kutubxona kafedan sokinroq." } },
          { w: "dangerous", ipa: "/ˈdeɪn.dʒər.əs/", pos: "adjective", def: { en: "that can hurt you", ru: "который может навредить", uz: "zarar yetkazishi mumkin bo‘lgan" }, tr: { ru: "опасный", uz: "xavfli" }, ex: "Riding a motorbike is more dangerous than riding a bike.", exTr: { ru: "Ездить на мотоцикле опаснее, чем на велосипеде.", uz: "Mototsikl haydash velosiped haydashdan xavfliroq." } },
          { w: "healthy", ipa: "/ˈhel.θi/", pos: "adjective", def: { en: "good for your body", ru: "полезный для здоровья", uz: "sog‘liq uchun foydali" }, tr: { ru: "здоровый, полезный", uz: "sog‘lom, foydali" }, ex: "Green tea is healthier than cola.", exTr: { ru: "Зелёный чай полезнее колы.", uz: "Ko‘k choy koladan foydaliroq." } },
          { w: "far", ipa: "/fɑː/", pos: "adjective", def: { en: "a long way away (far → further)", ru: "далёкий, на большом расстоянии (far → further)", uz: "uzoq masofada (far → further)" }, tr: { ru: "далёкий, далеко", uz: "uzoq" }, ex: "My school is further from my home than the park.", exTr: { ru: "Моя школа дальше от дома, чем парк.", uz: "Maktabim uyimdan parkka qaraganda uzoqroq." } },
          { w: "than", ipa: "/ðən/", pos: "conjunction", def: { en: "the word after a comparative: bigger than", ru: "слово после сравнительной степени: «чем»", uz: "qiyosiy darajadan keyingi so‘z, o‘zbekcha -dan qo‘shimchasiga to‘g‘ri keladi" }, tr: { ru: "чем", uz: "-dan, ...ga qaraganda" }, ex: "Anna is older than Tom.", exTr: { ru: "Анна старше Тома.", uz: "Anna Tomdan kattaroq." } },
          { w: "difference", ipa: "/ˈdɪf.ər.əns/", pos: "noun", def: { en: "the way two things are not the same", ru: "то, чем две вещи отличаются", uz: "ikki narsaning bir-biridan farq qiladigan jihati" }, tr: { ru: "разница", uz: "farq" }, ex: "There is a big difference between the two phones.", exTr: { ru: "Между этими двумя телефонами большая разница.", uz: "Bu ikki telefon o‘rtasida katta farq bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Which phone do you want, Aziz? The black one or the white one?", tr: { ru: "Какой телефон ты хочешь, Азиз? Чёрный или белый?", uz: "Qaysi telefonni xohlaysan, Aziz? Qorasinimi yoki oqinimi?" } },
          { who: "Aziz", voice: "m", text: "The white one is cheaper, but the black one is much better.", tr: { ru: "Белый дешевле, но чёрный намного лучше.", uz: "Oqi arzonroq, lekin qorasi ancha yaxshiroq." } },
          { who: "Olga", voice: "f", text: "Is the camera better too?", tr: { ru: "Камера тоже лучше?", uz: "Kamerasi ham yaxshiroqmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, and the screen is bigger. But it's a lot more expensive.", tr: { ru: "Да, и экран больше. Но он намного дороже.", uz: "Ha, ekrani ham kattaroq. Lekin u ancha qimmatroq." } },
          { who: "Olga", voice: "f", text: "How much more expensive?", tr: { ru: "Насколько дороже?", uz: "Qanchaga qimmatroq?" } },
          { who: "Aziz", voice: "m", text: "Two hundred dollars. Hmm… maybe the white one is a better idea.", tr: { ru: "На двести долларов. Хм… может, белый — идея получше.", uz: "Ikki yuz dollarga. Hmm… balki oqini olganim yaxshiroqdir." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My phone is more better than yours.", right: "My phone is better than yours.",
            why: { en: "better is already a comparative. Never put more before it.", ru: "better уже сравнительная степень. more перед ним не нужно — как «более лучше» по-русски.", uz: "better allaqachon qiyosiy daraja. Uning oldiga more qo‘yilmaydi." },
          },
          {
            wrong: "Samarkand is older that Tashkent.", right: "Samarkand is older than Tashkent.",
            why: { en: "After a comparative we use than, not that. They sound similar, so listen carefully.", ru: "После сравнительной степени — than, а не that. Они похожи по звучанию, будьте внимательны.", uz: "Qiyosiy darajadan keyin that emas, than keladi. Ular bir-biriga o‘xshab eshitiladi, ehtiyot bo‘ling." },
          },
          {
            wrong: "Tashkent is big than Andijan.", right: "Tashkent is bigger than Andijan.",
            why: { en: "The adjective must change: big → bigger. In Uzbek (Andijondan katta) the adjective can stay the same, but not in English.", ru: "Прилагательное обязательно меняется: big → bigger.", uz: "Sifat albatta o‘zgaradi: big → bigger. O‘zbekchada “Andijondan katta” deyish mumkin, lekin inglizchada -er shart." },
          },
          {
            wrong: "Today is very colder than yesterday.", right: "Today is much colder than yesterday.",
            why: { en: "Use much or a lot before a comparative, not very.", ru: "Перед сравнительной степенью ставится much или a lot, а не very.", uz: "Qiyosiy darajadan oldin very emas, much yoki a lot qo‘yiladi." },
          },
          {
            wrong: "My sister is more tall than me.", right: "My sister is taller than me.",
            why: { en: "tall is a short adjective, so it takes -er, not more.", ru: "tall — короткое прилагательное, поэтому -er, а не more.", uz: "tall — qisqa sifat, shuning uchun more emas, -er qo‘shiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e1", kind: "mc", instr: CHOOSE,
          prompt: "Tashkent is ___ than Khiva.",
          options: ["big", "bigger", "more big"], answer: 1,
          wrong: {
            0: { en: "With than, the adjective must change: big → bigger.", ru: "С than прилагательное меняется: big → bigger.", uz: "than bilan sifat o‘zgaradi: big → bigger." },
            2: { en: "big is short, so it takes -er, not more.", ru: "big — короткое, поэтому -er, а не more.", uz: "big — qisqa sifat, shuning uchun more emas, -er." },
          },
          hint: { en: "Short adjective + -er. Remember the spelling.", ru: "Короткое прилагательное + -er. Помните про написание.", uz: "Qisqa sifat + -er. Imloni eslang." },
          why: { en: "big → bigger (double g): Tashkent is bigger than Khiva.", ru: "big → bigger (удвоение g): Tashkent is bigger than Khiva.", uz: "big → bigger (g ikkilanadi): Tashkent is bigger than Khiva." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e2", kind: "match",
          instr: { en: "Match the adjective with its comparative.", ru: "Соедините прилагательное с его сравнительной степенью.", uz: "Sifatni uning qiyosiy darajasi bilan moslang." },
          pairs: [
            { en: "good", m: { en: "better", ru: "better (лучше)", uz: "better (yaxshiroq)" } },
            { en: "bad", m: { en: "worse", ru: "worse (хуже)", uz: "worse (yomonroq)" } },
            { en: "far", m: { en: "further", ru: "further (дальше)", uz: "further (uzoqroq)" } },
            { en: "easy", m: { en: "easier", ru: "easier (легче)", uz: "easier (osonroq)" } },
            { en: "expensive", m: { en: "more expensive", ru: "more expensive (дороже)", uz: "more expensive (qimmatroq)" } },
          ],
          hint: { en: "Three of them are irregular.", ru: "Три из них — исключения.", uz: "Ulardan uchtasi istisno." },
          why: { en: "good → better, bad → worse, far → further are irregular. easy → easier (y → ier). expensive is long → more expensive.", ru: "good → better, bad → worse, far → further — исключения. easy → easier (y → ier). expensive длинное → more expensive.", uz: "good → better, bad → worse, far → further — istisnolar. easy → easier (y → ier). expensive uzun → more expensive." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e3", kind: "fill",
          instr: { en: "Write the comparative of the adjective in brackets.", ru: "Напишите сравнительную степень прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy darajasini yozing." },
          prompt: "This test is ___ than the last one. (easy)",
          answer: ["easier"],
          tr: { ru: "Этот тест легче предыдущего.", uz: "Bu test oldingisidan osonroq." },
          hint: { en: "Consonant + y → ier.", ru: "Согласная + y → ier.", uz: "Undosh + y → ier." },
          why: { en: "easy ends in consonant + y, so y changes to i: easier.", ru: "easy заканчивается на согласную + y, поэтому y меняется на i: easier.", uz: "easy undosh + y bilan tugaydi, shuning uchun y i ga aylanadi: easier." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e4", kind: "fill",
          instr: { en: "Write the comparative of the adjective in brackets.", ru: "Напишите сравнительную степень прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy darajasini yozing." },
          prompt: "In Tashkent, July is ___ than May. (hot)",
          answer: ["hotter"],
          tr: { ru: "В Ташкенте июль жарче мая.", uz: "Toshkentda iyul maydan issiqroq." },
          hint: { en: "One vowel + one consonant: double it.", ru: "Одна гласная + одна согласная: удвойте согласную.", uz: "Bitta unli + bitta undosh: undoshni ikkilang." },
          why: { en: "hot ends in o + t, so we double the t: hotter.", ru: "hot заканчивается на o + t, поэтому t удваивается: hotter.", uz: "hot o + t bilan tugaydi, shuning uchun t ikkilanadi: hotter." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e5", kind: "fill",
          instr: { en: "Write the comparative of the adjective in brackets.", ru: "Напишите сравнительную степень прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy darajasini yozing." },
          prompt: "A sofa is ___ than a wooden chair. (comfortable)",
          answer: ["more comfortable"],
          tr: { ru: "Диван удобнее деревянного стула.", uz: "Divan yog‘och stuldan qulayroq." },
          hint: { en: "A long adjective. Two words.", ru: "Длинное прилагательное. Два слова.", uz: "Uzun sifat. Ikki so‘z." },
          why: { en: "comfortable has three syllables, so we use more: more comfortable.", ru: "В comfortable три слога, поэтому нужно more: more comfortable.", uz: "comfortable uch bo‘g‘inli, shuning uchun more ishlatiladi: more comfortable." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e6", kind: "mc", instr: CHOOSE,
          prompt: "Aziz is 16 and Madina is 14. Madina is ___ Aziz.",
          options: ["older than", "younger than", "younger that", "more young than"], answer: 1,
          wrong: {
            0: { en: "Madina is 14 — she has fewer years.", ru: "Мадине 14 — она младше.", uz: "Madina 14 yoshda — u kichikroq." },
            2: { en: "After a comparative use than, not that.", ru: "После сравнительной степени — than, а не that.", uz: "Qiyosiy darajadan keyin that emas, than keladi." },
            3: { en: "young is short: younger, not more young.", ru: "young — короткое: younger, а не more young.", uz: "young — qisqa sifat: more young emas, younger." },
          },
          hint: { en: "Who has fewer years? Then: -er + than.", ru: "У кого меньше лет? Затем: -er + than.", uz: "Kimning yoshi kichik? Keyin: -er + than." },
          why: { en: "Madina is two years younger: Madina is younger than Aziz.", ru: "Мадина на два года младше: Madina is younger than Aziz.", uz: "Madina ikki yosh kichik: Madina is younger than Aziz." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e7", kind: "fix", instr: FIX,
          sentence: "This film is more better than the book.", at: 3, answer: ["much", "far", "even"],
          hint: { en: "better is already a comparative. Which word can make a big difference stronger?", ru: "better уже сравнительная степень. Какое слово может усилить разницу?", uz: "better allaqachon qiyosiy daraja. Qaysi so‘z farqni kuchaytiradi?" },
          why: { en: "more + better is wrong. Replace more with much: This film is much better than the book.", ru: "more + better — ошибка. Замените more на much: This film is much better than the book.", uz: "more + better — xato. more ni much bilan almashtiring: This film is much better than the book." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e8", kind: "fix", instr: FIX,
          sentence: "Samarkand is older that Tashkent.", at: 3, answer: ["than"],
          hint: { en: "Look at the word after older.", ru: "Посмотрите на слово после older.", uz: "older dan keyingi so‘zga qarang." },
          why: { en: "After a comparative we need than: Samarkand is older than Tashkent.", ru: "После сравнительной степени нужно than: Samarkand is older than Tashkent.", uz: "Qiyosiy darajadan keyin than kerak: Samarkand is older than Tashkent." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e9", kind: "order", instr: ORDER,
          words: ["Timur", "runs", "faster", "than", "his", "friends."], extra: ["more"],
          tr: { ru: "Тимур бегает быстрее своих друзей.", uz: "Temur do‘stlaridan tezroq yuguradi." },
          hint: { en: "verb + comparative + than. One word is extra.", ru: "глагол + сравнительная степень + than. Одно слово лишнее.", uz: "fe’l + qiyosiy daraja + than. Bitta so‘z ortiqcha." },
          why: { en: "Timur runs faster than his friends. faster already has -er, so more is extra.", ru: "Timur runs faster than his friends. В faster уже есть -er, поэтому more лишнее.", uz: "Timur runs faster than his friends. faster da -er bor, shuning uchun more ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e10", kind: "order", instr: ORDER_Q,
          words: ["Which", "city", "is", "bigger,", "Tashkent", "or", "Bukhara?"],
          tr: { ru: "Какой город больше: Ташкент или Бухара?", uz: "Qaysi shahar kattaroq: Toshkentmi yoki Buxoromi?" },
          hint: { en: "Which + noun + is + comparative, A or B?", ru: "Which + существительное + is + сравнительная степень, A or B?", uz: "Which + ot + is + qiyosiy daraja, A or B?" },
          why: { en: "To ask someone to compare two things: Which city is bigger, Tashkent or Bukhara?", ru: "Чтобы попросить сравнить две вещи: Which city is bigger, Tashkent or Bukhara?", uz: "Ikki narsani taqqoslashni so‘rash uchun: Which city is bigger, Tashkent or Bukhara?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e11", kind: "mc", instr: CHOOSE,
          prompt: "Olga is taller than ___.",
          options: ["me", "my", "I'm"], answer: 0,
          wrong: {
            1: { en: "my needs a noun after it (my sister). Use an object pronoun.", ru: "После my нужно существительное (my sister). Используйте объектное местоимение.", uz: "my dan keyin ot kerak (my sister). Obyekt olmoshini ishlating." },
            2: { en: "A short form like I'm cannot end a sentence. You can say than I am, or than me.", ru: "Сокращение I'm не может стоять в конце предложения. Можно than I am или than me.", uz: "I'm kabi qisqa shakl gap oxirida kelmaydi. than I am yoki than me deyish mumkin." },
          },
          hint: { en: "than + object pronoun.", ru: "than + объектное местоимение.", uz: "than + obyekt olmoshi." },
          why: { en: "After than we usually use me, him, her, us, them: Olga is taller than me.", ru: "После than обычно ставятся me, him, her, us, them: Olga is taller than me.", uz: "than dan keyin odatda me, him, her, us, them keladi: Olga is taller than me." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "She is much older than her husband.",
            "This car is more cheaper than that one.",
            "The test was a bit easier than I thought.",
            "Tom is very taller than Aziz.",
            "My room is smaller than yours.",
          ], answer: [0, 2, 4],
          hint: { en: "Check for more + -er and very + comparative.", ru: "Проверьте: нет ли more + -er и very + сравнительной степени.", uz: "Tekshiring: more + -er yoki very + qiyosiy daraja yo‘qmi." },
          why: { en: "much older, a bit easier and smaller than are correct. more cheaper (use cheaper) and very taller (use much taller) are wrong.", ru: "much older, a bit easier и smaller than — правильно. more cheaper (нужно cheaper) и very taller (нужно much taller) — ошибки.", uz: "much older, a bit easier va smaller than — to‘g‘ri. more cheaper (cheaper bo‘lishi kerak) va very taller (much taller bo‘lishi kerak) — xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e13", kind: "listen", instr: LISTEN,
          say: "My new flat is bigger than my old flat, and it is nearer to the metro. But it is a lot more expensive.",
          prompt: "What is the problem with the new flat?",
          options: ["It is smaller.", "It is further from the metro.", "It costs more money."], answer: 2,
          wrong: {
            0: { en: "She says it is bigger.", ru: "Она говорит, что она больше.", uz: "U kattaroq deyapti." },
            1: { en: "She says it is nearer to the metro.", ru: "Она говорит, что она ближе к метро.", uz: "U metroga yaqinroq deyapti." },
          },
          hint: { en: "Listen for the word after But.", ru: "Слушайте, что идёт после But.", uz: "But dan keyingi qismga quloq soling." },
          why: { en: "“It is a lot more expensive” — it costs more money.", ru: "«It is a lot more expensive» — она намного дороже.", uz: "“It is a lot more expensive” — u ancha qimmatroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e14", kind: "dict", instr: DICT,
          say: "Your English is much better than mine.",
          answer: ["Your English is much better than mine.", "Your English is much better than mine"],
          hint: { en: "Seven words. Irregular comparative of good.", ru: "Семь слов. Неправильная сравнительная степень от good.", uz: "Yetti so‘z. good ning istisno qiyosiy darajasi." },
          why: { en: "much + better + than + mine (= my English).", ru: "much + better + than + mine (= мой английский).", uz: "much + better + than + mine (= mening ingliz tilim)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-comp-e15", kind: "fill",
          instr: { en: "Complete with the comparative of bad.", ru: "Дополните сравнительной степенью от bad.", uz: "bad sifatining qiyosiy darajasi bilan to‘ldiring." },
          prompt: "I got 3 in the first test and 2 in the second. The second result was ___.",
          answer: ["worse"],
          tr: { ru: "Я получил 3 за первый тест и 2 за второй. Второй результат был хуже.", uz: "Birinchi testdan 3, ikkinchisidan 2 oldim. Ikkinchi natija yomonroq edi." },
          hint: { en: "bad is irregular.", ru: "bad — исключение.", uz: "bad — istisno." },
          why: { en: "bad → worse (not badder, not more bad).", ru: "bad → worse (не badder и не more bad).", uz: "bad → worse (badder ham, more bad ham emas)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say each sentence about two people or places you know.",
          ru: "Послушайте и повторите. Затем скажите каждое предложение о двух людях или местах, которые вы знаете.",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingiz biladigan ikki kishi yoki ikki joy haqida ayting.",
        },
        lines: [
          { voice: "f", text: "My sister is two years older than me.", tr: { ru: "Моя сестра на два года старше меня.", uz: "Opam mendan ikki yosh katta." } },
          { voice: "m", text: "The metro is much faster than the bus.", tr: { ru: "Метро намного быстрее автобуса.", uz: "Metro avtobusdan ancha tezroq." } },
          { voice: "f2", text: "Samarkand is a bit hotter than Tashkent in summer.", tr: { ru: "Летом в Самарканде немного жарче, чем в Ташкенте.", uz: "Yozda Samarqand Toshkentdan biroz issiqroq." } },
          { voice: "m2", text: "My new phone is better, but it's more expensive.", tr: { ru: "Мой новый телефон лучше, но он дороже.", uz: "Yangi telefonim yaxshiroq, lekin u qimmatroq." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Compare yourself with a friend or someone in your family. Write 6–8 sentences. Use at least one -er form, one more … form, better or worse, and much or a bit.",
          ru: "Сравните себя с другом или членом семьи. Напишите 6–8 предложений. Используйте хотя бы одну форму на -er, одну с more, better или worse, а также much или a bit.",
          uz: "O‘zingizni do‘stingiz yoki oila a’zongiz bilan taqqoslang. 6–8 ta gap yozing. Kamida bitta -er shakli, bitta more … shakli, better yoki worse va much yoki a bit ishlating.",
        },
        tips: [
          { en: "Short adjective + -er; long adjective: more + adjective.", ru: "Короткое прилагательное + -er; длинное: more + прилагательное.", uz: "Qisqa sifat + -er; uzun sifat: more + sifat." },
          { en: "After than use me, him, her: He is taller than me.", ru: "После than — me, him, her: He is taller than me.", uz: "than dan keyin me, him, her: He is taller than me." },
          { en: "Check the spelling: bigger, easier, hotter.", ru: "Проверьте написание: bigger, easier, hotter.", uz: "Imloni tekshiring: bigger, easier, hotter." },
        ],
        model: "My brother Timur is three years older than me. He is much taller than me, and he is a bit stronger too. He is better at football, but I am better at maths. I think I am more careful than him, because he often loses his things. His room is bigger than my room, but my room is cleaner and more comfortable. We are different, but we are good friends.",
        modelTr: {
          ru: "Мой брат Тимур на три года старше меня. Он намного выше меня и немного сильнее. Он лучше играет в футбол, но я лучше в математике. Думаю, я аккуратнее его, потому что он часто теряет свои вещи. Его комната больше моей, но моя комната чище и уютнее. Мы разные, но мы хорошие друзья.",
          uz: "Akam Temur mendan uch yosh katta. U mendan ancha bo‘yliroq va biroz kuchliroq ham. U futbolni yaxshiroq o‘ynaydi, lekin men matematikada undan yaxshiroqman. Menimcha, men undan ehtiyotkorroqman, chunki u narsalarini tez-tez yo‘qotib qo‘yadi. Uning xonasi menikidan kattaroq, lekin mening xonam tozaroq va qulayroq. Biz har xilmiz, lekin yaxshi do‘stmiz.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-comp-q1", kind: "mc", instr: CHOOSE,
        prompt: "The bus is ___ than the metro.",
        options: ["slower", "more slow", "slowlier"], answer: 0,
        hint: { en: "slow is a short adjective.", ru: "slow — короткое прилагательное.", uz: "slow — qisqa sifat." },
        why: { en: "Short adjective + -er: slow → slower.", ru: "Короткое прилагательное + -er: slow → slower.", uz: "Qisqa sifat + -er: slow → slower." },
      },
      {
        id: "a2-comp-q2", kind: "fill",
        instr: { en: "Write the comparative of the adjective in brackets.", ru: "Напишите сравнительную степень прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy darajasini yozing." },
        prompt: "Saturday was ___ than Friday — everyone was at the market. (busy)",
        answer: ["busier"],
        tr: { ru: "Суббота была загруженнее пятницы — все были на рынке.", uz: "Shanba jumadan gavjumroq edi — hamma bozorda edi." },
        hint: { en: "Consonant + y → ier.", ru: "Согласная + y → ier.", uz: "Undosh + y → ier." },
        why: { en: "busy → busier (y changes to i).", ru: "busy → busier (y меняется на i).", uz: "busy → busier (y i ga aylanadi)." },
      },
      {
        id: "a2-comp-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["My English is more better now.", "My English is very better now.", "My English is much better now."], answer: 2,
        hint: { en: "Which word can go before better?", ru: "Какое слово может стоять перед better?", uz: "better dan oldin qaysi so‘z kela oladi?" },
        why: { en: "much + comparative shows a big difference. more better and very better are wrong.", ru: "much + сравнительная степень показывает большую разницу. more better и very better — ошибки.", uz: "much + qiyosiy daraja katta farqni bildiradi. more better va very better — xato." },
      },
      {
        id: "a2-comp-q4", kind: "fix", instr: FIX,
        sentence: "Bukhara is farer from Tashkent than Samarkand.", at: 2, answer: ["further", "farther"],
        hint: { en: "far is irregular.", ru: "far — исключение.", uz: "far — istisno." },
        why: { en: "far → further (or farther). There is no word farer: Bukhara is further from Tashkent than Samarkand.", ru: "far → further (или farther). Слова farer нет: Bukhara is further from Tashkent than Samarkand.", uz: "far → further (yoki farther). farer degan so‘z yo‘q: Bukhara is further from Tashkent than Samarkand." },
      },
      {
        id: "a2-comp-q5", kind: "order", instr: ORDER,
        words: ["Madina", "speaks", "English", "a", "bit", "faster", "than", "me."],
        tr: { ru: "Мадина говорит по-английски немного быстрее меня.", uz: "Madina inglizchani mendan biroz tezroq gapiradi." },
        hint: { en: "a bit goes before the comparative.", ru: "a bit стоит перед сравнительной степенью.", uz: "a bit qiyosiy darajadan oldin keladi." },
        why: { en: "verb + object + a bit + comparative + than: Madina speaks English a bit faster than me.", ru: "глагол + дополнение + a bit + сравнительная степень + than: Madina speaks English a bit faster than me.", uz: "fe’l + to‘ldiruvchi + a bit + qiyosiy daraja + than: Madina speaks English a bit faster than me." },
      },
    ],
  },
  {
    id: "a2-superl", level: "a2", unit: "a2-u5", title: "Superlatives",
    mins: 20, skills: ["grammar", "vocabulary", "listening"],
    goal: {
      en: "You will be able to say which person, place or thing is number one in a group with the -est and the most, use in and of after superlatives, and say “the best … I've ever …”.",
      ru: "Вы сможете сказать, какой человек, место или предмет — «номер один» в группе, с помощью the -est и the most, правильно использовать in и of после превосходной степени и говорить «the best … I've ever …».",
      uz: "Siz the -est va the most yordamida guruhdagi eng zo‘r odam, joy yoki narsani ayta olasiz, orttirma darajadan keyin in va of ni to‘g‘ri ishlata olasiz hamda “the best … I've ever …” iborasini qo‘llay olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "the -est and the most", ru: "the -est и the most", uz: "the -est va the most" },
        body: {
          en: "We use the superlative to say that one thing is number one in a group of three or more. Short adjectives add -est, long adjectives take the most. The spelling rules are the same as for comparatives: big → the biggest, easy → the easiest, nice → the nicest. We almost always put the before a superlative.",
          ru: "Превосходная степень показывает, что предмет — «номер один» в группе из трёх и более. Короткие прилагательные получают -est, перед длинными ставится the most. Правила написания те же, что у сравнительной степени: big → the biggest, easy → the easiest, nice → the nicest. Перед превосходной степенью почти всегда стоит артикль the.",
          uz: "Orttirma daraja biror narsa uch va undan ortiq narsalar guruhida birinchi ekanini bildiradi. O‘zbekchada buning uchun “eng” so‘zi ishlatiladi: eng katta. Ingliz tilida qisqa sifatlarga -est qo‘shiladi, uzun sifatlar oldiga the most qo‘yiladi. Imlo qoidalari qiyosiy darajadagidek: big → the biggest, easy → the easiest, nice → the nicest. Orttirma daraja oldida deyarli doim the artikli turadi.",
        },
        rules: [
          { en: "Short adjectives: the + -est: tall → the tallest, big → the biggest, happy → the happiest.", ru: "Короткие прилагательные: the + -est: tall → the tallest, big → the biggest, happy → the happiest.", uz: "Qisqa sifatlar: the + -est: tall → the tallest, big → the biggest, happy → the happiest." },
          { en: "Long adjectives: the most + adjective: the most beautiful, the most expensive.", ru: "Длинные прилагательные: the most + прилагательное: the most beautiful, the most expensive.", uz: "Uzun sifatlar: the most + sifat: the most beautiful, the most expensive." },
          { en: "Irregular: good → the best · bad → the worst · far → the furthest.", ru: "Исключения: good → the best · bad → the worst · far → the furthest.", uz: "Istisnolar: good → the best · bad → the worst · far → the furthest." },
          { en: "Don't forget the: NOT Tashkent is biggest city. And never -est + most: NOT the most biggest.", ru: "Не забывайте the: НЕ Tashkent is biggest city. И никогда -est + most: НЕ the most biggest.", uz: "the ni unutmang: Tashkent is biggest city — XATO. -est va most birga ishlatilmaydi: the most biggest — XATO." },
        ],
        pattern: "the + adjective-est · the most + long adjective · the best / the worst / the furthest",
      },
      {
        t: "explain",
        head: { en: "in or of? one of the…, I've ever…", ru: "in или of? one of the…, I've ever…", uz: "in yoki of? one of the…, I've ever…" },
        body: {
          en: "After a superlative we use in with places and groups (in the class, in Uzbekistan, in the world, in my family) and of with time periods and numbers (of the year, of my life, of the three, of all). One of the + superlative + PLURAL noun means “one in a top group”: one of the oldest cities. To talk about your own experience, learn this phrase: the best film I've ever seen, the most delicious plov I've ever eaten.",
          ru: "После превосходной степени используется in с местами и группами (in the class, in Uzbekistan, in the world, in my family) и of с периодами времени и числами (of the year, of my life, of the three, of all). One of the + превосходная степень + существительное во МНОЖЕСТВЕННОМ числе означает «один из лучших»: one of the oldest cities — один из старейших городов. Чтобы говорить о своём опыте, запомните фразу: the best film I've ever seen — лучший фильм, который я когда-либо видел.",
          uz: "Orttirma darajadan keyin joy va guruhlar bilan in ishlatiladi (in the class, in Uzbekistan, in the world, in my family), vaqt va sonlar bilan esa of (of the year, of my life, of the three, of all). One of the + orttirma daraja + KO‘PLIKdagi ot “eng … lardan biri” degani: one of the oldest cities — eng qadimiy shaharlardan biri. O‘z tajribangiz haqida gapirish uchun bu iborani yodlang: the best film I've ever seen — men ko‘rgan eng yaxshi film.",
        },
        rules: [
          { en: "in + place / group: the tallest boy in the class, the biggest city in Uzbekistan.", ru: "in + место / группа: the tallest boy in the class, the biggest city in Uzbekistan.", uz: "in + joy / guruh: the tallest boy in the class, the biggest city in Uzbekistan." },
          { en: "of + time / number: the hottest day of the year, the youngest of the three.", ru: "of + время / число: the hottest day of the year, the youngest of the three.", uz: "of + vaqt / son: the hottest day of the year, the youngest of the three." },
          { en: "one of the + superlative + plural noun: one of the best players (NOT one of the best player).", ru: "one of the + превосходная степень + множественное число: one of the best players (НЕ one of the best player).", uz: "one of the + orttirma daraja + ko‘plik: one of the best players (one of the best player — XATO)." },
          { en: "the best / worst / most … + I've ever + past participle: the best book I've ever read.", ru: "the best / worst / most … + I've ever + 3-я форма глагола: the best book I've ever read.", uz: "the best / worst / most … + I've ever + fe’lning 3-shakli: the best book I've ever read." },
        ],
        pattern: "the -est … in + place · the -est … of + time/number · one of the -est + plural",
      },
      {
        t: "examples",
        items: [
          { en: "Aziz is the tallest boy in our class.", tr: { ru: "Азиз — самый высокий мальчик в нашем классе.", uz: "Aziz sinfimizdagi eng bo‘yli bola." }, hl: "the tallest" },
          { en: "Tashkent is the biggest city in Uzbekistan.", tr: { ru: "Ташкент — самый большой город в Узбекистане.", uz: "Toshkent O‘zbekistondagi eng katta shahar." }, hl: "the biggest city in Uzbekistan" },
          { en: "The Registan is the most famous place in Samarkand.", tr: { ru: "Регистан — самое известное место в Самарканде.", uz: "Registon Samarqanddagi eng mashhur joy." }, hl: "the most famous" },
          { en: "Everest is the highest mountain in the world.", tr: { ru: "Эверест — самая высокая гора в мире.", uz: "Everest dunyodagi eng baland tog‘." }, hl: "in the world" },
          {
            en: "Yesterday was the hottest day of the year.", tr: { ru: "Вчера был самый жаркий день в году.", uz: "Kecha yilning eng issiq kuni edi." }, hl: "the hottest day of the year",
            note: { en: "A time period → of: of the year, of the week, of my life.", ru: "Период времени → of: of the year, of the week, of my life.", uz: "Vaqt oralig‘i → of: of the year, of the week, of my life." },
          },
          { en: "Madina is the best student in our group.", tr: { ru: "Мадина — лучшая студентка в нашей группе.", uz: "Madina guruhimizdagi eng yaxshi talaba." }, hl: "the best" },
          { en: "That was the worst day of my life!", tr: { ru: "Это был худший день в моей жизни!", uz: "Bu hayotimdagi eng yomon kun edi!" }, hl: "the worst" },
          { en: "Sara is the youngest of the three sisters.", tr: { ru: "Сара — младшая из трёх сестёр.", uz: "Sara uch opa-singilning eng kichigi." }, hl: "the youngest of the three" },
          {
            en: "Bukhara is one of the oldest cities in Central Asia.", tr: { ru: "Бухара — один из старейших городов Центральной Азии.", uz: "Buxoro Markaziy Osiyodagi eng qadimiy shaharlardan biri." }, hl: "one of the oldest cities",
            note: { en: "one of the … + plural noun: cities, not city.", ru: "one of the … + множественное число: cities, а не city.", uz: "one of the … + ko‘plik: city emas, cities." },
          },
          {
            en: "It's the best film I've ever seen.", tr: { ru: "Это лучший фильм, который я когда-либо видел.", uz: "Bu men ko‘rgan eng yaxshi film." }, hl: "the best film I've ever seen",
            note: { en: "Learn it as a phrase: the best … I've ever + seen / eaten / read / been to.", ru: "Запомните как готовую фразу: the best … I've ever + seen / eaten / read / been to.", uz: "Tayyor ibora sifatida yodlang: the best … I've ever + seen / eaten / read / been to." },
          },
          { en: "What is the cheapest way to get to the airport?", tr: { ru: "Как дешевле всего добраться до аэропорта?", uz: "Aeroportga yetib borishning eng arzon yo‘li qaysi?" }, hl: "the cheapest" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "famous", ipa: "/ˈfeɪ.məs/", pos: "adjective", def: { en: "known by many people", ru: "известный многим людям", uz: "ko‘pchilikka ma’lum" }, tr: { ru: "знаменитый, известный", uz: "mashhur" }, ex: "Amir Temur is one of the most famous people in our history.", exTr: { ru: "Амир Темур — один из самых известных людей в нашей истории.", uz: "Amir Temur tariximizdagi eng mashhur shaxslardan biri." } },
          { w: "ancient", ipa: "/ˈeɪn.ʃənt/", pos: "adjective", def: { en: "very, very old; from thousands of years ago", ru: "очень древний, тысячелетней давности", uz: "juda qadimgi, ming yillar oldingi" }, tr: { ru: "древний", uz: "qadimiy" }, ex: "Khiva has an ancient city wall.", exTr: { ru: "В Хиве есть древняя городская стена.", uz: "Xivada qadimiy shahar devori bor." } },
          { w: "popular", ipa: "/ˈpɒp.jə.lə/", pos: "adjective", def: { en: "liked by many people", ru: "который нравится многим", uz: "ko‘pchilikka yoqadigan" }, tr: { ru: "популярный", uz: "ommabop, mashhur" }, ex: "Football is the most popular sport in our school.", exTr: { ru: "Футбол — самый популярный вид спорта в нашей школе.", uz: "Futbol maktabimizdagi eng ommabop sport turi." } },
          { w: "high", ipa: "/haɪ/", pos: "adjective", def: { en: "a long way from the ground to the top (for mountains, walls…)", ru: "далеко от земли до вершины (о горах, стенах…)", uz: "yerdan cho‘qqisigacha uzoq (tog‘, devor haqida)" }, tr: { ru: "высокий", uz: "baland" }, ex: "Chimgan is not the highest mountain in Uzbekistan.", exTr: { ru: "Чимган — не самая высокая гора в Узбекистане.", uz: "Chimyon O‘zbekistondagi eng baland tog‘ emas." } },
          { w: "long", ipa: "/lɒŋ/", pos: "adjective", def: { en: "a big distance from one end to the other", ru: "большой по длине", uz: "bir uchidan ikkinchi uchigacha masofasi katta" }, tr: { ru: "длинный", uz: "uzun" }, ex: "This is the longest street in our town.", exTr: { ru: "Это самая длинная улица в нашем городе.", uz: "Bu shahrimizdagi eng uzun ko‘cha." } },
          { w: "deep", ipa: "/diːp/", pos: "adjective", def: { en: "going a long way down", ru: "уходящий далеко вниз", uz: "pastga qarab uzoq ketadigan" }, tr: { ru: "глубокий", uz: "chuqur" }, ex: "Baikal is the deepest lake in the world.", exTr: { ru: "Байкал — самое глубокое озеро в мире.", uz: "Baykal dunyodagi eng chuqur ko‘l." } },
          { w: "delicious", ipa: "/dɪˈlɪʃ.əs/", pos: "adjective", def: { en: "with a very good taste", ru: "с очень хорошим вкусом", uz: "ta’mi juda yaxshi" }, tr: { ru: "очень вкусный", uz: "juda mazali" }, ex: "My grandmother makes the most delicious plov.", exTr: { ru: "Моя бабушка готовит самый вкусный плов.", uz: "Buvim eng mazali oshni pishiradi." } },
          { w: "mountain", ipa: "/ˈmaʊn.tɪn/", pos: "noun", def: { en: "a very high hill", ru: "очень высокий холм", uz: "juda baland tepalik" }, tr: { ru: "гора", uz: "tog‘" }, ex: "We climbed a mountain near Chimgan.", exTr: { ru: "Мы поднялись на гору рядом с Чимганом.", uz: "Biz Chimyon yaqinidagi tog‘ga chiqdik." } },
          { w: "lake", ipa: "/leɪk/", pos: "noun", def: { en: "a big area of water with land all around it", ru: "большой водоём, окружённый сушей", uz: "atrofi quruqlik bilan o‘ralgan katta suv havzasi" }, tr: { ru: "озеро", uz: "ko‘l" }, ex: "Charvak is a beautiful lake near Tashkent.", exTr: { ru: "Чарвак — красивое озеро рядом с Ташкентом.", uz: "Chorvoq Toshkent yaqinidagi go‘zal ko‘l." } },
          { w: "world", ipa: "/wɜːld/", pos: "noun", def: { en: "the Earth and all the countries on it", ru: "Земля и все страны на ней", uz: "Yer va undagi barcha mamlakatlar" }, tr: { ru: "мир", uz: "dunyo" }, ex: "Russia is the biggest country in the world.", exTr: { ru: "Россия — самая большая страна в мире.", uz: "Rossiya dunyodagi eng katta davlat." } },
          { w: "ever", ipa: "/ˈev.ə/", pos: "adverb", def: { en: "at any time in your life", ru: "когда-либо, за всю жизнь", uz: "hayotda qachondir, hech qachon (so‘roqda)" }, tr: { ru: "когда-либо", uz: "qachondir" }, ex: "It's the best book I've ever read.", exTr: { ru: "Это лучшая книга, которую я когда-либо читал.", uz: "Bu men o‘qigan eng yaxshi kitob." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Host", voice: "m", text: "Welcome to our quiz! Question one: what is the biggest country in the world?", tr: { ru: "Добро пожаловать на нашу викторину! Вопрос первый: какая страна самая большая в мире?", uz: "Viktorinamizga xush kelibsiz! Birinchi savol: dunyodagi eng katta davlat qaysi?" } },
          { who: "Dilnoza", voice: "f", text: "That's easy. Russia!", tr: { ru: "Это легко. Россия!", uz: "Bu oson. Rossiya!" } },
          { who: "Host", voice: "m", text: "Correct! Question two: what is the deepest lake in the world?", tr: { ru: "Правильно! Вопрос второй: какое озеро самое глубокое в мире?", uz: "To‘g‘ri! Ikkinchi savol: dunyodagi eng chuqur ko‘l qaysi?" } },
          { who: "Dilnoza", voice: "f", text: "I think it's Lake Baikal.", tr: { ru: "Думаю, это Байкал.", uz: "Menimcha, bu Baykal ko‘li." } },
          { who: "Host", voice: "m", text: "Right again! And the last question: what is the most interesting city you've ever visited?", tr: { ru: "Снова верно! И последний вопрос: какой самый интересный город, в котором вы когда-либо бывали?", uz: "Yana to‘g‘ri! Va oxirgi savol: siz borgan eng qiziqarli shahar qaysi?" } },
          { who: "Dilnoza", voice: "f", text: "Bukhara. It's one of the oldest cities in Central Asia, and the food is the best I've ever had!", tr: { ru: "Бухара. Это один из старейших городов Центральной Азии, а еда там — лучшая, что я когда-либо пробовала!", uz: "Buxoro. U Markaziy Osiyodagi eng qadimiy shaharlardan biri, taomlari esa men tatib ko‘rganlarning eng zo‘ri!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Tashkent is the most biggest city in Uzbekistan.", right: "Tashkent is the biggest city in Uzbekistan.",
            why: { en: "Use -est OR the most, never both. big is short → the biggest.", ru: "Используйте -est ИЛИ the most, но не оба. big короткое → the biggest.", uz: "-est YOKI the most ishlatiladi, ikkalasi birga emas. big qisqa → the biggest." },
          },
          {
            wrong: "Madina is best student in the group.", right: "Madina is the best student in the group.",
            why: { en: "Russian and Uzbek have no articles, but English needs the before a superlative.", ru: "В русском нет артиклей, но в английском перед превосходной степенью нужен the.", uz: "O‘zbek tilida artikl yo‘q, lekin ingliz tilida orttirma daraja oldidan the kerak." },
          },
          {
            wrong: "She is the cleverest girl of our class.", right: "She is the cleverest girl in our class.",
            why: { en: "A class is a group or place → in. Use of with time and numbers: of the year, of the three.", ru: "Класс — это группа/место → in. of — с временем и числами: of the year, of the three.", uz: "Sinf — guruh/joy → in. of vaqt va sonlar bilan ishlatiladi: of the year, of the three." },
          },
          {
            wrong: "Samarkand is one of the most beautiful city in the world.", right: "Samarkand is one of the most beautiful cities in the world.",
            why: { en: "one of the … needs a plural noun: cities.", ru: "После one of the … нужно множественное число: cities.", uz: "one of the … dan keyin ot ko‘plikda bo‘ladi: cities." },
          },
          {
            wrong: "It's the best film I ever saw it.", right: "It's the best film I've ever seen.",
            why: { en: "Learn the phrase as it is: the best film I've ever seen. Don't repeat it at the end.", ru: "Запомните фразу целиком: the best film I've ever seen. it в конце не нужно.", uz: "Iborani to‘liq yodlang: the best film I've ever seen. Oxirida it kerak emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e1", kind: "mc", instr: CHOOSE,
          prompt: "Russia is ___ country in the world.",
          options: ["the biggest", "the bigger", "biggest", "the most big"], answer: 0,
          wrong: {
            1: { en: "bigger compares two things. Here it is the whole world → superlative.", ru: "bigger сравнивает две вещи. Здесь весь мир → превосходная степень.", uz: "bigger ikki narsani taqqoslaydi. Bu yerda butun dunyo → orttirma daraja." },
            2: { en: "Don't forget the before a superlative.", ru: "Не забудьте the перед превосходной степенью.", uz: "Orttirma daraja oldidagi the ni unutmang." },
            3: { en: "big is short: the biggest, not the most big.", ru: "big короткое: the biggest, а не the most big.", uz: "big qisqa: the most big emas, the biggest." },
          },
          hint: { en: "Number one in a big group: the + -est.", ru: "Номер один в большой группе: the + -est.", uz: "Katta guruhda birinchi: the + -est." },
          why: { en: "Russia is the biggest country in the world: the + big + g + -est.", ru: "Россия — самая большая страна в мире: Russia is the biggest country in the world (the + big + g + -est).", uz: "Russia is the biggest country in the world: the + big + g + -est." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e2", kind: "match",
          instr: { en: "Match the adjective with its superlative.", ru: "Соедините прилагательное с его превосходной степенью.", uz: "Sifatni uning orttirma darajasi bilan moslang." },
          pairs: [
            { en: "good", m: { en: "the best", ru: "the best (лучший)", uz: "the best (eng yaxshi)" } },
            { en: "bad", m: { en: "the worst", ru: "the worst (худший)", uz: "the worst (eng yomon)" } },
            { en: "happy", m: { en: "the happiest", ru: "the happiest (самый счастливый)", uz: "the happiest (eng baxtli)" } },
            { en: "hot", m: { en: "the hottest", ru: "the hottest (самый жаркий)", uz: "the hottest (eng issiq)" } },
            { en: "beautiful", m: { en: "the most beautiful", ru: "the most beautiful (самый красивый)", uz: "the most beautiful (eng go‘zal)" } },
          ],
          hint: { en: "Two are irregular; check the spelling of the others.", ru: "Две формы — исключения; у остальных проверьте написание.", uz: "Ikkitasi istisno; qolganlarining imlosini tekshiring." },
          why: { en: "good → the best, bad → the worst; happy → the happiest (y → i); hot → the hottest (double t); beautiful is long → the most beautiful.", ru: "good → the best, bad → the worst; happy → the happiest (y → i); hot → the hottest (удвоение t); beautiful длинное → the most beautiful.", uz: "good → the best, bad → the worst; happy → the happiest (y → i); hot → the hottest (t ikkilanadi); beautiful uzun → the most beautiful." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e3", kind: "fill",
          instr: { en: "Write the superlative of the adjective in brackets (with the).", ru: "Напишите превосходную степень прилагательного в скобках (с the).", uz: "Qavs ichidagi sifatning orttirma darajasini yozing (the bilan)." },
          prompt: "July is usually ___ month of the year in Tashkent. (hot)",
          answer: ["the hottest"],
          tr: { ru: "Июль обычно самый жаркий месяц года в Ташкенте.", uz: "Toshkentda iyul odatda yilning eng issiq oyi bo‘ladi." },
          hint: { en: "the + hot + double t + est.", ru: "the + hot + удвоенная t + est.", uz: "the + hot + ikkilangan t + est." },
          why: { en: "hot → the hottest. The t is doubled, as in hotter.", ru: "hot → the hottest. t удваивается, как в hotter.", uz: "hot → the hottest. t ikkilanadi, xuddi hotter dagidek." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e4", kind: "fill",
          instr: { en: "Write the superlative of the adjective in brackets (with the).", ru: "Напишите превосходную степень прилагательного в скобках (с the).", uz: "Qavs ichidagi sifatning orttirma darajasini yozing (the bilan)." },
          prompt: "This is ___ phone in the shop — it costs 1500 dollars. (expensive)",
          answer: ["the most expensive"],
          tr: { ru: "Это самый дорогой телефон в магазине — он стоит 1500 долларов.", uz: "Bu do‘kondagi eng qimmat telefon — u 1500 dollar turadi." },
          hint: { en: "A long adjective: three words.", ru: "Длинное прилагательное: три слова.", uz: "Uzun sifat: uch so‘z." },
          why: { en: "expensive is long → the most expensive.", ru: "expensive длинное → the most expensive.", uz: "expensive uzun → the most expensive." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e5", kind: "fill",
          instr: { en: "Write in or of.", ru: "Впишите in или of.", uz: "in yoki of ni yozing." },
          prompt: "Dilnoza is the youngest ___ the three children.",
          answer: ["of"],
          tr: { ru: "Дильноза — самая младшая из троих детей.", uz: "Dilnoza uch farzandning eng kichigi." },
          hint: { en: "A number (the three) → ?", ru: "Число (the three) → ?", uz: "Son (the three) → ?" },
          why: { en: "With numbers we use of: the youngest of the three.", ru: "С числами используется of: the youngest of the three.", uz: "Sonlar bilan of ishlatiladi: the youngest of the three." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e6", kind: "fill",
          instr: { en: "Write in or of.", ru: "Впишите in или of.", uz: "in yoki of ni yozing." },
          prompt: "Everest is the highest mountain ___ the world.",
          answer: ["in"],
          tr: { ru: "Эверест — самая высокая гора в мире.", uz: "Everest dunyodagi eng baland tog‘." },
          hint: { en: "The world is a place.", ru: "Мир — это место.", uz: "Dunyo — bu joy." },
          why: { en: "With places we use in: in the world, in Uzbekistan, in the class.", ru: "С местами используется in: in the world, in Uzbekistan, in the class.", uz: "Joylar bilan in ishlatiladi: in the world, in Uzbekistan, in the class." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e7", kind: "fix", instr: FIX,
          sentence: "Tashkent is the bigger city in Central Asia.", at: 3, answer: ["biggest"],
          hint: { en: "Number one in a group of many cities.", ru: "Номер один среди многих городов.", uz: "Ko‘p shaharlar orasida birinchi." },
          why: { en: "We compare many cities, so we need the superlative: the biggest city in Central Asia.", ru: "Сравниваем много городов, поэтому нужна превосходная степень: the biggest city in Central Asia.", uz: "Ko‘p shaharlar taqqoslanmoqda, shuning uchun orttirma daraja kerak: the biggest city in Central Asia." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e8", kind: "fix", instr: FIX,
          sentence: "This is one of the best restaurant in Bukhara.", at: 6, answer: ["restaurants"],
          hint: { en: "one of the … + plural.", ru: "one of the … + множественное число.", uz: "one of the … + ko‘plik." },
          why: { en: "one of the best restaurants — there are many good restaurants, and this is one of them.", ru: "one of the best restaurants — хороших ресторанов много, и это один из них.", uz: "one of the best restaurants — yaxshi restoranlar ko‘p, bu ulardan biri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e9", kind: "fix", instr: FIX,
          sentence: "She is the cleverest girl of our class.", at: 5, answer: ["in"],
          hint: { en: "A class is a group of people.", ru: "Класс — группа людей.", uz: "Sinf — odamlar guruhi." },
          why: { en: "Groups and places take in: the cleverest girl in our class.", ru: "С группами и местами — in: the cleverest girl in our class.", uz: "Guruh va joylar bilan in keladi: the cleverest girl in our class." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e10", kind: "order", instr: ORDER_Q,
          words: ["Who", "runs", "the", "fastest", "in", "your", "class?"], extra: ["most"],
          tr: { ru: "Кто бегает быстрее всех в твоём классе?", uz: "Sinfingizda kim eng tez yuguradi?" },
          hint: { en: "Who + verb + the -est + in … ? One word is extra.", ru: "Who + глагол + the -est + in …? Одно слово лишнее.", uz: "Who + fe’l + the -est + in …? Bitta so‘z ortiqcha." },
          why: { en: "Who runs the fastest in your class? fastest already has -est, so most is extra.", ru: "Who runs the fastest in your class? В fastest уже есть -est, поэтому most лишнее.", uz: "Who runs the fastest in your class? fastest da -est bor, shuning uchun most ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e11", kind: "order", instr: ORDER,
          words: ["Madina", "made", "the", "most", "delicious", "cake", "I've", "ever", "eaten."],
          tr: { ru: "Мадина испекла самый вкусный торт, который я когда-либо ел.", uz: "Madina men yegan eng mazali tortni pishirdi." },
          hint: { en: "the most + adjective + noun + I've ever + eaten.", ru: "the most + прилагательное + существительное + I've ever + eaten.", uz: "the most + sifat + ot + I've ever + eaten." },
          why: { en: "Madina made the most delicious cake I've ever eaten. The phrase I've ever eaten follows the noun.", ru: "Madina made the most delicious cake I've ever eaten. Фраза I've ever eaten стоит после существительного.", uz: "Madina made the most delicious cake I've ever eaten. I've ever eaten iborasi otdan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e12", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "It was the worst day of my life.",
            "Khiva is one of the most beautiful towns in Uzbekistan.",
            "He is the most tallest player in the team.",
            "Anna is best singer in our school.",
            "Baikal is the deepest lake in the world.",
          ], answer: [0, 1, 4],
          hint: { en: "Look for the, plural after one of, and -est + most.", ru: "Проверьте the, множественное число после one of и -est + most.", uz: "the, one of dan keyingi ko‘plik va -est + most ni tekshiring." },
          why: { en: "the most tallest is wrong (the tallest). Anna is best singer needs the: the best singer. The other three are correct.", ru: "the most tallest — ошибка (the tallest). В Anna is best singer нужен the: the best singer. Остальные три — правильные.", uz: "the most tallest — xato (the tallest). Anna is best singer da the kerak: the best singer. Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e13", kind: "listen", instr: LISTEN,
          say: "We looked at three hotels in Samarkand. The Grand was the most expensive, the Asia was the cheapest, and the Silk Road was the most comfortable. We stayed at the Silk Road.",
          prompt: "Which hotel was the cheapest?",
          options: ["The Grand", "The Asia", "The Silk Road"], answer: 1,
          wrong: {
            0: { en: "The Grand was the most expensive.", ru: "Grand был самым дорогим.", uz: "Grand eng qimmati edi." },
            2: { en: "The Silk Road was the most comfortable, and they stayed there.", ru: "Silk Road был самым удобным, там они и остановились.", uz: "Silk Road eng qulayi edi va ular o‘sha yerda qolishdi." },
          },
          hint: { en: "Listen for “the cheapest”.", ru: "Слушайте «the cheapest».", uz: "“the cheapest” so‘ziga quloq soling." },
          why: { en: "“the Asia was the cheapest”.", ru: "«the Asia was the cheapest» — Asia самый дешёвый.", uz: "“the Asia was the cheapest” — Asia eng arzoni." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e14", kind: "dict", instr: DICT,
          say: "It's the best book I've ever read.",
          answer: ["It's the best book I've ever read.", "It is the best book I have ever read.", "It is the best book I've ever read.", "It's the best book I have ever read."],
          hint: { en: "the best … I've ever + read.", ru: "Фраза: the best … I've ever + read.", uz: "the best … I've ever + read." },
          why: { en: "It's the best book I've ever read. — read here sounds like “red”.", ru: "It's the best book I've ever read. — read здесь звучит как «ред».", uz: "It's the best book I've ever read. — bu yerda read “red” kabi o‘qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-superl-e15", kind: "fill",
          instr: { en: "Write the superlative of bad (with the).", ru: "Напишите превосходную степень от bad (с the).", uz: "bad sifatining orttirma darajasini yozing (the bilan)." },
          prompt: "I lost my phone, missed the bus and got wet in the rain. It was ___ day of the week!",
          answer: ["the worst"],
          tr: { ru: "Я потерял телефон, опоздал на автобус и промок под дождём. Это был худший день недели!", uz: "Telefonimni yo‘qotdim, avtobusga ulgurmadim va yomg‘irda ho‘l bo‘ldim. Bu haftaning eng yomon kuni edi!" },
          hint: { en: "bad → worse → ?", ru: "bad → worse → ?", uz: "bad → worse → ?" },
          why: { en: "bad → worse → the worst.", ru: "bad → worse → the worst.", uz: "bad → worse → the worst." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Dilnoza's part aloud. Then answer the questions about yourself.",
          ru: "Прочитайте вслух реплики Дильнозы. Затем ответьте на вопросы о себе.",
          uz: "Dilnozaning gaplarini ovoz chiqarib o‘qing. Keyin savollarga o‘zingiz haqida javob bering.",
        },
        lines: [
          { who: "Tom", voice: "m", text: "What's the best film you've ever seen?", tr: { ru: "Какой лучший фильм ты когда-либо видела?", uz: "Sen ko‘rgan eng yaxshi film qaysi?" } },
          { who: "Dilnoza", voice: "f", text: "I think it's an old Uzbek comedy. It's the funniest film I know.", tr: { ru: "Думаю, это старая узбекская комедия. Это самый смешной фильм, который я знаю.", uz: "Menimcha, bu eski o‘zbek komediyasi. Bu men biladigan eng kulgili film." } },
          { who: "Tom", voice: "m", text: "And who is the tallest person in your family?", tr: { ru: "А кто самый высокий в твоей семье?", uz: "Oilangizda eng bo‘yli kim?" } },
          { who: "Dilnoza", voice: "f", text: "My father. He's the tallest of all of us.", tr: { ru: "Мой папа. Он самый высокий из всех нас.", uz: "Dadam. U hammamizning eng bo‘ylisi." } },
          { who: "Tom", voice: "m", text: "What's the most beautiful place in your country?", tr: { ru: "Какое место самое красивое в твоей стране?", uz: "Mamlakatingdagi eng go‘zal joy qaysi?" } },
          { who: "Dilnoza", voice: "f", text: "Lake Charvak in summer. It's one of the most beautiful places in Uzbekistan.", tr: { ru: "Чарвакское озеро летом. Это одно из самых красивых мест в Узбекистане.", uz: "Yozda Chorvoq ko‘li. Bu O‘zbekistondagi eng go‘zal joylardan biri." } },
        ],
      },
      {
        t: "write", min: 55,
        prompt: {
          en: "Write about the “top” things in your life or your country. Write 6–8 sentences with superlatives: the best food, the most beautiful place, the hottest month, one of the … , the best … I've ever …",
          ru: "Напишите о «самом-самом» в вашей жизни или стране. 6–8 предложений с превосходной степенью: самая вкусная еда, самое красивое место, самый жаркий месяц, one of the …, the best … I've ever …",
          uz: "Hayotingiz yoki mamlakatingizdagi “eng-eng” narsalar haqida yozing. Orttirma daraja bilan 6–8 ta gap: eng mazali taom, eng go‘zal joy, eng issiq oy, one of the …, the best … I've ever …",
        },
        tips: [
          { en: "Always put the before the superlative.", ru: "Всегда ставьте the перед превосходной степенью.", uz: "Orttirma daraja oldidan doim the qo‘ying." },
          { en: "in + place, of + time or number.", ru: "in + место, of + время или число.", uz: "in + joy, of + vaqt yoki son." },
          { en: "one of the + plural noun: one of the oldest cities.", ru: "one of the + множественное число: one of the oldest cities.", uz: "one of the + ko‘plik: one of the oldest cities." },
        ],
        model: "I live in Uzbekistan. The biggest city in my country is Tashkent, but I think the most beautiful city is Samarkand. It is one of the oldest cities in the world. The hottest month of the year is July, and the coldest is January. The most popular food in my country is plov. My mother makes the best plov in our family. The best trip I've ever had was to Khiva with my friends.",
        modelTr: {
          ru: "Я живу в Узбекистане. Самый большой город моей страны — Ташкент, но, по-моему, самый красивый город — Самарканд. Это один из древнейших городов мира. Самый жаркий месяц года — июль, а самый холодный — январь. Самое популярное блюдо в моей стране — плов. Моя мама готовит лучший плов в нашей семье. Лучшая поездка в моей жизни была в Хиву с друзьями.",
          uz: "Men O‘zbekistonda yashayman. Mamlakatimdagi eng katta shahar — Toshkent, lekin menimcha eng go‘zal shahar — Samarqand. U dunyodagi eng qadimiy shaharlardan biri. Yilning eng issiq oyi — iyul, eng sovug‘i esa yanvar. Mamlakatimdagi eng mashhur taom — osh. Oilamizda eng mazali oshni onam pishiradi. Men qilgan eng yaxshi sayohat do‘stlarim bilan Xivaga bo‘lgan.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-superl-q1", kind: "mc", instr: CHOOSE,
        prompt: "Football is ___ sport in our town.",
        options: ["the most popular", "the popularest", "most popular than", "the more popular"], answer: 0,
        hint: { en: "popular is a long adjective.", ru: "popular — длинное прилагательное.", uz: "popular — uzun sifat." },
        why: { en: "Long adjective → the most popular.", ru: "Длинное прилагательное → the most popular.", uz: "Uzun sifat → the most popular." },
      },
      {
        id: "a2-superl-q2", kind: "fill",
        instr: { en: "Write in or of.", ru: "Впишите in или of.", uz: "in yoki of ni yozing." },
        prompt: "Today was the happiest day ___ my life.",
        answer: ["of"],
        tr: { ru: "Сегодня был самый счастливый день в моей жизни.", uz: "Bugun hayotimdagi eng baxtli kun bo‘ldi." },
        hint: { en: "my life is a period of time.", ru: "my life — это период времени.", uz: "my life — vaqt oralig‘i." },
        why: { en: "Time periods take of: of my life, of the year.", ru: "С периодами времени — of: of my life, of the year.", uz: "Vaqt oralig‘i bilan of keladi: of my life, of the year." },
      },
      {
        id: "a2-superl-q3", kind: "fix", instr: FIX,
        sentence: "Bukhara is one of the oldest city in Central Asia.", at: 6, answer: ["cities"],
        hint: { en: "one of the … + ?", ru: "one of the … + ?", uz: "one of the … + ?" },
        why: { en: "one of the + superlative + plural noun: one of the oldest cities.", ru: "one of the + превосходная степень + множественное число: one of the oldest cities.", uz: "one of the + orttirma daraja + ko‘plik: one of the oldest cities." },
      },
      {
        id: "a2-superl-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["He is the most best player in the team.", "He is the best player in the team.", "He is best player of the team."], answer: 1,
        hint: { en: "the + irregular superlative + in + group.", ru: "the + неправильная превосходная форма + in + группа.", uz: "the + istisno orttirma shakl + in + guruh." },
        why: { en: "good → the best, no most. A team is a group → in the team.", ru: "good → the best, без most. Команда — группа → in the team.", uz: "good → the best, most kerak emas. Jamoa — guruh → in the team." },
      },
      {
        id: "a2-superl-q5", kind: "order", instr: ORDER,
        words: ["We", "visited", "the", "highest", "mountain", "in", "Uzbekistan."], extra: ["most"],
        tr: { ru: "Мы побывали на самой высокой горе в Узбекистане.", uz: "Biz O‘zbekistondagi eng baland tog‘ga bordik." },
        hint: { en: "the + -est + noun + in + place. One word is extra.", ru: "the + -est + существительное + in + место. Одно слово лишнее.", uz: "the + -est + ot + in + joy. Bitta so‘z ortiqcha." },
        why: { en: "We visited the highest mountain in Uzbekistan. high is short → the highest, so most is extra.", ru: "We visited the highest mountain in Uzbekistan. high короткое → the highest, поэтому most лишнее.", uz: "We visited the highest mountain in Uzbekistan. high qisqa → the highest, shuning uchun most ortiqcha." },
      },
    ],
  },
  {
    id: "a2-as-as", level: "a2", unit: "a2-u5", title: "as…as, too and enough",
    mins: 20, skills: ["grammar", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to say that two things are the same or not the same with as … as and not as … as, and say that something is a problem with too or not … enough.",
      ru: "Вы сможете сказать, что две вещи одинаковые или нет, с помощью as … as и not as … as, а также объяснить, что что-то является проблемой, с помощью too и not … enough.",
      uz: "Siz as … as va not as … as yordamida ikki narsa bir xil yoki bir xil emasligini ayta olasiz, too va not … enough yordamida esa biror narsa muammo ekanini tushuntira olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "as … as and not as … as", ru: "as … as и not as … as", uz: "as … as va not as … as" },
        body: {
          en: "as + adjective + as means “the same”: Aziz is as tall as his father (they are the same height). not as + adjective + as means “less”: Samarkand is not as big as Tashkent (= Tashkent is bigger). The adjective in the middle does not change: as big as, NOT as bigger as. After the second as we use than-style words: as tall as me / as tall as I am.",
          ru: "as + прилагательное + as означает «такой же»: Aziz is as tall as his father — Азиз такой же высокий, как его отец. not as + прилагательное + as означает «менее, не такой»: Samarkand is not as big as Tashkent — Самарканд не такой большой, как Ташкент (= Ташкент больше). Прилагательное в середине не меняется: as big as, НЕ as bigger as. После второго as — как после than: as tall as me / as tall as I am.",
          uz: "as + sifat + as “xuddi … dek, bir xil” degani: Aziz is as tall as his father — Aziz otasidek bo‘yli (bo‘ylari bir xil). not as + sifat + as “… dek emas, kamroq” degani: Samarkand is not as big as Tashkent — Samarqand Toshkentdek katta emas (= Toshkent kattaroq). O‘rtadagi sifat o‘zgarmaydi: as big as, as bigger as — XATO. Ikkinchi as dan keyin than dagi kabi so‘zlar keladi: as tall as me / as tall as I am.",
        },
        rules: [
          { en: "Same: as + adjective + as: My bag is as heavy as yours.", ru: "Одинаково: as + прилагательное + as: My bag is as heavy as yours.", uz: "Bir xil: as + sifat + as: My bag is as heavy as yours." },
          { en: "Less: not as + adjective + as: The bus is not as fast as the metro.", ru: "Меньше: not as + прилагательное + as: The bus is not as fast as the metro.", uz: "Kamroq: not as + sifat + as: The bus is not as fast as the metro." },
          { en: "The adjective stays simple: as good as, as cheap as (NOT as better as, NOT as cheaper as).", ru: "Прилагательное в простой форме: as good as, as cheap as (НЕ as better as, НЕ as cheaper as).", uz: "Sifat oddiy shaklda: as good as, as cheap as (as better as, as cheaper as — XATO)." },
          { en: "Use as … as, never as … than or so … like.", ru: "Только as … as, никогда не as … than и не so … like.", uz: "Faqat as … as; as … than yoki so … like — XATO." },
        ],
        pattern: "A + is (not) + as + adjective + as + B",
      },
      {
        t: "explain",
        head: { en: "too and enough", ru: "too и enough", uz: "too va enough" },
        body: {
          en: "too + adjective means “more than is good” — there is a problem: This jacket is too small (I can't wear it). enough means “as much as we need”. It goes AFTER an adjective (old enough, warm enough) but BEFORE a noun (enough money, enough time). In negatives, not … enough is also a problem: The room isn't big enough. After too and enough we often add for + person or to + verb: too hot to sleep, old enough to drive.",
          ru: "too + прилагательное означает «слишком», то есть больше, чем нужно, — есть проблема: This jacket is too small — куртка слишком маленькая (я не могу её надеть). enough означает «достаточно». Оно стоит ПОСЛЕ прилагательного (old enough, warm enough), но ПЕРЕД существительным (enough money, enough time). В отрицании not … enough — тоже проблема: The room isn't big enough — комната недостаточно большая. После too и enough часто идёт for + человек или to + глагол: too hot to sleep, old enough to drive.",
          uz: "too + sifat “haddan tashqari, juda ham” degani — ya’ni muammo bor: This jacket is too small — bu kurtka juda kichik (kiya olmayman). enough “yetarli” degani. U sifatdan KEYIN (old enough, warm enough), lekin otdan OLDIN keladi (enough money, enough time). Inkor gapda not … enough ham muammoni bildiradi: The room isn't big enough — xona yetarlicha katta emas. too va enough dan keyin ko‘pincha for + shaxs yoki to + fe’l keladi: too hot to sleep, old enough to drive.",
        },
        rules: [
          { en: "too + adjective (a problem): too expensive, too hot, too far.", ru: "too + прилагательное (проблема): too expensive, too hot, too far.", uz: "too + sifat (muammo): too expensive, too hot, too far." },
          { en: "adjective + enough: tall enough, warm enough (NOT enough tall).", ru: "прилагательное + enough: tall enough, warm enough (НЕ enough tall).", uz: "sifat + enough: tall enough, warm enough (enough tall — XATO)." },
          { en: "enough + noun: enough money, enough chairs, enough time.", ru: "enough + существительное: enough money, enough chairs, enough time.", uz: "enough + ot: enough money, enough chairs, enough time." },
          { en: "+ to + verb: too heavy to carry, old enough to vote.", ru: "+ to + глагол: too heavy to carry, old enough to vote.", uz: "+ to + fe’l: too heavy to carry, old enough to vote." },
        ],
        pattern: "too + adjective · adjective + enough · enough + noun",
      },
      {
        t: "explain",
        head: { en: "too or very?", ru: "too или very?", uz: "too yoki very?" },
        body: {
          en: "very makes an adjective stronger, but everything is OK. too means there is a problem. Compare: The tea is very hot (but I can drink it) and The tea is too hot (I can't drink it yet). Don't use too for good things you like: The plov is very delicious, NOT too delicious. Also, don't mix up too and to: they sound the same, but to is a preposition.",
          ru: "very усиливает прилагательное, но всё в порядке. too означает, что есть проблема. Сравните: The tea is very hot — чай очень горячий (но пить можно) и The tea is too hot — чай слишком горячий (пить пока нельзя). Не используйте too для хороших вещей, которые вам нравятся: The plov is very delicious, а НЕ too delicious. И не путайте too (слишком) с предлогом to — они звучат одинаково.",
          uz: "very sifatni kuchaytiradi, lekin hammasi joyida. too esa muammo borligini bildiradi. Solishtiring: The tea is very hot — choy juda issiq (lekin ichsa bo‘ladi) va The tea is too hot — choy haddan tashqari issiq (hozircha ichib bo‘lmaydi). Yoqadigan yaxshi narsalar uchun too ishlatilmaydi: The plov is very delicious, too delicious emas. too (haddan tashqari) va to predlogini adashtirmang — ular bir xil eshitiladi.",
        },
        rules: [
          { en: "very hot = hot, but OK. too hot = a problem.", ru: "very hot — горячий, но нормально. too hot — проблема.", uz: "very hot — issiq, lekin mayli. too hot — muammo." },
          { en: "Good things: very, not too: very beautiful, very kind.", ru: "Хорошие вещи: very, а не too: very beautiful, very kind.", uz: "Yaxshi narsalar: too emas, very: very beautiful, very kind." },
          { en: "Spelling: too (two o's) before an adjective; to before a verb or place.", ru: "Написание: too (две o) перед прилагательным; to — перед глаголом или местом.", uz: "Imlo: sifatdan oldin too (ikkita o); fe’l yoki joydan oldin to." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "Aziz is as tall as his father.", tr: { ru: "Азиз такой же высокий, как его отец.", uz: "Aziz otasidek bo‘yli." }, hl: "as tall as" },
          {
            en: "Samarkand is not as big as Tashkent.", tr: { ru: "Самарканд не такой большой, как Ташкент.", uz: "Samarqand Toshkentdek katta emas." }, hl: "not as big as",
            note: { en: "= Tashkent is bigger than Samarkand.", ru: "= Ташкент больше Самарканда.", uz: "= Toshkent Samarqanddan kattaroq." },
          },
          { en: "My English isn't as good as my sister's.", tr: { ru: "Мой английский не такой хороший, как у сестры.", uz: "Mening ingliz tilim opamnikidek yaxshi emas." }, hl: "isn't as good as" },
          { en: "This jacket is too small for me.", tr: { ru: "Эта куртка мне слишком мала.", uz: "Bu kurtka menga juda kichik." }, hl: "too small" },
          { en: "The tea is too hot to drink.", tr: { ru: "Чай слишком горячий, чтобы пить.", uz: "Choy ichish uchun juda issiq." }, hl: "too hot to drink" },
          {
            en: "Timur is old enough to drive.", tr: { ru: "Тимур достаточно взрослый, чтобы водить машину.", uz: "Temur mashina haydashga yetarlicha katta." }, hl: "old enough",
            note: { en: "enough comes AFTER the adjective.", ru: "enough стоит ПОСЛЕ прилагательного.", uz: "enough sifatdan KEYIN keladi." },
          },
          { en: "The room isn't big enough for twenty people.", tr: { ru: "Комната недостаточно большая для двадцати человек.", uz: "Xona yigirma kishi uchun yetarlicha katta emas." }, hl: "isn't big enough" },
          {
            en: "We don't have enough time.", tr: { ru: "У нас недостаточно времени.", uz: "Bizda yetarlicha vaqt yo‘q." }, hl: "enough time",
            note: { en: "enough comes BEFORE a noun.", ru: "enough стоит ПЕРЕД существительным.", uz: "enough otdan OLDIN keladi." },
          },
          { en: "Are there enough chairs for everyone?", tr: { ru: "Хватит ли стульев на всех?", uz: "Hammaga yetarlicha stul bormi?" }, hl: "enough chairs" },
          { en: "It's very cold today, but I like it.", tr: { ru: "Сегодня очень холодно, но мне нравится.", uz: "Bugun juda sovuq, lekin menga yoqadi." }, hl: "very cold" },
          { en: "It's too cold to swim in the lake.", tr: { ru: "Слишком холодно, чтобы купаться в озере.", uz: "Ko‘lda suzish uchun havo juda sovuq." }, hl: "too cold" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "enough", ipa: "/ɪˈnʌf/", pos: "determiner / adverb", def: { en: "as much or as many as you need", ru: "столько, сколько нужно", uz: "kerakli miqdorda" }, tr: { ru: "достаточно", uz: "yetarli" }, ex: "Do you have enough money for the ticket?", exTr: { ru: "У тебя достаточно денег на билет?", uz: "Chiptaga pulingiz yetadimi?" } },
          { w: "too", ipa: "/tuː/", pos: "adverb", def: { en: "more than is good or possible", ru: "больше, чем хорошо или возможно", uz: "yaxshi yoki mumkin bo‘lganidan ko‘proq" }, tr: { ru: "слишком", uz: "haddan tashqari, juda" }, ex: "These shoes are too big for me.", exTr: { ru: "Эти туфли мне слишком велики.", uz: "Bu oyoq kiyim menga juda katta." } },
          { w: "same", ipa: "/seɪm/", pos: "adjective", def: { en: "not different", ru: "не отличающийся", uz: "farq qilmaydigan" }, tr: { ru: "одинаковый, тот же", uz: "bir xil" }, ex: "We are in the same class.", exTr: { ru: "Мы в одном классе.", uz: "Biz bir sinfda o‘qiymiz." } },
          { w: "similar", ipa: "/ˈsɪm.ɪ.lə/", pos: "adjective", def: { en: "almost the same", ru: "почти такой же", uz: "deyarli bir xil" }, tr: { ru: "похожий", uz: "o‘xshash" }, ex: "Your bag is similar to mine.", exTr: { ru: "Твоя сумка похожа на мою.", uz: "Sumkang menikiga o‘xshaydi." } },
          { w: "loud", ipa: "/laʊd/", pos: "adjective", def: { en: "making a lot of noise", ru: "издающий много шума", uz: "ko‘p shovqin chiqaradigan" }, tr: { ru: "громкий", uz: "baland (ovoz)" }, ex: "The music is too loud — I can't hear you.", exTr: { ru: "Музыка слишком громкая — я тебя не слышу.", uz: "Musiqa juda baland — seni eshitmayapman." } },
          { w: "narrow", ipa: "/ˈnær.əʊ/", pos: "adjective", def: { en: "not wide; small from one side to the other", ru: "не широкий", uz: "keng emas" }, tr: { ru: "узкий", uz: "tor" }, ex: "The streets in old Bukhara are very narrow.", exTr: { ru: "Улицы в старой Бухаре очень узкие.", uz: "Eski Buxoroning ko‘chalari juda tor." } },
          { w: "wide", ipa: "/waɪd/", pos: "adjective", def: { en: "big from one side to the other", ru: "большой от края до края", uz: "bir chetidan ikkinchisigacha katta" }, tr: { ru: "широкий", uz: "keng" }, ex: "Is the door wide enough for the sofa?", exTr: { ru: "Дверь достаточно широкая для дивана?", uz: "Eshik divan uchun yetarlicha kengmi?" } },
          { w: "warm", ipa: "/wɔːm/", pos: "adjective", def: { en: "a little hot, in a nice way", ru: "приятно тёплый", uz: "yoqimli darajada issiq" }, tr: { ru: "тёплый", uz: "iliq" }, ex: "This coat isn't warm enough for Moscow.", exTr: { ru: "Это пальто недостаточно тёплое для Москвы.", uz: "Bu palto Moskva uchun yetarlicha issiq emas." } },
          { w: "strong", ipa: "/strɒŋ/", pos: "adjective", def: { en: "with a lot of power in the body", ru: "с большой физической силой", uz: "jismoniy kuchi ko‘p" }, tr: { ru: "сильный", uz: "kuchli" }, ex: "He isn't strong enough to carry the box.", exTr: { ru: "Он недостаточно сильный, чтобы нести коробку.", uz: "U qutini ko‘tarishga yetarlicha kuchli emas." } },
          { w: "ready", ipa: "/ˈred.i/", pos: "adjective", def: { en: "prepared to do something", ru: "подготовленный", uz: "tayyorlangan" }, tr: { ru: "готовый", uz: "tayyor" }, ex: "Is the plov ready yet?", exTr: { ru: "Плов уже готов?", uz: "Osh tayyor bo‘ldimi?" } },
          { w: "sweet", ipa: "/swiːt/", pos: "adjective", def: { en: "with the taste of sugar", ru: "со вкусом сахара", uz: "shakar ta’mli" }, tr: { ru: "сладкий", uz: "shirin" }, ex: "This melon is as sweet as honey.", exTr: { ru: "Эта дыня сладкая, как мёд.", uz: "Bu qovun asaldek shirin." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Anna", voice: "f", text: "What do you think of this jacket, Madina?", tr: { ru: "Как тебе эта куртка, Мадина?", uz: "Bu kurtka haqida nima deysan, Madina?" } },
          { who: "Madina", voice: "f2", text: "It's nice, but it's too small for you. Try the bigger one.", tr: { ru: "Симпатичная, но она тебе слишком мала. Примерь ту, что побольше.", uz: "Chiroyli, lekin senga juda kichik. Kattarog‘ini kiyib ko‘r." } },
          { who: "Anna", voice: "f", text: "OK… Yes, this one is big enough. But is it warm enough for winter in Moscow?", tr: { ru: "Хорошо… Да, эта достаточно большая. Но достаточно ли она тёплая для зимы в Москве?", uz: "Mayli… Ha, bu yetarlicha katta. Lekin Moskva qishi uchun yetarlicha issiqmi?" } },
          { who: "Madina", voice: "f2", text: "Hmm, it isn't as warm as your old coat.", tr: { ru: "Хм, она не такая тёплая, как твоё старое пальто.", uz: "Hmm, u eski paltongdek issiq emas." } },
          { who: "Anna", voice: "f", text: "And it's very expensive. I don't have enough money.", tr: { ru: "И она очень дорогая. У меня недостаточно денег.", uz: "Yana juda qimmat. Pulim yetmaydi." } },
          { who: "Madina", voice: "f2", text: "Then let's look at the black one. It's as warm as your coat and much cheaper.", tr: { ru: "Тогда давай посмотрим чёрную. Она такая же тёплая, как твоё пальто, и намного дешевле.", uz: "Unda qorasini ko‘raylik. U paltongdek issiq va ancha arzon." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Bukhara is as old than Samarkand.", right: "Bukhara is as old as Samarkand.",
            why: { en: "as … as, never as … than.", ru: "as … as, никогда не as … than.", uz: "as … as; as … than — XATO." },
          },
          {
            wrong: "I'm not enough old to drive.", right: "I'm not old enough to drive.",
            why: { en: "enough goes AFTER an adjective: old enough.", ru: "enough стоит ПОСЛЕ прилагательного: old enough.", uz: "enough sifatdan KEYIN keladi: old enough." },
          },
          {
            wrong: "The plov is too delicious!", right: "The plov is very delicious!",
            why: { en: "too means a problem. For something good, use very. In Russian «слишком» is also negative, but Uzbek «juda» can mean both very and too — be careful.", ru: "too означает проблему («слишком»). Для хорошего используйте very («очень»).", uz: "too muammoni bildiradi. O‘zbekcha “juda” ham very, ham too ma’nosida keladi, shuning uchun ehtiyot bo‘ling: yaxshi narsa uchun very ishlatiladi." },
          },
          {
            wrong: "My brother is not so tall like me.", right: "My brother is not as tall as me.",
            why: { en: "The pattern is not as … as. Don't use like here.", ru: "Конструкция — not as … as. like здесь не используется.", uz: "Qolip — not as … as. Bu yerda like ishlatilmaydi." },
          },
          {
            wrong: "This bag is to heavy for me.", right: "This bag is too heavy for me.",
            why: { en: "too (= more than OK) has two o's. to is a different word.", ru: "too (слишком) пишется с двумя o. to — другое слово.", uz: "too (haddan tashqari) ikkita o bilan yoziladi. to — boshqa so‘z." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e1", kind: "mc", instr: CHOOSE,
          prompt: "Aziz is 175 cm. His father is 175 cm too. Aziz is ___ his father.",
          options: ["as tall as", "taller than", "as taller as", "not as tall as"], answer: 0,
          wrong: {
            1: { en: "They are the same height, so not taller.", ru: "У них одинаковый рост, поэтому не taller.", uz: "Ularning bo‘yi bir xil, demak taller emas." },
            2: { en: "The adjective in as … as stays simple: as tall as.", ru: "В as … as прилагательное не меняется: as tall as.", uz: "as … as ichida sifat o‘zgarmaydi: as tall as." },
            3: { en: "not as … as means less, but they are the same.", ru: "not as … as значит «меньше», а они одинаковые.", uz: "not as … as “kamroq” degani, ular esa bir xil." },
          },
          hint: { en: "The same height → as … as.", ru: "Одинаковый рост → as … as.", uz: "Bo‘y bir xil → as … as." },
          why: { en: "Same = as + adjective + as: Aziz is as tall as his father.", ru: "Одинаково = as + прилагательное + as: Aziz is as tall as his father.", uz: "Bir xil = as + sifat + as: Aziz is as tall as his father." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e2", kind: "mc", instr: CHOOSE,
          prompt: "“Samarkand is not as big as Tashkent.” What does this mean?",
          options: ["Samarkand is bigger.", "Tashkent is bigger.", "They are the same size."], answer: 1,
          wrong: {
            0: { en: "not as big as = smaller.", ru: "not as big as = меньше.", uz: "not as big as = kichikroq." },
            2: { en: "That would be as big as, without not.", ru: "Это было бы as big as, без not.", uz: "Bu not siz as big as bo‘lardi." },
          },
          hint: { en: "not as … as = less.", ru: "not as … as = менее.", uz: "not as … as = kamroq." },
          why: { en: "Samarkand is not as big as Tashkent = Tashkent is bigger than Samarkand.", ru: "Samarkand is not as big as Tashkent = Ташкент больше Самарканда.", uz: "Samarkand is not as big as Tashkent = Toshkent Samarqanddan kattaroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e3", kind: "mc", instr: CHOOSE,
          prompt: "I can't drink this tea now. It's ___ hot.",
          options: ["very", "too", "enough"], answer: 1,
          wrong: {
            0: { en: "very hot is OK — but here there is a problem: I can't drink it.", ru: "very hot — нормально, а здесь проблема: я не могу пить.", uz: "very hot — mayli, lekin bu yerda muammo bor: icha olmayman." },
            2: { en: "enough comes after an adjective and means “as much as needed”.", ru: "enough стоит после прилагательного и значит «достаточно».", uz: "enough sifatdan keyin keladi va “yetarli” degani." },
          },
          hint: { en: "Is there a problem?", ru: "Есть ли проблема?", uz: "Muammo bormi?" },
          why: { en: "I can't drink it = a problem → too hot.", ru: "Я не могу пить = проблема → too hot.", uz: "Icha olmayman = muammo → too hot." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e4", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Sara is only 15. She isn't old ___ to drive a car.",
          answer: ["enough"],
          tr: { ru: "Саре всего 15. Она недостаточно взрослая, чтобы водить машину.", uz: "Sara bor-yo‘g‘i 15 yoshda. U mashina haydashga yetarlicha katta emas." },
          hint: { en: "adjective + ? + to + verb", ru: "прилагательное + ? + to + глагол", uz: "sifat + ? + to + fe’l" },
          why: { en: "not + adjective + enough: She isn't old enough to drive.", ru: "not + прилагательное + enough: She isn't old enough to drive.", uz: "not + sifat + enough: She isn't old enough to drive." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e5", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "We can't buy the car. We don't have ___ money.",
          answer: ["enough"],
          tr: { ru: "Мы не можем купить машину. У нас недостаточно денег.", uz: "Biz mashinani sotib ololmaymiz. Pulimiz yetarli emas." },
          hint: { en: "? + noun", ru: "? + существительное", uz: "? + ot" },
          why: { en: "enough goes before a noun: enough money.", ru: "enough стоит перед существительным: enough money.", uz: "enough otdan oldin keladi: enough money." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e6", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "My sister is ___ tall as my mother — they are both 165 centimetres.",
          answer: ["as"],
          tr: { ru: "Моя сестра такого же роста, как мама: у обеих 165 сантиметров.", uz: "Opam onamdek bo‘yli — ikkalasi ham 165 santimetr." },
          hint: { en: "The same → ? … as.", ru: "Одинаково → ? … as.", uz: "Bir xil → ? … as." },
          why: { en: "as + adjective + as = the same: as tall as.", ru: "as + прилагательное + as = одинаково: as tall as.", uz: "as + sifat + as = bir xil: as tall as." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e7", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni ma’nosi bilan moslang." },
          pairs: [
            { en: "It's too hot to sleep.", m: { en: "A problem: I can't sleep.", ru: "Проблема: я не могу спать.", uz: "Muammo: uxlay olmayman." } },
            { en: "It's very hot, but I like it.", m: { en: "Hot, but it's OK.", ru: "Жарко, но всё нормально.", uz: "Issiq, lekin mayli." } },
            { en: "It's warm enough to swim.", m: { en: "We can swim — the water is OK.", ru: "Можно купаться — вода подходящая.", uz: "Suzsa bo‘ladi — suv yetarlicha iliq." } },
            { en: "Today is as hot as yesterday.", m: { en: "The same temperature on both days.", ru: "Оба дня одинаковая температура.", uz: "Ikki kunda harorat bir xil." } },
          ],
          hint: { en: "too = problem, very = OK, enough = what we need, as … as = the same.", ru: "too = проблема, very = нормально, enough = сколько нужно, as … as = одинаково.", uz: "too = muammo, very = mayli, enough = kerakli darajada, as … as = bir xil." },
          why: { en: "too hot (a problem) · very hot (OK) · warm enough (what we need) · as hot as (the same).", ru: "too hot (проблема) · very hot (нормально) · warm enough (достаточно) · as hot as (одинаково).", uz: "too hot (muammo) · very hot (mayli) · warm enough (yetarli) · as hot as (bir xil)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e8", kind: "fix", instr: FIX,
          sentence: "This jacket is as warm than that one.", at: 5, answer: ["as"],
          hint: { en: "as … ?", ru: "as … ?", uz: "as … ?" },
          why: { en: "The pattern is as … as: This jacket is as warm as that one.", ru: "Конструкция as … as: This jacket is as warm as that one.", uz: "Qolip as … as: This jacket is as warm as that one." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e9", kind: "fix", instr: FIX,
          sentence: "The bag is to heavy to carry.", at: 3, answer: ["too"],
          hint: { en: "Two words sound the same here. Which one means “more than OK”?", ru: "Здесь два слова звучат одинаково. Какое значит «слишком»?", uz: "Bu yerda ikki so‘z bir xil eshitiladi. Qaysi biri “haddan tashqari” degani?" },
          why: { en: "too heavy (two o's) = more than OK. The second to (to carry) is correct.", ru: "too heavy (две o) = слишком тяжёлая. Второе to (to carry) правильное.", uz: "too heavy (ikkita o) = haddan tashqari og‘ir. Ikkinchi to (to carry) to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e10", kind: "fix", instr: FIX,
          sentence: "She isn't old enough for drive.", at: 4, answer: ["to"],
          hint: { en: "enough + ? + verb", ru: "enough + ? + глагол", uz: "enough + ? + fe’l" },
          why: { en: "Before a verb we use to: old enough to drive.", ru: "Перед глаголом нужно to: old enough to drive.", uz: "Fe’ldan oldin to kerak: old enough to drive." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e11", kind: "order", instr: ORDER_Q,
          words: ["Is", "this", "room", "big", "enough", "for", "three", "people?"],
          tr: { ru: "Эта комната достаточно большая для трёх человек?", uz: "Bu xona uch kishi uchun yetarlicha kattami?" },
          hint: { en: "Is + subject + adjective + enough + for …?", ru: "Is + подлежащее + прилагательное + enough + for …?", uz: "Is + ega + sifat + enough + for …?" },
          why: { en: "Is this room big enough for three people? — enough goes after big.", ru: "Is this room big enough for three people? — enough стоит после big.", uz: "Is this room big enough for three people? — enough big dan keyin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e12", kind: "order", instr: ORDER,
          words: ["My", "brother", "doesn't", "have", "enough", "time", "for", "sport."], extra: ["too"],
          tr: { ru: "У моего брата недостаточно времени на спорт.", uz: "Akamning sportga vaqti yetmaydi." },
          hint: { en: "enough + noun. One word is extra.", ru: "enough + существительное. Одно слово лишнее.", uz: "enough + ot. Bitta so‘z ortiqcha." },
          why: { en: "My brother doesn't have enough time for sport. enough comes before the noun time.", ru: "My brother doesn't have enough time for sport. enough стоит перед существительным time.", uz: "My brother doesn't have enough time for sport. enough time otidan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e13", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "The street is too narrow for a bus.",
            "Your bag is as heavy as mine.",
            "We don't have chairs enough.",
            "This melon is too sweet and delicious, I love it!",
            "Is the water warm enough to swim?",
          ], answer: [0, 1, 4],
          hint: { en: "Check the position of enough and the meaning of too.", ru: "Проверьте место enough и значение too.", uz: "enough ning o‘rni va too ning ma’nosini tekshiring." },
          why: { en: "chairs enough → enough chairs (enough before a noun). too sweet and delicious, I love it → very sweet (too means a problem). The other three are correct.", ru: "chairs enough → enough chairs (enough перед существительным). too sweet … I love it → very sweet (too — проблема). Остальные три — правильные.", uz: "chairs enough → enough chairs (enough otdan oldin). too sweet … I love it → very sweet (too — muammo). Qolgan uchtasi to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e14", kind: "listen", instr: LISTEN,
          say: "I wanted to buy the blue jacket, but it was too expensive. The black one wasn't as nice, but it was cheap enough, so I bought it.",
          prompt: "Which jacket did she buy?",
          options: ["The blue one", "The black one", "No jacket"], answer: 1,
          wrong: {
            0: { en: "The blue one was too expensive.", ru: "Синяя была слишком дорогой.", uz: "Ko‘ki juda qimmat edi." },
            2: { en: "Listen to the end: “so I bought it”.", ru: "Дослушайте до конца: «so I bought it».", uz: "Oxirigacha tinglang: “so I bought it”." },
          },
          hint: { en: "Which one was cheap enough?", ru: "Какая была достаточно дешёвой?", uz: "Qaysi biri yetarlicha arzon edi?" },
          why: { en: "The blue one was too expensive; the black one was cheap enough, so she bought it.", ru: "Синяя была слишком дорогой; чёрная — достаточно дешёвой, и она её купила.", uz: "Ko‘ki juda qimmat edi; qorasi yetarlicha arzon edi, shuning uchun u qorasini oldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-as-as-e15", kind: "dict", instr: DICT,
          say: "Is your coffee sweet enough?",
          answer: ["Is your coffee sweet enough?", "Is your coffee sweet enough"],
          hint: { en: "Five words. A question.", ru: "Пять слов. Вопрос.", uz: "Besh so‘z. Savol." },
          why: { en: "adjective + enough: sweet enough.", ru: "прилагательное + enough: sweet enough.", uz: "sifat + enough: sweet enough." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Pay attention to the weak “as” /əz/ in as … as.",
          ru: "Послушайте и повторите. Обратите внимание на безударное as /əz/ в as … as.",
          uz: "Tinglang va takrorlang. as … as dagi kuchsiz talaffuz qilinadigan as /əz/ ga e’tibor bering.",
        },
        lines: [
          { voice: "f", text: "My sister is as tall as my mother.", tr: { ru: "Моя сестра такая же высокая, как мама.", uz: "Opam onamdek bo‘yli." } },
          { voice: "m", text: "The bus isn't as fast as the metro.", tr: { ru: "Автобус не такой быстрый, как метро.", uz: "Avtobus metrodek tez emas." } },
          { voice: "f2", text: "This coat is too small for me.", tr: { ru: "Это пальто мне слишком мало.", uz: "Bu palto menga juda kichik." } },
          { voice: "m2", text: "I'm not old enough to drive.", tr: { ru: "Я недостаточно взрослый, чтобы водить.", uz: "Men mashina haydashga yetarlicha katta emasman." } },
          { voice: "f", text: "We don't have enough time today.", tr: { ru: "Сегодня у нас недостаточно времени.", uz: "Bugun vaqtimiz yetarli emas." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Write about your home or your town. Write 6–8 sentences. Use as … as, not as … as, too, enough + noun and adjective + enough.",
          ru: "Напишите о своём доме или городе. 6–8 предложений. Используйте as … as, not as … as, too, enough + существительное и прилагательное + enough.",
          uz: "Uyingiz yoki shahringiz haqida yozing. 6–8 ta gap. as … as, not as … as, too, enough + ot va sifat + enough ishlating.",
        },
        tips: [
          { en: "too = a problem; very = strong, but OK.", ru: "too = проблема; very = сильно, но нормально.", uz: "too = muammo; very = kuchli, lekin mayli." },
          { en: "big enough, but enough money.", ru: "big enough, но enough money.", uz: "big enough, lekin enough money." },
        ],
        model: "I live in a flat in Chilanzar with my parents and my brother. Our flat is not as big as my uncle's house, but it is big enough for four people. My room is too small for a desk and a sofa, so I study in the kitchen. Our street is very quiet, but it is too far from the metro. There are not enough shops near our home. The park near us is as beautiful as the parks in the city centre.",
        modelTr: {
          ru: "Я живу в квартире на Чиланзаре с родителями и братом. Наша квартира не такая большая, как дом моего дяди, но она достаточно большая для четырёх человек. Моя комната слишком маленькая для стола и дивана, поэтому я занимаюсь на кухне. Наша улица очень тихая, но она слишком далеко от метро. Рядом с домом недостаточно магазинов. Парк рядом с нами такой же красивый, как парки в центре города.",
          uz: "Men ota-onam va akam bilan Chilonzordagi kvartirada yashayman. Kvartiramiz amakimning uyidek katta emas, lekin to‘rt kishi uchun yetarlicha katta. Xonam stol va divan uchun juda kichik, shuning uchun oshxonada dars qilaman. Ko‘chamiz juda tinch, lekin metrodan juda uzoq. Uyimiz yaqinida do‘konlar yetarli emas. Yonimizdagi park shahar markazidagi parklardek go‘zal.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-as-as-q1", kind: "mc", instr: CHOOSE,
        prompt: "My phone isn't ___ yours.",
        options: ["as good as", "as better as", "as good than", "so good like"], answer: 0,
        hint: { en: "not as + simple adjective + as.", ru: "not as + простое прилагательное + as.", uz: "not as + oddiy sifat + as." },
        why: { en: "not as good as: the adjective stays simple, and we use as twice.", ru: "not as good as: прилагательное не меняется, as — дважды.", uz: "not as good as: sifat o‘zgarmaydi, as ikki marta keladi." },
      },
      {
        id: "a2-as-as-q2", kind: "mc", instr: CHOOSE,
        prompt: "These shoes are ___ — I need a bigger size.",
        options: ["too small", "small enough", "very small, so they are perfect"], answer: 0,
        hint: { en: "There is a problem.", ru: "Есть проблема.", uz: "Muammo bor." },
        why: { en: "I need a bigger size = a problem → too small.", ru: "Нужен размер больше = проблема → too small.", uz: "Kattaroq o‘lcham kerak = muammo → too small." },
      },
      {
        id: "a2-as-as-q3", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Is the door wide ___ for the new sofa?",
        answer: ["enough"],
        tr: { ru: "Дверь достаточно широкая для нового дивана?", uz: "Eshik yangi divan uchun yetarlicha kengmi?" },
        hint: { en: "adjective + ?", ru: "прилагательное + ?", uz: "sifat + ?" },
        why: { en: "adjective + enough: wide enough.", ru: "прилагательное + enough: wide enough.", uz: "sifat + enough: wide enough." },
      },
      {
        id: "a2-as-as-q4", kind: "fix", instr: FIX,
        sentence: "There aren't enough chair for all the guests.", at: 3, answer: ["chairs"],
        hint: { en: "enough + countable noun → plural.", ru: "enough + исчисляемое существительное → множественное число.", uz: "enough + sanaladigan ot → ko‘plik." },
        why: { en: "With countable nouns, enough takes the plural: enough chairs.", ru: "С исчисляемыми существительными после enough — множественное число: enough chairs.", uz: "Sanaladigan otlar bilan enough dan keyin ko‘plik keladi: enough chairs." },
      },
      {
        id: "a2-as-as-q5", kind: "order", instr: ORDER,
        words: ["The", "bus", "doesn't", "go", "as", "fast", "as", "the", "metro."],
        tr: { ru: "Автобус едет не так быстро, как метро.", uz: "Avtobus metrodek tez yurmaydi." },
        hint: { en: "verb + as + adjective/adverb + as.", ru: "глагол + as + прилагательное/наречие + as.", uz: "fe’l + as + sifat/ravish + as." },
        why: { en: "The bus doesn't go as fast as the metro (= the metro is faster).", ru: "The bus doesn't go as fast as the metro (= метро быстрее).", uz: "The bus doesn't go as fast as the metro (= metro tezroq)." },
      },
    ],
  },
  {
    id: "a2-city-country", level: "a2", unit: "a2-u5", title: "City or countryside?",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to describe life in a city and in a village with words like crowded, peaceful, traffic and public transport, and say which you prefer and why.",
      ru: "Вы сможете описывать жизнь в городе и в деревне с помощью слов crowded, peaceful, traffic, public transport и сказать, что вам нравится больше и почему.",
      uz: "Siz crowded, peaceful, traffic, public transport kabi so‘zlar yordamida shahar va qishloq hayotini tasvirlay olasiz hamda qaysi birini afzal ko‘rishingizni va nima uchunligini ayta olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Words for city and village life", ru: "Слова о жизни в городе и деревне", uz: "Shahar va qishloq hayoti haqidagi so‘zlar" },
        body: {
          en: "Some of the most useful words in this topic are uncountable nouns: traffic, pollution, nightlife, fresh air, public transport. They have no a/an and no plural -s. We say a lot of traffic, not many traffics. Learn words in pairs and groups: heavy traffic, fresh air, public transport, a crowded bus, a quiet village. Note: in the city, in a village, but in the countryside (with the).",
          ru: "Многие важные слова этой темы — неисчисляемые существительные: traffic (движение, пробки), pollution (загрязнение), nightlife (ночная жизнь), fresh air (свежий воздух), public transport (общественный транспорт). С ними не используется a/an и окончание -s: a lot of traffic, а НЕ many traffics. Учите слова сочетаниями: heavy traffic, fresh air, public transport, a crowded bus, a quiet village. Обратите внимание: in the city, in a village, но in the countryside (с the).",
          uz: "Bu mavzudagi eng kerakli so‘zlarning ba’zilari sanalmaydigan otlar: traffic (transport harakati, tirbandlik), pollution (ifloslanish), nightlife (tungi hayot), fresh air (toza havo), public transport (jamoat transporti). Ular bilan a/an ishlatilmaydi va -s qo‘shilmaydi: a lot of traffic, many traffics — XATO. So‘zlarni birikma holida yodlang: heavy traffic, fresh air, public transport, a crowded bus, a quiet village. E’tibor bering: in the city, in a village, lekin in the countryside (the bilan).",
        },
        rules: [
          { en: "Uncountable: traffic, pollution, nightlife, fresh air, public transport → a lot of / not much / some.", ru: "Неисчисляемые: traffic, pollution, nightlife, fresh air, public transport → a lot of / not much / some.", uz: "Sanalmaydigan: traffic, pollution, nightlife, fresh air, public transport → a lot of / not much / some." },
          { en: "Adjectives: crowded, noisy (city) ↔ peaceful, quiet (village); convenient = easy and useful for you.", ru: "Прилагательные: crowded, noisy (город) ↔ peaceful, quiet (деревня); convenient = удобный, практичный.", uz: "Sifatlar: crowded, noisy (shahar) ↔ peaceful, quiet (qishloq); convenient = qulay, foydali." },
          { en: "convenient (easy to use, near) is not comfortable (nice for your body): The metro is convenient. The sofa is comfortable.", ru: "convenient (удобно = практично, близко) ≠ comfortable (удобно = приятно телу): The metro is convenient. The sofa is comfortable.", uz: "convenient (qulay = amaliy, yaqin) ≠ comfortable (qulay = tanaga yoqimli): The metro is convenient. The sofa is comfortable." },
        ],
        pattern: "a lot of traffic · fresh air · public transport · in the countryside",
      },
      {
        t: "explain",
        head: { en: "Saying what you prefer", ru: "Как сказать, что вам больше нравится", uz: "Nimani afzal ko‘rishingizni aytish" },
        body: {
          en: "To talk about the good and bad sides of a place, use these phrases with comparatives: The good thing about the city is… The bad thing about the village is… There is more traffic in the city. The village is more peaceful. Finish with your opinion: I prefer the countryside because… Strategy: give one good point and one bad point for each place, then choose.",
          ru: "Чтобы рассказать о плюсах и минусах места, используйте эти фразы вместе со сравнительной степенью: The good thing about the city is… (плюс города в том, что…) The bad thing about the village is… (минус деревни в том, что…) There is more traffic in the city. The village is more peaceful. Закончите своим мнением: I prefer the countryside because… Стратегия: назовите один плюс и один минус каждого места, а потом сделайте выбор.",
          uz: "Biror joyning yaxshi va yomon tomonlari haqida gapirish uchun quyidagi iboralarni qiyosiy daraja bilan ishlating: The good thing about the city is… (shaharning yaxshi tomoni shundaki…) The bad thing about the village is… (qishloqning yomon tomoni shundaki…) There is more traffic in the city. The village is more peaceful. Oxirida fikringizni ayting: I prefer the countryside because… Strategiya: har bir joyning bitta yaxshi va bitta yomon tomonini ayting, keyin tanlang.",
        },
        rules: [
          { en: "The good / bad thing about + place + is (that) …", ru: "The good / bad thing about + место + is (that) …", uz: "The good / bad thing about + joy + is (that) …" },
          { en: "There is more / less + uncountable noun: more traffic, less pollution.", ru: "There is more / less + неисчисляемое: more traffic, less pollution.", uz: "There is more / less + sanalmaydigan ot: more traffic, less pollution." },
          { en: "I prefer + the city / the countryside + because …", ru: "I prefer + the city / the countryside + because …", uz: "I prefer + the city / the countryside + because …" },
        ],
        pattern: "The good thing about … is … · I prefer … because …",
      },
      {
        t: "examples",
        items: [
          { en: "The streets in the city centre are very crowded.", tr: { ru: "Улицы в центре города очень многолюдные.", uz: "Shahar markazidagi ko‘chalar juda gavjum." }, hl: "crowded" },
          { en: "Our flat is on a noisy street.", tr: { ru: "Наша квартира на шумной улице.", uz: "Kvartiramiz shovqinli ko‘chada." }, hl: "noisy" },
          { en: "My grandparents' village is small and peaceful.", tr: { ru: "Деревня моих бабушки и дедушки маленькая и спокойная.", uz: "Buvi-buvamning qishlog‘i kichik va osoyishta." }, hl: "peaceful" },
          {
            en: "There is a lot of traffic in Tashkent in the evening.", tr: { ru: "Вечером в Ташкенте сильное движение.", uz: "Kechqurun Toshkentda tirbandlik ko‘p bo‘ladi." }, hl: "a lot of traffic",
            note: { en: "traffic is uncountable: a lot of traffic, not many traffics.", ru: "traffic — неисчисляемое: a lot of traffic, а не many traffics.", uz: "traffic sanalmaydi: many traffics emas, a lot of traffic." },
          },
          { en: "Pollution from cars is a big problem in big cities.", tr: { ru: "Загрязнение от машин — большая проблема в крупных городах.", uz: "Mashinalardan chiqadigan ifloslanish katta shaharlarda katta muammo." }, hl: "Pollution" },
          { en: "In the countryside you can breathe fresh air.", tr: { ru: "За городом можно дышать свежим воздухом.", uz: "Qishloq joylarda toza havodan nafas olish mumkin." }, hl: "fresh air" },
          { en: "Public transport in Tashkent is cheap and fast.", tr: { ru: "Общественный транспорт в Ташкенте дешёвый и быстрый.", uz: "Toshkentdagi jamoat transporti arzon va tez." }, hl: "Public transport" },
          {
            en: "Living near the metro is very convenient.", tr: { ru: "Жить рядом с метро очень удобно.", uz: "Metro yaqinida yashash juda qulay." }, hl: "convenient",
            note: { en: "convenient = easy and practical. Not comfortable here.", ru: "convenient = удобно, практично. Здесь не comfortable.", uz: "convenient = qulay, amaliy. Bu yerda comfortable emas." },
          },
          { en: "Young people love the nightlife in big cities.", tr: { ru: "Молодёжь любит ночную жизнь больших городов.", uz: "Yoshlar katta shaharlarning tungi hayotini yaxshi ko‘radi." }, hl: "nightlife" },
          { en: "Cows and sheep are in the field behind the house.", tr: { ru: "Коровы и овцы в поле за домом.", uz: "Sigir va qo‘ylar uy orqasidagi dalada." }, hl: "field" },
          { en: "The good thing about the village is the fresh air.", tr: { ru: "Плюс деревни — свежий воздух.", uz: "Qishloqning yaxshi tomoni — toza havo." }, hl: "The good thing about" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "crowded", ipa: "/ˈkraʊ.dɪd/", pos: "adjective", def: { en: "full of people", ru: "полный людей", uz: "odamlar bilan to‘la" }, tr: { ru: "многолюдный, переполненный", uz: "gavjum, tiqilinch" }, ex: "The metro is very crowded at eight in the morning.", exTr: { ru: "В восемь утра метро переполнено.", uz: "Ertalab soat sakkizda metro juda tiqilinch bo‘ladi." } },
          { w: "noisy", ipa: "/ˈnɔɪ.zi/", pos: "adjective", def: { en: "with a lot of loud sounds", ru: "с большим количеством громких звуков", uz: "baland tovushlar ko‘p bo‘lgan" }, tr: { ru: "шумный", uz: "shovqinli" }, ex: "The city is noisier than the village.", exTr: { ru: "Город шумнее деревни.", uz: "Shahar qishloqdan shovqinliroq." } },
          { w: "peaceful", ipa: "/ˈpiːs.fəl/", pos: "adjective", def: { en: "quiet and calm, with no problems", ru: "тихий и спокойный", uz: "tinch va sokin" }, tr: { ru: "спокойный, мирный", uz: "osoyishta" }, ex: "Evenings in the village are very peaceful.", exTr: { ru: "Вечера в деревне очень спокойные.", uz: "Qishloqda kechqurunlar juda osoyishta." } },
          { w: "pollution", ipa: "/pəˈluː.ʃən/", pos: "noun (uncountable)", def: { en: "dirty air, water or land, often from cars and factories", ru: "грязный воздух, вода или земля — часто из-за машин и заводов", uz: "ko‘pincha mashina va zavodlardan bo‘ladigan havo, suv yoki yerning ifloslanishi" }, tr: { ru: "загрязнение", uz: "ifloslanish" }, ex: "There is less pollution in the countryside.", exTr: { ru: "За городом меньше загрязнения.", uz: "Qishloq joylarda ifloslanish kamroq." } },
          { w: "traffic", ipa: "/ˈtræf.ɪk/", pos: "noun (uncountable)", def: { en: "all the cars, buses and lorries on the roads", ru: "все машины и автобусы на дорогах", uz: "yo‘llardagi barcha mashina va avtobuslar" }, tr: { ru: "движение, пробки", uz: "transport harakati, tirbandlik" }, ex: "I was late because of the traffic.", exTr: { ru: "Я опоздал из-за пробок.", uz: "Tirbandlik sababli kechikdim." } },
          { w: "village", ipa: "/ˈvɪl.ɪdʒ/", pos: "noun", def: { en: "a very small town in the countryside", ru: "очень маленький населённый пункт за городом", uz: "qishloq joydagi juda kichik aholi punkti" }, tr: { ru: "деревня, кишлак", uz: "qishloq" }, ex: "My uncle lives in a village near Fergana.", exTr: { ru: "Мой дядя живёт в деревне под Ферганой.", uz: "Amakim Farg‘ona yaqinidagi qishloqda yashaydi." } },
          { w: "field", ipa: "/fiːld/", pos: "noun", def: { en: "an area of land for plants or animals on a farm", ru: "участок земли для растений или животных", uz: "o‘simlik yoki hayvonlar uchun yer maydoni" }, tr: { ru: "поле", uz: "dala" }, ex: "The farmers work in the fields all day.", exTr: { ru: "Фермеры весь день работают в полях.", uz: "Dehqonlar kun bo‘yi dalada ishlaydi." } },
          { w: "fresh air", ipa: "/ˌfreʃ ˈeə/", pos: "phrase", def: { en: "clean air from outside", ru: "чистый воздух на улице", uz: "tashqaridagi toza havo" }, tr: { ru: "свежий воздух", uz: "toza havo" }, ex: "Let's go to the mountains for some fresh air.", exTr: { ru: "Поехали в горы подышать свежим воздухом.", uz: "Toza havo olish uchun tog‘ga boraylik." } },
          { w: "public transport", ipa: "/ˌpʌb.lɪk ˈtræn.spɔːt/", pos: "phrase", def: { en: "buses, trains and the metro that everyone can use", ru: "автобусы, поезда и метро для всех", uz: "hamma foydalana oladigan avtobus, poyezd va metro" }, tr: { ru: "общественный транспорт", uz: "jamoat transporti" }, ex: "I go to work by public transport.", exTr: { ru: "Я езжу на работу на общественном транспорте.", uz: "Men ishga jamoat transportida boraman." } },
          { w: "nightlife", ipa: "/ˈnaɪt.laɪf/", pos: "noun (uncountable)", def: { en: "places to go in the evening: cafés, cinemas, concerts", ru: "места, куда можно пойти вечером: кафе, кино, концерты", uz: "kechqurun boriladigan joylar: kafe, kino, konsertlar" }, tr: { ru: "ночная жизнь", uz: "tungi hayot" }, ex: "There isn't much nightlife in our town.", exTr: { ru: "В нашем городке почти нет ночной жизни.", uz: "Shaharchamizda tungi hayot deyarli yo‘q." } },
          { w: "convenient", ipa: "/kənˈviː.ni.ənt/", pos: "adjective", def: { en: "easy and practical for you; near and quick", ru: "удобный, практичный: близко и быстро", uz: "amaliy jihatdan qulay: yaqin va tez" }, tr: { ru: "удобный (практичный)", uz: "qulay (amaliy)" }, ex: "The shop is very convenient — it's next to my house.", exTr: { ru: "Магазин очень удобный — он рядом с моим домом.", uz: "Do‘kon juda qulay — uyimning yonida." } },
          { w: "countryside", ipa: "/ˈkʌn.tri.saɪd/", pos: "noun", def: { en: "land outside towns and cities, with fields and villages", ru: "местность за городом с полями и деревнями", uz: "shahardan tashqaridagi dala va qishloqlar" }, tr: { ru: "сельская местность", uz: "qishloq joy" }, ex: "We spent the weekend in the countryside.", exTr: { ru: "Мы провели выходные за городом.", uz: "Dam olish kunlarini qishloq joyda o‘tkazdik." } },
        ],
      },
      {
        t: "reading",
        title: "Two homes",
        text: "Dilnoza lives in Tashkent with her parents. Their flat is in a busy area near the metro, so public transport is very convenient. She can get to school in fifteen minutes. There are shops, cafés and cinemas everywhere, and the nightlife is great for young people. But Tashkent is crowded and noisy, and there is a lot of traffic in the evening. In summer, the pollution from cars can be bad.\n\nEvery summer Dilnoza visits her grandparents in a small village near Fergana. Life there is very different. The village is peaceful, and the air is much fresher than in the city. Her grandfather grows vegetables in the fields behind the house. There is only one small shop, and the bus to the city goes only twice a day. There are no cinemas, so in the evening people sit outside, drink tea and talk.\n\n“The city is more exciting,” Dilnoza says, “but the village is better for a holiday. I love both!”",
        tr: {
          ru: "Дильноза живёт в Ташкенте с родителями. Их квартира в оживлённом районе рядом с метро, поэтому пользоваться общественным транспортом очень удобно. До школы она добирается за пятнадцать минут. Повсюду магазины, кафе и кинотеатры, а ночная жизнь отлично подходит молодёжи. Но Ташкент многолюдный и шумный, а вечером на дорогах много машин. Летом загрязнение от машин может быть сильным.\n\nКаждое лето Дильноза навещает бабушку и дедушку в маленькой деревне под Ферганой. Жизнь там совсем другая. Деревня спокойная, а воздух намного свежее, чем в городе. Дедушка выращивает овощи на полях за домом. Там только один маленький магазин, а автобус в город ходит всего два раза в день. Кинотеатров нет, поэтому по вечерам люди сидят на улице, пьют чай и разговаривают.\n\n«Город интереснее, — говорит Дильноза, — но деревня лучше для отдыха. Я люблю и то и другое!»",
          uz: "Dilnoza ota-onasi bilan Toshkentda yashaydi. Ularning kvartirasi metro yaqinidagi gavjum hududda, shuning uchun jamoat transportidan foydalanish juda qulay. U maktabga o‘n besh daqiqada yetib boradi. Hamma joyda do‘konlar, kafelar va kinoteatrlar bor, tungi hayot esa yoshlar uchun juda zo‘r. Lekin Toshkent gavjum va shovqinli, kechqurun esa tirbandlik ko‘p. Yozda mashinalardan chiqadigan ifloslanish kuchli bo‘lishi mumkin.\n\nHar yozda Dilnoza Farg‘ona yaqinidagi kichik qishloqda yashaydigan buvi-buvasinikiga boradi. U yerda hayot butunlay boshqacha. Qishloq osoyishta, havosi esa shahardagidan ancha toza. Buvasi uy orqasidagi dalada sabzavot yetishtiradi. U yerda faqat bitta kichik do‘kon bor, shaharga avtobus esa kuniga ikki marta qatnaydi. Kinoteatrlar yo‘q, shuning uchun kechqurunlari odamlar tashqarida o‘tirib, choy ichib suhbatlashadi.\n\n“Shahar qiziqarliroq, — deydi Dilnoza, — lekin dam olish uchun qishloq yaxshiroq. Men ikkalasini ham yaxshi ko‘raman!”",
        },
        note: { en: "Notice how the text uses comparatives (much fresher, more exciting, better) to compare the two places.", ru: "Обратите внимание, как в тексте используются сравнительные формы (much fresher, more exciting, better) для сравнения двух мест.", uz: "Matnda ikki joyni taqqoslash uchun qiyosiy daraja (much fresher, more exciting, better) qanday ishlatilganiga e’tibor bering." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "There are many traffics in the city.", right: "There is a lot of traffic in the city.",
            why: { en: "traffic is uncountable: no -s, use is and a lot of.", ru: "traffic — неисчисляемое: без -s, с is и a lot of.", uz: "traffic sanalmaydi: -s qo‘shilmaydi, is va a lot of ishlatiladi." },
          },
          {
            wrong: "It's very comfortable to live near the metro.", right: "It's very convenient to live near the metro.",
            why: { en: "Russian «удобно» and Uzbek «qulay» can mean both words. Practical, near, quick = convenient. Nice for your body (a chair, a bed) = comfortable.", ru: "Русское «удобно» переводится двумя словами. Практично, близко, быстро = convenient. Приятно телу (кресло, кровать) = comfortable.", uz: "O‘zbekcha “qulay” ikki xil tarjima qilinadi. Amaliy, yaqin, tez = convenient. Tanaga yoqimli (kreslo, karavot) = comfortable." },
          },
          {
            wrong: "My grandparents live in a countryside.", right: "My grandparents live in the countryside.",
            why: { en: "We say in the countryside, with the (but in a village).", ru: "Говорят in the countryside, с the (но in a village).", uz: "in the countryside deyiladi, the bilan (lekin in a village)." },
          },
          {
            wrong: "In the village there is a fresh air.", right: "In the village there is fresh air.",
            why: { en: "air is uncountable, so no a.", ru: "air — неисчисляемое, поэтому без a.", uz: "air sanalmaydi, shuning uchun a qo‘yilmaydi." },
          },
          {
            wrong: "The village is very peace.", right: "The village is very peaceful.",
            why: { en: "peace is a noun. After is + very we need the adjective: peaceful.", ru: "peace — существительное. После is + very нужно прилагательное: peaceful.", uz: "peace — ot. is + very dan keyin sifat kerak: peaceful." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "crowded", m: { en: "full of people", ru: "полный людей", uz: "odamlar bilan to‘la" } },
            { en: "peaceful", m: { en: "quiet and calm", ru: "тихий и спокойный", uz: "tinch va sokin" } },
            { en: "pollution", m: { en: "dirty air or water", ru: "грязный воздух или вода", uz: "iflos havo yoki suv" } },
            { en: "nightlife", m: { en: "places to go in the evening", ru: "куда пойти вечером", uz: "kechqurun boriladigan joylar" } },
            { en: "field", m: { en: "land on a farm for plants", ru: "земля на ферме для растений", uz: "fermadagi ekin yeri" } },
          ],
          hint: { en: "Think of the city and the village.", ru: "Подумайте о городе и деревне.", uz: "Shahar va qishloqni o‘ylang." },
          why: { en: "crowded = full of people; peaceful = calm; pollution = dirty air/water; nightlife = evening entertainment; field = farm land.", ru: "crowded — многолюдный; peaceful — спокойный; pollution — загрязнение; nightlife — ночная жизнь; field — поле.", uz: "crowded — gavjum; peaceful — osoyishta; pollution — ifloslanish; nightlife — tungi hayot; field — dala." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e2", kind: "mc", instr: CHOOSE,
          prompt: "There is a lot of ___ in the city centre in the evening — cars everywhere!",
          options: ["traffic", "traffics", "a traffic"], answer: 0,
          wrong: {
            1: { en: "traffic is uncountable — no -s.", ru: "traffic — неисчисляемое, без -s.", uz: "traffic sanalmaydi — -s qo‘shilmaydi." },
            2: { en: "No a with uncountable nouns.", ru: "С неисчисляемыми существительными a не ставится.", uz: "Sanalmaydigan otlar bilan a ishlatilmaydi." },
          },
          hint: { en: "Is traffic countable?", ru: "traffic исчисляемое?", uz: "traffic sanaladimi?" },
          why: { en: "a lot of traffic — traffic is uncountable.", ru: "a lot of traffic — traffic неисчисляемое.", uz: "a lot of traffic — traffic sanalmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e3", kind: "fill",
          instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Buses, trams and the metro are ___ transport.",
          answer: ["public"],
          tr: { ru: "Автобусы, трамваи и метро — это общественный транспорт.", uz: "Avtobus, tramvay va metro — jamoat transporti." },
          hint: { en: "Transport for everyone.", ru: "Транспорт для всех.", uz: "Hamma uchun transport." },
          why: { en: "public transport = buses, trains, the metro.", ru: "public transport — общественный транспорт.", uz: "public transport — jamoat transporti." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e4", kind: "fill",
          instr: { en: "Write one adjective.", ru: "Впишите одно прилагательное.", uz: "Bitta sifat yozing." },
          prompt: "It's so ___ here — no cars, no noise, only birds.",
          answer: ["peaceful", "quiet"],
          tr: { ru: "Здесь так спокойно — ни машин, ни шума, только птицы.", uz: "Bu yer juda osoyishta — mashina ham, shovqin ham yo‘q, faqat qushlar." },
          hint: { en: "The opposite of noisy.", ru: "Противоположность noisy.", uz: "noisy ning teskarisi." },
          why: { en: "No cars and no noise = peaceful (or quiet).", ru: "Нет машин и шума = peaceful (или quiet).", uz: "Mashina va shovqin yo‘q = peaceful (yoki quiet)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e5", kind: "fill",
          instr: { en: "Write the comparative of the adjective in brackets.", ru: "Напишите сравнительную степень прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy darajasini yozing." },
          prompt: "The city is ___ than the village. (noisy)",
          answer: ["noisier"],
          tr: { ru: "Город шумнее деревни.", uz: "Shahar qishloqdan shovqinliroq." },
          hint: { en: "Consonant + y → ier.", ru: "Согласная + y → ier.", uz: "Undosh + y → ier." },
          why: { en: "noisy → noisier.", ru: "noisy → noisier.", uz: "noisy → noisier." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e6", kind: "fix", instr: FIX,
          sentence: "There is a lot of traffics in Tashkent.", at: 5, answer: ["traffic"],
          hint: { en: "Is this noun countable?", ru: "Это существительное исчисляемое?", uz: "Bu ot sanaladimi?" },
          why: { en: "traffic is uncountable: a lot of traffic.", ru: "traffic неисчисляемое: a lot of traffic.", uz: "traffic sanalmaydi: a lot of traffic." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e7", kind: "fix", instr: FIX,
          sentence: "It's very comfortable to live near the metro.", at: 2, answer: ["convenient"],
          hint: { en: "Practical and quick, not nice for your body.", ru: "Практично и быстро, а не приятно телу.", uz: "Amaliy va tez, tanaga yoqimli emas." },
          why: { en: "Living near the metro is practical → convenient. comfortable is for chairs, beds, clothes.", ru: "Жить рядом с метро практично → convenient. comfortable — о креслах, кроватях, одежде.", uz: "Metro yaqinida yashash amaliy → convenient. comfortable — kreslo, karavot, kiyim haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e8", kind: "fix", instr: FIX,
          sentence: "My grandparents live in a countryside.", at: 4, answer: ["the"],
          hint: { en: "Which article do we use with countryside?", ru: "Какой артикль нужен с countryside?", uz: "countryside bilan qaysi artikl ishlatiladi?" },
          why: { en: "We always say in the countryside.", ru: "Всегда говорят in the countryside.", uz: "Doim in the countryside deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e9", kind: "mc",
          instr: { en: "Read “Two homes” and choose the correct answer.", ru: "Прочитайте текст «Two homes» и выберите правильный ответ.", uz: "“Two homes” matnini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "How often does the bus go from the village to the city?",
          options: ["Every hour", "Twice a day", "Once a week"], answer: 1,
          hint: { en: "Look at the second paragraph.", ru: "Посмотрите второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "“the bus to the city goes only twice a day”.", ru: "«the bus to the city goes only twice a day» — автобус ходит два раза в день.", uz: "“the bus to the city goes only twice a day” — avtobus kuniga ikki marta qatnaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e10", kind: "multi",
          instr: { en: "Read the text again. Choose all the things that are true about Tashkent.", ru: "Перечитайте текст. Выберите всё, что верно о Ташкенте.", uz: "Matnni qayta o‘qing. Toshkent haqida to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "In the text, Tashkent…",
          options: ["has convenient public transport.", "is peaceful.", "has a lot of traffic in the evening.", "has no cinemas.", "has good nightlife."], answer: [0, 2, 4],
          hint: { en: "Read the first paragraph only.", ru: "Читайте только первый абзац.", uz: "Faqat birinchi xatboshini o‘qing." },
          why: { en: "Tashkent: convenient public transport, a lot of traffic, great nightlife. Peaceful and no cinemas describe the village.", ru: "Ташкент: удобный транспорт, много машин, отличная ночная жизнь. «Спокойный» и «нет кинотеатров» — это о деревне.", uz: "Toshkent: qulay transport, tirbandlik ko‘p, tungi hayot zo‘r. “Osoyishta” va “kinoteatr yo‘q” — qishloq haqida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e11", kind: "mc",
          instr: { en: "Read the end of the text and choose the correct answer.", ru: "Прочитайте конец текста и выберите правильный ответ.", uz: "Matn oxirini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Dilnoza think?",
          options: ["The city is better for everything.", "The village is better for a holiday.", "She doesn't like the village."], answer: 1,
          wrong: {
            0: { en: "She says the city is more exciting, but not better for everything.", ru: "Она говорит, что город интереснее, но не лучше во всём.", uz: "U shahar qiziqarliroq deydi, lekin hamma narsada yaxshiroq demaydi." },
            2: { en: "She says “I love both!”", ru: "Она говорит: «I love both!» — люблю и то и другое.", uz: "U “I love both!” — ikkalasini ham yaxshi ko‘raman, deydi." },
          },
          hint: { en: "Read her words in the last paragraph.", ru: "Прочитайте её слова в последнем абзаце.", uz: "Oxirgi xatboshidagi uning so‘zlarini o‘qing." },
          why: { en: "“the village is better for a holiday. I love both!”", ru: "«the village is better for a holiday. I love both!» — деревня лучше для отдыха, а любит она и то и другое.", uz: "“the village is better for a holiday. I love both!”" },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e12", kind: "listen", instr: LISTEN,
          say: "I moved from the city to a village last year. It's much more peaceful here, but public transport isn't very good, so I bought a car.",
          prompt: "Why did he buy a car?",
          options: ["The village is too noisy.", "Public transport isn't very good.", "There is a lot of traffic."], answer: 1,
          wrong: {
            0: { en: "He says the village is much more peaceful.", ru: "Он говорит, что в деревне намного спокойнее.", uz: "U qishloq ancha osoyishta deydi." },
            2: { en: "He doesn't talk about traffic.", ru: "О пробках он не говорит.", uz: "U tirbandlik haqida gapirmaydi." },
          },
          hint: { en: "Listen for “so I bought a car”. What comes before it?", ru: "Слушайте «so I bought a car». Что перед этим?", uz: "“so I bought a car” ga quloq soling. Undan oldin nima deydi?" },
          why: { en: "“public transport isn't very good, so I bought a car”.", ru: "«public transport isn't very good, so I bought a car» — транспорт плохой, поэтому он купил машину.", uz: "“public transport isn't very good, so I bought a car” — transport yaxshi emas, shuning uchun mashina oldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e13", kind: "dict", instr: DICT,
          say: "The countryside is more peaceful than the city.",
          answer: ["The countryside is more peaceful than the city.", "The countryside is more peaceful than the city"],
          hint: { en: "Eight words. more + long adjective + than.", ru: "Восемь слов. more + длинное прилагательное + than.", uz: "Sakkiz so‘z. more + uzun sifat + than." },
          why: { en: "peaceful is long → more peaceful than.", ru: "peaceful длинное → more peaceful than.", uz: "peaceful uzun → more peaceful than." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-city-country-e14", kind: "order", instr: ORDER_Q,
          words: ["Which", "do", "you", "prefer,", "the", "city", "or", "the", "countryside?"],
          tr: { ru: "Что ты предпочитаешь: город или сельскую местность?", uz: "Qaysi birini afzal ko‘rasan: shaharnimi yoki qishloqnimi?" },
          hint: { en: "Which + do + you + verb, A or B?", ru: "Which + do + you + глагол, A or B?", uz: "Which + do + you + fe’l, A or B?" },
          why: { en: "Which do you prefer, the city or the countryside? — a question with two choices.", ru: "Which do you prefer, the city or the countryside? — вопрос с выбором из двух.", uz: "Which do you prefer, the city or the countryside? — ikki variantli savol." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read Timur's part aloud. Then answer Olga's questions with your own ideas.",
          ru: "Прочитайте вслух реплики Тимура. Затем ответьте на вопросы Ольги своими словами.",
          uz: "Temurning gaplarini ovoz chiqarib o‘qing. Keyin Olganing savollariga o‘z fikringiz bilan javob bering.",
        },
        lines: [
          { who: "Olga", voice: "f", text: "Which do you prefer, the city or the countryside?", tr: { ru: "Что ты предпочитаешь: город или деревню?", uz: "Qaysi birini afzal ko‘rasan: shaharnimi yoki qishloqnimi?" } },
          { who: "Timur", voice: "m", text: "I prefer the city. Public transport is more convenient, and there is more to do.", tr: { ru: "Я предпочитаю город. Транспорт удобнее, и есть чем заняться.", uz: "Men shaharni afzal ko‘raman. Transport qulayroq va qiladigan ishlar ko‘proq." } },
          { who: "Olga", voice: "f", text: "What's the bad thing about the city?", tr: { ru: "А что плохого в городе?", uz: "Shaharning yomon tomoni nima?" } },
          { who: "Timur", voice: "m", text: "It's too noisy, and there is a lot of traffic in the evening.", tr: { ru: "Там слишком шумно, и вечером много машин.", uz: "Juda shovqinli va kechqurun tirbandlik ko‘p." } },
          { who: "Olga", voice: "f", text: "And the good thing about the countryside?", tr: { ru: "А что хорошего в деревне?", uz: "Qishloqning yaxshi tomoni-chi?" } },
          { who: "Timur", voice: "m", text: "The fresh air. It's much more peaceful than the city.", tr: { ru: "Свежий воздух. Там намного спокойнее, чем в городе.", uz: "Toza havo. U yer shahardan ancha osoyishta." } },
        ],
      },
      {
        t: "write", min: 50,
        prompt: {
          en: "Where do you prefer to live: in the city or in the countryside? Write 6–8 sentences. Give one good thing and one bad thing about each place, then say what you prefer and why.",
          ru: "Где вы предпочитаете жить: в городе или в деревне? Напишите 6–8 предложений. Назовите один плюс и один минус каждого места, а затем скажите, что вы выбираете и почему.",
          uz: "Qayerda yashashni afzal ko‘rasiz: shahardami yoki qishloqdami? 6–8 ta gap yozing. Har bir joyning bitta yaxshi va bitta yomon tomonini ayting, keyin qaysi birini tanlashingizni va nima uchunligini yozing.",
        },
        tips: [
          { en: "Use words from the lesson: crowded, peaceful, traffic, fresh air, convenient.", ru: "Используйте слова урока: crowded, peaceful, traffic, fresh air, convenient.", uz: "Darsdagi so‘zlarni ishlating: crowded, peaceful, traffic, fresh air, convenient." },
          { en: "traffic, pollution and fresh air have no a and no -s.", ru: "traffic, pollution и fresh air — без a и без -s.", uz: "traffic, pollution va fresh air — a siz va -s siz." },
          { en: "Finish with: I prefer … because …", ru: "Закончите фразой: I prefer … because …", uz: "Oxirida yozing: I prefer … because …" },
        ],
        model: "I live in Tashkent, but my uncle lives in a village near Samarkand. The good thing about the city is public transport. It is cheap and convenient. The bad thing is the traffic, and the streets are often crowded. The good thing about the village is the fresh air, and it is much more peaceful. But there isn't much nightlife there. I prefer the city because I love cafés and cinemas, but I visit the village every summer.",
        modelTr: {
          ru: "Я живу в Ташкенте, а мой дядя живёт в деревне под Самаркандом. Плюс города — общественный транспорт. Он дешёвый и удобный. Минус — пробки, и улицы часто переполнены. Плюс деревни — свежий воздух, и там намного спокойнее. Но ночной жизни там почти нет. Я предпочитаю город, потому что люблю кафе и кино, но каждое лето езжу в деревню.",
          uz: "Men Toshkentda yashayman, amakim esa Samarqand yaqinidagi qishloqda yashaydi. Shaharning yaxshi tomoni — jamoat transporti. U arzon va qulay. Yomon tomoni — tirbandlik, ko‘chalar ham ko‘pincha gavjum. Qishloqning yaxshi tomoni — toza havo, u yer ancha osoyishta. Lekin u yerda tungi hayot deyarli yo‘q. Men shaharni afzal ko‘raman, chunki kafe va kinoni yaxshi ko‘raman, lekin har yozda qishloqqa boraman.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-city-country-q1", kind: "mc", instr: CHOOSE,
        prompt: "The bus was so ___ that I couldn't sit down.",
        options: ["crowded", "peaceful", "convenient"], answer: 0,
        hint: { en: "Too many people.", ru: "Слишком много людей.", uz: "Odam juda ko‘p." },
        why: { en: "crowded = full of people, so there was no place to sit.", ru: "crowded — переполненный, поэтому негде было сесть.", uz: "crowded — tiqilinch, shuning uchun o‘tirishga joy yo‘q edi." },
      },
      {
        id: "a2-city-country-q2", kind: "fill",
        instr: { en: "Write one word.", ru: "Впишите одно слово.", uz: "Bitta so‘z yozing." },
        prompt: "Cars and factories make a lot of ___ in big cities.",
        answer: ["pollution"],
        tr: { ru: "Машины и заводы сильно загрязняют большие города.", uz: "Mashinalar va zavodlar katta shaharlarda ko‘p ifloslanishga sabab bo‘ladi." },
        hint: { en: "Dirty air and water.", ru: "Грязный воздух и вода.", uz: "Iflos havo va suv." },
        why: { en: "pollution = dirty air, water or land.", ru: "pollution — загрязнение.", uz: "pollution — ifloslanish." },
      },
      {
        id: "a2-city-country-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["There are many traffics here.", "There is a lot of traffic here.", "There is a traffic here."], answer: 1,
        hint: { en: "traffic is uncountable.", ru: "traffic — неисчисляемое.", uz: "traffic sanalmaydi." },
        why: { en: "Uncountable: no a, no -s → There is a lot of traffic here.", ru: "Неисчисляемое: без a и -s → There is a lot of traffic here.", uz: "Sanalmaydigan: a siz, -s siz → There is a lot of traffic here." },
      },
      {
        id: "a2-city-country-q4", kind: "fix", instr: FIX,
        sentence: "The shop is very comfortable because it's next to my house.", at: 4, answer: ["convenient"],
        hint: { en: "Near and practical.", ru: "Близко и практично.", uz: "Yaqin va amaliy." },
        why: { en: "A shop near your house is convenient, not comfortable.", ru: "Магазин рядом с домом — convenient, а не comfortable.", uz: "Uy yonidagi do‘kon — comfortable emas, convenient." },
      },
      {
        id: "a2-city-country-q5", kind: "match",
        instr: { en: "Match the opposites.", ru: "Соедините противоположности.", uz: "Qarama-qarshi so‘zlarni moslang." },
        pairs: [
          { en: "noisy", m: { en: "quiet", ru: "quiet (тихий)", uz: "quiet (tinch)" } },
          { en: "crowded", m: { en: "empty", ru: "empty (пустой)", uz: "empty (bo‘sh)" } },
          { en: "city", m: { en: "countryside", ru: "countryside (сельская местность)", uz: "countryside (qishloq joy)" } },
          { en: "pollution", m: { en: "fresh air", ru: "fresh air (свежий воздух)", uz: "fresh air (toza havo)" } },
        ],
        hint: { en: "Think of a city and a village.", ru: "Подумайте о городе и деревне.", uz: "Shahar va qishloqni o‘ylang." },
        why: { en: "noisy ↔ quiet, crowded ↔ empty, city ↔ countryside, pollution ↔ fresh air.", ru: "Противоположности: noisy ↔ quiet, crowded ↔ empty, city ↔ countryside, pollution ↔ fresh air.", uz: "noisy ↔ quiet, crowded ↔ empty, city ↔ countryside, pollution ↔ fresh air." },
      },
    ],
  },
  {
    id: "a2-compare-write", level: "a2", unit: "a2-u5", title: "Writing: comparing two places",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a short text (80–100 words) comparing two places in four paragraphs, using both, also, but, however and whereas.",
      ru: "Вы сможете написать короткий текст (80–100 слов), сравнивающий два места, из четырёх абзацев, используя both, also, but, however и whereas.",
      uz: "Siz both, also, but, however va whereas yordamida ikki joyni taqqoslaydigan to‘rt xatboshidan iborat qisqa matn (80–100 so‘z) yoza olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A four-paragraph plan", ru: "План из четырёх абзацев", uz: "To‘rt xatbosh rejasi" },
        body: {
          en: "A good comparison has a clear plan. Paragraph 1 (introduction): name the two places and say why you know them. Paragraph 2 (similarities): what is the same? Paragraph 3 (differences): what is different? Use comparatives here. Paragraph 4 (conclusion): give your opinion — which place do you prefer, and why? Start each paragraph on a new line, and write 2–4 sentences in each one.",
          ru: "Хорошее сравнение строится по чёткому плану. Абзац 1 (вступление): назовите два места и скажите, откуда вы их знаете. Абзац 2 (сходства): что одинаково? Абзац 3 (различия): что отличается? Здесь используйте сравнительную степень. Абзац 4 (заключение): ваше мнение — какое место вам больше нравится и почему? Каждый абзац начинайте с новой строки и пишите в нём 2–4 предложения.",
          uz: "Yaxshi taqqoslash aniq rejaga asoslanadi. 1-xatbosh (kirish): ikki joyni nomlang va ularni qayerdan bilishingizni ayting. 2-xatbosh (o‘xshashliklar): nimasi bir xil? 3-xatbosh (farqlar): nimasi boshqacha? Bu yerda qiyosiy darajani ishlating. 4-xatbosh (xulosa): fikringizni bildiring — qaysi joyni afzal ko‘rasiz va nima uchun? Har bir xatboshini yangi qatordan boshlang va unda 2–4 ta gap yozing.",
        },
        rules: [
          { en: "1 Introduction: Tashkent and Samarkand are… I want to compare them.", ru: "1 Вступление: Tashkent and Samarkand are… I want to compare them.", uz: "1 Kirish: Tashkent and Samarkand are… I want to compare them." },
          { en: "2 Similarities: Both cities… · They are similar in some ways.", ru: "2 Сходства: Both cities… · They are similar in some ways.", uz: "2 O‘xshashliklar: Both cities… · They are similar in some ways." },
          { en: "3 Differences: However, there are also differences. A is bigger than B…", ru: "3 Различия: However, there are also differences. A is bigger than B…", uz: "3 Farqlar: However, there are also differences. A is bigger than B…" },
          { en: "4 Conclusion: In conclusion, … I prefer … because …", ru: "4 Заключение: In conclusion, … I prefer … because …", uz: "4 Xulosa: In conclusion, … I prefer … because …" },
        ],
        pattern: "introduction → similarities → differences → conclusion",
      },
      {
        t: "explain",
        head: { en: "Linking words: both, also, but, however, whereas", ru: "Слова-связки: both, also, but, however, whereas", uz: "Bog‘lovchi so‘zlar: both, also, but, however, whereas" },
        body: {
          en: "For similarities use both and also. Both goes before the noun (Both cities are…) or in the pattern both A and B. Also goes before the main verb or after be. For differences use but, however and whereas. but joins two parts of ONE sentence: Tashkent is big, but Khiva is small. However starts a NEW sentence and has a comma after it: However, Khiva is small. whereas (a preview of B1) joins two opposite facts in one sentence, often with a comma before it: Tashkent is modern, whereas Bukhara is ancient.",
          ru: "Для сходства используйте both и also. Both стоит перед существительным (Both cities are… — оба города…) или в конструкции both A and B. Also ставится перед основным глаголом или после be. Для различий — but, however и whereas. but соединяет две части ОДНОГО предложения: Tashkent is big, but Khiva is small. However начинает НОВОЕ предложение, после него ставится запятая: However, Khiva is small. whereas (знакомство с уровнем B1) соединяет два противоположных факта в одном предложении, обычно с запятой перед ним: Tashkent is modern, whereas Bukhara is ancient — Ташкент современный, тогда как Бухара древняя.",
          uz: "O‘xshashlik uchun both va also ishlatiladi. Both otdan oldin (Both cities are… — ikkala shahar ham…) yoki both A and B qolipida keladi. Also asosiy fe’ldan oldin yoki be dan keyin keladi. Farqlar uchun but, however va whereas ishlatiladi. but BITTA gapning ikki qismini bog‘laydi: Tashkent is big, but Khiva is small. However YANGI gapni boshlaydi va undan keyin vergul qo‘yiladi: However, Khiva is small. whereas (B1 darajasidan bir ko‘rinish) bir gapdagi ikki qarama-qarshi faktni bog‘laydi, odatda oldidan vergul qo‘yiladi: Tashkent is modern, whereas Bukhara is ancient — Toshkent zamonaviy, Buxoro esa qadimiy.",
        },
        rules: [
          { en: "Same: Both A and B are… · Both cities have… · Samarkand also has…", ru: "Сходство: Both A and B are… · Both cities have… · Samarkand also has…", uz: "O‘xshashlik: Both A and B are… · Both cities have… · Samarkand also has…" },
          { en: "Different, one sentence: A is …, but B is … / A is …, whereas B is …", ru: "Различие в одном предложении: A is …, but B is … / A is …, whereas B is …", uz: "Bir gapdagi farq: A is …, but B is … / A is …, whereas B is …" },
          { en: "Different, new sentence: A is … . However, B is …", ru: "Различие в новом предложении: A is … . However, B is …", uz: "Yangi gapdagi farq: A is … . However, B is …" },
          { en: "both A and B — never both A or B. Both + plural noun: both cities.", ru: "both A and B — никогда не both A or B. Both + множественное число: both cities.", uz: "both A and B; both A or B — XATO. Both + ko‘plik: both cities." },
        ],
        pattern: "Both … · also · …, but … · However, … · …, whereas …",
      },
      {
        t: "examples",
        items: [
          { en: "Both Tashkent and Samarkand are in Uzbekistan.", tr: { ru: "И Ташкент, и Самарканд находятся в Узбекистане.", uz: "Toshkent ham, Samarqand ham O‘zbekistonda joylashgan." }, hl: "Both Tashkent and Samarkand" },
          { en: "Both cities have big markets.", tr: { ru: "В обоих городах есть большие рынки.", uz: "Ikkala shaharda ham katta bozorlar bor." }, hl: "Both cities" },
          { en: "Samarkand also has many beautiful parks.", tr: { ru: "В Самарканде тоже много красивых парков.", uz: "Samarqandda ham ko‘plab go‘zal bog‘lar bor." }, hl: "also" },
          { en: "Tashkent is modern, but Samarkand is ancient.", tr: { ru: "Ташкент современный, а Самарканд древний.", uz: "Toshkent zamonaviy, Samarqand esa qadimiy." }, hl: ", but" },
          {
            en: "Tashkent has a metro. However, Samarkand doesn't have one.", tr: { ru: "В Ташкенте есть метро. Однако в Самарканде его нет.", uz: "Toshkentda metro bor. Biroq Samarqandda yo‘q." }, hl: "However,",
            note: { en: "However starts a new sentence and has a comma after it.", ru: "However начинает новое предложение, после него — запятая.", uz: "However yangi gapni boshlaydi, undan keyin vergul qo‘yiladi." },
          },
          {
            en: "Tashkent is very big, whereas Khiva is quite small.", tr: { ru: "Ташкент очень большой, тогда как Хива довольно маленькая.", uz: "Toshkent juda katta, Xiva esa ancha kichik." }, hl: "whereas",
            note: { en: "whereas = but, in a more formal, written style.", ru: "whereas = but, но в более книжном, письменном стиле.", uz: "whereas = but, lekin rasmiyroq, yozma uslubda." },
          },
          { en: "The two cities are similar in some ways.", tr: { ru: "Эти два города в чём-то похожи.", uz: "Bu ikki shahar ba’zi jihatlardan o‘xshash." }, hl: "similar" },
          { en: "The main difference is the size.", tr: { ru: "Главное различие — размер.", uz: "Asosiy farq — kattaligi." }, hl: "The main difference" },
          { en: "In my opinion, Bukhara is the most beautiful city in the country.", tr: { ru: "По-моему, Бухара — самый красивый город страны.", uz: "Menimcha, Buxoro mamlakatdagi eng go‘zal shahar." }, hl: "In my opinion" },
          { en: "In conclusion, I prefer Samarkand because it is quieter.", tr: { ru: "В заключение: я предпочитаю Самарканд, потому что там тише.", uz: "Xulosa qilib aytganda, men Samarqandni afzal ko‘raman, chunki u sokinroq." }, hl: "In conclusion" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "compare", ipa: "/kəmˈpeə/", pos: "verb", def: { en: "to look at two things and see how they are the same or different", ru: "смотреть, чем две вещи похожи и чем отличаются", uz: "ikki narsaning o‘xshash va farqli tomonlarini ko‘rib chiqish" }, tr: { ru: "сравнивать", uz: "taqqoslamoq" }, ex: "Let's compare these two phones.", exTr: { ru: "Давай сравним эти два телефона.", uz: "Keling, bu ikki telefonni taqqoslaymiz." } },
          { w: "similar", ipa: "/ˈsɪm.ɪ.lə/", pos: "adjective", def: { en: "almost the same", ru: "почти одинаковый", uz: "deyarli bir xil" }, tr: { ru: "похожий", uz: "o‘xshash" }, ex: "Bukhara and Khiva are similar in many ways.", exTr: { ru: "Бухара и Хива во многом похожи.", uz: "Buxoro va Xiva ko‘p jihatdan o‘xshash." } },
          { w: "different", ipa: "/ˈdɪf.ər.ənt/", pos: "adjective", def: { en: "not the same", ru: "не такой же", uz: "bir xil emas" }, tr: { ru: "разный, другой", uz: "boshqacha, har xil" }, ex: "Life in a village is very different from life in a city.", exTr: { ru: "Жизнь в деревне сильно отличается от жизни в городе.", uz: "Qishloq hayoti shahar hayotidan juda farq qiladi." } },
          { w: "difference", ipa: "/ˈdɪf.ər.əns/", pos: "noun", def: { en: "a way in which two things are not the same", ru: "то, чем две вещи отличаются", uz: "ikki narsaning farq qiladigan jihati" }, tr: { ru: "различие, разница", uz: "farq" }, ex: "The biggest difference is the weather.", exTr: { ru: "Самое большое различие — погода.", uz: "Eng katta farq — ob-havo." } },
          { w: "both", ipa: "/bəʊθ/", pos: "determiner", def: { en: "the two together; this one and that one", ru: "оба, и тот и другой", uz: "ikkalasi ham" }, tr: { ru: "оба", uz: "ikkalasi ham" }, ex: "Both my parents are teachers.", exTr: { ru: "Оба моих родителя — учителя.", uz: "Ota-onamning ikkalasi ham o‘qituvchi." } },
          { w: "also", ipa: "/ˈɔːl.səʊ/", pos: "adverb", def: { en: "in addition; too", ru: "также, тоже", uz: "shuningdek, ham" }, tr: { ru: "также", uz: "shuningdek" }, ex: "The city is also famous for its bread.", exTr: { ru: "Город также знаменит своим хлебом.", uz: "Shahar noni bilan ham mashhur." } },
          { w: "however", ipa: "/haʊˈev.ə/", pos: "adverb", def: { en: "but (at the start of a new sentence, with a comma)", ru: "однако (в начале нового предложения, с запятой)", uz: "biroq (yangi gap boshida, vergul bilan)" }, tr: { ru: "однако", uz: "biroq, ammo" }, ex: "The hotel was cheap. However, it was very noisy.", exTr: { ru: "Гостиница была дешёвой. Однако там было очень шумно.", uz: "Mehmonxona arzon edi. Biroq u juda shovqinli edi." } },
          { w: "whereas", ipa: "/weəˈræz/", pos: "conjunction", def: { en: "but, used to show that two facts are opposite", ru: "тогда как, а (противопоставляет два факта)", uz: "… esa, holbuki (ikki qarama-qarshi faktni bog‘laydi)" }, tr: { ru: "тогда как", uz: "… esa" }, ex: "My brother likes the city, whereas I prefer the countryside.", exTr: { ru: "Мой брат любит город, тогда как я предпочитаю деревню.", uz: "Akam shaharni yaxshi ko‘radi, men esa qishloqni afzal ko‘raman." } },
          { w: "prefer", ipa: "/prɪˈfɜː/", pos: "verb", def: { en: "to like one thing more than another", ru: "любить что-то больше, чем другое", uz: "bir narsani boshqasidan ko‘proq yoqtirmoq" }, tr: { ru: "предпочитать", uz: "afzal ko‘rmoq" }, ex: "I prefer tea to coffee.", exTr: { ru: "Я предпочитаю чай кофе.", uz: "Men kofedan ko‘ra choyni afzal ko‘raman." } },
          { w: "in my opinion", ipa: "/ɪn maɪ əˈpɪn.jən/", pos: "phrase", def: { en: "I think", ru: "по моему мнению, я думаю", uz: "menimcha, mening fikrimcha" }, tr: { ru: "по-моему", uz: "menimcha" }, ex: "In my opinion, the village is better for children.", exTr: { ru: "По-моему, деревня лучше для детей.", uz: "Menimcha, qishloq bolalar uchun yaxshiroq." } },
          { w: "in conclusion", ipa: "/ɪn kənˈkluː.ʒən/", pos: "phrase", def: { en: "words to start the last paragraph", ru: "слова, которыми начинают последний абзац", uz: "oxirgi xatboshini boshlaydigan so‘zlar" }, tr: { ru: "в заключение", uz: "xulosa qilib aytganda" }, ex: "In conclusion, both towns are great for a holiday.", exTr: { ru: "В заключение: оба города отлично подходят для отдыха.", uz: "Xulosa qilib aytganda, ikkala shahar ham dam olish uchun ajoyib." } },
        ],
      },
      {
        t: "reading",
        title: "Tashkent and Samarkand",
        text: "My family is from Samarkand, but now we live in Tashkent. They are two of the most important cities in Uzbekistan, and I want to compare them.\n\nThe two cities are similar in some ways. Both cities have hot summers and cold winters. Both are famous for their markets: Chorsu in Tashkent and Siyob in Samarkand. People in both cities are also very friendly and love guests.\n\nHowever, there are some big differences. Tashkent is the capital, and it is much bigger than Samarkand. It is a modern city with a metro, tall buildings and wide streets, whereas Samarkand is an ancient city with beautiful old buildings like the Registan. Tashkent is busier and noisier, but Samarkand is calmer. Life in Samarkand is also cheaper.\n\nIn conclusion, both cities are wonderful. For work and study, I prefer Tashkent because it is more convenient. But for a weekend, in my opinion, Samarkand is the best place to go.",
        tr: {
          ru: "Моя семья из Самарканда, но сейчас мы живём в Ташкенте. Это два самых важных города Узбекистана, и я хочу их сравнить.\n\nВ чём-то эти два города похожи. В обоих жаркое лето и холодная зима. Оба знамениты своими рынками: Чорсу в Ташкенте и Сиёб в Самарканде. Люди в обоих городах тоже очень дружелюбные и любят гостей.\n\nОднако есть и большие различия. Ташкент — столица, и он намного больше Самарканда. Это современный город с метро, высокими зданиями и широкими улицами, тогда как Самарканд — древний город с красивыми старинными зданиями, такими как Регистан. Ташкент более оживлённый и шумный, а Самарканд спокойнее. Жизнь в Самарканде также дешевле.\n\nВ заключение: оба города замечательные. Для работы и учёбы я предпочитаю Ташкент, потому что там удобнее. Но на выходные, по-моему, Самарканд — лучшее место.",
          uz: "Oilam Samarqanddan, lekin hozir biz Toshkentda yashaymiz. Ular O‘zbekistonning eng muhim shaharlaridan ikkitasi va men ularni taqqoslamoqchiman.\n\nBu ikki shahar ba’zi jihatlardan o‘xshash. Ikkala shaharda ham yoz issiq, qish sovuq. Ikkalasi ham bozorlari bilan mashhur: Toshkentda Chorsu, Samarqandda Siyob. Ikkala shahar odamlari ham juda samimiy va mehmondo‘st.\n\nBiroq katta farqlar ham bor. Toshkent — poytaxt va u Samarqanddan ancha katta. U metro, baland binolar va keng ko‘chalari bo‘lgan zamonaviy shahar, Samarqand esa Registon kabi go‘zal qadimiy binolari bo‘lgan qadimiy shahar. Toshkent gavjumroq va shovqinliroq, Samarqand esa sokinroq. Samarqandda hayot arzonroq ham.\n\nXulosa qilib aytganda, ikkala shahar ham ajoyib. Ish va o‘qish uchun men Toshkentni afzal ko‘raman, chunki u qulayroq. Lekin dam olish kunlari uchun, menimcha, Samarqand borishga eng yaxshi joy.",
        },
        note: {
          en: "This is a model text. Find the four paragraphs and the linking words: both, also, however, whereas, but, in conclusion.",
          ru: "Это образец текста. Найдите четыре абзаца и слова-связки: both, also, however, whereas, but, in conclusion.",
          uz: "Bu namuna matn. To‘rtta xatboshini va bog‘lovchi so‘zlarni toping: both, also, however, whereas, but, in conclusion.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Both city are in Uzbekistan.", right: "Both cities are in Uzbekistan.",
            why: { en: "both means two, so the noun is plural: both cities.", ru: "both означает «два», поэтому существительное во множественном числе: both cities.", uz: "both “ikkalasi” degani, shuning uchun ot ko‘plikda: both cities." },
          },
          {
            wrong: "Both Samarkand or Bukhara are ancient.", right: "Both Samarkand and Bukhara are ancient.",
            why: { en: "The pattern is both A and B, never both A or B.", ru: "Конструкция — both A and B, никогда не both A or B.", uz: "Qolip — both A and B; both A or B — XATO." },
          },
          {
            wrong: "Tashkent is big, however Khiva is small.", right: "Tashkent is big. However, Khiva is small.",
            why: { en: "However starts a new sentence and needs a comma after it. In one sentence, use but or whereas.", ru: "However начинает новое предложение, и после него нужна запятая. В одном предложении используйте but или whereas.", uz: "However yangi gapni boshlaydi va undan keyin vergul kerak. Bir gap ichida but yoki whereas ishlating." },
          },
          {
            wrong: "Samarkand has also a lot of parks.", right: "Samarkand also has a lot of parks.",
            why: { en: "also goes before the main verb (also has), but after be (is also).", ru: "also стоит перед основным глаголом (also has), но после be (is also).", uz: "also asosiy fe’ldan oldin keladi (also has), lekin be dan keyin (is also)." },
          },
          {
            wrong: "In my opinion, I think Bukhara is better.", right: "In my opinion, Bukhara is better.",
            why: { en: "In my opinion already means I think. Use one of them, not both.", ru: "In my opinion уже значит «я думаю». Используйте что-то одно.", uz: "In my opinion allaqachon “menimcha” degani. Faqat bittasini ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e1", kind: "match",
          instr: { en: "Match each paragraph with what it does.", ru: "Соедините каждый абзац с его задачей.", uz: "Har bir xatboshini uning vazifasi bilan moslang." },
          pairs: [
            { en: "Paragraph 1 — introduction", m: { en: "names the two places", ru: "называет два места", uz: "ikki joyni nomlaydi" } },
            { en: "Paragraph 2 — similarities", m: { en: "says what is the same", ru: "говорит, что одинаково", uz: "nimasi bir xilligini aytadi" } },
            { en: "Paragraph 3 — differences", m: { en: "says what is different", ru: "говорит, что отличается", uz: "nimasi farq qilishini aytadi" } },
            { en: "Paragraph 4 — conclusion", m: { en: "gives the writer's opinion", ru: "даёт мнение автора", uz: "muallifning fikrini bildiradi" } },
          ],
          hint: { en: "Remember the four-paragraph plan.", ru: "Вспомните план из четырёх абзацев.", uz: "To‘rt xatbosh rejasini eslang." },
          why: { en: "introduction → similarities → differences → conclusion (your opinion).", ru: "вступление → сходства → различия → заключение (ваше мнение).", uz: "kirish → o‘xshashliklar → farqlar → xulosa (fikringiz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e2", kind: "mc",
          instr: { en: "Read “Tashkent and Samarkand” and choose the correct answer.", ru: "Прочитайте текст «Tashkent and Samarkand» и выберите правильный ответ.", uz: "“Tashkent and Samarkand” matnini o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What is the same in both cities?",
          options: ["They both have a metro.", "They are both famous for their markets.", "They are both very big."], answer: 1,
          wrong: {
            0: { en: "Only Tashkent has a metro.", ru: "Метро есть только в Ташкенте.", uz: "Metro faqat Toshkentda bor." },
            2: { en: "Tashkent is much bigger than Samarkand.", ru: "Ташкент намного больше Самарканда.", uz: "Toshkent Samarqanddan ancha katta." },
          },
          hint: { en: "Look at paragraph 2.", ru: "Посмотрите абзац 2.", uz: "2-xatboshiga qarang." },
          why: { en: "“Both are famous for their markets: Chorsu … and Siyob …”.", ru: "«Both are famous for their markets: Chorsu … and Siyob …» — оба знамениты рынками.", uz: "“Both are famous for their markets: Chorsu … and Siyob …” — ikkalasi ham bozorlari bilan mashhur." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e3", kind: "multi",
          instr: { en: "Read paragraph 3 again. Choose all the differences that the writer gives.", ru: "Перечитайте абзац 3. Выберите все различия, которые называет автор.", uz: "3-xatboshini qayta o‘qing. Muallif aytgan barcha farqlarni tanlang." },
          prompt: "According to the text…",
          options: ["Tashkent is bigger.", "Samarkand has a metro.", "Life in Samarkand is cheaper.", "Tashkent is an ancient city.", "Tashkent is noisier."], answer: [0, 2, 4],
          hint: { en: "Check each fact in the text.", ru: "Проверьте каждый факт по тексту.", uz: "Har bir faktni matndan tekshiring." },
          why: { en: "Tashkent is much bigger and noisier; life in Samarkand is cheaper. Tashkent (not Samarkand) has the metro, and Samarkand (not Tashkent) is the ancient city.", ru: "Ташкент намного больше и шумнее; жизнь в Самарканде дешевле. Метро есть в Ташкенте (а не в Самарканде), а древний город — Самарканд.", uz: "Toshkent ancha katta va shovqinliroq; Samarqandda hayot arzonroq. Metro Toshkentda (Samarqandda emas), qadimiy shahar esa Samarqand." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e4", kind: "mc",
          instr: { en: "Read the conclusion and choose the correct answer.", ru: "Прочитайте заключение и выберите правильный ответ.", uz: "Xulosani o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why does the writer prefer Tashkent for work and study?",
          options: ["It is more convenient.", "It is cheaper.", "It is calmer."], answer: 0,
          hint: { en: "Find the word because.", ru: "Найдите слово because.", uz: "because so‘zini toping." },
          why: { en: "“I prefer Tashkent because it is more convenient.”", ru: "«I prefer Tashkent because it is more convenient» — там удобнее.", uz: "“I prefer Tashkent because it is more convenient” — u yerda qulayroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e5", kind: "fill",
          instr: { en: "Write one linking word.", ru: "Впишите одно слово-связку.", uz: "Bitta bog‘lovchi so‘z yozing." },
          prompt: "___ Tashkent and Bukhara have beautiful parks.",
          answer: ["Both"],
          tr: { ru: "И в Ташкенте, и в Бухаре есть красивые парки.", uz: "Toshkentda ham, Buxoroda ham go‘zal bog‘lar bor." },
          hint: { en: "… A and B = the two together.", ru: "… A and B = и то и другое.", uz: "… A and B = ikkalasi ham." },
          why: { en: "both A and B shows a similarity: Both Tashkent and Bukhara have beautiful parks.", ru: "both A and B показывает сходство: Both Tashkent and Bukhara have beautiful parks.", uz: "both A and B o‘xshashlikni ko‘rsatadi: Both Tashkent and Bukhara have beautiful parks." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e6", kind: "fill",
          instr: { en: "Write one linking word.", ru: "Впишите одно слово-связку.", uz: "Bitta bog‘lovchi so‘z yozing." },
          prompt: "Tashkent has a metro. ___, Bukhara doesn't have one.",
          answer: ["However"],
          tr: { ru: "В Ташкенте есть метро. Однако в Бухаре его нет.", uz: "Toshkentda metro bor. Biroq Buxoroda yo‘q." },
          hint: { en: "A new sentence + a comma.", ru: "Новое предложение + запятая.", uz: "Yangi gap + vergul." },
          why: { en: "However, + a difference, at the start of a new sentence.", ru: "However, + различие в начале нового предложения.", uz: "However, + farq, yangi gap boshida." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e7", kind: "fill",
          instr: { en: "Write one linking word that shows a difference.", ru: "Впишите одно слово-связку, которое показывает различие.", uz: "Farqni ko‘rsatadigan bitta bog‘lovchi so‘z yozing." },
          prompt: "Tashkent is modern, ___ Khiva is ancient.",
          answer: ["whereas", "but", "while"],
          tr: { ru: "Ташкент современный, тогда как Хива древняя.", uz: "Toshkent zamonaviy, Xiva esa qadimiy." },
          hint: { en: "Two opposite facts in one sentence.", ru: "Два противоположных факта в одном предложении.", uz: "Bir gapda ikki qarama-qarshi fakt." },
          why: { en: "whereas (or but) joins two opposite facts in one sentence.", ru: "whereas (или but) соединяет два противоположных факта в одном предложении.", uz: "whereas (yoki but) bir gapdagi ikki qarama-qarshi faktni bog‘laydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e8", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["Moscow is big however it is cold.", "Moscow is big. However, it is very cold in winter.", "Moscow is big. However it, is cold."], answer: 1,
          wrong: {
            0: { en: "However can't join two parts of one sentence like but. Start a new sentence.", ru: "However не соединяет части одного предложения, как but. Начните новое предложение.", uz: "However but kabi bitta gapning qismlarini bog‘lamaydi. Yangi gap boshlang." },
            2: { en: "The comma goes straight after However.", ru: "Запятая ставится сразу после However.", uz: "Vergul darhol However dan keyin qo‘yiladi." },
          },
          hint: { en: "New sentence, then However + comma.", ru: "Новое предложение, затем However + запятая.", uz: "Yangi gap, keyin However + vergul." },
          why: { en: "Moscow is big. However, it is very cold in winter. — new sentence, comma after However.", ru: "Moscow is big. However, it is very cold in winter. — новое предложение и запятая после However.", uz: "Moscow is big. However, it is very cold in winter. — yangi gap va However dan keyin vergul." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e9", kind: "fix", instr: FIX,
          sentence: "Both city are famous for their bread.", at: 1, answer: ["cities"],
          hint: { en: "both = two.", ru: "both = два.", uz: "both = ikkita." },
          why: { en: "both + plural noun: Both cities are famous for their bread.", ru: "both + множественное число: Both cities are famous for their bread.", uz: "both + ko‘plik: Both cities are famous for their bread." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e10", kind: "fix", instr: FIX,
          sentence: "Both Samarkand or Bukhara are ancient cities.", at: 2, answer: ["and"],
          hint: { en: "both A … B", ru: "both A … B", uz: "both A … B" },
          why: { en: "The pattern is both A and B.", ru: "Конструкция — both A and B.", uz: "Qolip — both A and B." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e11", kind: "order", instr: ORDER,
          words: ["I", "prefer", "Tashkent", "because", "it", "is", "more", "convenient."],
          tr: { ru: "Я предпочитаю Ташкент, потому что там удобнее.", uz: "Men Toshkentni afzal ko‘raman, chunki u qulayroq." },
          hint: { en: "I prefer + place + because + reason.", ru: "I prefer + место + because + причина.", uz: "I prefer + joy + because + sabab." },
          why: { en: "A good last sentence: I prefer Tashkent because it is more convenient.", ru: "Хорошее заключительное предложение: I prefer Tashkent because it is more convenient.", uz: "Yaxshi yakuniy gap: I prefer Tashkent because it is more convenient." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e12", kind: "listen", instr: LISTEN,
          say: "Moscow and London are both big capital cities. Moscow is colder in winter, whereas London gets more rain.",
          prompt: "Which city gets more rain?",
          options: ["Moscow", "London", "Both cities get the same rain."], answer: 1,
          wrong: {
            0: { en: "Moscow is colder in winter, but it doesn't get more rain.", ru: "В Москве холоднее зимой, но дождей больше не там.", uz: "Moskva qishda sovuqroq, lekin yomg‘ir u yerda ko‘proq emas." },
            2: { en: "whereas shows a difference, not a similarity.", ru: "whereas показывает различие, а не сходство.", uz: "whereas o‘xshashlikni emas, farqni ko‘rsatadi." },
          },
          hint: { en: "Listen to the part after whereas.", ru: "Слушайте часть после whereas.", uz: "whereas dan keyingi qismga quloq soling." },
          why: { en: "“whereas London gets more rain”.", ru: "«whereas London gets more rain» — в Лондоне больше дождей.", uz: "“whereas London gets more rain” — Londonda yomg‘ir ko‘proq yog‘adi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e13", kind: "dict", instr: DICT,
          say: "However, life in the village is cheaper.",
          answer: ["However, life in the village is cheaper.", "However life in the village is cheaper."],
          hint: { en: "Seven words. A comma after the first word.", ru: "Семь слов. Запятая после первого слова.", uz: "Yetti so‘z. Birinchi so‘zdan keyin vergul." },
          why: { en: "However, + new sentence: However, life in the village is cheaper.", ru: "However, + новое предложение: However, life in the village is cheaper.", uz: "However, + yangi gap: However, life in the village is cheaper." },
        },
      },
      {
        t: "ex", ex: {
          id: "a2-compare-write-e14", kind: "mc", instr: CHOOSE,
          prompt: "You want to write about a DIFFERENCE. Which word do you use?",
          options: ["both", "also", "whereas"], answer: 2,
          wrong: {
            0: { en: "both shows that two things are the same.", ru: "both показывает, что две вещи одинаковы.", uz: "both ikki narsa bir xil ekanini bildiradi." },
            1: { en: "also adds a similar fact.", ru: "also добавляет похожий факт.", uz: "also o‘xshash faktni qo‘shadi." },
          },
          hint: { en: "Which word means but?", ru: "Какое слово значит but?", uz: "Qaysi so‘z but ma’nosida?" },
          why: { en: "whereas, but and however show differences; both and also show similarities.", ru: "whereas, but и however — для различий; both и also — для сходства.", uz: "whereas, but va however — farqlar uchun; both va also — o‘xshashlik uchun." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful sentences for a comparison. Then say them about two places you know.",
          ru: "Послушайте и повторите полезные фразы для сравнения. Затем скажите их о двух местах, которые вы знаете.",
          uz: "Taqqoslash uchun foydali gaplarni tinglang va takrorlang. Keyin ularni o‘zingiz biladigan ikki joy haqida ayting.",
        },
        lines: [
          { voice: "f", text: "I want to compare Tashkent and Samarkand.", tr: { ru: "Я хочу сравнить Ташкент и Самарканд.", uz: "Men Toshkent va Samarqandni taqqoslamoqchiman." } },
          { voice: "m", text: "Both cities have hot summers.", tr: { ru: "В обоих городах жаркое лето.", uz: "Ikkala shaharda ham yoz issiq." } },
          { voice: "f2", text: "However, there are some big differences.", tr: { ru: "Однако есть и большие различия.", uz: "Biroq katta farqlar ham bor." } },
          { voice: "m2", text: "Tashkent is modern, whereas Samarkand is ancient.", tr: { ru: "Ташкент современный, тогда как Самарканд древний.", uz: "Toshkent zamonaviy, Samarqand esa qadimiy." } },
          { voice: "f", text: "In conclusion, I prefer Samarkand because it is calmer.", tr: { ru: "В заключение: я предпочитаю Самарканд, потому что там спокойнее.", uz: "Xulosa qilib aytganda, men Samarqandni afzal ko‘raman, chunki u sokinroq." } },
        ],
      },
      {
        t: "write", min: 80,
        prompt: {
          en: "Compare two places you know: two cities, your town and a city, or a city and a village. Write 80–100 words in four paragraphs: introduction, similarities, differences, conclusion. Use both, also, but, however and whereas, and at least two comparatives.",
          ru: "Сравните два места, которые вы знаете: два города, ваш город и столицу или город и деревню. Напишите 80–100 слов в четырёх абзацах: вступление, сходства, различия, заключение. Используйте both, also, but, however и whereas и как минимум две сравнительные формы.",
          uz: "O‘zingiz biladigan ikki joyni taqqoslang: ikki shahar, o‘z shahringiz va boshqa shahar yoki shahar va qishloq. To‘rt xatboshida 80–100 so‘z yozing: kirish, o‘xshashliklar, farqlar, xulosa. both, also, but, however va whereas so‘zlarini hamda kamida ikkita qiyosiy daraja shaklini ishlating.",
        },
        tips: [
          { en: "Plan first: write 2–3 notes for each paragraph, then write the text.", ru: "Сначала план: 2–3 заметки на каждый абзац, потом текст.", uz: "Avval reja: har bir xatbosh uchun 2–3 ta qayd yozing, keyin matnni yozing." },
          { en: "However, starts a new sentence; but and whereas join two parts of one sentence.", ru: "However, начинает новое предложение; but и whereas соединяют части одного предложения.", uz: "However, yangi gapni boshlaydi; but va whereas bitta gapning qismlarini bog‘laydi." },
          { en: "Finish with your opinion: In conclusion, I prefer … because …", ru: "Закончите своим мнением: In conclusion, I prefer … because …", uz: "Fikringiz bilan yakunlang: In conclusion, I prefer … because …" },
        ],
        model: "I live in Fergana, and last summer I visited my aunt in Moscow. I want to compare these two cities.\n\nThe two cities are similar in some ways. Both cities have beautiful parks, and people in both places like walking in the evening. Both cities also have good universities.\n\nHowever, there are many differences. Moscow is much bigger and busier than Fergana. It has a huge metro, whereas in Fergana people travel by bus or taxi. Moscow is cold and snowy in winter, but Fergana is warm and sunny for most of the year. Moscow is also more expensive.\n\nIn conclusion, Moscow is more exciting, but I prefer Fergana because it is quieter and my family is there.",
        modelTr: {
          ru: "Я живу в Фергане, а прошлым летом я ездил к тёте в Москву. Я хочу сравнить эти два города.\n\nВ чём-то эти города похожи. В обоих городах красивые парки, и люди в обоих местах любят гулять вечером. В обоих городах также есть хорошие университеты.\n\nОднако различий много. Москва намного больше и оживлённее Ферганы. Там огромное метро, тогда как в Фергане люди ездят на автобусе или такси. Зимой в Москве холодно и снежно, а в Фергане почти весь год тепло и солнечно. Москва также дороже.\n\nВ заключение: Москва интереснее, но я предпочитаю Фергану, потому что там тише и там моя семья.",
          uz: "Men Farg‘onada yashayman, o‘tgan yozda esa Moskvaga xolamnikiga bordim. Men bu ikki shaharni taqqoslamoqchiman.\n\nBu ikki shahar ba’zi jihatlardan o‘xshash. Ikkala shaharda ham go‘zal bog‘lar bor va ikkala joyda ham odamlar kechqurun sayr qilishni yaxshi ko‘radi. Ikkala shaharda yaxshi universitetlar ham bor.\n\nBiroq farqlar ko‘p. Moskva Farg‘onadan ancha katta va gavjumroq. U yerda ulkan metro bor, Farg‘onada esa odamlar avtobus yoki taksida yuradi. Qishda Moskva sovuq va qorli, Farg‘ona esa yilning ko‘p qismida iliq va quyoshli. Moskva qimmatroq ham.\n\nXulosa qilib aytganda, Moskva qiziqarliroq, lekin men Farg‘onani afzal ko‘raman, chunki u sokinroq va oilam o‘sha yerda.",
        },
      },
    ],
    quiz: [
      {
        id: "a2-compare-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "What do we write in the conclusion?",
        options: ["The names of the two places only", "Our opinion: which place we prefer and why", "A list of all the differences"], answer: 1,
        hint: { en: "The last paragraph.", ru: "Последний абзац.", uz: "Oxirgi xatbosh." },
        why: { en: "The conclusion gives your opinion: In conclusion, I prefer … because …", ru: "В заключении — ваше мнение: In conclusion, I prefer … because …", uz: "Xulosada fikringiz yoziladi: In conclusion, I prefer … because …" },
      },
      {
        id: "a2-compare-write-q2", kind: "fill",
        instr: { en: "Write one linking word.", ru: "Впишите одно слово-связку.", uz: "Bitta bog‘lovchi so‘z yozing." },
        prompt: "Samarkand is ancient. Bukhara is ___ very old.",
        answer: ["also"],
        tr: { ru: "Самарканд древний. Бухара тоже очень старая.", uz: "Samarqand qadimiy. Buxoro ham juda qadimiy." },
        hint: { en: "A similar fact; the word goes after is.", ru: "Похожий факт; слово стоит после is.", uz: "O‘xshash fakt; so‘z is dan keyin keladi." },
        why: { en: "also adds a similar fact and goes after be: is also very old.", ru: "also добавляет похожий факт и стоит после be: is also very old.", uz: "also o‘xshash faktni qo‘shadi va be dan keyin keladi: is also very old." },
      },
      {
        id: "a2-compare-write-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Tashkent is big, however Khiva is small.", "Tashkent is big, whereas Khiva is small.", "Tashkent is big, both Khiva is small."], answer: 1,
        hint: { en: "Two opposite facts in one sentence.", ru: "Два противоположных факта в одном предложении.", uz: "Bir gapda ikki qarama-qarshi fakt." },
        why: { en: "whereas joins two opposite facts in one sentence. However needs a new sentence; both shows a similarity.", ru: "whereas соединяет два противоположных факта в одном предложении. However требует нового предложения; both — для сходства.", uz: "whereas bir gapdagi ikki qarama-qarshi faktni bog‘laydi. However yangi gap talab qiladi; both — o‘xshashlik uchun." },
      },
      {
        id: "a2-compare-write-q4", kind: "fix", instr: FIX,
        sentence: "Both town have a big market.", at: 1, answer: ["towns"],
        hint: { en: "both + ?", ru: "both + ?", uz: "both + ?" },
        why: { en: "both + plural noun: Both towns have a big market.", ru: "both + множественное число: Both towns have a big market.", uz: "both + ko‘plik: Both towns have a big market." },
      },
      {
        id: "a2-compare-write-q5", kind: "order", instr: ORDER,
        words: ["Both", "cities", "have", "a", "lot", "of", "old", "buildings."], extra: ["city"],
        tr: { ru: "В обоих городах много старинных зданий.", uz: "Ikkala shaharda ham ko‘plab eski binolar bor." },
        hint: { en: "Both + plural noun + verb. One word is extra.", ru: "Both + существительное во множественном числе + глагол. Одно слово лишнее.", uz: "Both + ko‘plikdagi ot + fe’l. Bitta so‘z ortiqcha." },
        why: { en: "Both cities have a lot of old buildings. After both the noun is plural, so city is extra.", ru: "Both cities have a lot of old buildings. После both — множественное число, поэтому city лишнее.", uz: "Both cities have a lot of old buildings. both dan keyin ot ko‘plikda, shuning uchun city ortiqcha." },
      },
    ],
  },
];
