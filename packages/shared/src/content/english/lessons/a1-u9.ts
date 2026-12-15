/* English Academy · unit a1-u9 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "a1-can", level: "a1", unit: "a1-u9", title: "can and can't",
    mins: 20, skills: ["grammar", "pronunciation", "speaking"],
    goal: {
      en: "You will be able to say what you can and can't do, ask Can you…? and answer Yes, I can / No, I can't, ask for permission with Can I…?, and hear the difference between can and can't.",
      ru: "Вы научитесь говорить, что вы умеете и не умеете делать, спрашивать Can you…? и отвечать Yes, I can / No, I can't, просить разрешения с Can I…? и на слух отличать can от can't.",
      uz: "Siz nimani qila olishingiz va qila olmasligingizni aytishni, Can you…? deb so‘rab, Yes, I can / No, I can't deb javob berishni, Can I…? bilan ruxsat so‘rashni va can bilan can't ni quloq bilan farqlashni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "can + verb: one form for everybody", ru: "can + глагол: одна форма для всех", uz: "can + fe’l: hamma uchun bitta shakl" },
        body: {
          en: "We use can to talk about ability: things we know how to do. can is a special verb: it is the same for all people (I can, he can, they can) and it never takes -s. After can we put the base verb, without to and without -s: She can swim. The negative is can't (long form: cannot, one word). In questions, can goes first: Can you swim? Short answers repeat can: Yes, I can. / No, I can't. We don't use do or does with can.",
          ru: "Глагол can используется, чтобы говорить об умении: что мы умеем делать. can — особый (модальный) глагол: он одинаковый для всех лиц (I can, he can, they can) и никогда не получает -s. После can идёт глагол в начальной форме, без to и без -s: She can swim — Она умеет плавать. Отрицание — can't (полная форма cannot пишется слитно). В вопросе can ставится на первое место: Can you swim? В кратком ответе повторяется can: Yes, I can. / No, I can't. Вспомогательные do/does с can не нужны.",
          uz: "can fe’li qobiliyat — nimani qila olishimiz haqida gapirish uchun ishlatiladi. can — maxsus (modal) fe’l: u hamma shaxslar uchun bir xil (I can, he can, they can) va hech qachon -s olmaydi. can dan keyin fe’lning oddiy shakli keladi, to siz va -s siz: She can swim — U suza oladi. Inkor shakli — can't (to‘liq shakli cannot qo‘shib yoziladi). So‘roq gapda can birinchi o‘ringa chiqadi: Can you swim? Qisqa javobda can takrorlanadi: Yes, I can. / No, I can't. can bilan do/does ishlatilmaydi.",
        },
        rules: [
          { en: "+ I / you / he / she / we / they can swim.", ru: "+ I / you / he / she / we / they can swim.", uz: "+ I / you / he / she / we / they can swim." },
          { en: "− He can't drive. (can't = cannot)", ru: "− He can't drive. (can't = cannot — пишется слитно)", uz: "− He can't drive. (can't = cannot — qo‘shib yoziladi)" },
          { en: "? Can she cook? — Yes, she can. / No, she can't.", ru: "? Can she cook? — Yes, she can. / No, she can't.", uz: "? Can she cook? — Yes, she can. / No, she can't." },
          { en: "NOT: She cans swim. / She can swims. / I can to swim. / Do you can swim?", ru: "НЕЛЬЗЯ: She cans swim. / She can swims. / I can to swim. / Do you can swim?", uz: "XATO: She cans swim. / She can swims. / I can to swim. / Do you can swim?" },
        ],
        pattern: "subject + can / can't + base verb · Can + subject + base verb?",
      },
      {
        t: "explain",
        head: { en: "Ability, permission, and how well", ru: "Умение, разрешение и «насколько хорошо»", uz: "Qobiliyat, ruxsat va «qanchalik yaxshi»" },
        body: {
          en: "can has two main meanings. 1) Ability: I can speak Russian. 2) Permission (it is OK / not OK): Can I open the window? You can't use your phone in class. To say how well you do something, put well, very well or a little at the end. To say that you can't do something at all, add at all: I can't sing at all. Remember: well (how you do it), not good.",
          ru: "У can два главных значения. 1) Умение: I can speak Russian — Я умею (могу) говорить по-русски. 2) Разрешение (можно / нельзя): Can I open the window? — Можно открыть окно? You can't use your phone in class — На уроке нельзя пользоваться телефоном. Чтобы сказать, насколько хорошо вы что-то делаете, поставьте в конце well, very well или a little (немного). Чтобы сказать «совсем не умею», добавьте at all: I can't sing at all. Запомните: «хорошо» о действии — well, а не good.",
          uz: "can ning ikkita asosiy ma’nosi bor. 1) Qobiliyat: I can speak Russian — Men ruscha gapira olaman. 2) Ruxsat (mumkin / mumkin emas): Can I open the window? — Derazani ochsam maylimi? You can't use your phone in class — Darsda telefondan foydalanish mumkin emas. Biror ishni qanchalik yaxshi qilishingizni aytish uchun gap oxiriga well, very well yoki a little (ozgina) qo‘ying. «Umuman qila olmayman» deyish uchun at all qo‘shing: I can't sing at all. Esda tuting: harakat haqida «yaxshi» — well, good emas.",
        },
        rules: [
          { en: "Ability: Timur can play chess very well.", ru: "Умение: Timur can play chess very well.", uz: "Qobiliyat: Timur can play chess very well." },
          { en: "Permission: Can I go home now? — Yes, you can.", ru: "Разрешение: Can I go home now? — Yes, you can.", uz: "Ruxsat: Can I go home now? — Yes, you can." },
          { en: "How well: very well → well → a little → not at all (at the END of the sentence).", ru: "Насколько хорошо: very well → well → a little → not at all (в КОНЦЕ предложения).", uz: "Qanchalik yaxshi: very well → well → a little → not at all (gapning OXIRIDA)." },
        ],
        pattern: "can + verb + (very) well / a little · can't + verb + at all",
      },
      {
        t: "explain",
        head: { en: "Say it right: /kən/ and /kɑːnt/", ru: "Произношение: /kən/ и /kɑːnt/", uz: "To‘g‘ri talaffuz: /kən/ va /kɑːnt/" },
        body: {
          en: "In a positive sentence can is short and weak: /kən/. The stress is on the main verb: I can SWIM /aɪ kən ˈswɪm/. can't is long and strong, and it is stressed: I CAN'T swim /aɪ ˈkɑːnt swɪm/. In short answers can is strong: Yes, I CAN /kæn/. So listen for the stress: a short, quiet can means yes; a long, loud can't means no. The final t of can't is often very quiet, so the long vowel /ɑː/ is your best clue.",
          ru: "В утвердительном предложении can звучит коротко и слабо: /kən/. Ударение падает на основной глагол: I can SWIM /aɪ kən ˈswɪm/. can't — долгий и сильный, он под ударением: I CAN'T swim /aɪ ˈkɑːnt swɪm/. В кратком ответе can звучит полностью: Yes, I CAN /kæn/. Слушайте ударение: короткое тихое can — «умею», долгое громкое can't — «не умею». Конечный t в can't часто почти не слышен, поэтому главная подсказка — долгий звук /ɑː/.",
          uz: "Bo‘lishli gapda can qisqa va kuchsiz eshitiladi: /kən/. Urg‘u asosiy fe’lga tushadi: I can SWIM /aɪ kən ˈswɪm/. can't esa cho‘ziq va kuchli, urg‘u unga tushadi: I CAN'T swim /aɪ ˈkɑːnt swɪm/. Qisqa javobda can to‘liq aytiladi: Yes, I CAN /kæn/. Urg‘uga quloq soling: qisqa, past can — «qila olaman», cho‘ziq, baland can't — «qila olmayman». can't oxiridagi t ko‘pincha deyarli eshitilmaydi, shuning uchun asosiy belgi — cho‘ziq /ɑː/ tovushi.",
        },
        rules: [
          { en: "can (positive) = weak /kən/: I can DANCE.", ru: "can (утверждение) = слабое /kən/: I can DANCE.", uz: "can (bo‘lishli) = kuchsiz /kən/: I can DANCE." },
          { en: "can't = strong /kɑːnt/: I CAN'T dance.", ru: "can't = сильное /kɑːnt/: I CAN'T dance.", uz: "can't = kuchli /kɑːnt/: I CAN'T dance." },
          { en: "Short answer = strong /kæn/: Yes, I CAN.", ru: "Краткий ответ = сильное /kæn/: Yes, I CAN.", uz: "Qisqa javob = kuchli /kæn/: Yes, I CAN." },
        ],
        pattern: "I can /kən/ SWIM · I CAN'T /kɑːnt/ swim · Yes, I CAN /kæn/",
      },
      {
        t: "examples",
        items: [
          { en: "I can swim.", tr: { ru: "Я умею плавать.", uz: "Men suza olaman." }, hl: "can swim" },
          { en: "My brother can play the guitar very well.", tr: { ru: "Мой брат очень хорошо играет на гитаре.", uz: "Akam gitarani juda yaxshi chala oladi." }, hl: "very well" },
          { en: "She can't drive.", tr: { ru: "Она не умеет водить машину.", uz: "U mashina hayday olmaydi." }, hl: "can't drive" },
          { en: "Can you speak Russian? — Yes, I can.", tr: { ru: "Ты говоришь по-русски? — Да.", uz: "Ruscha gapira olasanmi? — Ha, olaman." }, hl: "Yes, I can" },
          { en: "Can he cook? — No, he can't.", tr: { ru: "Он умеет готовить? — Нет, не умеет.", uz: "U ovqat pishira oladimi? — Yo‘q, pishira olmaydi." }, hl: "No, he can't" },
          {
            en: "Madina can speak three languages.", tr: { ru: "Мадина говорит на трёх языках.", uz: "Madina uchta tilda gapira oladi." }, hl: "can speak",
            note: { en: "With she: can (no -s) + speak (no -s).", ru: "С she: can (без -s) + speak (без -s).", uz: "she bilan: can (-s siz) + speak (-s siz)." },
          },
          { en: "Timur can run very fast.", tr: { ru: "Тимур умеет очень быстро бегать.", uz: "Temur juda tez yugura oladi." }, hl: "can run" },
          {
            en: "Can I open the window?", tr: { ru: "Можно мне открыть окно?", uz: "Derazani ochsam maylimi?" }, hl: "Can I",
            note: { en: "Here can asks for permission, not about ability.", ru: "Здесь can — это просьба о разрешении, а не вопрос об умении.", uz: "Bu yerda can — qobiliyat haqida emas, ruxsat so‘rash." },
          },
          { en: "You can't use your phone in class.", tr: { ru: "На уроке нельзя пользоваться телефоном.", uz: "Darsda telefondan foydalanish mumkin emas." }, hl: "can't use" },
          {
            en: "My grandfather cannot ride a bike.", tr: { ru: "Мой дедушка не умеет кататься на велосипеде.", uz: "Bobom velosiped hayday olmaydi." }, hl: "cannot",
            note: { en: "cannot is written as one word.", ru: "cannot пишется слитно, одним словом.", uz: "cannot bitta so‘z qilib qo‘shib yoziladi." },
          },
          { en: "I can't sing at all, but I can dance a little.", tr: { ru: "Я совсем не умею петь, но немного умею танцевать.", uz: "Men umuman qo‘shiq ayta olmayman, lekin ozgina raqs tusha olaman." }, hl: "at all" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "can", ipa: "/kæn/", pos: "modal verb", def: { en: "know how to do something; be allowed to do something", ru: "уметь, мочь что-то делать; иметь разрешение", uz: "biror ishni qila olmoq; ruxsat bo‘lmoq" }, tr: { ru: "мочь, уметь", uz: "qila olmoq" }, ex: "I can read English.", exTr: { ru: "Я умею читать по-английски.", uz: "Men inglizcha o‘qiy olaman." } },
          { w: "can't", ipa: "/kɑːnt/", pos: "modal verb", def: { en: "cannot; not able or not allowed", ru: "не уметь, не мочь; нельзя", uz: "qila olmaslik; mumkin emas" }, tr: { ru: "не могу, не умею", uz: "qila olmayman" }, ex: "We can't come today.", exTr: { ru: "Мы не можем прийти сегодня.", uz: "Biz bugun kela olmaymiz." } },
          { w: "swim", ipa: "/swɪm/", pos: "verb", def: { en: "move through water using your arms and legs", ru: "двигаться в воде с помощью рук и ног", uz: "qo‘l va oyoqlar yordamida suvda harakatlanish" }, tr: { ru: "плавать", uz: "suzmoq" }, ex: "Can your little sister swim?", exTr: { ru: "Твоя младшая сестра умеет плавать?", uz: "Singling suza oladimi?" } },
          { w: "drive", ipa: "/draɪv/", pos: "verb", def: { en: "make a car or bus move", ru: "управлять машиной или автобусом", uz: "mashina yoki avtobusni boshqarmoq" }, tr: { ru: "водить (машину)", uz: "haydamoq" }, ex: "My mother can drive.", exTr: { ru: "Моя мама умеет водить машину.", uz: "Onam mashina hayday oladi." } },
          { w: "ride", ipa: "/raɪd/", pos: "verb", def: { en: "sit on a bike or a horse and make it move", ru: "ехать на велосипеде или лошади", uz: "velosiped yoki otda yurmoq" }, tr: { ru: "кататься, ездить верхом", uz: "minmoq, haydamoq" }, ex: "I can ride a bike.", exTr: { ru: "Я умею кататься на велосипеде.", uz: "Men velosiped hayday olaman." } },
          { w: "sing", ipa: "/sɪŋ/", pos: "verb", def: { en: "make music with your voice", ru: "исполнять музыку голосом", uz: "ovoz bilan musiqa ijro etmoq" }, tr: { ru: "петь", uz: "qo‘shiq aytmoq" }, ex: "Dilnoza can sing very well.", exTr: { ru: "Дильноза очень хорошо поёт.", uz: "Dilnoza juda yaxshi qo‘shiq ayta oladi." } },
          { w: "cook", ipa: "/kʊk/", pos: "verb", def: { en: "make food hot and ready to eat", ru: "готовить еду", uz: "ovqat tayyorlamoq" }, tr: { ru: "готовить", uz: "ovqat pishirmoq" }, ex: "Can you cook plov?", exTr: { ru: "Ты умеешь готовить плов?", uz: "Palov pishira olasanmi?" } },
          { w: "speak", ipa: "/spiːk/", pos: "verb", def: { en: "say words; use a language", ru: "говорить; владеть языком", uz: "gapirmoq; tilni bilmoq" }, tr: { ru: "говорить", uz: "gapirmoq" }, ex: "Tom can speak a little Uzbek.", exTr: { ru: "Том немного говорит по-узбекски.", uz: "Tom ozgina o‘zbekcha gapira oladi." } },
          { w: "language", ipa: "/ˈlæŋ.ɡwɪdʒ/", pos: "noun", def: { en: "the words people of one country use, like English or Uzbek", ru: "язык, например английский или узбекский", uz: "til, masalan, ingliz yoki o‘zbek tili" }, tr: { ru: "язык", uz: "til" }, ex: "How many languages can you speak?", exTr: { ru: "На скольких языках ты говоришь?", uz: "Nechta tilda gapira olasan?" } },
          { w: "well", ipa: "/wel/", pos: "adverb", def: { en: "in a good way (says HOW you do something)", ru: "хорошо (о том, КАК выполняется действие)", uz: "yaxshi (harakat QANDAY bajarilishini bildiradi)" }, tr: { ru: "хорошо", uz: "yaxshi" }, ex: "Aziz can draw very well.", exTr: { ru: "Азиз очень хорошо рисует.", uz: "Aziz juda yaxshi rasm chiza oladi." } },
          { w: "a little", ipa: "/ə ˈlɪt.əl/", pos: "phrase", def: { en: "not much; not very well", ru: "немного, не очень хорошо", uz: "ozgina, unchalik yaxshi emas" }, tr: { ru: "немного", uz: "ozgina" }, ex: "I can play the piano a little.", exTr: { ru: "Я немного умею играть на пианино.", uz: "Men pianinoni ozgina chala olaman." } },
          { w: "fast", ipa: "/fɑːst/", pos: "adverb", def: { en: "quickly; at a high speed", ru: "быстро", uz: "tez" }, tr: { ru: "быстро", uz: "tez" }, ex: "My dog can run fast.", exTr: { ru: "Моя собака умеет быстро бегать.", uz: "Itim tez yugura oladi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Aziz, our school has a talent show on Friday. Can you play the guitar?", tr: { ru: "Азиз, в пятницу в школе конкурс талантов. Ты умеешь играть на гитаре?", uz: "Aziz, juma kuni maktabimizda iqtidorlar ko‘rigi bor. Gitara chala olasanmi?" } },
          { who: "Aziz", voice: "m", text: "No, I can't. But I can sing!", tr: { ru: "Нет, не умею. Но я умею петь!", uz: "Yo‘q, chala olmayman. Lekin qo‘shiq ayta olaman!" } },
          { who: "Olga", voice: "f", text: "Great! Can you sing in English?", tr: { ru: "Отлично! А по-английски петь можешь?", uz: "Zo‘r! Inglizcha qo‘shiq ayta olasanmi?" } },
          { who: "Aziz", voice: "m", text: "Yes, I can. And I can sing very well in Uzbek, too.", tr: { ru: "Да, могу. А ещё я очень хорошо пою по-узбекски.", uz: "Ha, ayta olaman. O‘zbekcha ham juda yaxshi kuylayman." } },
          { who: "Olga", voice: "f", text: "I can't sing at all, but I can dance.", tr: { ru: "Я совсем не умею петь, но умею танцевать.", uz: "Men umuman qo‘shiq ayta olmayman, lekin raqs tusha olaman." } },
          { who: "Aziz", voice: "m", text: "Perfect! You can dance and I can sing. Can we do it together?", tr: { ru: "Идеально! Ты танцуешь, а я пою. Может, выступим вместе?", uz: "Ajoyib! Sen raqs tushasan, men qo‘shiq aytaman. Birga chiqsak bo‘ladimi?" } },
          { who: "Olga", voice: "f", text: "Yes, we can!", tr: { ru: "Да, конечно!", uz: "Ha, albatta!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "She cans swim.", right: "She can swim.",
            why: { en: "can never takes -s, even with he, she and it.", ru: "can никогда не получает -s, даже с he, she, it.", uz: "can hech qachon -s olmaydi, hatto he, she, it bilan ham." },
          },
          {
            wrong: "He can swims.", right: "He can swim.",
            why: { en: "After can, the verb has no -s: can + base verb.", ru: "После can глагол без -s: can + начальная форма.", uz: "can dan keyin fe’l -s olmaydi: can + fe’lning oddiy shakli." },
          },
          {
            wrong: "I can to speak English.", right: "I can speak English.",
            why: { en: "No to after can. Russian «могу говорить» and Uzbek “gapira olaman” don't need it either.", ru: "После can частица to не нужна.", uz: "can dan keyin to ishlatilmaydi." },
          },
          {
            wrong: "Do you can drive?", right: "Can you drive?",
            why: { en: "can makes its own questions: put can first. No do/does.", ru: "can сам образует вопрос — ставим его на первое место. do/does не нужны.", uz: "can o‘zi so‘roq gap hosil qiladi — uni birinchi o‘ringa qo‘yamiz. do/does kerak emas." },
          },
          {
            wrong: "I no can cook.", right: "I can't cook.",
            why: { en: "The negative is can't (cannot), not “no can”. This comes from Russian «я не могу».", ru: "Отрицание — can't (cannot), а не «no can». Это калька с русского «я не могу».", uz: "Inkor shakli — can't (cannot), «no can» emas." },
          },
          {
            wrong: "She can speak English very good.", right: "She can speak English very well.",
            why: { en: "To say HOW someone does something, use well. good describes a noun: a good singer.", ru: "Чтобы сказать, КАК выполняется действие, используйте well. good описывает существительное: a good singer.", uz: "Harakat QANDAY bajarilishini aytish uchun well ishlatiladi. good otni tasvirlaydi: a good singer." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-can-e1", kind: "mc", instr: CHOOSE,
          prompt: "She ___ swim.",
          options: ["can", "cans", "can to"], answer: 0,
          wrong: {
            1: { en: "can never takes -s.", ru: "can никогда не получает -s.", uz: "can hech qachon -s olmaydi." },
            2: { en: "No to after can.", ru: "После can не нужно to.", uz: "can dan keyin to kerak emas." },
          },
          hint: { en: "can is the same for everybody.", ru: "can одинаков для всех лиц.", uz: "can hamma shaxslar uchun bir xil." },
          why: { en: "She can swim. can has one form, and the next verb comes without to.", ru: "She can swim. У can одна форма, а следующий глагол идёт без to.", uz: "She can swim. can ning bitta shakli bor, keyingi fe’l to siz keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e2", kind: "mc", instr: CHOOSE,
          prompt: "My father can ___ a car.",
          options: ["drive", "drives", "to drive"], answer: 0,
          hint: { en: "can + base verb.", ru: "can + начальная форма глагола.", uz: "can + fe’lning oddiy shakli." },
          why: { en: "After can we use the base verb: My father can drive a car. No -s, no to.", ru: "После can — начальная форма: My father can drive a car. Без -s и без to.", uz: "can dan keyin fe’lning oddiy shakli: My father can drive a car. -s ham, to ham yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e3", kind: "fill",
          instr: { en: "Write can or can't.", ru: "Напишите can или can't.", uz: "can yoki can't ni yozing." },
          prompt: "I can't swim, but I ___ ride a bike.",
          answer: ["can"],
          tr: { ru: "Я не умею плавать, но умею кататься на велосипеде.", uz: "Men suza olmayman, lekin velosiped hayday olaman." },
          hint: { en: "but shows the opposite idea.", ru: "but показывает противоположность.", uz: "but qarama-qarshi fikrni bildiradi." },
          why: { en: "can't swim, BUT can ride a bike: the second part is positive.", ru: "Не умею плавать, НО умею кататься: вторая часть утвердительная — can.", uz: "Suza olmayman, LEKIN velosiped hayday olaman: ikkinchi qism bo‘lishli — can." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e4", kind: "fill",
          instr: { en: "Complete the short answer.", ru: "Закончите краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
          prompt: "Can you play chess? — No, I ___.",
          answer: ["can't", "cannot", "can not"],
          tr: { ru: "Ты умеешь играть в шахматы? — Нет, не умею.", uz: "Shaxmat o‘ynay olasanmi? — Yo‘q, o‘ynay olmayman." },
          hint: { en: "No + negative of can.", ru: "No + отрицательная форма can.", uz: "No + can ning inkor shakli." },
          why: { en: "Short answers repeat can: No, I can't. We don't repeat play chess.", ru: "В кратком ответе повторяется can: No, I can't. play chess не повторяем.", uz: "Qisqa javobda can takrorlanadi: No, I can't. play chess takrorlanmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e5", kind: "fill",
          instr: { en: "Write one word. You are asking for permission.", ru: "Напишите одно слово. Вы просите разрешения.", uz: "Bitta so‘z yozing. Siz ruxsat so‘rayapsiz." },
          prompt: "It's very hot in here. ___ I open the window?",
          answer: ["Can"],
          tr: { ru: "Здесь очень жарко. Можно мне открыть окно?", uz: "Bu yer juda issiq. Derazani ochsam maylimi?" },
          hint: { en: "Use the verb from this lesson to start the question.", ru: "Начните вопрос с глагола из этого урока.", uz: "Savolni shu darsdagi fe’l bilan boshlang." },
          why: { en: "Can I…? asks for permission: Can I open the window?", ru: "Can I…? — просьба о разрешении: Можно мне открыть окно?", uz: "Can I…? — ruxsat so‘rash: Derazani ochsam maylimi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e6", kind: "order", instr: ORDER_Q,
          words: ["What", "languages", "can", "you", "speak"],
          tr: { ru: "На каких языках ты говоришь?", uz: "Qaysi tillarda gapira olasan?" },
          hint: { en: "Question word + noun + can + you + verb.", ru: "Вопросительное слово + существительное + can + you + глагол.", uz: "So‘roq so‘z + ot + can + you + fe’l." },
          why: { en: "In questions can comes before the subject: What languages can you speak?", ru: "В вопросе can стоит перед подлежащим: What languages can you speak?", uz: "So‘roq gapda can egadan oldin keladi: What languages can you speak?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e7", kind: "order", instr: { en: "Put the words in order. One word is extra.", ru: "Расставьте слова по порядку. Одно слово лишнее.", uz: "So‘zlarni tartib bilan joylashtiring. Bitta so‘z ortiqcha." },
          words: ["My", "brother", "can't", "play", "the", "guitar"], extra: ["plays"],
          tr: { ru: "Мой брат не умеет играть на гитаре.", uz: "Akam gitara chala olmaydi." },
          hint: { en: "After can't the verb has no -s.", ru: "После can't глагол без -s.", uz: "can't dan keyin fe’l -s siz." },
          why: { en: "My brother can't play the guitar. “plays” is extra: can't + base verb.", ru: "My brother can't play the guitar. plays — лишнее слово: can't + начальная форма.", uz: "My brother can't play the guitar. “plays” ortiqcha: can't + oddiy shakl." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e8", kind: "fix", instr: FIX,
          sentence: "My sister can sings very well.", at: 3, answer: ["sing"],
          hint: { en: "Look at the verb after can.", ru: "Посмотрите на глагол после can.", uz: "can dan keyingi fe’lga qarang." },
          why: { en: "can + base verb: My sister can sing very well. The -s goes away.", ru: "can + начальная форма: My sister can sing very well. -s не нужно.", uz: "can + oddiy shakl: My sister can sing very well. -s kerak emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e9", kind: "fix", instr: FIX,
          sentence: "She can speak English very good.", at: 5, answer: ["well"],
          hint: { en: "HOW does she speak?", ru: "КАК она говорит?", uz: "U QANDAY gapiradi?" },
          why: { en: "For how we do something, use well: She can speak English very well.", ru: "О том, как выполняется действие, говорим well: She can speak English very well.", uz: "Harakat qanday bajarilishi haqida well ishlatiladi: She can speak English very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e10", kind: "match",
          instr: { en: "Match the sentence with its meaning.", ru: "Соедините предложение с его значением.", uz: "Gapni uning ma’nosi bilan moslang." },
          pairs: [
            { en: "I can swim.", m: { en: "I know how to swim.", ru: "Я умею плавать.", uz: "Men suzishni bilaman." } },
            { en: "I can't swim.", m: { en: "I don't know how to swim.", ru: "Я не умею плавать.", uz: "Men suzishni bilmayman." } },
            { en: "Can I come in?", m: { en: "Is it OK for me to enter?", ru: "Можно мне войти?", uz: "Kirsam maylimi?" } },
            { en: "You can't park here.", m: { en: "Parking here is not allowed.", ru: "Здесь парковаться нельзя.", uz: "Bu yerda mashina qo‘yish mumkin emas." } },
            { en: "She can swim very well.", m: { en: "She is a very good swimmer.", ru: "Она отлично плавает.", uz: "U juda yaxshi suzadi." } },
          ],
          hint: { en: "Can I…? = permission. can + verb = ability.", ru: "Can I…? — разрешение. can + глагол — умение.", uz: "Can I…? — ruxsat. can + fe’l — qobiliyat." },
          why: { en: "can talks about ability (I can swim) and permission (Can I come in? / You can't park here).", ru: "can выражает умение (I can swim) и разрешение (Can I come in? / You can't park here).", uz: "can qobiliyatni (I can swim) va ruxsatni (Can I come in? / You can't park here) bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e11", kind: "mc", instr: CHOOSE,
          prompt: "“Can I use your pen?” — What is the person doing?",
          options: ["asking for permission", "talking about ability", "giving an order"], answer: 0,
          hint: { en: "Is the person asking if it's OK?", ru: "Человек спрашивает, можно ли?", uz: "U mumkinmi deb so‘rayaptimi?" },
          why: { en: "Can I…? asks for permission: Is it OK if I use your pen?", ru: "Can I…? — просьба о разрешении: Можно взять твою ручку?", uz: "Can I…? — ruxsat so‘rash: Ruchkangni olsam maylimi?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e12", kind: "listen", instr: LISTEN,
          say: "She can't cook.",
          prompt: "Do you hear can or can't?",
          options: ["can", "can't"], answer: 1,
          wrong: { 0: { en: "Listen again: the word is long and stressed, /kɑːnt/. A positive can is short and weak.", ru: "Послушайте ещё раз: слово долгое и ударное — /kɑːnt/. Утвердительное can — короткое и слабое.", uz: "Yana tinglang: so‘z cho‘ziq va urg‘uli — /kɑːnt/. Bo‘lishli can qisqa va kuchsiz." } },
          hint: { en: "Long, stressed /ɑː/ = can't.", ru: "Долгое ударное /ɑː/ = can't.", uz: "Cho‘ziq, urg‘uli /ɑː/ = can't." },
          why: { en: "She CAN'T cook — the long /kɑːnt/ is stressed. In a positive sentence we hear a short /kən/.", ru: "She CAN'T cook — долгое /kɑːnt/ под ударением. В утверждении звучит короткое /kən/.", uz: "She CAN'T cook — cho‘ziq /kɑːnt/ urg‘u oladi. Bo‘lishli gapda qisqa /kən/ eshitiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e13", kind: "listen", instr: LISTEN,
          say: "I can ride a bike, but I can't drive a car.",
          prompt: "What can't the speaker do?",
          options: ["ride a bike", "drive a car", "swim"], answer: 1,
          wrong: { 0: { en: "He CAN ride a bike — that part is positive.", ru: "На велосипеде он кататься УМЕЕТ — это утверждение.", uz: "U velosiped hayday OLADI — bu qism bo‘lishli." } },
          hint: { en: "Listen for the long, stressed can't.", ru: "Ищите долгое ударное can't.", uz: "Cho‘ziq, urg‘uli can't ga quloq soling." },
          why: { en: "I can ride a bike, but I CAN'T drive a car.", ru: "I can ride a bike, but I CAN'T drive a car — водить машину он не умеет.", uz: "I can ride a bike, but I CAN'T drive a car — u mashina hayday olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e14", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["He can speak French.", "He cans speak French.", "Can she drive?", "She can drives.", "We can't come today."], answer: [0, 2, 4],
          hint: { en: "can: no -s, no to, no do. The next verb: no -s.", ru: "can: без -s, без to, без do. Следующий глагол — без -s.", uz: "can: -s siz, to siz, do siz. Keyingi fe’l — -s siz." },
          why: { en: "Correct: He can speak French. / Can she drive? / We can't come today. “cans” and “can drives” are wrong.", ru: "Верно: He can speak French. / Can she drive? / We can't come today. «cans» и «can drives» — ошибки.", uz: "To‘g‘ri: He can speak French. / Can she drive? / We can't come today. “cans” va “can drives” — xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-can-e15", kind: "dict", instr: DICT,
          say: "Can you play the piano?",
          answer: ["Can you play the piano?"],
          hint: { en: "Five words. A question starting with can.", ru: "Пять слов. Вопрос начинается с can.", uz: "Beshta so‘z. Savol can bilan boshlanadi." },
          why: { en: "Can you play the piano? — can comes first in the question; the piano takes the.", ru: "Can you play the piano? — can в начале вопроса; с музыкальными инструментами нужен the.", uz: "Can you play the piano? — can savol boshida; cholg‘u asboblari bilan the ishlatiladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Make can short and quiet /kən/, and can't long and strong /kɑːnt/.",
          ru: "Послушайте и повторите. can произносите коротко и тихо /kən/, а can't — долго и сильно /kɑːnt/.",
          uz: "Tinglang va takrorlang. can ni qisqa va past /kən/, can't ni esa cho‘ziq va kuchli /kɑːnt/ talaffuz qiling.",
        },
        lines: [
          { voice: "f", text: "I can swim.", tr: { ru: "Я умею плавать.", uz: "Men suza olaman." } },
          { voice: "m", text: "I can't drive.", tr: { ru: "Я не умею водить машину.", uz: "Men mashina hayday olmayman." } },
          { voice: "f2", text: "Can you sing? — Yes, I can.", tr: { ru: "Ты умеешь петь? — Да.", uz: "Qo‘shiq ayta olasanmi? — Ha, olaman." } },
          { voice: "m2", text: "She can dance very well.", tr: { ru: "Она очень хорошо танцует.", uz: "U juda yaxshi raqs tushadi." } },
          { voice: "f", text: "He can't cook at all.", tr: { ru: "Он совсем не умеет готовить.", uz: "U umuman ovqat pishira olmaydi." } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write about your abilities: three things you can do (use well, very well or a little) and two things you can't do. Add one sentence about a person in your family.",
          ru: "Напишите о своих умениях: три вещи, которые вы умеете делать (используйте well, very well или a little), и две, которые не умеете. Добавьте одно предложение о ком-то из вашей семьи.",
          uz: "Qobiliyatlaringiz haqida yozing: qila oladigan uchta ish (well, very well yoki a little dan foydalaning) va qila olmaydigan ikkita ish. Oilangizdagi biror kishi haqida ham bitta gap qo‘shing.",
        },
        tips: [
          { en: "can + base verb: I can swim (not I can to swim).", ru: "can + начальная форма: I can swim (не I can to swim).", uz: "can + oddiy shakl: I can swim (I can to swim emas)." },
          { en: "Put well / a little at the end: I can cook a little.", ru: "well / a little ставьте в конце: I can cook a little.", uz: "well / a little ni oxiriga qo‘ying: I can cook a little." },
        ],
        model: "I can speak Uzbek and Russian very well, and I can speak a little English. I can swim and ride a bike. I can't drive a car, and I can't play the piano. My brother can play chess very well.",
        modelTr: {
          ru: "Я очень хорошо говорю по-узбекски и по-русски и немного говорю по-английски. Я умею плавать и кататься на велосипеде. Я не умею водить машину и не умею играть на пианино. Мой брат очень хорошо играет в шахматы.",
          uz: "Men o‘zbek va rus tillarida juda yaxshi gapira olaman, ingliz tilida esa ozgina gapira olaman. Men suza olaman va velosiped hayday olaman. Mashina hayday olmayman va pianino chala olmayman. Akam shaxmatni juda yaxshi o‘ynaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-can-q1", kind: "mc", instr: CHOOSE,
        prompt: "He ___ play tennis.",
        options: ["cans", "can", "can to"], answer: 1,
        hint: { en: "One form for everybody.", ru: "Одна форма для всех.", uz: "Hamma uchun bitta shakl." },
        why: { en: "He can play tennis — can has no -s and no to after it.", ru: "He can play tennis — у can нет -s, и после него нет to.", uz: "He can play tennis — can -s olmaydi va undan keyin to kelmaydi." },
      },
      {
        id: "a1-can-q2", kind: "fill",
        instr: { en: "Complete the short answer.", ru: "Закончите краткий ответ.", uz: "Qisqa javobni to‘ldiring." },
        prompt: "Can your friends dance? — Yes, they ___.",
        answer: ["can"],
        tr: { ru: "Твои друзья умеют танцевать? — Да, умеют.", uz: "Do‘stlaring raqs tusha oladimi? — Ha, oladi." },
        hint: { en: "Repeat the verb from the question.", ru: "Повторите глагол из вопроса.", uz: "Savoldagi fe’lni takrorlang." },
        why: { en: "Short answer: Yes, they can.", ru: "Краткий ответ: Yes, they can.", uz: "Qisqa javob: Yes, they can." },
      },
      {
        id: "a1-can-q3", kind: "fix", instr: FIX,
        sentence: "My mother can makes great plov.", at: 3, answer: ["make"],
        hint: { en: "The verb after can.", ru: "Глагол после can.", uz: "can dan keyingi fe’l." },
        why: { en: "can + base verb: My mother can make great plov.", ru: "can + начальная форма: My mother can make great plov.", uz: "can + oddiy shakl: My mother can make great plov." },
      },
      {
        id: "a1-can-q4", kind: "order", instr: ORDER_Q,
        words: ["What", "sports", "can", "you", "play"],
        tr: { ru: "В какие виды спорта ты умеешь играть?", uz: "Qaysi sport turlarini o‘ynay olasan?" },
        hint: { en: "What + noun + can + you + verb?", ru: "What + существительное + can + you + глагол?", uz: "What + ot + can + you + fe’l?" },
        why: { en: "What sports can you play? — can goes before you in a question.", ru: "What sports can you play? — в вопросе can стоит перед you.", uz: "What sports can you play? — so‘roq gapda can you dan oldin keladi." },
      },
      {
        id: "a1-can-q5", kind: "listen", instr: LISTEN,
        say: "Excuse me, can I sit here? — Yes, of course you can.",
        prompt: "Is the first person talking about ability or asking for permission?",
        options: ["ability", "permission"], answer: 1,
        hint: { en: "Can I…? to a stranger.", ru: "Can I…? незнакомому человеку.", uz: "Notanish odamga Can I…?" },
        why: { en: "Can I sit here? asks if it is OK: permission.", ru: "Can I sit here? — вопрос «можно ли?»: это разрешение.", uz: "Can I sit here? — «mumkinmi?» degan savol: bu ruxsat." },
      },
    ],
  },
  {
    id: "a1-sports", level: "a1", unit: "a1-u9", title: "Hobbies and sports",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to name common sports and hobbies, use play, go and do correctly, and ask and answer What do you do in your free time?",
      ru: "Вы научитесь называть популярные виды спорта и хобби, правильно использовать play, go и do, а также спрашивать и отвечать на вопрос What do you do in your free time?",
      uz: "Siz mashhur sport turlari va sevimli mashg‘ulotlarni nomlashni, play, go va do ni to‘g‘ri ishlatishni hamda What do you do in your free time? deb so‘rash va javob berishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "play, go or do?", ru: "play, go или do?", uz: "play, go yoki do?" },
        body: {
          en: "In Russian and Uzbek one verb often works for all sports, but English uses three. play: games with a ball and games against another person: play football, play basketball, play tennis, play chess, play computer games. go: activities that end in -ing, often outside: go swimming, go running, go cycling, go skiing. do: other sports and exercise, often without a ball: do yoga, do karate, do judo, do exercise. After play there is no in and no the for sports: play football. But with musical instruments we say play the guitar, play the piano.",
          ru: "В русском «заниматься» и «играть» подходят для многих видов спорта, а в английском три разных глагола. play — игры с мячом и игры против соперника: play football, play basketball, play tennis, play chess, play computer games. go — занятия на -ing, часто на улице: go swimming, go running, go cycling, go skiing. do — другие виды спорта и упражнения, обычно без мяча: do yoga, do karate, do judo, do exercise. После play в спорте нет ни in («играть В»), ни the: play football. Но с музыкальными инструментами нужен the: play the guitar, play the piano.",
          uz: "O‘zbek tilida ko‘p sport turlari uchun «o‘ynamoq» yoki «shug‘ullanmoq» yetarli, ingliz tilida esa uchta fe’l bor. play — to‘p bilan o‘ynaladigan va raqibga qarshi o‘yinlar: play football, play basketball, play tennis, play chess, play computer games. go — -ing bilan tugaydigan, ko‘pincha ochiq havodagi mashg‘ulotlar: go swimming, go running, go cycling, go skiing. do — boshqa sport turlari va mashqlar, odatda to‘psiz: do yoga, do karate, do judo, do exercise. Sport haqida play dan keyin the ishlatilmaydi: play football. Lekin cholg‘u asboblari bilan the kerak: play the guitar, play the piano.",
        },
        rules: [
          { en: "play + ball games and games: play football / tennis / chess.", ru: "play + игры с мячом и настольные игры: play football / tennis / chess.", uz: "play + to‘pli va stol o‘yinlari: play football / tennis / chess." },
          { en: "go + -ing: go swimming / running / cycling.", ru: "go + -ing: go swimming / running / cycling.", uz: "go + -ing: go swimming / running / cycling." },
          { en: "do + yoga, karate, judo, exercise.", ru: "do + yoga, karate, judo, exercise.", uz: "do + yoga, karate, judo, exercise." },
          { en: "Instruments take the: play the guitar. Sports don't: play football (NOT play the football).", ru: "С инструментами нужен the: play the guitar. Со спортом — нет: play football (НЕ play the football).", uz: "Cholg‘ular bilan the: play the guitar. Sport bilan yo‘q: play football (play the football — XATO)." },
        ],
        pattern: "play + football / chess · go + swimming / running · do + yoga / karate",
      },
      {
        t: "explain",
        head: { en: "Hobbies and free time", ru: "Хобби и свободное время", uz: "Sevimli mashg‘ulotlar va bo‘sh vaqt" },
        body: {
          en: "Many hobbies are simple verbs: read (books), draw (pictures), cook, dance, sing, collect (coins, stamps), take photos, watch films. To ask about hobbies say: What do you do in your free time? or What's your hobby? To answer: In my free time I read and draw. / My hobby is drawing. Strategy: learn the verb and the noun together as one chunk (play chess, do yoga, collect coins), not single words.",
          ru: "Многие хобби — это простые глаголы: read (читать книги), draw (рисовать), cook (готовить), dance (танцевать), sing (петь), collect (коллекционировать монеты, марки), take photos (фотографировать), watch films (смотреть фильмы). Спросить о хобби: What do you do in your free time? или What's your hobby? Ответ: In my free time I read and draw. / My hobby is drawing. Совет: учите глагол и существительное вместе, как одно целое (play chess, do yoga, collect coins), а не отдельные слова.",
          uz: "Ko‘p sevimli mashg‘ulotlar oddiy fe’llar bilan aytiladi: read (kitob o‘qish), draw (rasm chizish), cook (ovqat pishirish), dance (raqs tushish), sing (qo‘shiq aytish), collect (tanga, marka yig‘ish), take photos (suratga olish), watch films (film ko‘rish). Sevimli mashg‘ulot haqida so‘rash: What do you do in your free time? yoki What's your hobby? Javob: In my free time I read and draw. / My hobby is drawing. Maslahat: fe’l va otni bitta bo‘lak sifatida birga yodlang (play chess, do yoga, collect coins), alohida so‘zlar qilib emas.",
        },
        rules: [
          { en: "What do you do in your free time? — In my free time I + verb.", ru: "What do you do in your free time? — In my free time I + глагол.", uz: "What do you do in your free time? — In my free time I + fe’l." },
          { en: "What's your hobby? — My hobby is + -ing / noun: My hobby is drawing.", ru: "What's your hobby? — My hobby is + -ing / существительное: My hobby is drawing.", uz: "What's your hobby? — My hobby is + -ing / ot: My hobby is drawing." },
          { en: "With he / she the verb takes -s: She plays chess. He goes running. She does yoga.", ru: "С he / she глагол получает -s: She plays chess. He goes running. She does yoga.", uz: "he / she bilan fe’l -s oladi: She plays chess. He goes running. She does yoga." },
        ],
        pattern: "In my free time I + verb · My hobby is + verb-ing",
      },
      {
        t: "examples",
        items: [
          { en: "I play football with my friends on Saturdays.", tr: { ru: "По субботам я играю в футбол с друзьями.", uz: "Shanba kunlari men do‘stlarim bilan futbol o‘ynayman." }, hl: "play football" },
          { en: "My grandfather plays chess every evening.", tr: { ru: "Мой дедушка играет в шахматы каждый вечер.", uz: "Bobom har kuni kechqurun shaxmat o‘ynaydi." }, hl: "plays chess" },
          { en: "We go swimming in the summer.", tr: { ru: "Летом мы ходим плавать.", uz: "Yozda biz suzgani boramiz." }, hl: "go swimming" },
          { en: "Olga goes running in the park.", tr: { ru: "Ольга бегает в парке.", uz: "Olga bog‘da yuguradi." }, hl: "goes running" },
          {
            en: "Dilnoza does yoga in the morning.", tr: { ru: "Дильноза занимается йогой по утрам.", uz: "Dilnoza ertalab yoga bilan shug‘ullanadi." }, hl: "does yoga",
            note: { en: "does = do + es for he / she / it.", ru: "does = do + es для he / she / it.", uz: "does = do + es (he / she / it uchun)." },
          },
          { en: "Timur does karate twice a week.", tr: { ru: "Тимур занимается карате два раза в неделю.", uz: "Temur haftada ikki marta karate bilan shug‘ullanadi." }, hl: "does karate" },
          { en: "My sister draws pictures of animals.", tr: { ru: "Моя сестра рисует животных.", uz: "Singlim hayvonlarning rasmini chizadi." }, hl: "draws" },
          { en: "Anna collects coins from different countries.", tr: { ru: "Анна собирает монеты разных стран.", uz: "Anna turli mamlakatlarning tangalarini yig‘adi." }, hl: "collects coins" },
          {
            en: "Tom plays the guitar in a band.", tr: { ru: "Том играет на гитаре в группе.", uz: "Tom guruhda gitara chaladi." }, hl: "plays the guitar",
            note: { en: "Instruments: play THE guitar. Sports: play football — no the.", ru: "Инструменты: play THE guitar. Спорт: play football — без the.", uz: "Cholg‘ular: play THE guitar. Sport: play football — the siz." },
          },
          { en: "What do you do in your free time?", tr: { ru: "Чем ты занимаешься в свободное время?", uz: "Bo‘sh vaqtingda nima qilasan?" }, hl: "free time" },
          { en: "My hobby is cooking.", tr: { ru: "Моё хобби — готовка.", uz: "Mening sevimli mashg‘ulotim — ovqat pishirish." }, hl: "My hobby is" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "football", ipa: "/ˈfʊt.bɔːl/", pos: "noun", def: { en: "a game where two teams kick a ball", ru: "игра, в которой две команды бьют по мячу ногами", uz: "ikki jamoa to‘pni oyoq bilan tepadigan o‘yin" }, tr: { ru: "футбол", uz: "futbol" }, ex: "Aziz plays football every day.", exTr: { ru: "Азиз играет в футбол каждый день.", uz: "Aziz har kuni futbol o‘ynaydi." } },
          { w: "chess", ipa: "/tʃes/", pos: "noun", def: { en: "a board game with a king, a queen and other pieces", ru: "настольная игра с королём, ферзём и другими фигурами", uz: "shoh, farzin va boshqa donalar bilan o‘ynaladigan stol o‘yini" }, tr: { ru: "шахматы", uz: "shaxmat" }, ex: "Can you play chess?", exTr: { ru: "Ты умеешь играть в шахматы?", uz: "Shaxmat o‘ynay olasanmi?" } },
          { w: "swimming", ipa: "/ˈswɪm.ɪŋ/", pos: "noun", def: { en: "the sport of moving through water", ru: "плавание как вид спорта", uz: "suvda suzish sporti" }, tr: { ru: "плавание", uz: "suzish" }, ex: "We go swimming on Sundays.", exTr: { ru: "По воскресеньям мы ходим плавать.", uz: "Yakshanba kunlari biz suzgani boramiz." } },
          { w: "running", ipa: "/ˈrʌn.ɪŋ/", pos: "noun", def: { en: "the sport of moving fast on your feet", ru: "бег как вид спорта", uz: "yugurish sporti" }, tr: { ru: "бег", uz: "yugurish" }, ex: "My father goes running before work.", exTr: { ru: "Мой папа бегает перед работой.", uz: "Dadam ishdan oldin yugurgani chiqadi." } },
          { w: "yoga", ipa: "/ˈjəʊ.ɡə/", pos: "noun", def: { en: "slow exercises for the body and for calm breathing", ru: "медленные упражнения для тела и спокойного дыхания", uz: "tana va xotirjam nafas olish uchun sekin mashqlar" }, tr: { ru: "йога", uz: "yoga" }, ex: "My aunt does yoga at home.", exTr: { ru: "Моя тётя занимается йогой дома.", uz: "Xolam uyda yoga qiladi." } },
          { w: "karate", ipa: "/kəˈrɑː.ti/", pos: "noun", def: { en: "a Japanese fighting sport with hands and feet", ru: "японское единоборство, где бьют руками и ногами", uz: "qo‘l va oyoq bilan olishadigan yapon sport turi" }, tr: { ru: "карате", uz: "karate" }, ex: "Timur does karate after school.", exTr: { ru: "Тимур занимается карате после школы.", uz: "Temur maktabdan keyin karate bilan shug‘ullanadi." } },
          { w: "draw", ipa: "/drɔː/", pos: "verb", def: { en: "make a picture with a pencil or pen", ru: "делать картинку карандашом или ручкой", uz: "qalam yoki ruchka bilan rasm chizmoq" }, tr: { ru: "рисовать", uz: "chizmoq" }, ex: "I like to draw cats.", exTr: { ru: "Я люблю рисовать кошек.", uz: "Men mushuk chizishni yoqtiraman." } },
          { w: "dance", ipa: "/dɑːns/", pos: "verb", def: { en: "move your body to music", ru: "двигаться под музыку", uz: "musiqa ostida tanani harakatlantirmoq" }, tr: { ru: "танцевать", uz: "raqs tushmoq" }, ex: "We dance at weddings.", exTr: { ru: "Мы танцуем на свадьбах.", uz: "Biz to‘ylarda raqs tushamiz." } },
          { w: "collect", ipa: "/kəˈlekt/", pos: "verb", def: { en: "keep many things of one kind, like coins or stamps", ru: "собирать много вещей одного вида, например монеты или марки", uz: "bir xil narsalarni, masalan, tanga yoki markalarni yig‘moq" }, tr: { ru: "коллекционировать", uz: "yig‘moq, to‘plamoq" }, ex: "My uncle collects stamps.", exTr: { ru: "Мой дядя собирает марки.", uz: "Amakim marka yig‘adi." } },
          { w: "guitar", ipa: "/ɡɪˈtɑː/", pos: "noun", def: { en: "a musical instrument with six strings", ru: "музыкальный инструмент с шестью струнами", uz: "olti torli cholg‘u asbobi" }, tr: { ru: "гитара", uz: "gitara" }, ex: "She plays the guitar very well.", exTr: { ru: "Она очень хорошо играет на гитаре.", uz: "U gitarani juda yaxshi chaladi." } },
          { w: "hobby", ipa: "/ˈhɒb.i/", pos: "noun", def: { en: "something you like doing in your free time", ru: "занятие, которое вы любите в свободное время", uz: "bo‘sh vaqtda qilishni yoqtiradigan mashg‘ulot" }, tr: { ru: "хобби, увлечение", uz: "sevimli mashg‘ulot" }, ex: "What's your hobby?", exTr: { ru: "Какое у тебя хобби?", uz: "Sevimli mashg‘ulotin nima?" } },
          { w: "free time", ipa: "/ˌfriː ˈtaɪm/", pos: "noun", def: { en: "time when you don't work or study", ru: "время, когда вы не работаете и не учитесь", uz: "ishlamaydigan va o‘qimaydigan vaqt" }, tr: { ru: "свободное время", uz: "bo‘sh vaqt" }, ex: "In my free time I read.", exTr: { ru: "В свободное время я читаю.", uz: "Bo‘sh vaqtimda kitob o‘qiyman." } },
          { w: "team", ipa: "/tiːm/", pos: "noun", def: { en: "a group of people who play a sport together", ru: "группа людей, которые вместе играют в спортивную игру", uz: "birga sport o‘ynaydigan odamlar guruhi" }, tr: { ru: "команда", uz: "jamoa" }, ex: "Our school has a good football team.", exTr: { ru: "У нашей школы хорошая футбольная команда.", uz: "Maktabimizning yaxshi futbol jamoasi bor." } },
        ],
      },
      {
        t: "reading", title: "My sporty family",
        text: "My name is Aziz and I live in Samarkand. My family is very sporty. My father plays football with his friends every Sunday. My mother does yoga in the morning before work. My sister Madina goes swimming three times a week. She is in the school team. My little brother Timur does karate. He is only eight, but he is very good! And me? I am not very sporty. In my free time I read books, draw and play chess with my grandfather. My grandfather plays chess very well. He usually wins, but I sometimes win too! My hobby is drawing. I often draw my family when they do sport.",
        tr: {
          ru: "Меня зовут Азиз, я живу в Самарканде. Моя семья очень спортивная. Папа каждое воскресенье играет в футбол с друзьями. Мама по утрам перед работой занимается йогой. Моя сестра Мадина ходит плавать три раза в неделю. Она в школьной команде. Мой младший брат Тимур занимается карате. Ему всего восемь, но он очень хорош! А я? Я не очень спортивный. В свободное время я читаю книги, рисую и играю в шахматы с дедушкой. Дедушка очень хорошо играет в шахматы. Обычно он выигрывает, но иногда выигрываю и я! Моё хобби — рисование. Я часто рисую свою семью, когда они занимаются спортом.",
          uz: "Mening ismim Aziz, Samarqandda yashayman. Oilam juda sportchi. Dadam har yakshanba do‘stlari bilan futbol o‘ynaydi. Onam ertalab ishdan oldin yoga qiladi. Opam Madina haftada uch marta suzgani boradi. U maktab jamoasida. Ukam Temur karate bilan shug‘ullanadi. U atigi sakkiz yoshda, lekin juda zo‘r! Men-chi? Men unchalik sportchi emasman. Bo‘sh vaqtimda kitob o‘qiyman, rasm chizaman va bobom bilan shaxmat o‘ynayman. Bobom shaxmatni juda yaxshi o‘ynaydi. Odatda u yutadi, lekin ba’zan men ham yutaman! Mening sevimli mashg‘ulotim — rasm chizish. Men oilamni sport bilan shug‘ullanayotganida tez-tez chizaman.",
        },
        note: { en: "Look at play, go and do in every sentence about sport.", ru: "Обратите внимание на play, go и do в каждом предложении о спорте.", uz: "Sport haqidagi har bir gapda play, go va do ga e’tibor bering." },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I play in football.", right: "I play football.",
            why: { en: "No in after play. Russian says «играть В футбол», English doesn't.", ru: "После play не нужен предлог: в русском «играть В футбол», в английском — play football.", uz: "play dan keyin in kerak emas: play football." },
          },
          {
            wrong: "We play the football after school.", right: "We play football after school.",
            why: { en: "No the with sports. the is only for instruments: play the piano.", ru: "Со спортом артикль the не нужен. the — только с инструментами: play the piano.", uz: "Sport bilan the artikli ishlatilmaydi. the — faqat cholg‘ular bilan: play the piano." },
          },
          {
            wrong: "I go to swimming on Sundays.", right: "I go swimming on Sundays.",
            why: { en: "go + -ing, with no to: go swimming, go running.", ru: "go + -ing без to: go swimming, go running.", uz: "go + -ing, to siz: go swimming, go running." },
          },
          {
            wrong: "She plays karate.", right: "She does karate.",
            why: { en: "Karate, yoga and judo take do, not play.", ru: "С karate, yoga, judo используется do, а не play.", uz: "karate, yoga, judo bilan play emas, do ishlatiladi." },
          },
          {
            wrong: "My brother do yoga.", right: "My brother does yoga.",
            why: { en: "With he / she, do becomes does.", ru: "С he / she do превращается в does.", uz: "he / she bilan do does ga aylanadi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e1", kind: "mc", instr: CHOOSE,
          prompt: "I ___ football every Saturday.",
          options: ["play", "go", "do"], answer: 0,
          hint: { en: "A game with a ball.", ru: "Игра с мячом.", uz: "To‘p bilan o‘ynaladigan o‘yin." },
          why: { en: "Ball games take play: play football.", ru: "С играми с мячом — play: play football.", uz: "To‘pli o‘yinlar bilan play: play football." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e2", kind: "mc", instr: CHOOSE,
          prompt: "We ___ swimming in the summer.",
          options: ["play", "go", "do"], answer: 1,
          hint: { en: "swimming ends in -ing.", ru: "swimming оканчивается на -ing.", uz: "swimming -ing bilan tugaydi." },
          why: { en: "Activities with -ing take go: go swimming.", ru: "Занятия на -ing — с go: go swimming.", uz: "-ing li mashg‘ulotlar go bilan: go swimming." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e3", kind: "mc", instr: CHOOSE,
          prompt: "My mother ___ yoga at home.",
          options: ["plays", "goes", "does"], answer: 2,
          wrong: { 0: { en: "Yoga is not a game with a ball.", ru: "Йога — не игра с мячом.", uz: "Yoga to‘pli o‘yin emas." } },
          hint: { en: "No ball, no -ing.", ru: "Нет мяча, нет -ing.", uz: "To‘p ham, -ing ham yo‘q." },
          why: { en: "Yoga takes do; with she it is does: My mother does yoga.", ru: "С йогой — do; с she — does: My mother does yoga.", uz: "Yoga bilan do; she bilan does: My mother does yoga." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e4", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "chess", m: { en: "a board game with a king and a queen", ru: "настольная игра с королём и ферзём", uz: "shoh va farzinli stol o‘yini" } },
            { en: "karate", m: { en: "a Japanese fighting sport", ru: "японское единоборство", uz: "yapon kurash sporti" } },
            { en: "collect", m: { en: "keep many things of one kind", ru: "собирать много вещей одного вида", uz: "bir xil narsalarni yig‘moq" } },
            { en: "draw", m: { en: "make pictures with a pencil", ru: "делать картинки карандашом", uz: "qalam bilan rasm chizmoq" } },
            { en: "free time", m: { en: "time when you don't work or study", ru: "время, когда не работаешь и не учишься", uz: "ishlamaydigan va o‘qimaydigan vaqt" } },
          ],
          hint: { en: "Think of the vocabulary list.", ru: "Вспомните список слов.", uz: "So‘zlar ro‘yxatini eslang." },
          why: { en: "chess — board game; karate — fighting sport; collect — keep many things; draw — make pictures; free time — time with no work or study.", ru: "chess — шахматы; karate — карате; collect — коллекционировать; draw — рисовать; free time — свободное время.", uz: "chess — shaxmat; karate — karate; collect — yig‘moq; draw — chizmoq; free time — bo‘sh vaqt." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e5", kind: "multi",
          instr: { en: "Choose all the correct phrases.", ru: "Выберите все правильные словосочетания.", uz: "Barcha to‘g‘ri birikmalarni tanlang." },
          prompt: "Which phrases are correct?",
          options: ["play chess", "go running", "do yoga", "play swimming", "go karate"], answer: [0, 1, 2],
          hint: { en: "play + games, go + -ing, do + yoga / karate.", ru: "play + игры, go + -ing, do + yoga / karate.", uz: "play + o‘yinlar, go + -ing, do + yoga / karate." },
          why: { en: "play chess, go running, do yoga are right. We say go swimming and do karate.", ru: "Верно: play chess, go running, do yoga. Правильно go swimming и do karate.", uz: "To‘g‘ri: play chess, go running, do yoga. go swimming va do karate deyiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e6", kind: "fill",
          instr: { en: "Write play, go or do in the correct form.", ru: "Напишите play, go или do в правильной форме.", uz: "play, go yoki do ni to‘g‘ri shaklda yozing." },
          prompt: "Olga ___ running in the park every morning.",
          answer: ["goes"],
          tr: { ru: "Ольга каждое утро бегает в парке.", uz: "Olga har kuni ertalab bog‘da yuguradi." },
          hint: { en: "running → go. And Olga = she.", ru: "running → go. А Olga = she.", uz: "running → go. Olga esa = she." },
          why: { en: "go running; with she, go becomes goes.", ru: "go running; с she go превращается в goes.", uz: "go running; she bilan go goes ga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e7", kind: "fill",
          instr: { en: "Write play, go or do in the correct form.", ru: "Напишите play, go или do в правильной форме.", uz: "play, go yoki do ni to‘g‘ri shaklda yozing." },
          prompt: "Timur ___ karate after school.",
          answer: ["does"],
          tr: { ru: "Тимур занимается карате после школы.", uz: "Temur maktabdan keyin karate bilan shug‘ullanadi." },
          hint: { en: "karate → do. Timur = he.", ru: "karate → do. Timur = he.", uz: "karate → do. Timur = he." },
          why: { en: "do karate; with he, do becomes does.", ru: "do karate; с he do превращается в does.", uz: "do karate; he bilan do does ga aylanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e8", kind: "fix", instr: FIX,
          sentence: "Anna does chess with her grandfather.", at: 1, answer: ["plays"],
          hint: { en: "Chess is a game.", ru: "Шахматы — это игра.", uz: "Shaxmat — bu o‘yin." },
          why: { en: "Games take play: Anna plays chess with her grandfather.", ru: "С играми — play: Anna plays chess with her grandfather.", uz: "O‘yinlar bilan play: Anna plays chess with her grandfather." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e9", kind: "fix", instr: FIX,
          sentence: "We go swim on Sundays.", at: 2, answer: ["swimming"],
          hint: { en: "go + -ing.", ru: "go + -ing.", uz: "go + -ing." },
          why: { en: "After go we use the -ing form: We go swimming on Sundays.", ru: "После go — форма на -ing: We go swimming on Sundays.", uz: "go dan keyin -ing shakli: We go swimming on Sundays." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e10", kind: "order", instr: ORDER,
          words: ["My", "grandfather", "plays", "chess", "very", "well"],
          tr: { ru: "Мой дедушка очень хорошо играет в шахматы.", uz: "Bobom shaxmatni juda yaxshi o‘ynaydi." },
          hint: { en: "very well goes at the end.", ru: "very well стоит в конце.", uz: "very well oxirida turadi." },
          why: { en: "Subject + verb + object + very well: My grandfather plays chess very well.", ru: "Подлежащее + глагол + дополнение + very well: My grandfather plays chess very well.", uz: "Ega + fe’l + to‘ldiruvchi + very well: My grandfather plays chess very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e11", kind: "mc",
          instr: { en: "Read “My sporty family” again and choose the correct answer.", ru: "Перечитайте текст «My sporty family» и выберите правильный ответ.", uz: "“My sporty family” matnini qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What does Madina do?",
          options: ["She does karate.", "She goes swimming.", "She plays football."], answer: 1,
          wrong: {
            0: { en: "That is Timur, her little brother.", ru: "Это Тимур, её младший брат.", uz: "Bu uning ukasi Temur." },
            2: { en: "That is her father.", ru: "Это её папа.", uz: "Bu uning dadasi." },
          },
          hint: { en: "Find the sentence with Madina's name.", ru: "Найдите предложение с именем Мадины.", uz: "Madinaning ismi bor gapni toping." },
          why: { en: "My sister Madina goes swimming three times a week.", ru: "My sister Madina goes swimming three times a week — Мадина ходит плавать.", uz: "My sister Madina goes swimming three times a week — Madina suzgani boradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e12", kind: "mc",
          instr: { en: "Read “My sporty family” again and choose the correct answer.", ru: "Перечитайте текст «My sporty family» и выберите правильный ответ.", uz: "“My sporty family” matnini qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "What is Aziz's hobby?",
          options: ["chess", "swimming", "drawing"], answer: 2,
          wrong: { 0: { en: "He plays chess, but the text says “My hobby is…” about something else.", ru: "В шахматы он играет, но в тексте «My hobby is…» сказано о другом.", uz: "U shaxmat o‘ynaydi, lekin matnda “My hobby is…” boshqa narsa haqida." } },
          hint: { en: "Look for “My hobby is…”.", ru: "Найдите «My hobby is…».", uz: "“My hobby is…” ni toping." },
          why: { en: "The text says: My hobby is drawing.", ru: "В тексте: My hobby is drawing — его хобби рисование.", uz: "Matnda: My hobby is drawing — uning sevimli mashg‘uloti rasm chizish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e13", kind: "listen", instr: LISTEN,
          say: "In my free time I collect coins, and I play the guitar with my cousin.",
          prompt: "What does the speaker collect?",
          options: ["stamps", "coins", "books"], answer: 1,
          hint: { en: "Listen for the word after collect.", ru: "Слушайте слово после collect.", uz: "collect dan keyingi so‘zga quloq soling." },
          why: { en: "The speaker says: I collect coins. Stamps and books are not in the sentence.", ru: "I collect coins — я собираю монеты.", uz: "I collect coins — men tanga yig‘aman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-sports-e14", kind: "dict", instr: DICT,
          say: "My sister does yoga every morning.",
          answer: ["My sister does yoga every morning."],
          hint: { en: "Six words. Yoga takes does.", ru: "Шесть слов. С yoga — does.", uz: "Oltita so‘z. yoga bilan does." },
          why: { en: "My sister does yoga every morning. — do yoga; she → does.", ru: "My sister does yoga every morning. — do yoga; she → does.", uz: "My sister does yoga every morning. — do yoga; she → does." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then say the same sentences about your own family.",
          ru: "Послушайте и повторите. Затем скажите такие же предложения о своей семье.",
          uz: "Tinglang va takrorlang. Keyin xuddi shunday gaplarni o‘z oilangiz haqida ayting.",
        },
        lines: [
          { voice: "m", text: "I play football on Sundays.", tr: { ru: "Я играю в футбол по воскресеньям.", uz: "Men yakshanba kunlari futbol o‘ynayman." } },
          { voice: "f", text: "My sister goes swimming.", tr: { ru: "Моя сестра ходит плавать.", uz: "Singlim suzgani boradi." } },
          { voice: "m2", text: "My father does yoga.", tr: { ru: "Мой папа занимается йогой.", uz: "Dadam yoga qiladi." } },
          { voice: "f2", text: "In my free time I read and draw.", tr: { ru: "В свободное время я читаю и рисую.", uz: "Bo‘sh vaqtimda kitob o‘qiyman va rasm chizaman." } },
          { voice: "f", text: "What do you do in your free time?", tr: { ru: "Чем ты занимаешься в свободное время?", uz: "Bo‘sh vaqtingda nima qilasan?" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "What do the people in your family do in their free time? Write 4–5 sentences. Use play, go and do at least once each.",
          ru: "Чем занимаются члены вашей семьи в свободное время? Напишите 4–5 предложений. Используйте play, go и do хотя бы по одному разу.",
          uz: "Oilangiz a’zolari bo‘sh vaqtida nima qiladi? 4–5 ta gap yozing. play, go va do ni kamida bir martadan ishlating.",
        },
        tips: [
          { en: "He / she: plays, goes, does.", ru: "He / she: plays, goes, does.", uz: "He / she: plays, goes, does." },
          { en: "No the and no in with sports: play football.", ru: "Со спортом без the и без in: play football.", uz: "Sport bilan the ham, in ham yo‘q: play football." },
        ],
        model: "My father plays football with his friends on Sundays. My mother does yoga at home. My brother goes running in the park every morning. In my free time I read books and draw. I also collect coins.",
        modelTr: {
          ru: "Мой папа по воскресеньям играет в футбол с друзьями. Мама занимается йогой дома. Мой брат каждое утро бегает в парке. В свободное время я читаю книги и рисую. А ещё я собираю монеты.",
          uz: "Dadam yakshanba kunlari do‘stlari bilan futbol o‘ynaydi. Onam uyda yoga qiladi. Akam har kuni ertalab bog‘da yuguradi. Bo‘sh vaqtimda men kitob o‘qiyman va rasm chizaman. Yana tanga ham yig‘aman.",
        },
      },
    ],
    quiz: [
      {
        id: "a1-sports-q1", kind: "mc", instr: CHOOSE,
        prompt: "She ___ karate on Tuesdays.",
        options: ["plays", "goes", "does"], answer: 2,
        hint: { en: "karate → ?", ru: "karate → ?", uz: "karate → ?" },
        why: { en: "do karate → She does karate.", ru: "do karate → She does karate.", uz: "do karate → She does karate." },
      },
      {
        id: "a1-sports-q2", kind: "mc", instr: CHOOSE,
        prompt: "We ___ chess after dinner.",
        options: ["play", "go", "do"], answer: 0,
        hint: { en: "Chess is a game.", ru: "Шахматы — игра.", uz: "Shaxmat — o‘yin." },
        why: { en: "Games take play: We play chess after dinner.", ru: "С играми — play: We play chess after dinner.", uz: "O‘yinlar bilan play: We play chess after dinner." },
      },
      {
        id: "a1-sports-q3", kind: "fill",
        instr: { en: "Write play, go or do.", ru: "Напишите play, go или do.", uz: "play, go yoki do ni yozing." },
        prompt: "Do you ___ running in the morning?",
        answer: ["go"],
        tr: { ru: "Ты бегаешь по утрам?", uz: "Ertalab yugurasanmi?" },
        hint: { en: "running ends in -ing.", ru: "running оканчивается на -ing.", uz: "running -ing bilan tugaydi." },
        why: { en: "go + -ing: Do you go running?", ru: "go + -ing: Do you go running?", uz: "go + -ing: Do you go running?" },
      },
      {
        id: "a1-sports-q4", kind: "fix", instr: FIX,
        sentence: "He goes cycle on Saturdays.", at: 2, answer: ["cycling"],
        hint: { en: "go + -ing.", ru: "go + -ing.", uz: "go + -ing." },
        why: { en: "go cycling: He goes cycling on Saturdays.", ru: "go cycling: He goes cycling on Saturdays.", uz: "go cycling: He goes cycling on Saturdays." },
      },
      {
        id: "a1-sports-q5", kind: "order", instr: ORDER_Q,
        words: ["Which", "sports", "does", "your", "sister", "play"],
        tr: { ru: "В какие виды спорта играет твоя сестра?", uz: "Singling qaysi sport turlarini o‘ynaydi?" },
        hint: { en: "Which sports + does + subject + verb?", ru: "Which sports + does + подлежащее + глагол?", uz: "Which sports + does + ega + fe’l?" },
        why: { en: "Present Simple question: Which sports does your sister play?", ru: "Вопрос в Present Simple: Which sports does your sister play?", uz: "Present Simple so‘roq gapi: Which sports does your sister play?" },
      },
    ],
  },
];
