/* English Academy · unit b1-u19 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-although", level: "b1", unit: "b1-u19", title: "although, however, despite",
    mins: 20, skills: ["grammar", "writing", "reading"],
    goal: {
      en: "You will be able to express contrast in three different ways: although / though / even though + a clause, despite / in spite of + a noun or -ing, and however as a linking adverb with its own comma — and you will know which one needs which punctuation.",
      ru: "Вы научитесь выражать противопоставление тремя способами: although / though / even though + придаточное предложение, despite / in spite of + существительное или -ing, и however как вводное наречие со своей запятой — и будете знать, где какая пунктуация.",
      uz: "Siz qarama-qarshilikni uch xil usulda ifodalashni o‘rganasiz: although / though / even though + ergash gap, despite / in spite of + ot yoki -ing, hamda however — o‘z verguli bilan keladigan bog‘lovchi ravish — va qaysi biriga qanday tinish belgisi kerakligini bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "although + subject + verb", ru: "although + подлежащее + сказуемое", uz: "although + ega + kesim" },
        body: {
          en: "although, though and even though are conjunctions: they introduce a whole clause with its own subject and verb. The clause can come first or second. When it comes first, put a comma before the main clause: Although the flat was small, we loved it. When it comes second, no comma is needed: We loved the flat although it was small. even though is stronger — use it when the contrast is surprising. though is the informal member of the family, and only though can be added at the end of a sentence: The flat was small. We loved it, though.",
          ru: "although, though и even though — союзы: после них идёт целое придаточное предложение со своим подлежащим и сказуемым. Оно может стоять в начале или в конце. Если оно стоит первым, перед главным предложением ставится запятая: Although the flat was small, we loved it. Если вторым — запятая не нужна: We loved the flat although it was small. even though сильнее: используйте его, когда противопоставление особенно неожиданно. though — самый разговорный вариант, и только though можно поставить в конец предложения: The flat was small. We loved it, though.",
          uz: "although, though va even though — bog‘lovchilar: ulardan keyin o‘z egasi va kesimi bor butun ergash gap keladi. U gapning boshida ham, oxirida ham kelishi mumkin. Boshida kelsa, bosh gapdan oldin vergul qo‘yiladi: Although the flat was small, we loved it. Oxirida kelsa, vergul kerak emas: We loved the flat although it was small. even though kuchliroq: qarama-qarshilik ayniqsa kutilmagan bo‘lsa ishlating. though — eng so‘zlashuv shakli va faqat though ni gap oxiriga qo‘yish mumkin: The flat was small. We loved it, though.",
        },
        rules: [
          { en: "although / though / even though + subject + verb: Although it was raining, we played football.", ru: "although / though / even though + подлежащее + сказуемое: Although it was raining, we played football.", uz: "although / though / even though + ega + kesim: Although it was raining, we played football." },
          { en: "Clause first → comma. Clause second → no comma: We played football although it was raining.", ru: "Придаточное первым → запятая. Придаточное вторым → запятой нет: We played football although it was raining.", uz: "Ergash gap oldinda → vergul. Ergash gap keyin → vergul yo‘q: We played football although it was raining." },
          { en: "Only though can close a sentence: It was expensive. I bought it, though.", ru: "Только though может стоять в конце: It was expensive. I bought it, though.", uz: "Faqat though gapni yakunlay oladi: It was expensive. I bought it, though." },
          { en: "whereas and while compare two different facts: Aziz likes football, whereas his brother prefers chess.", ru: "whereas и while сравнивают два разных факта: Aziz likes football, whereas his brother prefers chess.", uz: "whereas va while ikki xil faktni qiyoslaydi: Aziz likes football, whereas his brother prefers chess." },
        ],
        pattern: "Although + S + V, S + V · S + V although + S + V",
      },
      {
        t: "explain",
        head: { en: "despite / in spite of + noun or -ing", ru: "despite / in spite of + существительное или -ing", uz: "despite / in spite of + ot yoki -ing" },
        body: {
          en: "despite and in spite of mean the same as although, but they are prepositions, so they are followed by a noun (despite the rain), a pronoun (in spite of this) or an -ing form (despite waiting for an hour) — never by a subject + verb. If you want a clause after them, you must add the fact that: Despite the fact that he was ill, he came to work. Two spelling traps: despite has NO of after it, and in spite of is three separate words. Both are common in writing; in speech although is more frequent.",
          ru: "despite и in spite of значат то же, что и although, но это предлоги, поэтому после них идёт существительное (despite the rain), местоимение (in spite of this) или форма на -ing (despite waiting for an hour) — но никогда подлежащее + сказуемое. Если нужно придаточное, добавьте the fact that: Despite the fact that he was ill, he came to work. Две ловушки: после despite НЕ ставится of, а in spite of пишется тремя отдельными словами. Оба оборота типичны для письменной речи; в разговоре чаще звучит although.",
          uz: "despite va in spite of although bilan bir xil ma’noni beradi, lekin ular predlog, shuning uchun ulardan keyin ot (despite the rain), olmosh (in spite of this) yoki -ing shakli (despite waiting for an hour) keladi — hech qachon ega + kesim emas. Agar ergash gap kerak bo‘lsa, the fact that qo‘shing: Despite the fact that he was ill, he came to work. Ikki tuzoq: despite dan keyin of QO‘YILMAYDI, in spite of esa uchta alohida so‘z. Ikkalasi ham yozma nutqda ko‘p uchraydi; og‘zaki nutqda although tez-tez ishlatiladi.",
        },
        rules: [
          { en: "despite / in spite of + noun: Despite the price, I bought it. In spite of the noise, I slept.", ru: "despite / in spite of + существительное: Despite the price, I bought it. In spite of the noise, I slept.", uz: "despite / in spite of + ot: Despite the price, I bought it. In spite of the noise, I slept." },
          { en: "despite / in spite of + -ing: Despite feeling tired, she finished the race.", ru: "despite / in spite of + -ing: Despite feeling tired, she finished the race.", uz: "despite / in spite of + -ing: Despite feeling tired, she finished the race." },
          { en: "For a clause: despite / in spite of + the fact that + subject + verb.", ru: "Чтобы поставить придаточное: despite / in spite of + the fact that + подлежащее + сказуемое.", uz: "Ergash gap uchun: despite / in spite of + the fact that + ega + kesim." },
          { en: "Never “despite of”, never “in spite the”. Say despite the rain or in spite of the rain.", ru: "Никогда «despite of», никогда «in spite the». Правильно: despite the rain или in spite of the rain.", uz: "Hech qachon “despite of” emas, “in spite the” ham emas. To‘g‘risi: despite the rain yoki in spite of the rain." },
        ],
        pattern: "despite + noun / -ing ↔ although + S + V",
      },
      {
        t: "explain",
        head: { en: "however starts a new sentence", ru: "however начинает новое предложение", uz: "however yangi gapni boshlaydi" },
        body: {
          en: "however is not a conjunction — it is a linking adverb. It does not join two clauses inside one sentence the way but does. Normally it opens a new sentence and is followed by a comma: The hotel was cheap. However, the rooms were clean. It can also sit inside the sentence between two commas: The rooms, however, were clean. A very common B1 mistake is to use however like but: “It was cold, however we went out.” Put a full stop (or a semicolon) before however, or simply use but. nevertheless and on the other hand work in exactly the same way.",
          ru: "however — не союз, а вводное наречие. Оно не соединяет два предложения внутри одного, как but. Обычно оно начинает новое предложение и отделяется запятой: The hotel was cheap. However, the rooms were clean. Оно также может стоять внутри предложения между двумя запятыми: The rooms, however, were clean. Очень частая ошибка уровня B1 — использовать however как but: «It was cold, however we went out.» Поставьте перед however точку (или точку с запятой) либо просто используйте but. nevertheless и on the other hand ведут себя точно так же.",
          uz: "however — bog‘lovchi emas, bog‘lovchi ravish. U but kabi bitta gap ichidagi ikki sodda gapni bog‘lamaydi. Odatda u yangi gapni boshlaydi va vergul bilan ajratiladi: The hotel was cheap. However, the rooms were clean. Shuningdek, gap ichida ikki vergul orasida kelishi mumkin: The rooms, however, were clean. B1 darajasidagi juda keng tarqalgan xato — however ni but kabi ishlatish: “It was cold, however we went out.” however dan oldin nuqta (yoki nuqtali vergul) qo‘ying yoki oddiygina but ishlating. nevertheless va on the other hand ham xuddi shunday ishlaydi.",
        },
        rules: [
          { en: "Sentence 1. However, sentence 2. — a comma after however.", ru: "Предложение 1. However, предложение 2. — после however запятая.", uz: "1-gap. However, 2-gap. — however dan keyin vergul." },
          { en: "In the middle: The food, however, was excellent. — two commas.", ru: "В середине: The food, however, was excellent. — две запятые.", uz: "O‘rtada: The food, however, was excellent. — ikki vergul." },
          { en: "but joins clauses in ONE sentence; however links TWO sentences.", ru: "but соединяет части ОДНОГО предложения; however связывает ДВА предложения.", uz: "but BITTA gap ichidagi qismlarni bog‘laydi; however esa IKKI gapni bog‘laydi." },
          { en: "Same pattern: Nevertheless, … / On the other hand, …", ru: "Та же модель: Nevertheless, … / On the other hand, …", uz: "Xuddi shu qolip: Nevertheless, … / On the other hand, …" },
        ],
        pattern: "S + V . However, S + V · S, however, V",
      },
      {
        t: "examples",
        items: [
          {
            en: "Although the flat was small, it had a beautiful view.", tr: { ru: "Хотя квартира была маленькая, из неё открывался прекрасный вид.", uz: "Kvartira kichik bo‘lsa ham, undan ajoyib manzara ko‘rinardi." }, hl: "Although",
            note: { en: "A full clause after Although: the flat + was. The comma marks the end of the clause.", ru: "После Although идёт целое придаточное: the flat + was. Запятая отмечает его конец.", uz: "Although dan keyin butun ergash gap keladi: the flat + was. Vergul uning oxirini ko‘rsatadi." },
          },
          { en: "It rained all morning. However, the match started on time.", tr: { ru: "Всё утро шёл дождь. Тем не менее матч начался вовремя.", uz: "Butun ertalab yomg‘ir yog‘di. Shunga qaramay, o‘yin o‘z vaqtida boshlandi." }, hl: "However," },
          {
            en: "Despite the heavy traffic, Aziz arrived before nine.", tr: { ru: "Несмотря на плотное движение, Азиз приехал до девяти.", uz: "Yo‘ldagi tirbandlikka qaramay, Aziz to‘qqizgacha yetib keldi." }, hl: "Despite",
            note: { en: "Despite + noun phrase (the heavy traffic) — no of, no subject and verb.", ru: "Despite + именная группа (the heavy traffic) — без of, без подлежащего и сказуемого.", uz: "Despite + ot birikmasi (the heavy traffic) — of siz, ega va kesimsiz." },
          },
          { en: "In spite of her fear of flying, Madina took the plane to Moscow.", tr: { ru: "Несмотря на страх перед полётами, Мадина полетела в Москву самолётом.", uz: "Uchishdan qo‘rqishiga qaramay, Madina Moskvaga samolyotda uchdi." }, hl: "In spite of" },
          { en: "Even though Timur studied hard, he failed the first test.", tr: { ru: "Хотя Тимур усердно занимался, первый тест он провалил.", uz: "Temur qattiq o‘qigan bo‘lsa ham, birinchi testdan yiqildi." }, hl: "Even though" },
          { en: "The hotel was cheap. The rooms, however, were clean and quiet.", tr: { ru: "Гостиница была дешёвая. Номера, однако, были чистые и тихие.", uz: "Mehmonxona arzon edi. Xonalar esa, shunga qaramay, toza va tinch edi." }, hl: "however," },
          { en: "Tashkent is very hot in summer, whereas London is usually mild.", tr: { ru: "В Ташкенте летом очень жарко, тогда как в Лондоне обычно мягкая погода.", uz: "Toshkentda yozda juda issiq, Londonda esa odatda mo‘tadil." }, hl: "whereas" },
          {
            en: "Despite working all weekend, Olga did not finish the report.", tr: { ru: "Несмотря на то что Ольга работала все выходные, отчёт она не закончила.", uz: "Butun dam olish kunlari ishlaganiga qaramay, Olga hisobotni tugatmadi." }, hl: "Despite working",
            note: { en: "Despite + -ing is the easy way to avoid the fact that.", ru: "Despite + -ing — самый простой способ обойтись без the fact that.", uz: "Despite + -ing — the fact that siz ish ko‘rishning eng oson yo‘li." },
          },
          { en: "I don't really like coffee. I drink it every morning, though.", tr: { ru: "Кофе мне не особо нравится. Но пью я его каждое утро.", uz: "Qahvani unchalik yoqtirmayman. Shunga qaramay, har kuni ertalab ichaman." }, hl: "though." },
          { en: "Although I have lived here for ten years, I still miss my village.", tr: { ru: "Хотя я живу здесь уже десять лет, я всё ещё скучаю по своей деревне.", uz: "Bu yerda o‘n yildan beri yashayotgan bo‘lsam ham, hali ham qishlog‘imni sog‘inaman." }, hl: "Although" },
          { en: "She speaks three languages, while her brother speaks only one.", tr: { ru: "Она говорит на трёх языках, а её брат — только на одном.", uz: "U uchta tilda gapiradi, akasi esa faqat bittada." }, hl: "while" },
          { en: "Despite the fact that the shop was closed, people were waiting outside.", tr: { ru: "Несмотря на то что магазин был закрыт, люди ждали снаружи.", uz: "Do‘kon yopiq bo‘lishiga qaramay, odamlar tashqarida kutib turishardi." }, hl: "Despite the fact that" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "although", ipa: "/ɔːlˈðəʊ/", pos: "conjunction", def: { en: "introduces a clause that contrasts with the main idea", ru: "союз «хотя»: вводит придаточное, которое противопоставлено главной мысли", uz: "“garchi” ma’nosidagi bog‘lovchi: bosh fikrga qarama-qarshi ergash gapni kiritadi" }, tr: { ru: "хотя", uz: "garchi, bo‘lsa ham" }, ex: "Although it was late, the shop was still open.", exTr: { ru: "Хотя было поздно, магазин ещё работал.", uz: "Kech bo‘lsa ham, do‘kon hali ochiq edi." } },
          { w: "though", ipa: "/ðəʊ/", pos: "conjunction / adverb", def: { en: "the informal although; as an adverb it can end a sentence", ru: "разговорный вариант although; как наречие может стоять в конце предложения", uz: "although ning so‘zlashuv shakli; ravish sifatida gap oxirida kelishi mumkin" }, tr: { ru: "хотя; всё же", uz: "garchi; shunga qaramay" }, ex: "The room was tiny. It was comfortable, though.", exTr: { ru: "Комната была крошечная. Но удобная.", uz: "Xona juda kichkina edi. Shunga qaramay, qulay edi." } },
          { w: "even though", ipa: "/ˌiːvn ˈðəʊ/", pos: "phrase", def: { en: "a stronger although, for a surprising contrast", ru: "усиленное although — для особенно неожиданного противопоставления", uz: "kuchaytirilgan although — ayniqsa kutilmagan qarama-qarshilik uchun" }, tr: { ru: "даже несмотря на то что", uz: "hatto … bo‘lsa ham" }, ex: "Even though she had a map, she got lost.", exTr: { ru: "Даже несмотря на то что у неё была карта, она заблудилась.", uz: "Xaritasi bo‘lsa ham, u adashib qoldi." } },
          { w: "despite", ipa: "/dɪˈspaɪt/", pos: "preposition", def: { en: "in contrast to; followed by a noun or -ing, never by of", ru: "предлог «несмотря на»; после него существительное или -ing, но не of", uz: "“-ga qaramay” predlogi; undan keyin ot yoki -ing keladi, of emas" }, tr: { ru: "несмотря на", uz: "-ga qaramay" }, ex: "Despite the rain, the concert went ahead.", exTr: { ru: "Несмотря на дождь, концерт состоялся.", uz: "Yomg‘irga qaramay, konsert bo‘lib o‘tdi." } },
          { w: "in spite of", ipa: "/ɪn ˈspaɪt əv/", pos: "phrase", def: { en: "the same as despite; always three words", ru: "то же, что despite; всегда три отдельных слова", uz: "despite bilan bir xil; doim uchta alohida so‘z" }, tr: { ru: "несмотря на", uz: "-ga qaramay" }, ex: "In spite of his age, he still plays tennis.", exTr: { ru: "Несмотря на возраст, он всё ещё играет в теннис.", uz: "Yoshiga qaramay, u hali ham tennis o‘ynaydi." } },
          { w: "however", ipa: "/haʊˈevə/", pos: "adverb", def: { en: "a linking adverb: starts a new sentence and takes a comma", ru: "вводное наречие: начинает новое предложение и отделяется запятой", uz: "bog‘lovchi ravish: yangi gapni boshlaydi va vergul bilan ajratiladi" }, tr: { ru: "однако, тем не менее", uz: "biroq, shunga qaramay" }, ex: "The plan was good. However, nobody supported it.", exTr: { ru: "План был хороший. Однако его никто не поддержал.", uz: "Reja yaxshi edi. Biroq uni hech kim qo‘llab-quvvatlamadi." } },
          { w: "whereas", ipa: "/weərˈæz/", pos: "conjunction", def: { en: "compares two different facts side by side", ru: "союз для сопоставления двух разных фактов", uz: "ikki xil faktni yonma-yon qiyoslaydigan bog‘lovchi" }, tr: { ru: "тогда как", uz: "holbuki, esa" }, ex: "My sister loves cities, whereas I prefer the mountains.", exTr: { ru: "Моя сестра любит города, тогда как я предпочитаю горы.", uz: "Singlim shaharlarni yaxshi ko‘radi, men esa tog‘larni afzal ko‘raman." } },
          { w: "nevertheless", ipa: "/ˌnevəðəˈles/", pos: "adverb", def: { en: "a formal however, often at the start of a sentence", ru: "формальный аналог however, обычно в начале предложения", uz: "however ning rasmiy shakli, odatda gap boshida" }, tr: { ru: "тем не менее", uz: "shunga qaramay" }, ex: "The task was difficult. Nevertheless, the team finished it.", exTr: { ru: "Задача была трудной. Тем не менее команда её выполнила.", uz: "Vazifa qiyin edi. Shunga qaramay, jamoa uni bajardi." } },
          { w: "on the other hand", ipa: "/ɒn ði ˈʌðə hænd/", pos: "phrase", def: { en: "introduces the opposite side of an argument", ru: "вводит противоположную сторону аргумента", uz: "fikrning qarama-qarshi tomonini kiritadi" }, tr: { ru: "с другой стороны", uz: "boshqa tomondan" }, ex: "Buses are cheap. On the other hand, they are slow.", exTr: { ru: "Автобусы дешёвые. С другой стороны, они медленные.", uz: "Avtobuslar arzon. Boshqa tomondan, ular sekin." } },
          { w: "contrast", ipa: "/ˈkɒntrɑːst/", pos: "noun", def: { en: "a clear difference between two things or ideas", ru: "контраст: явное различие между двумя вещами или идеями", uz: "qarama-qarshilik: ikki narsa yoki fikr o‘rtasidagi aniq farq" }, tr: { ru: "контраст", uz: "qarama-qarshilik" }, ex: "There is a big contrast between the two cities.", exTr: { ru: "Между этими двумя городами большой контраст.", uz: "Bu ikki shahar o‘rtasida katta farq bor." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "So, have you decided? Tashkent or Moscow?", tr: { ru: "Ну что, ты решил? Ташкент или Москва?", uz: "Xo‘sh, qaror qildingmi? Toshkentmi yoki Moskvami?" } },
          { who: "Aziz", voice: "m", text: "Not yet. Although the Moscow programme is better, it is also much more expensive.", tr: { ru: "Ещё нет. Хотя московская программа лучше, она и намного дороже.", uz: "Hali yo‘q. Moskvadagi dastur yaxshiroq bo‘lsa ham, u ancha qimmatroq." } },
          { who: "Dilnoza", voice: "f", text: "Despite the price, I think you should go. You only get one chance like this.", tr: { ru: "Несмотря на цену, я думаю, тебе стоит поехать. Такой шанс бывает один раз.", uz: "Narxiga qaramay, borishing kerak deb o‘ylayman. Bunday imkoniyat bir marta bo‘ladi." } },
          { who: "Aziz", voice: "m", text: "My parents say the same. However, they also want me to stay near home.", tr: { ru: "Родители говорят то же самое. Однако они хотят, чтобы я был поближе к дому.", uz: "Ota-onam ham shunday deyishadi. Biroq ular uyga yaqin bo‘lishimni ham xohlashadi." } },
          { who: "Dilnoza", voice: "f", text: "In Tashkent you would live at home, whereas in Moscow you would pay rent.", tr: { ru: "В Ташкенте ты жил бы дома, тогда как в Москве платил бы за квартиру.", uz: "Toshkentda uyda yashaysan, Moskvada esa ijara to‘laysan." } },
          { who: "Aziz", voice: "m", text: "Exactly. In spite of the scholarship, I would need a part-time job.", tr: { ru: "Именно. Несмотря на стипендию, мне понадобилась бы подработка.", uz: "Aynan shunday. Stipendiyaga qaramay, menga yarim kunlik ish kerak bo‘lardi." } },
          { who: "Dilnoza", voice: "f", text: "Even though that sounds hard, you would learn a lot. Working is good experience, though.", tr: { ru: "Хотя это звучит тяжело, ты многому научишься. Работа ведь — это хороший опыт.", uz: "Bu qiyin eshitilsa ham, ko‘p narsa o‘rganasan. Ishlash — yaxshi tajriba-ku." } },
          { who: "Aziz", voice: "m", text: "You're right. Despite being nervous, I will send the application tonight.", tr: { ru: "Ты права. Несмотря на волнение, я отправлю заявку сегодня вечером.", uz: "Haqliysan. Hayajonlanayotgan bo‘lsam ham, arizani bugun kechqurun jo‘nataman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Despite of the rain, we went out.", right: "Despite the rain, we went out.",
            why: { en: "despite never takes of. The of belongs to in spite of: In spite of the rain, we went out.", ru: "После despite никогда не ставится of. of относится к обороту in spite of: In spite of the rain, we went out.", uz: "despite dan keyin hech qachon of qo‘yilmaydi. of in spite of iborasiga tegishli: In spite of the rain, we went out." },
          },
          {
            wrong: "Although it was cold, but we went out.", right: "Although it was cold, we went out.",
            why: { en: "Russian and Uzbek use a pair of words (хотя… но, garchi… lekin). English uses only one: either although or but, never both.", ru: "В русском есть пара «хотя… но». В английском нужен только один союз: либо although, либо but, но не оба сразу.", uz: "O‘zbek tilida “garchi… lekin” juftligi ishlatiladi. Ingliz tilida esa faqat bitta bog‘lovchi kerak: yo although, yo but." },
          },
          {
            wrong: "It was late, however we stayed at the office.", right: "It was late. However, we stayed at the office.",
            why: { en: "however is an adverb, not a conjunction. Use a full stop before it and a comma after it, or replace it with but.", ru: "however — наречие, а не союз. Перед ним ставится точка, после — запятая; либо замените его на but.", uz: "however — ravish, bog‘lovchi emas. Undan oldin nuqta, keyin vergul qo‘ying yoki uni but bilan almashtiring." },
          },
          {
            wrong: "Despite she was tired, she helped us.", right: "Although she was tired, she helped us.",
            why: { en: "A subject + verb needs although. With despite you must say Despite being tired or Despite the fact that she was tired.", ru: "Перед подлежащим и сказуемым нужен although. С despite говорят Despite being tired или Despite the fact that she was tired.", uz: "Ega va kesim oldidan although kerak. despite bilan esa Despite being tired yoki Despite the fact that she was tired deyiladi." },
          },
          {
            wrong: "In spite the high price, I bought the laptop.", right: "In spite of the high price, I bought the laptop.",
            why: { en: "in spite of is three words and the of is obligatory. Drop it and the phrase is simply wrong.", ru: "in spite of состоит из трёх слов, и of обязателен. Без него оборот просто неверен.", uz: "in spite of uchta so‘zdan iborat va of majburiy. Usiz ibora shunchaki noto‘g‘ri bo‘ladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-although-e1", kind: "match",
          instr: { en: "Match each linking word with what must follow it.", ru: "Соедините каждое связующее слово с тем, что должно идти после него.", uz: "Har bir bog‘lovchi so‘zni undan keyin kelishi kerak bo‘lgan narsa bilan moslang." },
          pairs: [
            { en: "although", m: { en: "+ subject + verb (a full clause)", ru: "+ подлежащее + сказуемое (целое придаточное)", uz: "+ ega + kesim (butun ergash gap)" } },
            { en: "despite", m: { en: "+ a noun or an -ing form, and no of", ru: "+ существительное или форма на -ing, без of", uz: "+ ot yoki -ing shakli, of siz" } },
            { en: "however", m: { en: "a new sentence, then a comma", ru: "новое предложение, затем запятая", uz: "yangi gap, keyin vergul" } },
            { en: "whereas", m: { en: "a second fact that is compared with the first", ru: "второй факт, который сопоставляется с первым", uz: "birinchisi bilan qiyoslanadigan ikkinchi fakt" } },
            { en: "in spite of", m: { en: "three words, then a noun: … of the price", ru: "три слова, затем существительное: … of the price", uz: "uchta so‘z, keyin ot: … of the price" } },
          ],
          hint: { en: "Which ones are prepositions and which are conjunctions?", ru: "Какие из них предлоги, а какие союзы?", uz: "Qaysilari predlog, qaysilari bog‘lovchi?" },
          why: { en: "Conjunctions (although, whereas) take a clause; prepositions (despite, in spite of) take a noun or -ing; however is an adverb that links two sentences.", ru: "Союзы (although, whereas) требуют придаточного; предлоги (despite, in spite of) — существительного или -ing; however — наречие, связывающее два предложения.", uz: "Bog‘lovchilar (although, whereas) ergash gap oladi; predloglar (despite, in spite of) ot yoki -ing oladi; however esa ikki gapni bog‘laydigan ravish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["Despite of the rain, we played football.", "Despite the rain, we played football.", "Despite it was raining, we played football."],
          answer: 1,
          wrong: {
            0: { en: "despite never takes of. Remove it, or write in spite of the rain.", ru: "После despite не ставится of. Уберите его или напишите in spite of the rain.", uz: "despite dan keyin of qo‘yilmaydi. Uni olib tashlang yoki in spite of the rain deb yozing." },
            2: { en: "After despite you cannot put a subject + verb. Use Although it was raining.", ru: "После despite нельзя ставить подлежащее со сказуемым. Нужно Although it was raining.", uz: "despite dan keyin ega va kesim qo‘yib bo‘lmaydi. Although it was raining kerak." },
          },
          hint: { en: "What kind of word follows despite?", ru: "Какое слово идёт после despite?", uz: "despite dan keyin qanday so‘z keladi?" },
          why: { en: "despite + noun phrase: Despite the rain. No of, no clause.", ru: "despite + именная группа: Despite the rain. Без of и без придаточного.", uz: "despite + ot birikmasi: Despite the rain. of ham, ergash gap ham yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e3", kind: "mc", instr: CHOOSE,
          prompt: "___ the noise from the street, I slept very well.",
          options: ["Although", "Despite", "However"],
          answer: 1,
          wrong: {
            0: { en: "Although needs a subject and a verb after it, but here we have only a noun phrase.", ru: "После Although нужны подлежащее и сказуемое, а здесь только именная группа.", uz: "Although dan keyin ega va kesim kerak, bu yerda esa faqat ot birikmasi bor." },
            2: { en: "However cannot be followed by a noun phrase; it starts a new sentence.", ru: "После However не может идти именная группа; оно начинает новое предложение.", uz: "However dan keyin ot birikmasi kela olmaydi; u yangi gapni boshlaydi." },
          },
          hint: { en: "the noise from the street is a noun phrase, not a clause.", ru: "the noise from the street — именная группа, а не придаточное.", uz: "the noise from the street — ot birikmasi, ergash gap emas." },
          why: { en: "Despite + noun phrase: Despite the noise from the street, I slept very well.", ru: "Despite + именная группа: Despite the noise from the street, I slept very well.", uz: "Despite + ot birikmasi: Despite the noise from the street, I slept very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e4", kind: "fill",
          instr: { en: "Complete the sentence with a conjunction (not despite).", ru: "Дополните предложение союзом (не despite).", uz: "Gapni bog‘lovchi bilan to‘ldiring (despite emas)." },
          prompt: "___ it was raining hard, we walked to school.",
          answer: ["Although", "Though", "Even though"],
          tr: { ru: "Хотя шёл сильный дождь, мы пошли в школу пешком.", uz: "Kuchli yomg‘ir yog‘ayotgan bo‘lsa ham, biz maktabga piyoda bordik." },
          hint: { en: "A subject (it) and a verb (was raining) follow, so you need a conjunction.", ru: "Дальше идут подлежащее (it) и сказуемое (was raining), значит нужен союз.", uz: "Keyin ega (it) va kesim (was raining) keladi, demak bog‘lovchi kerak." },
          why: { en: "Although / Though / Even though + it was raining hard — a clause, with a comma before the main sentence.", ru: "Although / Though / Even though + it was raining hard — придаточное, с запятой перед главным предложением.", uz: "Although / Though / Even though + it was raining hard — ergash gap, bosh gapdan oldin vergul bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e5", kind: "fill",
          instr: { en: "Complete the sentence with a preposition of contrast.", ru: "Дополните предложение предлогом противопоставления.", uz: "Gapni qarama-qarshilik predlogi bilan to‘ldiring." },
          prompt: "We went for a long walk ___ the cold weather.",
          answer: ["despite", "in spite of"],
          tr: { ru: "Мы пошли на долгую прогулку, несмотря на холодную погоду.", uz: "Sovuq havoga qaramay, biz uzoq sayrga chiqdik." },
          hint: { en: "A noun phrase follows: the cold weather.", ru: "Дальше идёт именная группа: the cold weather.", uz: "Keyin ot birikmasi keladi: the cold weather." },
          why: { en: "despite the cold weather or in spite of the cold weather — both are correct; although is impossible before a noun phrase.", ru: "despite the cold weather или in spite of the cold weather — оба варианта верны; although перед именной группой невозможно.", uz: "despite the cold weather yoki in spite of the cold weather — ikkalasi ham to‘g‘ri; ot birikmasi oldidan although bo‘lmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e6", kind: "fill",
          instr: { en: "Complete the second sentence with one linking adverb.", ru: "Дополните второе предложение вводным наречием.", uz: "Ikkinchi gapni bitta bog‘lovchi ravish bilan to‘ldiring." },
          prompt: "The flat was very small. ___, it was clean and comfortable.",
          answer: ["However", "Nevertheless"],
          tr: { ru: "Квартира была очень маленькая. Однако она была чистая и удобная.", uz: "Kvartira juda kichik edi. Biroq u toza va qulay edi." },
          hint: { en: "A new sentence starts here, and a comma follows the word.", ru: "Здесь начинается новое предложение, и после слова стоит запятая.", uz: "Bu yerda yangi gap boshlanadi va so‘zdan keyin vergul turadi." },
          why: { en: "However, / Nevertheless, + a full sentence. but cannot stand there because a full stop comes before it.", ru: "However, / Nevertheless, + целое предложение. but там стоять не может, потому что перед ним точка.", uz: "However, / Nevertheless, + butun gap. but u yerda tura olmaydi, chunki undan oldin nuqta bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e7", kind: "fill",
          instr: { en: "Write the verb in the correct form after despite.", ru: "Напишите глагол в правильной форме после despite.", uz: "despite dan keyin fe’lni to‘g‘ri shaklda yozing." },
          prompt: "Despite ___ (feel) tired, Madina went to the gym.",
          answer: ["feeling"],
          tr: { ru: "Несмотря на усталость, Мадина пошла в спортзал.", uz: "Charchaganiga qaramay, Madina sport zaliga bordi." },
          hint: { en: "A preposition is always followed by -ing, not by a full verb.", ru: "После предлога всегда идёт форма на -ing, а не личная форма глагола.", uz: "Predlogdan keyin doim -ing shakli keladi, fe’lning shaxs shakli emas." },
          why: { en: "Despite feeling tired, … The alternative with a clause is Although she felt tired, …", ru: "Despite feeling tired, … Вариант с придаточным — Although she felt tired, …", uz: "Despite feeling tired, … Ergash gapli varianti — Although she felt tired, …" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Although the test was hard, I passed it.",
            "Despite of the traffic, we were on time.",
            "In spite of the traffic, we were on time.",
            "Despite she was ill, she came to work.",
            "It was getting late. However, we kept working.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Check two things: of after despite, and a clause after a preposition.", ru: "Проверьте два момента: of после despite и придаточное после предлога.", uz: "Ikki narsani tekshiring: despite dan keyingi of va predlogdan keyingi ergash gap." },
          why: { en: "“Despite of” is always wrong, and “Despite she was ill” needs Although. The other three follow the rules exactly.", ru: "«Despite of» всегда неверно, а в «Despite she was ill» нужен Although. Остальные три предложения построены правильно.", uz: "“Despite of” har doim xato, “Despite she was ill” da esa Although kerak. Qolgan uchtasi qoidaga to‘liq mos." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence punctuates however correctly?",
          options: ["It was cold, however we went out.", "It was cold. However, we went out.", "It was cold however, we went out."],
          answer: 1,
          wrong: {
            0: { en: "A comma is not enough: however cannot join two clauses the way but does.", ru: "Запятой недостаточно: however не соединяет два предложения так, как but.", uz: "Vergul yetarli emas: however but kabi ikki gapni bog‘lay olmaydi." },
            2: { en: "The comma is on the wrong side. However opens the second sentence.", ru: "Запятая стоит не с той стороны. However открывает второе предложение.", uz: "Vergul noto‘g‘ri tomonda. However ikkinchi gapni boshlaydi." },
          },
          hint: { en: "Full stop before, comma after.", ru: "Точка — до, запятая — после.", uz: "Oldidan nuqta, keyin vergul." },
          why: { en: "It was cold. However, we went out. — however starts a new sentence and is followed by a comma.", ru: "It was cold. However, we went out. — however начинает новое предложение, после него запятая.", uz: "It was cold. However, we went out. — however yangi gapni boshlaydi va undan keyin vergul keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e10", kind: "multi",
          instr: { en: "Choose all the words that can complete the sentence.", ru: "Выберите все слова, которыми можно дополнить предложение.", uz: "Gapni to‘ldira oladigan barcha so‘zlarni tanlang." },
          prompt: "___ the high price, Timur bought the phone.",
          options: ["Despite", "In spite of", "Although", "Even though"],
          answer: [0, 1],
          hint: { en: "the high price has no verb in it.", ru: "В the high price нет глагола.", uz: "the high price ichida fe’l yo‘q." },
          why: { en: "Only prepositions can stand before a noun phrase: Despite / In spite of the high price. Although and even though need a subject and a verb.", ru: "Перед именной группой возможны только предлоги: Despite / In spite of the high price. Although и even though требуют подлежащего и сказуемого.", uz: "Ot birikmasi oldidan faqat predloglar kela oladi: Despite / In spite of the high price. Although va even though ega va kesimni talab qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e11", kind: "fix", instr: FIX,
          sentence: "Despite she was tired, Madina finished her homework.", at: 0, answer: ["Although", "Though"],
          hint: { en: "Look at what comes after the first word: she was.", ru: "Посмотрите, что идёт после первого слова: she was.", uz: "Birinchi so‘zdan keyin nima kelayotganiga qarang: she was." },
          why: { en: "A subject + verb needs a conjunction: Although she was tired, Madina finished her homework.", ru: "Перед подлежащим и сказуемым нужен союз: Although she was tired, Madina finished her homework.", uz: "Ega va kesim oldidan bog‘lovchi kerak: Although she was tired, Madina finished her homework." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e12", kind: "fix", instr: FIX,
          sentence: "It was very cold, however we went for a long walk.", at: 4, answer: ["but"],
          hint: { en: "After a comma you need a conjunction, not a linking adverb.", ru: "После запятой нужен союз, а не вводное наречие.", uz: "Verguldan keyin bog‘lovchi kerak, bog‘lovchi ravish emas." },
          why: { en: "It was very cold, but we went for a long walk. (Or: It was very cold. However, we went for a long walk.)", ru: "It was very cold, but we went for a long walk. (Или: It was very cold. However, we went for a long walk.)", uz: "It was very cold, but we went for a long walk. (Yoki: It was very cold. However, we went for a long walk.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e13", kind: "fix", instr: FIX,
          sentence: "Despite the fact what he was ill, he came to work.", at: 3, answer: ["that"],
          hint: { en: "Which word introduces the clause after the fact?", ru: "Какое слово вводит придаточное после the fact?", uz: "the fact dan keyin ergash gapni qaysi so‘z kiritadi?" },
          why: { en: "despite + the fact that + subject + verb: Despite the fact that he was ill, he came to work.", ru: "despite + the fact that + подлежащее + сказуемое: Despite the fact that he was ill, he came to work.", uz: "despite + the fact that + ega + kesim: Despite the fact that he was ill, he came to work." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e14", kind: "order", instr: ORDER_Q,
          words: ["Why", "did", "they", "cancel", "the", "trip", "despite", "the", "good", "weather?"],
          tr: { ru: "Почему они отменили поездку, несмотря на хорошую погоду?", uz: "Yaxshi havoga qaramay, nega ular sayohatni bekor qilishdi?" },
          hint: { en: "Start with Why + did, and keep despite + the good weather together at the end.", ru: "Начните с Why + did, а despite + the good weather оставьте вместе в конце.", uz: "Why + did bilan boshlang, despite + the good weather ni esa oxirida birga qoldiring." },
          why: { en: "Why did they cancel the trip despite the good weather? — the question word comes first, then the auxiliary did, then the contrast phrase.", ru: "Why did they cancel the trip despite the good weather? — сначала вопросительное слово, потом вспомогательный глагол did, затем оборот противопоставления.", uz: "Why did they cancel the trip despite the good weather? — avval so‘roq so‘zi, keyin did yordamchi fe’li, so‘ng qarama-qarshilik iborasi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e15", kind: "listen", instr: LISTEN,
          say: "Although the restaurant was very expensive, the food was excellent.",
          prompt: "What do we learn about the restaurant?",
          options: ["It was expensive, but the food was good.", "It was cheap, and the food was good.", "It was expensive, and the food was bad."],
          answer: 0,
          wrong: { 2: { en: "Although signals a contrast, so the second part must be positive: the food was excellent.", ru: "Although сигнализирует о противопоставлении, поэтому вторая часть положительная: the food was excellent.", uz: "Although qarama-qarshilikdan darak beradi, shuning uchun ikkinchi qism ijobiy: the food was excellent." } },
          hint: { en: "Listen for the word at the very beginning.", ru: "Прислушайтесь к слову в самом начале.", uz: "Eng boshidagi so‘zga quloq soling." },
          why: { en: "Although + a negative point (expensive) is always followed by a surprising positive one (excellent food).", ru: "После Although с отрицательным фактом (expensive) всегда идёт неожиданно положительный (excellent food).", uz: "Although dan keyingi salbiy fakt (expensive) ortidan doim kutilmagan ijobiy fakt (excellent food) keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-although-e16", kind: "dict", instr: DICT,
          say: "Despite the heavy traffic, we arrived on time.",
          answer: ["Despite the heavy traffic, we arrived on time.", "Despite the heavy traffic we arrived on time"],
          hint: { en: "The first word is a preposition of contrast with no of after it.", ru: "Первое слово — предлог противопоставления, после которого нет of.", uz: "Birinchi so‘z — qarama-qarshilik predlogi, undan keyin of yo‘q." },
          why: { en: "Despite the heavy traffic, we arrived on time. — a noun phrase after despite and a comma before the main clause.", ru: "Despite the heavy traffic, we arrived on time. — после despite именная группа, перед главным предложением запятая.", uz: "Despite the heavy traffic, we arrived on time. — despite dan keyin ot birikmasi, bosh gapdan oldin vergul." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make a clear pause at the comma and keep the two halves of each sentence in contrast.",
          ru: "Послушайте и повторите. Делайте чёткую паузу на запятой и сохраняйте контраст между двумя частями предложения.",
          uz: "Tinglang va takrorlang. Vergul o‘rnida aniq pauza qiling va gapning ikki qismi o‘rtasidagi qarama-qarshilikni saqlang.",
        },
        lines: [
          { voice: "f", text: "Although the course was difficult, I enjoyed every lesson.", tr: { ru: "Хотя курс был трудный, мне нравился каждый урок.", uz: "Kurs qiyin bo‘lsa ham, har bir darsdan zavqlandim." } },
          { voice: "m", text: "Despite the long journey, nobody complained.", tr: { ru: "Несмотря на долгую дорогу, никто не жаловался.", uz: "Uzoq yo‘lga qaramay, hech kim shikoyat qilmadi." } },
          { voice: "f2", text: "The city is noisy. However, the people are very friendly.", tr: { ru: "Город шумный. Однако люди очень дружелюбные.", uz: "Shahar shovqinli. Biroq odamlari juda samimiy." } },
          { voice: "m2", text: "In spite of the rain, the market was full of people.", tr: { ru: "Несмотря на дождь, рынок был полон людей.", uz: "Yomg‘irga qaramay, bozor odamlarga to‘la edi." } },
          { voice: "f", text: "I prefer tea, whereas my brother drinks coffee all day.", tr: { ru: "Я предпочитаю чай, тогда как мой брат весь день пьёт кофе.", uz: "Men choyni afzal ko‘raman, akam esa kun bo‘yi qahva ichadi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about a place you have visited or a decision you have made (100–140 words). Use although or even though once, despite or in spite of once, however with its comma once, and whereas or while once. Underline the four linking words when you finish.",
          ru: "Напишите о месте, где вы побывали, или о принятом решении (100–140 слов). Используйте один раз although или even though, один раз despite или in spite of, один раз however с запятой и один раз whereas или while. В конце подчеркните эти четыре связующих слова.",
          uz: "O‘zingiz borgan joy yoki qabul qilgan qaroringiz haqida yozing (100–140 so‘z). Bir marta although yoki even though, bir marta despite yoki in spite of, bir marta however ni verguli bilan va bir marta whereas yoki while ishlating. Oxirida shu to‘rtta bog‘lovchi so‘zni tagiga chizib qo‘ying.",
        },
        tips: [
          { en: "Plan a “good news / bad news” pair for every linking word: cheap hotel + clean rooms, hot weather + great trip.", ru: "Для каждого связующего слова продумайте пару «плюс — минус»: дешёвая гостиница + чистые номера, жара + отличная поездка.", uz: "Har bir bog‘lovchi so‘z uchun “ijobiy — salbiy” juftligini o‘ylab qo‘ying: arzon mehmonxona + toza xonalar, issiq havo + ajoyib sayohat." },
          { en: "Check every despite: is a noun or an -ing form after it, with no of?", ru: "Проверьте каждое despite: стоит ли после него существительное или -ing и нет ли of?", uz: "Har bir despite ni tekshiring: undan keyin ot yoki -ing turibdimi, of yo‘qmi?" },
          { en: "Check every however: is there a full stop before it and a comma after it?", ru: "Проверьте каждое however: есть ли перед ним точка, а после — запятая?", uz: "Har bir however ni tekshiring: undan oldin nuqta, keyin vergul bormi?" },
        ],
        model: "Last summer my family spent a week in Samarkand. Although the weather was extremely hot, we enjoyed every single day. We walked around the old city early in the morning, whereas in the afternoon we sat in a cool teahouse near the hotel. Despite the number of tourists, the streets never felt crowded. Our hotel was surprisingly cheap. However, the rooms were clean and the breakfast was excellent. In spite of my plan to take hundreds of photographs, I took only twenty, because I wanted to look at the buildings with my own eyes instead of through a screen. Even though the trip was short, it was the best holiday I have ever had.",
        modelTr: {
          ru: "Прошлым летом моя семья провела неделю в Самарканде. Хотя погода была очень жаркой, мы наслаждались каждым днём. Рано утром мы гуляли по старому городу, тогда как днём сидели в прохладной чайхане рядом с гостиницей. Несмотря на количество туристов, на улицах не было ощущения толпы. Наша гостиница была на удивление дешёвой. Однако номера были чистые, а завтраки отличные. Несмотря на план сделать сотни фотографий, я сделал всего двадцать, потому что хотел смотреть на здания своими глазами, а не через экран. Хотя поездка была короткой, это был лучший отпуск в моей жизни.",
          uz: "O‘tgan yozda oilam Samarqandda bir hafta bo‘ldi. Havo juda issiq bo‘lsa ham, biz har bir kundan zavqlandik. Erta tongda eski shaharni aylandik, tushdan keyin esa mehmonxona yonidagi salqin choyxonada o‘tirdik. Sayyohlar ko‘pligiga qaramay, ko‘chalar hech qachon tiqilinch tuyulmadi. Mehmonxonamiz kutilmaganda arzon edi. Biroq xonalar toza, nonushta esa ajoyib edi. Yuzlab surat olish rejamga qaramay, men bor-yo‘g‘i yigirmatasini oldim, chunki binolarga ekran orqali emas, o‘z ko‘zim bilan qarashni xohladim. Sayohat qisqa bo‘lsa ham, bu hayotimdagi eng yaxshi ta’til bo‘ldi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-although-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which word is followed by a noun or an -ing form, not by a clause?",
        options: ["although", "despite", "even though"],
        answer: 1,
        hint: { en: "Which one is a preposition?", ru: "Какое из них предлог?", uz: "Qaysi biri predlog?" },
        why: { en: "despite (and in spite of) are prepositions: despite the rain, despite waiting. although and even though take a subject + verb.", ru: "despite (и in spite of) — предлоги: despite the rain, despite waiting. although и even though требуют подлежащего и сказуемого.", uz: "despite (va in spite of) — predloglar: despite the rain, despite waiting. although va even though ega va kesim oladi." },
      },
      {
        id: "b1-although-q2", kind: "fill",
        instr: { en: "Complete the sentence with a preposition of contrast.", ru: "Дополните предложение предлогом противопоставления.", uz: "Gapni qarama-qarshilik predlogi bilan to‘ldiring." },
        prompt: "___ having very little money, they travelled across Europe.",
        answer: ["Despite", "In spite of"],
        tr: { ru: "Несмотря на то что денег было очень мало, они проехали по всей Европе.", uz: "Puli juda kam bo‘lishiga qaramay, ular butun Yevropani kezib chiqishdi." },
        hint: { en: "An -ing form follows, so a preposition is needed.", ru: "Дальше идёт форма на -ing, значит нужен предлог.", uz: "Keyin -ing shakli keladi, demak predlog kerak." },
        why: { en: "Despite / In spite of + having — a preposition is always followed by -ing, never by a finite verb.", ru: "Despite / In spite of + having — после предлога всегда -ing, а не личная форма глагола.", uz: "Despite / In spite of + having — predlogdan keyin doim -ing keladi, fe’lning shaxs shakli emas." },
      },
      {
        id: "b1-although-q3", kind: "fix", instr: FIX,
        sentence: "Tashkent is hot in summer, however London is usually mild.",
        at: 5, answer: ["whereas", "while", "but"],
        hint: { en: "After a comma you need a conjunction.", ru: "После запятой нужен союз.", uz: "Verguldan keyin bog‘lovchi kerak." },
        why: { en: "Tashkent is hot in summer, whereas London is usually mild. however would need a full stop before it.", ru: "Tashkent is hot in summer, whereas London is usually mild. Перед however нужна была бы точка.", uz: "Tashkent is hot in summer, whereas London is usually mild. however dan oldin nuqta kerak bo‘lardi." },
      },
      {
        id: "b1-although-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["In spite the delay, the plane landed safely.", "In spite of the delay, the plane landed safely.", "Inspite of the delay, the plane landed safely."],
        answer: 1,
        wrong: {
          0: { en: "The of is obligatory: in spite of.", ru: "of обязателен: in spite of.", uz: "of majburiy: in spite of." },
          2: { en: "in spite of is three separate words.", ru: "in spite of пишется тремя отдельными словами.", uz: "in spite of uchta alohida so‘z bilan yoziladi." },
        },
        hint: { en: "Count the words in the phrase.", ru: "Посчитайте слова в обороте.", uz: "Iboradagi so‘zlarni sanang." },
        why: { en: "in spite of = three words, then a noun phrase: In spite of the delay, …", ru: "in spite of = три слова, затем именная группа: In spite of the delay, …", uz: "in spite of = uchta so‘z, keyin ot birikmasi: In spite of the delay, …" },
      },
      {
        id: "b1-although-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which phrases can follow despite?",
        options: ["despite the rain", "despite of the rain", "despite being late", "despite he was late"],
        answer: [0, 2],
        hint: { en: "A noun or an -ing form — nothing else.", ru: "Существительное или форма на -ing — больше ничего.", uz: "Ot yoki -ing shakli — boshqa hech narsa emas." },
        why: { en: "despite the rain (noun) and despite being late (-ing) are correct. of is never used, and a subject + verb needs although.", ru: "despite the rain (существительное) и despite being late (-ing) верны. of не употребляется, а перед подлежащим со сказуемым нужен although.", uz: "despite the rain (ot) va despite being late (-ing) to‘g‘ri. of ishlatilmaydi, ega va kesim oldidan esa although kerak." },
      },
    ],
  },
  {
    id: "b1-purpose", level: "b1", unit: "b1-u19", title: "to, in order to, so that",
    mins: 20, skills: ["grammar", "writing", "speaking"],
    goal: {
      en: "You will be able to say why someone does something: to + base verb in everyday English, in order to / so as to in formal English, so that + a clause when the subject changes, and for + a noun — and you will stop writing “for to buy”.",
      ru: "Вы научитесь говорить, зачем человек что-то делает: to + инфинитив без частицы в обычной речи, in order to / so as to в официальном стиле, so that + придаточное, когда меняется подлежащее, и for + существительное — и перестанете писать «for to buy».",
      uz: "Siz nima maqsadda biror ish qilinayotganini ayta olasiz: kundalik nutqda to + fe’lning asosiy shakli, rasmiy uslubda in order to / so as to, ega o‘zgarganda so that + ergash gap va for + ot — hamda “for to buy” deb yozishni to‘xtatasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "to + base verb answers Why?", ru: "to + инфинитив отвечает на вопрос Why?", uz: "to + fe’lning asosiy shakli Why? savoliga javob beradi" },
        body: {
          en: "The simplest way to give a purpose in English is to + the base verb: I went to the market to buy bread. Why did you phone? — To invite you. Notice what English does NOT do here. It does not use for before the verb: not “for to buy”, not “for buying”. Russian uses чтобы and Uzbek uses -ish uchun, and both can look like for, so this is one of the most common B1 mistakes. Remember: for goes with a NOUN (I came for my documents), and to goes with a VERB (I came to collect my documents).",
          ru: "Самый простой способ выразить цель в английском — to + инфинитив: I went to the market to buy bread. Why did you phone? — To invite you. Обратите внимание, чего английский здесь НЕ делает. Перед глаголом не ставится for: нельзя «for to buy» и нельзя «for buying». В русском есть «чтобы», которое легко спутать с for, поэтому это одна из самых частых ошибок на уровне B1. Запомните: for — с СУЩЕСТВИТЕЛЬНЫМ (I came for my documents), to — с ГЛАГОЛОМ (I came to collect my documents).",
          uz: "Ingliz tilida maqsadni ifodalashning eng oddiy yo‘li — to + fe’lning asosiy shakli: I went to the market to buy bread. Why did you phone? — To invite you. Diqqat qiling, ingliz tili bu yerda nima QILMAYDI. Fe’l oldidan for qo‘yilmaydi: “for to buy” ham, “for buying” ham mumkin emas. O‘zbekchadagi “-ish uchun” for ga o‘xshab ko‘rinadi, shuning uchun bu B1 darajadagi eng keng tarqalgan xatolardan biri. Yodda tuting: for OT bilan keladi (I came for my documents), to esa FE’L bilan (I came to collect my documents).",
        },
        rules: [
          { en: "to + base verb: She is saving money to buy a car.", ru: "to + инфинитив: She is saving money to buy a car.", uz: "to + fe’lning asosiy shakli: She is saving money to buy a car." },
          { en: "Short answers to Why? begin with To: Why are you here? — To see the director.", ru: "Краткий ответ на Why? начинается с To: Why are you here? — To see the director.", uz: "Why? savoliga qisqa javob To bilan boshlanadi: Why are you here? — To see the director." },
          { en: "Never “for to” + verb and never “for buying” when you mean a person's purpose.", ru: "Никогда «for to» + глагол и никогда «for buying», если речь о цели человека.", uz: "Shaxsning maqsadi haqida gap ketsa, hech qachon “for to” + fe’l va “for buying” ishlatilmaydi." },
          { en: "for + noun: I came for the books. · for + -ing = what a THING is used for: This app is for learning words.", ru: "for + существительное: I came for the books. · for + -ing = для чего служит ПРЕДМЕТ: This app is for learning words.", uz: "for + ot: I came for the books. · for + -ing = NARSA nima uchun ishlatilishi: This app is for learning words." },
        ],
        pattern: "S + V + to + base verb · for + noun",
      },
      {
        t: "explain",
        head: { en: "in order to and so as to: the formal pair", ru: "in order to и so as to: официальная пара", uz: "in order to va so as to: rasmiy juftlik" },
        body: {
          en: "in order to and so as to mean exactly the same as to, but they sound more formal and are common in writing, reports and exams: The company closed the road in order to repair the bridge. They are especially useful in the negative, because “to not do something” is not natural English. Say in order not to or so as not to: He left quietly so as not to wake the baby. Note the word order — not comes BEFORE to, never after it.",
          ru: "in order to и so as to значат то же самое, что и to, но звучат более официально и часто встречаются в письменной речи, отчётах и на экзаменах: The company closed the road in order to repair the bridge. Особенно они полезны в отрицании, потому что «to not do something» звучит неестественно. Говорите in order not to или so as not to: He left quietly so as not to wake the baby. Обратите внимание на порядок слов: not стоит ПЕРЕД to, а не после.",
          uz: "in order to va so as to to bilan aynan bir xil ma’noni beradi, lekin rasmiyroq eshitiladi va yozma nutqda, hisobotlarda hamda imtihonlarda ko‘p uchraydi: The company closed the road in order to repair the bridge. Ular ayniqsa inkorda foydali, chunki “to not do something” tabiiy ingliz tili emas. in order not to yoki so as not to deng: He left quietly so as not to wake the baby. So‘z tartibiga e’tibor bering: not to dan OLDIN keladi, keyin emas.",
        },
        rules: [
          { en: "in order to / so as to + base verb = a formal to: … in order to improve the service.", ru: "in order to / so as to + инфинитив = официальное to: … in order to improve the service.", uz: "in order to / so as to + fe’lning asosiy shakli = rasmiy to: … in order to improve the service." },
          { en: "Negative purpose: in order not to / so as not to + base verb. Not “to not”.", ru: "Отрицательная цель: in order not to / so as not to + инфинитив. Не «to not».", uz: "Inkor maqsad: in order not to / so as not to + fe’lning asosiy shakli. “to not” emas." },
          { en: "so as to is almost always used with verbs like avoid, be and have: so as to avoid problems.", ru: "so as to почти всегда используется с глаголами вроде avoid, be, have: so as to avoid problems.", uz: "so as to deyarli har doim avoid, be, have kabi fe’llar bilan ishlatiladi: so as to avoid problems." },
          { en: "In speech, plain to is still the most common choice. Keep the long forms for writing.", ru: "В разговорной речи чаще всего используется простое to. Длинные формы оставьте для письма.", uz: "Og‘zaki nutqda ko‘pincha oddiy to ishlatiladi. Uzun shakllarni yozma nutq uchun qoldiring." },
        ],
        pattern: "in order (not) to + base verb · so as (not) to + base verb",
      },
      {
        t: "explain",
        head: { en: "so that + a new subject", ru: "so that + новое подлежащее", uz: "so that + yangi ega" },
        body: {
          en: "to, in order to and so as to can only be used when the person who acts and the person who gets the result are the same: I study hard to pass the exam (I study, I pass). When the second part has a DIFFERENT subject, you need so that + subject + verb: The teacher spoke slowly so that we could understand her. The verb in the so that clause almost always carries a modal: can / will for the present and future, could / would for the past. You can also use so that with the same subject to sound a little more careful: I wrote it down so that I wouldn't forget. In informal speech people often drop that: I left early so I wouldn't be late.",
          ru: "to, in order to и so as to возможны только тогда, когда действующее лицо и тот, кто получает результат, — одно и то же: I study hard to pass the exam (я учусь, я сдаю). Если во второй части ДРУГОЕ подлежащее, нужно so that + подлежащее + сказуемое: The teacher spoke slowly so that we could understand her. В придаточном с so that почти всегда есть модальный глагол: can / will для настоящего и будущего, could / would для прошедшего. so that можно использовать и с тем же подлежащим, чтобы прозвучать аккуратнее: I wrote it down so that I wouldn't forget. В разговорной речи that часто опускают: I left early so I wouldn't be late.",
          uz: "to, in order to va so as to faqat ish bajaruvchi va natijani oluvchi bir xil bo‘lgandagina ishlatiladi: I study hard to pass the exam (men o‘qiyman, men topshiraman). Ikkinchi qismda BOSHQA ega bo‘lsa, so that + ega + kesim kerak: The teacher spoke slowly so that we could understand her. so that ergash gapida deyarli doim modal fe’l bo‘ladi: hozirgi va kelasi zamon uchun can / will, o‘tgan zamon uchun could / would. so that ni bir xil ega bilan ham ishlatish mumkin: I wrote it down so that I wouldn't forget. So‘zlashuv nutqida that ko‘pincha tushirib qoldiriladi: I left early so I wouldn't be late.",
        },
        rules: [
          { en: "Same subject → to / in order to: She called me to say thank you.", ru: "То же подлежащее → to / in order to: She called me to say thank you.", uz: "Bir xil ega → to / in order to: She called me to say thank you." },
          { en: "Different subject → so that: She called me so that I would not worry.", ru: "Другое подлежащее → so that: She called me so that I would not worry.", uz: "Boshqa ega → so that: She called me so that I would not worry." },
          { en: "Present / future: so that + can / will. Past: so that + could / would.", ru: "Настоящее / будущее: so that + can / will. Прошедшее: so that + could / would.", uz: "Hozirgi / kelasi zamon: so that + can / will. O‘tgan zamon: so that + could / would." },
          { en: "Never “so that + base verb” alone: not “so that catch the bus” — say so that I could catch the bus.", ru: "Нельзя «so that + инфинитив» без подлежащего: не «so that catch the bus», а so that I could catch the bus.", uz: "“so that + fe’l” yolg‘iz kelmaydi: “so that catch the bus” emas, so that I could catch the bus." },
        ],
        pattern: "so that + S + can / could / will / would + base verb",
      },
      {
        t: "examples",
        items: [
          {
            en: "I went to the market to buy some fresh bread.", tr: { ru: "Я пошёл на рынок, чтобы купить свежего хлеба.", uz: "Men yangi non olish uchun bozorga bordim." }, hl: "to buy",
            note: { en: "to + base verb. Never for to buy or for buying here.", ru: "to + инфинитив. Здесь невозможно ни for to buy, ни for buying.", uz: "to + fe’lning asosiy shakli. Bu yerda na for to buy, na for buying mumkin." },
          },
          { en: "Madina is saving money to visit her sister in London.", tr: { ru: "Мадина копит деньги, чтобы навестить сестру в Лондоне.", uz: "Madina Londondagi singlisini ko‘rgani borish uchun pul yig‘yapti." }, hl: "to visit" },
          { en: "We left home at five in order to avoid the traffic.", tr: { ru: "Мы вышли из дома в пять, чтобы избежать пробок.", uz: "Tirbandlikka tushmaslik uchun biz uydan soat beshda chiqdik." }, hl: "in order to avoid" },
          {
            en: "The teacher spoke slowly so that everyone could understand her.", tr: { ru: "Учительница говорила медленно, чтобы все могли её понять.", uz: "O‘qituvchi hamma uni tushunishi uchun sekin gapirdi." }, hl: "so that",
            note: { en: "Two different subjects (the teacher / everyone), so to is impossible here.", ru: "Два разных подлежащих (the teacher / everyone), поэтому to здесь невозможно.", uz: "Ikki xil ega (the teacher / everyone), shuning uchun bu yerda to mumkin emas." },
          },
          { en: "I wrote the address down so that I would not forget it.", tr: { ru: "Я записал адрес, чтобы его не забыть.", uz: "Manzilni unutmasligim uchun uni yozib qo‘ydim." }, hl: "so that" },
          { en: "She turned off her phone so as not to disturb the class.", tr: { ru: "Она выключила телефон, чтобы не мешать уроку.", uz: "U darsga xalaqit bermaslik uchun telefonini o‘chirdi." }, hl: "so as not to" },
          { en: "Aziz is learning Korean in order to work for a company in Seoul.", tr: { ru: "Азиз учит корейский, чтобы работать в компании в Сеуле.", uz: "Aziz Seuldagi kompaniyada ishlash uchun koreys tilini o‘rganyapti." }, hl: "in order to" },
          {
            en: "I came to your office for my documents.", tr: { ru: "Я пришёл к вам в офис за документами.", uz: "Men hujjatlarim uchun ofisingizga keldim." }, hl: "for my documents",
            note: { en: "for + noun is fine. With a verb it would be: to collect my documents.", ru: "for + существительное — нормально. С глаголом было бы: to collect my documents.", uz: "for + ot — to‘g‘ri. Fe’l bilan bo‘lsa: to collect my documents." },
          },
          { en: "What is this little button for?", tr: { ru: "Для чего эта маленькая кнопка?", uz: "Bu kichkina tugma nima uchun?" }, hl: "for?" },
          { en: "This app is for learning new words every day.", tr: { ru: "Это приложение — для ежедневного изучения новых слов.", uz: "Bu ilova har kuni yangi so‘zlar o‘rganish uchun." }, hl: "for learning" },
          { en: "They moved to Tashkent to give their children a better education.", tr: { ru: "Они переехали в Ташкент, чтобы дать детям лучшее образование.", uz: "Ular farzandlariga yaxshiroq ta’lim berish uchun Toshkentga ko‘chib o‘tishdi." }, hl: "to give" },
          { en: "He took a taxi in order not to be late for the interview.", tr: { ru: "Он взял такси, чтобы не опоздать на собеседование.", uz: "U suhbatga kechikmaslik uchun taksi oldi." }, hl: "in order not to" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "purpose", ipa: "/ˈpɜːpəs/", pos: "noun", def: { en: "the reason why you do something; what you want to achieve", ru: "цель: причина, по которой вы что-то делаете", uz: "maqsad: biror ishni nima uchun qilayotganingiz" }, tr: { ru: "цель", uz: "maqsad" }, ex: "The purpose of the meeting is to choose a new teacher.", exTr: { ru: "Цель встречи — выбрать нового учителя.", uz: "Yig‘ilishning maqsadi — yangi o‘qituvchi tanlash." } },
          { w: "in order to", ipa: "/ɪn ˈɔːdə tuː/", pos: "phrase", def: { en: "a formal way of saying to before a verb", ru: "официальный вариант to перед глаголом", uz: "fe’l oldidagi to ning rasmiy varianti" }, tr: { ru: "для того чтобы", uz: "… uchun" }, ex: "We use diagrams in order to explain the system.", exTr: { ru: "Мы используем схемы, чтобы объяснить систему.", uz: "Tizimni tushuntirish uchun biz chizmalardan foydalanamiz." } },
          { w: "so as to", ipa: "/ˌsəʊ əz ˈtuː/", pos: "phrase", def: { en: "the same as in order to; very common with not", ru: "то же, что и in order to; особенно часто с not", uz: "in order to bilan bir xil; ayniqsa not bilan ko‘p ishlatiladi" }, tr: { ru: "чтобы", uz: "… uchun" }, ex: "He whispered so as not to wake his sister.", exTr: { ru: "Он шептал, чтобы не разбудить сестру.", uz: "U singlisini uyg‘otmaslik uchun shivirladi." } },
          { w: "so that", ipa: "/ˈsəʊ ðət/", pos: "conjunction", def: { en: "introduces a purpose clause with its own subject and a modal verb", ru: "вводит придаточное цели со своим подлежащим и модальным глаголом", uz: "o‘z egasi va modal fe’li bor maqsad ergash gapini kiritadi" }, tr: { ru: "чтобы", uz: "… uchun, toki" }, ex: "Speak louder so that the others can hear you.", exTr: { ru: "Говорите громче, чтобы остальные могли вас слышать.", uz: "Boshqalar sizni eshitishi uchun balandroq gapiring." } },
          { w: "aim", ipa: "/eɪm/", pos: "noun / verb", def: { en: "the result you are trying to reach; to plan to do something", ru: "цель, которой вы хотите достичь; стремиться что-то сделать", uz: "erishmoqchi bo‘lgan natija; biror narsani ko‘zlamoq" }, tr: { ru: "цель; стремиться", uz: "maqsad; ko‘zlamoq" }, ex: "Our aim is to finish the project by Friday.", exTr: { ru: "Наша цель — закончить проект к пятнице.", uz: "Maqsadimiz — loyihani jumagacha tugatish." } },
          { w: "avoid", ipa: "/əˈvɔɪd/", pos: "verb", def: { en: "to stay away from something you do not want; + -ing", ru: "избегать чего-то нежелательного; после него -ing", uz: "istalmagan narsadan qochmoq; keyin -ing keladi" }, tr: { ru: "избегать", uz: "qochmoq" }, ex: "We took the metro to avoid the traffic.", exTr: { ru: "Мы поехали на метро, чтобы избежать пробок.", uz: "Tirbandlikdan qochish uchun metroda ketdik." } },
          { w: "reason", ipa: "/ˈriːzn/", pos: "noun", def: { en: "why something happens or why someone does something", ru: "причина: почему что-то происходит или зачем человек что-то делает", uz: "sabab: biror narsa nega sodir bo‘lishi yoki kimdir nega shunday qilishi" }, tr: { ru: "причина", uz: "sabab" }, ex: "The main reason for the delay was the weather.", exTr: { ru: "Главной причиной задержки была погода.", uz: "Kechikishning asosiy sababi — ob-havo edi." } },
          { w: "on purpose", ipa: "/ɒn ˈpɜːpəs/", pos: "phrase", def: { en: "not by accident; because you wanted to", ru: "нарочно, специально, а не случайно", uz: "tasodifan emas, ataylab" }, tr: { ru: "нарочно", uz: "ataylab" }, ex: "Sorry, I didn't break it on purpose.", exTr: { ru: "Извини, я сломал это не нарочно.", uz: "Kechirasiz, men uni ataylab sindirmadim." } },
          { w: "improve", ipa: "/ɪmˈpruːv/", pos: "verb", def: { en: "to make something better, or to get better", ru: "улучшать что-то или становиться лучше", uz: "biror narsani yaxshilamoq yoki yaxshilanmoq" }, tr: { ru: "улучшать", uz: "yaxshilamoq" }, ex: "She reads every evening to improve her English.", exTr: { ru: "Она читает каждый вечер, чтобы улучшить английский.", uz: "U ingliz tilini yaxshilash uchun har kuni kechqurun o‘qiydi." } },
          { w: "apply", ipa: "/əˈplaɪ/", pos: "verb", def: { en: "to ask officially for a job, a place or a visa", ru: "официально подавать заявление на работу, место или визу", uz: "ish, o‘qish joyi yoki viza uchun rasmiy ariza bermoq" }, tr: { ru: "подавать заявление", uz: "ariza bermoq" }, ex: "He is learning English in order to apply to a British university.", exTr: { ru: "Он учит английский, чтобы подать документы в британский университет.", uz: "U Britaniya universitetiga hujjat topshirish uchun ingliz tilini o‘rganyapti." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "You look tired. Why did you get up so early?", tr: { ru: "Ты выглядишь уставшей. Почему ты так рано встала?", uz: "Charchaganga o‘xshaysan. Nega bunchalik erta turding?" } },
          { who: "Olga", voice: "f", text: "To finish my application. I want to send it before Friday.", tr: { ru: "Чтобы дописать заявку. Хочу отправить её до пятницы.", uz: "Arizamni tugatish uchun. Uni jumagacha jo‘natmoqchiman." } },
          { who: "Tom", voice: "m", text: "Are you applying to the programme in Moscow?", tr: { ru: "Ты подаёшь на программу в Москве?", uz: "Moskvadagi dasturga ariza berayapsanmi?" } },
          { who: "Olga", voice: "f", text: "Yes. I am taking an extra course in order to improve my writing.", tr: { ru: "Да. Я хожу на дополнительный курс, чтобы улучшить письменную речь.", uz: "Ha. Yozishimni yaxshilash uchun qo‘shimcha kursga qatnayapman." } },
          { who: "Tom", voice: "m", text: "Good idea. Did you ask the teacher to read your essay?", tr: { ru: "Хорошая идея. Ты просила преподавателя прочитать твоё эссе?", uz: "Yaxshi fikr. O‘qituvchidan inshongni o‘qib berishini so‘radingmi?" } },
          { who: "Olga", voice: "f", text: "I printed two copies so that she could correct one of them at home.", tr: { ru: "Я распечатала два экземпляра, чтобы она могла исправить один дома.", uz: "Uyda bittasini tuzatib bera olishi uchun ikkita nusxa chiqardim." } },
          { who: "Tom", voice: "m", text: "And what is this folder for?", tr: { ru: "А для чего эта папка?", uz: "Bu papka esa nima uchun?" } },
          { who: "Olga", voice: "f", text: "For my certificates. I keep them together so as not to lose anything.", tr: { ru: "Для моих сертификатов. Я храню их вместе, чтобы ничего не потерять.", uz: "Sertifikatlarim uchun. Hech narsa yo‘qotmaslik uchun ularni birga saqlayman." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I came here for to learn English.", right: "I came here to learn English.",
            why: { en: "English never puts for before to. One word is enough: to learn.", ru: "В английском перед to никогда не ставится for. Достаточно одного слова: to learn.", uz: "Ingliz tilida to dan oldin hech qachon for qo‘yilmaydi. Bitta so‘z yetarli: to learn." },
          },
          {
            wrong: "I went to the shop for buying milk.", right: "I went to the shop to buy milk.",
            why: { en: "When a person has a purpose, use to + base verb. for + -ing describes what a THING is used for, not why a person acts.", ru: "Когда цель есть у человека, нужно to + инфинитив. for + -ing описывает назначение ПРЕДМЕТА, а не причину действия человека.", uz: "Maqsad shaxsga tegishli bo‘lsa, to + fe’lning asosiy shakli kerak. for + -ing NARSANING vazifasini bildiradi, shaxs harakatining sababini emas." },
          },
          {
            wrong: "I switched off my phone to not disturb the class.", right: "I switched off my phone so as not to disturb the class.",
            why: { en: "“to not + verb” is not natural. Put not before to: so as not to / in order not to disturb.", ru: "«to not + глагол» звучит неестественно. Ставьте not перед to: so as not to / in order not to disturb.", uz: "“to not + fe’l” tabiiy emas. not ni to dan oldin qo‘ying: so as not to / in order not to disturb." },
          },
          {
            wrong: "She left early so that catch the train.", right: "She left early so that she could catch the train.",
            why: { en: "A so that clause needs its own subject and usually a modal: so that she could catch it.", ru: "В придаточном с so that нужны своё подлежащее и обычно модальный глагол: so that she could catch it.", uz: "so that ergash gapida o‘z egasi va odatda modal fe’l bo‘lishi kerak: so that she could catch it." },
          },
          {
            wrong: "I use this app for learn new words.", right: "I use this app to learn new words.",
            why: { en: "After for you need a noun or an -ing form, never a base verb. Here to learn is the natural choice; for learning new words is also possible when you describe the app itself.", ru: "После for нужно существительное или форма на -ing, но не инфинитив без to. Здесь естественно to learn; for learning new words тоже возможно, если вы описываете само приложение.", uz: "for dan keyin ot yoki -ing shakli kerak, fe’lning asosiy shakli emas. Bu yerda to learn tabiiy; ilovaning o‘zini tavsiflasangiz, for learning new words ham mumkin." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e1", kind: "match",
          instr: { en: "Match each structure with what follows it.", ru: "Соедините каждую конструкцию с тем, что идёт после неё.", uz: "Har bir qolipni undan keyin keladigan narsa bilan moslang." },
          pairs: [
            { en: "to", m: { en: "+ base verb, the everyday choice", ru: "+ инфинитив без to, повседневный вариант", uz: "+ fe’lning asosiy shakli, kundalik variant" } },
            { en: "in order to", m: { en: "+ base verb, more formal, common in writing", ru: "+ инфинитив, более официально, типично для письменной речи", uz: "+ fe’lning asosiy shakli, rasmiyroq, yozma nutqda ko‘p" } },
            { en: "so that", m: { en: "+ subject + can / could / will / would + verb", ru: "+ подлежащее + can / could / will / would + глагол", uz: "+ ega + can / could / will / would + fe’l" } },
            { en: "so as not to", m: { en: "+ base verb, for a negative purpose", ru: "+ инфинитив, для отрицательной цели", uz: "+ fe’lning asosiy shakli, inkor maqsad uchun" } },
            { en: "for", m: { en: "+ a noun: I came for the keys", ru: "+ существительное: I came for the keys", uz: "+ ot: I came for the keys" } },
          ],
          hint: { en: "Only one of them takes a whole clause.", ru: "Только одна из конструкций требует целого придаточного.", uz: "Ulardan faqat bittasi butun ergash gap oladi." },
          why: { en: "to / in order to / so as to are followed by a base verb, so that by a clause with a modal, and for by a noun.", ru: "После to / in order to / so as to идёт инфинитив, после so that — придаточное с модальным глаголом, после for — существительное.", uz: "to / in order to / so as to dan keyin fe’lning asosiy shakli, so that dan keyin modal fe’lli ergash gap, for dan keyin ot keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e2", kind: "mc", instr: CHOOSE,
          prompt: "I went to the bank ___ some money.",
          options: ["to take out", "for taking out", "for take out"],
          answer: 0,
          wrong: {
            1: { en: "for + -ing does not express a person's purpose. Use to + base verb.", ru: "for + -ing не выражает цель человека. Нужно to + инфинитив.", uz: "for + -ing shaxsning maqsadini ifodalamaydi. to + fe’lning asosiy shakli kerak." },
            2: { en: "After for a base verb is impossible in any sentence.", ru: "После for инфинитив без to невозможен ни в каком предложении.", uz: "for dan keyin fe’lning asosiy shakli hech qanday gapda kela olmaydi." },
          },
          hint: { en: "Why did you go? Answer with to + verb.", ru: "Зачем вы пошли? Ответ — to + глагол.", uz: "Nega bordingiz? Javob — to + fe’l." },
          why: { en: "I went to the bank to take out some money. — to + base verb is the standard way to give a purpose.", ru: "I went to the bank to take out some money. — to + инфинитив — стандартный способ выразить цель.", uz: "I went to the bank to take out some money. — to + fe’lning asosiy shakli maqsadni ifodalashning odatiy yo‘li." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e3", kind: "mc", instr: CHOOSE,
          prompt: "She spoke slowly so that we ___ understand every word.",
          options: ["can", "could", "to"],
          answer: 1,
          wrong: {
            0: { en: "The main verb is in the past (spoke), so the modal must be past too.", ru: "Главный глагол в прошедшем времени (spoke), значит и модальный должен быть в прошедшем.", uz: "Asosiy fe’l o‘tgan zamonda (spoke), demak modal fe’l ham o‘tgan zamonda bo‘lishi kerak." },
            2: { en: "After so that + subject you need a modal verb, not to.", ru: "После so that + подлежащее нужен модальный глагол, а не to.", uz: "so that + egadan keyin modal fe’l kerak, to emas." },
          },
          hint: { en: "Look at the tense of spoke.", ru: "Посмотрите на время глагола spoke.", uz: "spoke fe’lining zamoniga qarang." },
          why: { en: "Past main verb → could in the so that clause: She spoke slowly so that we could understand every word.", ru: "Главный глагол в прошедшем → could в придаточном с so that: She spoke slowly so that we could understand every word.", uz: "Asosiy fe’l o‘tgan zamonda → so that ergash gapida could: She spoke slowly so that we could understand every word." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e4", kind: "fill",
          instr: { en: "Complete the sentence with one or more words that give the purpose.", ru: "Дополните предложение словом или словами, выражающими цель.", uz: "Gapni maqsadni bildiruvchi so‘z yoki so‘zlar bilan to‘ldiring." },
          prompt: "Aziz is saving money ___ buy a new laptop.",
          answer: ["to", "in order to", "so as to"],
          tr: { ru: "Азиз копит деньги, чтобы купить новый ноутбук.", uz: "Aziz yangi noutbuk sotib olish uchun pul yig‘yapti." },
          hint: { en: "A base verb (buy) follows, and the subject stays the same.", ru: "Дальше идёт инфинитив (buy), подлежащее то же самое.", uz: "Keyin fe’lning asosiy shakli (buy) keladi, ega o‘zgarmaydi." },
          why: { en: "Same subject + base verb → to buy (or the more formal in order to buy / so as to buy).", ru: "То же подлежащее + инфинитив → to buy (или более официально in order to buy / so as to buy).", uz: "Bir xil ega + fe’lning asosiy shakli → to buy (yoki rasmiyroq in order to buy / so as to buy)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e5", kind: "fill",
          instr: { en: "Write the missing word.", ru: "Напишите пропущенное слово.", uz: "Tushib qolgan so‘zni yozing." },
          prompt: "I wrote the number down ___ that I would not forget it.",
          answer: ["so"],
          tr: { ru: "Я записал номер, чтобы не забыть его.", uz: "Raqamni unutmasligim uchun uni yozib qo‘ydim." },
          hint: { en: "Two words introduce a purpose clause: ___ that.", ru: "Придаточное цели вводят два слова: ___ that.", uz: "Maqsad ergash gapini ikki so‘z kiritadi: ___ that." },
          why: { en: "so that + subject + would: I wrote the number down so that I would not forget it.", ru: "so that + подлежащее + would: I wrote the number down so that I would not forget it.", uz: "so that + ega + would: I wrote the number down so that I would not forget it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e6", kind: "fill",
          instr: { en: "Complete the negative purpose with one word.", ru: "Дополните отрицательную цель одним словом.", uz: "Inkor maqsadni bitta so‘z bilan to‘ldiring." },
          prompt: "They left the house early so as ___ to miss the bus.",
          answer: ["not"],
          tr: { ru: "Они вышли из дома рано, чтобы не опоздать на автобус.", uz: "Avtobusni o‘tkazib yubormaslik uchun ular uydan erta chiqishdi." },
          hint: { en: "Where does the negative word go — before or after to?", ru: "Где стоит отрицание — до или после to?", uz: "Inkor so‘zi qayerda turadi — to dan oldinmi yoki keyinmi?" },
          why: { en: "so as not to + base verb. The not always comes before to.", ru: "so as not to + инфинитив. not всегда стоит перед to.", uz: "so as not to + fe’lning asosiy shakli. not doim to dan oldin keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e7", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "What is this small key ___?",
          answer: ["for"],
          tr: { ru: "Для чего этот маленький ключик?", uz: "Bu kichkina kalit nima uchun?" },
          hint: { en: "We ask about the purpose of a THING with this preposition at the end.", ru: "О назначении ПРЕДМЕТА спрашивают с этим предлогом в конце.", uz: "NARSANING vazifasi haqida oxirida shu predlog bilan so‘raymiz." },
          why: { en: "What is it for? — the standard question about the purpose of an object. The answer uses for + -ing: It's for opening the garage.", ru: "What is it for? — стандартный вопрос о назначении предмета. В ответе — for + -ing: It's for opening the garage.", uz: "What is it for? — narsaning vazifasi haqidagi odatiy savol. Javobda for + -ing: It's for opening the garage." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I came here to learn English.",
            "I came here for learn English.",
            "I came here in order to learn English.",
            "I came here for learning English.",
            "I came here so that I could learn English.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Three structures work; two put for in front of a verb.", ru: "Три конструкции работают; в двух перед глаголом стоит for.", uz: "Uchta qolip ishlaydi; ikkitasida fe’l oldidan for turibdi." },
          why: { en: "to learn, in order to learn and so that I could learn are all correct. for learn is impossible, and for learning does not express a person's purpose.", ru: "to learn, in order to learn и so that I could learn — все верны. for learn невозможно, а for learning не выражает цель человека.", uz: "to learn, in order to learn va so that I could learn — hammasi to‘g‘ri. for learn mumkin emas, for learning esa shaxsning maqsadini ifodalamaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e9", kind: "multi",
          instr: { en: "Choose all the options that can replace to in “He got up early to catch the train.”", ru: "Выберите все варианты, которыми можно заменить to в предложении «He got up early to catch the train.»", uz: "“He got up early to catch the train.” gapidagi to ni almashtira oladigan barcha variantlarni tanlang." },
          prompt: "He got up early ___ catch the train.",
          options: ["in order to", "so as to", "for", "so that he"],
          answer: [0, 1],
          hint: { en: "Which options can stand directly before the base verb catch?", ru: "Какие варианты могут стоять прямо перед инфинитивом catch?", uz: "Qaysi variantlar to‘g‘ridan to‘g‘ri catch fe’li oldida tura oladi?" },
          why: { en: "in order to catch and so as to catch are both fine. for cannot come before a verb, and so that he would need a modal: so that he could catch it.", ru: "in order to catch и so as to catch подходят. for не может стоять перед глаголом, а после so that he нужен модальный глагол: so that he could catch it.", uz: "in order to catch va so as to catch to‘g‘ri. for fe’l oldida kela olmaydi, so that he dan keyin esa modal fe’l kerak: so that he could catch it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e10", kind: "mc", instr: CHOOSE,
          prompt: "I downloaded a map ___ get lost in the old city.",
          options: ["so as not to", "to not", "for not"],
          answer: 0,
          wrong: {
            1: { en: "“to not + verb” is not used in standard English.", ru: "«to not + глагол» в стандартном английском не употребляется.", uz: "“to not + fe’l” standart ingliz tilida ishlatilmaydi." },
            2: { en: "for cannot be followed by not + verb.", ru: "После for не может идти not + глагол.", uz: "for dan keyin not + fe’l kela olmaydi." },
          },
          hint: { en: "Put not in front of to.", ru: "Поставьте not перед to.", uz: "not ni to dan oldin qo‘ying." },
          why: { en: "so as not to get lost (or in order not to get lost) — the negative purpose always keeps not before to.", ru: "so as not to get lost (или in order not to get lost) — в отрицательной цели not всегда стоит перед to.", uz: "so as not to get lost (yoki in order not to get lost) — inkor maqsadda not doim to dan oldin turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e11", kind: "fix", instr: FIX,
          sentence: "I went to the market for buy some fruit.", at: 5, answer: ["to"],
          hint: { en: "Which word should stand in front of the verb buy?", ru: "Какое слово должно стоять перед глаголом buy?", uz: "buy fe’li oldida qaysi so‘z turishi kerak?" },
          why: { en: "I went to the market to buy some fruit. — a person's purpose is to + base verb.", ru: "I went to the market to buy some fruit. — цель человека выражается через to + инфинитив.", uz: "I went to the market to buy some fruit. — shaxsning maqsadi to + fe’lning asosiy shakli bilan ifodalanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e12", kind: "fix", instr: FIX,
          sentence: "He spoke slowly so that everyone can understand him.", at: 6, answer: ["could"],
          hint: { en: "The first verb is spoke. Which tense is that?", ru: "Первый глагол — spoke. Какое это время?", uz: "Birinchi fe’l — spoke. Bu qaysi zamon?" },
          why: { en: "He spoke slowly so that everyone could understand him. — a past main verb takes could, not can.", ru: "He spoke slowly so that everyone could understand him. — при главном глаголе в прошедшем нужен could, а не can.", uz: "He spoke slowly so that everyone could understand him. — asosiy fe’l o‘tgan zamonda bo‘lsa, can emas, could kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e13", kind: "fix", instr: FIX,
          sentence: "This knife is for cut bread.", at: 4, answer: ["cutting"],
          hint: { en: "What form always follows the preposition for?", ru: "Какая форма всегда идёт после предлога for?", uz: "for predlogidan keyin doim qaysi shakl keladi?" },
          why: { en: "This knife is for cutting bread. — for + -ing describes what an object is used for. (You can also say: This knife is used to cut bread.)", ru: "This knife is for cutting bread. — for + -ing описывает назначение предмета. (Можно также: This knife is used to cut bread.)", uz: "This knife is for cutting bread. — for + -ing narsaning vazifasini bildiradi. (Shuningdek: This knife is used to cut bread.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "did", "she", "buy", "the", "tickets", "for?"],
          tr: { ru: "Для чего она купила билеты?", uz: "U chiptalarni nima uchun sotib oldi?" },
          hint: { en: "In this question type, for goes to the very end.", ru: "В таком вопросе for уходит в самый конец.", uz: "Bunday savolda for eng oxiriga o‘tadi." },
          why: { en: "What did she buy the tickets for? — the preposition stays at the end; the answer is a purpose: For the concert on Sunday.", ru: "What did she buy the tickets for? — предлог остаётся в конце; ответ — цель: For the concert on Sunday.", uz: "What did she buy the tickets for? — predlog oxirida qoladi; javob — maqsad: For the concert on Sunday." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e15", kind: "listen", instr: LISTEN,
          say: "I set three alarms so that I would not oversleep before the exam.",
          prompt: "Why did the speaker set three alarms?",
          options: ["To avoid waking up late.", "Because the clock was broken.", "To wake his brother up."],
          answer: 0,
          wrong: { 2: { en: "The purpose clause is about the speaker, not about a brother: so that I would not oversleep.", ru: "Придаточное цели относится к самому говорящему, а не к брату: so that I would not oversleep.", uz: "Maqsad ergash gapi so‘zlovchining o‘ziga tegishli, akasiga emas: so that I would not oversleep." } },
          hint: { en: "Listen for so that and the words after it.", ru: "Слушайте so that и то, что идёт после.", uz: "so that ga va undan keyingi so‘zlarga quloq soling." },
          why: { en: "so that I would not oversleep = in order not to wake up late. Both express a negative purpose.", ru: "so that I would not oversleep = in order not to wake up late. Оба выражают отрицательную цель.", uz: "so that I would not oversleep = in order not to wake up late. Ikkalasi ham inkor maqsadni bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-purpose-e16", kind: "dict", instr: DICT,
          say: "We left early in order to avoid the traffic.",
          answer: ["We left early in order to avoid the traffic.", "We left early in order to avoid the traffic"],
          hint: { en: "Three words come before to avoid.", ru: "Перед to avoid стоят три слова.", uz: "to avoid dan oldin uchta so‘z turadi." },
          why: { en: "in order to + base verb is the formal way of saying to avoid the traffic.", ru: "in order to + инфинитив — официальный вариант выражения to avoid the traffic.", uz: "in order to + fe’lning asosiy shakli — to avoid the traffic ni ifodalashning rasmiy yo‘li." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Keep to, in order to and so that unstressed and quick, and stress the verb that follows.",
          ru: "Послушайте и повторите. Произносите to, in order to и so that быстро и без ударения, а ударение ставьте на следующий глагол.",
          uz: "Tinglang va takrorlang. to, in order to va so that ni urg‘usiz va tez ayting, urg‘uni esa keyingi fe’lga bering.",
        },
        lines: [
          { voice: "m", text: "I came here to learn, not to argue.", tr: { ru: "Я пришёл сюда учиться, а не спорить.", uz: "Men bu yerga bahslashish uchun emas, o‘rganish uchun keldim." } },
          { voice: "f", text: "She is working two jobs in order to pay for her studies.", tr: { ru: "Она работает на двух работах, чтобы оплатить учёбу.", uz: "U o‘qishini to‘lash uchun ikki joyda ishlayapti." } },
          { voice: "m2", text: "Write it down so that you don't forget the address.", tr: { ru: "Запиши, чтобы не забыть адрес.", uz: "Manzilni unutmasliging uchun yozib qo‘y." } },
          { voice: "f2", text: "He closed the door quietly so as not to wake the baby.", tr: { ru: "Он тихо закрыл дверь, чтобы не разбудить малыша.", uz: "U chaqaloqni uyg‘otmaslik uchun eshikni sekin yopdi." } },
          { voice: "f", text: "What is this app for? It's for checking the bus times.", tr: { ru: "Для чего это приложение? Для проверки расписания автобусов.", uz: "Bu ilova nima uchun? Avtobus jadvalini tekshirish uchun." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write about three things you are doing this year and why (100–140 words). Use to + verb twice, in order to or so as to once, so that + a clause once, and one question or sentence with for + a noun. Check that you never write “for to” or “for” before a verb.",
          ru: "Напишите о трёх вещах, которыми вы занимаетесь в этом году, и зачем (100–140 слов). Используйте дважды to + глагол, один раз in order to или so as to, один раз so that + придаточное и один раз for + существительное. Проверьте, что нигде нет «for to» и for перед глаголом.",
          uz: "Bu yil qilayotgan uchta ishingiz va ularning sababi haqida yozing (100–140 so‘z). Ikki marta to + fe’l, bir marta in order to yoki so as to, bir marta so that + ergash gap va bir marta for + ot ishlating. Hech qayerda “for to” va fe’l oldidan for yo‘qligini tekshiring.",
        },
        tips: [
          { en: "Ask yourself Why? after every sentence — the answer is your purpose clause.", ru: "После каждого предложения задайте себе вопрос Why? — ответ и будет придаточным цели.", uz: "Har bir gapdan keyin o‘zingizga Why? deb savol bering — javob maqsad qismi bo‘ladi." },
          { en: "Use so that only when the second subject is different, or when you need a modal: so that my parents can relax.", ru: "Используйте so that только когда второе подлежащее другое или нужен модальный глагол: so that my parents can relax.", uz: "so that ni faqat ikkinchi ega boshqa bo‘lganda yoki modal fe’l kerak bo‘lganda ishlating: so that my parents can relax." },
          { en: "For a negative purpose write so as not to or in order not to, never “to not”.", ru: "Для отрицательной цели пишите so as not to или in order not to, но не «to not».", uz: "Inkor maqsad uchun so as not to yoki in order not to yozing, “to not” emas." },
        ],
        model: "This year I am doing three things to change my life a little. First, I get up at six every morning to study English for an hour before work. I use a vocabulary app on the bus in order to learn ten new words a day. Second, I am saving part of my salary so that my sister can go to a summer language school in London next July. I keep the money in a separate account so as not to spend it by accident. Finally, I have joined a running club. I did not join it for the medals; I joined it to sleep better and to meet new people in my city.",
        modelTr: {
          ru: "В этом году я делаю три вещи, чтобы немного изменить свою жизнь. Во-первых, я встаю в шесть утра, чтобы час заниматься английским до работы. В автобусе я пользуюсь приложением, чтобы учить по десять новых слов в день. Во-вторых, я откладываю часть зарплаты, чтобы моя сестра смогла поехать в летнюю языковую школу в Лондоне в июле. Я держу эти деньги на отдельном счёте, чтобы случайно их не потратить. Наконец, я записался в беговой клуб. Я пришёл туда не за медалями; я пришёл, чтобы лучше спать и знакомиться с новыми людьми в своём городе.",
          uz: "Bu yil hayotimni biroz o‘zgartirish uchun uchta ishni qilyapman. Birinchidan, ishdan oldin bir soat ingliz tili o‘rganish uchun har kuni ertalab oltida turaman. Avtobusda kuniga o‘nta yangi so‘z yodlash uchun lug‘at ilovasidan foydalanaman. Ikkinchidan, singlim iyulda Londondagi yozgi til maktabiga bora olishi uchun maoshimning bir qismini jamg‘aryapman. Pulni tasodifan sarflab yubormaslik uchun alohida hisobda saqlayman. Nihoyat, yugurish klubiga a’zo bo‘ldim. Men u yerga medallar uchun emas, yaxshiroq uxlash va shahrimda yangi odamlar bilan tanishish uchun bordim.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-purpose-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I phoned her for to invite her.", "I phoned her to invite her.", "I phoned her for inviting her."],
        answer: 1,
        hint: { en: "A person's purpose = to + base verb.", ru: "Цель человека = to + инфинитив.", uz: "Shaxsning maqsadi = to + fe’lning asosiy shakli." },
        why: { en: "I phoned her to invite her. for to is never possible, and for inviting would describe the function of an object.", ru: "I phoned her to invite her. for to невозможно никогда, а for inviting описывало бы назначение предмета.", uz: "I phoned her to invite her. for to hech qachon mumkin emas, for inviting esa narsaning vazifasini bildiradi." },
      },
      {
        id: "b1-purpose-q2", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "He wore a mask so ___ not to catch the virus.",
        answer: ["as"],
        tr: { ru: "Он надел маску, чтобы не заразиться вирусом.", uz: "U virus yuqtirmaslik uchun niqob taqdi." },
        hint: { en: "so ___ not to + verb is a fixed phrase.", ru: "so ___ not to + глагол — устойчивое сочетание.", uz: "so ___ not to + fe’l — turg‘un ibora." },
        why: { en: "so as not to catch the virus. The full phrase is so as (not) to + base verb.", ru: "so as not to catch the virus. Полная конструкция — so as (not) to + инфинитив.", uz: "so as not to catch the virus. To‘liq qolip — so as (not) to + fe’lning asosiy shakli." },
      },
      {
        id: "b1-purpose-q3", kind: "fix", instr: FIX,
        sentence: "They moved to Tashkent for find better jobs.",
        at: 4, answer: ["to"],
        hint: { en: "for cannot stand before a verb.", ru: "for не может стоять перед глаголом.", uz: "for fe’l oldida tura olmaydi." },
        why: { en: "They moved to Tashkent to find better jobs. — or, more formally, in order to find better jobs.", ru: "They moved to Tashkent to find better jobs. — или, более официально, in order to find better jobs.", uz: "They moved to Tashkent to find better jobs. — yoki rasmiyroq: in order to find better jobs." },
      },
      {
        id: "b1-purpose-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which structure needs its own subject and usually a modal verb?",
        options: ["to + base verb", "in order to + base verb", "so that + clause"],
        answer: 2,
        hint: { en: "Which one is followed by a whole clause?", ru: "После какой конструкции идёт целое придаточное?", uz: "Qaysi biridan keyin butun ergash gap keladi?" },
        why: { en: "so that + subject + can / could / will / would + verb. The other two are followed by a base verb only.", ru: "so that + подлежащее + can / could / will / would + глагол. После двух других идёт только инфинитив.", uz: "so that + ega + can / could / will / would + fe’l. Qolgan ikkitasidan keyin faqat fe’lning asosiy shakli keladi." },
      },
      {
        id: "b1-purpose-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences express purpose correctly?",
        options: [
          "She is working hard so that her family can live better.",
          "She is working hard for her family can live better.",
          "She is working hard in order to help her family.",
          "She is working hard for help her family.",
        ],
        answer: [0, 2],
        hint: { en: "for is a preposition: it cannot introduce a clause or a verb.", ru: "for — предлог: он не может вводить ни придаточное, ни глагол.", uz: "for — predlog: u na ergash gapni, na fe’lni kirita oladi." },
        why: { en: "so that + clause and in order to + base verb are both correct. Neither “for her family can live” nor “for help” is possible English.", ru: "so that + придаточное и in order to + инфинитив верны. Ни «for her family can live», ни «for help» в английском невозможны.", uz: "so that + ergash gap va in order to + fe’lning asosiy shakli to‘g‘ri. Na “for her family can live”, na “for help” ingliz tilida mumkin." },
      },
    ],
  },
  {
    id: "b1-the-more", level: "b1", unit: "b1-u19", title: "Articles in general; the more… the better",
    mins: 20, skills: ["grammar", "reading", "writing"],
    goal: {
      en: "You will be able to talk about things in general with the right article — or with no article at all — to use the where English really needs it, and to build the double comparative pattern: the more you practise, the better you get.",
      ru: "Вы научитесь говорить о вещах в общем смысле с правильным артиклем — или вообще без него, — ставить the там, где он действительно нужен, и строить двойную сравнительную конструкцию: the more you practise, the better you get.",
      uz: "Siz narsalar haqida umumiy ma’noda to‘g‘ri artikl bilan — yoki umuman artiklsiz — gapirishni, the ni haqiqatan kerak bo‘lgan joyda ishlatishni va qo‘sh qiyosiy qolipni tuzishni o‘rganasiz: the more you practise, the better you get.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Talking in general: usually no article", ru: "Речь в общем смысле: обычно без артикля", uz: "Umumiy ma’noda gapirish: odatda artiklsiz" },
        body: {
          en: "When you say something about a whole class of things, English normally uses a plural noun with NO article: Dogs are loyal. Books are expensive. Teachers work hard. Russian and Uzbek have no articles, so students often add one where English wants none: “The dogs are loyal” means those particular dogs, not dogs in general. Uncountable and abstract nouns behave the same way: Water freezes at zero. I love music. Money cannot buy happiness. There are two other ways to generalise. a/an + singular picks any one example (A dog needs exercise every day), and the + singular talks about the species, the invention or the instrument (The dog was the first domestic animal. The telephone changed the world. She plays the piano). The + singular sounds formal or scientific; the plural with no article is the everyday choice.",
          ru: "Когда вы говорите о целом классе предметов, в английском обычно употребляется существительное во множественном числе БЕЗ артикля: Dogs are loyal. Books are expensive. Teachers work hard. В русском артиклей нет, поэтому студенты часто добавляют лишний: «The dogs are loyal» значит «эти конкретные собаки», а не собаки вообще. Неисчисляемые и абстрактные существительные ведут себя так же: Water freezes at zero. I love music. Money cannot buy happiness. Есть ещё два способа обобщения. a/an + существительное в единственном числе берёт любой один пример (A dog needs exercise every day), а the + единственное число говорит о виде, изобретении или инструменте (The dog was the first domestic animal. The telephone changed the world. She plays the piano). Вариант с the звучит официально или научно; повседневный выбор — множественное число без артикля.",
          uz: "Butun bir turkum narsalar haqida gapirganda, ingliz tilida odatda ko‘plikdagi ot ARTIKLSIZ ishlatiladi: Dogs are loyal. Books are expensive. Teachers work hard. O‘zbek tilida artikl yo‘q, shuning uchun o‘quvchilar ko‘pincha ortiqcha artikl qo‘shadi: “The dogs are loyal” umuman itlar emas, balki o‘sha aniq itlar degani. Sanalmaydigan va mavhum otlar ham shunday: Water freezes at zero. I love music. Money cannot buy happiness. Umumlashtirishning yana ikki yo‘li bor. a/an + birlikdagi ot istalgan bitta namunani oladi (A dog needs exercise every day), the + birlik esa tur, ixtiro yoki cholg‘u asbobi haqida gapiradi (The dog was the first domestic animal. The telephone changed the world. She plays the piano). the li variant rasmiy yoki ilmiy eshitiladi; kundalik tanlov — artiklsiz ko‘plik.",
        },
        rules: [
          { en: "General statement → plural, no article: Dogs are loyal. Children learn fast.", ru: "Общее утверждение → множественное число без артикля: Dogs are loyal. Children learn fast.", uz: "Umumiy fikr → artiklsiz ko‘plik: Dogs are loyal. Children learn fast." },
          { en: "Uncountable and abstract nouns → no article: I love music. Life is short. Time is money.", ru: "Неисчисляемые и абстрактные существительные → без артикля: I love music. Life is short. Time is money.", uz: "Sanalmaydigan va mavhum otlar → artiklsiz: I love music. Life is short. Time is money." },
          { en: "the + singular = the species, the invention, the instrument: The computer changed everything. He plays the guitar.", ru: "the + единственное число = вид, изобретение, инструмент: The computer changed everything. He plays the guitar.", uz: "the + birlik = tur, ixtiro, cholg‘u: The computer changed everything. He plays the guitar." },
          { en: "a/an + singular = any one example: A teacher needs patience.", ru: "a/an + единственное число = любой один пример: A teacher needs patience.", uz: "a/an + birlik = istalgan bitta namuna: A teacher needs patience." },
        ],
        pattern: "Dogs are loyal. (general) ↔ The dogs are loyal. (these dogs)",
      },
      {
        t: "explain",
        head: { en: "When English really needs the", ru: "Когда the действительно нужен", uz: "the haqiqatan qachon kerak" },
        body: {
          en: "Use the when both speakers know exactly which thing is meant. That happens with unique things (the sun, the moon, the sky, the Internet, the police), with superlatives and ordinals (the best student, the first time), with only and same (the only problem, the same answer), and with anything mentioned before (I bought a book. The book was excellent). Geography has its own habits: the goes with rivers, seas, oceans and mountain ranges (the Volga, the Black Sea, the Alps) and with plural country names (the Netherlands, the USA), but NOT with most countries, cities, lakes or single mountains (Uzbekistan, Tashkent, Lake Baikal, Mount Everest). Finally, a few fixed phrases drop the article completely: go to school, be at home, go to work, after breakfast, by bus, at night.",
          ru: "the ставится, когда оба собеседника точно знают, о каком предмете речь. Это происходит с единственными в своём роде вещами (the sun, the moon, the sky, the Internet, the police), с превосходной степенью и порядковыми числительными (the best student, the first time), со словами only и same (the only problem, the same answer) и со всем, что уже упоминалось (I bought a book. The book was excellent). У географии свои привычки: the употребляется с реками, морями, океанами и горными хребтами (the Volga, the Black Sea, the Alps) и с названиями стран во множественном числе (the Netherlands, the USA), но НЕ с большинством стран, городов, озёр и отдельных гор (Uzbekistan, Tashkent, Lake Baikal, Mount Everest). Наконец, в ряде устойчивых выражений артикля нет вовсе: go to school, be at home, go to work, after breakfast, by bus, at night.",
          uz: "the ikkala suhbatdosh ham qaysi narsa haqida gap ketayotganini aniq bilganda qo‘yiladi. Bu yagona narsalar bilan (the sun, the moon, the sky, the Internet, the police), orttirma daraja va tartib sonlar bilan (the best student, the first time), only va same so‘zlari bilan (the only problem, the same answer) hamda avval tilga olingan narsa bilan sodir bo‘ladi (I bought a book. The book was excellent). Geografiyaning o‘z odatlari bor: the daryolar, dengizlar, okeanlar va tog‘ tizmalari bilan (the Volga, the Black Sea, the Alps) hamda ko‘plikdagi mamlakat nomlari bilan (the Netherlands, the USA) ishlatiladi, lekin ko‘pchilik mamlakat, shahar, ko‘l va yakka tog‘ nomlari bilan ishlatilMAYDI (Uzbekistan, Tashkent, Lake Baikal, Mount Everest). Nihoyat, bir qancha turg‘un iboralarda artikl umuman yo‘q: go to school, be at home, go to work, after breakfast, by bus, at night.",
        },
        rules: [
          { en: "the + unique things: the sun, the sky, the Internet, the environment.", ru: "the + единственные в своём роде: the sun, the sky, the Internet, the environment.", uz: "the + yagona narsalar: the sun, the sky, the Internet, the environment." },
          { en: "the + superlative / first / only / same: the best, the first time, the only one.", ru: "the + превосходная степень / first / only / same: the best, the first time, the only one.", uz: "the + orttirma daraja / first / only / same: the best, the first time, the only one." },
          { en: "the + rivers, seas and mountain ranges; no the with countries, cities and single mountains.", ru: "the + реки, моря, горные хребты; без the со странами, городами и отдельными горами.", uz: "the + daryolar, dengizlar, tog‘ tizmalari; mamlakat, shahar va yakka tog‘lar bilan the yo‘q." },
          { en: "No article in fixed phrases: go to school, at home, to work, by bus, at night.", ru: "Без артикля в устойчивых выражениях: go to school, at home, to work, by bus, at night.", uz: "Turg‘un iboralarda artiklsiz: go to school, at home, to work, by bus, at night." },
        ],
        pattern: "the + only one of its kind · the + superlative · no article in fixed phrases",
      },
      {
        t: "explain",
        head: { en: "the more… the better", ru: "the more… the better", uz: "the more… the better" },
        body: {
          en: "To say that two things change together — чем… тем, qancha… shuncha — English uses a double comparative: The more you practise, the better you get. Each half begins with the and a comparative form, and the two halves are separated by a comma. The comparative can be an adjective (the better, the easier), an adverb (the faster, the more carefully) or more/fewer + a noun (the more books you read, the fewer mistakes you make). The short form drops the verbs completely: The sooner, the better. Two mistakes are very common at B1: leaving out the first the (“More you read, the faster you learn”) and using a superlative instead of a comparative (“the more you practise, the best you get”).",
          ru: "Чтобы сказать, что две вещи меняются вместе («чем… тем»), в английском используется двойная сравнительная конструкция: The more you practise, the better you get. Каждая половина начинается с the и сравнительной формы, а между половинами ставится запятая. Сравнительная форма может быть прилагательным (the better, the easier), наречием (the faster, the more carefully) или сочетанием more/fewer + существительное (the more books you read, the fewer mistakes you make). В краткой форме глаголы опускаются совсем: The sooner, the better. На уровне B1 очень часты две ошибки: пропуск первого the («More you read, the faster you learn») и превосходная степень вместо сравнительной («the more you practise, the best you get»).",
          uz: "Ikki narsa birga o‘zgarishini aytish uchun (qancha… shuncha) ingliz tilida qo‘sh qiyosiy qolip ishlatiladi: The more you practise, the better you get. Har bir yarim the va qiyosiy shakl bilan boshlanadi, ikki yarim esa vergul bilan ajratiladi. Qiyosiy shakl sifat (the better, the easier), ravish (the faster, the more carefully) yoki more/fewer + ot (the more books you read, the fewer mistakes you make) bo‘lishi mumkin. Qisqa shaklda fe’llar umuman tushirib qoldiriladi: The sooner, the better. B1 darajasida ikki xato juda ko‘p uchraydi: birinchi the ni tushirib qoldirish (“More you read, the faster you learn”) va qiyosiy daraja o‘rniga orttirma darajani ishlatish (“the more you practise, the best you get”).",
        },
        rules: [
          { en: "The + comparative + clause, the + comparative + clause: The older I get, the less I worry.", ru: "The + сравнительная степень + предложение, the + сравнительная степень + предложение: The older I get, the less I worry.", uz: "The + qiyosiy daraja + gap, the + qiyosiy daraja + gap: The older I get, the less I worry." },
          { en: "Both halves need the — including the first one.", ru: "the нужен в обеих половинах — в том числе в первой.", uz: "the ikkala yarmida ham kerak — birinchisida ham." },
          { en: "With nouns: The more money you earn, the more tax you pay.", ru: "С существительными: The more money you earn, the more tax you pay.", uz: "Otlar bilan: The more money you earn, the more tax you pay." },
          { en: "Short form, no verbs: The sooner, the better. The cheaper, the better.", ru: "Краткая форма без глаголов: The sooner, the better. The cheaper, the better.", uz: "Fe’lsiz qisqa shakl: The sooner, the better. The cheaper, the better." },
        ],
        pattern: "The + more / -er …, the + more / -er …",
      },
      {
        t: "examples",
        items: [
          {
            en: "Dogs are loyal animals, but cats are more independent.", tr: { ru: "Собаки — преданные животные, а кошки более независимые.", uz: "Itlar sodiq hayvonlar, mushuklar esa mustaqilroq." }, hl: "Dogs",
            note: { en: "A general statement: plural, no article. “The dogs” would mean some particular dogs.", ru: "Общее утверждение: множественное число без артикля. «The dogs» означало бы каких-то конкретных собак.", uz: "Umumiy fikr: artiklsiz ko‘plik. “The dogs” aniq bir itlarni anglatardi." },
          },
          { en: "The dog was the first animal that people kept at home.", tr: { ru: "Собака была первым животным, которое люди приручили.", uz: "It — odamlar uyda saqlagan birinchi hayvon." }, hl: "The dog" },
          { en: "Money cannot buy happiness, but it does buy time.", tr: { ru: "Деньги не покупают счастье, но покупают время.", uz: "Pul baxt sotib ololmaydi, lekin vaqt sotib oladi." }, hl: "Money" },
          { en: "My sister plays the piano and the guitar.", tr: { ru: "Моя сестра играет на фортепиано и на гитаре.", uz: "Singlim pianino va gitara chaladi." }, hl: "the piano" },
          { en: "Aziz is the best student in our group this year.", tr: { ru: "Азиз — лучший студент в нашей группе в этом году.", uz: "Aziz bu yil guruhimizdagi eng yaxshi talaba." }, hl: "the best" },
          { en: "The sun was very strong, so we stayed inside until five.", tr: { ru: "Солнце было очень сильным, поэтому мы сидели дома до пяти.", uz: "Quyosh juda qizdirdi, shuning uchun soat beshgacha ichkarida qoldik." }, hl: "The sun" },
          {
            en: "I speak Russian at home and English at work.", tr: { ru: "Дома я говорю по-русски, а на работе по-английски.", uz: "Uyda ruscha, ishda esa inglizcha gapiraman." }, hl: "Russian",
            note: { en: "Languages never take an article: I speak Russian, not “the Russian”.", ru: "Названия языков никогда не берут артикль: I speak Russian, а не «the Russian».", uz: "Til nomlari hech qachon artikl olmaydi: I speak Russian, “the Russian” emas." },
          },
          { en: "We go to school by bus every morning.", tr: { ru: "Мы каждое утро ездим в школу на автобусе.", uz: "Biz har kuni ertalab maktabga avtobusda boramiz." }, hl: "to school" },
          {
            en: "The more you practise, the better you get.", tr: { ru: "Чем больше практикуешься, тем лучше получается.", uz: "Qancha ko‘p mashq qilsang, shuncha yaxshi bo‘ladi." }, hl: "The more",
            note: { en: "Two halves, two comparatives, two the — and a comma in the middle.", ru: "Две половины, две сравнительные формы, два the — и запятая посередине.", uz: "Ikki yarim, ikkita qiyosiy shakl, ikkita the — va o‘rtada vergul." },
          },
          { en: "The sooner we leave, the earlier we will arrive in Bukhara.", tr: { ru: "Чем раньше мы выедем, тем раньше приедем в Бухару.", uz: "Qancha erta yo‘lga chiqsak, Buxoroga shuncha erta yetib boramiz." }, hl: "The sooner" },
          { en: "The Volga is the longest river in Europe.", tr: { ru: "Волга — самая длинная река в Европе.", uz: "Volga — Yevropadagi eng uzun daryo." }, hl: "The Volga" },
          { en: "Life is short, and good friends are rare.", tr: { ru: "Жизнь коротка, а хорошие друзья — редкость.", uz: "Hayot qisqa, yaxshi do‘stlar esa kam." }, hl: "Life" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "article", ipa: "/ˈɑːtɪkl/", pos: "noun", def: { en: "the grammar word a, an or the in front of a noun", ru: "артикль: служебное слово a, an или the перед существительным", uz: "artikl: ot oldidagi a, an yoki the yordamchi so‘zi" }, tr: { ru: "артикль", uz: "artikl" }, ex: "English has only three articles: a, an and the.", exTr: { ru: "В английском всего три артикля: a, an и the.", uz: "Ingliz tilida bor-yo‘g‘i uchta artikl bor: a, an va the." } },
          { w: "loyal", ipa: "/ˈlɔɪəl/", pos: "adjective", def: { en: "always supporting a person or a group; never leaving them", ru: "преданный: всегда поддерживающий человека или группу", uz: "sodiq: odam yoki guruhni doim qo‘llab-quvvatlaydigan" }, tr: { ru: "преданный", uz: "sodiq" }, ex: "He has been a loyal friend for twenty years.", exTr: { ru: "Он был преданным другом двадцать лет.", uz: "U yigirma yildan beri sodiq do‘st bo‘lib keladi." } },
          { w: "invention", ipa: "/ɪnˈvenʃn/", pos: "noun", def: { en: "a new thing that somebody has designed for the first time", ru: "изобретение: новая вещь, созданная впервые", uz: "ixtiro: birinchi marta yaratilgan yangi narsa" }, tr: { ru: "изобретение", uz: "ixtiro" }, ex: "The wheel is probably the oldest invention in history.", exTr: { ru: "Колесо — вероятно, древнейшее изобретение в истории.", uz: "G‘ildirak — ehtimol tarixdagi eng qadimgi ixtiro." } },
          { w: "happiness", ipa: "/ˈhæpinəs/", pos: "noun", def: { en: "the feeling of being happy; an abstract noun with no article", ru: "счастье: абстрактное существительное, употребляется без артикля", uz: "baxt: artiklsiz ishlatiladigan mavhum ot" }, tr: { ru: "счастье", uz: "baxt" }, ex: "For many people happiness means quiet evenings at home.", exTr: { ru: "Для многих счастье — это тихие вечера дома.", uz: "Ko‘pchilik uchun baxt — uydagi tinch kechalar." } },
          { w: "advice", ipa: "/ədˈvaɪs/", pos: "noun", def: { en: "an opinion about what somebody should do; uncountable, so never “an advice”", ru: "совет: неисчисляемое, поэтому нельзя «an advice»", uz: "maslahat: sanalmaydigan, shuning uchun “an advice” bo‘lmaydi" }, tr: { ru: "совет", uz: "maslahat" }, ex: "She gave me some very useful advice about the exam.", exTr: { ru: "Она дала мне очень полезный совет насчёт экзамена.", uz: "U menga imtihon haqida juda foydali maslahat berdi." } },
          { w: "progress", ipa: "/ˈprəʊɡres/", pos: "noun", def: { en: "movement towards a better result; uncountable", ru: "прогресс, продвижение; неисчисляемое", uz: "taraqqiyot, siljish; sanalmaydigan" }, tr: { ru: "прогресс", uz: "taraqqiyot" }, ex: "You are making good progress with your pronunciation.", exTr: { ru: "Вы делаете хорошие успехи в произношении.", uz: "Talaffuzingizda yaxshi natijalarga erishyapsiz." } },
          { w: "practise", ipa: "/ˈpræktɪs/", pos: "verb", def: { en: "to do something again and again in order to get better at it", ru: "тренироваться: делать что-то снова и снова, чтобы научиться лучше", uz: "mashq qilmoq: yaxshiroq bo‘lish uchun qayta-qayta bajarmoq" }, tr: { ru: "тренироваться", uz: "mashq qilmoq" }, ex: "I practise speaking with my cousin every Sunday.", exTr: { ru: "Я тренирую разговорную речь с двоюродным братом каждое воскресенье.", uz: "Har yakshanba amakivachcham bilan gapirishni mashq qilaman." } },
          { w: "vocabulary", ipa: "/vəˈkæbjələri/", pos: "noun", def: { en: "all the words that a person knows or that a language has", ru: "словарный запас: все слова, которые человек знает", uz: "lug‘at boyligi: odam biladigan barcha so‘zlar" }, tr: { ru: "словарный запас", uz: "lug‘at boyligi" }, ex: "Reading is the fastest way to build vocabulary.", exTr: { ru: "Чтение — самый быстрый способ расширить словарный запас.", uz: "O‘qish — lug‘at boyligini oshirishning eng tez yo‘li." } },
          { w: "the Internet", ipa: "/ði ˈɪntənet/", pos: "noun", def: { en: "the worldwide computer network; it always takes the", ru: "интернет: всемирная сеть; всегда с артиклем the", uz: "internet: butun dunyo tarmog‘i; doim the bilan keladi" }, tr: { ru: "интернет", uz: "internet" }, ex: "I found the recipe on the Internet.", exTr: { ru: "Я нашёл рецепт в интернете.", uz: "Retseptni internetdan topdim." } },
          { w: "rare", ipa: "/reə/", pos: "adjective", def: { en: "not often found or seen", ru: "редкий: встречается нечасто", uz: "kam uchraydigan, noyob" }, tr: { ru: "редкий", uz: "noyob" }, ex: "Snow is rare in this part of the country.", exTr: { ru: "Снег в этой части страны — редкость.", uz: "Mamlakatning bu qismida qor kam bo‘ladi." } },
        ],
      },
      {
        t: "reading",
        title: "The more, the better?",
        text: "Teachers often say that practice makes perfect, but what does that really mean? Research on language learning gives a surprisingly simple answer: the more often you practise, the better you remember. Twenty minutes a day works better than three hours on Sunday, because the brain needs sleep in order to store new information.\n\nTechnology has changed the way people study. The computer, and later the Internet, made dictionaries, films and real conversations available to everybody. Students in Tashkent can now talk to students in London for free. However, the tools are not magic. Apps are useful, but they cannot replace the work of the learner.\n\nExperts give almost every student the same advice. First, read books that are slightly too easy, not slightly too hard: the easier the text, the faster you read, and the faster you read, the more new words you meet. Second, start speaking in the first week. Mistakes are information, not failure. Third, choose material that you actually enjoy — music, football videos, cooking channels — because interest is what brings you back tomorrow.\n\nLife is busy and time is short. Nevertheless, the students who succeed are rarely the cleverest ones in the room. They are simply the ones who show up every day.",
        note: {
          en: "Notice the articles: Teachers, Students, Apps, Mistakes and Life are general (no article), while the Internet, the brain and the cleverest ones need the.",
          ru: "Обратите внимание на артикли: Teachers, Students, Apps, Mistakes и Life стоят в общем значении (без артикля), а the Internet, the brain и the cleverest ones требуют the.",
          uz: "Artikllarga e’tibor bering: Teachers, Students, Apps, Mistakes va Life umumiy ma’noda (artiklsiz), the Internet, the brain va the cleverest ones esa the ni talab qiladi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "The dogs are loyal animals.", right: "Dogs are loyal animals.",
            why: { en: "For a statement about dogs in general, use the plural with no article. With the, the sentence is about some particular dogs that we can both see.", ru: "Для утверждения о собаках вообще нужно множественное число без артикля. С the речь идёт о каких-то конкретных собаках, которые нам обоим известны.", uz: "Umuman itlar haqida fikr aytilsa, artiklsiz ko‘plik kerak. the bilan gap ikkalamizga ma’lum bo‘lgan aniq itlar haqida bo‘ladi." },
          },
          {
            wrong: "I like the music very much.", right: "I like music very much.",
            why: { en: "Abstract and uncountable nouns take no article in general statements. The music is correct only about the music playing now.", ru: "Абстрактные и неисчисляемые существительные в общем значении идут без артикля. The music уместно только о музыке, которая звучит сейчас.", uz: "Mavhum va sanalmaydigan otlar umumiy ma’noda artiklsiz keladi. The music faqat hozir yangrayotgan musiqa haqida to‘g‘ri bo‘ladi." },
          },
          {
            wrong: "More you practise, better you get.", right: "The more you practise, the better you get.",
            why: { en: "The double comparative needs the in BOTH halves. Without them the sentence is not English.", ru: "В двойной сравнительной конструкции the нужен в ОБЕИХ половинах. Без них предложение не по-английски.", uz: "Qo‘sh qiyosiy qolipda the IKKALA yarmida ham kerak. Usiz gap inglizcha bo‘lmaydi." },
          },
          {
            wrong: "The more you practise, the best you get.", right: "The more you practise, the better you get.",
            why: { en: "This pattern always uses a comparative (better, easier, faster), never a superlative (best, easiest).", ru: "В этой конструкции всегда сравнительная степень (better, easier, faster), а не превосходная (best, easiest).", uz: "Bu qolipda doim qiyosiy daraja (better, easier, faster) ishlatiladi, orttirma daraja (best, easiest) emas." },
          },
          {
            wrong: "He is best student in the class.", right: "He is the best student in the class.",
            why: { en: "A superlative always takes the, because there is only one best. Dropping it is the mirror image of adding the to general plurals.", ru: "Превосходная степень всегда с the, потому что «лучший» только один. Его пропуск — зеркальная ошибка к лишнему the в общих утверждениях.", uz: "Orttirma daraja doim the bilan keladi, chunki “eng yaxshi” bitta bo‘ladi. Uni tushirib qoldirish — umumiy gaplarda ortiqcha the qo‘yishning teskari xatosi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence correctly makes a statement about dogs in general?",
          options: ["The dogs are loyal animals.", "Dogs are loyal animals.", "A dogs are loyal animals."],
          answer: 1,
          wrong: {
            0: { en: "With the, you are talking about particular dogs, not dogs as a species.", ru: "С the речь идёт о конкретных собаках, а не о собаках как виде.", uz: "the bilan tur sifatidagi itlar emas, aniq itlar haqida gap ketadi." },
            2: { en: "a cannot stand before a plural noun.", ru: "a не может стоять перед существительным во множественном числе.", uz: "a ko‘plikdagi ot oldida tura olmaydi." },
          },
          hint: { en: "General statements use the plural with no article.", ru: "В общих утверждениях — множественное число без артикля.", uz: "Umumiy fikrlarda artiklsiz ko‘plik ishlatiladi." },
          why: { en: "Dogs are loyal animals. — plural + no article is the normal way to generalise in English.", ru: "Dogs are loyal animals. — множественное число без артикля — обычный способ обобщения в английском.", uz: "Dogs are loyal animals. — artiklsiz ko‘plik ingliz tilida umumlashtirishning odatiy yo‘li." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e2", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "Water boils at one hundred degrees.",
            "The water boils at one hundred degrees.",
            "I love music.",
            "I love the music.",
            "The music at the party was too loud.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Ask yourself: general truth, or one particular thing?", ru: "Спросите себя: это общая истина или один конкретный предмет?", uz: "O‘zingizdan so‘rang: bu umumiy haqiqatmi yoki aniq bir narsami?" },
          why: { en: "General truths take no article (Water boils…, I love music). the is right only when we mean something specific: the music at the party.", ru: "Общие истины идут без артикля (Water boils…, I love music). the уместен только для конкретного: the music at the party.", uz: "Umumiy haqiqatlar artiklsiz keladi (Water boils…, I love music). the faqat aniq narsa uchun to‘g‘ri: the music at the party." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e3", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "___ more you read, the faster you learn.",
          answer: ["The"],
          tr: { ru: "Чем больше читаешь, тем быстрее учишься.", uz: "Qancha ko‘p o‘qisang, shuncha tez o‘rganasan." },
          hint: { en: "Look at the second half of the sentence and copy its first word.", ru: "Посмотрите на вторую половину предложения и повторите её первое слово.", uz: "Gapning ikkinchi yarmiga qarang va uning birinchi so‘zini takrorlang." },
          why: { en: "Both halves of the pattern begin with the: The more you read, the faster you learn.", ru: "Обе половины конструкции начинаются с the: The more you read, the faster you learn.", uz: "Qolipning ikkala yarmi ham the bilan boshlanadi: The more you read, the faster you learn." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e4", kind: "fill",
          instr: { en: "Write the comparative form of the adjective in brackets.", ru: "Напишите сравнительную форму прилагательного в скобках.", uz: "Qavs ichidagi sifatning qiyosiy shaklini yozing." },
          prompt: "The more you practise, the ___ (good) your pronunciation becomes.",
          answer: ["better"],
          tr: { ru: "Чем больше тренируешься, тем лучше становится произношение.", uz: "Qancha ko‘p mashq qilsang, talaffuzing shuncha yaxshilanadi." },
          hint: { en: "good has an irregular comparative.", ru: "У good неправильная сравнительная форма.", uz: "good ning qiyosiy shakli noto‘g‘ri yasaladi." },
          why: { en: "good → better. The pattern always takes a comparative, so “the best” would be wrong here.", ru: "good → better. В конструкции всегда сравнительная степень, поэтому «the best» здесь ошибка.", uz: "good → better. Qolipda doim qiyosiy daraja keladi, shuning uchun “the best” bu yerda xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e5", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Mount Everest is ___ highest mountain in the world.",
          answer: ["the"],
          tr: { ru: "Эверест — самая высокая гора в мире.", uz: "Everest — dunyodagi eng baland tog‘." },
          hint: { en: "There is only one highest mountain.", ru: "Самая высокая гора только одна.", uz: "Eng baland tog‘ bitta." },
          why: { en: "A superlative always takes the: the highest mountain. Note that the name Mount Everest itself has no article.", ru: "Превосходная степень всегда с the: the highest mountain. При этом само название Mount Everest идёт без артикля.", uz: "Orttirma daraja doim the oladi: the highest mountain. Mount Everest nomining o‘zi esa artiklsiz keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e6", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "___ Internet has completely changed the way we work.",
          answer: ["The"],
          tr: { ru: "Интернет полностью изменил то, как мы работаем.", uz: "Internet biz ishlash usulini butunlay o‘zgartirdi." },
          hint: { en: "There is only one of it in the world.", ru: "В мире он один.", uz: "U dunyoda yagona." },
          why: { en: "the Internet is unique, like the sun and the sky, so it always takes the.", ru: "the Internet — единственный в своём роде, как the sun и the sky, поэтому всегда с the.", uz: "the Internet the sun va the sky kabi yagona, shuning uchun doim the oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e7", kind: "match",
          instr: { en: "Match each example with the rule it shows.", ru: "Соедините каждый пример с правилом, которое он иллюстрирует.", uz: "Har bir misolni u ko‘rsatayotgan qoida bilan moslang." },
          pairs: [
            { en: "Children learn languages quickly.", m: { en: "a general statement: plural, no article", ru: "общее утверждение: множественное число, без артикля", uz: "umumiy fikr: ko‘plik, artiklsiz" } },
            { en: "The telephone changed the world.", m: { en: "the + singular for an invention", ru: "the + единственное число для изобретения", uz: "ixtiro uchun the + birlik" } },
            { en: "She plays the guitar.", m: { en: "the with musical instruments", ru: "the с музыкальными инструментами", uz: "the cholg‘u asboblari bilan" } },
            { en: "I go to school at eight.", m: { en: "a fixed phrase with no article", ru: "устойчивое выражение без артикля", uz: "artiklsiz turg‘un ibora" } },
            { en: "We crossed the Alps by train.", m: { en: "the with mountain ranges", ru: "the с горными хребтами", uz: "the tog‘ tizmalari bilan" } },
          ],
          hint: { en: "Two of the examples are about general truths, three are about specific rules for the.", ru: "Два примера — про общие истины, три — про особые правила для the.", uz: "Ikki misol umumiy haqiqat haqida, uchtasi the uchun maxsus qoidalar haqida." },
          why: { en: "No article for general plurals and fixed phrases; the for inventions, instruments and mountain ranges.", ru: "Без артикля — общие множественные и устойчивые выражения; the — изобретения, инструменты и горные хребты.", uz: "Umumiy ko‘plik va turg‘un iboralar artiklsiz; ixtirolar, cholg‘ular va tog‘ tizmalari the bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e8", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["He is best player in the team.", "He is the best player in the team.", "He is a best player in the team."],
          answer: 1,
          wrong: {
            0: { en: "A superlative cannot stand without the.", ru: "Превосходная степень не может стоять без the.", uz: "Orttirma daraja the siz kela olmaydi." },
            2: { en: "a means “one of many”, which contradicts “the best”.", ru: "a значит «один из многих», что противоречит смыслу «лучший».", uz: "a “ko‘pdan biri” degani, bu esa “eng yaxshi” ma’nosiga zid." },
          },
          hint: { en: "How many best players can a team have?", ru: "Сколько лучших игроков может быть в команде?", uz: "Jamoada nechta eng yaxshi o‘yinchi bo‘lishi mumkin?" },
          why: { en: "the best player — superlatives are unique, so they always take the.", ru: "the best player — превосходная степень уникальна, поэтому всегда с the.", uz: "the best player — orttirma daraja yagona, shuning uchun doim the bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e9", kind: "multi",
          instr: { en: "Choose all the nouns that take NO article in a general statement.", ru: "Выберите все существительные, которые в общем значении идут БЕЗ артикля.", uz: "Umumiy ma’noda ARTIKLSIZ keladigan barcha otlarni tanlang." },
          prompt: "Which nouns need no article when you speak in general?",
          options: ["happiness", "Internet", "advice", "music", "sun"],
          answer: [0, 2, 3],
          hint: { en: "Two of them are unique things that always take the.", ru: "Два из них — единственные в своём роде и всегда с the.", uz: "Ulardan ikkitasi yagona narsalar va doim the oladi." },
          why: { en: "happiness, advice and music are abstract or uncountable: no article. the Internet and the sun are unique, so they keep the.", ru: "happiness, advice и music — абстрактные или неисчисляемые: без артикля. the Internet и the sun единственные в своём роде, поэтому с the.", uz: "happiness, advice va music mavhum yoki sanalmaydigan: artiklsiz. the Internet va the sun yagona, shuning uchun the bilan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e10", kind: "mc", instr: CHOOSE,
          prompt: "According to the text, what is the best kind of book for a learner?",
          options: ["A book that is slightly too easy.", "A book that is slightly too hard.", "A book about grammar rules."],
          answer: 0,
          wrong: { 1: { en: "The text says the opposite: slightly too easy, not slightly too hard.", ru: "В тексте сказано наоборот: чуть слишком лёгкая, а не чуть слишком трудная.", uz: "Matnda teskarisi aytilgan: biroz oson, biroz qiyin emas." } },
          hint: { en: "Look at the first piece of advice from the experts.", ru: "Посмотрите на первый совет экспертов.", uz: "Mutaxassislarning birinchi maslahatiga qarang." },
          why: { en: "“Read books that are slightly too easy” — because the easier the text, the faster you read, and the more words you meet.", ru: "«Read books that are slightly too easy» — потому что чем легче текст, тем быстрее читаешь и тем больше слов встречаешь.", uz: "“Read books that are slightly too easy” — chunki matn qancha oson bo‘lsa, shuncha tez o‘qiysiz va shuncha ko‘p so‘z uchratasiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e11", kind: "mc", instr: CHOOSE,
          prompt: "According to the text, which students usually succeed?",
          options: ["The cleverest students in the room.", "The students who study three hours on Sunday.", "The students who practise every day."],
          answer: 2,
          wrong: { 1: { en: "The text says twenty minutes a day works better than three hours on Sunday.", ru: "В тексте сказано, что двадцать минут в день работают лучше, чем три часа в воскресенье.", uz: "Matnda kuniga yigirma daqiqa yakshanbadagi uch soatdan samaraliroq deyilgan." } },
          hint: { en: "Read the last two sentences again.", ru: "Перечитайте последние два предложения.", uz: "Oxirgi ikki gapni qayta o‘qing." },
          why: { en: "“They are simply the ones who show up every day.” Regular short practice beats both talent and long single sessions.", ru: "«They are simply the ones who show up every day.» Регулярная короткая практика важнее и таланта, и редких долгих занятий.", uz: "“They are simply the ones who show up every day.” Muntazam qisqa mashq ham iste’doddan, ham uzoq yakka mashg‘ulotdan ustun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e12", kind: "fix", instr: FIX,
          sentence: "He is a best student in our class.", at: 2, answer: ["the"],
          hint: { en: "Which article goes with a superlative?", ru: "Какой артикль идёт с превосходной степенью?", uz: "Orttirma daraja bilan qaysi artikl keladi?" },
          why: { en: "He is the best student in our class. — there is only one best, so a is impossible.", ru: "He is the best student in our class. — лучший только один, поэтому a невозможно.", uz: "He is the best student in our class. — eng yaxshisi bitta, shuning uchun a mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e13", kind: "fix", instr: FIX,
          sentence: "The more I learn English, the easy it becomes.", at: 6, answer: ["easier"],
          hint: { en: "Which form of easy does this pattern need?", ru: "Какая форма easy нужна в этой конструкции?", uz: "Bu qolipda easy ning qaysi shakli kerak?" },
          why: { en: "The more I learn English, the easier it becomes. — both halves need a comparative.", ru: "The more I learn English, the easier it becomes. — в обеих половинах нужна сравнительная степень.", uz: "The more I learn English, the easier it becomes. — ikkala yarmida ham qiyosiy daraja kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e14", kind: "fix", instr: FIX,
          sentence: "The telephone was a important invention.", at: 3, answer: ["an"],
          hint: { en: "Listen to the first sound of important.", ru: "Прислушайтесь к первому звуку слова important.", uz: "important so‘zining birinchi tovushiga quloq soling." },
          why: { en: "an important invention — a becomes an before a vowel sound.", ru: "an important invention — перед гласным звуком a превращается в an.", uz: "an important invention — unli tovush oldidan a an ga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e15", kind: "order", instr: ORDER_Q,
          words: ["Which", "is", "the", "longest", "river", "in", "Russia?"],
          tr: { ru: "Какая река самая длинная в России?", uz: "Rossiyadagi eng uzun daryo qaysi?" },
          hint: { en: "A superlative keeps its the directly in front of it.", ru: "Перед превосходной степенью стоит the.", uz: "Orttirma darajadan oldin the turadi." },
          why: { en: "Which is the longest river in Russia? — the answer is the Volga: rivers take the, countries do not.", ru: "Which is the longest river in Russia? — ответ: the Volga; реки идут с the, страны — без.", uz: "Which is the longest river in Russia? — javob: the Volga; daryolar the bilan, mamlakatlar artiklsiz keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e16", kind: "listen", instr: LISTEN,
          say: "The more vegetables you eat, the healthier you feel.",
          prompt: "What does the speaker mean?",
          options: ["Eating more vegetables makes you feel healthier.", "Vegetables are not very healthy.", "You should eat fewer vegetables."],
          answer: 0,
          hint: { en: "Two changes happen together: more vegetables and …?", ru: "Два изменения происходят вместе: больше овощей и …?", uz: "Ikki o‘zgarish birga sodir bo‘ladi: ko‘proq sabzavot va …?" },
          why: { en: "The more …, the healthier … — the second change follows the first one automatically.", ru: "The more …, the healthier … — второе изменение автоматически следует за первым.", uz: "The more …, the healthier … — ikkinchi o‘zgarish birinchisidan kelib chiqadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-the-more-e17", kind: "dict", instr: DICT,
          say: "The sooner you start, the easier it is.",
          answer: ["The sooner you start, the easier it is.", "The sooner you start the easier it is"],
          hint: { en: "Six small words and two comparatives. Do not forget either the.", ru: "Шесть коротких слов и две сравнительные формы. Не забудьте оба the.", uz: "Oltita kichik so‘z va ikkita qiyosiy shakl. Ikkala the ni ham unutmang." },
          why: { en: "The sooner you start, the easier it is. — the + comparative in both halves, with a comma between them.", ru: "The sooner you start, the easier it is. — the + сравнительная степень в обеих половинах, между ними запятая.", uz: "The sooner you start, the easier it is. — ikkala yarmida the + qiyosiy daraja, orasida vergul." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Keep the unstressed and short, and put the stress on the comparative word.",
          ru: "Послушайте и повторите. Произносите the коротко и без ударения, а ударение ставьте на сравнительную форму.",
          uz: "Tinglang va takrorlang. the ni qisqa va urg‘usiz ayting, urg‘uni esa qiyosiy shaklga bering.",
        },
        lines: [
          { voice: "f", text: "The more you practise, the better you get.", tr: { ru: "Чем больше тренируешься, тем лучше получается.", uz: "Qancha ko‘p mashq qilsang, shuncha yaxshi bo‘ladi." } },
          { voice: "m", text: "The sooner, the better.", tr: { ru: "Чем раньше, тем лучше.", uz: "Qancha erta bo‘lsa, shuncha yaxshi." } },
          { voice: "f2", text: "Books are expensive, but libraries are free.", tr: { ru: "Книги дорогие, а библиотеки бесплатные.", uz: "Kitoblar qimmat, kutubxonalar esa bepul." } },
          { voice: "m2", text: "The older I get, the less I worry about small things.", tr: { ru: "Чем старше я становлюсь, тем меньше переживаю из-за мелочей.", uz: "Yoshim ulg‘aygan sari mayda narsalardan kamroq tashvishlanaman." } },
          { voice: "f", text: "Life is short, so choose your friends carefully.", tr: { ru: "Жизнь коротка, поэтому выбирай друзей внимательно.", uz: "Hayot qisqa, shuning uchun do‘stlaringni ehtiyotkorlik bilan tanla." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write your own advice for a student who is starting English (100–140 words). Use at least two general statements with a plural and no article, one sentence with a superlative and the, and two sentences with the … the … (for example: the more you listen, the easier it becomes).",
          ru: "Напишите свой совет человеку, который начинает учить английский (100–140 слов). Используйте минимум два общих утверждения с множественным числом без артикля, одно предложение с превосходной степенью и the и два предложения с the … the … (например: the more you listen, the easier it becomes).",
          uz: "Ingliz tilini endi boshlayotgan o‘quvchiga o‘z maslahatingizni yozing (100–140 so‘z). Kamida ikkita artiklsiz ko‘plikdagi umumiy fikr, bitta orttirma daraja va the li gap hamda ikkita the … the … qolipidagi gap ishlating (masalan: the more you listen, the easier it becomes).",
        },
        tips: [
          { en: "Before each noun ask: do I mean all of them, or one particular one? All of them → plural, no article.", ru: "Перед каждым существительным спрашивайте: я имею в виду все или одно конкретное? Все → множественное число без артикля.", uz: "Har bir otdan oldin so‘rang: men hammasini nazarda tutyapmanmi yoki aniq bittasini? Hammasini → artiklsiz ko‘plik." },
          { en: "In the … the … sentences, check that you have written the twice and used a comparative, not a superlative.", ru: "В предложениях the … the … проверьте, что the написано дважды и использована сравнительная, а не превосходная степень.", uz: "the … the … gaplarida the ikki marta yozilganini va orttirma emas, qiyosiy daraja ishlatilganini tekshiring." },
          { en: "Remember the fixed phrases: go to school, at home, by bus, at night — no article at all.", ru: "Помните устойчивые выражения: go to school, at home, by bus, at night — вообще без артикля.", uz: "Turg‘un iboralarni eslang: go to school, at home, by bus, at night — umuman artiklsiz." },
        ],
        model: "My advice is simple. Languages are not subjects that you can finish; they are habits. Beginners often buy expensive books and then study once a week. In my experience, the shorter your lesson, the easier it is to repeat it tomorrow. Twenty minutes every evening is the best plan I know. Listen to songs and watch short videos in English, because music and films teach pronunciation faster than grammar tables. Speak from the first week, even if your sentences are short and full of mistakes. Mistakes are information. Finally, remember that the more you enjoy the material, the longer you will continue, and time is the only thing that really builds a language.",
        modelTr: {
          ru: "Мой совет прост. Языки — это не предметы, которые можно закончить; это привычки. Новички часто покупают дорогие учебники, а потом занимаются раз в неделю. По моему опыту, чем короче занятие, тем легче повторить его завтра. Двадцать минут каждый вечер — лучший план, который я знаю. Слушайте песни и смотрите короткие видео на английском, потому что музыка и фильмы учат произношению быстрее, чем таблицы по грамматике. Говорите с первой недели, даже если ваши предложения короткие и полны ошибок. Ошибки — это информация. И наконец, помните: чем больше вам нравится материал, тем дольше вы будете продолжать, а именно время по-настоящему строит язык.",
          uz: "Maslahatim oddiy. Tillar — tugatib bo‘ladigan fanlar emas, ular odatdir. Boshlovchilar ko‘pincha qimmat kitoblar sotib oladi, keyin esa haftada bir marta shug‘ullanadi. Mening tajribamda, darsingiz qancha qisqa bo‘lsa, ertaga uni takrorlash shuncha oson. Har kuni kechqurun yigirma daqiqa — men bilgan eng yaxshi reja. Inglizcha qo‘shiqlar tinglang va qisqa videolar ko‘ring, chunki musiqa va filmlar talaffuzni grammatika jadvallaridan tezroq o‘rgatadi. Birinchi haftadanoq gapiring, hatto gaplaringiz qisqa va xatolarga to‘la bo‘lsa ham. Xatolar — bu ma’lumot. Nihoyat, esda tuting: material qancha yoqsa, shuncha uzoq davom etasiz, tilni esa haqiqatan faqat vaqt quradi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-the-more-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I think the children learn languages quickly.", "I think children learn languages quickly.", "I think a children learn languages quickly."],
        answer: 1,
        hint: { en: "The sentence is about children everywhere, not about particular children.", ru: "Речь о детях вообще, а не о конкретных детях.", uz: "Gap umuman bolalar haqida, aniq bolalar haqida emas." },
        why: { en: "A general statement uses the plural with no article: children learn languages quickly.", ru: "В общем утверждении — множественное число без артикля: children learn languages quickly.", uz: "Umumiy fikrda artiklsiz ko‘plik ishlatiladi: children learn languages quickly." },
      },
      {
        id: "b1-the-more-q2", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "___ more you sleep, the better you work.",
        answer: ["The"],
        tr: { ru: "Чем больше спишь, тем лучше работаешь.", uz: "Qancha ko‘p uxlasang, shuncha yaxshi ishlaysan." },
        hint: { en: "Copy the first word of the second half.", ru: "Повторите первое слово второй половины.", uz: "Ikkinchi yarmining birinchi so‘zini takrorlang." },
        why: { en: "The more …, the better … — the double comparative always starts both halves with the.", ru: "The more …, the better … — в двойной сравнительной обе половины начинаются с the.", uz: "The more …, the better … — qo‘sh qiyosiy qolipda ikkala yarim ham the bilan boshlanadi." },
      },
      {
        id: "b1-the-more-q3", kind: "fix", instr: FIX,
        sentence: "The sun rises in a east.",
        at: 4, answer: ["the"],
        hint: { en: "There is only one east.", ru: "Восток один.", uz: "Sharq bitta." },
        why: { en: "The sun rises in the east. — directions, like the sun itself, are unique and take the.", ru: "The sun rises in the east. — стороны света, как и само солнце, единственны и идут с the.", uz: "The sun rises in the east. — tomonlar, quyoshning o‘zi kabi, yagona va the oladi." },
      },
      {
        id: "b1-the-more-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["She plays violin very well.", "She plays the violin very well.", "She plays a violin very well."],
        answer: 1,
        hint: { en: "Musical instruments have their own small rule.", ru: "У музыкальных инструментов своё маленькое правило.", uz: "Cholg‘u asboblarining o‘z kichik qoidasi bor." },
        why: { en: "play + the + instrument: play the violin, play the piano, play the guitar.", ru: "play + the + инструмент: play the violin, play the piano, play the guitar.", uz: "play + the + cholg‘u: play the violin, play the piano, play the guitar." },
      },
      {
        id: "b1-the-more-q5", kind: "multi", instr: CHOOSE_ALL,
        prompt: "Which sentences are correct general statements?",
        options: ["Dogs make good pets.", "The dogs make good pets.", "Honey is sweeter than sugar.", "The honey is sweeter than sugar."],
        answer: [0, 2],
        hint: { en: "A general statement never needs the.", ru: "Общему утверждению the не нужен.", uz: "Umumiy fikrga the kerak emas." },
        why: { en: "Dogs make good pets and Honey is sweeter than sugar are general. With the, both sentences point at particular dogs or a particular jar of honey.", ru: "Dogs make good pets и Honey is sweeter than sugar — общие утверждения. С the оба предложения указывают на конкретных собак или конкретную банку мёда.", uz: "Dogs make good pets va Honey is sweeter than sugar — umumiy fikrlar. the bilan ikkala gap ham aniq itlarga yoki aniq bir idish asalga ishora qiladi." },
      },
    ],
  },
  {
    id: "b1-rhythm", level: "b1", unit: "b1-u19", title: "Rhythm and sentence stress",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to hear and produce English rhythm: stress the content words, squeeze the function words between them, keep the beat steady, and move the main stress when you want to contrast or correct something.",
      ru: "Вы научитесь слышать и воспроизводить английский ритм: выделять знаменательные слова, «сжимать» служебные между ними, держать ровный ритм и смещать главное ударение, когда нужно противопоставить или поправить.",
      uz: "Siz ingliz nutqining ritmini eshitish va takrorlashni o‘rganasiz: mazmunli so‘zlarga urg‘u berish, yordamchi so‘zlarni ular orasiga siqish, bir tekis zarbni saqlash va biror narsani qarama-qarshi qo‘yish yoki tuzatish kerak bo‘lganda asosiy urg‘uni ko‘chirish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Content words carry the beat", ru: "Знаменательные слова несут ритм", uz: "Mazmunli so‘zlar zarbni olib yuradi" },
        body: {
          en: "In an English sentence the words are not equal. Content words — nouns, main verbs, adjectives, adverbs, question words and negatives — carry the meaning, so they are louder, longer and clearer. Function words — articles, prepositions, auxiliary verbs, pronouns and conjunctions — are grammar glue, so they are short, quiet and often reduced to the vowel /ə/. The TEACHer GAVE us a LIST of NEW WORDS has five strong syllables and seven weak ones. Russian and Uzbek give almost every syllable the same length (syllable-timed rhythm), which is why careful word-by-word English sounds slow and mechanical to a British ear. English is stress-timed: the strong beats arrive at regular intervals and everything else is squeezed in between.",
          ru: "В английском предложении слова не равны. Знаменательные слова — существительные, смысловые глаголы, прилагательные, наречия, вопросительные слова и отрицания — несут смысл, поэтому они громче, длиннее и чётче. Служебные слова — артикли, предлоги, вспомогательные глаголы, местоимения и союзы — это грамматический «клей»: они короткие, тихие и часто сводятся к звуку /ə/. В The TEACHer GAVE us a LIST of NEW WORDS пять сильных слогов и семь слабых. В русском и узбекском почти все слоги примерно одинаковой длины (слоговой ритм), поэтому аккуратная речь «по словам» звучит для британца медленно и механически. Английский — язык с тактовым ритмом: сильные удары идут через равные промежутки, а всё остальное сжимается между ними.",
          uz: "Ingliz gapida so‘zlar teng emas. Mazmunli so‘zlar — otlar, asosiy fe’llar, sifatlar, ravishlar, so‘roq so‘zlari va inkorlar — ma’noni tashiydi, shuning uchun ular balandroq, cho‘ziqroq va aniqroq aytiladi. Yordamchi so‘zlar — artikllar, predloglar, yordamchi fe’llar, olmoshlar va bog‘lovchilar — grammatik “yelim”: ular qisqa, past va ko‘pincha /ə/ tovushiga qisqaradi. The TEACHer GAVE us a LIST of NEW WORDS da beshta kuchli va yettita kuchsiz bo‘g‘in bor. O‘zbek tilida deyarli har bir bo‘g‘in bir xil uzunlikda aytiladi (bo‘g‘in ritmi), shuning uchun so‘zma-so‘z aytilgan ingliz tili ingliz qulog‘iga sekin va mexanik eshitiladi. Ingliz tili urg‘u ritmiga ega: kuchli zarblar bir xil oraliqda keladi, qolgan hamma narsa esa ular orasiga siqiladi.",
        },
        rules: [
          { en: "Stressed: nouns, main verbs, adjectives, adverbs, question words, not and never.", ru: "Под ударением: существительные, смысловые глаголы, прилагательные, наречия, вопросительные слова, not и never.", uz: "Urg‘uli: otlar, asosiy fe’llar, sifatlar, ravishlar, so‘roq so‘zlari, not va never." },
          { en: "Unstressed: a, the, to, of, for, is, are, was, do, can, I, you, he, and, but.", ru: "Без ударения: a, the, to, of, for, is, are, was, do, can, I, you, he, and, but.", uz: "Urg‘usiz: a, the, to, of, for, is, are, was, do, can, I, you, he, and, but." },
          { en: "Weak vowels become /ə/: to /tə/, of /əv/, can /kən/, them /ðəm/, was /wəz/.", ru: "Слабые гласные становятся /ə/: to /tə/, of /əv/, can /kən/, them /ðəm/, was /wəz/.", uz: "Kuchsiz unlilar /ə/ ga aylanadi: to /tə/, of /əv/, can /kən/, them /ðəm/, was /wəz/." },
          { en: "Rule of thumb: if the word still makes sense in a telegram, stress it.", ru: "Простое правило: если слово сохранилось бы в телеграмме, ставьте на него ударение.", uz: "Oddiy qoida: agar so‘z telegrammada ham qolsa, unga urg‘u bering." },
        ],
        pattern: "da-DUM-da-da-DUM-da-DUM",
      },
      {
        t: "explain",
        head: { en: "The beat stays steady", ru: "Ритм остаётся ровным", uz: "Zarb bir tekis qoladi" },
        body: {
          en: "Because the strong beats come at regular intervals, extra small words do not make the sentence longer — they only make the weak parts faster. Say these three sentences and tap the table on each capital letter: DOGS EAT BONES. The DOGS EAT the BONES. The DOGS have EAten the BONES. All three take about the same time, although the third has nearly twice as many words. This is the single most useful fact about English pronunciation: you do not need to speak fast, you need to make the weak parts short. Keep your taps even, and do not stop between words — pause only where there is a comma or a full stop.",
          ru: "Поскольку сильные удары идут через равные промежутки, лишние маленькие слова не удлиняют предложение — они лишь ускоряют слабые участки. Произнесите три предложения, отбивая рукой каждую заглавную букву: DOGS EAT BONES. The DOGS EAT the BONES. The DOGS have EAten the BONES. Все три занимают примерно одинаковое время, хотя в третьем почти вдвое больше слов. Это самый полезный факт об английском произношении: вам не нужно говорить быстро — нужно делать слабые участки короткими. Держите удары ровными и не останавливайтесь между словами: пауза только там, где стоит запятая или точка.",
          uz: "Kuchli zarblar bir xil oraliqda kelgani uchun qo‘shimcha kichik so‘zlar gapni uzaytirmaydi — ular faqat kuchsiz qismlarni tezlashtiradi. Bu uch gapni ayting va har bir bosh harfda stolni chertib turing: DOGS EAT BONES. The DOGS EAT the BONES. The DOGS have EAten the BONES. Uchalasi ham taxminan bir xil vaqt oladi, garchi uchinchisida so‘zlar deyarli ikki barobar ko‘p bo‘lsa ham. Bu ingliz talaffuzi haqidagi eng foydali fakt: tez gapirish shart emas, kuchsiz qismlarni qisqa qilish kerak. Chertishlaringizni bir tekis saqlang va so‘zlar orasida to‘xtamang — pauza faqat vergul yoki nuqta turgan joyda bo‘ladi.",
        },
        rules: [
          { en: "Three stressed words = three beats, whatever stands between them.", ru: "Три ударных слова = три удара, что бы между ними ни стояло.", uz: "Uchta urg‘uli so‘z = uchta zarb, ular orasida nima turishidan qat’i nazar." },
          { en: "Tap your finger on every stressed syllable and keep the taps even.", ru: "Отбивайте пальцем каждый ударный слог и держите ритм ровным.", uz: "Har bir urg‘uli bo‘g‘inda barmog‘ingiz bilan chertib turing va zarbni bir tekis saqlang." },
          { en: "The small words between two beats get SHORTER, never louder.", ru: "Маленькие слова между двумя ударами становятся КОРОЧЕ, а не громче.", uz: "Ikki zarb orasidagi kichik so‘zlar balandroq emas, QISQAROQ bo‘ladi." },
          { en: "Pause at commas and full stops only, not after every word.", ru: "Паузы — только на запятых и точках, а не после каждого слова.", uz: "Pauza faqat vergul va nuqtada bo‘ladi, har bir so‘zdan keyin emas." },
        ],
        pattern: "DOGS EAT BONES = The DOGS have EAten the BONES (3 beats)",
      },
      {
        t: "explain",
        head: { en: "Stress changes the meaning", ru: "Ударение меняет смысл", uz: "Urg‘u ma’noni o‘zgartiradi" },
        body: {
          en: "By default the main stress of a sentence falls on the LAST content word: I'm going to the MARKET. But you can move it to correct somebody or to show a contrast, and the meaning changes completely. I didn't say SHE took your money = somebody else took it. I didn't SAY she took your money = I only hinted at it. I didn't say she took your MONEY = she took something else. English also stresses new information and leaves known information weak: Where are you going? — To the MARKET. (going is already known, so it is weak.) When you stress a function word on purpose, it takes its strong vowel again: I said FROM /frɒm/ Anna, not FOR /fɔː/ Anna.",
          ru: "По умолчанию главное ударение в предложении падает на ПОСЛЕДНЕЕ знаменательное слово: I'm going to the MARKET. Но его можно сместить, чтобы кого-то поправить или показать противопоставление, и смысл полностью изменится. I didn't say SHE took your money = взял кто-то другой. I didn't SAY she took your money = я только намекнул. I didn't say she took your MONEY = она взяла что-то другое. Английский также выделяет новую информацию и оставляет известную слабой: Where are you going? — To the MARKET. (going уже известно, поэтому звучит слабо.) Когда вы специально выделяете служебное слово, к нему возвращается сильный гласный: I said FROM /frɒm/ Anna, not FOR /fɔː/ Anna.",
          uz: "Odatiy holda gapning asosiy urg‘usi OXIRGI mazmunli so‘zga tushadi: I'm going to the MARKET. Lekin kimnidir tuzatish yoki qarama-qarshilikni ko‘rsatish uchun uni ko‘chirish mumkin va ma’no butunlay o‘zgaradi. I didn't say SHE took your money = pulni boshqa kishi olgan. I didn't SAY she took your money = men faqat ishora qildim. I didn't say she took your MONEY = u boshqa narsa olgan. Ingliz tili yangi ma’lumotga urg‘u beradi, ma’lum ma’lumotni esa kuchsiz qoldiradi: Where are you going? — To the MARKET. (going allaqachon ma’lum, shuning uchun kuchsiz.) Yordamchi so‘zga ataylab urg‘u bersangiz, unga kuchli unli qaytadi: I said FROM /frɒm/ Anna, not FOR /fɔː/ Anna.",
        },
        rules: [
          { en: "Default main stress: the last content word. I bought a new PHONE.", ru: "Главное ударение по умолчанию — последнее знаменательное слово. I bought a new PHONE.", uz: "Odatiy asosiy urg‘u — oxirgi mazmunli so‘z. I bought a new PHONE." },
          { en: "Contrast or correction moves the stress: I said SIXTY, not SIXTEEN.", ru: "Противопоставление или поправка смещает ударение: I said SIXTY, not SIXTEEN.", uz: "Qarama-qarshilik yoki tuzatish urg‘uni ko‘chiradi: I said SIXTY, not SIXTEEN." },
          { en: "New information is stressed; repeated information stays weak.", ru: "Новая информация под ударением; повторная остаётся слабой.", uz: "Yangi ma’lumot urg‘uli; takrorlangan ma’lumot kuchsiz qoladi." },
          { en: "A stressed function word gets its strong vowel back: can /kæn/, from /frɒm/.", ru: "Ударное служебное слово возвращает сильный гласный: can /kæn/, from /frɒm/.", uz: "Urg‘u olgan yordamchi so‘zga kuchli unli qaytadi: can /kæn/, from /frɒm/." },
        ],
        pattern: "I didn't say SHE took it ↔ I didn't say she TOOK it",
      },
      {
        t: "examples",
        items: [
          {
            en: "The teacher gave us a list of new words.", tr: { ru: "Учительница дала нам список новых слов.", uz: "O‘qituvchi bizga yangi so‘zlar ro‘yxatini berdi." }, hl: "teacher",
            note: { en: "Five beats: TEACHer, GAVE, LIST, NEW, WORDS. Everything else is squeezed between them.", ru: "Пять ударов: TEACHer, GAVE, LIST, NEW, WORDS. Всё остальное сжимается между ними.", uz: "Beshta zarb: TEACHer, GAVE, LIST, NEW, WORDS. Qolgan hamma narsa ular orasiga siqiladi." },
          },
          { en: "Dogs eat bones.", tr: { ru: "Собаки едят кости.", uz: "Itlar suyak yeydi." }, hl: "Dogs" },
          {
            en: "The dogs have eaten all the bones.", tr: { ru: "Собаки съели все кости.", uz: "Itlar hamma suyaklarni yeb qo‘yishdi." }, hl: "eaten",
            note: { en: "Still three beats — DOGS, EAten, BONES — in about the same time as the short sentence.", ru: "По-прежнему три удара — DOGS, EAten, BONES — примерно за то же время, что и короткое предложение.", uz: "Baribir uchta zarb — DOGS, EAten, BONES — qisqa gap bilan deyarli bir xil vaqtda." },
          },
          { en: "I can swim, but I can't dive.", tr: { ru: "Я умею плавать, но не умею нырять.", uz: "Men suza olaman, lekin sho‘ng‘iy olmayman." }, hl: "can't" },
          { en: "She's waiting for a bus to the station.", tr: { ru: "Она ждёт автобус до вокзала.", uz: "U vokzalga boradigan avtobusni kutyapti." }, hl: "waiting" },
          { en: "What time does the film start?", tr: { ru: "Во сколько начинается фильм?", uz: "Film soat nechada boshlanadi?" }, hl: "time" },
          {
            en: "I didn't say she took your money.", tr: { ru: "Я не говорил, что она взяла твои деньги.", uz: "Men u sening pulingni olgan demadim." }, hl: "say",
            note: { en: "Move the stress and the meaning moves with it: SHE, SAY or MONEY.", ru: "Сместите ударение — и смысл сместится вместе с ним: SHE, SAY или MONEY.", uz: "Urg‘uni ko‘chiring — ma’no ham u bilan ko‘chadi: SHE, SAY yoki MONEY." },
          },
          { en: "Tom bought a cup of coffee and a piece of cake.", tr: { ru: "Том купил чашку кофе и кусок торта.", uz: "Tom bir piyola qahva va bir bo‘lak tort sotib oldi." }, hl: "coffee" },
          { en: "We're going to Samarkand on Friday.", tr: { ru: "В пятницу мы едем в Самарканд.", uz: "Juma kuni Samarqandga boramiz." }, hl: "Samarkand" },
          { en: "It was the best concert of the year.", tr: { ru: "Это был лучший концерт года.", uz: "Bu yilning eng zo‘r konserti edi." }, hl: "best" },
          { en: "Could you repeat that more slowly, please?", tr: { ru: "Повторите, пожалуйста, помедленнее.", uz: "Iltimos, buni sekinroq takrorlaysizmi?" }, hl: "slowly" },
          { en: "He said sixty, not sixteen.", tr: { ru: "Он сказал шестьдесят, а не шестнадцать.", uz: "U oltmish dedi, o‘n olti emas." }, hl: "sixty" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "rhythm", ipa: "/ˈrɪðəm/", pos: "noun", def: { en: "the regular pattern of strong and weak beats in speech or music", ru: "ритм: регулярное чередование сильных и слабых долей в речи или музыке", uz: "ritm: nutq yoki musiqadagi kuchli va kuchsiz zarblarning muntazam almashinuvi" }, tr: { ru: "ритм", uz: "ritm" }, ex: "English rhythm is based on stressed syllables.", exTr: { ru: "Английский ритм строится на ударных слогах.", uz: "Ingliz ritmi urg‘uli bo‘g‘inlarga asoslanadi." } },
          { w: "stress", ipa: "/stres/", pos: "noun", def: { en: "saying a syllable or a word louder, longer and higher", ru: "ударение: произнесение слога или слова громче, дольше и выше", uz: "urg‘u: bo‘g‘in yoki so‘zni balandroq, cho‘ziqroq va yuqoriroq aytish" }, tr: { ru: "ударение", uz: "urg‘u" }, ex: "Put the stress on the important words.", exTr: { ru: "Ставьте ударение на важные слова.", uz: "Muhim so‘zlarga urg‘u bering." } },
          { w: "beat", ipa: "/biːt/", pos: "noun", def: { en: "one regular tap of the rhythm, like a drum", ru: "доля, удар ритма — как удар барабана", uz: "ritmning bir zarbi, xuddi nog‘ora zarbidek" }, tr: { ru: "удар, доля", uz: "zarb" }, ex: "Tap the table on every beat.", exTr: { ru: "Отбивайте по столу на каждую долю.", uz: "Har bir zarbda stolni cherting." } },
          { w: "content word", ipa: "/ˈkɒntent wɜːd/", pos: "phrase", def: { en: "a word with its own meaning: a noun, verb, adjective or adverb", ru: "знаменательное слово: существительное, глагол, прилагательное или наречие", uz: "mazmunli so‘z: ot, fe’l, sifat yoki ravish" }, tr: { ru: "знаменательное слово", uz: "mazmunli so‘z" }, ex: "Content words are always stressed.", exTr: { ru: "Знаменательные слова всегда ударные.", uz: "Mazmunli so‘zlar doim urg‘uli bo‘ladi." } },
          { w: "function word", ipa: "/ˈfʌŋkʃn wɜːd/", pos: "phrase", def: { en: "a grammar word such as a, the, to, of, is, can", ru: "служебное слово: a, the, to, of, is, can и подобные", uz: "yordamchi so‘z: a, the, to, of, is, can kabi" }, tr: { ru: "служебное слово", uz: "yordamchi so‘z" }, ex: "Function words are short and quiet.", exTr: { ru: "Служебные слова короткие и тихие.", uz: "Yordamchi so‘zlar qisqa va past aytiladi." } },
          { w: "syllable", ipa: "/ˈsɪləbl/", pos: "noun", def: { en: "a part of a word with one vowel sound: teach-er has two", ru: "слог: часть слова с одним гласным звуком; в teach-er их два", uz: "bo‘g‘in: bitta unli tovushli so‘z qismi; teach-er da ikkita" }, tr: { ru: "слог", uz: "bo‘g‘in" }, ex: "Which syllable is stressed in computer?", exTr: { ru: "Какой слог ударный в слове computer?", uz: "computer so‘zida qaysi bo‘g‘in urg‘uli?" } },
          { w: "schwa", ipa: "/ʃwɑː/", pos: "noun", def: { en: "the weak vowel /ə/, the most common sound in English", ru: "шва: слабый гласный /ə/, самый частый звук английского языка", uz: "shva: kuchsiz /ə/ unlisi, ingliz tilidagi eng ko‘p uchraydigan tovush" }, tr: { ru: "шва", uz: "shva" }, ex: "The a in about is a schwa.", exTr: { ru: "Буква a в about читается как шва.", uz: "about dagi a — shva." } },
          { w: "weak form", ipa: "/ˈwiːk fɔːm/", pos: "phrase", def: { en: "the short, quiet pronunciation of a function word", ru: "слабая форма: короткое, тихое произношение служебного слова", uz: "kuchsiz shakl: yordamchi so‘zning qisqa, past talaffuzi" }, tr: { ru: "слабая форма", uz: "kuchsiz shakl" }, ex: "The weak form of can is /kən/.", exTr: { ru: "Слабая форма can — /kən/.", uz: "can ning kuchsiz shakli — /kən/." } },
          { w: "emphasise", ipa: "/ˈemfəsaɪz/", pos: "verb", def: { en: "to make a word stand out because it is important", ru: "выделять слово, потому что оно важно", uz: "so‘zni muhimligi uchun ajratib ko‘rsatmoq" }, tr: { ru: "подчёркивать", uz: "ta’kidlamoq" }, ex: "She emphasised the word never.", exTr: { ru: "Она подчеркнула слово never.", uz: "U never so‘zini ta’kidladi." } },
          { w: "steady", ipa: "/ˈstedi/", pos: "adjective", def: { en: "not changing speed; regular and even", ru: "ровный, равномерный, без изменения темпа", uz: "bir tekis, tezligini o‘zgartirmaydigan" }, tr: { ru: "ровный", uz: "bir tekis" }, ex: "Keep a steady rhythm when you read aloud.", exTr: { ru: "Держите ровный ритм, когда читаете вслух.", uz: "Ovoz chiqarib o‘qiganda bir tekis ritmni saqlang." } },
        ],
      },
      {
        t: "listen", title: "Dilnoza's working week",
        intro: {
          en: "Dilnoza talks about her week. Do not try to catch every word — listen for the strong beats and you will understand the meaning.",
          ru: "Дилноза рассказывает о своей неделе. Не пытайтесь услышать каждое слово — слушайте сильные доли, и смысл станет понятен.",
          uz: "Dilnoza o‘z haftasi haqida gapiradi. Har bir so‘zni ilg‘ashga urinmang — kuchli zarblarga quloq soling, ma’no tushunarli bo‘ladi.",
        },
        lines: [
          { who: "Dilnoza", voice: "f", text: "I get up at seven and have breakfast with my sister.", tr: { ru: "Я встаю в семь и завтракаю с сестрой.", uz: "Soat yettida turaman va singlim bilan nonushta qilaman." } },
          { who: "Dilnoza", voice: "f", text: "From Monday to Friday I work in an office in the centre of the city.", tr: { ru: "С понедельника по пятницу я работаю в офисе в центре города.", uz: "Dushanbadan jumagacha shahar markazidagi ofisda ishlayman." } },
          { who: "Dilnoza", voice: "f", text: "I don't have a car, so I go to work by bus.", tr: { ru: "У меня нет машины, поэтому я езжу на работу на автобусе.", uz: "Mashinam yo‘q, shuning uchun ishga avtobusda boraman." } },
          { who: "Dilnoza", voice: "f", text: "The journey takes about forty minutes.", tr: { ru: "Дорога занимает около сорока минут.", uz: "Yo‘l taxminan qirq daqiqa oladi." } },
          { who: "Dilnoza", voice: "f", text: "In the evening I meet my friends in a small café near the park.", tr: { ru: "Вечером я встречаюсь с друзьями в маленьком кафе рядом с парком.", uz: "Kechqurun do‘stlarim bilan park yonidagi kichik kafeda uchrashaman." } },
          { who: "Dilnoza", voice: "f", text: "I didn't say I don't like my job. I said it is tiring.", tr: { ru: "Я не говорила, что мне не нравится работа. Я сказала, что она утомительная.", uz: "Men ishim yoqmaydi demadim. Charchatadi dedim." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I WANT TO GO TO THE SHOP. (every word equally strong)", right: "I WANT to GO to the SHOP.",
            why: { en: "Giving every word a full vowel is the number-one rhythm mistake for Russian and Uzbek speakers. Only want, go and shop are beats here.", ru: "Полный гласный в каждом слове — главная ритмическая ошибка русскоязычных. Удары здесь только на want, go и shop.", uz: "Har bir so‘zga to‘liq unli berish — o‘zbek tilida so‘zlashuvchilarning asosiy ritm xatosi. Bu yerda zarb faqat want, go va shop da." },
          },
          {
            wrong: "HE GAVE IT to ME. (pronouns stressed in neutral speech)", right: "He GAVE it to me.",
            why: { en: "Pronouns are function words. Stress them only for contrast: HE gave it to me, not SHE.", ru: "Местоимения — служебные слова. Выделяйте их только для противопоставления: HE gave it to me, not SHE.", uz: "Olmoshlar — yordamchi so‘zlar. Ularga faqat qarama-qarshilik uchun urg‘u bering: HE gave it to me, not SHE." },
          },
          {
            wrong: "I can /kæn/ help you tomorrow.", right: "I can /kən/ help you tomorrow.",
            why: { en: "In a positive sentence can is weak. A strong /kæn/ in the middle makes the listener expect a contrast or hear can't.", ru: "В утвердительном предложении can слабое. Сильное /kæn/ в середине заставляет слушателя ждать противопоставления или слышать can't.", uz: "Bo‘lishli gapda can kuchsiz. O‘rtadagi kuchli /kæn/ tinglovchini qarama-qarshilik kutishga majbur qiladi yoki can't deb eshitiladi." },
          },
          {
            wrong: "The … teacher … gave … us … a … list. (a pause after every word)", right: "The TEACHer gave us a LIST.",
            why: { en: "Pauses belong to punctuation, not to word boundaries. Inside a phrase the words run together.", ru: "Паузы относятся к знакам препинания, а не к границам слов. Внутри фразы слова сливаются.", uz: "Pauzalar tinish belgilariga tegishli, so‘z chegaralariga emas. Ibora ichida so‘zlar qo‘shilib ketadi." },
          },
          {
            wrong: "the /ðiː/ book, to /tuː/ school, for /fɔː/ you (full vowels everywhere)", right: "the /ðə/ book, to /tə/ school, for /fə/ you",
            why: { en: "Function words have two pronunciations. The weak one is the normal one; the strong one is only for the end of a sentence or for contrast.", ru: "У служебных слов два произношения. Слабое — обычное; сильное — только в конце предложения или при противопоставлении.", uz: "Yordamchi so‘zlarning ikki xil talaffuzi bor. Kuchsizi — odatiysi; kuchlisi faqat gap oxirida yoki qarama-qarshilikda." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which group of words is normally stressed in an English sentence?",
          options: ["nouns, main verbs and adjectives", "articles, prepositions and pronouns", "every word, equally"],
          answer: 0,
          wrong: {
            1: { en: "These are function words: short, quiet and usually reduced to /ə/.", ru: "Это служебные слова: короткие, тихие, обычно сводятся к /ə/.", uz: "Bular yordamchi so‘zlar: qisqa, past va odatda /ə/ ga qisqaradi." },
            2: { en: "That is the syllable-timed rhythm of Russian and Uzbek, not of English.", ru: "Это слоговой ритм русского и узбекского, а не английского.", uz: "Bu rus va o‘zbek tilining bo‘g‘in ritmi, ingliz tiliniki emas." },
          },
          hint: { en: "Which words would survive in a telegram?", ru: "Какие слова остались бы в телеграмме?", uz: "Telegrammada qaysi so‘zlar qolardi?" },
          why: { en: "Content words (nouns, main verbs, adjectives, adverbs) carry the meaning and therefore the beats.", ru: "Знаменательные слова (существительные, смысловые глаголы, прилагательные, наречия) несут смысл, а значит и удары.", uz: "Mazmunli so‘zlar (otlar, asosiy fe’llar, sifatlar, ravishlar) ma’noni, demak zarbni ham olib yuradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e2", kind: "multi",
          instr: { en: "Choose all the content words in the sentence “She bought a ticket at the station.”", ru: "Выберите все знаменательные слова в предложении «She bought a ticket at the station.»", uz: "“She bought a ticket at the station.” gapidagi barcha mazmunli so‘zlarni tanlang." },
          prompt: "Which words are stressed?",
          options: ["bought", "a", "ticket", "at", "station", "the"],
          answer: [0, 2, 4],
          hint: { en: "Three words tell you what happened; the rest are glue.", ru: "Три слова сообщают, что произошло; остальные — «клей».", uz: "Uch so‘z nima bo‘lganini aytadi; qolganlari — “yelim”." },
          why: { en: "BOUGHT a TICKet at the STAtion — a verb and two nouns are the beats; a, at and the are weak.", ru: "BOUGHT a TICKet at the STAtion — глагол и два существительных дают удары; a, at и the слабые.", uz: "BOUGHT a TICKet at the STAtion — fe’l va ikki ot zarb beradi; a, at va the kuchsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e3", kind: "mc", instr: CHOOSE,
          prompt: "How many beats does “The dogs have eaten the bones.” have?",
          options: ["three beats: DOGS, EAten, BONES", "six beats: one for every word", "two beats: DOGS and BONES"],
          answer: 0,
          wrong: { 1: { en: "Function words do not get beats, however many of them there are.", ru: "Служебные слова не получают ударов, сколько бы их ни было.", uz: "Yordamchi so‘zlar qancha bo‘lsa ham zarb olmaydi." } },
          hint: { en: "Count only the content words.", ru: "Считайте только знаменательные слова.", uz: "Faqat mazmunli so‘zlarni sanang." },
          why: { en: "dogs, eaten and bones are content words, so the sentence takes about the same time as Dogs eat bones.", ru: "dogs, eaten и bones — знаменательные слова, поэтому предложение занимает примерно столько же времени, сколько Dogs eat bones.", uz: "dogs, eaten va bones — mazmunli so‘zlar, shuning uchun gap Dogs eat bones bilan deyarli bir xil vaqt oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e4", kind: "mc", instr: CHOOSE,
          prompt: "“I didn't say SHE took your money.” What does the stress on SHE mean?",
          options: ["Somebody else took the money.", "She took something else.", "I wrote it instead of saying it."],
          answer: 0,
          wrong: {
            1: { en: "That is the meaning when you stress MONEY.", ru: "Это смысл, когда ударение падает на MONEY.", uz: "Bu MONEY ga urg‘u berilgandagi ma’no." },
            2: { en: "That is the meaning when you stress SAY.", ru: "Это смысл, когда ударение падает на SAY.", uz: "Bu SAY ga urg‘u berilgandagi ma’no." },
          },
          hint: { en: "The stressed word is the one you are correcting.", ru: "Ударное слово — то, которое вы поправляете.", uz: "Urg‘uli so‘z — siz tuzatayotgan so‘z." },
          why: { en: "Stressing a word denies that word: not SHE — it was somebody else.", ru: "Ударение на слове отрицает именно это слово: not SHE — это был кто-то другой.", uz: "So‘zga urg‘u berish o‘sha so‘zni inkor qiladi: not SHE — bu boshqa odam edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e5", kind: "match",
          instr: { en: "Match each group of words with its behaviour in the rhythm.", ru: "Соедините каждую группу слов с её поведением в ритме.", uz: "Har bir so‘z guruhini ritmdagi xatti-harakati bilan moslang." },
          pairs: [
            { en: "nouns and main verbs", m: { en: "stressed: loud, long and clear", ru: "ударные: громкие, долгие и чёткие", uz: "urg‘uli: baland, cho‘ziq va aniq" } },
            { en: "articles a and the", m: { en: "unstressed: usually /ə/ and /ðə/", ru: "безударные: обычно /ə/ и /ðə/", uz: "urg‘usiz: odatda /ə/ va /ðə/" } },
            { en: "prepositions to, of, for", m: { en: "unstressed, with a weak vowel in the middle of a phrase", ru: "безударные, со слабым гласным в середине фразы", uz: "urg‘usiz, ibora o‘rtasida kuchsiz unli bilan" } },
            { en: "not and never", m: { en: "always stressed, because they change the meaning", ru: "всегда ударные, потому что меняют смысл", uz: "doim urg‘uli, chunki ma’noni o‘zgartiradi" } },
            { en: "question words what and where", m: { en: "stressed at the beginning of a question", ru: "ударные в начале вопроса", uz: "savol boshida urg‘uli" } },
          ],
          hint: { en: "Grammar words are weak; meaning words are strong.", ru: "Служебные слова слабые; слова со смыслом сильные.", uz: "Grammatik so‘zlar kuchsiz; ma’noli so‘zlar kuchli." },
          why: { en: "The beat falls on words that carry information, and negatives and question words always carry information.", ru: "Удар падает на слова, несущие информацию, а отрицания и вопросительные слова всегда её несут.", uz: "Zarb ma’lumot tashiydigan so‘zlarga tushadi, inkor va so‘roq so‘zlari esa doim ma’lumot tashiydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e6", kind: "fill",
          instr: { en: "Complete the sentence with one word from the lesson.", ru: "Дополните предложение одним словом из урока.", uz: "Gapni darsdagi bitta so‘z bilan to‘ldiring." },
          prompt: "The weak vowel /ə/ that we hear in to, of and about is called the ___.",
          answer: ["schwa", "/ə/"],
          tr: { ru: "Слабый гласный /ə/, который слышен в to, of и about, называется шва.", uz: "to, of va about da eshitiladigan kuchsiz /ə/ unlisi shva deb ataladi." },
          hint: { en: "It is the most common vowel sound in English.", ru: "Это самый частый гласный звук английского языка.", uz: "Bu ingliz tilidagi eng ko‘p uchraydigan unli tovush." },
          why: { en: "The schwa /ə/ is the sound of almost every unstressed syllable in English.", ru: "Шва /ə/ — звук почти каждого безударного слога в английском.", uz: "Shva /ə/ — ingliz tilidagi deyarli har bir urg‘usiz bo‘g‘inning tovushi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e7", kind: "fill",
          instr: { en: "Write the one content word that is missing.", ru: "Напишите недостающее знаменательное слово.", uz: "Tushib qolgan mazmunli so‘zni yozing." },
          prompt: "In “I went to the market”, the two stressed words are went and ___.",
          answer: ["market"],
          tr: { ru: "В предложении «I went to the market» два ударных слова — went и market.", uz: "“I went to the market” gapida ikkita urg‘uli so‘z bor — went va market." },
          hint: { en: "Which word carries the new information?", ru: "Какое слово несёт новую информацию?", uz: "Qaysi so‘z yangi ma’lumotni tashiydi?" },
          why: { en: "I WENT to the MARket — the verb and the final noun are the beats; I, to and the are weak.", ru: "I WENT to the MARket — глагол и конечное существительное дают удары; I, to и the слабые.", uz: "I WENT to the MARket — fe’l va oxirgi ot zarb beradi; I, to va the kuchsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e8", kind: "multi",
          instr: { en: "Choose all the words that keep a strong vowel even in fast speech.", ru: "Выберите все слова, которые сохраняют сильный гласный даже в быстрой речи.", uz: "Tez nutqda ham kuchli unlisini saqlaydigan barcha so‘zlarni tanlang." },
          prompt: "Which words are never reduced?",
          options: ["can't", "never", "of", "to", "what"],
          answer: [0, 1, 4],
          hint: { en: "Negatives and question words always carry information.", ru: "Отрицания и вопросительные слова всегда несут информацию.", uz: "Inkor va so‘roq so‘zlari doim ma’lumot tashiydi." },
          why: { en: "can't /kɑːnt/, never and what are content-like words with full vowels. of /əv/ and to /tə/ are classic weak forms.", ru: "can't /kɑːnt/, never и what ведут себя как знаменательные слова с полным гласным. of /əv/ и to /tə/ — классические слабые формы.", uz: "can't /kɑːnt/, never va what to‘liq unlili mazmunli so‘zlar kabi. of /əv/ va to /tə/ — klassik kuchsiz shakllar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e9", kind: "listen", instr: LISTEN,
          say: "I don't have a car, so I go to work by bus.",
          prompt: "How does Dilnoza travel to work?",
          options: ["By bus.", "By car.", "On foot."],
          answer: 0,
          hint: { en: "The beats are don't, car, go, work and bus.", ru: "Удары — don't, car, go, work и bus.", uz: "Zarblar — don't, car, go, work va bus." },
          why: { en: "She says she does not have a car, and the last beat of the sentence is BUS.", ru: "Она говорит, что машины у неё нет, а последний удар в предложении — BUS.", uz: "U mashinasi yo‘qligini aytadi, gapning oxirgi zarbi esa — BUS." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e10", kind: "listen", instr: LISTEN,
          say: "The journey takes about forty minutes.",
          prompt: "How long is the journey?",
          options: ["About forty minutes.", "About fourteen minutes.", "About four hours."],
          answer: 0,
          wrong: { 1: { en: "Listen to the stress: FORty has the beat on the first syllable, fourTEEN on the second.", ru: "Слушайте ударение: в FORty оно на первом слоге, в fourTEEN — на втором.", uz: "Urg‘uga quloq soling: FORty da u birinchi bo‘g‘inda, fourTEEN da ikkinchisida." } },
          hint: { en: "Which syllable is louder — the first or the second?", ru: "Какой слог громче — первый или второй?", uz: "Qaysi bo‘g‘in balandroq — birinchisimi yoki ikkinchisi?" },
          why: { en: "FORty = 40 (stress on the first syllable); fourTEEN = 14 (stress on the second). Here the first syllable is stressed.", ru: "FORty = 40 (ударение на первом слоге); fourTEEN = 14 (на втором). Здесь ударный первый слог.", uz: "FORty = 40 (urg‘u birinchi bo‘g‘inda); fourTEEN = 14 (ikkinchisida). Bu yerda birinchi bo‘g‘in urg‘uli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e11", kind: "listen", instr: LISTEN,
          say: "I didn't say I don't like my job. I said it is tiring.",
          prompt: "What is Dilnoza correcting?",
          options: ["What somebody thinks she said.", "The time of her bus.", "The name of her office."],
          answer: 0,
          hint: { en: "She repeats the same verb twice: didn't say … said.", ru: "Она дважды повторяет один и тот же глагол: didn't say … said.", uz: "U bir xil fe’lni ikki marta takrorlaydi: didn't say … said." },
          why: { en: "When you correct somebody, English stresses the word that is wrong: I didn't SAY that — I said it is TIring.", ru: "Когда вы кого-то поправляете, английский выделяет ошибочное слово: I didn't SAY that — I said it is TIring.", uz: "Kimnidir tuzatganda ingliz tili xato so‘zni ajratib ko‘rsatadi: I didn't SAY that — I said it is TIring." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e12", kind: "fix", instr: FIX,
          sentence: "Content words are usually unstressed in English.", at: 4, answer: ["stressed"],
          hint: { en: "Which words carry the beats — content or function words?", ru: "Какие слова несут удары — знаменательные или служебные?", uz: "Zarbni qaysi so‘zlar olib yuradi — mazmunlimi yoki yordamchimi?" },
          why: { en: "Content words are usually stressed in English; function words are the unstressed ones.", ru: "Знаменательные слова в английском обычно ударные; безударные — служебные.", uz: "Ingliz tilida mazmunli so‘zlar odatda urg‘uli; urg‘usizlari — yordamchi so‘zlar." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e13", kind: "fix", instr: FIX,
          sentence: "Prepositions like to and of are usually stressed.", at: 7, answer: ["unstressed", "weak", "reduced"],
          hint: { en: "How do you pronounce to in to school?", ru: "Как вы произносите to в to school?", uz: "to school dagi to ni qanday aytasiz?" },
          why: { en: "Prepositions are function words: unstressed, short and usually with the schwa — to /tə/, of /əv/.", ru: "Предлоги — служебные слова: безударные, короткие, обычно со швой — to /tə/, of /əv/.", uz: "Predloglar — yordamchi so‘zlar: urg‘usiz, qisqa va odatda shva bilan — to /tə/, of /əv/." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e14", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "does", "the", "film", "start?"],
          tr: { ru: "Во сколько начинается фильм?", uz: "Film soat nechada boshlanadi?" },
          hint: { en: "The beats are WHAT TIME … FILM START. Put the weak words between them.", ru: "Удары — WHAT TIME … FILM START. Слабые слова поставьте между ними.", uz: "Zarblar — WHAT TIME … FILM START. Kuchsiz so‘zlarni ular orasiga qo‘ying." },
          why: { en: "What time does the film start? — does and the are weak, so the question has four beats.", ru: "What time does the film start? — does и the слабые, поэтому в вопросе четыре удара.", uz: "What time does the film start? — does va the kuchsiz, shuning uchun savolda to‘rtta zarb bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e15", kind: "dict", instr: DICT,
          say: "I get up at seven and have breakfast with my sister.",
          answer: ["I get up at seven and have breakfast with my sister.", "I get up at seven and have breakfast with my sister"],
          hint: { en: "Eleven words, but only five beats: GET UP, SEVen, BREAKfast, SISter.", ru: "Одиннадцать слов, но всего пять ударов: GET UP, SEVen, BREAKfast, SISter.", uz: "O‘n bitta so‘z, lekin bor-yo‘g‘i beshta zarb: GET UP, SEVen, BREAKfast, SISter." },
          why: { en: "The weak words at, and, with and my almost disappear: /ət/, /ən/, /wɪð/, /mə/.", ru: "Слабые слова at, and, with и my почти исчезают: /ət/, /ən/, /wɪð/, /mə/.", uz: "Kuchsiz so‘zlar at, and, with va my deyarli yo‘qoladi: /ət/, /ən/, /wɪð/, /mə/." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-rhythm-e16", kind: "dict", instr: DICT,
          say: "She bought a ticket at the station.",
          answer: ["She bought a ticket at the station.", "She bought a ticket at the station"],
          hint: { en: "Three beats and four small words.", ru: "Три удара и четыре маленьких слова.", uz: "Uchta zarb va to‘rtta kichik so‘z." },
          why: { en: "/ʃi ˈbɔːt ə ˈtɪkɪt ət ðə ˈsteɪʃn/ — a, at and the are all /ə/.", ru: "/ʃi ˈbɔːt ə ˈtɪkɪt ət ðə ˈsteɪʃn/ — a, at и the звучат как /ə/.", uz: "/ʃi ˈbɔːt ə ˈtɪkɪt ət ðə ˈsteɪʃn/ — a, at va the hammasi /ə/." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Tap the table on each capital letter and keep your taps even — the small words in between must get shorter, not louder.",
          ru: "Послушайте и повторите. Отбивайте рукой каждую заглавную букву и держите ритм ровным — маленькие слова между ударами должны становиться короче, а не громче.",
          uz: "Tinglang va takrorlang. Har bir bosh harfda stolni cherting va zarbni bir tekis saqlang — oradagi kichik so‘zlar balandroq emas, qisqaroq bo‘lishi kerak.",
        },
        lines: [
          { voice: "f", text: "Dogs eat bones.", tr: { ru: "Собаки едят кости.", uz: "Itlar suyak yeydi." } },
          { voice: "f", text: "The dogs have eaten the bones.", tr: { ru: "Собаки съели кости.", uz: "Itlar suyaklarni yeb bo‘lishdi." } },
          { voice: "m", text: "I want to go to the shop.", tr: { ru: "Я хочу сходить в магазин.", uz: "Men do‘konga bormoqchiman." } },
          { voice: "m2", text: "The teacher gave us a list of new words.", tr: { ru: "Учительница дала нам список новых слов.", uz: "O‘qituvchi bizga yangi so‘zlar ro‘yxatini berdi." } },
          { voice: "f2", text: "He said sixty, not sixteen.", tr: { ru: "Он сказал шестьдесят, а не шестнадцать.", uz: "U oltmish dedi, o‘n olti emas." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short description of your typical working or study day (100–140 words). Then read it aloud twice: the first time word by word, the second time to a steady beat. Mark the stressed words in CAPITALS and count how many beats each sentence has.",
          ru: "Напишите короткое описание своего обычного рабочего или учебного дня (100–140 слов). Затем прочитайте текст вслух дважды: сначала по словам, потом — в ровном ритме. Выделите ударные слова ЗАГЛАВНЫМИ буквами и посчитайте, сколько ударов в каждом предложении.",
          uz: "O‘zingizning odatiy ish yoki o‘qish kuningiz haqida qisqa matn yozing (100–140 so‘z). So‘ng uni ikki marta ovoz chiqarib o‘qing: birinchi marta so‘zma-so‘z, ikkinchi marta bir tekis zarb bilan. Urg‘uli so‘zlarni KATTA harflar bilan belgilang va har bir gapda nechta zarb borligini sanang.",
        },
        tips: [
          { en: "Mark only content words: nouns, main verbs, adjectives, adverbs and negatives.", ru: "Отмечайте только знаменательные слова: существительные, смысловые глаголы, прилагательные, наречия и отрицания.", uz: "Faqat mazmunli so‘zlarni belgilang: otlar, asosiy fe’llar, sifatlar, ravishlar va inkorlar." },
          { en: "Try to put three or four beats in each sentence — more than five is hard to say in one breath.", ru: "Старайтесь, чтобы в предложении было три-четыре удара: больше пяти трудно произнести на одном дыхании.", uz: "Har bir gapda uch-to‘rtta zarb bo‘lishiga harakat qiling: beshtadan ko‘pini bir nafasda aytish qiyin." },
          { en: "Record yourself on your phone and listen: can you hear a steady beat, or a pause after every word?", ru: "Запишите себя на телефон и послушайте: слышен ли ровный ритм или пауза после каждого слова?", uz: "O‘zingizni telefonga yozib oling va tinglang: bir tekis zarb eshitiladimi yoki har bir so‘zdan keyin pauzami?" },
        ],
        model: "On a normal weekday I get up at half past six and drink a cup of tea in the kitchen. My brother leaves earlier, so the flat is quiet. I check my messages, put my books in my bag and walk to the bus stop at the end of our street. The journey to the college takes about half an hour, and I usually listen to a podcast on the way. Classes start at nine and finish at two. After that I work in a small shop near the market until seven. In the evening I am tired, but I still read for twenty minutes before I sleep, because I want to improve my English a little every day.",
        modelTr: {
          ru: "В обычный будний день я встаю в половине седьмого и пью чашку чая на кухне. Брат уходит раньше, поэтому в квартире тихо. Я проверяю сообщения, кладу книги в сумку и иду к автобусной остановке в конце нашей улицы. Дорога до колледжа занимает примерно полчаса, и по пути я обычно слушаю подкаст. Занятия начинаются в девять и заканчиваются в два. После этого я работаю в маленьком магазине рядом с рынком до семи. Вечером я устаю, но всё равно читаю двадцать минут перед сном, потому что хочу каждый день немного улучшать свой английский.",
          uz: "Oddiy ish kunida soat olti yarimda turaman va oshxonada bir piyola choy ichaman. Akam ertaroq chiqib ketadi, shuning uchun uyda jimlik. Xabarlarimni ko‘raman, kitoblarimni sumkaga solaman va ko‘chamiz oxiridagi avtobus bekatiga piyoda boraman. Kollejgacha yo‘l taxminan yarim soat oladi, yo‘lda odatda podkast tinglayman. Darslar to‘qqizda boshlanib, soat ikkida tugaydi. Undan keyin bozor yonidagi kichik do‘konda yettigacha ishlayman. Kechqurun charchayman, lekin baribir uxlashdan oldin yigirma daqiqa o‘qiyman, chunki ingliz tilimni har kuni ozgina bo‘lsa ham yaxshilamoqchiman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-rhythm-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which list contains only function words?",
        options: ["the, of, can", "book, run, fast", "never, what, red"],
        answer: 0,
        hint: { en: "Function words have no meaning of their own.", ru: "У служебных слов нет собственного значения.", uz: "Yordamchi so‘zlarning o‘z ma’nosi yo‘q." },
        why: { en: "the, of and can are grammar words with weak forms. The other lists contain nouns, verbs, adjectives and negatives — all stressed.", ru: "the, of и can — служебные слова со слабыми формами. В остальных списках существительные, глаголы, прилагательные и отрицания — все ударные.", uz: "the, of va can — kuchsiz shaklli grammatik so‘zlar. Boshqa ro‘yxatlarda otlar, fe’llar, sifatlar va inkorlar bor — hammasi urg‘uli." },
      },
      {
        id: "b1-rhythm-q2", kind: "mc", instr: CHOOSE,
        prompt: "In “I'm going to the market”, which word normally carries the main stress?",
        options: ["going", "to", "market"],
        answer: 2,
        hint: { en: "Where does the default main stress fall?", ru: "Куда падает главное ударение по умолчанию?", uz: "Odatiy asosiy urg‘u qayerga tushadi?" },
        why: { en: "The main stress falls on the last content word: I'm going to the MARket.", ru: "Главное ударение падает на последнее знаменательное слово: I'm going to the MARket.", uz: "Asosiy urg‘u oxirgi mazmunli so‘zga tushadi: I'm going to the MARket." },
      },
      {
        id: "b1-rhythm-q3", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "In the phrase a cup of tea, the vowel of of is the weak sound called the ___.",
        answer: ["schwa", "/ə/"],
        tr: { ru: "В словосочетании a cup of tea гласный в of — это слабый звук, который называется шва.", uz: "a cup of tea iborasida of ning unlisi — shva deb ataladigan kuchsiz tovush." },
        hint: { en: "/ə/ has a special name.", ru: "У звука /ə/ есть особое название.", uz: "/ə/ tovushining maxsus nomi bor." },
        why: { en: "of is pronounced /əv/ in the middle of a phrase — the schwa is the sound of English weak forms.", ru: "В середине фразы of звучит как /əv/ — шва и есть звук английских слабых форм.", uz: "Ibora o‘rtasida of /əv/ deb aytiladi — shva ingliz tilidagi kuchsiz shakllarning tovushi." },
      },
      {
        id: "b1-rhythm-q4", kind: "listen", instr: LISTEN,
        say: "He said sixty, not sixteen.",
        prompt: "Which number is correct?",
        options: ["sixty", "sixteen", "six"],
        answer: 0,
        hint: { en: "Listen for the word before not.", ru: "Слушайте слово перед not.", uz: "not dan oldingi so‘zga quloq soling." },
        why: { en: "The speaker corrects a mistake: sixty (SIXty, first syllable) is right, sixteen (sixTEEN, second syllable) is wrong.", ru: "Говорящий исправляет ошибку: верно sixty (SIXty, первый слог), неверно sixteen (sixTEEN, второй слог).", uz: "So‘zlovchi xatoni tuzatadi: sixty (SIXty, birinchi bo‘g‘in) to‘g‘ri, sixteen (sixTEEN, ikkinchi bo‘g‘in) noto‘g‘ri." },
      },
      {
        id: "b1-rhythm-q5", kind: "multi",
        instr: { en: "Choose all the words that are normally unstressed in a sentence.", ru: "Выберите все слова, которые в предложении обычно безударны.", uz: "Gapda odatda urg‘usiz bo‘ladigan barcha so‘zlarni tanlang." },
        prompt: "Which words are normally weak?",
        options: ["and", "house", "for", "beautiful", "was"],
        answer: [0, 2, 4],
        hint: { en: "Conjunctions, prepositions and auxiliary verbs.", ru: "Союзы, предлоги и вспомогательные глаголы.", uz: "Bog‘lovchilar, predloglar va yordamchi fe’llar." },
        why: { en: "and /ən/, for /fə/ and was /wəz/ are weak forms. house and beautiful are content words and always carry a beat.", ru: "and /ən/, for /fə/ и was /wəz/ — слабые формы. house и beautiful — знаменательные слова и всегда несут удар.", uz: "and /ən/, for /fə/ va was /wəz/ — kuchsiz shakllar. house va beautiful — mazmunli so‘zlar va doim zarb oladi." },
      },
    ],
  },
  {
    id: "b1-connected", level: "b1", unit: "b1-u19", title: "Connected speech: gonna, wanna",
    mins: 15, skills: ["pronunciation", "listening", "speaking"],
    goal: {
      en: "You will be able to recognise the reduced forms of fast speech — gonna, wanna, gotta, kinda, dunno, would've, didja, whaddaya — understand films and songs much better, and know exactly when you must NOT write them.",
      ru: "Вы научитесь узнавать сокращённые формы быстрой речи — gonna, wanna, gotta, kinda, dunno, would've, didja, whaddaya, — намного лучше понимать фильмы и песни и будете точно знать, когда писать их НЕЛЬЗЯ.",
      uz: "Siz tez nutqdagi qisqargan shakllarni — gonna, wanna, gotta, kinda, dunno, would've, didja, whaddaya — tanishni o‘rganasiz, film va qo‘shiqlarni ancha yaxshi tushunasiz hamda ularni qachon yozish MUMKIN EMASLIGINI aniq bilib olasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Fast speech melts words together", ru: "Быстрая речь сплавляет слова", uz: "Tez nutq so‘zlarni eritib yuboradi" },
        body: {
          en: "In relaxed speech, groups of weak words melt into a single sound: going to → gonna, want to → wanna, got to → gotta, kind of → kinda, out of → outta, give me → gimme, let me → lemme, don't know → dunno. These are not slang or lazy English: every native speaker produces them, in Britain and in America, in a chat with friends and in a relaxed interview. They exist because the words are all unstressed, and English squeezes everything between two strong beats. If you have never studied them, fast English sounds like one long noise and you keep asking people to repeat. The good news is that you only need to RECOGNISE them — your own pronunciation can stay slow and clear.",
          ru: "В непринуждённой речи группы безударных слов сливаются в один звук: going to → gonna, want to → wanna, got to → gotta, kind of → kinda, out of → outta, give me → gimme, let me → lemme, don't know → dunno. Это не сленг и не «ленивый» английский: так говорят все носители — и в Британии, и в Америке, и в разговоре с друзьями, и в спокойном интервью. Эти формы появляются потому, что все эти слова безударные, а английский сжимает всё, что стоит между двумя сильными ударами. Если вы их никогда не изучали, быстрая речь звучит как сплошной шум, и вам постоянно приходится просить повторить. Хорошая новость: вам нужно только УЗНАВАТЬ их на слух — говорить вы можете по-прежнему медленно и чётко.",
          uz: "Erkin nutqda urg‘usiz so‘z guruhlari bitta tovushga aylanib ketadi: going to → gonna, want to → wanna, got to → gotta, kind of → kinda, out of → outta, give me → gimme, let me → lemme, don't know → dunno. Bu jargon yoki “dangasa” ingliz tili emas: bunday shakllarni barcha ona tili sohiblari — Britaniyada ham, Amerikada ham, do‘stlar bilan suhbatda ham, erkin intervyuda ham — ishlatadi. Ular shuning uchun paydo bo‘ladiki, bu so‘zlarning hammasi urg‘usiz, ingliz tili esa ikki kuchli zarb orasidagi hamma narsani siqadi. Agar ularni hech o‘rganmagan bo‘lsangiz, tez nutq yaxlit shovqinday eshitiladi va doim qaytarishni so‘rashga to‘g‘ri keladi. Yaxshi xabar: sizga ularni faqat TANISH kerak — o‘z talaffuzingiz sekin va aniq qolishi mumkin.",
        },
        rules: [
          { en: "going to + verb → gonna /ˈɡənə/: I'm gonna call you later.", ru: "going to + глагол → gonna /ˈɡənə/: I'm gonna call you later.", uz: "going to + fe’l → gonna /ˈɡənə/: I'm gonna call you later." },
          { en: "want to → wanna /ˈwɒnə/ · got to → gotta /ˈɡɒtə/ · have to → hafta.", ru: "want to → wanna /ˈwɒnə/ · got to → gotta /ˈɡɒtə/ · have to → hafta.", uz: "want to → wanna /ˈwɒnə/ · got to → gotta /ˈɡɒtə/ · have to → hafta." },
          { en: "kind of → kinda · sort of → sorta · out of → outta · a lot of → a lotta.", ru: "kind of → kinda · sort of → sorta · out of → outta · a lot of → a lotta.", uz: "kind of → kinda · sort of → sorta · out of → outta · a lot of → a lotta." },
          { en: "give me → gimme · let me → lemme · don't know → dunno.", ru: "give me → gimme · let me → lemme · don't know → dunno.", uz: "give me → gimme · let me → lemme · don't know → dunno." },
        ],
        pattern: "going to → gonna · want to → wanna · got to → gotta",
      },
      {
        t: "explain",
        head: { en: "Hear them, but do not write them", ru: "Слышать — да, писать — нет", uz: "Eshiting, lekin yozmang" },
        body: {
          en: "Reduced forms belong to SPEECH. In an exam, an essay, a letter or an email you always write the full forms: I am going to call you, I want to learn, I have got to go. A teacher will mark gonna as a mistake in writing, even though the same teacher says it ten times a day. There are two more traps. First, gonna replaces going to only before a VERB: I'm gonna visit London is fine, but I'm going to London (a place) can never become “I'm gonna London”. Second, wanna and gonna do not work after he, she or it, because those forms need an -s: she wants to go, he is going to help — never “she wanna go”. And after gonna or wanna you never add another to: I'm gonna call, not “I'm gonna to call”.",
          ru: "Сокращённые формы принадлежат УСТНОЙ речи. На экзамене, в эссе, письме или электронном письме всегда пишите полные формы: I am going to call you, I want to learn, I have got to go. Преподаватель засчитает gonna в письменной работе как ошибку, хотя сам говорит так десять раз в день. Есть ещё две ловушки. Во-первых, gonna заменяет going to только перед ГЛАГОЛОМ: I'm gonna visit London — нормально, а I'm going to London (место) никогда не превращается в «I'm gonna London». Во-вторых, wanna и gonna не работают после he, she, it, потому что этим формам нужно -s: she wants to go, he is going to help — но не «she wanna go». И после gonna или wanna никогда не добавляется ещё одно to: I'm gonna call, а не «I'm gonna to call».",
          uz: "Qisqargan shakllar OG‘ZAKI nutqqa tegishli. Imtihonda, inshoda, xatda yoki elektron xatda doim to‘liq shaklni yozasiz: I am going to call you, I want to learn, I have got to go. O‘qituvchi yozma ishda gonna ni xato deb belgilaydi, garchi o‘zi kuniga o‘n marta shunday aytsa ham. Yana ikki tuzoq bor. Birinchidan, gonna going to ni faqat FE’L oldidan almashtiradi: I'm gonna visit London to‘g‘ri, lekin I'm going to London (joy) hech qachon “I'm gonna London” ga aylanmaydi. Ikkinchidan, wanna va gonna he, she, it dan keyin ishlamaydi, chunki bu shakllarga -s kerak: she wants to go, he is going to help — “she wanna go” emas. Va gonna yoki wanna dan keyin hech qachon yana bitta to qo‘shilmaydi: I'm gonna call, “I'm gonna to call” emas.",
        },
        rules: [
          { en: "Writing, always: going to, want to, got to, kind of, don't know.", ru: "На письме всегда: going to, want to, got to, kind of, don't know.", uz: "Yozuvda doim: going to, want to, got to, kind of, don't know." },
          { en: "gonna only before a verb: I'm gonna leave. NOT “I'm gonna the shop.”", ru: "gonna только перед глаголом: I'm gonna leave. НЕ «I'm gonna the shop».", uz: "gonna faqat fe’l oldidan: I'm gonna leave. “I'm gonna the shop” EMAS." },
          { en: "No wanna / gonna after he, she, it: she wants to go, he's going to help.", ru: "После he, she, it нет wanna / gonna: she wants to go, he's going to help.", uz: "he, she, it dan keyin wanna / gonna yo‘q: she wants to go, he's going to help." },
          { en: "Never add to after them: “gonna to call” and “wanna to learn” are always wrong.", ru: "Не добавляйте после них to: «gonna to call» и «wanna to learn» всегда ошибка.", uz: "Ulardan keyin to qo‘shmang: “gonna to call” va “wanna to learn” har doim xato." },
        ],
        pattern: "speech: I'm gonna go ↔ writing: I am going to go",
      },
      {
        t: "explain",
        head: { en: "Questions, would've and missing sounds", ru: "Вопросы, would've и исчезающие звуки", uz: "Savollar, would've va yo‘qolgan tovushlar" },
        body: {
          en: "Questions melt too, because the auxiliary and the pronoun are both weak: did you → /ˈdɪdʒə/ (didja), don't you → /ˈdəʊntʃə/, what do you → /ˈwɒdəjə/ (whaddaya), what are you → /ˈwɒtəjə/. Perfect modals do the same: would have → would've /ˈwʊdəv/, should have → should've, could have → could've. Because would've sounds exactly like “would of”, even native speakers write “should of” — it is always wrong: the word is have. Finally, remember elision, the sound that disappears: a /t/ or /d/ between two consonants is usually dropped — next door sounds like “neks door”, last night like “las night”, old man like “ol man”. Add linking from the previous lesson and you can see why fast English has so few clear edges: an hour, pick it up, go out.",
          ru: "Вопросы тоже сплавляются, потому что и вспомогательный глагол, и местоимение безударны: did you → /ˈdɪdʒə/ (didja), don't you → /ˈdəʊntʃə/, what do you → /ˈwɒdəjə/ (whaddaya), what are you → /ˈwɒtəjə/. То же происходит с перфектными модальными: would have → would've /ˈwʊdəv/, should have → should've, could have → could've. Поскольку would've звучит точно как «would of», даже носители пишут «should of» — это всегда ошибка: нужное слово — have. И наконец, помните об элизии, исчезновении звука: /t/ или /d/ между двумя согласными обычно выпадает — next door звучит как «neks door», last night как «las night», old man как «ol man». Добавьте сюда связывание из прошлого урока — и станет ясно, почему в быстрой английской речи почти нет чётких границ: an hour, pick it up, go out.",
          uz: "Savollar ham eriydi, chunki yordamchi fe’l ham, olmosh ham urg‘usiz: did you → /ˈdɪdʒə/ (didja), don't you → /ˈdəʊntʃə/, what do you → /ˈwɒdəjə/ (whaddaya), what are you → /ˈwɒtəjə/. Perfekt modallar ham shunday: would have → would've /ˈwʊdəv/, should have → should've, could have → could've. would've aynan “would of” kabi eshitilgani uchun hatto ona tili sohiblari ham “should of” deb yozadi — bu har doim xato: kerakli so‘z — have. Nihoyat, eliziyani — tovushning yo‘qolishini — eslang: ikki undosh orasidagi /t/ yoki /d/ odatda tushib qoladi: next door “neks door”, last night “las night”, old man “ol man” kabi eshitiladi. Bunga o‘tgan darsdagi bog‘lashni qo‘shing va tez nutqda nega aniq chegaralar deyarli yo‘qligi tushunarli bo‘ladi: an hour, pick it up, go out.",
        },
        rules: [
          { en: "did you → didja · don't you → doncha · what do you → whaddaya.", ru: "did you → didja · don't you → doncha · what do you → whaddaya.", uz: "did you → didja · don't you → doncha · what do you → whaddaya." },
          { en: "would have → would've /ˈwʊdəv/. Write have or 've, never “of”.", ru: "would have → would've /ˈwʊdəv/. Пишите have или 've, но никогда «of».", uz: "would have → would've /ˈwʊdəv/. have yoki 've yozing, hech qachon “of” emas." },
          { en: "Elision: next door, last night, old man lose the /t/ or /d/ in the middle.", ru: "Элизия: в next door, last night, old man выпадает /t/ или /d/ в середине.", uz: "Eliziya: next door, last night, old man da o‘rtadagi /t/ yoki /d/ tushib qoladi." },
          { en: "Strategy: catch the strong beats first; the melted parts carry almost no meaning.", ru: "Стратегия: сначала ловите сильные удары; сплавленные части почти не несут смысла.", uz: "Strategiya: avval kuchli zarblarni ilg‘ang; erib ketgan qismlar deyarli ma’no tashimaydi." },
        ],
        pattern: "would have → would've ≠ “would of”",
      },
      {
        t: "examples",
        items: [
          {
            en: "I'm gonna call you after work.", tr: { ru: "Я позвоню тебе после работы.", uz: "Ishdan keyin senga qo‘ng‘iroq qilaman." }, hl: "gonna",
            note: { en: "In writing: I am going to call you after work.", ru: "На письме: I am going to call you after work.", uz: "Yozuvda: I am going to call you after work." },
          },
          { en: "Do you wanna come with us on Saturday?", tr: { ru: "Хочешь пойти с нами в субботу?", uz: "Shanba kuni biz bilan borishni xohlaysanmi?" }, hl: "wanna" },
          { en: "Sorry, I've gotta go now.", tr: { ru: "Извини, мне пора идти.", uz: "Kechirasan, endi ketishim kerak." }, hl: "gotta" },
          { en: "It's kinda cold in here, isn't it?", tr: { ru: "Тут как-то холодно, правда?", uz: "Bu yer biroz sovuqqa o‘xshaydi, shunday emasmi?" }, hl: "kinda" },
          { en: "I dunno where she lives now.", tr: { ru: "Я не знаю, где она сейчас живёт.", uz: "Hozir u qayerda yashashini bilmayman." }, hl: "dunno" },
          { en: "I would've helped you, but nobody called me.", tr: { ru: "Я бы помог тебе, но мне никто не позвонил.", uz: "Yordam berardim, lekin menga hech kim qo‘ng‘iroq qilmadi." }, hl: "would've" },
          {
            en: "We're going to Bukhara on Sunday.", tr: { ru: "В воскресенье мы едем в Бухару.", uz: "Yakshanba kuni Buxoroga boramiz." }, hl: "going to",
            note: { en: "Bukhara is a place, not a verb, so gonna is impossible here.", ru: "Бухара — место, а не глагол, поэтому gonna здесь невозможно.", uz: "Buxoro — joy, fe’l emas, shuning uchun bu yerda gonna bo‘lmaydi." },
          },
          {
            en: "She wants to study medicine in Moscow.", tr: { ru: "Она хочет изучать медицину в Москве.", uz: "U Moskvada tibbiyotni o‘rganmoqchi." }, hl: "wants to",
            note: { en: "After she the verb needs -s, so wanna is impossible.", ru: "После she глагол требует -s, поэтому wanna невозможно.", uz: "she dan keyin fe’lga -s kerak, shuning uchun wanna bo‘lmaydi." },
          },
          {
            en: "Did you see the message I sent last night?", tr: { ru: "Ты видел сообщение, которое я отправил вчера вечером?", uz: "Kecha kechqurun yuborgan xabarimni ko‘rdingmi?" }, hl: "Did you",
            note: { en: "In fast speech this sounds like “didja”, and last night loses its /t/.", ru: "В быстрой речи это звучит как «didja», а в last night пропадает /t/.", uz: "Tez nutqda bu “didja” kabi eshitiladi, last night da esa /t/ yo‘qoladi." },
          },
          { en: "The bakery is next door to the bank.", tr: { ru: "Пекарня находится рядом с банком.", uz: "Nonvoyxona bank yonida joylashgan." }, hl: "next door" },
          { en: "In the exam, write I want to improve my English.", tr: { ru: "На экзамене пишите I want to improve my English.", uz: "Imtihonda I want to improve my English deb yozing." }, hl: "want to" },
          { en: "Whaddaya want for dinner tonight?", tr: { ru: "Что ты хочешь на ужин сегодня?", uz: "Bugun kechki ovqatga nima xohlaysan?" }, hl: "Whaddaya" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "gonna", ipa: "/ˈɡənə/", pos: "informal form", def: { en: "the spoken form of going to before a verb", ru: "разговорная форма going to перед глаголом", uz: "fe’l oldidagi going to ning og‘zaki shakli" }, tr: { ru: "собираюсь (разг.)", uz: "-moqchiman (so‘zlashuv)" }, ex: "I'm gonna tell you a secret.", exTr: { ru: "Я расскажу тебе секрет.", uz: "Senga bir sir aytaman." } },
          { w: "wanna", ipa: "/ˈwɒnə/", pos: "informal form", def: { en: "the spoken form of want to", ru: "разговорная форма want to", uz: "want to ning og‘zaki shakli" }, tr: { ru: "хочу (разг.)", uz: "xohlayman (so‘zlashuv)" }, ex: "I wanna see that film.", exTr: { ru: "Я хочу посмотреть этот фильм.", uz: "Men o‘sha filmni ko‘rmoqchiman." } },
          { w: "gotta", ipa: "/ˈɡɒtə/", pos: "informal form", def: { en: "the spoken form of (have) got to, meaning must", ru: "разговорная форма (have) got to со значением «должен»", uz: "(have) got to ning og‘zaki shakli, “kerak” ma’nosida" }, tr: { ru: "надо (разг.)", uz: "kerak (so‘zlashuv)" }, ex: "We gotta be there by six.", exTr: { ru: "Нам надо быть там к шести.", uz: "Biz u yerda oltigacha bo‘lishimiz kerak." } },
          { w: "kinda", ipa: "/ˈkaɪndə/", pos: "informal form", def: { en: "the spoken form of kind of: a little, rather", ru: "разговорная форма kind of: немного, вроде как", uz: "kind of ning og‘zaki shakli: biroz, bir qadar" }, tr: { ru: "как бы", uz: "biroz" }, ex: "The film was kinda boring.", exTr: { ru: "Фильм был скучноватый.", uz: "Film biroz zerikarli edi." } },
          { w: "dunno", ipa: "/dəˈnəʊ/", pos: "informal form", def: { en: "the spoken form of (I) don't know", ru: "разговорная форма (I) don't know", uz: "(I) don't know ning og‘zaki shakli" }, tr: { ru: "не знаю", uz: "bilmayman" }, ex: "Dunno. Ask Timur.", exTr: { ru: "Не знаю. Спроси у Тимура.", uz: "Bilmayman. Temurdan so‘ra." } },
          { w: "gimme", ipa: "/ˈɡɪmi/", pos: "informal form", def: { en: "the spoken form of give me", ru: "разговорная форма give me", uz: "give me ning og‘zaki shakli" }, tr: { ru: "дай мне", uz: "menga ber" }, ex: "Gimme a minute, please.", exTr: { ru: "Дай мне минуту, пожалуйста.", uz: "Menga bir daqiqa vaqt ber." } },
          { w: "would've", ipa: "/ˈwʊdəv/", pos: "contraction", def: { en: "would have; it sounds like “would of”, but of is never correct", ru: "would have; звучит как «would of», но of здесь никогда не верно", uz: "would have; “would of” kabi eshitiladi, lekin of hech qachon to‘g‘ri emas" }, tr: { ru: "бы (сделал)", uz: "qilgan bo‘lardim" }, ex: "I would've come, but I was ill.", exTr: { ru: "Я бы пришёл, но я болел.", uz: "Kelardim, lekin kasal edim." } },
          { w: "informal", ipa: "/ɪnˈfɔːml/", pos: "adjective", def: { en: "relaxed and friendly; not for exams or official letters", ru: "неформальный, дружеский; не для экзаменов и официальных писем", uz: "erkin, do‘stona; imtihon va rasmiy xatlar uchun emas" }, tr: { ru: "неформальный", uz: "norasmiy" }, ex: "Gonna is informal, so keep it out of your essay.", exTr: { ru: "Gonna — неформальная форма, не используйте её в эссе.", uz: "Gonna norasmiy, shuning uchun uni inshoyingizga kiritmang." } },
          { w: "reduced form", ipa: "/rɪˈdjuːst fɔːm/", pos: "phrase", def: { en: "a group of words pronounced as one short sound", ru: "сокращённая форма: группа слов, произносимая как один короткий звук", uz: "qisqargan shakl: bitta qisqa tovush kabi aytiladigan so‘zlar guruhi" }, tr: { ru: "сокращённая форма", uz: "qisqargan shakl" }, ex: "Wanna is a reduced form of want to.", exTr: { ru: "Wanna — сокращённая форма от want to.", uz: "Wanna — want to ning qisqargan shakli." } },
          { w: "elision", ipa: "/ɪˈlɪʒn/", pos: "noun", def: { en: "when a sound disappears completely, like the t in next door", ru: "элизия: полное выпадение звука, как t в next door", uz: "eliziya: tovushning butunlay tushib qolishi, next door dagi t kabi" }, tr: { ru: "выпадение звука", uz: "tovush tushishi" }, ex: "Elision makes last night sound like las night.", exTr: { ru: "Из-за элизии last night звучит как las night.", uz: "Eliziya tufayli last night las night kabi eshitiladi." } },
        ],
      },
      {
        t: "listen", title: "Weekend plans",
        intro: {
          en: "Timur and Olga are making plans. They speak fast and use reduced forms. Listen for the strong beats and try to hear the full words behind them.",
          ru: "Тимур и Ольга строят планы. Они говорят быстро и используют сокращённые формы. Слушайте сильные доли и старайтесь услышать за ними полные слова.",
          uz: "Temur va Olga reja tuzishyapti. Ular tez gapiradi va qisqargan shakllardan foydalanadi. Kuchli zarblarga quloq soling va ular ortidagi to‘liq so‘zlarni eshitishga harakat qiling.",
        },
        lines: [
          { who: "Timur", voice: "m", text: "Hey, what are you gonna do this weekend?", tr: { ru: "Привет, что ты собираешься делать на выходных?", uz: "Salom, bu dam olish kunlari nima qilmoqchisan?" } },
          { who: "Olga", voice: "f", text: "I dunno yet. I wanna finish my project first.", tr: { ru: "Пока не знаю. Сначала хочу закончить проект.", uz: "Hali bilmayman. Avval loyihamni tugatmoqchiman." } },
          { who: "Timur", voice: "m", text: "You've gotta take a break sometimes, you know.", tr: { ru: "Знаешь, иногда нужно делать перерыв.", uz: "Bilasanmi, ba’zan dam olish kerak." } },
          { who: "Olga", voice: "f", text: "I know. It's kinda hard to stop once you start.", tr: { ru: "Знаю. Трудновато остановиться, когда начал.", uz: "Bilaman. Boshlagandan keyin to‘xtash biroz qiyin." } },
          { who: "Timur", voice: "m", text: "Did you see the message about the picnic?", tr: { ru: "Ты видела сообщение про пикник?", uz: "Piknik haqidagi xabarni ko‘rdingmi?" } },
          { who: "Olga", voice: "f", text: "Yes. I would've answered, but my phone was dead.", tr: { ru: "Да. Я бы ответила, но у меня разрядился телефон.", uz: "Ha. Javob berardim, lekin telefonim o‘chib qolgan edi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Dear Mr Karimov, I wanna apply for the job.", right: "Dear Mr Karimov, I would like to apply for the job.",
            why: { en: "Reduced forms never appear in a formal letter. Even want to can sound too direct here; would like to is the safe choice.", ru: "Сокращённые формы недопустимы в официальном письме. Даже want to звучит слишком прямо; безопасный вариант — would like to.", uz: "Qisqargan shakllar rasmiy xatda ishlatilmaydi. Hatto want to ham bu yerda juda to‘g‘ridan to‘g‘ri eshitiladi; xavfsiz variant — would like to." },
          },
          {
            wrong: "I'm gonna to call you tonight.", right: "I'm gonna call you tonight.",
            why: { en: "gonna already contains to (going TO). Adding another to doubles it.", ru: "В gonna уже есть to (going TO). Второе to — лишнее.", uz: "gonna ichida allaqachon to bor (going TO). Yana bitta to qo‘shish uni takrorlaydi." },
          },
          {
            wrong: "I'm gonna London next week.", right: "I'm going to London next week.",
            why: { en: "gonna works only before a verb. Before a place, going to is a real preposition phrase and cannot be reduced.", ru: "gonna возможно только перед глаголом. Перед местом going to — настоящее сочетание с предлогом, и сократить его нельзя.", uz: "gonna faqat fe’l oldidan ishlaydi. Joy nomidan oldin going to haqiqiy predlogli birikma bo‘lib, uni qisqartirib bo‘lmaydi." },
          },
          {
            wrong: "She wanna go home early.", right: "She wants to go home early.",
            why: { en: "wanna can only stand for want to. After she / he / it the verb needs -s, so the reduced form is impossible.", ru: "wanna заменяет только want to. После she / he / it глагол требует -s, поэтому сокращённая форма невозможна.", uz: "wanna faqat want to o‘rnida keladi. she / he / it dan keyin fe’lga -s kerak, shuning uchun qisqargan shakl mumkin emas." },
          },
          {
            wrong: "I should of listened to you.", right: "I should have listened to you.",
            why: { en: "should've sounds like “should of”, but of is a preposition and cannot follow a modal. The word is always have.", ru: "should've звучит как «should of», но of — предлог и не может стоять после модального глагола. Нужное слово — have.", uz: "should've “should of” kabi eshitiladi, lekin of — predlog va modal fe’ldan keyin kela olmaydi. Kerakli so‘z — have." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e1", kind: "match",
          instr: { en: "Match each reduced form with its full form.", ru: "Соедините каждую сокращённую форму с её полной формой.", uz: "Har bir qisqargan shaklni to‘liq shakli bilan moslang." },
          pairs: [
            { en: "gonna", m: { en: "going to (+ verb)", ru: "going to (+ глагол)", uz: "going to (+ fe’l)" } },
            { en: "wanna", m: { en: "want to", ru: "want to", uz: "want to" } },
            { en: "gotta", m: { en: "(have) got to", ru: "(have) got to", uz: "(have) got to" } },
            { en: "kinda", m: { en: "kind of", ru: "kind of", uz: "kind of" } },
            { en: "dunno", m: { en: "(I) don't know", ru: "(I) don't know", uz: "(I) don't know" } },
          ],
          hint: { en: "Say each form slowly and the two original words appear.", ru: "Произнесите каждую форму медленно — и проявятся два исходных слова.", uz: "Har bir shaklni sekin ayting — ikkita asl so‘z ko‘rinadi." },
          why: { en: "Each reduced form is two unstressed words squeezed into one: going to, want to, got to, kind of, don't know.", ru: "Каждая сокращённая форма — это два безударных слова, сжатых в одно: going to, want to, got to, kind of, don't know.", uz: "Har bir qisqargan shakl — bittaga siqilgan ikki urg‘usiz so‘z: going to, want to, got to, kind of, don't know." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e2", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is right for a formal email?",
          options: ["I wanna apply for the job.", "I would like to apply for the job.", "I'm gonna apply for the job."],
          answer: 1,
          wrong: {
            0: { en: "wanna is spoken English only; in writing it looks like a mistake.", ru: "wanna — только устная форма; на письме выглядит как ошибка.", uz: "wanna faqat og‘zaki shakl; yozuvda xatodek ko‘rinadi." },
            2: { en: "gonna is also too informal for a letter to a company.", ru: "gonna тоже слишком неформально для письма в компанию.", uz: "gonna ham kompaniyaga yozilgan xat uchun juda norasmiy." },
          },
          hint: { en: "Which form would you see in a business letter?", ru: "Какую форму вы увидели бы в деловом письме?", uz: "Ish xatida qaysi shaklni ko‘rardingiz?" },
          why: { en: "In formal writing use full forms, and would like to instead of want to: I would like to apply for the job.", ru: "В официальном письме — полные формы и would like to вместо want to: I would like to apply for the job.", uz: "Rasmiy yozuvda to‘liq shakllar va want to o‘rniga would like to: I would like to apply for the job." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e3", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is possible in spoken English?",
          options: ["I'm gonna London tomorrow.", "I'm gonna visit London tomorrow.", "I'm gonna to London tomorrow."],
          answer: 1,
          wrong: {
            0: { en: "London is a place, not a verb, so going to cannot be reduced here.", ru: "London — место, а не глагол, поэтому going to здесь не сокращается.", uz: "London — joy, fe’l emas, shuning uchun bu yerda going to qisqarmaydi." },
            2: { en: "gonna already contains to, so a second to is impossible.", ru: "В gonna уже есть to, поэтому второе to невозможно.", uz: "gonna ichida allaqachon to bor, shuning uchun ikkinchi to mumkin emas." },
          },
          hint: { en: "What comes directly after gonna?", ru: "Что идёт сразу после gonna?", uz: "gonna dan keyin bevosita nima keladi?" },
          why: { en: "gonna + base verb: I'm gonna visit London. With a place you must say I'm going to London.", ru: "gonna + инфинитив: I'm gonna visit London. С местом нужно I'm going to London.", uz: "gonna + fe’lning asosiy shakli: I'm gonna visit London. Joy bilan I'm going to London deyish kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e4", kind: "mc", instr: CHOOSE,
          prompt: "She ___ go home early today.",
          options: ["wanna", "wants to", "want to"],
          answer: 1,
          wrong: {
            0: { en: "wanna cannot follow she, because the verb needs -s.", ru: "wanna не может идти после she: глаголу нужно -s.", uz: "wanna she dan keyin kela olmaydi, chunki fe’lga -s kerak." },
            2: { en: "Third person singular always takes -s: wants.", ru: "В третьем лице единственного числа всегда -s: wants.", uz: "Uchinchi shaxs birlikda doim -s qo‘shiladi: wants." },
          },
          hint: { en: "she + verb + ?", ru: "she + глагол + ?", uz: "she + fe’l + ?" },
          why: { en: "She wants to go home early. Reduced forms do not work with he, she or it.", ru: "She wants to go home early. Сокращённые формы не работают с he, she, it.", uz: "She wants to go home early. Qisqargan shakllar he, she, it bilan ishlamaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e5", kind: "fill",
          instr: { en: "Rewrite the reduced form in full (two words).", ru: "Запишите сокращённую форму полностью (два слова).", uz: "Qisqargan shaklni to‘liq yozing (ikki so‘z)." },
          prompt: "Speech: I'm gonna help you. → Writing: I'm ___ help you.",
          answer: ["going to"],
          tr: { ru: "Устно: I'm gonna help you. → На письме: I'm going to help you.", uz: "Og‘zaki: I'm gonna help you. → Yozuvda: I'm going to help you." },
          hint: { en: "gonna hides a verb and a preposition.", ru: "В gonna спрятаны глагол и предлог.", uz: "gonna ichida fe’l va predlog yashiringan." },
          why: { en: "gonna = going to. In writing always use the full form: I'm going to help you.", ru: "gonna = going to. На письме всегда полная форма: I'm going to help you.", uz: "gonna = going to. Yozuvda doim to‘liq shakl: I'm going to help you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e6", kind: "fill",
          instr: { en: "Rewrite the reduced form in full (two words).", ru: "Запишите сокращённую форму полностью (два слова).", uz: "Qisqargan shaklni to‘liq yozing (ikki so‘z)." },
          prompt: "Speech: I've gotta leave now. → Writing: I've ___ leave now.",
          answer: ["got to"],
          tr: { ru: "Устно: I've gotta leave now. → На письме: I've got to leave now.", uz: "Og‘zaki: I've gotta leave now. → Yozuvda: I've got to leave now." },
          hint: { en: "The meaning is the same as must.", ru: "Значение то же, что у must.", uz: "Ma’nosi must bilan bir xil." },
          why: { en: "gotta = got to: I've got to leave now. In more formal writing: I have to leave now.", ru: "gotta = got to: I've got to leave now. В более официальном стиле: I have to leave now.", uz: "gotta = got to: I've got to leave now. Rasmiyroq uslubda: I have to leave now." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e7", kind: "fill",
          instr: { en: "Correct the spelling with one word.", ru: "Исправьте написание одним словом.", uz: "Imloni bitta so‘z bilan tuzating." },
          prompt: "Wrong: I should of called her. → Right: I should ___ called her.",
          answer: ["have", "'ve"],
          tr: { ru: "Неверно: I should of called her. → Верно: I should have called her.", uz: "Noto‘g‘ri: I should of called her. → To‘g‘ri: I should have called her." },
          hint: { en: "of is a preposition and cannot follow should.", ru: "of — предлог, он не может стоять после should.", uz: "of — predlog va should dan keyin kela olmaydi." },
          why: { en: "should've /ˈʃʊdəv/ sounds like “should of”, but the word is have: I should have called her.", ru: "should've /ˈʃʊdəv/ звучит как «should of», но слово — have: I should have called her.", uz: "should've /ˈʃʊdəv/ “should of” kabi eshitiladi, lekin so‘z — have: I should have called her." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are acceptable in an exam essay?",
          options: [
            "I want to learn Russian.",
            "I wanna learn Russian.",
            "I am going to learn Russian.",
            "I'm gonna learn Russian.",
          ],
          answer: [0, 2],
          hint: { en: "Reduced forms are for speech only.", ru: "Сокращённые формы — только для устной речи.", uz: "Qisqargan shakllar faqat og‘zaki nutq uchun." },
          why: { en: "want to and am going to are standard written English. wanna and gonna would both be marked as mistakes.", ru: "want to и am going to — стандартный письменный английский. wanna и gonna засчитают как ошибки.", uz: "want to va am going to — standart yozma ingliz tili. wanna va gonna xato deb belgilanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e9", kind: "multi",
          instr: { en: "Choose all the sentences you might really hear in fast, friendly speech.", ru: "Выберите все предложения, которые реально можно услышать в быстрой дружеской речи.", uz: "Tez, do‘stona nutqda haqiqatan eshitilishi mumkin bo‘lgan barcha gaplarni tanlang." },
          prompt: "Which sentences are possible in natural speech?",
          options: ["I'm gonna be late.", "She wanna help us.", "We've gotta hurry.", "It's kinda late.", "He gonna come later."],
          answer: [0, 2, 3],
          hint: { en: "Check the subject and the auxiliary verb in each one.", ru: "Проверьте в каждом подлежащее и вспомогательный глагол.", uz: "Har birida ega va yordamchi fe’lni tekshiring." },
          why: { en: "She wanna needs wants to, and He gonna needs He's gonna — the verb be cannot disappear. The other three are normal spoken English.", ru: "She wanna требует wants to, а He gonna — He's gonna: глагол be не может исчезнуть. Остальные три — обычная устная речь.", uz: "She wanna da wants to, He gonna da esa He's gonna kerak — be fe’li yo‘qola olmaydi. Qolgan uchtasi — odatiy og‘zaki nutq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e10", kind: "fix", instr: FIX,
          sentence: "I wanna to learn Korean next year.", at: 1, answer: ["want"],
          hint: { en: "There is already a to in the sentence, so the first word must change.", ru: "В предложении уже есть to, поэтому должно измениться первое слово.", uz: "Gapda allaqachon to bor, shuning uchun birinchi so‘z o‘zgarishi kerak." },
          why: { en: "Either I want to learn Korean (writing) or I wanna learn Korean (speech) — but never both to's.", ru: "Либо I want to learn Korean (письменно), либо I wanna learn Korean (устно) — но не два to сразу.", uz: "Yo I want to learn Korean (yozuvda), yo I wanna learn Korean (og‘zaki) — lekin ikkita to birga emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e11", kind: "fix", instr: FIX,
          sentence: "What are you gonna doing tonight?", at: 4, answer: ["do"],
          hint: { en: "What form always follows gonna?", ru: "Какая форма всегда идёт после gonna?", uz: "gonna dan keyin doim qaysi shakl keladi?" },
          why: { en: "gonna = going to, and to is followed by a base verb: What are you gonna do tonight?", ru: "gonna = going to, а после to идёт инфинитив: What are you gonna do tonight?", uz: "gonna = going to, to dan keyin esa fe’lning asosiy shakli keladi: What are you gonna do tonight?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e12", kind: "fix", instr: FIX,
          sentence: "You should of seen his face!", at: 2, answer: ["have"],
          hint: { en: "Which word really sounds like /əv/ after a modal?", ru: "Какое слово на самом деле звучит как /əv/ после модального глагола?", uz: "Modal fe’ldan keyin aslida /əv/ kabi eshitiladigan so‘z qaysi?" },
          why: { en: "You should have seen his face! — should've /ˈʃʊdəv/ is have, never of.", ru: "You should have seen his face! — в should've /ˈʃʊdəv/ стоит have, а не of.", uz: "You should have seen his face! — should've /ˈʃʊdəv/ ichida have bor, of emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e13", kind: "listen", instr: LISTEN,
          say: "I'm gonna call you after the lesson.",
          prompt: "What does the speaker mean?",
          options: ["I am going to call you after the lesson.", "I want you to call me after the lesson.", "I called you after the lesson."],
          answer: 0,
          wrong: { 2: { en: "gonna always talks about the future, never the past.", ru: "gonna всегда о будущем, никогда о прошлом.", uz: "gonna doim kelajak haqida, hech qachon o‘tmish haqida emas." } },
          hint: { en: "Listen for a short /ɡənə/ between I'm and call.", ru: "Слушайте короткое /ɡənə/ между I'm и call.", uz: "I'm va call orasidagi qisqa /ɡənə/ ga quloq soling." },
          why: { en: "gonna = going to, so this is a plan for the near future: I am going to call you.", ru: "gonna = going to, значит это план на ближайшее будущее: I am going to call you.", uz: "gonna = going to, demak bu yaqin kelajak uchun reja: I am going to call you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e14", kind: "listen", instr: LISTEN,
          say: "I dunno where she lives now.",
          prompt: "What does dunno mean here?",
          options: ["I don't know", "I do now", "I didn't know"],
          answer: 0,
          hint: { en: "Three words melt into two syllables.", ru: "Три слова сливаются в два слога.", uz: "Uch so‘z ikki bo‘g‘inga aylanadi." },
          why: { en: "dunno = (I) don't know. It is extremely common in speech and never written in formal English.", ru: "dunno = (I) don't know. Очень частая форма в речи, но в официальном письме не пишется.", uz: "dunno = (I) don't know. Nutqda juda ko‘p uchraydi, rasmiy yozuvda esa hech qachon yozilmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e15", kind: "listen", instr: LISTEN,
          say: "I would've answered, but my phone was dead.",
          prompt: "Why didn't Olga answer the message?",
          options: ["Her phone had no battery.", "She was asleep.", "She was angry with Timur."],
          answer: 0,
          hint: { en: "Listen to the words after but.", ru: "Слушайте слова после but.", uz: "but dan keyingi so‘zlarga quloq soling." },
          why: { en: "would've /ˈwʊdəv/ = would have: she wanted to answer, but her phone was dead.", ru: "would've /ˈwʊdəv/ = would have: она хотела ответить, но телефон разрядился.", uz: "would've /ˈwʊdəv/ = would have: u javob bermoqchi edi, lekin telefoni o‘chib qolgandi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e16", kind: "dict", instr: DICT,
          say: "I want to finish my project first.",
          answer: ["I want to finish my project first.", "I want to finish my project first"],
          hint: { en: "Write the FULL form, even if you hear a short /ˈwɒnə/.", ru: "Пишите ПОЛНУЮ форму, даже если слышите короткое /ˈwɒnə/.", uz: "Qisqa /ˈwɒnə/ eshitsangiz ham, TO‘LIQ shaklni yozing." },
          why: { en: "You hear wanna but you write want to — that is the whole rule of this lesson.", ru: "Слышите wanna, а пишете want to — в этом и состоит всё правило урока.", uz: "wanna eshitasiz, lekin want to deb yozasiz — shu darsning butun qoidasi shunda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-connected-e17", kind: "order", instr: ORDER_Q,
          words: ["What", "are", "you", "going", "to", "do", "tomorrow?"],
          tr: { ru: "Что ты собираешься делать завтра?", uz: "Ertaga nima qilmoqchisan?" },
          hint: { en: "This is the written version of “Whaddaya gonna do tomorrow?”", ru: "Это письменный вариант фразы «Whaddaya gonna do tomorrow?»", uz: "Bu “Whaddaya gonna do tomorrow?” iborasining yozma varianti." },
          why: { en: "What are you going to do tomorrow? — in fast speech the first four words melt into /ˈwɒdəjə ˈɡənə/.", ru: "What are you going to do tomorrow? — в быстрой речи первые четыре слова сливаются в /ˈwɒdəjə ˈɡənə/.", uz: "What are you going to do tomorrow? — tez nutqda dastlabki to‘rt so‘z /ˈwɒdəjə ˈɡənə/ ga aylanadi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat twice: first the relaxed version as you hear it, then the full written version. Notice how much shorter the weak parts are.",
          ru: "Послушайте и повторите дважды: сначала разговорный вариант, как слышите, потом полный письменный. Обратите внимание, насколько короче слабые части.",
          uz: "Tinglang va ikki marta takrorlang: avval eshitganingizdek erkin variantni, keyin to‘liq yozma variantni. Kuchsiz qismlar qanchalik qisqaligiga e’tibor bering.",
        },
        lines: [
          { voice: "m", text: "I'm gonna call you later. I am going to call you later.", tr: { ru: "Я тебе потом позвоню. (разговорный и полный вариант)", uz: "Keyinroq qo‘ng‘iroq qilaman. (erkin va to‘liq variant)" } },
          { voice: "f", text: "Do you wanna come? Do you want to come?", tr: { ru: "Хочешь пойти? (разговорный и полный вариант)", uz: "Borishni xohlaysanmi? (erkin va to‘liq variant)" } },
          { voice: "m2", text: "We gotta hurry. We have got to hurry.", tr: { ru: "Нам надо поторопиться. (разговорный и полный вариант)", uz: "Shoshilishimiz kerak. (erkin va to‘liq variant)" } },
          { voice: "f2", text: "I dunno. I don't know.", tr: { ru: "Не знаю. (разговорный и полный вариант)", uz: "Bilmayman. (erkin va to‘liq variant)" } },
          { voice: "f", text: "I would've told you, but I forgot.", tr: { ru: "Я бы тебе сказала, но забыла.", uz: "Aytardim, lekin esimdan chiqdi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write two short texts about the same weekend plan (100–140 words in total). Text A: a message to a close friend, where you may write gonna, wanna, gotta and kinda. Text B: the same information in an email to your teacher, with every form written out in full. Compare the two and count the differences.",
          ru: "Напишите два коротких текста об одном и том же плане на выходные (100–140 слов всего). Текст A: сообщение близкому другу, где можно писать gonna, wanna, gotta и kinda. Текст B: та же информация в письме преподавателю, со всеми формами полностью. Сравните тексты и посчитайте различия.",
          uz: "Bitta dam olish kunlari rejasi haqida ikkita qisqa matn yozing (jami 100–140 so‘z). A matn: yaqin do‘stingizga xabar, unda gonna, wanna, gotta va kinda yozishingiz mumkin. B matn: xuddi shu ma’lumot o‘qituvchingizga yozilgan xatda, barcha shakllar to‘liq yozilgan holda. Ikkalasini solishtiring va farqlarni sanang.",
        },
        tips: [
          { en: "In Text B check every gonna → going to, wanna → want to, gotta → have to, kinda → rather or a little.", ru: "В тексте B проверьте каждое gonna → going to, wanna → want to, gotta → have to, kinda → rather или a little.", uz: "B matnda har bir gonna → going to, wanna → want to, gotta → have to, kinda → rather yoki a little ekanini tekshiring." },
          { en: "Remember: before a place you always write going to — I'm going to Samarkand.", ru: "Помните: перед названием места всегда going to — I'm going to Samarkand.", uz: "Esda tuting: joy nomidan oldin doim going to — I'm going to Samarkand." },
          { en: "Never write “would of” or “should of”. The word is have.", ru: "Никогда не пишите «would of» или «should of». Нужное слово — have.", uz: "Hech qachon “would of” yoki “should of” deb yozmang. Kerakli so‘z — have." },
        ],
        model: "Text A: Hey Aziz! What are you gonna do on Saturday? I wanna go to the new cinema near the market, but I've gotta finish my homework first. It's kinda long, so maybe we can meet at six. Lemme know! Text B: Dear Mr Usmanov, I am writing about Saturday. I am going to visit the new cinema in the centre with a friend, but I have to finish my homework first, and it is rather long. For that reason I would like to meet the group at six o'clock instead of four. I would have written earlier, but I only saw your message this morning. Thank you very much.",
        modelTr: {
          ru: "Текст A: Привет, Азиз! Что ты делаешь в субботу? Хочу сходить в новый кинотеатр рядом с рынком, но сначала надо доделать домашку. Её довольно много, так что, может, встретимся в шесть. Напиши! Текст B: Уважаемый господин Усманов, пишу по поводу субботы. Я собираюсь сходить с другом в новый кинотеатр в центре, но сначала мне нужно закончить домашнее задание, а оно довольно объёмное. Поэтому я хотел бы встретиться с группой в шесть часов, а не в четыре. Я бы написал раньше, но увидел ваше сообщение только сегодня утром. Большое спасибо.",
          uz: "A matn: Salom, Aziz! Shanba kuni nima qilmoqchisan? Bozor yonidagi yangi kinoteatrga bormoqchiman, lekin avval uy vazifamni tugatishim kerak. U ancha uzun, shuning uchun soat oltida uchrashsak ham bo‘ladi. Xabar ber! B matn: Hurmatli Usmonov janoblari, shanba kuni haqida yozyapman. Do‘stim bilan markazdagi yangi kinoteatrga bormoqchiman, lekin avval uy vazifamni tugatishim kerak, u esa ancha hajmli. Shu sababli guruh bilan soat to‘rtda emas, oltida uchrashishni xohlardim. Ertaroq yozgan bo‘lardim, lekin xabaringizni faqat bugun ertalab ko‘rdim. Katta rahmat.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-connected-q1", kind: "mc", instr: CHOOSE,
        prompt: "What is the full form of gonna?",
        options: ["going to", "go to", "gone to"],
        answer: 0,
        hint: { en: "It always appears before a verb and talks about the future.", ru: "Оно всегда стоит перед глаголом и говорит о будущем.", uz: "U doim fe’l oldida keladi va kelajak haqida gapiradi." },
        why: { en: "gonna = going to: I'm gonna wait here = I am going to wait here.", ru: "gonna = going to: I'm gonna wait here = I am going to wait here.", uz: "gonna = going to: I'm gonna wait here = I am going to wait here." },
      },
      {
        id: "b1-connected-q2", kind: "fill",
        instr: { en: "Write the missing word of the full form.", ru: "Напишите недостающее слово полной формы.", uz: "To‘liq shaklning tushib qolgan so‘zini yozing." },
        prompt: "wanna = ___ to",
        answer: ["want"],
        tr: { ru: "wanna = want to", uz: "wanna = want to" },
        hint: { en: "It is a verb of desire.", ru: "Это глагол желания.", uz: "Bu xohish fe’li." },
        why: { en: "wanna = want to. After he, she or it you must say wants to, with no reduced form.", ru: "wanna = want to. После he, she, it нужно wants to, без сокращённой формы.", uz: "wanna = want to. he, she, it dan keyin wants to deyish kerak, qisqargan shaklsiz." },
      },
      {
        id: "b1-connected-q3", kind: "fix", instr: FIX,
        sentence: "He is gonna to buy a new laptop.",
        at: 2, answer: ["going"],
        hint: { en: "There is a to after the word, so the reduced form cannot stay.", ru: "После слова стоит to, поэтому сокращённая форма остаться не может.", uz: "So‘zdan keyin to turibdi, shuning uchun qisqargan shakl qola olmaydi." },
        why: { en: "He is going to buy a new laptop. — gonna already contains to, so with to you need the full going.", ru: "He is going to buy a new laptop. — в gonna уже есть to, поэтому при наличии to нужна полная форма going.", uz: "He is going to buy a new laptop. — gonna ichida to bor, shuning uchun to bilan to‘liq going kerak." },
      },
      {
        id: "b1-connected-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence would a teacher mark as wrong in an essay?",
        options: ["I am going to describe two problems.", "I'm gonna describe two problems.", "I want to describe two problems."],
        answer: 1,
        hint: { en: "Which one belongs to speech only?", ru: "Какое из них только для устной речи?", uz: "Qaysi biri faqat og‘zaki nutq uchun?" },
        why: { en: "gonna is a spoken reduced form. In writing it must be going to.", ru: "gonna — сокращённая устная форма. На письме нужно going to.", uz: "gonna — og‘zaki qisqargan shakl. Yozuvda going to bo‘lishi kerak." },
      },
      {
        id: "b1-connected-q5", kind: "multi",
        instr: { en: "Choose all the forms you should never write in an exam.", ru: "Выберите все формы, которые нельзя писать на экзамене.", uz: "Imtihonda yozib bo‘lmaydigan barcha shakllarni tanlang." },
        prompt: "Which forms belong to speech only?",
        options: ["gonna", "going", "wanna", "want", "gotta"],
        answer: [0, 2, 4],
        hint: { en: "Three of them are two words squeezed into one.", ru: "Три из них — это два слова, сжатые в одно.", uz: "Ulardan uchtasi — bittaga siqilgan ikki so‘z." },
        why: { en: "gonna, wanna and gotta are reduced spoken forms; going and want are ordinary words you can write anywhere.", ru: "gonna, wanna и gotta — сокращённые устные формы; going и want — обычные слова, их можно писать везде.", uz: "gonna, wanna va gotta — og‘zaki qisqargan shakllar; going va want — oddiy so‘zlar, ularni hamma joyda yozish mumkin." },
      },
    ],
  },
];
