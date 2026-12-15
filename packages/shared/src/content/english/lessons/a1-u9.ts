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
          why: { en: "My sister does yoga every morning. — do yoga; she → does.", ru: "My sister does yoga every morning. — с йогой используется do; с she — does.", uz: "My sister does yoga every morning. — yoga bilan do ishlatiladi; she bilan — does." },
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
        why: { en: "do karate → She does karate.", ru: "С карате — do, а с she — does: She does karate.", uz: "Karate bilan do, she bilan esa does: She does karate." },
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
        why: { en: "go + -ing: Do you go running?", ru: "Занятия на -ing — с go: Do you go running?", uz: "-ing li mashg‘ulotlar go bilan: Do you go running?" },
      },
      {
        id: "a1-sports-q4", kind: "fix", instr: FIX,
        sentence: "He goes cycle on Saturdays.", at: 2, answer: ["cycling"],
        hint: { en: "go + -ing.", ru: "go + -ing.", uz: "go + -ing." },
        why: { en: "go cycling: He goes cycling on Saturdays.", ru: "После go — форма на -ing: He goes cycling on Saturdays.", uz: "go dan keyin -ing shakli: He goes cycling on Saturdays." },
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
  {
    id: "a1-like-ing", level: "a1", unit: "a1-u9", title: "like, love, hate + -ing",
    mins: 20, skills: ["grammar", "speaking", "writing"],
    goal: {
      en: "You will be able to say what you love, like, don't mind and hate doing with the -ing form, spell -ing forms correctly, and see the difference between I like and I'd like.",
      ru: "Вы научитесь говорить, что вы обожаете, любите, не против и ненавидите делать, используя форму на -ing, правильно писать формы на -ing и различать I like и I'd like.",
      uz: "Siz -ing shakli yordamida nimani juda yaxshi ko‘rishingiz, yoqtirishingiz, qarshi emasligingiz va yomon ko‘rishingizni aytishni, -ing shakllarini to‘g‘ri yozishni hamda I like va I'd like farqini o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Verbs of liking + -ing", ru: "Глаголы «нравится» + -ing", uz: "«Yoqtirish» fe’llari + -ing" },
        body: {
          en: "To talk about activities we like or don't like, use love, like, enjoy, don't mind, don't like or hate + a verb with -ing: I love swimming. She hates cleaning. The -ing form works like a noun here: it is the name of the activity. Only the FIRST verb changes for he / she / it: He likes reading (NOT He like readings). Questions and negatives use do / does, as in the Present Simple: Do you like dancing? — Yes, I do. / No, I don't. Does Tom enjoy cooking? — No, he doesn't. You can also use a noun: I like music.",
          ru: "Чтобы сказать, какие занятия нам нравятся или не нравятся, используем love, like, enjoy, don't mind, don't like или hate + глагол с -ing: I love swimming — Я обожаю плавать. She hates cleaning — Она терпеть не может убираться. Форма на -ing здесь работает как существительное — это название занятия. Для he / she / it меняется только ПЕРВЫЙ глагол: He likes reading (НЕ He like readings). Вопросы и отрицания — с do / does, как в Present Simple: Do you like dancing? — Yes, I do. / No, I don't. Does Tom enjoy cooking? — No, he doesn't. Можно сказать и с существительным: I like music.",
          uz: "Qaysi mashg‘ulotlarni yoqtirish yoki yoqtirmasligimizni aytish uchun love, like, enjoy, don't mind, don't like yoki hate + -ing li fe’l ishlatiladi: I love swimming — Men suzishni juda yaxshi ko‘raman. She hates cleaning — U yig‘ishtirishni yomon ko‘radi. Bu yerda -ing shakli ot kabi ishlaydi — u mashg‘ulotning nomi. he / she / it bilan faqat BIRINCHI fe’l o‘zgaradi: He likes reading (He like readings — XATO). So‘roq va inkor gaplar Present Simple dagidek do / does bilan tuziladi: Do you like dancing? — Yes, I do. / No, I don't. Does Tom enjoy cooking? — No, he doesn't. Ot bilan ham aytish mumkin: I like music.",
        },
        rules: [
          { en: "love (++) · like / enjoy (+) · don't mind (OK) · don't like (−) · hate (−−)", ru: "love (++) обожаю · like / enjoy (+) нравится · don't mind (нормально, не против) · don't like (−) не нравится · hate (−−) терпеть не могу", uz: "love (++) juda yaxshi ko‘raman · like / enjoy (+) yoqtiraman · don't mind (mayli, qarshi emasman) · don't like (−) yoqtirmayman · hate (−−) yomon ko‘raman" },
          { en: "+ She loves dancing. − He doesn't like cooking. ? Do you enjoy reading?", ru: "+ She loves dancing. − He doesn't like cooking. ? Do you enjoy reading?", uz: "+ She loves dancing. − He doesn't like cooking. ? Do you enjoy reading?" },
          { en: "NOT: I like swim. / I am like swimming. / I very like swimming.", ru: "НЕЛЬЗЯ: I like swim. / I am like swimming. / I very like swimming.", uz: "XATO: I like swim. / I am like swimming. / I very like swimming." },
        ],
        pattern: "subject + love / like / enjoy / don't mind / don't like / hate + verb-ing",
      },
      {
        t: "explain",
        head: { en: "Spelling the -ing form", ru: "Как пишется форма на -ing", uz: "-ing shakli qanday yoziladi" },
        body: {
          en: "Most verbs just add -ing: read → reading, play → playing, cook → cooking. If the verb ends in -e, drop the e: dance → dancing, ride → riding, write → writing. If a short verb ends in one vowel + one consonant, double the consonant: swim → swimming, run → running, shop → shopping, sit → sitting. We never double w, x or y: play → playing, fix → fixing. And if the verb ends in -ie, change it to -y: lie → lying.",
          ru: "Большинство глаголов просто получают -ing: read → reading, play → playing, cook → cooking. Если глагол оканчивается на -e, e убирается: dance → dancing, ride → riding, write → writing. Если короткий глагол оканчивается на одну гласную + одну согласную, согласная удваивается: swim → swimming, run → running, shop → shopping, sit → sitting. Буквы w, x, y никогда не удваиваются: play → playing, fix → fixing. Окончание -ie меняется на -y: lie → lying.",
          uz: "Ko‘pchilik fe’llarga shunchaki -ing qo‘shiladi: read → reading, play → playing, cook → cooking. Fe’l -e bilan tugasa, e tushib qoladi: dance → dancing, ride → riding, write → writing. Qisqa fe’l bitta unli + bitta undosh bilan tugasa, undosh ikkilanadi: swim → swimming, run → running, shop → shopping, sit → sitting. w, x, y harflari hech qachon ikkilanmaydi: play → playing, fix → fixing. -ie bilan tugasa, -y ga o‘zgaradi: lie → lying.",
        },
        rules: [
          { en: "+ing: read → reading, watch → watching.", ru: "+ing: read → reading, watch → watching.", uz: "+ing: read → reading, watch → watching." },
          { en: "−e +ing: dance → dancing, make → making.", ru: "убираем e +ing: dance → dancing, make → making.", uz: "e ni olib tashlab +ing: dance → dancing, make → making." },
          { en: "double: swim → swimming, run → running, get → getting.", ru: "удвоение: swim → swimming, run → running, get → getting.", uz: "ikkilanish: swim → swimming, run → running, get → getting." },
        ],
        pattern: "read → reading · dance → dancing · swim → swimming",
      },
      {
        t: "explain",
        head: { en: "I like vs I'd like", ru: "I like и I'd like — в чём разница", uz: "I like va I'd like farqi" },
        body: {
          en: "I like swimming = I enjoy it in general, always. I'd like (= I would like) is a polite way to say I want, now or soon: I'd like a cup of tea, please. I'd like to go home. After would like we use to + verb, not -ing. You will use Would you like to…? for invitations in the next lesson. So: Do you like dancing? (in general) ≠ Would you like to dance? (now, an invitation).",
          ru: "I like swimming — мне нравится плавать вообще, всегда. I'd like (= I would like) — вежливое «я хочу» сейчас или скоро: I'd like a cup of tea, please — Мне, пожалуйста, чашку чая. I'd like to go home — Я хотел бы пойти домой. После would like идёт to + глагол, а не -ing. В следующем уроке вы будете приглашать с помощью Would you like to…? Итак: Do you like dancing? (вообще) ≠ Would you like to dance? (сейчас, приглашение).",
          uz: "I like swimming — menga suzish umuman, doim yoqadi. I'd like (= I would like) — hozir yoki yaqinda biror narsani xohlashni muloyim aytish: I'd like a cup of tea, please — Menga bir piyola choy bering, iltimos. I'd like to go home — Uyga ketmoqchi edim. would like dan keyin -ing emas, to + fe’l keladi. Keyingi darsda Would you like to…? bilan taklif qilishni o‘rganasiz. Demak: Do you like dancing? (umuman) ≠ Would you like to dance? (hozir, taklif).",
        },
        rules: [
          { en: "like + -ing = in general: I like cooking.", ru: "like + -ing = вообще: I like cooking.", uz: "like + -ing = umuman: I like cooking." },
          { en: "'d like + noun / to + verb = want now (polite): I'd like some water. I'd like to sit down.", ru: "'d like + существительное / to + глагол = хочу сейчас (вежливо): I'd like some water. I'd like to sit down.", uz: "'d like + ot / to + fe’l = hozir xohlayman (muloyim): I'd like some water. I'd like to sit down." },
        ],
        pattern: "I like + verb-ing (always) · I'd like + to + verb (now)",
      },
      {
        t: "examples",
        items: [
          { en: "I love reading books.", tr: { ru: "Я обожаю читать книги.", uz: "Men kitob o‘qishni juda yaxshi ko‘raman." }, hl: "love reading" },
          {
            en: "My brother likes playing computer games.", tr: { ru: "Мой брат любит играть в компьютерные игры.", uz: "Akam kompyuter o‘yinlarini o‘ynashni yoqtiradi." }, hl: "likes playing",
            note: { en: "-s on likes, not on playing.", ru: "-s у likes, а не у playing.", uz: "-s likes ga qo‘shiladi, playing ga emas." },
          },
          { en: "She enjoys dancing at weddings.", tr: { ru: "Ей нравится танцевать на свадьбах.", uz: "U to‘ylarda raqs tushishni yoqtiradi." }, hl: "enjoys dancing" },
          {
            en: "I don't mind washing the dishes.", tr: { ru: "Я не против помыть посуду.", uz: "Idish yuvishga qarshi emasman." }, hl: "don't mind",
            note: { en: "don't mind = it's OK for me, not good and not bad.", ru: "don't mind = мне нормально, не хорошо и не плохо.", uz: "don't mind = men uchun mayli, yaxshi ham, yomon ham emas." },
          },
          { en: "Timur doesn't like getting up early.", tr: { ru: "Тимур не любит рано вставать.", uz: "Temur erta turishni yoqtirmaydi." }, hl: "doesn't like getting" },
          { en: "I hate cleaning my room.", tr: { ru: "Терпеть не могу убирать свою комнату.", uz: "Men xonamni yig‘ishtirishni yomon ko‘raman." }, hl: "hate cleaning" },
          { en: "Do you like swimming? — Yes, I do.", tr: { ru: "Ты любишь плавать? — Да.", uz: "Suzishni yoqtirasanmi? — Ha." }, hl: "Do you like swimming" },
          { en: "Does Anna enjoy shopping? — No, she doesn't.", tr: { ru: "Анне нравится ходить по магазинам? — Нет.", uz: "Anna xarid qilishni yoqtiradimi? — Yo‘q." }, hl: "shopping" },
          { en: "We love running in the park.", tr: { ru: "Мы обожаем бегать в парке.", uz: "Biz bog‘da yugurishni juda yaxshi ko‘ramiz." }, hl: "running" },
          { en: "My grandmother loves writing letters.", tr: { ru: "Моя бабушка обожает писать письма.", uz: "Buvim xat yozishni juda yaxshi ko‘radi." }, hl: "writing" },
          {
            en: "I like tea, but now I'd like a glass of water.", tr: { ru: "Я люблю чай, но сейчас я бы выпил стакан воды.", uz: "Men choyni yoqtiraman, lekin hozir bir stakan suv ichgim bor." }, hl: "I'd like",
            note: { en: "I'd like = I want now (polite).", ru: "I'd like = хочу сейчас (вежливо).", uz: "I'd like = hozir xohlayman (muloyim)." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "love", ipa: "/lʌv/", pos: "verb", def: { en: "like something very, very much", ru: "очень сильно любить что-то", uz: "biror narsani juda-juda yaxshi ko‘rmoq" }, tr: { ru: "обожать, любить", uz: "juda yaxshi ko‘rmoq" }, ex: "I love dancing.", exTr: { ru: "Я обожаю танцевать.", uz: "Men raqs tushishni juda yaxshi ko‘raman." } },
          { w: "like", ipa: "/laɪk/", pos: "verb", def: { en: "think something is nice", ru: "считать что-то приятным", uz: "biror narsani yoqimli deb bilmoq" }, tr: { ru: "нравиться, любить", uz: "yoqtirmoq" }, ex: "Do you like cooking?", exTr: { ru: "Тебе нравится готовить?", uz: "Ovqat pishirishni yoqtirasanmi?" } },
          { w: "enjoy", ipa: "/ɪnˈdʒɔɪ/", pos: "verb", def: { en: "feel happy when you do something", ru: "получать удовольствие от занятия", uz: "biror ishdan zavq olmoq" }, tr: { ru: "наслаждаться, получать удовольствие", uz: "zavq olmoq" }, ex: "She enjoys reading in bed.", exTr: { ru: "Ей нравится читать в постели.", uz: "U yotib kitob o‘qishdan zavq oladi." } },
          { w: "hate", ipa: "/heɪt/", pos: "verb", def: { en: "not like something at all", ru: "совсем не любить, ненавидеть", uz: "umuman yoqtirmaslik" }, tr: { ru: "ненавидеть, терпеть не могу", uz: "yomon ko‘rmoq" }, ex: "He hates waiting.", exTr: { ru: "Он терпеть не может ждать.", uz: "U kutishni yomon ko‘radi." } },
          { w: "don't mind", ipa: "/dəʊnt ˈmaɪnd/", pos: "phrase", def: { en: "it's OK for me; I don't like or hate it", ru: "мне нормально, я не против", uz: "men uchun mayli, qarshi emasman" }, tr: { ru: "не против", uz: "qarshi emasman" }, ex: "I don't mind walking to school.", exTr: { ru: "Я не против ходить в школу пешком.", uz: "Maktabga piyoda borishga qarshi emasman." } },
          { w: "would like", ipa: "/wʊd ˈlaɪk/", pos: "phrase", def: { en: "a polite way to say want", ru: "вежливый способ сказать «хочу»", uz: "«xohlayman» ni muloyim aytish usuli" }, tr: { ru: "хотел бы", uz: "xohlardim" }, ex: "I'd like a sandwich, please.", exTr: { ru: "Мне, пожалуйста, бутерброд.", uz: "Menga bitta buterbrod bering, iltimos." } },
          { w: "shopping", ipa: "/ˈʃɒp.ɪŋ/", pos: "noun", def: { en: "going to shops to buy things", ru: "поход по магазинам за покупками", uz: "do‘konlarga borib narsa sotib olish" }, tr: { ru: "покупки, шопинг", uz: "xarid qilish" }, ex: "My mum loves shopping at the bazaar.", exTr: { ru: "Моя мама обожает ходить за покупками на базар.", uz: "Onam bozorda xarid qilishni juda yaxshi ko‘radi." } },
          { w: "travelling", ipa: "/ˈtræv.əl.ɪŋ/", pos: "noun", def: { en: "going to other cities and countries", ru: "поездки в другие города и страны", uz: "boshqa shahar va mamlakatlarga borish" }, tr: { ru: "путешествия", uz: "sayohat qilish" }, ex: "We enjoy travelling by train.", exTr: { ru: "Нам нравится путешествовать на поезде.", uz: "Biz poyezdda sayohat qilishni yoqtiramiz." } },
          { w: "fishing", ipa: "/ˈfɪʃ.ɪŋ/", pos: "noun", def: { en: "catching fish as a hobby", ru: "ловля рыбы как хобби", uz: "baliq tutish (mashg‘ulot sifatida)" }, tr: { ru: "рыбалка", uz: "baliq ovi" }, ex: "My uncle goes fishing on Sundays.", exTr: { ru: "Мой дядя ходит на рыбалку по воскресеньям.", uz: "Tog‘am yakshanba kunlari baliq oviga boradi." } },
          { w: "boring", ipa: "/ˈbɔː.rɪŋ/", pos: "adjective", def: { en: "not interesting", ru: "неинтересный, скучный", uz: "qiziq emas, zerikarli" }, tr: { ru: "скучный", uz: "zerikarli" }, ex: "I think this film is boring.", exTr: { ru: "По-моему, этот фильм скучный.", uz: "Menimcha, bu film zerikarli." } },
          { w: "fun", ipa: "/fʌn/", pos: "noun", def: { en: "something that makes you happy and laugh", ru: "то, что приносит радость и веселье", uz: "quvontiradigan, kuldiradigan narsa" }, tr: { ru: "веселье; весело", uz: "qiziqarli, maroqli" }, ex: "Dancing is fun!", exTr: { ru: "Танцевать весело!", uz: "Raqs tushish maroqli!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Tom", voice: "m", text: "Madina, what do you like doing at the weekend?", tr: { ru: "Мадина, что ты любишь делать на выходных?", uz: "Madina, dam olish kunlari nima qilishni yoqtirasan?" } },
          { who: "Madina", voice: "f", text: "I love going to the cinema. And I enjoy cooking with my mum.", tr: { ru: "Обожаю ходить в кино. И мне нравится готовить с мамой.", uz: "Kinoga borishni juda yaxshi ko‘raman. Onam bilan ovqat pishirish ham menga yoqadi." } },
          { who: "Tom", voice: "m", text: "Really? I hate cooking! But I like eating.", tr: { ru: "Правда? А я терпеть не могу готовить! Зато люблю есть.", uz: "Rostdanmi? Men ovqat pishirishni yomon ko‘raman! Lekin yeyishni yoqtiraman." } },
          { who: "Madina", voice: "f", text: "Ha-ha! Do you like dancing?", tr: { ru: "Ха-ха! А танцевать любишь?", uz: "Ha-ha! Raqs tushishni yoqtirasanmi?" } },
          { who: "Tom", voice: "m", text: "No, I don't. I don't mind singing, but dancing is not for me.", tr: { ru: "Нет. Петь — ещё ладно, но танцы — это не моё.", uz: "Yo‘q. Qo‘shiq aytishga qarshi emasman, lekin raqs men uchun emas." } },
          { who: "Madina", voice: "f", text: "Would you like to come to my birthday party on Saturday? There's music and food!", tr: { ru: "Хочешь прийти ко мне на день рождения в субботу? Будет музыка и еда!", uz: "Shanba kuni tug‘ilgan kunimga kelasanmi? Musiqa ham, ovqat ham bo‘ladi!" } },
          { who: "Tom", voice: "m", text: "Food? Yes, I'd love to!", tr: { ru: "Еда? Да, с удовольствием!", uz: "Ovqatmi? Ha, jon deb!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I like swim.", right: "I like swimming.",
            why: { en: "After like / love / hate / enjoy, use the -ing form for activities.", ru: "После like / love / hate / enjoy занятие называем формой на -ing.", uz: "like / love / hate / enjoy dan keyin mashg‘ulot -ing shaklida aytiladi." },
          },
          {
            wrong: "I am like reading.", right: "I like reading.",
            why: { en: "like is a normal verb, so no am. Don't translate «мне нравится» or “menga yoqadi” word for word.", ru: "like — обычный глагол, am не нужен. Не переводите «мне нравится» дословно.", uz: "like — oddiy fe’l, am kerak emas. “Menga yoqadi” ni so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "She like dancing.", right: "She likes dancing.",
            why: { en: "With he / she / it, the first verb takes -s: likes.", ru: "С he / she / it первый глагол получает -s: likes.", uz: "he / she / it bilan birinchi fe’l -s oladi: likes." },
          },
          {
            wrong: "He loves swiming.", right: "He loves swimming.",
            why: { en: "swim ends in vowel + consonant, so double the m: swimming.", ru: "swim оканчивается на гласную + согласную — m удваивается: swimming.", uz: "swim unli + undosh bilan tugaydi — m ikkilanadi: swimming." },
          },
          {
            wrong: "I love danceing.", right: "I love dancing.",
            why: { en: "Drop the final e before -ing: dance → dancing.", ru: "Перед -ing конечное e убирается: dance → dancing.", uz: "-ing dan oldin oxirgi e tushib qoladi: dance → dancing." },
          },
          {
            wrong: "I very like football.", right: "I really like football. / I like football very much.",
            why: { en: "very can't go before like. Say really like or like… very much (at the end).", ru: "very нельзя ставить перед like. Говорите really like или like… very much (в конце).", uz: "very ni like dan oldin qo‘yib bo‘lmaydi. really like yoki like… very much (oxirida) deyiladi." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e1", kind: "mc", instr: CHOOSE,
          prompt: "I love ___.",
          options: ["swim", "swimming", "swims"], answer: 1,
          hint: { en: "love + -ing.", ru: "love + -ing.", uz: "love + -ing." },
          why: { en: "After love we name the activity with -ing: I love swimming.", ru: "После love занятие называем формой на -ing: I love swimming.", uz: "love dan keyin mashg‘ulot -ing bilan aytiladi: I love swimming." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e2", kind: "mc", instr: CHOOSE,
          prompt: "My sister ___ cooking.",
          options: ["like", "likes", "is like"], answer: 1,
          wrong: {
            0: { en: "My sister = she, so the verb needs -s.", ru: "My sister = she, глаголу нужно -s.", uz: "My sister = she, fe’lga -s kerak." },
            2: { en: "No is with like: like is a normal verb.", ru: "С like не нужно is: like — обычный глагол.", uz: "like bilan is kerak emas: like — oddiy fe’l." },
          },
          hint: { en: "she → verb + s.", ru: "she → глагол + s.", uz: "she → fe’l + s." },
          why: { en: "My sister likes cooking. Present Simple, she → likes.", ru: "My sister likes cooking. В Present Simple с she глагол получает -s: likes.", uz: "My sister likes cooking. Present Simple da she bilan fe’l -s oladi: likes." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e3", kind: "match",
          instr: { en: "Match the phrase with its meaning.", ru: "Соедините фразу с её значением.", uz: "Iborani ma’nosi bilan moslang." },
          pairs: [
            { en: "I love it.", m: { en: "It's great for me (++).", ru: "Обожаю (++).", uz: "Juda yaxshi ko‘raman (++)." } },
            { en: "I like it.", m: { en: "It's nice for me (+).", ru: "Мне нравится (+).", uz: "Menga yoqadi (+)." } },
            { en: "I don't mind it.", m: { en: "It's OK, not good and not bad.", ru: "Нормально, я не против.", uz: "Mayli, qarshi emasman." } },
            { en: "I don't like it.", m: { en: "It's not nice for me (−).", ru: "Мне не нравится (−).", uz: "Menga yoqmaydi (−)." } },
            { en: "I hate it.", m: { en: "It's terrible for me (−−).", ru: "Терпеть не могу (−−).", uz: "Yomon ko‘raman (−−)." } },
          ],
          hint: { en: "From ++ to −−.", ru: "От ++ до −−.", uz: "++ dan −− gacha." },
          why: { en: "love ++ · like + · don't mind OK · don't like − · hate −−.", ru: "love ++ · like + · don't mind — нормально · don't like − · hate −−.", uz: "love ++ · like + · don't mind — mayli · don't like − · hate −−." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e4", kind: "fill", instr: FILL_VERB,
          prompt: "I love ___ (dance) at parties.",
          answer: ["dancing"],
          tr: { ru: "Я обожаю танцевать на вечеринках.", uz: "Men bazmlarda raqs tushishni juda yaxshi ko‘raman." },
          hint: { en: "The verb ends in -e.", ru: "Глагол оканчивается на -e.", uz: "Fe’l -e bilan tugaydi." },
          why: { en: "Drop the e and add -ing: dance → dancing.", ru: "Убираем e и добавляем -ing: dance → dancing.", uz: "e ni olib tashlab, -ing qo‘shamiz: dance → dancing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e5", kind: "fill", instr: FILL_VERB,
          prompt: "Tom enjoys ___ (run) in the morning.",
          answer: ["running"],
          tr: { ru: "Тому нравится бегать по утрам.", uz: "Tom ertalab yugurishni yoqtiradi." },
          hint: { en: "Short verb: vowel + consonant at the end.", ru: "Короткий глагол: в конце гласная + согласная.", uz: "Qisqa fe’l: oxirida unli + undosh." },
          why: { en: "Double the n: run → running.", ru: "n удваивается: run → running.", uz: "n ikkilanadi: run → running." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e6", kind: "fill", instr: FILL_VERB,
          prompt: "We like ___ (play) chess in the evening.",
          answer: ["playing"],
          tr: { ru: "Мы любим играть в шахматы по вечерам.", uz: "Biz kechqurun shaxmat o‘ynashni yoqtiramiz." },
          hint: { en: "We never double y.", ru: "y никогда не удваивается.", uz: "y hech qachon ikkilanmaydi." },
          why: { en: "Just add -ing: play → playing.", ru: "Просто добавляем -ing: play → playing.", uz: "Shunchaki -ing qo‘shamiz: play → playing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e7", kind: "fill", instr: FILL_VERB,
          prompt: "My grandfather loves ___ (write) stories for us.",
          answer: ["writing"],
          tr: { ru: "Мой дедушка обожает писать для нас рассказы.", uz: "Bobom biz uchun hikoya yozishni juda yaxshi ko‘radi." },
          hint: { en: "write ends in -e.", ru: "write оканчивается на -e.", uz: "write -e bilan tugaydi." },
          why: { en: "Drop the e: write → writing (one t).", ru: "Убираем e: write → writing (одна t).", uz: "e tushadi: write → writing (bitta t)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e8", kind: "multi",
          instr: { en: "Choose all the correct spellings.", ru: "Выберите все правильные написания.", uz: "Barcha to‘g‘ri yozilgan shakllarni tanlang." },
          prompt: "Which -ing forms are spelt correctly?",
          options: ["swimming", "makeing", "shopping", "sitting", "rideing", "playing"], answer: [0, 2, 3, 5],
          hint: { en: "Check the -e rule and the double-letter rule.", ru: "Проверьте правило с -e и правило удвоения.", uz: "-e qoidasi va ikkilanish qoidasini tekshiring." },
          why: { en: "swimming, shopping, sitting (double letter) and playing are right. make → making, ride → riding: drop the e.", ru: "Верно: swimming, shopping, sitting (удвоение) и playing. make → making, ride → riding — e убирается.", uz: "To‘g‘ri: swimming, shopping, sitting (ikkilanish) va playing. make → making, ride → riding — e tushadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e9", kind: "order", instr: { en: "Put the words in order. One word is extra.", ru: "Расставьте слова по порядку. Одно слово лишнее.", uz: "So‘zlarni tartib bilan joylashtiring. Bitta so‘z ortiqcha." },
          words: ["She", "doesn't", "like", "getting", "up", "early"], extra: ["get"],
          tr: { ru: "Она не любит рано вставать.", uz: "U erta turishni yoqtirmaydi." },
          hint: { en: "like + -ing.", ru: "like + -ing.", uz: "like + -ing." },
          why: { en: "She doesn't like getting up early. “get” is extra: after like we use getting.", ru: "She doesn't like getting up early. get — лишнее: после like нужно getting.", uz: "She doesn't like getting up early. “get” ortiqcha: like dan keyin getting kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e10", kind: "order", instr: ORDER_Q,
          words: ["What", "does", "your", "sister", "enjoy", "doing"],
          tr: { ru: "Чем любит заниматься твоя сестра?", uz: "Singling nima qilishni yoqtiradi?" },
          hint: { en: "What + does + subject + enjoy + doing?", ru: "What + does + подлежащее + enjoy + doing?", uz: "What + does + ega + enjoy + doing?" },
          why: { en: "What does your sister enjoy doing? — does + base verb enjoy (no -s), then doing.", ru: "What does your sister enjoy doing? — does + enjoy без -s, потом doing.", uz: "What does your sister enjoy doing? — does + -s siz enjoy, keyin doing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e11", kind: "fix", instr: FIX,
          sentence: "My father love fishing.", at: 2, answer: ["loves"],
          hint: { en: "My father = he.", ru: "My father = he.", uz: "My father = he." },
          why: { en: "With he the verb takes -s: My father loves fishing.", ru: "С he глагол получает -s: My father loves fishing.", uz: "he bilan fe’l -s oladi: My father loves fishing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e12", kind: "fix", instr: FIX,
          sentence: "I hate clean my room.", at: 2, answer: ["cleaning"],
          hint: { en: "hate + -ing.", ru: "hate + -ing.", uz: "hate + -ing." },
          why: { en: "After hate, the activity takes -ing: I hate cleaning my room.", ru: "После hate занятие — с -ing: I hate cleaning my room.", uz: "hate dan keyin mashg‘ulot -ing bilan: I hate cleaning my room." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e13", kind: "mc", instr: CHOOSE,
          prompt: "You are in a café and you are thirsty. What do you say?",
          options: ["I like a cold drink, please.", "I'd like a cold drink, please.", "I liking a cold drink, please."], answer: 1,
          wrong: { 0: { en: "I like = in general. For what you want now, say I'd like.", ru: "I like — «люблю вообще». О том, что хотите сейчас, говорите I'd like.", uz: "I like — «umuman yoqtiraman». Hozir xohlagan narsa uchun I'd like deyiladi." } },
          hint: { en: "You want it now, politely.", ru: "Вы хотите это сейчас — вежливо.", uz: "Siz buni hozir xohlaysiz — muloyim." },
          why: { en: "I'd like (= I would like) is a polite I want: I'd like a cold drink, please.", ru: "I'd like (= I would like) — вежливое «я хочу»: I'd like a cold drink, please.", uz: "I'd like (= I would like) — muloyim «xohlayman»: I'd like a cold drink, please." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e14", kind: "mc", instr: CHOOSE,
          prompt: "Do you like reading? — ___",
          options: ["Yes, I like.", "Yes, I do.", "Yes, I am."], answer: 1,
          hint: { en: "The question starts with Do.", ru: "Вопрос начинается с Do.", uz: "Savol Do bilan boshlanadi." },
          why: { en: "Short answers repeat do: Yes, I do. / No, I don't.", ru: "В кратком ответе повторяется do: Yes, I do. / No, I don't.", uz: "Qisqa javobda do takrorlanadi: Yes, I do. / No, I don't." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e15", kind: "listen", instr: LISTEN,
          say: "I don't mind cooking, but I hate washing the dishes.",
          prompt: "What does the speaker hate?",
          options: ["cooking", "washing the dishes", "eating"], answer: 1,
          wrong: { 0: { en: "Cooking is OK for the speaker: “I don't mind cooking”.", ru: "Готовить — нормально: «I don't mind cooking».", uz: "Ovqat pishirish — mayli: “I don't mind cooking”." } },
          hint: { en: "Listen for the word after hate.", ru: "Слушайте, что идёт после hate.", uz: "hate dan keyingi so‘zga quloq soling." },
          why: { en: "I hate washing the dishes. Cooking is only “don't mind”.", ru: "I hate washing the dishes — терпеть не может мыть посуду. Готовка — только «не против».", uz: "I hate washing the dishes — idish yuvishni yomon ko‘radi. Ovqat pishirish — faqat «qarshi emas»." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-like-ing-e16", kind: "dict", instr: DICT,
          say: "My brother loves playing computer games.",
          answer: ["My brother loves playing computer games."],
          hint: { en: "Six words. loves with -s, playing with -ing.", ru: "Шесть слов. loves с -s, playing с -ing.", uz: "Oltita so‘z. loves -s bilan, playing -ing bilan." },
          why: { en: "My brother loves playing computer games. — he → loves; love + -ing.", ru: "My brother loves playing computer games. — с he глагол loves; после love — форма на -ing.", uz: "My brother loves playing computer games. — he bilan loves; love dan keyin -ing shakli." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Read B's part aloud. Then do it again and give true answers about yourself.",
          ru: "Прочитайте вслух реплики B. Затем повторите, отвечая правду о себе.",
          uz: "B ning gaplarini ovoz chiqarib o‘qing. Keyin yana bir bor o‘zingiz haqingizda rost javob bering.",
        },
        lines: [
          { who: "A", voice: "f", text: "What do you like doing in your free time?", tr: { ru: "Что ты любишь делать в свободное время?", uz: "Bo‘sh vaqtingda nima qilishni yoqtirasan?" } },
          { who: "B", voice: "m", text: "I love playing football. And you?", tr: { ru: "Обожаю играть в футбол. А ты?", uz: "Futbol o‘ynashni juda yaxshi ko‘raman. Sen-chi?" } },
          { who: "A", voice: "f", text: "I enjoy reading. Do you like reading?", tr: { ru: "Мне нравится читать. А ты любишь читать?", uz: "Men kitob o‘qishni yoqtiraman. Sen o‘qishni yoqtirasanmi?" } },
          { who: "B", voice: "m", text: "No, I don't. I don't mind watching films, but I hate reading.", tr: { ru: "Нет. Фильмы смотреть — ещё ладно, но читать терпеть не могу.", uz: "Yo‘q. Film ko‘rishga qarshi emasman, lekin kitob o‘qishni yomon ko‘raman." } },
          { who: "A", voice: "f", text: "Would you like to watch a film on Friday?", tr: { ru: "Хочешь посмотреть фильм в пятницу?", uz: "Juma kuni film ko‘rishni xohlaysanmi?" } },
          { who: "B", voice: "m", text: "Yes, I'd love to!", tr: { ru: "Да, с удовольствием!", uz: "Ha, jon deb!" } },
        ],
      },
      {
        t: "write", min: 30,
        prompt: {
          en: "Write about your likes and dislikes. Use love, like, don't mind, don't like and hate, each with an -ing verb. Add a reason or a detail to two sentences.",
          ru: "Напишите о том, что вам нравится и не нравится. Используйте love, like, don't mind, don't like и hate — каждый с глаголом на -ing. В двух предложениях добавьте причину или подробность.",
          uz: "Nimalarni yoqtirishingiz va yoqtirmasligingiz haqida yozing. love, like, don't mind, don't like va hate ni har birini -ing li fe’l bilan ishlating. Ikkita gapga sabab yoki tafsilot qo‘shing.",
        },
        tips: [
          { en: "Check your spelling: dancing, swimming, playing.", ru: "Проверьте написание: dancing, swimming, playing.", uz: "Yozilishni tekshiring: dancing, swimming, playing." },
          { en: "With he / she: likes, loves, hates, doesn't like.", ru: "С he / she: likes, loves, hates, doesn't like.", uz: "he / she bilan: likes, loves, hates, doesn't like." },
        ],
        model: "I love playing football with my friends. I also like reading books in the evening. I don't mind cooking, and I sometimes make dinner for my family. I don't like getting up early. I hate cleaning my room!",
        modelTr: {
          ru: "Я обожаю играть в футбол с друзьями. Ещё я люблю читать книги по вечерам. Я не против готовить и иногда делаю ужин для семьи. Я не люблю рано вставать. А убирать свою комнату терпеть не могу!",
          uz: "Men do‘stlarim bilan futbol o‘ynashni juda yaxshi ko‘raman. Kechqurun kitob o‘qishni ham yoqtiraman. Ovqat pishirishga qarshi emasman, ba’zan oilam uchun kechki ovqat tayyorlayman. Erta turishni yoqtirmayman. Xonamni yig‘ishtirishni esa yomon ko‘raman!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-like-ing-q1", kind: "mc", instr: CHOOSE,
        prompt: "He ___ swimming in the sea.",
        options: ["enjoy", "enjoys", "enjoying"], answer: 1,
        hint: { en: "he → -s on the first verb.", ru: "he → -s у первого глагола.", uz: "he → birinchi fe’lga -s." },
        why: { en: "He enjoys swimming: -s on enjoy, -ing on swim.", ru: "He enjoys swimming: -s у enjoy, -ing у swim.", uz: "He enjoys swimming: enjoy ga -s, swim ga -ing." },
      },
      {
        id: "a1-like-ing-q2", kind: "fill", instr: FILL_VERB,
        prompt: "They love ___ (ride) their bikes in the park.",
        answer: ["riding"],
        tr: { ru: "Они обожают кататься на велосипедах в парке.", uz: "Ular bog‘da velosiped haydashni juda yaxshi ko‘rishadi." },
        hint: { en: "ride ends in -e.", ru: "ride оканчивается на -e.", uz: "ride -e bilan tugaydi." },
        why: { en: "Drop the e: ride → riding.", ru: "Убираем e: ride → riding.", uz: "e tushadi: ride → riding." },
      },
      {
        id: "a1-like-ing-q3", kind: "fix", instr: FIX,
        sentence: "I like shoping with my mum.", at: 2, answer: ["shopping"],
        hint: { en: "shop: vowel + consonant at the end.", ru: "shop: в конце гласная + согласная.", uz: "shop: oxirida unli + undosh." },
        why: { en: "Double the p: shop → shopping.", ru: "p удваивается: shop → shopping.", uz: "p ikkilanadi: shop → shopping." },
      },
      {
        id: "a1-like-ing-q4", kind: "order", instr: { en: "Put the words in order. One word is extra.", ru: "Расставьте слова по порядку. Одно слово лишнее.", uz: "So‘zlarni tartib bilan joylashtiring. Bitta so‘z ortiqcha." },
        words: ["My", "mother", "doesn't", "like", "cooking"], extra: ["likes"],
        tr: { ru: "Моя мама не любит готовить.", uz: "Onam ovqat pishirishni yoqtirmaydi." },
        hint: { en: "After doesn't, the verb has no -s.", ru: "После doesn't глагол без -s.", uz: "doesn't dan keyin fe’l -s siz." },
        why: { en: "My mother doesn't like cooking. “likes” is extra: doesn't + like.", ru: "My mother doesn't like cooking. likes — лишнее: doesn't + like.", uz: "My mother doesn't like cooking. “likes” ortiqcha: doesn't + like." },
      },
      {
        id: "a1-like-ing-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence means “It's OK for me”?",
        options: ["I hate ironing.", "I don't mind ironing.", "I love ironing."], answer: 1,
        hint: { en: "Not good, not bad.", ru: "Ни хорошо, ни плохо.", uz: "Yaxshi ham emas, yomon ham emas." },
        why: { en: "don't mind = it's OK, I'm not against it.", ru: "don't mind = нормально, я не против.", uz: "don't mind = mayli, qarshi emasman." },
      },
    ],
  },
  {
    id: "a1-invite", level: "a1", unit: "a1-u9", title: "Invitations: yes and no",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to invite a friend with Would you like to…?, Do you want to…? and Let's…, accept an invitation, and say no politely with a reason.",
      ru: "Вы научитесь приглашать друга с помощью Would you like to…?, Do you want to…? и Let's…, принимать приглашение и вежливо отказываться, называя причину.",
      uz: "Siz do‘stingizni Would you like to…?, Do you want to…? va Let's… yordamida taklif qilishni, taklifni qabul qilishni va sababini aytib muloyim rad etishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to invite", ru: "Как пригласить", uz: "Qanday taklif qilish kerak" },
        body: {
          en: "Would you like to + verb? is the most polite invitation: Would you like to come to my party? Do you want to + verb? is friendly and informal, for friends: Do you want to play football? Let's + verb is a suggestion for you and me together: Let's go to the cinema! After Let's there is NO to. How about + -ing? also makes a suggestion: How about going swimming? Then add the details: when, where and what time.",
          ru: "Would you like to + глагол? — самое вежливое приглашение: Would you like to come to my party? — Не хочешь прийти ко мне на вечеринку? Do you want to + глагол? — дружеское, неформальное, для друзей: Do you want to play football? Let's + глагол — предложение сделать что-то вместе (давай…): Let's go to the cinema! После Let's НЕТ to. How about + -ing? — тоже предложение («как насчёт…?»): How about going swimming? Потом уточните детали: когда, где и во сколько.",
          uz: "Would you like to + fe’l? — eng muloyim taklif: Would you like to come to my party? — Bazmimga kelishni xohlaysizmi? Do you want to + fe’l? — do‘stona, norasmiy, do‘stlar uchun: Do you want to play football? Let's + fe’l — birga biror ish qilishni taklif qilish («keling…, qani…»): Let's go to the cinema! Let's dan keyin to KELMAYDI. How about + -ing? ham taklif («…sak-chi?»): How about going swimming? Keyin tafsilotlarni qo‘shing: qachon, qayerda va soat nechada.",
        },
        rules: [
          { en: "Would you like to + verb? — polite: Would you like to have dinner with us?", ru: "Would you like to + глагол? — вежливо: Would you like to have dinner with us?", uz: "Would you like to + fe’l? — muloyim: Would you like to have dinner with us?" },
          { en: "Do you want to + verb? — friendly: Do you want to watch a film?", ru: "Do you want to + глагол? — по-дружески: Do you want to watch a film?", uz: "Do you want to + fe’l? — do‘stona: Do you want to watch a film?" },
          { en: "Let's + verb (no to): Let's meet at six. · How about + -ing?: How about playing chess?", ru: "Let's + глагол (без to): Let's meet at six. · How about + -ing?: How about playing chess?", uz: "Let's + fe’l (to siz): Let's meet at six. · How about + -ing?: How about playing chess?" },
        ],
        pattern: "Would you like to + verb? · Do you want to + verb? · Let's + verb!",
      },
      {
        t: "explain",
        head: { en: "Saying yes and saying no politely", ru: "Как согласиться и как вежливо отказаться", uz: "Qanday rozi bo‘lish va muloyim rad etish" },
        body: {
          en: "To say yes: I'd love to! / Yes, please. / That's a great idea! / Sure! / OK, why not? To say no, never just say “No.” — it sounds rude. Use three steps: 1) sorry or thanks, 2) a reason, 3) another idea. For example: Sorry, I can't. I'm busy on Saturday. How about Sunday? or I'd love to, but I have an English lesson. Maybe next time. Remember: I'd love to — with to at the end.",
          ru: "Чтобы согласиться: I'd love to! (С удовольствием!) / Yes, please. / That's a great idea! (Отличная идея!) / Sure! (Конечно!) / OK, why not? (Почему бы и нет?). Чтобы отказаться, никогда не говорите просто «No.» — это звучит грубо. Используйте три шага: 1) извинение или благодарность, 2) причина, 3) другое предложение. Например: Sorry, I can't. I'm busy on Saturday. How about Sunday? или I'd love to, but I have an English lesson. Maybe next time (Может, в другой раз). Запомните: I'd love to — с to в конце.",
          uz: "Rozi bo‘lish uchun: I'd love to! (Jon deb!) / Yes, please. / That's a great idea! (Zo‘r fikr!) / Sure! (Albatta!) / OK, why not? (Nega endi yo‘q?). Rad etishda hech qachon faqat “No.” demang — bu qo‘pol eshitiladi. Uch qadamdan foydalaning: 1) uzr yoki rahmat, 2) sabab, 3) boshqa taklif. Masalan: Sorry, I can't. I'm busy on Saturday. How about Sunday? yoki I'd love to, but I have an English lesson. Maybe next time (Balki keyingi safar). Esda tuting: I'd love to — oxirida to bilan.",
        },
        rules: [
          { en: "Yes: I'd love to! · That's a great idea! · Sure!", ru: "Да: I'd love to! · That's a great idea! · Sure!", uz: "Ha: I'd love to! · That's a great idea! · Sure!" },
          { en: "No: Sorry / Thanks + reason + new idea: Thanks, but I'm busy. How about Friday?", ru: "Нет: Sorry / Thanks + причина + новое предложение: Thanks, but I'm busy. How about Friday?", uz: "Yo‘q: Sorry / Thanks + sabab + yangi taklif: Thanks, but I'm busy. How about Friday?" },
          { en: "Days take on: on Saturday, on Sunday evening.", ru: "С днями недели — on: on Saturday, on Sunday evening.", uz: "Hafta kunlari bilan on: on Saturday, on Sunday evening." },
        ],
        pattern: "Sorry / Thanks + reason + How about…?",
      },
      {
        t: "examples",
        items: [
          { en: "Would you like to come to my birthday party?", tr: { ru: "Не хочешь прийти ко мне на день рождения?", uz: "Tug‘ilgan kunimga kelishni xohlaysanmi?" }, hl: "Would you like to" },
          { en: "Do you want to play football after school?", tr: { ru: "Хочешь поиграть в футбол после школы?", uz: "Maktabdan keyin futbol o‘ynashni xohlaysanmi?" }, hl: "Do you want to" },
          {
            en: "Let's go to the cinema on Saturday!", tr: { ru: "Давай сходим в кино в субботу!", uz: "Shanba kuni kinoga boraylik!" }, hl: "Let's go",
            note: { en: "Let's = let us. No to after it.", ru: "Let's = let us. После него нет to.", uz: "Let's = let us. Undan keyin to kelmaydi." },
          },
          { en: "How about going swimming on Sunday?", tr: { ru: "Как насчёт того, чтобы пойти поплавать в воскресенье?", uz: "Yakshanba kuni suzgani borsak-chi?" }, hl: "How about going" },
          { en: "I'd love to! Thank you.", tr: { ru: "С удовольствием! Спасибо.", uz: "Jon deb! Rahmat." }, hl: "I'd love to" },
          { en: "That's a great idea!", tr: { ru: "Отличная идея!", uz: "Zo‘r fikr!" }, hl: "great idea" },
          {
            en: "Sorry, I can't. I'm busy on Friday.", tr: { ru: "Извини, не могу. В пятницу я занят.", uz: "Kechirasan, kela olmayman. Juma kuni bandman." }, hl: "Sorry, I can't",
            note: { en: "Sorry + a reason = a polite no.", ru: "Извинение + причина = вежливый отказ.", uz: "Uzr + sabab = muloyim rad javobi." },
          },
          { en: "I'd love to, but I have English lessons on Sunday.", tr: { ru: "Я бы с радостью, но в воскресенье у меня английский.", uz: "Jon derdim, lekin yakshanba kuni ingliz tili darsim bor." }, hl: "I'd love to, but" },
          { en: "Thanks for the invitation. Maybe next time.", tr: { ru: "Спасибо за приглашение. Может, в другой раз.", uz: "Taklif uchun rahmat. Balki keyingi safar." }, hl: "Maybe next time" },
          { en: "Great! Let's meet at the park at five.", tr: { ru: "Отлично! Давай встретимся в парке в пять.", uz: "Zo‘r! Soat beshda bog‘da uchrashaylik." }, hl: "Let's meet" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "invite", ipa: "/ɪnˈvaɪt/", pos: "verb", def: { en: "ask someone to come to a party, a dinner or another event", ru: "позвать кого-то на праздник, ужин или другое событие", uz: "kimnidir bazm, ziyofat yoki boshqa tadbirga chaqirmoq" }, tr: { ru: "приглашать", uz: "taklif qilmoq" }, ex: "I want to invite all my classmates.", exTr: { ru: "Я хочу пригласить всех одноклассников.", uz: "Men barcha sinfdoshlarimni taklif qilmoqchiman." } },
          { w: "invitation", ipa: "/ˌɪn.vɪˈteɪ.ʃən/", pos: "noun", def: { en: "words or a card that invite you somewhere", ru: "слова или открытка, которыми приглашают", uz: "qayergadir chaqiradigan so‘zlar yoki taklifnoma" }, tr: { ru: "приглашение", uz: "taklif, taklifnoma" }, ex: "Thank you for the invitation!", exTr: { ru: "Спасибо за приглашение!", uz: "Taklif uchun rahmat!" } },
          { w: "party", ipa: "/ˈpɑː.ti/", pos: "noun", def: { en: "a meeting of friends with food, music and fun", ru: "встреча друзей с едой, музыкой и весельем", uz: "ovqat, musiqa va xursandchilik bilan do‘stlar yig‘ini" }, tr: { ru: "вечеринка, праздник", uz: "bazm, ziyofat" }, ex: "Her birthday party is on Friday.", exTr: { ru: "Её день рождения в пятницу.", uz: "Uning tug‘ilgan kun bazmi juma kuni." } },
          { w: "busy", ipa: "/ˈbɪz.i/", pos: "adjective", def: { en: "with a lot to do; with no free time", ru: "с большим количеством дел; без свободного времени", uz: "ishi ko‘p; bo‘sh vaqti yo‘q" }, tr: { ru: "занятый", uz: "band" }, ex: "I'm busy on Monday.", exTr: { ru: "В понедельник я занят.", uz: "Dushanba kuni bandman." } },
          { w: "free", ipa: "/friː/", pos: "adjective", def: { en: "not busy; with time to do something", ru: "не занятый; есть время", uz: "band emas; vaqti bor" }, tr: { ru: "свободный", uz: "bo‘sh" }, ex: "Are you free on Saturday?", exTr: { ru: "Ты свободен в субботу?", uz: "Shanba kuni bo‘shmisan?" } },
          { w: "idea", ipa: "/aɪˈdɪə/", pos: "noun", def: { en: "a plan or a thought about what to do", ru: "мысль или план, что сделать", uz: "nima qilish haqidagi fikr yoki reja" }, tr: { ru: "идея", uz: "fikr, g‘oya" }, ex: "That's a good idea!", exTr: { ru: "Хорошая идея!", uz: "Yaxshi fikr!" } },
          { w: "sorry", ipa: "/ˈsɒr.i/", pos: "adjective", def: { en: "a word to say you feel bad about something", ru: "слово, чтобы извиниться", uz: "uzr so‘rash uchun so‘z" }, tr: { ru: "извини(те)", uz: "kechirasiz, uzr" }, ex: "Sorry, I can't come.", exTr: { ru: "Извини, я не могу прийти.", uz: "Kechirasan, kela olmayman." } },
          { w: "maybe", ipa: "/ˈmeɪ.bi/", pos: "adverb", def: { en: "it is possible, but not sure", ru: "возможно, но не точно", uz: "ehtimol, lekin aniq emas" }, tr: { ru: "может быть", uz: "balki" }, ex: "Maybe next week.", exTr: { ru: "Может быть, на следующей неделе.", uz: "Balki keyingi hafta." } },
          { w: "meet", ipa: "/miːt/", pos: "verb", def: { en: "come to the same place as another person", ru: "прийти в одно место с другим человеком", uz: "boshqa odam bilan bir joyga kelmoq" }, tr: { ru: "встречаться", uz: "uchrashmoq" }, ex: "Let's meet at the bus stop.", exTr: { ru: "Давай встретимся на остановке.", uz: "Avtobus bekatida uchrashaylik." } },
          { w: "cinema", ipa: "/ˈsɪn.ə.mə/", pos: "noun", def: { en: "a place where you watch films on a big screen", ru: "место, где смотрят фильмы на большом экране", uz: "katta ekranda film ko‘riladigan joy" }, tr: { ru: "кинотеатр, кино", uz: "kinoteatr, kino" }, ex: "The cinema is near my house.", exTr: { ru: "Кинотеатр рядом с моим домом.", uz: "Kinoteatr uyimga yaqin." } },
          { w: "join", ipa: "/dʒɔɪn/", pos: "verb", def: { en: "come and do something with other people", ru: "присоединиться к другим людям", uz: "boshqalarga qo‘shilmoq" }, tr: { ru: "присоединяться", uz: "qo‘shilmoq" }, ex: "Would you like to join us?", exTr: { ru: "Хочешь присоединиться к нам?", uz: "Bizga qo‘shilishni xohlaysanmi?" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Hi, Anna! Are you free on Saturday?", tr: { ru: "Привет, Анна! Ты свободна в субботу?", uz: "Salom, Anna! Shanba kuni bo‘shmisan?" } },
          { who: "Anna", voice: "f2", text: "Hmm, in the morning I have a piano lesson. Why?", tr: { ru: "Хм, утром у меня урок фортепиано. А что?", uz: "Hmm, ertalab pianino darsim bor. Nima edi?" } },
          { who: "Dilnoza", voice: "f", text: "Would you like to go to the cinema in the afternoon?", tr: { ru: "Хочешь сходить в кино днём?", uz: "Tushdan keyin kinoga borishni xohlaysanmi?" } },
          { who: "Anna", voice: "f2", text: "I'd love to! What film?", tr: { ru: "С удовольствием! Какой фильм?", uz: "Jon deb! Qaysi film?" } },
          { who: "Dilnoza", voice: "f", text: "A new cartoon. It starts at four o'clock.", tr: { ru: "Новый мультфильм. Он начинается в четыре часа.", uz: "Yangi multfilm. U soat to‘rtda boshlanadi." } },
          { who: "Anna", voice: "f2", text: "Great. Do you want to invite Olga too?", tr: { ru: "Отлично. Хочешь позвать и Ольгу?", uz: "Zo‘r. Olgani ham taklif qilamizmi?" } },
          { who: "Dilnoza", voice: "f", text: "Good idea, but she can't come. She has a family dinner.", tr: { ru: "Хорошая идея, но она не может. У неё семейный ужин.", uz: "Yaxshi fikr, lekin u kela olmaydi. Uning oilaviy ziyofati bor." } },
          { who: "Anna", voice: "f2", text: "What a pity! OK, let's meet at the cinema at half past three.", tr: { ru: "Жаль! Ладно, давай встретимся у кинотеатра в половине четвёртого.", uz: "Afsus! Mayli, soat uch yarimda kinoteatr oldida uchrashaylik." } },
          { who: "Dilnoza", voice: "f", text: "Perfect. See you on Saturday!", tr: { ru: "Отлично. Увидимся в субботу!", uz: "Ajoyib. Shanba kuni ko‘rishamiz!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Would you like come to my party?", right: "Would you like to come to my party?",
            why: { en: "would like needs to before the verb.", ru: "После would like перед глаголом нужно to.", uz: "would like dan keyin fe’ldan oldin to kerak." },
          },
          {
            wrong: "Let's to go to the park!", right: "Let's go to the park!",
            why: { en: "After Let's we use the verb with no to.", ru: "После Let's глагол идёт без to.", uz: "Let's dan keyin fe’l to siz keladi." },
          },
          {
            wrong: "Yes, I'd love.", right: "Yes, I'd love to.",
            why: { en: "Keep the to at the end: I'd love to (= I'd love to come).", ru: "to в конце обязательно: I'd love to (= I'd love to come).", uz: "Oxiridagi to tushib qolmaydi: I'd love to (= I'd love to come)." },
          },
          {
            wrong: "Do you want go swimming?", right: "Do you want to go swimming?",
            why: { en: "want + to + verb: want to go.", ru: "want + to + глагол: want to go.", uz: "want + to + fe’l: want to go." },
          },
          {
            wrong: "No.", right: "Sorry, I can't. I'm busy.",
            why: { en: "Just “No.” sounds rude in English. Say sorry and give a reason.", ru: "Просто «No.» звучит по-английски грубо. Извинитесь и назовите причину.", uz: "Faqat “No.” ingliz tilida qo‘pol eshitiladi. Uzr so‘rang va sababini ayting." },
          },
          {
            wrong: "I'm busy in Saturday.", right: "I'm busy on Saturday.",
            why: { en: "Days take on, not in: on Saturday.", ru: "С днями недели — on, а не in: on Saturday.", uz: "Hafta kunlari bilan in emas, on: on Saturday." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e1", kind: "mc", instr: CHOOSE,
          prompt: "___ you like to come to my party?",
          options: ["Would", "Do", "Are"], answer: 0,
          wrong: { 1: { en: "Do you like…? asks about things in general, not an invitation.", ru: "Do you like…? — вопрос о том, что нравится вообще, а не приглашение.", uz: "Do you like…? — umuman yoqtirish haqidagi savol, taklif emas." } },
          hint: { en: "A polite invitation.", ru: "Вежливое приглашение.", uz: "Muloyim taklif." },
          why: { en: "Would you like to…? is a polite invitation.", ru: "Would you like to…? — вежливое приглашение.", uz: "Would you like to…? — muloyim taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e2", kind: "mc", instr: CHOOSE,
          prompt: "Let's ___ football in the park!",
          options: ["to play", "play", "playing"], answer: 1,
          hint: { en: "Let's + verb, no to.", ru: "Let's + глагол, без to.", uz: "Let's + fe’l, to siz." },
          why: { en: "Let's play football in the park!", ru: "Let's play football in the park! — после Let's нет to.", uz: "Let's play football in the park! — Let's dan keyin to yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e3", kind: "fill",
          instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Do you want ___ go swimming on Sunday?",
          answer: ["to"],
          tr: { ru: "Хочешь пойти поплавать в воскресенье?", uz: "Yakshanba kuni suzgani borishni xohlaysanmi?" },
          hint: { en: "want + ? + verb.", ru: "want + ? + глагол.", uz: "want + ? + fe’l." },
          why: { en: "want to + verb: Do you want to go swimming?", ru: "want to + глагол: Do you want to go swimming?", uz: "want to + fe’l: Do you want to go swimming?" },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which answer says YES?",
          options: ["Sorry, I'm busy.", "I'd love to!", "Maybe next time."], answer: 1,
          hint: { en: "Which one is happy to come?", ru: "Кто с радостью соглашается?", uz: "Qaysi biri xursand bo‘lib rozi bo‘lyapti?" },
          why: { en: "I'd love to! = Yes, with pleasure. The other two say no.", ru: "I'd love to! = Да, с удовольствием. Два других ответа — отказ.", uz: "I'd love to! = Ha, jon deb. Qolgan ikkitasi — rad javobi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e5", kind: "multi",
          instr: { en: "Choose all the polite ways to say no.", ru: "Выберите все вежливые способы отказаться.", uz: "Rad etishning barcha muloyim usullarini tanlang." },
          prompt: "Your friend invites you, but you can't go. What can you say?",
          options: ["Sorry, I can't. I'm busy.", "No.", "I'd love to, but I have a lesson.", "Thanks, but maybe next time.", "That's a great idea!"], answer: [0, 2, 3],
          hint: { en: "Polite = sorry / thanks + a reason or another time.", ru: "Вежливо = извинение / спасибо + причина или другое время.", uz: "Muloyim = uzr / rahmat + sabab yoki boshqa vaqt." },
          why: { en: "Sorry, I can't…, I'd love to, but…, and Thanks, but maybe next time are polite. “No.” alone is rude, and “That's a great idea!” says yes.", ru: "Вежливо: Sorry, I can't…, I'd love to, but… и Thanks, but maybe next time. Просто «No.» — грубо, а «That's a great idea!» — это согласие.", uz: "Muloyim: Sorry, I can't…, I'd love to, but… va Thanks, but maybe next time. Faqat “No.” — qo‘pol, “That's a great idea!” esa — rozilik." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e6", kind: "match",
          instr: { en: "Match the phrase with what it does.", ru: "Соедините фразу с её значением.", uz: "Iborani uning vazifasi bilan moslang." },
          pairs: [
            { en: "I'd love to!", m: { en: "Yes, happily.", ru: "Да, с радостью.", uz: "Ha, jon deb." } },
            { en: "Sorry, I can't.", m: { en: "A polite no.", ru: "Вежливый отказ.", uz: "Muloyim rad javobi." } },
            { en: "Let's go!", m: { en: "An idea for us both.", ru: "Предложение сделать что-то вместе.", uz: "Birga biror ish qilish taklifi." } },
            { en: "Maybe next time.", m: { en: "Not now, but another day.", ru: "Не сейчас, а в другой раз.", uz: "Hozir emas, boshqa safar." } },
            { en: "I'm busy.", m: { en: "I have no free time.", ru: "У меня нет свободного времени.", uz: "Bo‘sh vaqtim yo‘q." } },
          ],
          hint: { en: "Think about yes, no and suggestions.", ru: "Подумайте: согласие, отказ или предложение.", uz: "O‘ylang: rozilik, rad etish yoki taklif." },
          why: { en: "I'd love to = yes; Sorry, I can't = polite no; Let's = suggestion; Maybe next time = another day; I'm busy = no free time.", ru: "I'd love to — да; Sorry, I can't — вежливое «нет»; Let's — предложение; Maybe next time — в другой раз; I'm busy — нет времени.", uz: "I'd love to — ha; Sorry, I can't — muloyim «yo‘q»; Let's — taklif; Maybe next time — boshqa safar; I'm busy — vaqtim yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e7", kind: "order", instr: ORDER_Q,
          words: ["What", "time", "do", "you", "want", "to", "meet"],
          tr: { ru: "Во сколько ты хочешь встретиться?", uz: "Soat nechada uchrashishni xohlaysan?" },
          hint: { en: "What time + do + you + want to + verb?", ru: "What time + do + you + want to + глагол?", uz: "What time + do + you + want to + fe’l?" },
          why: { en: "What time do you want to meet? — a Present Simple question with want to.", ru: "What time do you want to meet? — вопрос в Present Simple с want to.", uz: "What time do you want to meet? — want to bilan Present Simple so‘roq gapi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e8", kind: "order", instr: { en: "Put the words in order. One word is extra.", ru: "Расставьте слова по порядку. Одно слово лишнее.", uz: "So‘zlarni tartib bilan joylashtiring. Bitta so‘z ortiqcha." },
          words: ["Let's", "meet", "in", "front", "of", "the", "cinema"], extra: ["to"],
          tr: { ru: "Давай встретимся перед кинотеатром.", uz: "Kinoteatr oldida uchrashaylik." },
          hint: { en: "Let's + verb — no to.", ru: "Let's + глагол — без to.", uz: "Let's + fe’l — to siz." },
          why: { en: "Let's meet in front of the cinema. “to” is extra after Let's.", ru: "Let's meet in front of the cinema. to после Let's лишнее.", uz: "Let's meet in front of the cinema. Let's dan keyin to ortiqcha." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e9", kind: "fix", instr: FIX,
          sentence: "Let's goes to the park.", at: 1, answer: ["go"],
          hint: { en: "Let's + base verb.", ru: "Let's + начальная форма глагола.", uz: "Let's + fe’lning oddiy shakli." },
          why: { en: "After Let's we use the base verb: Let's go to the park.", ru: "После Let's — начальная форма: Let's go to the park.", uz: "Let's dan keyin oddiy shakl: Let's go to the park." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e10", kind: "fix", instr: FIX,
          sentence: "I'm busy in Saturday.", at: 2, answer: ["on"],
          hint: { en: "Which preposition goes with days?", ru: "Какой предлог нужен с днями недели?", uz: "Hafta kunlari bilan qaysi predlog keladi?" },
          why: { en: "Days take on: I'm busy on Saturday.", ru: "С днями недели — on: I'm busy on Saturday.", uz: "Hafta kunlari bilan on: I'm busy on Saturday." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e11", kind: "fill",
          instr: { en: "Write one word.", ru: "Напишите одно слово.", uz: "Bitta so‘z yozing." },
          prompt: "Thanks for the invitation! I'd love ___!",
          answer: ["to"],
          tr: { ru: "Спасибо за приглашение! С удовольствием!", uz: "Taklif uchun rahmat! Jon deb!" },
          hint: { en: "Don't forget the little word at the end.", ru: "Не забудьте маленькое слово в конце.", uz: "Oxiridagi kichik so‘zni unutmang." },
          why: { en: "The full answer is I'd love to (come). We keep to.", ru: "Полный ответ — I'd love to (come). to сохраняется.", uz: "To‘liq javob — I'd love to (come). to saqlanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e12", kind: "listen", instr: LISTEN,
          say: "Would you like to play chess tomorrow? — Sorry, I can't. I have a football match.",
          prompt: "Why can't the second person play chess?",
          options: ["He is ill.", "He has a football match.", "He doesn't like chess."], answer: 1,
          hint: { en: "Listen for the reason after Sorry, I can't.", ru: "Слушайте причину после Sorry, I can't.", uz: "Sorry, I can't dan keyingi sababga quloq soling." },
          why: { en: "He says: I have a football match.", ru: "Он говорит: I have a football match — у него футбольный матч.", uz: "U aytadi: I have a football match — uning futbol o‘yini bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e13", kind: "listen", instr: LISTEN,
          say: "Let's go swimming on Sunday! — That's a great idea! What time? — At ten o'clock.",
          prompt: "When do they go swimming?",
          options: ["on Saturday at ten", "on Sunday at ten", "on Sunday at two"], answer: 1,
          wrong: { 2: { en: "Listen again for the time: ten o'clock.", ru: "Послушайте время ещё раз: ten o'clock.", uz: "Vaqtni yana tinglang: ten o'clock." } },
          hint: { en: "Listen for the day and the time.", ru: "Слушайте день и время.", uz: "Kun va vaqtga quloq soling." },
          why: { en: "on Sunday … At ten o'clock.", ru: "В воскресенье (on Sunday) в десять (at ten o'clock).", uz: "Yakshanba kuni (on Sunday) soat o‘nda (at ten o'clock)." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e14", kind: "mc",
          instr: { en: "Read the dialogue again and choose the correct answer.", ru: "Перечитайте диалог и выберите правильный ответ.", uz: "Dialogni qayta o‘qing va to‘g‘ri javobni tanlang." },
          prompt: "Why can't Olga come to the cinema?",
          options: ["She has a piano lesson.", "She has a family dinner.", "She doesn't like cartoons."], answer: 1,
          wrong: { 0: { en: "The piano lesson is Anna's, in the morning.", ru: "Урок фортепиано — у Анны, утром.", uz: "Pianino darsi — Annaniki, ertalab." } },
          hint: { en: "Find Olga's name in the dialogue.", ru: "Найдите имя Ольги в диалоге.", uz: "Dialogda Olganing ismini toping." },
          why: { en: "Dilnoza says: She has a family dinner.", ru: "Дильноза говорит: She has a family dinner — у неё семейный ужин.", uz: "Dilnoza aytadi: She has a family dinner — uning oilaviy ziyofati bor." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-invite-e15", kind: "dict", instr: DICT,
          say: "I'd love to, but I'm busy.",
          answer: ["I'd love to, but I'm busy.", "I would love to, but I am busy.", "I would love to, but I'm busy.", "I'd love to, but I am busy."],
          hint: { en: "Six words with two short forms: I'd and I'm.", ru: "Шесть слов, две краткие формы: I'd и I'm.", uz: "Oltita so‘z, ikkita qisqa shakl: I'd va I'm." },
          why: { en: "I'd love to, but I'm busy. — a polite no with a reason.", ru: "I'd love to, but I'm busy. — вежливый отказ с причиной.", uz: "I'd love to, but I'm busy. — sababli muloyim rad javobi." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are B. Say no politely to the first invitation, then accept the second one. Read B's lines aloud.",
          ru: "Ролевая игра: вы — B. Вежливо откажитесь от первого приглашения, а второе примите. Читайте реплики B вслух.",
          uz: "Rolli o‘yin: siz — B. Birinchi taklifni muloyim rad eting, ikkinchisini qabul qiling. B ning gaplarini ovoz chiqarib o‘qing.",
        },
        lines: [
          { who: "A", voice: "m", text: "Hi! Do you want to play football on Saturday?", tr: { ru: "Привет! Хочешь поиграть в футбол в субботу?", uz: "Salom! Shanba kuni futbol o‘ynashni xohlaysanmi?" } },
          { who: "B", voice: "f", text: "Sorry, I can't. I'm busy on Saturday. I have a family dinner.", tr: { ru: "Извини, не могу. В субботу я занята. У меня семейный ужин.", uz: "Kechirasan, kela olmayman. Shanba kuni bandman. Oilaviy ziyofatimiz bor." } },
          { who: "A", voice: "m", text: "Oh, OK. How about Sunday?", tr: { ru: "А, ладно. А как насчёт воскресенья?", uz: "Ha, mayli. Yakshanba-chi?" } },
          { who: "B", voice: "f", text: "Sunday is great. I'd love to! What time?", tr: { ru: "Воскресенье — отлично. С удовольствием! Во сколько?", uz: "Yakshanba zo‘r. Jon deb! Soat nechada?" } },
          { who: "A", voice: "m", text: "Let's meet at the park at ten.", tr: { ru: "Давай встретимся в парке в десять.", uz: "Soat o‘nda bog‘da uchrashaylik." } },
          { who: "B", voice: "f", text: "Perfect. See you on Sunday!", tr: { ru: "Отлично. Увидимся в воскресенье!", uz: "Ajoyib. Yakshanba kuni ko‘rishamiz!" } },
        ],
      },
      {
        t: "write", min: 25,
        prompt: {
          en: "Write a short message to a friend. Invite them to do something with you. Say what you will do, the day, the time and the place.",
          ru: "Напишите короткое сообщение другу. Пригласите его сделать что-то вместе. Укажите, чем займётесь, день, время и место.",
          uz: "Do‘stingizga qisqa xabar yozing. Uni birga biror ish qilishga taklif qiling. Nima qilishingizni, kunni, vaqtni va joyni ayting.",
        },
        tips: [
          { en: "Start with Would you like to…? or Do you want to…?", ru: "Начните с Would you like to…? или Do you want to…?", uz: "Would you like to…? yoki Do you want to…? bilan boshlang." },
          { en: "Use Let's for the plan: Let's meet at…", ru: "Для плана используйте Let's: Let's meet at…", uz: "Reja uchun Let's dan foydalaning: Let's meet at…" },
          { en: "on + day, at + time.", ru: "on + день, at + время.", uz: "on + kun, at + vaqt." },
        ],
        model: "Hi Timur! Would you like to come to my house on Saturday? We can play chess and watch a film. My mum can make plov for us. Let's meet at three o'clock. Can you come? Madina",
        modelTr: {
          ru: "Привет, Тимур! Хочешь прийти ко мне домой в субботу? Мы можем поиграть в шахматы и посмотреть фильм. Мама может приготовить нам плов. Давай встретимся в три часа. Сможешь прийти? Мадина",
          uz: "Salom, Temur! Shanba kuni uyimga kelishni xohlaysanmi? Shaxmat o‘ynab, film ko‘rishimiz mumkin. Onam bizga palov pishirib berishi mumkin. Soat uchda uchrashaylik. Kela olasanmi? Madina",
        },
      },
    ],
    quiz: [
      {
        id: "a1-invite-q1", kind: "mc", instr: CHOOSE,
        prompt: "___ you like to have dinner with us on Friday?",
        options: ["Do", "Would", "Can"], answer: 1,
        hint: { en: "A polite invitation with like to.", ru: "Вежливое приглашение с like to.", uz: "like to bilan muloyim taklif." },
        why: { en: "Would you like to have dinner with us?", ru: "Would you like to have dinner with us? — вежливое приглашение.", uz: "Would you like to have dinner with us? — muloyim taklif." },
      },
      {
        id: "a1-invite-q2", kind: "fill",
        instr: { en: "Write one word (a short form).", ru: "Напишите одно слово (краткую форму).", uz: "Bitta so‘z yozing (qisqa shakl)." },
        prompt: "___ go to the park after school!",
        answer: ["Let's"],
        tr: { ru: "Давай пойдём в парк после школы!", uz: "Maktabdan keyin bog‘ga boraylik!" },
        hint: { en: "A suggestion for you and me.", ru: "Предложение для нас обоих.", uz: "Ikkalamiz uchun taklif." },
        why: { en: "Let's + verb: Let's go to the park!", ru: "Let's + глагол: Let's go to the park!", uz: "Let's + fe’l: Let's go to the park!" },
      },
      {
        id: "a1-invite-q3", kind: "mc", instr: CHOOSE,
        prompt: "Would you like to play tennis? — ___",
        options: ["Yes, I'd love to!", "Yes, I'd love.", "Yes, I like."], answer: 0,
        hint: { en: "Don't lose the to.", ru: "Не потеряйте to.", uz: "to ni tushirib qoldirmang." },
        why: { en: "The natural answer is Yes, I'd love to!", ru: "Естественный ответ — Yes, I'd love to!", uz: "Tabiiy javob — Yes, I'd love to!" },
      },
      {
        id: "a1-invite-q4", kind: "fix", instr: FIX,
        sentence: "Would you likes to come to my party?", at: 2, answer: ["like"],
        hint: { en: "After would, the verb has no -s.", ru: "После would глагол без -s.", uz: "would dan keyin fe’l -s siz." },
        why: { en: "Would you like to come to my party? — would + base verb.", ru: "Would you like to come to my party? — would + начальная форма.", uz: "Would you like to come to my party? — would + oddiy shakl." },
      },
      {
        id: "a1-invite-q5", kind: "order", instr: ORDER_Q,
        words: ["Where", "would", "you", "like", "to", "go"],
        tr: { ru: "Куда бы ты хотел пойти?", uz: "Qayerga borishni xohlarding?" },
        hint: { en: "Where + would + you + like to + verb?", ru: "Where + would + you + like to + глагол?", uz: "Where + would + you + like to + fe’l?" },
        why: { en: "Where would you like to go? — would comes before you.", ru: "Where would you like to go? — would стоит перед you.", uz: "Where would you like to go? — would you dan oldin keladi." },
      },
    ],
  },
  {
    id: "a1-hobby-speak", level: "a1", unit: "a1-u9", title: "Speaking: my free time",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to talk about your free time for one minute: what you do, how often, why and with whom, using a simple plan and linking words.",
      ru: "Вы сможете в течение одной минуты рассказать о своём свободном времени: чем занимаетесь, как часто, почему и с кем, — по простому плану и со связующими словами.",
      uz: "Siz bir daqiqa davomida bo‘sh vaqtingiz haqida gapira olasiz: nima qilasiz, qanchalik tez-tez, nega va kim bilan — oddiy reja va bog‘lovchi so‘zlar yordamida.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "A plan for a one-minute talk", ru: "План минутного рассказа", uz: "Bir daqiqalik nutq rejasi" },
        body: {
          en: "One minute is about 8–10 short sentences. Don't learn a long text by heart. Use a plan. 1) Start: I'd like to tell you about my free time. 2) What: My favourite hobby is… / In my free time I… 3) How often: every day, twice a week, at the weekend. 4) Why: because it's fun / relaxing / healthy. 5) Who with and where: with my friends, at home, in the park. 6) Ability: I can… / I can't…, but I'd like to learn. 7) Finish: That's all about my free time. Thank you for listening!",
          ru: "Одна минута — это примерно 8–10 коротких предложений. Не заучивайте длинный текст наизусть. Используйте план. 1) Начало: I'd like to tell you about my free time. 2) Что: My favourite hobby is… / In my free time I… 3) Как часто: every day, twice a week, at the weekend. 4) Почему: because it's fun / relaxing / healthy (весело / расслабляет / полезно). 5) С кем и где: with my friends, at home, in the park. 6) Умения: I can… / I can't…, but I'd like to learn. 7) Конец: That's all about my free time. Thank you for listening!",
          uz: "Bir daqiqa — taxminan 8–10 ta qisqa gap. Uzun matnni yod olmang. Rejadan foydalaning. 1) Boshlanish: I'd like to tell you about my free time. 2) Nima: My favourite hobby is… / In my free time I… 3) Qanchalik tez-tez: every day, twice a week, at the weekend. 4) Nega: because it's fun / relaxing / healthy (qiziqarli / dam beradi / foydali). 5) Kim bilan va qayerda: with my friends, at home, in the park. 6) Qobiliyat: I can… / I can't…, but I'd like to learn. 7) Yakun: That's all about my free time. Thank you for listening!",
        },
        rules: [
          { en: "What? → How often? → Why? → Who with? → Can / can't → Finish.", ru: "Что? → Как часто? → Почему? → С кем? → Умею / не умею → Конец.", uz: "Nima? → Qanchalik tez-tez? → Nega? → Kim bilan? → Qila olaman / olmayman → Yakun." },
          { en: "How often: every day · once / twice a week · three times a week · at the weekend.", ru: "Как часто: every day · once / twice a week · three times a week · at the weekend.", uz: "Qanchalik tez-tez: every day · once / twice a week · three times a week · at the weekend." },
          { en: "Why: because + it's fun / relaxing / healthy / interesting.", ru: "Почему: because + it's fun / relaxing / healthy / interesting.", uz: "Nega: because + it's fun / relaxing / healthy / interesting." },
        ],
        pattern: "Start → What → How often → Why → Who with → Finish",
      },
      {
        t: "explain",
        head: { en: "Linking words and time to think", ru: "Связующие слова и время подумать", uz: "Bog‘lovchi so‘zlar va o‘ylash uchun vaqt" },
        body: {
          en: "Join short sentences with and, but, because and also: I play chess, and I also draw. I like football, but I can't play well. If you need time to think, say Well… or Let me think… instead of a long silence. Speak slowly and don't stop for small mistakes: just continue. Don't forget it after because: because it's fun (NOT because is fun).",
          ru: "Соединяйте короткие предложения словами and (и), but (но), because (потому что) и also (также): I play chess, and I also draw. I like football, but I can't play well. Если нужно время подумать, скажите Well… или Let me think… вместо долгой паузы. Говорите медленно и не останавливайтесь из-за мелких ошибок — просто продолжайте. Не забывайте it после because: because it's fun (НЕ because is fun).",
          uz: "Qisqa gaplarni and (va), but (lekin), because (chunki) va also (ham) bilan bog‘lang: I play chess, and I also draw. I like football, but I can't play well. O‘ylash uchun vaqt kerak bo‘lsa, uzoq jim turish o‘rniga Well… yoki Let me think… deng. Sekin gapiring va kichik xatolar uchun to‘xtamang — davom etavering. because dan keyin it ni unutmang: because it's fun (because is fun — XATO).",
        },
        rules: [
          { en: "and = plus · but = the opposite · because = the reason · also = one more thing (before the verb).", ru: "and — добавление · but — противопоставление · because — причина · also — ещё одно (перед глаголом).", uz: "and — qo‘shimcha · but — qarama-qarshilik · because — sabab · also — yana bitta narsa (fe’ldan oldin)." },
          { en: "Need time? Well… / Let me think… / And… — not a long silence.", ru: "Нужно время? Well… / Let me think… / And… — а не долгое молчание.", uz: "Vaqt kerakmi? Well… / Let me think… / And… — uzoq jimlik emas." },
          { en: "Say really like, not very like: I really like drawing.", ru: "Говорите really like, а не very like: I really like drawing.", uz: "very like emas, really like deng: I really like drawing." },
        ],
        pattern: "sentence + and / but / because + sentence",
      },
      {
        t: "examples",
        items: [
          { en: "I'd like to tell you about my free time.", tr: { ru: "Я хочу рассказать вам о своём свободном времени.", uz: "Sizga bo‘sh vaqtim haqida gapirib bermoqchiman." }, hl: "I'd like to tell you" },
          { en: "My favourite hobby is photography.", tr: { ru: "Моё любимое хобби — фотография.", uz: "Mening eng sevimli mashg‘ulotim — suratga olish." }, hl: "My favourite hobby is" },
          { en: "I go swimming twice a week.", tr: { ru: "Я хожу плавать два раза в неделю.", uz: "Men haftada ikki marta suzgani boraman." }, hl: "twice a week" },
          { en: "I usually play chess at the weekend.", tr: { ru: "Обычно я играю в шахматы на выходных.", uz: "Odatda dam olish kunlari shaxmat o‘ynayman." }, hl: "at the weekend" },
          {
            en: "I love drawing because it's relaxing.", tr: { ru: "Я обожаю рисовать, потому что это расслабляет.", uz: "Men rasm chizishni juda yaxshi ko‘raman, chunki u dam beradi." }, hl: "because it's",
            note: { en: "because + it's — don't drop it.", ru: "because + it's — не пропускайте it.", uz: "because + it's — it ni tushirib qoldirmang." },
          },
          { en: "I enjoy running because I can listen to music.", tr: { ru: "Мне нравится бегать, потому что можно слушать музыку.", uz: "Yugurishni yoqtiraman, chunki musiqa tinglay olaman." }, hl: "because I can" },
          { en: "I play basketball with my friends from school.", tr: { ru: "Я играю в баскетбол с друзьями из школы.", uz: "Men maktabdagi do‘stlarim bilan basketbol o‘ynayman." }, hl: "with my friends" },
          { en: "I can play the guitar a little, but I can't sing.", tr: { ru: "Я немного играю на гитаре, но петь не умею.", uz: "Gitarani ozgina chala olaman, lekin qo‘shiq ayta olmayman." }, hl: "but" },
          {
            en: "Well, let me think… I also like cooking.", tr: { ru: "Так, дайте подумать… Ещё я люблю готовить.", uz: "Xo‘sh, o‘ylab ko‘ray… Ovqat pishirishni ham yoqtiraman." }, hl: "let me think",
            note: { en: "A phrase to win time instead of silence.", ru: "Фраза, чтобы выиграть время вместо молчания.", uz: "Jim turish o‘rniga vaqt yutish uchun ibora." },
          },
          { en: "That's all about my free time. Thank you for listening!", tr: { ru: "Это всё о моём свободном времени. Спасибо за внимание!", uz: "Bo‘sh vaqtim haqida shu. Tinglaganingiz uchun rahmat!" }, hl: "That's all" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "favourite", ipa: "/ˈfeɪ.vər.ɪt/", pos: "adjective", def: { en: "liked more than all the others", ru: "нравящийся больше всех остальных", uz: "boshqalaridan ko‘ra ko‘proq yoqadigan" }, tr: { ru: "любимый", uz: "sevimli, eng yoqadigan" }, ex: "My favourite sport is tennis.", exTr: { ru: "Мой любимый вид спорта — теннис.", uz: "Mening sevimli sport turim — tennis." } },
          { w: "relaxing", ipa: "/rɪˈlæk.sɪŋ/", pos: "adjective", def: { en: "making you calm and not tired", ru: "успокаивающий, снимающий усталость", uz: "tinchlantiradigan, charchoqni oladigan" }, tr: { ru: "расслабляющий", uz: "dam beradigan" }, ex: "Yoga is very relaxing.", exTr: { ru: "Йога очень расслабляет.", uz: "Yoga juda dam beradi." } },
          { w: "interesting", ipa: "/ˈɪn.trəs.tɪŋ/", pos: "adjective", def: { en: "making you want to know more; not boring", ru: "вызывающий интерес; не скучный", uz: "qiziqish uyg‘otadigan; zerikarli emas" }, tr: { ru: "интересный", uz: "qiziqarli" }, ex: "Chess is an interesting game.", exTr: { ru: "Шахматы — интересная игра.", uz: "Shaxmat — qiziqarli o‘yin." } },
          { w: "healthy", ipa: "/ˈhel.θi/", pos: "adjective", def: { en: "good for your body", ru: "полезный для тела, здоровый", uz: "tana uchun foydali" }, tr: { ru: "полезный для здоровья", uz: "sog‘lom, foydali" }, ex: "Swimming is healthy.", exTr: { ru: "Плавание полезно для здоровья.", uz: "Suzish sog‘liq uchun foydali." } },
          { w: "because", ipa: "/bɪˈkɒz/", pos: "conjunction", def: { en: "a word that gives the reason", ru: "слово, которое вводит причину", uz: "sababni bildiradigan so‘z" }, tr: { ru: "потому что", uz: "chunki" }, ex: "I run because it's healthy.", exTr: { ru: "Я бегаю, потому что это полезно.", uz: "Men yuguraman, chunki bu foydali." } },
          { w: "also", ipa: "/ˈɔːl.səʊ/", pos: "adverb", def: { en: "too; one more thing", ru: "также, тоже; ещё одно", uz: "ham; yana bitta narsa" }, tr: { ru: "также", uz: "ham" }, ex: "I also like dancing.", exTr: { ru: "Ещё я люблю танцевать.", uz: "Raqs tushishni ham yoqtiraman." } },
          { w: "basketball", ipa: "/ˈbɑː.skɪt.bɔːl/", pos: "noun", def: { en: "a game where players throw a ball into a high net", ru: "игра, в которой мяч бросают в высокую корзину", uz: "to‘pni baland savatga tashlaydigan o‘yin" }, tr: { ru: "баскетбол", uz: "basketbol" }, ex: "Timur plays basketball after school.", exTr: { ru: "Тимур играет в баскетбол после школы.", uz: "Temur maktabdan keyin basketbol o‘ynaydi." } },
          { w: "photography", ipa: "/fəˈtɒɡ.rə.fi/", pos: "noun", def: { en: "taking photos as a hobby or a job", ru: "фотографирование как хобби или работа", uz: "mashg‘ulot yoki kasb sifatida suratga olish" }, tr: { ru: "фотография (занятие)", uz: "fotografiya, suratga olish" }, ex: "Photography is my hobby.", exTr: { ru: "Фотография — моё хобби.", uz: "Suratga olish — mening sevimli mashg‘ulotim." } },
          { w: "learn", ipa: "/lɜːn/", pos: "verb", def: { en: "start to know how to do something", ru: "начать знать или уметь что-то", uz: "biror narsani bilish yoki qila olishni boshlamoq" }, tr: { ru: "учиться, научиться", uz: "o‘rganmoq" }, ex: "I'd like to learn the guitar.", exTr: { ru: "Я хотел бы научиться играть на гитаре.", uz: "Gitara chalishni o‘rganmoqchiman." } },
          { w: "together", ipa: "/təˈɡeð.ə/", pos: "adverb", def: { en: "with each other", ru: "друг с другом", uz: "bir-biri bilan" }, tr: { ru: "вместе", uz: "birga" }, ex: "We cook together on Sundays.", exTr: { ru: "По воскресеньям мы готовим вместе.", uz: "Yakshanba kunlari birga ovqat pishiramiz." } },
        ],
      },
      {
        t: "listen", title: "Timur's free time",
        intro: {
          en: "Listen to Timur's one-minute talk about his free time. Notice his plan: what, how often, why, can / can't, finish.",
          ru: "Послушайте минутный рассказ Тимура о его свободном времени. Обратите внимание на план: что, как часто, почему, умею / не умею, конец.",
          uz: "Temurning bo‘sh vaqti haqidagi bir daqiqalik nutqini tinglang. Uning rejasiga e’tibor bering: nima, qanchalik tez-tez, nega, qila olaman / olmayman, yakun.",
        },
        lines: [
          { who: "Timur", voice: "m", text: "Hi! My name is Timur, and I'm from Bukhara. I'd like to tell you about my free time.", tr: { ru: "Привет! Меня зовут Тимур, я из Бухары. Я хочу рассказать о своём свободном времени.", uz: "Salom! Mening ismim Temur, men Buxorodanman. Sizga bo‘sh vaqtim haqida gapirib bermoqchiman." } },
          { who: "Timur", voice: "m", text: "My favourite hobby is basketball. I play it three times a week with my friends from school.", tr: { ru: "Моё любимое хобби — баскетбол. Я играю три раза в неделю с друзьями из школы.", uz: "Mening sevimli mashg‘ulotim — basketbol. Men uni haftada uch marta maktabdagi do‘stlarim bilan o‘ynayman." } },
          { who: "Timur", voice: "m", text: "I love basketball because it's fun and healthy, and I can be with my friends.", tr: { ru: "Я обожаю баскетбол, потому что это весело и полезно, и я могу быть с друзьями.", uz: "Basketbolni juda yaxshi ko‘raman, chunki u qiziqarli va foydali, yana do‘stlarim bilan birga bo‘laman." } },
          { who: "Timur", voice: "m", text: "I also enjoy taking photos. I take photos of old buildings in Bukhara at the weekend.", tr: { ru: "Ещё мне нравится фотографировать. На выходных я снимаю старые здания Бухары.", uz: "Suratga olishni ham yoqtiraman. Dam olish kunlari Buxorodagi eski binolarni suratga olaman." } },
          { who: "Timur", voice: "m", text: "I don't like watching TV. I think it's boring.", tr: { ru: "Я не люблю смотреть телевизор. По-моему, это скучно.", uz: "Televizor ko‘rishni yoqtirmayman. Menimcha, bu zerikarli." } },
          { who: "Timur", voice: "m", text: "I can play the guitar a little, but I can't sing at all!", tr: { ru: "Я немного играю на гитаре, но петь совсем не умею!", uz: "Gitarani ozgina chala olaman, lekin umuman qo‘shiq ayta olmayman!" } },
          { who: "Timur", voice: "m", text: "Next year I'd like to learn karate.", tr: { ru: "В следующем году я хотел бы заняться карате.", uz: "Kelasi yili karateni o‘rganmoqchiman." } },
          { who: "Timur", voice: "m", text: "That's all about my free time. Thank you for listening!", tr: { ru: "Это всё о моём свободном времени. Спасибо за внимание!", uz: "Bo‘sh vaqtim haqida shu. Tinglaganingiz uchun rahmat!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "My hobby is play football.", right: "My hobby is playing football.",
            why: { en: "After My hobby is, use the -ing form (or a noun).", ru: "После My hobby is — форма на -ing (или существительное).", uz: "My hobby is dan keyin -ing shakli (yoki ot) keladi." },
          },
          {
            wrong: "I like it because is fun.", right: "I like it because it's fun.",
            why: { en: "English sentences need a subject: because it's fun. Russian and Uzbek can drop it, English can't.", ru: "В английском предложении нужно подлежащее: because it's fun. В русском его можно опустить, в английском — нет.", uz: "Ingliz tilidagi gapda ega bo‘lishi shart: because it's fun. O‘zbek tilida tushirib qoldirish mumkin, ingliz tilida — yo‘q." },
          },
          {
            wrong: "I very like drawing.", right: "I really like drawing.",
            why: { en: "very can't go before a verb. Use really, or put very much at the end.", ru: "very нельзя ставить перед глаголом. Используйте really или very much в конце.", uz: "very fe’ldan oldin kelmaydi. really ishlating yoki very much ni oxiriga qo‘ying." },
          },
          {
            wrong: "I play chess every weekends.", right: "I play chess every weekend.",
            why: { en: "every + singular noun: every weekend, every day.", ru: "every + существительное в единственном числе: every weekend, every day.", uz: "every + birlikdagi ot: every weekend, every day." },
          },
          {
            wrong: "I am enjoy cooking.", right: "I enjoy cooking.",
            why: { en: "enjoy is a normal verb, so no am before it.", ru: "enjoy — обычный глагол, am перед ним не нужен.", uz: "enjoy — oddiy fe’l, undan oldin am kerak emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e1", kind: "listen", instr: LISTEN,
          say: "My favourite hobby is basketball. I play it three times a week with my friends from school.",
          prompt: "How often does Timur play basketball?",
          options: ["twice a week", "three times a week", "every day"], answer: 1,
          hint: { en: "Listen for a number + times a week.", ru: "Слушайте число + times a week.", uz: "Son + times a week ga quloq soling." },
          why: { en: "He says: I play it three times a week.", ru: "Он говорит: I play it three times a week — три раза в неделю.", uz: "U aytadi: I play it three times a week — haftada uch marta." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e2", kind: "listen", instr: LISTEN,
          say: "I love basketball because it's fun and healthy, and I can be with my friends.",
          prompt: "Why does Timur love basketball?",
          options: ["It's fun and healthy.", "It's easy.", "His father plays it."], answer: 0,
          hint: { en: "Listen after because.", ru: "Слушайте, что идёт после because.", uz: "because dan keyingi qismga quloq soling." },
          why: { en: "because it's fun and healthy.", ru: "because it's fun and healthy — потому что это весело и полезно.", uz: "because it's fun and healthy — chunki qiziqarli va foydali." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e3", kind: "listen", instr: LISTEN,
          say: "I also enjoy taking photos. I take photos of old buildings in Bukhara at the weekend.",
          prompt: "What does Timur take photos of?",
          options: ["his friends", "old buildings", "animals"], answer: 1,
          hint: { en: "Listen after photos of.", ru: "Слушайте после photos of.", uz: "photos of dan keyingi so‘zlarga quloq soling." },
          why: { en: "He takes photos of old buildings in Bukhara.", ru: "Он фотографирует старые здания Бухары (old buildings).", uz: "U Buxorodagi eski binolarni (old buildings) suratga oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e4", kind: "listen", instr: LISTEN,
          say: "I don't like watching TV. I think it's boring.",
          prompt: "What does Timur think about TV?",
          options: ["It's boring.", "It's interesting.", "It's relaxing."], answer: 0,
          hint: { en: "He doesn't like it.", ru: "Ему это не нравится.", uz: "Bu unga yoqmaydi." },
          why: { en: "I think it's boring.", ru: "I think it's boring — по его мнению, это скучно.", uz: "I think it's boring — uning fikricha, bu zerikarli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e5", kind: "listen", instr: LISTEN,
          say: "I can play the guitar a little, but I can't sing at all!",
          prompt: "Which sentence is true?",
          options: ["Timur can sing well.", "Timur can play the guitar a little.", "Timur can't play the guitar."], answer: 1,
          wrong: { 0: { en: "He CAN'T sing at all — listen for the long /kɑːnt/.", ru: "Петь он совсем НЕ умеет — слушайте долгое /kɑːnt/.", uz: "U umuman qo‘shiq ayta OLMAYDI — cho‘ziq /kɑːnt/ ga quloq soling." } },
          hint: { en: "can … a little, but can't … at all.", ru: "can … a little, but can't … at all.", uz: "can … a little, but can't … at all." },
          why: { en: "He can play the guitar a little, but he can't sing at all.", ru: "На гитаре он немного играет, а петь совсем не умеет.", uz: "U gitarani ozgina chala oladi, lekin umuman qo‘shiq ayta olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e6", kind: "listen", instr: LISTEN,
          say: "Next year I'd like to learn karate.",
          prompt: "What would Timur like to learn?",
          options: ["karate", "yoga", "chess"], answer: 0,
          hint: { en: "Listen after learn.", ru: "Слушайте после learn.", uz: "learn dan keyingi so‘zga quloq soling." },
          why: { en: "I'd like to learn karate.", ru: "I'd like to learn karate — он хотел бы заняться карате.", uz: "I'd like to learn karate — u karateni o‘rganmoqchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e7", kind: "dict", instr: DICT,
          say: "My favourite hobby is basketball.",
          answer: ["My favourite hobby is basketball.", "My favorite hobby is basketball."],
          hint: { en: "Five words. British spelling: favourite.", ru: "Пять слов. Британское написание: favourite.", uz: "Beshta so‘z. Britancha yozilishi: favourite." },
          why: { en: "My favourite hobby is basketball. — a good first sentence for your talk.", ru: "My favourite hobby is basketball. — хорошее начало рассказа.", uz: "My favourite hobby is basketball. — nutq uchun yaxshi boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e8", kind: "match",
          instr: { en: "Match the question with what it asks about.", ru: "Соедините вопрос с тем, о чём он спрашивает.", uz: "Savolni u nima haqida so‘rashi bilan moslang." },
          pairs: [
            { en: "What do you do in your free time?", m: { en: "your hobbies", ru: "ваши хобби", uz: "sevimli mashg‘ulotlaringiz" } },
            { en: "How often do you play?", m: { en: "how many times", ru: "как часто", uz: "necha marta" } },
            { en: "Why do you like it?", m: { en: "the reason", ru: "причину", uz: "sababni" } },
            { en: "Who do you play with?", m: { en: "the people", ru: "людей, с кем", uz: "kim bilan" } },
            { en: "Where do you play?", m: { en: "the place", ru: "место", uz: "joyni" } },
          ],
          hint: { en: "Look at the question word.", ru: "Посмотрите на вопросительное слово.", uz: "So‘roq so‘zga qarang." },
          why: { en: "What → activity · How often → frequency · Why → reason · Who → people · Where → place.", ru: "What → занятие · How often → частота · Why → причина · Who → люди · Where → место.", uz: "What → mashg‘ulot · How often → takrorlanish · Why → sabab · Who → odamlar · Where → joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e9", kind: "mc", instr: CHOOSE,
          prompt: "Which word gives a reason?",
          options: ["but", "because", "also"], answer: 1,
          hint: { en: "It answers Why?", ru: "Отвечает на вопрос Why?", uz: "Why? savoliga javob beradi." },
          why: { en: "because gives the reason: I swim because it's healthy.", ru: "because вводит причину: I swim because it's healthy.", uz: "because sababni bildiradi: I swim because it's healthy." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e10", kind: "fill",
          instr: { en: "Write one linking word.", ru: "Напишите одно связующее слово.", uz: "Bitta bog‘lovchi so‘z yozing." },
          prompt: "I love yoga ___ it's relaxing.",
          answer: ["because"],
          tr: { ru: "Я обожаю йогу, потому что она расслабляет.", uz: "Men yogani juda yaxshi ko‘raman, chunki u dam beradi." },
          hint: { en: "The second part is the reason.", ru: "Вторая часть — причина.", uz: "Ikkinchi qism — sabab." },
          why: { en: "it's relaxing is the reason, so we use because.", ru: "it's relaxing — причина, поэтому нужно because.", uz: "it's relaxing — sabab, shuning uchun because kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e11", kind: "fill",
          instr: { en: "Write one linking word.", ru: "Напишите одно связующее слово.", uz: "Bitta bog‘lovchi so‘z yozing." },
          prompt: "I can swim very well, ___ I can't ride a horse.",
          answer: ["but"],
          tr: { ru: "Я очень хорошо плаваю, но не умею ездить верхом.", uz: "Men juda yaxshi suza olaman, lekin ot mina olmayman." },
          hint: { en: "can … / can't … — opposite ideas.", ru: "can … / can't … — противоположные мысли.", uz: "can … / can't … — qarama-qarshi fikrlar." },
          why: { en: "but joins opposite ideas: I can swim, but I can't ride a horse.", ru: "but соединяет противоположные мысли: умею плавать, но не умею ездить верхом.", uz: "but qarama-qarshi fikrlarni bog‘laydi: suza olaman, lekin ot mina olmayman." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e12", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "you", "like", "taking", "photos"],
          tr: { ru: "Почему тебе нравится фотографировать?", uz: "Nega suratga olishni yoqtirasan?" },
          hint: { en: "Why + do + you + like + -ing?", ru: "Why + do + you + like + -ing?", uz: "Why + do + you + like + -ing?" },
          why: { en: "Why do you like taking photos? — like + -ing.", ru: "Why do you like taking photos? — вопрос с do, после like — форма на -ing.", uz: "Why do you like taking photos? — do bilan so‘roq gap, like dan keyin -ing shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e13", kind: "fix", instr: FIX,
          sentence: "My hobby is play the guitar.", at: 3, answer: ["playing"],
          hint: { en: "My hobby is + -ing.", ru: "My hobby is + -ing.", uz: "My hobby is + -ing." },
          why: { en: "My hobby is playing the guitar. The hobby is the name of an activity: -ing.", ru: "My hobby is playing the guitar. Хобби — это название занятия, поэтому -ing.", uz: "My hobby is playing the guitar. Sevimli mashg‘ulot — faoliyat nomi, shuning uchun -ing." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e14", kind: "fix", instr: FIX,
          sentence: "I very like cooking with my grandmother.", at: 1, answer: ["really"],
          hint: { en: "very can't go before a verb.", ru: "very нельзя ставить перед глаголом.", uz: "very fe’ldan oldin kelmaydi." },
          why: { en: "I really like cooking with my grandmother.", ru: "I really like cooking with my grandmother — «очень люблю» = really like.", uz: "I really like cooking with my grandmother — «juda yoqtiraman» = really like." },
        },
      },
      {
        t: "ex", ex: {
          id: "a1-hobby-speak-e15", kind: "multi",
          instr: { en: "Choose all the good sentences for the END of your talk.", ru: "Выберите все предложения, подходящие для КОНЦА рассказа.", uz: "Nutqingizning OXIRI uchun mos barcha gaplarni tanlang." },
          prompt: "How can you finish your talk?",
          options: ["That's all about my free time.", "Thank you for listening!", "My favourite hobby is chess.", "I'd like to tell you about my free time."], answer: [0, 1],
          hint: { en: "Two sentences finish, two sentences start.", ru: "Два предложения — для конца, два — для начала.", uz: "Ikkita gap — yakun uchun, ikkitasi — boshlanish uchun." },
          why: { en: "That's all… and Thank you for listening! finish a talk. The other two are for the start.", ru: "That's all… и Thank you for listening! завершают рассказ. Два других — для начала.", uz: "That's all… va Thank you for listening! nutqni yakunlaydi. Qolgan ikkitasi — boshlanish uchun." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful phrases. Then change the words in them to talk about you.",
          ru: "Послушайте и повторите полезные фразы. Затем замените слова, чтобы рассказать о себе.",
          uz: "Foydali iboralarni tinglang va takrorlang. Keyin so‘zlarni o‘zgartirib, o‘zingiz haqingizda gapiring.",
        },
        lines: [
          { voice: "f", text: "I'd like to tell you about my free time.", tr: { ru: "Я хочу рассказать о своём свободном времени.", uz: "Sizga bo‘sh vaqtim haqida gapirib bermoqchiman." } },
          { voice: "m", text: "My favourite hobby is swimming.", tr: { ru: "Моё любимое хобби — плавание.", uz: "Mening sevimli mashg‘ulotim — suzish." } },
          { voice: "f2", text: "I go to the pool twice a week.", tr: { ru: "Я хожу в бассейн два раза в неделю.", uz: "Men haftada ikki marta basseynga boraman." } },
          { voice: "m2", text: "I love it because it's healthy and fun.", tr: { ru: "Я обожаю это, потому что это полезно и весело.", uz: "Uni juda yaxshi ko‘raman, chunki u foydali va qiziqarli." } },
          { voice: "f", text: "That's all. Thank you for listening!", tr: { ru: "Это всё. Спасибо за внимание!", uz: "Shu. Tinglaganingiz uchun rahmat!" } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Interview: you are B. Read B's answers aloud, then answer A's questions with your own information.",
          ru: "Интервью: вы — B. Прочитайте ответы B вслух, затем ответьте на вопросы A, рассказывая о себе.",
          uz: "Intervyu: siz — B. B ning javoblarini ovoz chiqarib o‘qing, keyin A ning savollariga o‘zingiz haqingizda javob bering.",
        },
        lines: [
          { who: "A", voice: "f", text: "What do you do in your free time?", tr: { ru: "Чем ты занимаешься в свободное время?", uz: "Bo‘sh vaqtingda nima qilasan?" } },
          { who: "B", voice: "m", text: "I play chess and I read books.", tr: { ru: "Я играю в шахматы и читаю книги.", uz: "Shaxmat o‘ynayman va kitob o‘qiyman." } },
          { who: "A", voice: "f", text: "How often do you play chess?", tr: { ru: "Как часто ты играешь в шахматы?", uz: "Qanchalik tez-tez shaxmat o‘ynaysan?" } },
          { who: "B", voice: "m", text: "Every evening, with my grandfather.", tr: { ru: "Каждый вечер, с дедушкой.", uz: "Har kuni kechqurun, bobom bilan." } },
          { who: "A", voice: "f", text: "Why do you like it?", tr: { ru: "Почему тебе это нравится?", uz: "Nega senga yoqadi?" } },
          { who: "B", voice: "m", text: "Because it's interesting, and my grandfather is a great teacher.", tr: { ru: "Потому что это интересно, а дедушка — отличный учитель.", uz: "Chunki bu qiziqarli, bobom esa zo‘r ustoz." } },
        ],
      },
      {
        t: "write", min: 40,
        prompt: {
          en: "Prepare your one-minute talk. Write 7–9 sentences about your free time: what you do, how often, why, who with, one thing you can't do but would like to learn, and a finish. Then say it aloud and time yourself.",
          ru: "Подготовьте минутный рассказ. Напишите 7–9 предложений о своём свободном времени: чем занимаетесь, как часто, почему, с кем, что вы не умеете, но хотели бы научиться, и концовку. Затем расскажите вслух, засекая время.",
          uz: "Bir daqiqalik nutqingizni tayyorlang. Bo‘sh vaqtingiz haqida 7–9 ta gap yozing: nima qilasiz, qanchalik tez-tez, nega, kim bilan, nimani qila olmaysiz-u, o‘rganishni xohlaysiz va yakun. Keyin vaqtni belgilab, ovoz chiqarib aytib bering.",
        },
        tips: [
          { en: "Follow the plan: start → what → how often → why → who with → finish.", ru: "Следуйте плану: начало → что → как часто → почему → с кем → конец.", uz: "Rejaga amal qiling: boshlanish → nima → qanchalik tez-tez → nega → kim bilan → yakun." },
          { en: "Use because, but and also at least once each.", ru: "Используйте because, but и also хотя бы по разу.", uz: "because, but va also ni kamida bir martadan ishlating." },
          { en: "Read it aloud twice, then try without looking.", ru: "Прочитайте вслух два раза, потом попробуйте не подглядывая.", uz: "Ikki marta ovoz chiqarib o‘qing, keyin qaramasdan aytib ko‘ring." },
        ],
        model: "Hi! I'd like to tell you about my free time. My favourite hobby is drawing. I draw every evening after my homework. I love it because it's relaxing, and I can draw my family and my cat. At the weekend I also go swimming with my sister. I don't like playing computer games. I can't play the piano, but I'd like to learn. That's all. Thank you for listening!",
        modelTr: {
          ru: "Привет! Я хочу рассказать о своём свободном времени. Моё любимое хобби — рисование. Я рисую каждый вечер после уроков. Я обожаю это, потому что это расслабляет, и я могу рисовать свою семью и кошку. На выходных я ещё хожу плавать с сестрой. Я не люблю играть в компьютерные игры. Я не умею играть на пианино, но хотела бы научиться. Это всё. Спасибо за внимание!",
          uz: "Salom! Sizga bo‘sh vaqtim haqida gapirib bermoqchiman. Mening sevimli mashg‘ulotim — rasm chizish. Har kuni kechqurun uy vazifamdan keyin rasm chizaman. Buni juda yaxshi ko‘raman, chunki u dam beradi, oilamni va mushugimni chiza olaman. Dam olish kunlari singlim bilan suzgani ham boraman. Kompyuter o‘yinlarini o‘ynashni yoqtirmayman. Pianino chala olmayman, lekin o‘rganmoqchiman. Shu. Tinglaganingiz uchun rahmat!",
        },
      },
    ],
    quiz: [
      {
        id: "a1-hobby-speak-q1", kind: "listen", instr: LISTEN,
        say: "I go running every morning because it's healthy.",
        prompt: "Why does the speaker go running?",
        options: ["It's healthy.", "It's fun.", "Her friend runs."], answer: 0,
        hint: { en: "Listen after because.", ru: "Слушайте после because.", uz: "because dan keyin tinglang." },
        why: { en: "because it's healthy.", ru: "because it's healthy — потому что это полезно.", uz: "because it's healthy — chunki bu foydali." },
      },
      {
        id: "a1-hobby-speak-q2", kind: "fill",
        instr: { en: "Write one word to complete the question.", ru: "Напишите одно слово, чтобы закончить вопрос.", uz: "Savolni to‘ldirish uchun bitta so‘z yozing." },
        prompt: "How ___ do you play tennis? — Twice a week.",
        answer: ["often"],
        tr: { ru: "Как часто ты играешь в теннис? — Два раза в неделю.", uz: "Qanchalik tez-tez tennis o‘ynaysan? — Haftada ikki marta." },
        hint: { en: "The answer is about frequency.", ru: "Ответ — о частоте.", uz: "Javob takrorlanish haqida." },
        why: { en: "How often…? asks about frequency: Twice a week.", ru: "How often…? — вопрос о частоте: Twice a week.", uz: "How often…? — takrorlanish haqidagi savol: Twice a week." },
      },
      {
        id: "a1-hobby-speak-q3", kind: "fix", instr: FIX,
        sentence: "I play chess every weekends.", at: 4, answer: ["weekend"],
        hint: { en: "every + one thing.", ru: "every + единственное число.", uz: "every + birlik." },
        why: { en: "every takes a singular noun: every weekend.", ru: "После every — единственное число: every weekend.", uz: "every dan keyin birlikdagi ot: every weekend." },
      },
      {
        id: "a1-hobby-speak-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which is the best way to START your talk?",
        options: ["I'd like to tell you about my free time.", "That's all. Thank you!", "Because it's fun."], answer: 0,
        hint: { en: "The first sentence says what you will talk about.", ru: "Первое предложение говорит, о чём будет рассказ.", uz: "Birinchi gap nima haqida gapirishingizni aytadi." },
        why: { en: "I'd like to tell you about… introduces the topic. That's all is the end.", ru: "I'd like to tell you about… вводит тему. That's all — это конец.", uz: "I'd like to tell you about… mavzuni boshlaydi. That's all — bu yakun." },
      },
      {
        id: "a1-hobby-speak-q5", kind: "order", instr: ORDER_Q,
        words: ["Who", "do", "you", "play", "football", "with"],
        tr: { ru: "С кем ты играешь в футбол?", uz: "Kim bilan futbol o‘ynaysan?" },
        hint: { en: "Who + do + you + verb + … + with?", ru: "Who + do + you + глагол + … + with?", uz: "Who + do + you + fe’l + … + with?" },
        why: { en: "Who do you play football with? — with goes at the end.", ru: "Who do you play football with? — with стоит в конце.", uz: "Who do you play football with? — with oxirida turadi." },
      },
    ],
  },
];
