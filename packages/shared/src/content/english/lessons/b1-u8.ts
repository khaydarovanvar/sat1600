/* English Academy · unit b1-u8 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-deduce", level: "b1", unit: "b1-u8", title: "must, might, can't: deduction",
    mins: 20, skills: ["grammar", "listening", "speaking"],
    goal: {
      en: "You will be able to make guesses based on evidence with must (I'm sure it's true), might / may / could (it's possible) and can't (I'm sure it isn't true), use must be + -ing, and tell deduction must from obligation must.",
      ru: "Вы научитесь делать выводы на основе фактов с помощью must (я уверен, что это так), might / may / could (возможно) и can't (я уверен, что это не так), использовать must be + -ing и отличать must-вывод от must-обязанности.",
      uz: "Siz dalillarga asoslanib xulosa chiqarishni o‘rganasiz: must (bunga ishonchim komil), might / may / could (bo‘lishi mumkin) va can't (bunday emasligiga ishonchim komil), must be + -ing ni ishlatishni hamda xulosa bildiruvchi must ni majburiyat bildiruvchi must dan ajratishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How sure are you? must, might, can't", ru: "Насколько вы уверены? must, might, can't", uz: "Qanchalik ishonchingiz komil? must, might, can't" },
        body: {
          en: "When we don't know something for certain, we can make a deduction: a logical guess based on evidence (what we see, hear or know). We use modal verbs to show how sure we are. After a modal verb, use the infinitive without to: must be, might know, can't live. These sentences are about the present, not the past.",
          ru: "Когда мы не знаем что-то точно, мы можем сделать вывод (deduction) — логическое предположение на основе фактов: того, что мы видим, слышим или знаем. Модальный глагол показывает, насколько мы уверены. После модального глагола ставится инфинитив без to: must be, might know, can't live. Эти предложения относятся к настоящему, а не к прошлому. В русском похожие значения передают слова «должно быть», «наверное», «может быть», «не может быть».",
          uz: "Biror narsani aniq bilmaganimizda xulosa (deduction) chiqarishimiz mumkin — dalillarga (ko‘rgan, eshitgan yoki bilgan narsalarimizga) asoslangan mantiqiy taxmin. Qanchalik ishonchimiz komil ekanini modal fe’llar ko‘rsatadi. Modal fe’ldan keyin to siz infinitiv keladi: must be, might know, can't live. Bu gaplar o‘tmish haqida emas, hozirgi zamon haqida. O‘zbek tilida bunday ma’noni «-sa kerak», «balki», «bo‘lishi mumkin emas» kabi so‘zlar beradi.",
        },
        rules: [
          { en: "must = I'm sure it's true (about 95%): The lights are on. They must be at home.", ru: "must = я уверен, что это так (около 95 %): The lights are on. They must be at home. (Должно быть, они дома.)", uz: "must = bunga ishonchim komil (taxminan 95 %): The lights are on. They must be at home. (Ular uyda bo‘lsa kerak.)" },
          { en: "might / may / could = it's possible (about 50%): She might be ill. It could be Aziz.", ru: "might / may / could = это возможно (около 50 %): She might be ill. It could be Aziz. (Может быть, это Азиз.)", uz: "might / may / could = bo‘lishi mumkin (taxminan 50 %): She might be ill. It could be Aziz. (Bu Aziz bo‘lishi mumkin.)" },
          { en: "might not / may not = possibly it isn't true: He might not know the address.", ru: "might not / may not = возможно, это не так: He might not know the address. (Возможно, он не знает адреса.)", uz: "might not / may not = balki bunday emasdir: He might not know the address. (Balki u manzilni bilmas.)" },
          { en: "can't (or couldn't) = I'm sure it isn't true (about 95%): That can't be Madina. She's in Moscow.", ru: "can't (или couldn't) = я уверен, что это не так (около 95 %): That can't be Madina. She's in Moscow. (Это не может быть Мадина.)", uz: "can't (yoki couldn't) = bunday emasligiga ishonchim komil (taxminan 95 %): That can't be Madina. She's in Moscow. (Bu Madina bo‘lishi mumkin emas.)" },
          { en: "The opposite of must for deduction is can't, NOT mustn't. mustn't only means \"it is not allowed\".", ru: "Противоположность must в выводах — can't, а НЕ mustn't. mustn't значит только «нельзя, запрещено».", uz: "Xulosa ma’nosida must ning teskarisi — can't, mustn't EMAS. mustn't faqat «mumkin emas, taqiqlangan» degan ma’noni beradi." },
        ],
        pattern: "100% is · 95% must · 50% might / may / could · 95% can't · 100% isn't",
      },
      {
        t: "explain",
        head: { en: "must be + -ing, must + verb, and the other must", ru: "must be + -ing, must + глагол и другое must", uz: "must be + -ing, must + fe’l va boshqa must" },
        body: {
          en: "To guess about an action happening now, use modal + be + -ing: He must be working. They might be watching a film. To guess about a state or a habit, use modal + verb: She must live near here. They can't know each other. Remember that must has two meanings. Deduction: You must be tired (I'm sure you are). Obligation: You must wear a seatbelt (it's a rule). The context tells you which one it is.",
          ru: "Чтобы сделать вывод о действии, которое происходит сейчас, используйте модальный глагол + be + -ing: He must be working. They might be watching a film. Чтобы сделать вывод о состоянии или привычке, используйте модальный глагол + глагол: She must live near here. They can't know each other. Помните, что у must два значения. Вывод: You must be tired (я уверен, что ты устал). Обязанность: You must wear a seatbelt (это правило). Какое значение — подскажет ситуация.",
          uz: "Hozir bo‘layotgan harakat haqida taxmin qilish uchun modal fe’l + be + -ing ishlating: He must be working. They might be watching a film. Holat yoki odat haqida taxmin qilish uchun modal fe’l + fe’l ishlating: She must live near here. They can't know each other. Esda tuting: must ning ikki ma’nosi bor. Xulosa: You must be tired (charchagan bo‘lsang kerak). Majburiyat: You must wear a seatbelt (bu qoida). Qaysi ma’noda ekanini vaziyat ko‘rsatadi.",
        },
        rules: [
          { en: "Action now: must / might / can't + be + -ing: Timur isn't answering. He might be driving.", ru: "Действие сейчас: must / might / can't + be + -ing: Timur isn't answering. He might be driving.", uz: "Hozirgi harakat: must / might / can't + be + -ing: Timur isn't answering. He might be driving." },
          { en: "State or habit: must / might / can't + verb: He knows everything about cars. He must work in a garage.", ru: "Состояние или привычка: must / might / can't + глагол: He knows everything about cars. He must work in a garage.", uz: "Holat yoki odat: must / might / can't + fe’l: He knows everything about cars. He must work in a garage." },
          { en: "Questions: use Could…? or Do you think…?: Could it be the postman? Do you think she's ill? (not Must it be…?)", ru: "Вопросы: используйте Could…? или Do you think…?: Could it be the postman? Do you think she's ill? (а не Must it be…?)", uz: "Savollar: Could…? yoki Do you think…? ishlating: Could it be the postman? Do you think she's ill? (Must it be…? emas)" },
          { en: "Don't use can for a guess about one situation: It could be Aziz (not It can be Aziz).", ru: "Не используйте can для предположения о конкретной ситуации: It could be Aziz (а не It can be Aziz).", uz: "Bitta aniq vaziyat haqidagi taxmin uchun can ishlatmang: It could be Aziz (It can be Aziz emas)." },
        ],
        pattern: "modal + be + -ing (now) · modal + verb (state / habit)",
      },
      {
        t: "explain",
        head: { en: "When NOT to use these modals", ru: "Когда эти модальные глаголы НЕ нужны", uz: "Bu modal fe’llar qachon KERAK EMAS" },
        body: {
          en: "If you know something for certain, don't use a modal: just say is or isn't. Don't add to after the modal (must to be is wrong). Don't use maybe and might in the same short sentence: say She might be ill or Maybe she is ill, not Maybe she might be ill. And remember: deduction needs evidence. Always say why you think so.",
          ru: "Если вы знаете что-то точно, модальный глагол не нужен: просто скажите is или isn't. Не ставьте to после модального глагола (must to be — ошибка). Не используйте maybe и might вместе в одном коротком предложении: скажите She might be ill или Maybe she is ill, но не Maybe she might be ill. И помните: для вывода нужны факты. Всегда объясняйте, почему вы так думаете.",
          uz: "Agar biror narsani aniq bilsangiz, modal fe’l kerak emas: shunchaki is yoki isn't deng. Modal fe’ldan keyin to qo‘ymang (must to be — xato). maybe va might ni bitta qisqa gapda birga ishlatmang: She might be ill yoki Maybe she is ill deng, Maybe she might be ill emas. Yana esda tuting: xulosa uchun dalil kerak. Doim nima uchun shunday o‘ylayotganingizni ayting.",
        },
        rules: [
          { en: "You know it: She is at home. (I can see her.)", ru: "Вы знаете точно: She is at home. (Я её вижу.)", uz: "Aniq bilasiz: She is at home. (Men uni ko‘ryapman.)" },
          { en: "Give the evidence: He must be rich — he has three cars.", ru: "Называйте факт: He must be rich — he has three cars.", uz: "Dalilni ayting: He must be rich — he has three cars." },
          { en: "No to: must be, might go, can't know (not must to be).", ru: "Без to: must be, might go, can't know (а не must to be).", uz: "to siz: must be, might go, can't know (must to be emas)." },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "The lights are on. They must be at home.", tr: { ru: "Свет горит. Должно быть, они дома.", uz: "Chiroqlar yonib turibdi. Ular uyda bo‘lsa kerak." }, hl: "must be" },
          { en: "You've been travelling all day. You must be exhausted.", tr: { ru: "Ты весь день в дороге. Ты, наверное, очень устал.", uz: "Kun bo‘yi yo‘ldasan. Juda charchagan bo‘lsang kerak." }, hl: "must be exhausted", note: { en: "A very common, friendly reaction: You must be tired / hungry / so happy!", ru: "Очень частая дружелюбная реакция: You must be tired / hungry / so happy!", uz: "Juda ko‘p ishlatiladigan samimiy munosabat: You must be tired / hungry / so happy!" } },
          { en: "Timur isn't answering his phone. He might be driving.", tr: { ru: "Тимур не отвечает на звонки. Может быть, он за рулём.", uz: "Temur telefonini ko‘tarmayapti. Balki mashina haydayotgandir." }, hl: "might be driving" },
          { en: "Take an umbrella. It may rain later.", tr: { ru: "Возьми зонт. Позже может пойти дождь.", uz: "Soyabon olib ol. Keyinroq yomg‘ir yog‘ishi mumkin." }, hl: "may rain" },
          { en: "That can't be Madina. She's in Moscow this week.", tr: { ru: "Это не может быть Мадина. Она на этой неделе в Москве.", uz: "Bu Madina bo‘lishi mumkin emas. U bu hafta Moskvada." }, hl: "can't be" },
          { en: "Someone's at the door. It could be the delivery man.", tr: { ru: "Кто-то у двери. Может быть, это курьер.", uz: "Eshik oldida kimdir bor. Kuryer bo‘lishi mumkin." }, hl: "could be" },
          { en: "Olga and Anna look so alike. They must be sisters.", tr: { ru: "Ольга и Анна так похожи. Должно быть, они сёстры.", uz: "Olga va Anna bir-biriga juda o‘xshaydi. Ular opa-singil bo‘lsa kerak." }, hl: "must be sisters" },
          { en: "This restaurant is always empty. The food can't be very good.", tr: { ru: "Этот ресторан всегда пустой. Еда там вряд ли хорошая.", uz: "Bu restoran doim bo‘sh. Ovqati unchalik yaxshi bo‘lmasa kerak." }, hl: "can't be very good" },
          { en: "Aziz knows everything about engines. He must work in a garage.", tr: { ru: "Азиз знает всё о двигателях. Должно быть, он работает в автосервисе.", uz: "Aziz dvigatellar haqida hamma narsani biladi. U avtoservisda ishlasa kerak." }, hl: "must work", note: { en: "must + verb (not be + -ing) for a job, a habit or a state.", ru: "must + глагол (не be + -ing) для работы, привычки или состояния.", uz: "Ish, odat yoki holat uchun must + fe’l (be + -ing emas)." } },
          { en: "She might not know about the meeting. Nobody told her.", tr: { ru: "Возможно, она не знает о встрече. Ей никто не сказал.", uz: "Balki u yig‘ilish haqida bilmas. Unga hech kim aytmadi." }, hl: "might not know" },
          { en: "You must show your passport at the border.", tr: { ru: "На границе нужно показать паспорт.", uz: "Chegarada pasportingizni ko‘rsatishingiz shart." }, hl: "must show", note: { en: "This must is obligation (a rule), not a guess.", ru: "Здесь must — обязанность (правило), а не предположение.", uz: "Bu yerda must — majburiyat (qoida), taxmin emas." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "evidence", ipa: "/ˈev.ɪ.dəns/", pos: "noun", def: { en: "facts or things that show that something is true", ru: "факты или вещи, которые показывают, что что-то правда; доказательства", uz: "biror narsa rost ekanini ko‘rsatadigan faktlar yoki narsalar; dalil" }, tr: { ru: "доказательства, факты", uz: "dalil" }, ex: "What's your evidence? Why do you think he's lying?", exTr: { ru: "Какие у тебя доказательства? Почему ты думаешь, что он врёт?", uz: "Dalilingiz nima? Nega uni yolg‘on gapiryapti deb o‘ylaysiz?" } },
          { w: "deduce", ipa: "/dɪˈdjuːs/", pos: "verb", def: { en: "to decide that something is true because of the facts you have", ru: "прийти к выводу, что что-то правда, на основе имеющихся фактов; делать вывод", uz: "mavjud faktlarga qarab biror narsa rost degan qarorga kelmoq; xulosa chiqarmoq" }, tr: { ru: "делать вывод", uz: "xulosa chiqarmoq" }, ex: "From her accent, I deduced that she was from Bukhara.", exTr: { ru: "По её акценту я понял, что она из Бухары.", uz: "Uning talaffuzidan Buxorodan ekanini xulosa qildim." } },
          { w: "guess", ipa: "/ɡes/", pos: "verb / noun", def: { en: "to give an answer when you are not sure it is right", ru: "дать ответ, не будучи уверенным, что он правильный; догадываться", uz: "to‘g‘riligiga ishonchingiz komil bo‘lmagan holda javob bermoq; taxmin qilmoq" }, tr: { ru: "угадывать; догадка", uz: "taxmin qilmoq; taxmin" }, ex: "I don't know her age, but I'd guess she's about thirty.", exTr: { ru: "Я не знаю, сколько ей лет, но, думаю, около тридцати.", uz: "Uning yoshini bilmayman, lekin taxminimcha, o‘ttizlarda." } },
          { w: "certain", ipa: "/ˈsɜː.tən/", pos: "adjective", def: { en: "completely sure", ru: "полностью уверенный", uz: "to‘liq ishongan" }, tr: { ru: "уверенный", uz: "ishonchi komil" }, ex: "Are you certain that you locked the door?", exTr: { ru: "Ты уверен, что запер дверь?", uz: "Eshikni qulflaganingizga ishonchingiz komilmi?" } },
          { w: "possible", ipa: "/ˈpɒs.ə.bəl/", pos: "adjective", def: { en: "it can happen or it can be true", ru: "то, что может случиться или может быть правдой; возможный", uz: "sodir bo‘lishi yoki rost bo‘lishi mumkin bo‘lgan; mumkin" }, tr: { ru: "возможный", uz: "mumkin" }, ex: "It's possible that the train is late.", exTr: { ru: "Возможно, поезд опаздывает.", uz: "Poyezd kechikayotgan bo‘lishi mumkin." } },
          { w: "impossible", ipa: "/ɪmˈpɒs.ə.bəl/", pos: "adjective", def: { en: "it cannot happen or it cannot be true", ru: "то, что не может случиться или не может быть правдой; невозможный", uz: "sodir bo‘lishi yoki rost bo‘lishi mumkin bo‘lmagan; imkonsiz" }, tr: { ru: "невозможный", uz: "imkonsiz" }, ex: "It's impossible to finish all this work by Friday.", exTr: { ru: "Закончить всю эту работу к пятнице невозможно.", uz: "Bu ishlarning hammasini jumagacha tugatish imkonsiz." } },
          { w: "obviously", ipa: "/ˈɒb.vi.əs.li/", pos: "adverb", def: { en: "in a way that is easy to see or understand", ru: "так, что это легко увидеть или понять; очевидно", uz: "ko‘rish yoki tushunish oson bo‘lgan tarzda; shubhasiz, ko‘rinib turibdiki" }, tr: { ru: "очевидно", uz: "ochiq-oydin, shubhasiz" }, ex: "He was obviously nervous: his hands were shaking.", exTr: { ru: "Он явно нервничал: у него дрожали руки.", uz: "U shubhasiz hayajonlanayotgan edi: qo‘llari titrardi." } },
          { w: "explanation", ipa: "/ˌek.spləˈneɪ.ʃən/", pos: "noun", def: { en: "a reason that makes something clear", ru: "причина, которая делает что-то понятным; объяснение", uz: "biror narsani tushunarli qiladigan sabab; izoh" }, tr: { ru: "объяснение", uz: "tushuntirish, izoh" }, ex: "There must be an explanation for the noise.", exTr: { ru: "У этого шума должно быть объяснение.", uz: "Bu shovqinning biror sababi bo‘lsa kerak." } },
          { w: "exhausted", ipa: "/ɪɡˈzɔː.stɪd/", pos: "adjective", def: { en: "extremely tired", ru: "очень сильно уставший; измотанный", uz: "juda qattiq charchagan; holdan toygan" }, tr: { ru: "измотанный", uz: "holdan toygan" }, ex: "After the night shift, the nurses were exhausted.", exTr: { ru: "После ночной смены медсёстры были измотаны.", uz: "Tungi smenadan keyin hamshiralar holdan toygan edi." } },
          { w: "alike", ipa: "/əˈlaɪk/", pos: "adjective", def: { en: "similar; looking almost the same", ru: "похожий; выглядящий почти одинаково", uz: "o‘xshash; deyarli bir xil ko‘rinadigan" }, tr: { ru: "похожий", uz: "o‘xshash" }, ex: "The twins are so alike that I can't tell them apart.", exTr: { ru: "Близнецы так похожи, что я не могу их различить.", uz: "Egizaklar shunchalik o‘xshashki, ularni ajrata olmayman." } },
          { w: "be joking", ipa: "/bi ˈdʒəʊ.kɪŋ/", pos: "phrase", def: { en: "to say something that is not serious; You must be joking! = I can't believe it!", ru: "говорить что-то несерьёзное; You must be joking! = Не может быть! Ты шутишь!", uz: "jiddiy bo‘lmagan gap aytmoq; You must be joking! = Ishonmayman! Hazillashyapsan!" }, tr: { ru: "шутить", uz: "hazillashmoq" }, ex: "Two hundred dollars for a T-shirt? You must be joking!", exTr: { ru: "Двести долларов за футболку? Ты шутишь!", uz: "Futbolka uchun ikki yuz dollar? Hazillashyapsan!" } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Timur, come here. There's a big box outside our door. Did you order something?", tr: { ru: "Тимур, иди сюда. У нашей двери большая коробка. Ты что-то заказывал?", uz: "Temur, bu yoqqa kel. Eshigimiz oldida katta quti turibdi. Biror narsa buyurtma qildingmi?" } },
          { who: "Timur", voice: "m", text: "No, I didn't. It must be for you. You order something online every week!", tr: { ru: "Нет. Должно быть, это тебе. Ты каждую неделю что-то заказываешь в интернете!", uz: "Yo‘q. Senga bo‘lsa kerak. Sen har hafta internetdan biror narsa buyurtma qilasan!" } },
          { who: "Madina", voice: "f", text: "It can't be mine. My new shoes arrived yesterday, and I haven't ordered anything since then.", tr: { ru: "Это не может быть моё. Мои новые туфли пришли вчера, и с тех пор я ничего не заказывала.", uz: "Meniki bo‘lishi mumkin emas. Yangi tuflilarim kecha keldi, shundan beri hech narsa buyurtma qilmadim." } },
          { who: "Timur", voice: "m", text: "Hmm. Is there a name on it?", tr: { ru: "Хм. На ней есть имя?", uz: "Hmm. Ustida ism bormi?" } },
          { who: "Madina", voice: "f", text: "No name, just our address. And it's really heavy. It might be books.", tr: { ru: "Имени нет, только наш адрес. И она очень тяжёлая. Может быть, там книги.", uz: "Ism yo‘q, faqat manzilimiz. Juda og‘ir ham. Ichida kitoblar bo‘lishi mumkin." } },
          { who: "Timur", voice: "m", text: "Or it could be a present. My parents said they were going to send us something for the new flat.", tr: { ru: "Или это может быть подарок. Мои родители говорили, что пришлют нам что-нибудь для новой квартиры.", uz: "Yoki sovg‘a bo‘lishi mumkin. Ota-onam yangi kvartira uchun bizga biror narsa yuborishlarini aytgandi." } },
          { who: "Madina", voice: "f", text: "Wait, I can hear something inside. It's ticking!", tr: { ru: "Подожди, я что-то слышу внутри. Оно тикает!", uz: "To‘xta, ichida nimadir eshitilyapti. Chiqillayapti!" } },
          { who: "Timur", voice: "m", text: "Ticking? Oh, I know! It must be the old clock from my grandmother's house. She promised it to me.", tr: { ru: "Тикает? А, я знаю! Должно быть, это старые часы из бабушкиного дома. Она мне их обещала.", uz: "Chiqillayaptimi? Ha, bildim! Bu buvimning uyidagi eski soat bo‘lsa kerak. U menga va’da qilgandi." } },
          { who: "Madina", voice: "f", text: "Well, your grandmother must be very strong. This box weighs a ton!", tr: { ru: "Ну, твоя бабушка, должно быть, очень сильная. Эта коробка весит целую тонну!", uz: "Unda buving juda kuchli bo‘lsa kerak. Bu quti bir tonna keladi!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "He mustn't be at home — his car isn't there.", right: "He can't be at home — his car isn't there.",
            why: { en: "For a negative deduction use can't. mustn't means \"it is not allowed\": You mustn't park here.", ru: "Для отрицательного вывода используйте can't. mustn't значит «нельзя»: You mustn't park here.", uz: "Inkor xulosa uchun can't ishlating. mustn't «mumkin emas, taqiqlangan» degani: You mustn't park here." },
          },
          {
            wrong: "She must to be tired.", right: "She must be tired.",
            why: { en: "Modal verbs are followed by the infinitive without to.", ru: "После модальных глаголов инфинитив ставится без to.", uz: "Modal fe’llardan keyin to siz infinitiv keladi." },
          },
          {
            wrong: "It can be Aziz at the door.", right: "It could / might be Aziz at the door.",
            why: { en: "For a guess about one particular situation, use could, might or may, not can. (Russian «может быть» is not can here.)", ru: "Для предположения о конкретной ситуации используйте could, might или may, а не can. («Может быть» здесь — не can.)", uz: "Bitta aniq vaziyat haqidagi taxmin uchun can emas, could, might yoki may ishlating." },
          },
          {
            wrong: "He must be work now.", right: "He must be working now.",
            why: { en: "For an action happening now, use must be + -ing.", ru: "Для действия, которое происходит сейчас, используйте must be + -ing.", uz: "Hozir bo‘layotgan harakat uchun must be + -ing ishlating." },
          },
          {
            wrong: "Maybe she might be ill.", right: "She might be ill. / Maybe she is ill.",
            why: { en: "maybe and might mean the same thing here, so use only one of them.", ru: "maybe и might здесь значат одно и то же, поэтому используйте что-то одно.", uz: "Bu yerda maybe va might bir xil ma’noni beradi, shuning uchun faqat bittasini ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e1", kind: "mc", instr: CHOOSE,
          prompt: "Madina has just run ten kilometres in the heat. She ___ be exhausted.",
          options: ["must", "can't", "mustn't"], answer: 0,
          wrong: {
            1: { en: "can't = I'm sure it isn't true. After ten kilometres in the heat, she is surely tired.", ru: "can't = я уверен, что это не так. После десяти километров в жару она точно устала.", uz: "can't = bunday emasligiga ishonchim komil. Issiqda o‘n kilometrdan keyin u albatta charchagan." },
            2: { en: "mustn't means \"not allowed\". It is never used for guesses.", ru: "mustn't значит «нельзя». Для предположений его не используют.", uz: "mustn't «mumkin emas» degani. Taxmin uchun ishlatilmaydi." },
          },
          hint: { en: "The evidence makes you almost 100% sure.", ru: "Факты делают вас почти уверенным на 100 %.", uz: "Dalil sizni deyarli 100 % ishontiradi." },
          why: { en: "Strong evidence + positive guess = must: She must be exhausted.", ru: "Сильный факт + утвердительный вывод = must: She must be exhausted.", uz: "Kuchli dalil + bo‘lishli xulosa = must: She must be exhausted." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e2", kind: "mc", instr: CHOOSE,
          prompt: "The lights are off and nobody is answering the door. They ___ be at home.",
          options: ["can't", "must", "mustn't"], answer: 0,
          wrong: { 2: { en: "mustn't = it is not allowed. For \"I'm sure it isn't true\" use can't.", ru: "mustn't = запрещено. Для «я уверен, что это не так» используйте can't.", uz: "mustn't = taqiqlangan. «Bunday emasligiga ishonchim komil» uchun can't ishlating." } },
          hint: { en: "You are almost sure they are NOT at home.", ru: "Вы почти уверены, что их НЕТ дома.", uz: "Ular uyda EMASligiga deyarli ishonchingiz komil." },
          why: { en: "Negative deduction = can't: They can't be at home.", ru: "Отрицательный вывод = can't: They can't be at home.", uz: "Inkor xulosa = can't: They can't be at home." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e3", kind: "mc", instr: CHOOSE,
          prompt: "I'm not sure where Tom is. He ___ be in the library, or he ___ be at the gym.",
          options: ["might … could", "must … must", "can't … can't"], answer: 0,
          hint: { en: "Two possibilities, and you are not sure.", ru: "Две возможности, и вы не уверены.", uz: "Ikki ehtimol bor va ishonchingiz komil emas." },
          why: { en: "When there are several possibilities, use might / may / could. He can't be in two places, so must … must is illogical.", ru: "Когда возможностей несколько, используйте might / may / could. Он не может быть в двух местах сразу, поэтому must … must нелогично.", uz: "Bir nechta ehtimol bo‘lsa, might / may / could ishlating. U ikki joyda bir vaqtda bo‘la olmaydi, shuning uchun must … must mantiqsiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e4", kind: "match",
          instr: { en: "Match each sentence with its meaning.", ru: "Соедините каждое предложение с его значением.", uz: "Har bir gapni ma’nosi bilan moslang." },
          pairs: [
            { en: "He must be at home.", m: { en: "I'm sure he is at home.", ru: "Я уверен, что он дома.", uz: "Uning uyda ekaniga ishonchim komil." } },
            { en: "He might be at home.", m: { en: "Perhaps he is at home.", ru: "Возможно, он дома.", uz: "Balki u uydadir." } },
            { en: "He can't be at home.", m: { en: "I'm sure he isn't at home.", ru: "Я уверен, что его нет дома.", uz: "Uning uyda emasligiga ishonchim komil." } },
            { en: "He might not be at home.", m: { en: "Perhaps he isn't at home.", ru: "Возможно, его нет дома.", uz: "Balki u uyda emasdir." } },
            { en: "He must stay at home.", m: { en: "It's necessary for him to stay at home.", ru: "Ему необходимо оставаться дома.", uz: "Uning uyda qolishi shart." } },
          ],
          hint: { en: "Look carefully: the last one has no be — it is obligation.", ru: "Посмотрите внимательно: в последнем нет be — это обязанность.", uz: "Diqqat bilan qarang: oxirgisida be yo‘q — bu majburiyat." },
          why: { en: "must = sure yes, might = possible, can't = sure no, might not = possibly no. must stay is a rule, not a guess.", ru: "must = точно да, might = возможно, can't = точно нет, might not = возможно, нет. must stay — правило, а не предположение.", uz: "must = albatta ha, might = mumkin, can't = albatta yo‘q, might not = balki yo‘q. must stay — qoida, taxmin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e5", kind: "fill",
          instr: { en: "Complete with must, might or can't.", ru: "Дополните словом must, might или can't.", uz: "must, might yoki can't bilan to‘ldiring." },
          prompt: "You've worked for twelve hours without a break. You ___ be hungry!",
          answer: ["must"],
          tr: { ru: "Ты работал двенадцать часов без перерыва. Ты, наверное, голодный!", uz: "O‘n ikki soat tanaffussiz ishlading. Qorning ochgan bo‘lsa kerak!" },
          hint: { en: "Twelve hours without food — how sure are you?", ru: "Двенадцать часов без еды — насколько вы уверены?", uz: "O‘n ikki soat ovqatsiz — qanchalik ishonchingiz komil?" },
          why: { en: "The evidence is very strong, so must: You must be hungry!", ru: "Факт очень весомый, поэтому must: You must be hungry!", uz: "Dalil juda kuchli, shuning uchun must: You must be hungry!" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e6", kind: "fill",
          instr: { en: "Complete with must, might or can't.", ru: "Дополните словом must, might или can't.", uz: "must, might yoki can't bilan to‘ldiring." },
          prompt: "That ___ be Olga's car. She sold her car last year and now she takes the metro.",
          answer: ["can't", "cannot", "couldn't", "could not"],
          tr: { ru: "Это не может быть машина Ольги. Она продала машину в прошлом году и теперь ездит на метро.", uz: "Bu Olganing mashinasi bo‘lishi mumkin emas. U mashinasini o‘tgan yili sotgan, hozir metroda yuradi." },
          hint: { en: "She doesn't have a car any more.", ru: "У неё больше нет машины.", uz: "Uning endi mashinasi yo‘q." },
          why: { en: "You are sure it isn't true: That can't be Olga's car.", ru: "Вы уверены, что это не так: That can't be Olga's car.", uz: "Bunday emasligiga ishonchingiz komil: That can't be Olga's car." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e7", kind: "fill", instr: FILL_VERB,
          prompt: "Aziz isn't answering his phone. He might ___ (drive).",
          answer: ["be driving"],
          tr: { ru: "Азиз не отвечает на звонки. Может быть, он за рулём.", uz: "Aziz telefonini ko‘tarmayapti. Balki mashina haydayotgandir." },
          hint: { en: "An action happening now: be + -ing. Two words.", ru: "Действие происходит сейчас: be + -ing. Два слова.", uz: "Hozir bo‘layotgan harakat: be + -ing. Ikki so‘z." },
          why: { en: "modal + be + -ing for an action in progress: He might be driving.", ru: "Модальный глагол + be + -ing для действия в процессе: He might be driving.", uz: "Davom etayotgan harakat uchun modal fe’l + be + -ing: He might be driving." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e8", kind: "fill", instr: FILL_VERB,
          prompt: "My grandparents have been married for fifty years. They must ___ (know) each other very well.",
          answer: ["know"],
          tr: { ru: "Мои бабушка и дедушка женаты пятьдесят лет. Они, должно быть, очень хорошо знают друг друга.", uz: "Buvim va bobom ellik yildan beri turmush qurgan. Ular bir-birini juda yaxshi bilsa kerak." },
          hint: { en: "know is a state verb: no -ing. One word.", ru: "know — глагол состояния: без -ing. Одно слово.", uz: "know — holat fe’li: -ing siz. Bitta so‘z." },
          why: { en: "For a state (not an action in progress), use modal + verb: They must know each other very well.", ru: "Для состояния (а не действия в процессе) используйте модальный глагол + глагол: They must know each other very well.", uz: "Holat uchun (davom etayotgan harakat emas) modal fe’l + fe’l ishlating: They must know each other very well." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Someone is knocking at the door, and you aren't expecting anyone. Which sentences are correct?",
          options: ["It might be the neighbour.", "It could be the neighbour.", "It may be the neighbour.", "It can be the neighbour.", "It must to be the neighbour."], answer: [0, 1, 2],
          hint: { en: "Two of them have a grammar problem.", ru: "В двух есть грамматическая ошибка.", uz: "Ikkitasida grammatik xato bor." },
          why: { en: "might, could and may all show possibility. can is not used for a guess about one situation, and must is never followed by to.", ru: "might, could и may выражают возможность. can не используется для предположения о конкретной ситуации, а после must никогда не ставится to.", uz: "might, could va may ehtimolni bildiradi. can bitta aniq vaziyat haqidagi taxmin uchun ishlatilmaydi, must dan keyin esa hech qachon to kelmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e10", kind: "mc", instr: CHOOSE,
          prompt: "In which sentence is must a deduction (a guess), not a rule?",
          options: ["You must wear a seatbelt in the car.", "You must be Anna's brother. You look just like her!", "Students must arrive before nine."], answer: 1,
          hint: { en: "Which one means \"I'm sure that…\"?", ru: "Какое значит «я уверен, что…»?", uz: "Qaysi biri «ishonchim komilki…» degani?" },
          why: { en: "You must be Anna's brother = I'm sure you are, because you look like her. The other two are rules (obligation).", ru: "You must be Anna's brother = я уверен, что ты её брат, потому что вы похожи. Два других — правила (обязанность).", uz: "You must be Anna's brother = akasi ekaningga ishonchim komil, chunki unga o‘xshaysan. Qolgan ikkitasi qoidalar (majburiyat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e11", kind: "order", instr: ORDER_Q,
          words: ["Where", "do", "you", "think", "she", "might", "be?"],
          tr: { ru: "Как ты думаешь, где она может быть?", uz: "Sizningcha, u qayerda bo‘lishi mumkin?" },
          hint: { en: "Where + do you think + subject + modal + be.", ru: "Where + do you think + подлежащее + модальный глагол + be.", uz: "Where + do you think + ega + modal fe’l + be." },
          why: { en: "After do you think, use statement word order: she might be. Where do you think she might be?", ru: "После do you think — прямой порядок слов: she might be. Where do you think she might be?", uz: "do you think dan keyin darak gap tartibi: she might be. Where do you think she might be?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e12", kind: "order", instr: ORDER,
          words: ["It's", "so", "quiet", "that", "the", "children", "must", "be", "asleep."],
          tr: { ru: "Так тихо, что дети, должно быть, спят.", uz: "Shunchalik jimjitki, bolalar uxlab qolgan bo‘lsa kerak." },
          hint: { en: "Start with the evidence: It's so quiet that…", ru: "Начните с факта: It's so quiet that…", uz: "Daliddan boshlang: It's so quiet that…" },
          why: { en: "Evidence (It's so quiet) + deduction (the children must be asleep).", ru: "Факт (It's so quiet) + вывод (the children must be asleep).", uz: "Dalil (It's so quiet) + xulosa (the children must be asleep)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e13", kind: "fix", instr: FIX,
          sentence: "He mustn't be at home because his car isn't outside.", at: 1, answer: ["can't", "cannot", "couldn't"],
          hint: { en: "mustn't is for rules, not guesses.", ru: "mustn't — для правил, а не для предположений.", uz: "mustn't — qoidalar uchun, taxminlar uchun emas." },
          why: { en: "Negative deduction = can't: He can't be at home because his car isn't outside.", ru: "Отрицательный вывод = can't: He can't be at home because his car isn't outside.", uz: "Inkor xulosa = can't: He can't be at home because his car isn't outside." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e14", kind: "fix", instr: FIX,
          sentence: "Somebody is ringing the bell. It can be the postman.", at: 6, answer: ["could", "might", "may", "must"],
          hint: { en: "This is a guess about one situation.", ru: "Это предположение о конкретной ситуации.", uz: "Bu bitta aniq vaziyat haqidagi taxmin." },
          why: { en: "Use could / might / may (possible) or must (sure) for a guess, not can: It could be the postman.", ru: "Для предположения используйте could / might / may (возможно) или must (уверен), а не can: It could be the postman.", uz: "Taxmin uchun can emas, could / might / may (mumkin) yoki must (ishonchim komil) ishlating: It could be the postman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e15", kind: "fix", instr: FIX,
          sentence: "Timur isn't here yet. He must be work late again.", at: 7, answer: ["working"],
          hint: { en: "An action happening now.", ru: "Действие, которое происходит сейчас.", uz: "Hozir bo‘layotgan harakat." },
          why: { en: "must be + -ing: He must be working late again.", ru: "must be + -ing: He must be working late again.", uz: "must be + -ing: He must be working late again." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e16", kind: "listen", instr: LISTEN,
          say: "Dilnoza has been studying since six o'clock this morning, so she must be really tired now.",
          prompt: "How sure is the speaker that Dilnoza is tired?",
          options: ["Very sure", "Not sure at all", "Sure that she isn't tired"], answer: 0,
          wrong: { 2: { en: "That would be can't be tired. The speaker said must.", ru: "Это было бы can't be tired. Говорящий сказал must.", uz: "Bu can't be tired bo‘lardi. Gapiruvchi must dedi." } },
          hint: { en: "Listen for the modal verb.", ru: "Слушайте модальный глагол.", uz: "Modal fe’lga quloq soling." },
          why: { en: "must be tired = the speaker is almost 100% sure, because Dilnoza has been studying since six.", ru: "must be tired = говорящий почти уверен на 100 %, потому что Дильноза занимается с шести утра.", uz: "must be tired = gapiruvchi deyarli 100 % ishonadi, chunki Dilnoza ertalab oltidan beri o‘qiyapti." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e17", kind: "listen", instr: LISTEN,
          say: "That can't be the bus to Samarkand. It only leaves at nine, and it's half past eight now.",
          prompt: "What does the speaker think?",
          options: ["It's definitely not the Samarkand bus.", "It's probably the Samarkand bus.", "The Samarkand bus is late."], answer: 0,
          hint: { en: "can't = sure it isn't true.", ru: "can't = уверен, что это не так.", uz: "can't = bunday emasligiga ishonchi komil." },
          why: { en: "The bus leaves at nine and it's only half past eight, so it can't be the Samarkand bus.", ru: "Автобус отправляется в девять, а сейчас только половина девятого, поэтому это не может быть автобус в Самарканд.", uz: "Avtobus soat to‘qqizda jo‘naydi, hozir esa endi sakkiz yarim, shuning uchun bu Samarqand avtobusi bo‘lishi mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e18", kind: "dict", instr: DICT,
          say: "You must be joking!",
          answer: ["You must be joking!", "You must be joking"],
          hint: { en: "Four words. A reaction to surprising news.", ru: "Четыре слова. Реакция на удивительную новость.", uz: "To‘rt so‘z. Kutilmagan yangilikka munosabat." },
          why: { en: "You must be joking! = I can't believe it! (must = deduction).", ru: "You must be joking! = Не может быть! (must = вывод).", uz: "You must be joking! = Ishonmayman! (must = xulosa)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-e19", kind: "dict", instr: DICT,
          say: "She might not know the answer.",
          answer: ["She might not know the answer.", "She mightn't know the answer."],
          hint: { en: "Six words. might + not + verb.", ru: "Шесть слов. might + not + глагол.", uz: "Olti so‘z. might + not + fe’l." },
          why: { en: "might not = perhaps she doesn't know.", ru: "might not = возможно, она не знает.", uz: "might not = balki u bilmas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Stress the modal verb a little, and say must be as /ˈmʌs bi/ (the t is almost silent).",
          ru: "Послушайте и повторите. Немного выделяйте модальный глагол голосом и произносите must be как /ˈmʌs bi/ (t почти не слышно).",
          uz: "Tinglang va takrorlang. Modal fe’lni biroz urg‘u bilan ayting, must be ni /ˈmʌs bi/ deb talaffuz qiling (t deyarli eshitilmaydi).",
        },
        lines: [
          { voice: "f", text: "The lights are on. They must be at home.", tr: { ru: "Свет горит. Должно быть, они дома.", uz: "Chiroqlar yonib turibdi. Ular uyda bo‘lsa kerak." } },
          { voice: "m", text: "He isn't answering. He might be driving.", tr: { ru: "Он не отвечает. Может быть, он за рулём.", uz: "U javob bermayapti. Balki mashina haydayotgandir." } },
          { voice: "f2", text: "That can't be Madina. She's in Moscow.", tr: { ru: "Это не может быть Мадина. Она в Москве.", uz: "Bu Madina bo‘lishi mumkin emas. U Moskvada." } },
          { voice: "m2", text: "It could be a present from my parents.", tr: { ru: "Это может быть подарок от моих родителей.", uz: "Bu ota-onamdan sovg‘a bo‘lishi mumkin." } },
          { voice: "f", text: "You've been travelling all day. You must be exhausted!", tr: { ru: "Ты весь день в дороге. Ты, наверное, совсем без сил!", uz: "Kun bo‘yi yo‘ldasan. Holdan toygan bo‘lsang kerak!" } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "You find a bag on a bus. Inside there is: a Russian–English dictionary, a ticket to London for next Monday, a photo of two small children, a box of medicine and a notebook full of maths problems. Write a paragraph (at least 100 words) about the owner. Use must, might / could and can't, and give your evidence each time.",
          ru: "Вы нашли сумку в автобусе. Внутри: русско-английский словарь, билет в Лондон на следующий понедельник, фотография двух маленьких детей, упаковка лекарства и тетрадь с задачами по математике. Напишите абзац (не меньше 100 слов) о владельце. Используйте must, might / could и can't и каждый раз называйте факт, на котором основан вывод.",
          uz: "Avtobusda sumka topib oldingiz. Ichida: ruscha-inglizcha lug‘at, kelasi dushanbaga Londonga chipta, ikki kichkina bolaning surati, bir quti dori va matematika masalalari bilan to‘la daftar bor. Egasi haqida kamida 100 so‘zli xatboshi yozing. must, might / could va can't ishlating va har safar dalilingizni ayting.",
        },
        tips: [
          { en: "Give evidence + deduction: The owner must… because…", ru: "Факт + вывод: The owner must… because…", uz: "Dalil + xulosa: The owner must… because…" },
          { en: "Use can't (not mustn't) for \"I'm sure it isn't true\".", ru: "Для «я уверен, что это не так» используйте can't (а не mustn't).", uz: "«Bunday emasligiga ishonchim komil» uchun can't ishlating (mustn't emas)." },
          { en: "Use must be + -ing for an action now: He must be looking for it.", ru: "Для действия сейчас используйте must be + -ing: He must be looking for it.", uz: "Hozirgi harakat uchun must be + -ing ishlating: He must be looking for it." },
        ],
        model: "I think the owner must be Russian or must speak Russian, because there is a Russian–English dictionary in the bag. The ticket shows that he or she is going to London next Monday, so the owner might be a student or a businessperson. The photo of two small children is interesting. They could be the owner's children, or they might be younger brothers and sisters. The notebook is full of maths problems, so the owner must be a maths teacher or a student. He or she can't be very old, because the handwriting looks young. The medicine might be for a cold. Right now the owner must be looking for this bag everywhere!",
        modelTr: {
          ru: "Думаю, владелец, должно быть, русский или говорит по-русски, потому что в сумке русско-английский словарь. Билет показывает, что он или она едет в Лондон в следующий понедельник, поэтому владелец может быть студентом или бизнесменом. Фотография двух маленьких детей интересная. Это могут быть дети владельца, а может быть, младшие братья и сёстры. Тетрадь полна задач по математике, значит, владелец, скорее всего, учитель математики или студент. Он или она не может быть очень пожилым человеком, потому что почерк выглядит молодым. Лекарство, возможно, от простуды. Прямо сейчас владелец, должно быть, повсюду ищет эту сумку!",
          uz: "Menimcha, egasi rus bo‘lsa yoki ruscha gapirsa kerak, chunki sumkada ruscha-inglizcha lug‘at bor. Chipta uning kelasi dushanba Londonga ketayotganini ko‘rsatadi, shuning uchun egasi talaba yoki tadbirkor bo‘lishi mumkin. Ikki kichkina bolaning surati qiziq. Ular egasining farzandlari bo‘lishi mumkin, yoki balki uka-singillaridir. Daftar matematika masalalariga to‘la, demak, egasi matematika o‘qituvchisi yoki talaba bo‘lsa kerak. U juda keksa bo‘lishi mumkin emas, chunki husnixati yoshlarnikiga o‘xshaydi. Dori shamollash uchun bo‘lishi mumkin. Hozir egasi bu sumkani hamma joydan qidirayotgan bo‘lsa kerak!",
        },
      },
    ],
    quiz: [
      {
        id: "b1-deduce-q1", kind: "mc", instr: CHOOSE,
        prompt: "Aziz has three cars and a house by the sea. He ___ be rich.",
        options: ["must", "can't", "mustn't", "must to"], answer: 0,
        hint: { en: "Strong evidence, positive guess.", ru: "Сильный факт, утвердительный вывод.", uz: "Kuchli dalil, bo‘lishli xulosa." },
        why: { en: "I'm sure it's true → must: He must be rich.", ru: "Я уверен, что это так → must: He must be rich.", uz: "Bunga ishonchim komil → must: He must be rich." },
      },
      {
        id: "b1-deduce-q2", kind: "mc", instr: CHOOSE,
        prompt: "Anna is a doctor? She ___ be! She's only fifteen.",
        options: ["can't", "must", "might"], answer: 0,
        hint: { en: "A fifteen-year-old doctor is impossible.", ru: "Пятнадцатилетний врач — это невозможно.", uz: "O‘n besh yoshli shifokor — imkonsiz." },
        why: { en: "You are sure it isn't true → can't: She can't be a doctor.", ru: "Вы уверены, что это не так → can't: She can't be a doctor.", uz: "Bunday emasligiga ishonchingiz komil → can't: She can't be a doctor." },
      },
      {
        id: "b1-deduce-q3", kind: "fill", instr: FILL_VERB,
        prompt: "Listen! Someone is in the kitchen. It must be Mum. She must ___ (cook) dinner.",
        answer: ["be cooking"],
        tr: { ru: "Слушай! Кто-то на кухне. Должно быть, мама. Она, наверное, готовит ужин.", uz: "Eshit! Oshxonada kimdir bor. Oyim bo‘lsa kerak. Kechki ovqat tayyorlayotgan bo‘lsa kerak." },
        hint: { en: "An action happening now. Two words.", ru: "Действие происходит сейчас. Два слова.", uz: "Hozir bo‘layotgan harakat. Ikki so‘z." },
        why: { en: "must be + -ing: She must be cooking dinner.", ru: "must be + -ing: She must be cooking dinner.", uz: "must be + -ing: She must be cooking dinner." },
      },
      {
        id: "b1-deduce-q4", kind: "fix", instr: FIX,
        sentence: "Olga mustn't be ill. I saw her at the gym an hour ago.", at: 1, answer: ["can't", "cannot", "couldn't"],
        hint: { en: "Which modal means \"I'm sure it isn't true\"?", ru: "Какой модальный глагол значит «я уверен, что это не так»?", uz: "Qaysi modal fe’l «bunday emasligiga ishonchim komil» degani?" },
        why: { en: "Negative deduction is can't: Olga can't be ill.", ru: "Отрицательный вывод — can't: Olga can't be ill.", uz: "Inkor xulosa — can't: Olga can't be ill." },
      },
      {
        id: "b1-deduce-q5", kind: "mc", instr: CHOOSE,
        prompt: "\"Where's Timur?\" \"I'm not sure. He ___ be at the library.\"",
        options: ["may", "must", "can"], answer: 0,
        wrong: {
          1: { en: "must means you are sure, but the speaker says I'm not sure.", ru: "must значит, что вы уверены, а говорящий говорит I'm not sure.", uz: "must ishonchingiz komilligini bildiradi, gapiruvchi esa I'm not sure deyapti." },
          2: { en: "can isn't used for a guess about one situation.", ru: "can не используется для предположения о конкретной ситуации.", uz: "can bitta aniq vaziyat haqidagi taxmin uchun ishlatilmaydi." },
        },
        hint: { en: "I'm not sure = about 50%.", ru: "I'm not sure = около 50 %.", uz: "I'm not sure = taxminan 50 %." },
        why: { en: "Possibility → may / might / could: He may be at the library.", ru: "Возможность → may / might / could: He may be at the library.", uz: "Ehtimol → may / might / could: He may be at the library." },
      },
    ],
  },
  {
    id: "b1-past-oblig", level: "b1", unit: "b1-u8", title: "had to and could",
    mins: 20, skills: ["grammar", "listening", "writing"],
    goal: {
      en: "You will be able to talk about obligation in the past with had to / didn't have to, about past ability and permission with could / couldn't / was allowed to, and use managed to or was able to for one difficult success.",
      ru: "Вы научитесь говорить о прошлых обязанностях с помощью had to / didn't have to, о прошлых умениях и разрешениях с помощью could / couldn't / was allowed to, а также использовать managed to или was able to, когда что-то трудное удалось один раз.",
      uz: "Siz o‘tmishdagi majburiyatlar haqida had to / didn't have to bilan, o‘tmishdagi qobiliyat va ruxsat haqida could / couldn't / was allowed to bilan gapirishni, bir martalik qiyin muvaffaqiyat uchun esa managed to yoki was able to ni ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Past obligation: had to, didn't have to", ru: "Обязанность в прошлом: had to, didn't have to", uz: "O‘tmishdagi majburiyat: had to, didn't have to" },
        body: {
          en: "must has no past form. To say that something was necessary in the past, use had to + verb for all persons (I / you / he / we / they had to). For \"it wasn't necessary\", use didn't have to. Questions use did: Did you have to…? There is no \"musted\" and no \"hadn't to\". Also remember: mustn't (it's not allowed) has no past form either. For the past, say wasn't allowed to or couldn't.",
          ru: "У must нет формы прошедшего времени. Чтобы сказать, что что-то было необходимо в прошлом, используйте had to + глагол для всех лиц (I / you / he / we / they had to). Для «не нужно было» используйте didn't have to. Вопросы строятся с did: Did you have to…? Форм «musted» и «hadn't to» не существует. Помните: у mustn't (нельзя) тоже нет прошедшей формы. В прошлом говорят wasn't allowed to или couldn't.",
          uz: "must ning o‘tgan zamon shakli yo‘q. O‘tmishda biror narsa zarur bo‘lganini aytish uchun barcha shaxslar uchun had to + fe’l ishlating (I / you / he / we / they had to). «Kerak emas edi» uchun didn't have to ishlating. Savollar did bilan tuziladi: Did you have to…? «musted» yoki «hadn't to» degan shakllar yo‘q. Esda tuting: mustn't (mumkin emas) ning ham o‘tgan zamon shakli yo‘q. O‘tmish uchun wasn't allowed to yoki couldn't deng.",
        },
        rules: [
          { en: "+ I had to get up at five yesterday.", ru: "+ I had to get up at five yesterday. (Вчера мне пришлось встать в пять.)", uz: "+ I had to get up at five yesterday. (Kecha soat beshda turishimga to‘g‘ri keldi.)" },
          { en: "− We didn't have to wear a uniform. (It wasn't necessary.)", ru: "− We didn't have to wear a uniform. (Не нужно было носить форму.)", uz: "− We didn't have to wear a uniform. (Forma kiyish shart emas edi.)" },
          { en: "? Did you have to pay? — Yes, I did. / No, I didn't.", ru: "? Did you have to pay? — Yes, I did. / No, I didn't.", uz: "? Did you have to pay? — Yes, I did. / No, I didn't." },
          { en: "Prohibition in the past: We weren't allowed to / couldn't use phones. (not mustn't, not didn't have to)", ru: "Запрет в прошлом: We weren't allowed to / couldn't use phones. (а не mustn't и не didn't have to)", uz: "O‘tmishdagi taqiq: We weren't allowed to / couldn't use phones. (mustn't ham, didn't have to ham emas)" },
        ],
        pattern: "had to + verb · didn't have to + verb · Did … have to + verb?",
      },
      {
        t: "explain",
        head: { en: "Past ability and permission: could, was able to, managed to", ru: "Умение и разрешение в прошлом: could, was able to, managed to", uz: "O‘tmishdagi qobiliyat va ruxsat: could, was able to, managed to" },
        body: {
          en: "Use could / couldn't for general ability in the past: When I was six, I could swim. But for one particular success in a difficult situation, don't use could. Use managed to or was / were able to: The exam was hard, but I managed to pass. In the negative, couldn't is fine for both: I couldn't open the door. could and was allowed to also talk about past permission: As children, we could / were allowed to stay up late on Saturdays.",
          ru: "Используйте could / couldn't для общего умения в прошлом: When I was six, I could swim. Но если речь идёт о конкретном успехе в трудной ситуации (удалось один раз), could не используют. Говорят managed to или was / were able to: The exam was hard, but I managed to pass (мне удалось сдать). В отрицании couldn't подходит в обоих случаях: I couldn't open the door. Could и was allowed to также говорят о разрешении в прошлом: As children, we could / were allowed to stay up late on Saturdays.",
          uz: "O‘tmishdagi umumiy qobiliyat uchun could / couldn't ishlating: When I was six, I could swim. Lekin qiyin vaziyatdagi bitta aniq muvaffaqiyat (bir marta uddalagan) uchun could ishlatilmaydi. managed to yoki was / were able to deyiladi: The exam was hard, but I managed to pass (topshirishga muvaffaq bo‘ldim). Inkorda couldn't ikkala holatda ham to‘g‘ri: I couldn't open the door. could va was allowed to o‘tmishdagi ruxsat haqida ham gapiradi: As children, we could / were allowed to stay up late on Saturdays.",
        },
        rules: [
          { en: "General ability: My grandmother could speak four languages.", ru: "Общее умение: My grandmother could speak four languages.", uz: "Umumiy qobiliyat: My grandmother could speak four languages." },
          { en: "One success: The road was closed, but we managed to get home. / we were able to get home. (not we could get home)", ru: "Один успешный случай: The road was closed, but we managed to get home. / we were able to get home. (а не we could get home)", uz: "Bir martalik muvaffaqiyat: The road was closed, but we managed to get home. / we were able to get home. (we could get home emas)" },
          { en: "Negative (both): I couldn't find my keys this morning.", ru: "Отрицание (оба случая): I couldn't find my keys this morning.", uz: "Inkor (ikkala holat): I couldn't find my keys this morning." },
          { en: "Permission: We could / were allowed to go out after dinner. We weren't allowed to watch TV.", ru: "Разрешение: We could / were allowed to go out after dinner. We weren't allowed to watch TV.", uz: "Ruxsat: We could / were allowed to go out after dinner. We weren't allowed to watch TV." },
        ],
        pattern: "could (in general) · managed to / was able to (one success) · couldn't (both)",
      },
      {
        t: "explain",
        head: { en: "didn't have to or wasn't allowed to?", ru: "didn't have to или wasn't allowed to?", uz: "didn't have to yoki wasn't allowed to?" },
        body: {
          en: "These two look similar but mean very different things. didn't have to = it wasn't necessary, but you could do it if you wanted. wasn't allowed to / couldn't = it was against the rules. Compare: We didn't have to wear a tie (we could choose). We weren't allowed to wear jeans (jeans were forbidden).",
          ru: "Эти две формы похожи, но значат совсем разное. didn't have to = не было необходимости, но при желании можно было. wasn't allowed to / couldn't = это было запрещено правилами. Сравните: We didn't have to wear a tie (можно было выбирать). We weren't allowed to wear jeans (джинсы были запрещены).",
          uz: "Bu ikki shakl o‘xshash ko‘rinadi, lekin ma’nosi butunlay boshqa. didn't have to = zarurat yo‘q edi, lekin xohlasang qilishing mumkin edi. wasn't allowed to / couldn't = bu qoidaga zid edi, taqiqlangan edi. Solishtiring: We didn't have to wear a tie (tanlash mumkin edi). We weren't allowed to wear jeans (jinsi taqiqlangan edi).",
        },
        rules: [
          { en: "didn't have to = not necessary (free choice)", ru: "didn't have to = не обязательно (свободный выбор)", uz: "didn't have to = shart emas (erkin tanlov)" },
          { en: "wasn't allowed to / couldn't = forbidden", ru: "wasn't allowed to / couldn't = запрещено", uz: "wasn't allowed to / couldn't = taqiqlangan" },
          { en: "had to = necessary (no choice)", ru: "had to = необходимо (выбора нет)", uz: "had to = zarur (tanlov yo‘q)" },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "I had to get up at five yesterday to catch the train.", tr: { ru: "Вчера мне пришлось встать в пять, чтобы успеть на поезд.", uz: "Kecha poyezdga ulgurish uchun soat beshda turishimga to‘g‘ri keldi." }, hl: "had to get up" },
          { en: "We didn't have to wear a uniform at my old school.", tr: { ru: "В моей старой школе не нужно было носить форму.", uz: "Eski maktabimda forma kiyish shart emas edi." }, hl: "didn't have to wear" },
          { en: "Did you have to pay for the tickets?", tr: { ru: "Тебе пришлось платить за билеты?", uz: "Chiptalar uchun pul to‘lashing kerak bo‘ldimi?" }, hl: "Did you have to pay" },
          { en: "I'm sorry I'm late. I had to take my brother to the doctor.", tr: { ru: "Извините за опоздание. Мне пришлось отвезти брата к врачу.", uz: "Kechikkanim uchun uzr. Ukamni shifokorga olib borishimga to‘g‘ri keldi." }, hl: "had to take" },
          { en: "When I was six, I could read and write in two languages.", tr: { ru: "Когда мне было шесть, я умел читать и писать на двух языках.", uz: "Olti yoshimda ikki tilda o‘qiy va yoza olardim." }, hl: "could read" },
          { en: "My grandfather couldn't swim, but he loved the sea.", tr: { ru: "Мой дедушка не умел плавать, но любил море.", uz: "Bobom suzishni bilmasdi, lekin dengizni yaxshi ko‘rardi." }, hl: "couldn't swim" },
          { en: "The road was closed, but we managed to get home before dark.", tr: { ru: "Дорогу закрыли, но нам удалось добраться домой до темноты.", uz: "Yo‘l yopilgan edi, lekin qorong‘i tushmasdan uyga yetib olishga muvaffaq bo‘ldik." }, hl: "managed to get home", note: { en: "One difficult success → managed to, not could.", ru: "Один трудный успех → managed to, а не could.", uz: "Bir martalik qiyin muvaffaqiyat → could emas, managed to." } },
          { en: "After two hours, the firefighters were able to rescue the cat.", tr: { ru: "Через два часа пожарным удалось спасти кошку.", uz: "Ikki soatdan keyin o‘t o‘chiruvchilar mushukni qutqarishga muvaffaq bo‘lishdi." }, hl: "were able to rescue" },
          { en: "At my school we weren't allowed to use phones in class.", tr: { ru: "В моей школе нам не разрешали пользоваться телефонами на уроках.", uz: "Maktabimda darsda telefondan foydalanishga ruxsat berilmasdi." }, hl: "weren't allowed to use" },
          { en: "As children, we could stay up late on Saturdays.", tr: { ru: "В детстве нам разрешали по субботам ложиться поздно.", uz: "Bolaligimizda shanba kunlari kech yotishimiz mumkin edi." }, hl: "could stay up", note: { en: "Here could = permission (we were allowed to).", ru: "Здесь could = разрешение (нам разрешали).", uz: "Bu yerda could = ruxsat (bizga ruxsat berilardi)." } },
          { en: "Olga had to work late, so she couldn't come to the party.", tr: { ru: "Ольге пришлось задержаться на работе, поэтому она не смогла прийти на вечеринку.", uz: "Olga ishda kech qolishiga to‘g‘ri keldi, shuning uchun ziyofatga kela olmadi." }, hl: "couldn't come" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "obligation", ipa: "/ˌɒb.lɪˈɡeɪ.ʃən/", pos: "noun", def: { en: "something you must do because of a rule, a law or a promise", ru: "то, что нужно сделать из-за правила, закона или обещания; обязанность", uz: "qoida, qonun yoki va’da tufayli qilish shart bo‘lgan narsa; majburiyat" }, tr: { ru: "обязанность", uz: "majburiyat" }, ex: "Parents have an obligation to send their children to school.", exTr: { ru: "Родители обязаны отправлять детей в школу.", uz: "Ota-onalar farzandlarini maktabga yuborishga majbur." } },
          { w: "strict", ipa: "/strɪkt/", pos: "adjective", def: { en: "making people follow rules and not allowing bad behaviour", ru: "заставляющий соблюдать правила и не допускающий плохого поведения; строгий", uz: "odamlarni qoidalarga amal qilishga majbur qiladigan va yomon xulqqa yo‘l qo‘ymaydigan; qattiqqo‘l" }, tr: { ru: "строгий", uz: "qattiqqo‘l" }, ex: "Our maths teacher was very strict about homework.", exTr: { ru: "Наш учитель математики был очень строг насчёт домашних заданий.", uz: "Matematika o‘qituvchimiz uy vazifasi masalasida juda qattiqqo‘l edi." } },
          { w: "uniform", ipa: "/ˈjuː.nɪ.fɔːm/", pos: "noun", def: { en: "special clothes that all students or workers in a group wear", ru: "особая одежда, которую носят все ученики или работники в группе; форма", uz: "guruhdagi barcha o‘quvchi yoki xodimlar kiyadigan maxsus kiyim; forma" }, tr: { ru: "форма", uz: "forma" }, ex: "We had to wear a white shirt as part of our uniform.", exTr: { ru: "Нам приходилось носить белую рубашку как часть формы.", uz: "Formamizning bir qismi sifatida oq ko‘ylak kiyishimiz kerak edi." } },
          { w: "allowed", ipa: "/əˈlaʊd/", pos: "adjective", def: { en: "permitted; you can do it and it is not against the rules", ru: "разрешённый; это можно делать, это не против правил", uz: "ruxsat etilgan; buni qilish mumkin, qoidaga zid emas" }, tr: { ru: "разрешено", uz: "ruxsat etilgan" }, ex: "Are we allowed to use a dictionary in the exam?", exTr: { ru: "На экзамене можно пользоваться словарём?", uz: "Imtihonda lug‘atdan foydalanishga ruxsat bormi?" } },
          { w: "permission", ipa: "/pəˈmɪʃ.ən/", pos: "noun", def: { en: "when someone says that you can do something", ru: "когда кто-то говорит, что вам можно что-то сделать; разрешение", uz: "kimdir sizga biror narsa qilish mumkinligini aytishi; ruxsat" }, tr: { ru: "разрешение", uz: "ruxsat" }, ex: "You need your parents' permission to go on the school trip.", exTr: { ru: "Для школьной поездки нужно разрешение родителей.", uz: "Maktab sayohatiga borish uchun ota-onangizning ruxsati kerak." } },
          { w: "manage to", ipa: "/ˈmæn.ɪdʒ tə/", pos: "verb", def: { en: "to succeed in doing something difficult", ru: "суметь сделать что-то трудное; удаться", uz: "qiyin narsani uddalamoq; muvaffaq bo‘lmoq" }, tr: { ru: "суметь, удаться", uz: "uddalamoq" }, ex: "Despite the snow, she managed to arrive on time.", exTr: { ru: "Несмотря на снег, ей удалось приехать вовремя.", uz: "Qorga qaramay, u o‘z vaqtida yetib kelishga muvaffaq bo‘ldi." } },
          { w: "necessary", ipa: "/ˈnes.ə.sər.i/", pos: "adjective", def: { en: "needed; you must have it or do it", ru: "нужный; это обязательно иметь или делать; необходимый", uz: "kerakli; bo‘lishi yoki qilinishi shart bo‘lgan; zarur" }, tr: { ru: "необходимый", uz: "zarur" }, ex: "Is it necessary to book a table?", exTr: { ru: "Нужно ли бронировать столик?", uz: "Stol band qilish zarurmi?" } },
          { w: "queue", ipa: "/kjuː/", pos: "noun / verb", def: { en: "a line of people waiting; to wait in a line", ru: "очередь из людей; стоять в очереди", uz: "kutib turgan odamlar qatori; navbatda turmoq" }, tr: { ru: "очередь; стоять в очереди", uz: "navbat; navbatda turmoq" }, ex: "We had to queue for an hour to get into the museum.", exTr: { ru: "Нам пришлось час стоять в очереди, чтобы попасть в музей.", uz: "Muzeyga kirish uchun bir soat navbatda turishimizga to‘g‘ri keldi." } },
          { w: "deadline", ipa: "/ˈded.laɪn/", pos: "noun", def: { en: "the time or day by which you must finish something", ru: "время или день, к которому нужно что-то закончить; срок сдачи", uz: "biror narsani tugatish kerak bo‘lgan vaqt yoki kun; muddat" }, tr: { ru: "крайний срок", uz: "oxirgi muddat" }, ex: "The deadline for the essay was Friday, so I had to work all night.", exTr: { ru: "Срок сдачи эссе был в пятницу, поэтому мне пришлось работать всю ночь.", uz: "Inshoni topshirish muddati juma edi, shuning uchun tun bo‘yi ishlashimga to‘g‘ri keldi." } },
          { w: "punish", ipa: "/ˈpʌn.ɪʃ/", pos: "verb", def: { en: "to make someone suffer because they did something wrong", ru: "заставить кого-то страдать за плохой поступок; наказывать", uz: "noto‘g‘ri ish qilgani uchun kimnidir jazolamoq" }, tr: { ru: "наказывать", uz: "jazolamoq" }, ex: "In the past, teachers punished students who were late.", exTr: { ru: "Раньше учителя наказывали опоздавших учеников.", uz: "Ilgari o‘qituvchilar kechikkan o‘quvchilarni jazolashardi." } },
          { w: "be able to", ipa: "/bi ˈeɪ.bəl tə/", pos: "phrase", def: { en: "can; it has all tenses (was able to, will be able to)", ru: "мочь, быть в состоянии; есть во всех временах (was able to, will be able to)", uz: "qila olmoq; barcha zamonlarda bor (was able to, will be able to)" }, tr: { ru: "быть в состоянии", uz: "qila olmoq" }, ex: "Luckily, the doctor was able to see me the same day.", exTr: { ru: "К счастью, врач смог принять меня в тот же день.", uz: "Baxtimga, shifokor meni o‘sha kuni qabul qila oldi." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Aziz", voice: "m", text: "Grandma, what was school like when you were my age?", tr: { ru: "Бабушка, какой была школа, когда ты была в моём возрасте?", uz: "Buvijon, siz mening yoshimda bo‘lganingizda maktab qanday edi?" } },
          { who: "Grandma", voice: "f2", text: "Oh, very strict! We had to stand up every time the teacher came into the room.", tr: { ru: "О, очень строгой! Нам приходилось вставать каждый раз, когда учитель входил в класс.", uz: "Voy, juda qattiq edi! O‘qituvchi xonaga har kirganida o‘rnimizdan turishimiz kerak edi." } },
          { who: "Aziz", voice: "m", text: "Did you have to wear a uniform?", tr: { ru: "Вам приходилось носить форму?", uz: "Forma kiyishingiz shartmidi?" } },
          { who: "Grandma", voice: "f2", text: "Yes, a brown dress and a black apron. On holidays we had to wear a white one. And we weren't allowed to wear jewellery.", tr: { ru: "Да, коричневое платье и чёрный фартук. По праздникам нужно было надевать белый. И украшения носить не разрешали.", uz: "Ha, jigarrang ko‘ylak va qora fartuk. Bayramlarda oq fartuk kiyishimiz kerak edi. Taqinchoq taqishga esa ruxsat berilmasdi." } },
          { who: "Aziz", voice: "m", text: "Wow. At least you didn't have to do as much homework as we do!", tr: { ru: "Ого. Зато вам не нужно было делать столько домашних заданий, сколько нам!", uz: "Voy-bo‘. Hech bo‘lmasa, sizlar bizchalik ko‘p uy vazifasi qilmagansizlar!" } },
          { who: "Grandma", voice: "f2", text: "Ha! We had homework every day. And we couldn't use the internet. We had to go to the library.", tr: { ru: "Ха! Домашнее задание у нас было каждый день. И интернетом пользоваться мы не могли. Приходилось ходить в библиотеку.", uz: "Ha! Har kuni uy vazifamiz bo‘lardi. Internetdan ham foydalana olmasdik. Kutubxonaga borishimiz kerak edi." } },
          { who: "Aziz", voice: "m", text: "Were you a good student?", tr: { ru: "Ты была хорошей ученицей?", uz: "Siz yaxshi o‘quvchi bo‘lganmisiz?" } },
          { who: "Grandma", voice: "f2", text: "Not bad. I could do difficult sums in my head, but I couldn't draw at all. Once I failed the final maths test because I was ill, but I managed to pass it a week later.", tr: { ru: "Неплохой. Я умела решать трудные примеры в уме, но совсем не умела рисовать. Однажды я провалила итоговую контрольную по математике, потому что болела, но через неделю мне удалось её сдать.", uz: "Yomon emasdim. Qiyin misollarni yoddan yecha olardim, lekin umuman chiza olmasdim. Bir marta kasal bo‘lganim uchun matematikadan yakuniy nazoratdan yiqildim, lekin bir haftadan keyin uni topshirishga muvaffaq bo‘ldim." } },
          { who: "Aziz", voice: "m", text: "So you had to take the test twice? That's not fair!", tr: { ru: "То есть тебе пришлось писать контрольную дважды? Это несправедливо!", uz: "Demak, nazoratni ikki marta topshirishingizga to‘g‘ri kelgan ekan-da? Bu adolatdan emas!" } },
          { who: "Grandma", voice: "f2", text: "That's how it was. Now go and do your homework. You don't have to go to the library!", tr: { ru: "Так было. А теперь иди делай уроки. Тебе-то в библиотеку идти не нужно!", uz: "Shunday edi. Endi bor, uy vazifangni qil. Senga kutubxonaga borish shart emas-ku!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Yesterday I must go to the bank.", right: "Yesterday I had to go to the bank.",
            why: { en: "must has no past form. For the past, use had to.", ru: "У must нет прошедшей формы. Для прошлого используйте had to.", uz: "must ning o‘tgan zamon shakli yo‘q. O‘tmish uchun had to ishlating." },
          },
          {
            wrong: "We didn't had to wait.", right: "We didn't have to wait.",
            why: { en: "After didn't, use the base form: didn't have to (not didn't had to).", ru: "После didn't ставится начальная форма: didn't have to (а не didn't had to).", uz: "didn't dan keyin fe’lning asosiy shakli keladi: didn't have to (didn't had to emas)." },
          },
          {
            wrong: "I hadn't to pay for the bus.", right: "I didn't have to pay for the bus.",
            why: { en: "have to makes questions and negatives with do / did, like a normal verb.", ru: "have to образует вопросы и отрицания с помощью do / did, как обычный глагол.", uz: "have to so‘roq va inkor shakllarini oddiy fe’l kabi do / did bilan yasaydi." },
          },
          {
            wrong: "The test was difficult, but I could finish it in time.", right: "The test was difficult, but I managed to finish it in time.",
            why: { en: "For one success in a difficult situation, use managed to or was able to, not could.", ru: "Для одного успеха в трудной ситуации используйте managed to или was able to, а не could.", uz: "Qiyin vaziyatdagi bir martalik muvaffaqiyat uchun could emas, managed to yoki was able to ishlating." },
          },
          {
            wrong: "At school we didn't have to use phones. It was forbidden.", right: "At school we weren't allowed to use phones. It was forbidden.",
            why: { en: "didn't have to = it wasn't necessary. For something forbidden, use wasn't / weren't allowed to or couldn't.", ru: "didn't have to = не было необходимости. Для запрета используйте wasn't / weren't allowed to или couldn't.", uz: "didn't have to = zarurat yo‘q edi. Taqiq uchun wasn't / weren't allowed to yoki couldn't ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e1", kind: "mc", instr: CHOOSE,
          prompt: "Last week I ___ stay at work until eight every evening.",
          options: ["had to", "must", "musted", "have to"], answer: 0,
          wrong: {
            1: { en: "must has no past form. Last week → had to.", ru: "У must нет прошедшей формы. Last week → had to.", uz: "must ning o‘tgan zamon shakli yo‘q. Last week → had to." },
            2: { en: "There is no word \"musted\".", ru: "Слова «musted» не существует.", uz: "«musted» degan so‘z yo‘q." },
          },
          hint: { en: "Last week = the past.", ru: "Last week = прошлое.", uz: "Last week = o‘tmish." },
          why: { en: "Past obligation = had to: I had to stay at work until eight.", ru: "Обязанность в прошлом = had to: I had to stay at work until eight.", uz: "O‘tmishdagi majburiyat = had to: I had to stay at work until eight." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e2", kind: "mc", instr: CHOOSE,
          prompt: "It was Sunday, so I ___ get up early. I slept until ten.",
          options: ["didn't have to", "mustn't", "hadn't to"], answer: 0,
          wrong: { 1: { en: "mustn't = it is not allowed, and it is present. Here it wasn't necessary.", ru: "mustn't = нельзя, и это настоящее время. Здесь — не было необходимости.", uz: "mustn't = mumkin emas, va bu hozirgi zamon. Bu yerda zarurat yo‘q edi." } },
          hint: { en: "It wasn't necessary.", ru: "Не было необходимости.", uz: "Zarurat yo‘q edi." },
          why: { en: "Not necessary in the past = didn't have to.", ru: "Не нужно было в прошлом = didn't have to.", uz: "O‘tmishda shart emas edi = didn't have to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e3", kind: "fill",
          instr: { en: "Complete the question with one word.", ru: "Дополните вопрос одним словом.", uz: "Savolni bitta so‘z bilan to‘ldiring." },
          prompt: "___ you have to show your passport at the hotel?",
          answer: ["Did"],
          tr: { ru: "Тебе пришлось показать паспорт в гостинице?", uz: "Mehmonxonada pasportingni ko‘rsatishing kerak bo‘ldimi?" },
          hint: { en: "Questions with have to use do / does / did.", ru: "Вопросы с have to строятся с do / does / did.", uz: "have to bilan savollar do / does / did yordamida tuziladi." },
          why: { en: "Past question: Did + subject + have to…?", ru: "Вопрос в прошедшем: Did + подлежащее + have to…?", uz: "O‘tgan zamon savoli: Did + ega + have to…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e4", kind: "fill",
          instr: { en: "Complete with had to or didn't have to.", ru: "Дополните: had to или didn't have to.", uz: "had to yoki didn't have to bilan to‘ldiring." },
          prompt: "The lift was broken, so we ___ walk up to the tenth floor.",
          answer: ["had to"],
          tr: { ru: "Лифт сломался, поэтому нам пришлось идти пешком на десятый этаж.", uz: "Lift buzilgan edi, shuning uchun o‘ninchi qavatga piyoda chiqishimizga to‘g‘ri keldi." },
          hint: { en: "There was no other way.", ru: "Другого выхода не было.", uz: "Boshqa yo‘l yo‘q edi." },
          why: { en: "It was necessary → had to.", ru: "Это было необходимо → had to.", uz: "Bu zarur edi → had to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e5", kind: "fill",
          instr: { en: "Complete with had to or didn't have to.", ru: "Дополните: had to или didn't have to.", uz: "had to yoki didn't have to bilan to‘ldiring." },
          prompt: "The concert was free, so we ___ buy tickets.",
          answer: ["didn't have to", "did not have to"],
          tr: { ru: "Концерт был бесплатным, поэтому нам не нужно было покупать билеты.", uz: "Konsert bepul edi, shuning uchun chipta sotib olishimiz shart emas edi." },
          hint: { en: "free = no money needed.", ru: "free = деньги не нужны.", uz: "free = pul kerak emas." },
          why: { en: "It wasn't necessary → didn't have to.", ru: "Не было необходимости → didn't have to.", uz: "Zarurat yo‘q edi → didn't have to." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e6", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "When she was five, Madina ___ already read and write.",
          answer: ["could"],
          tr: { ru: "Когда ей было пять, Мадина уже умела читать и писать.", uz: "Besh yoshida Madina allaqachon o‘qish va yozishni bilardi." },
          hint: { en: "General ability in the past.", ru: "Общее умение в прошлом.", uz: "O‘tmishdagi umumiy qobiliyat." },
          why: { en: "General ability in the past = could: she could already read and write.", ru: "Общее умение в прошлом = could: she could already read and write.", uz: "O‘tmishdagi umumiy qobiliyat = could: she could already read and write." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e7", kind: "mc", instr: CHOOSE,
          prompt: "The exam was very hard, but in the end I ___ pass it.",
          options: ["managed to", "could", "must"], answer: 0,
          wrong: { 1: { en: "could is for general ability. For one difficult success, use managed to or was able to.", ru: "could — для общего умения. Для одного трудного успеха используйте managed to или was able to.", uz: "could — umumiy qobiliyat uchun. Bir martalik qiyin muvaffaqiyat uchun managed to yoki was able to ishlating." } },
          hint: { en: "One success in a difficult situation.", ru: "Один успех в трудной ситуации.", uz: "Qiyin vaziyatdagi bir martalik muvaffaqiyat." },
          why: { en: "managed to = succeeded in doing something difficult: I managed to pass it.", ru: "managed to = удалось сделать что-то трудное: I managed to pass it.", uz: "managed to = qiyin narsani uddaladi: I managed to pass it." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e8", kind: "mc", instr: CHOOSE,
          prompt: "At our school we ___ wear jeans. It was against the rules.",
          options: ["weren't allowed to", "didn't have to", "couldn't to"], answer: 0,
          wrong: {
            1: { en: "didn't have to = not necessary. But jeans were forbidden.", ru: "didn't have to = не обязательно. А джинсы были запрещены.", uz: "didn't have to = shart emas. Jinsi esa taqiqlangan edi." },
            2: { en: "couldn't is followed by a verb without to.", ru: "После couldn't глагол ставится без to.", uz: "couldn't dan keyin fe’l to siz keladi." },
          },
          hint: { en: "against the rules = forbidden.", ru: "against the rules = запрещено.", uz: "against the rules = taqiqlangan." },
          why: { en: "Forbidden in the past = weren't allowed to (or couldn't).", ru: "Запрет в прошлом = weren't allowed to (или couldn't).", uz: "O‘tmishdagi taqiq = weren't allowed to (yoki couldn't)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e9", kind: "match",
          instr: { en: "Match the form with its meaning.", ru: "Соедините форму с её значением.", uz: "Shaklni ma’nosi bilan moslang." },
          pairs: [
            { en: "had to", m: { en: "It was necessary.", ru: "Это было необходимо.", uz: "Bu zarur edi." } },
            { en: "didn't have to", m: { en: "It wasn't necessary.", ru: "В этом не было необходимости.", uz: "Bu shart emas edi." } },
            { en: "wasn't allowed to", m: { en: "It was against the rules.", ru: "Это было запрещено правилами.", uz: "Bu qoidaga zid edi." } },
            { en: "could (in general)", m: { en: "I had the ability.", ru: "Я умел это делать.", uz: "Buni qila olardim." } },
            { en: "managed to", m: { en: "I succeeded once, but it was difficult.", ru: "Мне удалось один раз, хотя было трудно.", uz: "Qiyin bo‘lsa ham, bir marta uddaladim." } },
          ],
          hint: { en: "Think: necessary, not necessary, forbidden, ability, success.", ru: "Подумайте: необходимо, не обязательно, запрещено, умение, успех.", uz: "O‘ylang: zarur, shart emas, taqiqlangan, qobiliyat, muvaffaqiyat." },
          why: { en: "had to = necessary, didn't have to = not necessary, wasn't allowed to = forbidden, could = ability, managed to = one difficult success.", ru: "had to = необходимо, didn't have to = не обязательно, wasn't allowed to = запрещено, could = умение, managed to = трудный успех.", uz: "had to = zarur, didn't have to = shart emas, wasn't allowed to = taqiqlangan, could = qobiliyat, managed to = bir martalik qiyin muvaffaqiyat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e10", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: ["I couldn't find my keys this morning.", "We managed to catch the last train.", "Did you had to wait long?", "She musted leave early.", "He was able to fix the car himself."], answer: [0, 1, 4],
          hint: { en: "Two sentences have grammar mistakes.", ru: "В двух предложениях есть ошибки.", uz: "Ikki gapda grammatik xato bor." },
          why: { en: "Did you have to (not had) wait long? and She had to leave early (there is no musted). The others are correct.", ru: "Правильно: Did you have to (а не had) wait long? и She had to leave early (musted не существует). Остальные верны.", uz: "To‘g‘risi: Did you have to (had emas) wait long? va She had to leave early (musted degan so‘z yo‘q). Qolganlari to‘g‘ri." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e11", kind: "order", instr: ORDER_Q,
          words: ["Why", "did", "you", "have", "to", "leave", "early?"],
          tr: { ru: "Почему тебе пришлось уйти рано?", uz: "Nega erta ketishingga to‘g‘ri keldi?" },
          hint: { en: "Why + did + subject + have to + verb.", ru: "Why + did + подлежащее + have to + глагол.", uz: "Why + did + ega + have to + fe’l." },
          why: { en: "Past question with have to: Why did you have to leave early?", ru: "Вопрос в прошедшем с have to: Why did you have to leave early?", uz: "have to bilan o‘tgan zamon savoli: Why did you have to leave early?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e12", kind: "order", instr: ORDER,
          words: ["We", "didn't", "have", "to", "pay", "for", "the", "museum."],
          tr: { ru: "Нам не нужно было платить за музей.", uz: "Muzey uchun pul to‘lashimiz shart emas edi." },
          hint: { en: "Subject + didn't have to + verb.", ru: "Подлежащее + didn't have to + глагол.", uz: "Ega + didn't have to + fe’l." },
          why: { en: "We didn't have to pay for the museum. = It was free.", ru: "We didn't have to pay for the museum. = Это было бесплатно.", uz: "We didn't have to pay for the museum. = Bu bepul edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e13", kind: "fix", instr: FIX,
          sentence: "Last week Timur have to work every evening.", at: 3, answer: ["had"],
          hint: { en: "Last week = past.", ru: "Last week = прошлое.", uz: "Last week = o‘tmish." },
          why: { en: "Past obligation: Timur had to work every evening.", ru: "Обязанность в прошлом: Timur had to work every evening.", uz: "O‘tmishdagi majburiyat: Timur had to work every evening." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e14", kind: "fix", instr: FIX,
          sentence: "We didn't had to wait for the bus.", at: 2, answer: ["have"],
          hint: { en: "What form comes after didn't?", ru: "Какая форма идёт после didn't?", uz: "didn't dan keyin qaysi shakl keladi?" },
          why: { en: "didn't + base form: We didn't have to wait for the bus.", ru: "didn't + начальная форма: We didn't have to wait for the bus.", uz: "didn't + asosiy shakl: We didn't have to wait for the bus." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e15", kind: "fix", instr: FIX,
          sentence: "When I was a child, I can climb trees very fast.", at: 6, answer: ["could"],
          hint: { en: "When I was a child = past.", ru: "When I was a child = прошлое.", uz: "When I was a child = o‘tmish." },
          why: { en: "General ability in the past = could: I could climb trees very fast.", ru: "Общее умение в прошлом = could: I could climb trees very fast.", uz: "O‘tmishdagi umumiy qobiliyat = could: I could climb trees very fast." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e16", kind: "listen", instr: LISTEN,
          say: "When I was at university, we didn't have to go to lectures, but most of us went anyway.",
          prompt: "Were the lectures compulsory?",
          options: ["No, they weren't necessary.", "Yes, students had to go.", "No, students weren't allowed to go."], answer: 0,
          wrong: { 2: { en: "didn't have to doesn't mean \"forbidden\". Most students went.", ru: "didn't have to не значит «запрещено». Большинство студентов ходили.", uz: "didn't have to «taqiqlangan» degani emas. Ko‘pchilik talabalar borgan." } },
          hint: { en: "Listen for didn't have to.", ru: "Слушайте didn't have to.", uz: "didn't have to ga quloq soling." },
          why: { en: "didn't have to = it wasn't necessary, so the lectures weren't compulsory.", ru: "didn't have to = не было необходимости, значит, лекции не были обязательными.", uz: "didn't have to = zarurat yo‘q edi, demak, ma’ruzalar majburiy emas edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e17", kind: "listen", instr: LISTEN,
          say: "The shop was closed, so I couldn't buy any bread, but I managed to find some at the station.",
          prompt: "Did the speaker get any bread?",
          options: ["Yes, at the station.", "No, the shop was closed.", "Yes, at the shop."], answer: 0,
          hint: { en: "Listen to the end: managed to…", ru: "Дослушайте до конца: managed to…", uz: "Oxirigacha tinglang: managed to…" },
          why: { en: "couldn't buy (at the shop), but managed to find some at the station.", ru: "couldn't buy (в магазине), но managed to find some на вокзале.", uz: "couldn't buy (do‘konda), lekin vokzalda managed to find some." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-past-oblig-e18", kind: "dict", instr: DICT,
          say: "We weren't allowed to talk in the library.",
          answer: ["We weren't allowed to talk in the library.", "We were not allowed to talk in the library."],
          hint: { en: "Eight words. weren't allowed to.", ru: "Восемь слов. weren't allowed to.", uz: "Sakkiz so‘z. weren't allowed to." },
          why: { en: "weren't allowed to = it was forbidden.", ru: "weren't allowed to = это было запрещено.", uz: "weren't allowed to = bu taqiqlangan edi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. In had to, the d and t join: /ˈhæt tə/. In have to, the v sounds like f: /ˈhæf tə/.",
          ru: "Послушайте и повторите. В had to звуки d и t сливаются: /ˈhæt tə/. В have to звук v звучит как f: /ˈhæf tə/.",
          uz: "Tinglang va takrorlang. had to da d va t qo‘shilib ketadi: /ˈhæt tə/. have to da v tovushi f kabi eshitiladi: /ˈhæf tə/.",
        },
        lines: [
          { voice: "f", text: "I had to get up at five to catch the train.", tr: { ru: "Мне пришлось встать в пять, чтобы успеть на поезд.", uz: "Poyezdga ulgurish uchun soat beshda turishimga to‘g‘ri keldi." } },
          { voice: "m", text: "We didn't have to wear a uniform.", tr: { ru: "Нам не нужно было носить форму.", uz: "Forma kiyishimiz shart emas edi." } },
          { voice: "f2", text: "Did you have to pay for the tickets?", tr: { ru: "Тебе пришлось платить за билеты?", uz: "Chiptalar uchun pul to‘lashing kerak bo‘ldimi?" } },
          { voice: "m2", text: "We weren't allowed to use our phones in class.", tr: { ru: "Нам не разрешали пользоваться телефонами на уроках.", uz: "Darsda telefonlarimizdan foydalanishga ruxsat yo‘q edi." } },
          { voice: "f", text: "It was hard, but I managed to finish on time.", tr: { ru: "Было трудно, но я успела закончить вовремя.", uz: "Qiyin edi, lekin o‘z vaqtida tugatishga ulgurdim." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a paragraph (at least 100 words) about the rules at your school when you were about ten or twelve years old. What did you have to do? What didn't you have to do? What weren't you allowed to do? What could you do? End with one difficult thing you managed to do at school.",
          ru: "Напишите абзац (не меньше 100 слов) о правилах в вашей школе, когда вам было около десяти–двенадцати лет. Что вы должны были делать? Что было не обязательно? Чего делать не разрешалось? Что было можно? Закончите рассказом об одном трудном деле, которое вам удалось сделать в школе.",
          uz: "Taxminan o‘n-o‘n ikki yoshingizda maktabingizdagi qoidalar haqida kamida 100 so‘zli xatboshi yozing. Nima qilishingiz shart edi? Nima qilishingiz shart emas edi? Nima qilishga ruxsat yo‘q edi? Nima qila olardingiz? Maktabda uddalagan bitta qiyin ishingiz haqida yozib tugating.",
        },
        tips: [
          { en: "Use had to / didn't have to for necessary / not necessary.", ru: "Используйте had to / didn't have to для «нужно было / не нужно было».", uz: "«Shart edi / shart emas edi» uchun had to / didn't have to ishlating." },
          { en: "Use weren't allowed to or couldn't for things that were forbidden.", ru: "Для запретов используйте weren't allowed to или couldn't.", uz: "Taqiqlangan narsalar uchun weren't allowed to yoki couldn't ishlating." },
          { en: "For one difficult success, use managed to or was able to, not could.", ru: "Для одного трудного успеха используйте managed to или was able to, а не could.", uz: "Bir martalik qiyin muvaffaqiyat uchun could emas, managed to yoki was able to ishlating." },
        ],
        model: "When I was eleven, I went to a school in Samarkand, and the rules were quite strict. We had to wear a uniform: a white shirt and dark trousers or a skirt. We also had to stand up when the teacher came into the classroom. We weren't allowed to use phones during lessons, and we couldn't leave the school at lunchtime. However, we didn't have to stay after classes, and on Fridays we could wear our own clothes. My hardest subject was physics. Once I had to give a presentation about electricity in front of the whole class. I was very nervous, but I managed to finish it, and the teacher gave me a good mark.",
        modelTr: {
          ru: "Когда мне было одиннадцать, я учился в школе в Самарканде, и правила там были довольно строгими. Мы должны были носить форму: белую рубашку и тёмные брюки или юбку. Ещё нам нужно было вставать, когда учитель входил в класс. Нам не разрешали пользоваться телефонами на уроках, и мы не могли уходить из школы в обеденный перерыв. Зато нам не нужно было оставаться после уроков, а по пятницам можно было приходить в своей одежде. Самым трудным предметом для меня была физика. Однажды мне пришлось делать доклад об электричестве перед всем классом. Я очень волновался, но мне удалось его закончить, и учитель поставил мне хорошую оценку.",
          uz: "O‘n bir yoshimda Samarqanddagi maktabda o‘qirdim, qoidalar esa ancha qattiq edi. Forma kiyishimiz shart edi: oq ko‘ylak va to‘q rangli shim yoki yubka. Shuningdek, o‘qituvchi sinfga kirganda o‘rnimizdan turishimiz kerak edi. Darslar paytida telefondan foydalanishga ruxsat yo‘q edi, tushlik vaqtida maktabdan chiqib keta olmasdik. Biroq darsdan keyin qolishimiz shart emas edi, juma kunlari esa o‘z kiyimlarimizni kiyishimiz mumkin edi. Men uchun eng qiyin fan fizika edi. Bir marta butun sinf oldida elektr haqida taqdimot qilishimga to‘g‘ri keldi. Juda hayajonlandim, lekin uni oxiriga yetkazishga muvaffaq bo‘ldim va o‘qituvchi menga yaxshi baho qo‘ydi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-past-oblig-q1", kind: "mc", instr: CHOOSE,
        prompt: "My flight was cancelled, so I ___ stay at a hotel near the airport.",
        options: ["had to", "must", "didn't have to"], answer: 0,
        hint: { en: "Necessary, in the past.", ru: "Необходимо, в прошлом.", uz: "Zarur, o‘tmishda." },
        why: { en: "Past obligation = had to: I had to stay at a hotel.", ru: "Обязанность в прошлом = had to: I had to stay at a hotel.", uz: "O‘tmishdagi majburiyat = had to: I had to stay at a hotel." },
      },
      {
        id: "b1-past-oblig-q2", kind: "mc", instr: CHOOSE,
        prompt: "There was a lot of traffic, but we ___ get to the airport on time.",
        options: ["were able to", "could", "had"], answer: 0,
        wrong: { 1: { en: "could is for general ability. This is one success in a difficult situation.", ru: "could — для общего умения. Здесь один успех в трудной ситуации.", uz: "could — umumiy qobiliyat uchun. Bu yerda qiyin vaziyatdagi bir martalik muvaffaqiyat." } },
        hint: { en: "One difficult success.", ru: "Один трудный успех.", uz: "Bir martalik qiyin muvaffaqiyat." },
        why: { en: "One success → were able to / managed to: we were able to get to the airport on time.", ru: "Один успех → were able to / managed to: we were able to get to the airport on time.", uz: "Bir martalik muvaffaqiyat → were able to / managed to: we were able to get to the airport on time." },
      },
      {
        id: "b1-past-oblig-q3", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "We didn't ___ to cook yesterday because Grandma brought plov.",
        answer: ["have"],
        tr: { ru: "Вчера нам не нужно было готовить, потому что бабушка принесла плов.", uz: "Kecha ovqat pishirishimiz shart emas edi, chunki buvim palov olib keldi." },
        hint: { en: "didn't + base form.", ru: "didn't + начальная форма.", uz: "didn't + asosiy shakl." },
        why: { en: "didn't have to = it wasn't necessary.", ru: "didn't have to = не было необходимости.", uz: "didn't have to = zarurat yo‘q edi." },
      },
      {
        id: "b1-past-oblig-q4", kind: "fix", instr: FIX,
        sentence: "Yesterday I have to take my cat to the vet.", at: 2, answer: ["had"],
        hint: { en: "Yesterday = past.", ru: "Yesterday = прошлое.", uz: "Yesterday = o‘tmish." },
        why: { en: "Past obligation = had to: Yesterday I had to take my cat to the vet.", ru: "Обязанность в прошлом = had to: Yesterday I had to take my cat to the vet.", uz: "O‘tmishdagi majburiyat = had to: Yesterday I had to take my cat to the vet." },
      },
      {
        id: "b1-past-oblig-q5", kind: "mc", instr: CHOOSE,
        prompt: "\"We didn't have to wear a tie.\" What does it mean?",
        options: ["A tie wasn't necessary, but we could wear one.", "Ties were forbidden.", "We always wore a tie."], answer: 0,
        hint: { en: "didn't have to ≠ wasn't allowed to.", ru: "didn't have to ≠ wasn't allowed to.", uz: "didn't have to ≠ wasn't allowed to." },
        why: { en: "didn't have to = not necessary; it was our choice.", ru: "didn't have to = не обязательно; это был наш выбор.", uz: "didn't have to = shart emas; bu bizning tanlovimiz edi." },
      },
    ],
  },
  {
    id: "b1-mystery-read", level: "b1", unit: "b1-u8", title: "Reading: a mystery",
    mins: 20, skills: ["reading", "vocabulary", "grammar"],
    goal: {
      en: "You will be able to read a short mystery story, follow the clues, work out things the writer doesn't say directly (inference), and explain who did it with must, might and can't.",
      ru: "Вы научитесь читать короткий детективный рассказ, следить за уликами, понимать то, что автор не говорит прямо (делать выводы из текста), и объяснять, кто виноват, с помощью must, might и can't.",
      uz: "Siz qisqa detektiv hikoyani o‘qishni, dalillarni kuzatib borishni, muallif to‘g‘ridan-to‘g‘ri aytmagan narsalarni anglashni (matndan xulosa chiqarish) hamda kim aybdor ekanini must, might va can't bilan tushuntirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read a mystery", ru: "Как читать детектив", uz: "Detektiv hikoyani qanday o‘qish kerak" },
        body: {
          en: "In a mystery story, the writer gives you clues but doesn't tell you everything. A good reader is like a detective. First, read quickly for the main idea: what happened, where and when? Then read again slowly and notice the details: who had a reason (a motive), who has an alibi, and what small things look strange. Finally, use the clues to make deductions. Many exam questions ask about things the text doesn't say directly. This is called inference.",
          ru: "В детективе автор даёт вам улики (clues), но рассказывает не всё. Хороший читатель — как детектив. Сначала прочитайте текст быстро, чтобы понять главное: что, где и когда случилось? Затем перечитайте медленно и обратите внимание на детали: у кого была причина (мотив), у кого есть алиби и какие мелочи выглядят странно. В конце используйте улики, чтобы сделать выводы. Многие экзаменационные вопросы касаются того, что в тексте не сказано прямо. Это называется умозаключением (inference).",
          uz: "Detektiv hikoyada muallif sizga dalillar (clues) beradi, lekin hammasini aytmaydi. Yaxshi o‘quvchi xuddi detektivga o‘xshaydi. Avval asosiy g‘oyani tushunish uchun tez o‘qing: nima, qayerda va qachon sodir bo‘ldi? Keyin qayta sekin o‘qing va tafsilotlarga e’tibor bering: kimning sababi (motivi) bor edi, kimning alibisi bor va qaysi mayda narsalar g‘alati ko‘rinadi. Oxirida dalillardan foydalanib xulosa chiqaring. Ko‘p imtihon savollari matnda to‘g‘ridan-to‘g‘ri aytilmagan narsalar haqida bo‘ladi. Bu matndan xulosa chiqarish (inference) deyiladi.",
        },
        rules: [
          { en: "1 Read for gist: What happened? Where? When?", ru: "1 Прочитайте для общего понимания: Что случилось? Где? Когда?", uz: "1 Umumiy ma’no uchun o‘qing: Nima bo‘ldi? Qayerda? Qachon?" },
          { en: "2 Read for detail: Who are the suspects? Who has an alibi? Who has a motive?", ru: "2 Прочитайте для деталей: Кто подозреваемые? У кого есть алиби? У кого есть мотив?", uz: "2 Tafsilot uchun o‘qing: Gumondorlar kim? Kimning alibisi bor? Kimning motivi bor?" },
          { en: "3 Notice clues: small details that look unimportant (a mark, a colour, a time).", ru: "3 Замечайте улики: мелкие детали, которые кажутся неважными (след, цвет, время).", uz: "3 Dalillarni payqang: muhim emasdek ko‘rinadigan mayda tafsilotlar (iz, rang, vaqt)." },
          { en: "4 Infer: How does a person feel? Why did they do it? Look for evidence in the text.", ru: "4 Делайте выводы: Что чувствует человек? Почему он так поступил? Ищите подтверждение в тексте.", uz: "4 Xulosa chiqaring: Odam nimani his qilyapti? Nega bunday qildi? Matndan dalil qidiring." },
        ],
        pattern: "gist → detail → clues → inference",
      },
      {
        t: "explain",
        head: { en: "Talking about clues", ru: "Как говорить об уликах", uz: "Dalillar haqida qanday gapirish kerak" },
        body: {
          en: "When you explain your answer to a mystery, connect the evidence and the deduction. Use must / might / can't from this unit, and linking phrases like This shows that…, That means… and because. Remember: a motive (a reason) is not proof. If someone only had a reason, say might, not must.",
          ru: "Объясняя свою разгадку, связывайте факт и вывод. Используйте must / might / can't из этого раздела и связующие фразы This shows that… (Это показывает, что…), That means… (Это значит…) и because. Помните: мотив (причина) — ещё не доказательство. Если у человека была только причина, говорите might, а не must.",
          uz: "Jumboq javobingizni tushuntirganda dalil va xulosani bog‘lang. Shu bo‘limdagi must / might / can't hamda This shows that… (Bu shuni ko‘rsatadiki…), That means… (Demak…) va because kabi bog‘lovchi iboralarni ishlating. Esda tuting: motiv (sabab) hali isbot emas. Agar odamning faqat sababi bo‘lsa, must emas, might deng.",
        },
        rules: [
          { en: "The lock wasn't broken. That means the thief must have a key.", ru: "The lock wasn't broken. That means the thief must have a key. (Значит, у вора, должно быть, есть ключ.)", uz: "The lock wasn't broken. That means the thief must have a key. (Demak, o‘g‘rida kalit bo‘lsa kerak.)" },
          { en: "He was in Bukhara, so he can't be the thief.", ru: "He was in Bukhara, so he can't be the thief. (Он не может быть вором.)", uz: "He was in Bukhara, so he can't be the thief. (U o‘g‘ri bo‘lishi mumkin emas.)" },
          { en: "He failed last year, so he might want to see the questions. (motive ≠ proof)", ru: "He failed last year, so he might want to see the questions. (мотив ≠ доказательство)", uz: "He failed last year, so he might want to see the questions. (motiv ≠ isbot)" },
          { en: "The paint on his shoes shows that he was in the staffroom.", ru: "The paint on his shoes shows that he was in the staffroom. (Краска показывает, что он был в учительской.)", uz: "The paint on his shoes shows that he was in the staffroom. (Bo‘yoq uning o‘qituvchilar xonasida bo‘lganini ko‘rsatadi.)" },
        ],
        pattern: "evidence + That means / This shows that / so + deduction",
      },
      {
        t: "examples",
        items: [
          { en: "The envelope with the exam papers was missing.", tr: { ru: "Конверта с экзаменационными работами не было.", uz: "Imtihon varaqalari solingan konvert yo‘q edi." }, hl: "was missing", note: { en: "be missing = not in its place, lost. Not \"the papers missed\".", ru: "be missing = отсутствовать, пропасть. Не «the papers missed».", uz: "be missing = joyida yo‘q, yo‘qolgan. «the papers missed» emas." } },
          { en: "Mrs Karimova opened the cupboard and froze.", tr: { ru: "Госпожа Каримова открыла шкаф и застыла.", uz: "Karimova opa shkafni ochdi-yu, qotib qoldi." }, hl: "froze" },
          { en: "The lock wasn't broken, so the thief must have a key.", tr: { ru: "Замок не был сломан, значит, у вора, должно быть, есть ключ.", uz: "Qulf buzilmagan edi, demak, o‘g‘rida kalit bo‘lsa kerak." }, hl: "must have a key" },
          { en: "It can't be Mr Rakhimov. He was in Bukhara all weekend.", tr: { ru: "Это не может быть господин Рахимов. Он все выходные был в Бухаре.", uz: "Bu Rahimov domla bo‘lishi mumkin emas. U butun dam olish kunlari Buxoroda edi." }, hl: "can't be" },
          { en: "Mr Rakhimov has an alibi: he posted photos from the wedding every hour.", tr: { ru: "У господина Рахимова есть алиби: он каждый час выкладывал фотографии со свадьбы.", uz: "Rahimov domlaning alibisi bor: u har soatda to‘ydan suratlar joylagan." }, hl: "has an alibi" },
          { en: "Javlon failed English last year, so he might want to see the questions.", tr: { ru: "Джавлон в прошлом году провалил английский, так что, возможно, он хотел увидеть вопросы.", uz: "Javlon o‘tgan yili ingliz tilidan yiqilgan, shuning uchun savollarni ko‘rgisi kelgan bo‘lishi mumkin." }, hl: "might want", note: { en: "A motive is a reason, not proof, so we say might.", ru: "Мотив — это причина, а не доказательство, поэтому говорим might.", uz: "Motiv — bu sabab, isbot emas, shuning uchun might deymiz." } },
          { en: "The white mark shows that someone from the gym was in the staffroom.", tr: { ru: "Белый след показывает, что в учительской был кто-то из спортзала.", uz: "Oq iz sport zalidan kimdir o‘qituvchilar xonasida bo‘lganini ko‘rsatadi." }, hl: "shows that" },
          { en: "Then his face went red.", tr: { ru: "Тут он покраснел.", uz: "Shunda uning yuzi qizarib ketdi." }, hl: "went red" },
          { en: "He said he needed a book, so Bobur gave him the keys.", tr: { ru: "Он сказал, что ему нужна книга, поэтому Бобур дал ему ключи.", uz: "U kitob kerakligini aytdi, shuning uchun Bobur unga kalitlarni berdi." }, hl: "gave him the keys" },
          { en: "The envelope was still closed. That means he didn't see the questions.", tr: { ru: "Конверт был всё ещё запечатан. Значит, он не видел вопросов.", uz: "Konvert hali ham yopiq edi. Demak, u savollarni ko‘rmagan." }, hl: "That means" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "mystery", ipa: "/ˈmɪs.tər.i/", pos: "noun", def: { en: "something strange that nobody can explain yet; also a story about a crime", ru: "что-то странное, что пока никто не может объяснить; также детективная история", uz: "hali hech kim tushuntira olmagan g‘alati narsa; shuningdek, jinoyat haqidagi hikoya" }, tr: { ru: "загадка, тайна; детектив", uz: "sir, jumboq; detektiv hikoya" }, ex: "How the papers disappeared was a mystery.", exTr: { ru: "Как исчезли работы, было загадкой.", uz: "Varaqalar qanday g‘oyib bo‘lgani sir edi." } },
          { w: "clue", ipa: "/kluː/", pos: "noun", def: { en: "a small piece of information that helps you find the answer", ru: "небольшая деталь, которая помогает найти ответ; улика, подсказка", uz: "javob topishga yordam beradigan kichik ma’lumot; dalil, ishora" }, tr: { ru: "улика, подсказка", uz: "dalil, ishora" }, ex: "The white mark on the floor was an important clue.", exTr: { ru: "Белый след на полу был важной уликой.", uz: "Poldagi oq iz muhim dalil edi." } },
          { w: "suspect", ipa: "/ˈsʌs.pekt/", pos: "noun", def: { en: "a person who might have done something wrong", ru: "человек, который, возможно, совершил что-то плохое; подозреваемый", uz: "noto‘g‘ri ish qilgan bo‘lishi mumkin bo‘lgan odam; gumondor" }, tr: { ru: "подозреваемый", uz: "gumondor" }, ex: "There were three suspects: the teacher, the secretary and the caretaker.", exTr: { ru: "Было трое подозреваемых: учитель, секретарь и завхоз.", uz: "Uchta gumondor bor edi: o‘qituvchi, kotiba va xo‘jalik mudiri." } },
          { w: "motive", ipa: "/ˈməʊ.tɪv/", pos: "noun", def: { en: "the reason why someone does something, especially something bad", ru: "причина, по которой кто-то что-то делает (особенно плохое); мотив", uz: "kimdir biror narsani (ayniqsa yomon ishni) qilish sababi; motiv" }, tr: { ru: "мотив", uz: "motiv, sabab" }, ex: "Javlon had a motive: he was afraid of failing again.", exTr: { ru: "У Джавлона был мотив: он боялся снова провалиться.", uz: "Javlonning motivi bor edi: u yana yiqilishdan qo‘rqardi." } },
          { w: "alibi", ipa: "/ˈæl.ɪ.baɪ/", pos: "noun", def: { en: "proof that you were in another place when something happened", ru: "доказательство того, что вы были в другом месте, когда что-то произошло; алиби", uz: "biror narsa sodir bo‘lganda boshqa joyda bo‘lganingizning isboti; alibi" }, tr: { ru: "алиби", uz: "alibi" }, ex: "His alibi was strong: fifty people saw him at the wedding.", exTr: { ru: "У него было надёжное алиби: пятьдесят человек видели его на свадьбе.", uz: "Uning alibisi kuchli edi: ellik kishi uni to‘yda ko‘rgan." } },
          { w: "missing", ipa: "/ˈmɪs.ɪŋ/", pos: "adjective", def: { en: "not in the usual place; lost", ru: "отсутствующий на своём месте; пропавший", uz: "odatdagi joyida yo‘q; yo‘qolgan" }, tr: { ru: "пропавший", uz: "yo‘qolgan" }, ex: "Two pages are missing from this book.", exTr: { ru: "В этой книге не хватает двух страниц.", uz: "Bu kitobdan ikki bet yo‘q." } },
          { w: "staffroom", ipa: "/ˈstɑːf.ruːm/", pos: "noun", def: { en: "a room in a school where teachers work and rest", ru: "комната в школе, где учителя работают и отдыхают; учительская", uz: "maktabda o‘qituvchilar ishlaydigan va dam oladigan xona; o‘qituvchilar xonasi" }, tr: { ru: "учительская", uz: "o‘qituvchilar xonasi" }, ex: "Students aren't allowed to go into the staffroom.", exTr: { ru: "Ученикам нельзя заходить в учительскую.", uz: "O‘quvchilarga o‘qituvchilar xonasiga kirish mumkin emas." } },
          { w: "caretaker", ipa: "/ˈkeə.teɪ.kə/", pos: "noun", def: { en: "a person whose job is to look after a building and repair things", ru: "человек, который следит за зданием и ремонтирует вещи; завхоз, смотритель", uz: "binoga qarash va narsalarni tuzatish bilan shug‘ullanadigan odam; xo‘jalik mudiri" }, tr: { ru: "завхоз, смотритель", uz: "xo‘jalik mudiri" }, ex: "The caretaker opens the school at seven every morning.", exTr: { ru: "Завхоз открывает школу каждое утро в семь.", uz: "Xo‘jalik mudiri har kuni ertalab soat yettida maktabni ochadi." } },
          { w: "envelope", ipa: "/ˈen.və.ləʊp/", pos: "noun", def: { en: "a paper cover for a letter or documents", ru: "бумажная обёртка для письма или документов; конверт", uz: "xat yoki hujjatlar uchun qog‘oz g‘ilof; konvert" }, tr: { ru: "конверт", uz: "konvert" }, ex: "The papers were in a brown envelope.", exTr: { ru: "Работы лежали в коричневом конверте.", uz: "Varaqalar jigarrang konvertda edi." } },
          { w: "freeze", ipa: "/friːz/", pos: "verb", def: { en: "to suddenly stop moving because you are shocked or afraid (froze, frozen)", ru: "внезапно замереть от шока или страха (froze, frozen); застыть", uz: "hayrat yoki qo‘rquvdan to‘satdan qotib qolmoq (froze, frozen)" }, tr: { ru: "застыть", uz: "qotib qolmoq" }, ex: "When she saw the empty cupboard, she froze.", exTr: { ru: "Увидев пустой шкаф, она застыла.", uz: "Bo‘sh shkafni ko‘rib, u qotib qoldi." } },
          { w: "solve", ipa: "/sɒlv/", pos: "verb", def: { en: "to find the answer to a problem or a mystery", ru: "найти ответ на задачу или загадку; раскрыть, решить", uz: "muammo yoki jumboqqa javob topmoq; yechmoq, ochmoq" }, tr: { ru: "раскрыть, решить", uz: "yechmoq, ochmoq" }, ex: "Mrs Karimova solved the mystery in twenty minutes.", exTr: { ru: "Госпожа Каримова раскрыла загадку за двадцать минут.", uz: "Karimova opa jumboqni yigirma daqiqada yechdi." } },
          { w: "trainers", ipa: "/ˈtreɪ.nəz/", pos: "noun", def: { en: "sports shoes", ru: "спортивная обувь; кроссовки", uz: "sport poyabzali; krossovka" }, tr: { ru: "кроссовки", uz: "krossovka" }, ex: "He always wears white trainers.", exTr: { ru: "Он всегда носит белые кроссовки.", uz: "U doim oq krossovka kiyadi." } },
        ],
      },
      {
        t: "reading",
        title: "The missing exam papers",
        text: "At eight o'clock on Monday morning, Mrs Karimova, the head teacher of a school in Samarkand, opened the cupboard in the staffroom and froze. The envelope with the English exam papers was missing. The exam was at ten.\n\nOn Friday evening, Mr Rakhimov, the English teacher, had locked sixty papers in the cupboard. The lock wasn't broken, so the thief must have a key. Only three people had one: Mr Rakhimov, Zarina the secretary and Bobur the caretaker.\n\n\"It can't be Mr Rakhimov,\" said Zarina. \"He was at his sister's wedding in Bukhara all weekend. He posted photos every hour!\"\n\nZarina herself had flu and said she stayed at home all weekend. She was still coughing. Bobur said he came in on Saturday morning to paint a window frame in the gym, but he never went upstairs.\n\nMrs Karimova walked slowly round the staffroom. On the floor near the cupboard she noticed something: a small white mark in the shape of a shoe. She touched it. The paint was dry, but it looked new.\n\n\"Bobur,\" she said quietly, \"what colour did you paint the window frame?\"\n\n\"White,\" he answered. Then his face went red. \"But I wasn't alone. Javlon from Year 11 was helping me. He said he needed a book from the staffroom, so I gave him my keys for five minutes.\"\n\nThey found Javlon outside his classroom. There was white paint on his trainers. \"I only wanted to see the questions,\" he said, looking at the floor. \"I failed English last year, and my parents were so angry.\" He opened his bag. The envelope was inside. It was still closed.\n\nThe exam started an hour late, with new papers. Bobur had to give his keys back, and Javlon had to take the exam the next summer.",
        tr: {
          ru: "В восемь часов утра в понедельник госпожа Каримова, директор одной из школ Самарканда, открыла шкаф в учительской и застыла. Конверта с экзаменационными работами по английскому не было. Экзамен начинался в десять.\n\nВ пятницу вечером учитель английского господин Рахимов запер в шкафу шестьдесят экземпляров. Замок не был сломан, значит, у вора, должно быть, есть ключ. Ключ был только у троих: у господина Рахимова, у секретаря Зарины и у завхоза Бобура.\n\n«Это не может быть господин Рахимов, — сказала Зарина. — Он все выходные был на свадьбе сестры в Бухаре. Он каждый час выкладывал фотографии!»\n\nСама Зарина болела гриппом и сказала, что все выходные провела дома. Она всё ещё кашляла. Бобур сказал, что приходил в субботу утром покрасить оконную раму в спортзале, но наверх не поднимался.\n\nГоспожа Каримова медленно обошла учительскую. На полу у шкафа она кое-что заметила: маленький белый след в форме подошвы. Она дотронулась до него. Краска высохла, но выглядела свежей.\n\n«Бобур, — тихо сказала она, — в какой цвет вы покрасили оконную раму?»\n\n«В белый», — ответил он. Потом он покраснел. «Но я был не один. Мне помогал Джавлон из одиннадцатого класса. Он сказал, что ему нужна книга из учительской, и я дал ему ключи на пять минут».\n\nДжавлона нашли у его класса. На его кроссовках была белая краска. «Я только хотел посмотреть вопросы, — сказал он, глядя в пол. — В прошлом году я провалил английский, и родители так сердились». Он открыл сумку. Конверт был внутри. Он всё ещё был запечатан.\n\nЭкзамен начался на час позже, с новыми заданиями. Бобуру пришлось вернуть ключи, а Джавлону — сдавать экзамен следующим летом.",
          uz: "Dushanba kuni ertalab soat sakkizda Samarqanddagi maktablardan birining direktori Karimova opa o‘qituvchilar xonasidagi shkafni ochdi-yu, qotib qoldi. Ingliz tili imtihon varaqalari solingan konvert yo‘q edi. Imtihon soat o‘nda edi.\n\nJuma kuni kechqurun ingliz tili o‘qituvchisi Rahimov domla oltmishta varaqani shkafga qulflab qo‘ygan edi. Qulf buzilmagan, demak, o‘g‘rida kalit bo‘lsa kerak. Kalit faqat uch kishida bor edi: Rahimov domlada, kotiba Zarinada va xo‘jalik mudiri Boburda.\n\n«Bu Rahimov domla bo‘lishi mumkin emas, — dedi Zarina. — U butun dam olish kunlari Buxoroda singlisining to‘yida edi. Har soatda surat joylab turdi!»\n\nZarinaning o‘zi gripp bo‘lgan va dam olish kunlari uyda bo‘lganini aytdi. U hali ham yo‘talayotgan edi. Bobur shanba kuni ertalab sport zalidagi deraza romini bo‘yash uchun kelganini, lekin yuqori qavatga umuman chiqmaganini aytdi.\n\nKarimova opa o‘qituvchilar xonasini sekin aylanib chiqdi. Shkaf yonidagi polda u bir narsani payqadi: poyabzal shaklidagi kichkina oq iz. U unga qo‘l tekkizdi. Bo‘yoq qurigan edi, lekin yangiga o‘xshardi.\n\n«Bobur, — dedi u sekin, — deraza romini qanday rangga bo‘yadingiz?»\n\n«Oq rangga», — deb javob berdi u. Keyin yuzi qizarib ketdi. «Lekin men yolg‘iz emasdim. 11-sinfdan Javlon menga yordam berayotgan edi. U o‘qituvchilar xonasidan kitob kerakligini aytdi, men unga besh daqiqaga kalitlarimni berdim».\n\nJavlonni sinfxonasi oldida topishdi. Uning krossovkasida oq bo‘yoq bor edi. «Men faqat savollarni ko‘rmoqchi edim, — dedi u polga qarab. — O‘tgan yili ingliz tilidan yiqildim, ota-onam juda jahli chiqqan edi». U sumkasini ochdi. Konvert ichida edi. U hali ham yopiq edi.\n\nImtihon yangi varaqalar bilan bir soat kech boshlandi. Bobur kalitlarini qaytarib berishiga, Javlon esa imtihonni keyingi yozda topshirishiga to‘g‘ri keldi.",
        },
        note: {
          en: "Notice how the writer hides the most important clue (the white mark) in the middle of the story, and how Bobur's answer about the colour solves the mystery.",
          ru: "Обратите внимание: автор прячет самую важную улику (белый след) в середине рассказа, а ответ Бобура о цвете краски раскрывает загадку.",
          uz: "E’tibor bering: muallif eng muhim dalilni (oq izni) hikoya o‘rtasiga yashirgan, Boburning rang haqidagi javobi esa jumboqni yechadi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "It mustn't be Mr Rakhimov. He was in Bukhara.", right: "It can't be Mr Rakhimov. He was in Bukhara.",
            why: { en: "For \"I'm sure it isn't true\", use can't. mustn't means \"not allowed\".", ru: "Для «я уверен, что это не так» используйте can't. mustn't значит «нельзя».", uz: "«Bunday emasligiga ishonchim komil» uchun can't ishlating. mustn't «mumkin emas, taqiqlangan» degani." },
          },
          {
            wrong: "The papers missed on Monday morning.", right: "The papers were missing on Monday morning.",
            why: { en: "Lost things are missing (be + missing). The verb miss means \"not catch\" (miss a bus) or \"feel sad without someone\".", ru: "Пропавшие вещи — missing (be + missing). Глагол miss значит «не успеть» (miss a bus) или «скучать».", uz: "Yo‘qolgan narsalar haqida missing (be + missing) deyiladi. miss fe’li «ulgurmay qolmoq» (miss a bus) yoki «sog‘inmoq» degani." },
          },
          {
            wrong: "Javlon must be the thief — he failed English last year.", right: "Javlon might be the thief — he failed English last year.",
            why: { en: "A motive is not proof. With only a reason, say might. Say must only when the evidence is strong (the paint on his shoes).", ru: "Мотив — не доказательство. Если есть только причина, говорите might. must — только при сильных уликах (краска на обуви).", uz: "Motiv isbot emas. Faqat sabab bo‘lsa, might deng. must ni faqat dalil kuchli bo‘lganda ishlating (krossovkasidagi bo‘yoq)." },
          },
          {
            wrong: "The exam started with one hour late.", right: "The exam started an hour late.",
            why: { en: "Say an hour late / ten minutes late, with no preposition. Don't translate «с опозданием» / «kechikib» word for word.", ru: "Говорите an hour late / ten minutes late без предлога. Не переводите «с опозданием на час» дословно.", uz: "an hour late / ten minutes late deng, predlogsiz. «bir soat kechikib» ni so‘zma-so‘z tarjima qilmang." },
          },
          {
            wrong: "His face became red because he was shy of the mistake.", right: "His face went red because he was embarrassed about the mistake.",
            why: { en: "We usually say go red (went red) for a face. shy is a personality; for a feeling after a mistake, use embarrassed.", ru: "О лице обычно говорят go red (went red). shy — черта характера; для чувства после ошибки используйте embarrassed.", uz: "Yuz haqida odatda go red (went red) deyiladi. shy — xarakter xususiyati; xatodan keyingi his uchun embarrassed ishlating." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e1", kind: "mc",
          instr: { en: "Read the story. Choose the correct answer.", ru: "Прочитайте рассказ. Выберите правильный ответ.", uz: "Hikoyani o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What was missing from the cupboard?",
          options: ["An envelope with exam papers", "Mr Rakhimov's keys", "A book from the library", "White paint"], answer: 0,
          hint: { en: "Look at the first paragraph.", ru: "Посмотрите на первый абзац.", uz: "Birinchi xatboshiga qarang." },
          why: { en: "The envelope with the English exam papers was missing.", ru: "Пропал конверт с экзаменационными работами по английскому.", uz: "Ingliz tili imtihon varaqalari solingan konvert yo‘qolgan edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e2", kind: "mc",
          instr: { en: "Read the story. Choose the correct answer.", ru: "Прочитайте рассказ. Выберите правильный ответ.", uz: "Hikoyani o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Why did Mrs Karimova think the thief had a key?",
          options: ["The lock wasn't broken.", "Zarina told her.", "The keys were on the table.", "Bobur said so."], answer: 0,
          hint: { en: "What did the lock look like?", ru: "Как выглядел замок?", uz: "Qulf qanday holatda edi?" },
          why: { en: "The lock wasn't broken, so the thief must have a key.", ru: "Замок не был сломан, значит, у вора, должно быть, есть ключ.", uz: "Qulf buzilmagan edi, demak, o‘g‘rida kalit bo‘lsa kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e3", kind: "mc",
          instr: { en: "Read the story. Choose the correct answer.", ru: "Прочитайте рассказ. Выберите правильный ответ.", uz: "Hikoyani o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "Why can't Mr Rakhimov be the thief?",
          options: ["He has an alibi: he was at a wedding in Bukhara.", "He didn't have a key.", "He was ill with flu.", "He was painting the gym."], answer: 0,
          wrong: { 1: { en: "He did have a key: he locked the papers in the cupboard.", ru: "Ключ у него был: он сам запер работы в шкафу.", uz: "Unda kalit bor edi: varaqalarni shkafga o‘zi qulflagan." } },
          hint: { en: "Where was he at the weekend?", ru: "Где он был в выходные?", uz: "U dam olish kunlari qayerda edi?" },
          why: { en: "He was at his sister's wedding in Bukhara and posted photos every hour. That is his alibi.", ru: "Он был на свадьбе сестры в Бухаре и каждый час выкладывал фото. Это его алиби.", uz: "U Buxoroda singlisining to‘yida edi va har soatda surat joylagan. Bu uning alibisi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e4", kind: "multi",
          instr: { en: "Choose all the sentences that are true according to the story.", ru: "Выберите все предложения, которые верны по рассказу.", uz: "Hikoyaga ko‘ra to‘g‘ri bo‘lgan barcha gaplarni tanlang." },
          prompt: "Which are true?",
          options: ["Zarina was ill at the weekend.", "Bobur went into the staffroom on Saturday.", "Javlon had white paint on his trainers.", "Javlon read the exam questions.", "The exam started at ten o'clock."], answer: [0, 2],
          hint: { en: "Check each sentence in the text. Be careful with the envelope and the time.", ru: "Проверьте каждое предложение по тексту. Будьте внимательны с конвертом и временем.", uz: "Har bir gapni matndan tekshiring. Konvert va vaqtga ehtiyot bo‘ling." },
          why: { en: "Zarina had flu, and Javlon had white paint on his trainers. Bobur never went upstairs, the envelope was still closed, and the exam started an hour late.", ru: "Зарина болела гриппом, а у Джавлона была белая краска на кроссовках. Бобур наверх не поднимался, конверт был запечатан, а экзамен начался на час позже.", uz: "Zarina gripp bo‘lgan, Javlonning krossovkasida esa oq bo‘yoq bor edi. Bobur yuqoriga chiqmagan, konvert yopiq edi, imtihon esa bir soat kech boshlangan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e5", kind: "mc",
          instr: { en: "Read between the lines. Choose the best answer.", ru: "Прочитайте между строк. Выберите лучший ответ.", uz: "Satrlar orasini o‘qing. Eng yaxshi javobni tanlang." },
          prompt: "Why did Bobur's face go red?",
          options: ["He understood that giving his keys to a student was a big mistake.", "He was angry with Mrs Karimova.", "He was hot after painting.", "He had stolen the papers himself."], answer: 0,
          hint: { en: "What did he say right after his face went red?", ru: "Что он сказал сразу после того, как покраснел?", uz: "Yuzi qizargandan keyin darhol nima dedi?" },
          why: { en: "Right after, he admits he gave his keys to Javlon. He must feel embarrassed because he broke the rules.", ru: "Сразу после этого он признаётся, что дал ключи Джавлону. Должно быть, ему стыдно, ведь он нарушил правила.", uz: "Shundan keyin darhol u kalitlarini Javlonga berganini tan oladi. U qoidani buzgani uchun uyalayotgan bo‘lsa kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e6", kind: "mc",
          instr: { en: "Read between the lines. Choose the best answer.", ru: "Прочитайте между строк. Выберите лучший ответ.", uz: "Satrlar orasini o‘qing. Eng yaxshi javobni tanlang." },
          prompt: "How do we know that Javlon didn't see the questions?",
          options: ["The envelope was still closed.", "He said he didn't.", "Bobur was with him all the time.", "The questions were in Bukhara."], answer: 0,
          wrong: { 1: { en: "He said he wanted to see them, not that he didn't. The evidence is the envelope.", ru: "Он сказал, что хотел их увидеть, а не что не видел. Доказательство — конверт.", uz: "U ularni ko‘rmoqchi bo‘lganini aytdi, ko‘rmaganini emas. Dalil — konvert." } },
          hint: { en: "Look at the envelope in his bag.", ru: "Посмотрите на конверт в его сумке.", uz: "Sumkasidagi konvertga qarang." },
          why: { en: "The envelope was still closed. That means he didn't read the questions.", ru: "Конверт был всё ещё запечатан. Значит, он не читал вопросы.", uz: "Konvert hali ham yopiq edi. Demak, u savollarni o‘qiy olmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e7", kind: "match",
          instr: { en: "Match each person with the correct information.", ru: "Соедините каждого человека с правильной информацией.", uz: "Har bir odamni to‘g‘ri ma’lumot bilan moslang." },
          pairs: [
            { en: "Mrs Karimova", m: { en: "the head teacher who solved the mystery", ru: "директор, которая раскрыла загадку", uz: "jumboqni yechgan direktor" } },
            { en: "Mr Rakhimov", m: { en: "was at a wedding all weekend", ru: "все выходные был на свадьбе", uz: "butun dam olish kunlari to‘yda bo‘lgan" } },
            { en: "Zarina", m: { en: "had flu and stayed at home", ru: "болела гриппом и сидела дома", uz: "gripp bo‘lib, uyda qolgan" } },
            { en: "Bobur", m: { en: "painted a window frame and lent his keys", ru: "красил оконную раму и одолжил ключи", uz: "deraza romini bo‘yagan va kalitlarini bergan" } },
            { en: "Javlon", m: { en: "took the envelope from the cupboard", ru: "взял конверт из шкафа", uz: "konvertni shkafdan olgan" } },
          ],
          hint: { en: "Find each name in the story.", ru: "Найдите каждое имя в рассказе.", uz: "Har bir ismni hikoyadan toping." },
          why: { en: "Each person has one role: the detective, the alibi, the sick secretary, the caretaker who lent his keys, and the student who took the papers.", ru: "У каждого своя роль: сыщик, человек с алиби, больная секретарь, завхоз, одолживший ключи, и ученик, взявший работы.", uz: "Har birining o‘z roli bor: tergovchi, alibisi bor odam, kasal kotiba, kalitlarini bergan xo‘jalik mudiri va varaqalarni olgan o‘quvchi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e8", kind: "fill",
          instr: { en: "Complete with must, might or can't.", ru: "Дополните словом must, might или can't.", uz: "must, might yoki can't bilan to‘ldiring." },
          prompt: "Zarina was at home with flu all weekend, so she ___ be the thief.",
          answer: ["can't", "cannot", "couldn't", "could not"],
          tr: { ru: "Зарина все выходные болела дома, так что она не может быть вором.", uz: "Zarina butun dam olish kunlari gripp bilan uyda edi, shuning uchun u o‘g‘ri bo‘lishi mumkin emas." },
          hint: { en: "You are sure it isn't true.", ru: "Вы уверены, что это не так.", uz: "Bunday emasligiga ishonchingiz komil." },
          why: { en: "Negative deduction = can't: she can't be the thief.", ru: "Отрицательный вывод = can't: she can't be the thief.", uz: "Inkor xulosa = can't: she can't be the thief." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e9", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "Mr Rakhimov has an ___: lots of people saw him at the wedding in Bukhara.",
          answer: ["alibi"],
          tr: { ru: "У господина Рахимова есть алиби: много людей видели его на свадьбе в Бухаре.", uz: "Rahimov domlaning alibisi bor: ko‘p odamlar uni Buxorodagi to‘yda ko‘rgan." },
          hint: { en: "Proof that you were in another place.", ru: "Доказательство, что вы были в другом месте.", uz: "Boshqa joyda bo‘lganingizning isboti." },
          why: { en: "an alibi = proof that you were somewhere else when the crime happened.", ru: "alibi = доказательство, что вы были в другом месте во время преступления.", uz: "alibi = jinoyat sodir bo‘lganda boshqa joyda bo‘lganingizning isboti." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e10", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "The white mark on the floor was the most important ___.",
          answer: ["clue"],
          tr: { ru: "Белый след на полу был самой важной уликой.", uz: "Poldagi oq iz eng muhim dalil edi." },
          hint: { en: "A small piece of information that helps you find the answer.", ru: "Небольшая деталь, которая помогает найти ответ.", uz: "Javob topishga yordam beradigan kichik ma’lumot." },
          why: { en: "a clue = a detail that helps you solve a mystery.", ru: "clue = деталь, которая помогает раскрыть загадку.", uz: "clue = jumboqni yechishga yordam beradigan tafsilot." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e11", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "Javlon had a ___: he failed English last year and was afraid of failing again.",
          answer: ["motive"],
          tr: { ru: "У Джавлона был мотив: в прошлом году он провалил английский и боялся провалиться снова.", uz: "Javlonning motivi bor edi: o‘tgan yili ingliz tilidan yiqilgan va yana yiqilishdan qo‘rqardi." },
          hint: { en: "The reason why someone does something bad.", ru: "Причина, по которой кто-то делает что-то плохое.", uz: "Kimdir yomon ish qilishining sababi." },
          why: { en: "a motive = a reason for doing something, especially a crime.", ru: "motive = причина поступка, особенно преступления.", uz: "motive = biror ishning, ayniqsa jinoyatning sababi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e12", kind: "order", instr: ORDER_Q,
          words: ["Who", "do", "you", "think", "took", "the", "papers?"],
          tr: { ru: "Как ты думаешь, кто взял работы?", uz: "Sizningcha, varaqalarni kim olgan?" },
          hint: { en: "Who + do you think + verb…?", ru: "Who + do you think + глагол…?", uz: "Who + do you think + fe’l…?" },
          why: { en: "Who is the subject of took, so there is no extra did: Who do you think took the papers?", ru: "Who — подлежащее для took, поэтому лишнего did нет: Who do you think took the papers?", uz: "Who — took ning egasi, shuning uchun ortiqcha did yo‘q: Who do you think took the papers?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e13", kind: "order", instr: ORDER,
          words: ["Bobur", "gave", "his", "keys", "to", "a", "student."],
          tr: { ru: "Бобур отдал свои ключи ученику.", uz: "Bobur kalitlarini o‘quvchiga berdi." },
          hint: { en: "Subject + gave + thing + to + person.", ru: "Подлежащее + gave + что + to + кому.", uz: "Ega + gave + narsa + to + shaxs." },
          why: { en: "give something to someone: Bobur gave his keys to a student.", ru: "give something to someone: Bobur gave his keys to a student.", uz: "give something to someone: Bobur gave his keys to a student." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e14", kind: "fix", instr: FIX,
          sentence: "It mustn't be Zarina, because she was ill at home.", at: 1, answer: ["can't", "cannot", "couldn't"],
          hint: { en: "Deduction, not a rule.", ru: "Вывод, а не правило.", uz: "Xulosa, qoida emas." },
          why: { en: "Negative deduction = can't: It can't be Zarina.", ru: "Отрицательный вывод = can't: It can't be Zarina.", uz: "Inkor xulosa = can't: It can't be Zarina." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e15", kind: "fix", instr: FIX,
          sentence: "The exam papers were missed on Monday morning.", at: 4, answer: ["missing"],
          hint: { en: "Lost things are…", ru: "Пропавшие вещи — это…", uz: "Yo‘qolgan narsalar…" },
          why: { en: "be missing = lost, not in its place: The exam papers were missing.", ru: "be missing = пропасть, отсутствовать: The exam papers were missing.", uz: "be missing = yo‘qolgan, joyida yo‘q: The exam papers were missing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e16", kind: "listen", instr: LISTEN,
          say: "Zarina was in bed with flu all weekend, so she can't be the thief.",
          prompt: "What does the speaker think about Zarina?",
          options: ["She is certainly not the thief.", "She might be the thief.", "She is definitely the thief."], answer: 0,
          hint: { en: "Listen for the modal verb.", ru: "Слушайте модальный глагол.", uz: "Modal fe’lga quloq soling." },
          why: { en: "can't be = the speaker is sure it isn't true.", ru: "can't be = говорящий уверен, что это не так.", uz: "can't be = gapiruvchi bunday emasligiga ishonadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e17", kind: "listen", instr: LISTEN,
          say: "The mark on the floor must be from someone's shoe. It's the same white paint as in the gym.",
          prompt: "Where did the paint on the floor come from?",
          options: ["The gym", "The staffroom cupboard", "Javlon's classroom"], answer: 0,
          hint: { en: "the same white paint as in the…", ru: "the same white paint as in the…", uz: "the same white paint as in the…" },
          why: { en: "It's the same white paint as in the gym, where Bobur and Javlon were painting.", ru: "Это та же белая краска, что и в спортзале, где красили Бобур и Джавлон.", uz: "Bu Bobur va Javlon bo‘yagan sport zalidagi oq bo‘yoqning aynan o‘zi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-mystery-read-e18", kind: "dict", instr: DICT,
          say: "There was white paint on his trainers.",
          answer: ["There was white paint on his trainers."],
          hint: { en: "Seven words. trainers = sports shoes.", ru: "Семь слов. trainers = кроссовки.", uz: "Yetti so‘z. trainers = krossovka." },
          why: { en: "This is the clue that proves Javlon was in the staffroom.", ru: "Это улика, которая доказывает, что Джавлон был в учительской.", uz: "Bu Javlonning o‘qituvchilar xonasida bo‘lganini isbotlaydigan dalil." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about the mystery. Then cover them and explain the solution to a friend in your own words.",
          ru: "Послушайте и повторите эти предложения о загадке. Затем закройте их и объясните разгадку другу своими словами.",
          uz: "Jumboq haqidagi bu gaplarni tinglang va takrorlang. Keyin ularni yopib, yechimni do‘stingizga o‘z so‘zlaringiz bilan tushuntiring.",
        },
        lines: [
          { voice: "f", text: "The lock wasn't broken, so the thief must have a key.", tr: { ru: "Замок не был сломан, значит, у вора, должно быть, есть ключ.", uz: "Qulf buzilmagan, demak, o‘g‘rida kalit bo‘lsa kerak." } },
          { voice: "m", text: "It can't be Mr Rakhimov. He was in Bukhara all weekend.", tr: { ru: "Это не может быть господин Рахимов. Он все выходные был в Бухаре.", uz: "Bu Rahimov domla bo‘lishi mumkin emas. U butun dam olish kunlari Buxoroda edi." } },
          { voice: "f2", text: "Javlon failed English last year, so he might want to see the questions.", tr: { ru: "Джавлон в прошлом году провалил английский, так что он, возможно, хотел увидеть вопросы.", uz: "Javlon o‘tgan yili ingliz tilidan yiqilgan, shuning uchun savollarni ko‘rmoqchi bo‘lgan bo‘lishi mumkin." } },
          { voice: "m2", text: "The white paint on his trainers shows that he was in the staffroom.", tr: { ru: "Белая краска на его кроссовках показывает, что он был в учительской.", uz: "Krossovkasidagi oq bo‘yoq uning o‘qituvchilar xonasida bo‘lganini ko‘rsatadi." } },
          { voice: "f", text: "The envelope was still closed. That means he didn't see the questions.", tr: { ru: "Конверт был запечатан. Значит, он не видел вопросов.", uz: "Konvert hali ham yopiq edi. Demak, u savollarni ko‘rmagan." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "Write a short news report for the school website about the missing exam papers (at least 120 words). Say what happened, how Mrs Karimova solved the mystery and what happened next. In the last sentences, give your opinion: was the punishment for Bobur and Javlon fair?",
          ru: "Напишите короткую новость для школьного сайта о пропавших экзаменационных работах (не меньше 120 слов). Расскажите, что случилось, как госпожа Каримова раскрыла загадку и что было потом. В последних предложениях выскажите своё мнение: было ли наказание для Бобура и Джавлона справедливым?",
          uz: "Maktab sayti uchun yo‘qolgan imtihon varaqalari haqida qisqa yangilik yozing (kamida 120 so‘z). Nima bo‘lganini, Karimova opa jumboqni qanday yechganini va keyin nima bo‘lganini ayting. Oxirgi gaplarda fikringizni bildiring: Bobur va Javlonga berilgan jazo adolatli bo‘ldimi?",
        },
        tips: [
          { en: "Use past tenses for the story: had locked, found, noticed, had to.", ru: "Для рассказа используйте прошедшие времена: had locked, found, noticed, had to.", uz: "Hikoya uchun o‘tgan zamonlarni ishlating: had locked, found, noticed, had to." },
          { en: "Explain the clues: The lock wasn't broken, so… / The paint showed that…", ru: "Объясните улики: The lock wasn't broken, so… / The paint showed that…", uz: "Dalillarni tushuntiring: The lock wasn't broken, so… / The paint showed that…" },
          { en: "Give your opinion at the end: In my opinion, … because …", ru: "В конце выскажите мнение: In my opinion, … because …", uz: "Oxirida fikringizni bildiring: In my opinion, … because …" },
        ],
        model: "Last Monday our English exam started an hour late because the exam papers were missing. On Friday Mr Rakhimov had locked them in the staffroom cupboard, but on Monday morning the envelope wasn't there. The lock wasn't broken, so the head teacher, Mrs Karimova, decided that the thief must have a key. Mr Rakhimov had an alibi, and Zarina was ill at home. Then Mrs Karimova noticed a white mark on the floor. It was the same paint as in the gym, where Bobur and a student, Javlon, had worked on Saturday. Javlon had borrowed Bobur's keys and taken the envelope, but he didn't open it. In my opinion, the punishment was fair. Javlon has to take the exam next year, but he can still pass it if he studies hard.",
        modelTr: {
          ru: "В прошлый понедельник наш экзамен по английскому начался на час позже, потому что пропали экзаменационные работы. В пятницу господин Рахимов запер их в шкафу в учительской, но в понедельник утром конверта там не было. Замок не был сломан, поэтому директор, госпожа Каримова, решила, что у вора, должно быть, есть ключ. У господина Рахимова было алиби, а Зарина болела дома. Потом госпожа Каримова заметила на полу белый след. Это была та же краска, что и в спортзале, где в субботу работали Бобур и ученик Джавлон. Джавлон взял у Бобура ключи и забрал конверт, но не открыл его. По-моему, наказание было справедливым. Джавлону придётся сдавать экзамен в следующем году, но он всё ещё может его сдать, если будет усердно заниматься.",
          uz: "O‘tgan dushanba kuni ingliz tili imtihonimiz bir soat kech boshlandi, chunki imtihon varaqalari yo‘qolib qolgan edi. Juma kuni Rahimov domla ularni o‘qituvchilar xonasidagi shkafga qulflab qo‘ygan edi, lekin dushanba ertalab konvert u yerda yo‘q edi. Qulf buzilmagan edi, shuning uchun direktor Karimova opa o‘g‘rida kalit bo‘lsa kerak, degan qarorga keldi. Rahimov domlaning alibisi bor edi, Zarina esa uyda kasal edi. Keyin Karimova opa polda oq izni payqadi. Bu shanba kuni Bobur va o‘quvchi Javlon ishlagan sport zalidagi bo‘yoqning aynan o‘zi edi. Javlon Boburning kalitlarini olib, konvertni olgan, lekin uni ochmagan edi. Menimcha, jazo adolatli bo‘ldi. Javlon imtihonni keyingi yili topshirishi kerak, lekin agar astoydil o‘qisa, baribir uni topshira oladi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-mystery-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "Who took the envelope?",
        options: ["Javlon", "Bobur", "Zarina", "Mr Rakhimov"], answer: 0,
        hint: { en: "Whose bag was it in?", ru: "В чьей сумке он был?", uz: "U kimning sumkasida edi?" },
        why: { en: "Javlon borrowed Bobur's keys and took the envelope. It was in his bag.", ru: "Джавлон взял ключи Бобура и забрал конверт. Он был в его сумке.", uz: "Javlon Boburning kalitlarini olib, konvertni olgan. U uning sumkasida edi." },
      },
      {
        id: "b1-mystery-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which clue led Mrs Karimova to the solution?",
        options: ["A white mark on the floor", "A cold cup of tea", "A broken lock", "A photo from the wedding"], answer: 0,
        hint: { en: "What did she notice near the cupboard?", ru: "Что она заметила у шкафа?", uz: "U shkaf yonida nimani payqadi?" },
        why: { en: "The white mark in the shape of a shoe connected the staffroom with the paint in the gym.", ru: "Белый след в форме подошвы связал учительскую с краской в спортзале.", uz: "Poyabzal shaklidagi oq iz o‘qituvchilar xonasini sport zalidagi bo‘yoq bilan bog‘ladi." },
      },
      {
        id: "b1-mystery-read-q3", kind: "fill",
        instr: { en: "Complete with one word from the lesson.", ru: "Дополните одним словом из урока.", uz: "Darsdagi bitta so‘z bilan to‘ldiring." },
        prompt: "There were three ___: Mr Rakhimov, Zarina and Bobur.",
        answer: ["suspects"],
        tr: { ru: "Было трое подозреваемых: господин Рахимов, Зарина и Бобур.", uz: "Uchta gumondor bor edi: Rahimov domla, Zarina va Bobur." },
        hint: { en: "People who might have done it. Plural.", ru: "Люди, которые могли это сделать. Множественное число.", uz: "Buni qilgan bo‘lishi mumkin bo‘lgan odamlar. Ko‘plik." },
        why: { en: "suspects = people who might be guilty.", ru: "suspects = люди, которые, возможно, виновны.", uz: "suspects = aybdor bo‘lishi mumkin bo‘lgan odamlar." },
      },
      {
        id: "b1-mystery-read-q4", kind: "fix", instr: FIX,
        sentence: "Mr Rakhimov has an alibi, so he must be the thief.", at: 7, answer: ["can't", "cannot", "couldn't"],
        hint: { en: "An alibi proves he was somewhere else.", ru: "Алиби доказывает, что он был в другом месте.", uz: "Alibi uning boshqa joyda bo‘lganini isbotlaydi." },
        why: { en: "With an alibi, he is surely not the thief: he can't be the thief.", ru: "Раз у него есть алиби, он точно не вор: he can't be the thief.", uz: "Alibisi bor ekan, u aniq o‘g‘ri emas: he can't be the thief." },
      },
      {
        id: "b1-mystery-read-q5", kind: "mc", instr: CHOOSE,
        prompt: "What can we infer about Javlon?",
        options: ["He was afraid of failing English again.", "He wanted to sell the questions.", "He was Bobur's son.", "He was a very good English student."], answer: 0,
        hint: { en: "What did he say about last year and his parents?", ru: "Что он сказал о прошлом годе и родителях?", uz: "U o‘tgan yil va ota-onasi haqida nima dedi?" },
        why: { en: "He failed English last year and his parents were angry, so he must be afraid of failing again.", ru: "Он провалил английский в прошлом году, и родители сердились, так что он, должно быть, боялся провалиться снова.", uz: "U o‘tgan yili ingliz tilidan yiqilgan va ota-onasining jahli chiqqan, demak, u yana yiqilishdan qo‘rqqan bo‘lsa kerak." },
      },
    ],
  },
  {
    id: "b1-deduce-speak", level: "b1", unit: "b1-u8", title: "Speaking: what's happening here?",
    mins: 15, skills: ["speaking", "listening", "grammar"],
    goal: {
      en: "You will be able to describe a photo or a situation, say where things are, speculate about who the people are, what they are doing and how they feel (She must be…, They might be…, It can't be…), and give your evidence, as in a speaking exam.",
      ru: "Вы научитесь описывать фотографию или ситуацию, говорить, где что находится, высказывать предположения о том, кто эти люди, что они делают и что чувствуют (She must be…, They might be…, It can't be…), и объяснять, на чём основаны ваши выводы, как на устном экзамене.",
      uz: "Siz rasm yoki vaziyatni tasvirlashni, narsalar qayerda ekanini aytishni, odamlar kim ekani, nima qilayotgani va nimani his qilayotgani haqida taxmin qilishni (She must be…, They might be…, It can't be…) hamda og‘zaki imtihondagidek dalillaringizni keltirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Describing a photo: where and what", ru: "Описание фотографии: где и что", uz: "Rasmni tasvirlash: qayerda va nima" },
        body: {
          en: "In many speaking exams you get a photo and have to talk about it for about a minute. Start with the general situation (where the people are), then describe details. Use the present continuous for what people are doing at the moment of the photo: A man is holding flowers. Use place phrases to help the listener \"see\" the photo. Note: in the background (not on the background).",
          ru: "На многих устных экзаменах вам дают фотографию, и нужно говорить о ней около минуты. Начните с общей ситуации (где находятся люди), затем опишите детали. Для того, что люди делают в момент съёмки, используйте Present Continuous: A man is holding flowers. Фразы о местоположении помогают слушателю «увидеть» фото. Обратите внимание: in the background (а не on the background — «на заднем плане»).",
          uz: "Ko‘p og‘zaki imtihonlarda sizga rasm beriladi va u haqida taxminan bir daqiqa gapirishingiz kerak. Umumiy vaziyatdan boshlang (odamlar qayerda), keyin tafsilotlarni tasvirlang. Rasmga olingan paytda odamlar nima qilayotgani uchun Present Continuous ishlating: A man is holding flowers. Joy iboralari tinglovchiga rasmni «ko‘rish»ga yordam beradi. E’tibor bering: in the background (on the background emas — «orqa fonda»).",
        },
        rules: [
          { en: "Start: In this photo I can see… · The photo shows… · It looks like a / an + place.", ru: "Начало: In this photo I can see… · The photo shows… · It looks like a / an + место.", uz: "Boshlash: In this photo I can see… · The photo shows… · It looks like a / an + joy." },
          { en: "Place: in the foreground · in the background · in the middle · on the left / right · next to…", ru: "Место: in the foreground (на переднем плане) · in the background (на заднем плане) · in the middle · on the left / right · next to…", uz: "Joy: in the foreground (old fonda) · in the background (orqa fonda) · in the middle · on the left / right · next to…" },
          { en: "Action now: She's holding… · They're waiting for… · He's wearing…", ru: "Действие: She's holding… · They're waiting for… · He's wearing…", uz: "Harakat: She's holding… · They're waiting for… · He's wearing…" },
          { en: "look + adjective (She looks tired) · look like + noun (It looks like a wedding) · look as if + sentence (It looks as if they're celebrating)", ru: "look + прилагательное (She looks tired) · look like + существительное (It looks like a wedding) · look as if + предложение (It looks as if they're celebrating)", uz: "look + sifat (She looks tired) · look like + ot (It looks like a wedding) · look as if + gap (It looks as if they're celebrating)" },
        ],
        pattern: "where → who → what they're doing → how they look",
      },
      {
        t: "explain",
        head: { en: "Speculating: who, why, how they feel", ru: "Предположения: кто, почему, что чувствуют", uz: "Taxmin qilish: kim, nega, nimani his qilyapti" },
        body: {
          en: "A photo never tells you everything, so the examiner wants you to speculate. Use the modals from this unit and always add evidence: Judging by…, because…, so… To guess about something that happened before the photo, use modal + have + past participle: The road is wet, so it must have rained. He looks sad. He might have lost his job. You will study this form in detail at B2; for now, use it in these simple phrases.",
          ru: "Фотография никогда не рассказывает всего, поэтому экзаменатор ждёт от вас предположений. Используйте модальные глаголы из этого раздела и всегда добавляйте доказательство: Judging by… (судя по…), because…, so… Чтобы предположить, что случилось ДО снимка, используйте модальный глагол + have + 3-я форма: The road is wet, so it must have rained (должно быть, шёл дождь). He looks sad. He might have lost his job (возможно, он потерял работу). Подробно эту форму вы изучите на уровне B2, а пока используйте её в таких простых фразах.",
          uz: "Rasm hech qachon hamma narsani aytmaydi, shuning uchun imtihon oluvchi sizdan taxmin kutadi. Shu bo‘limdagi modal fe’llarni ishlating va doim dalil qo‘shing: Judging by… (…ga qaraganda), because…, so… Rasmdan OLDIN nima bo‘lganini taxmin qilish uchun modal fe’l + have + 3-shakl ishlating: The road is wet, so it must have rained (yomg‘ir yog‘gan bo‘lsa kerak). He looks sad. He might have lost his job (balki ishidan ayrilgandir). Bu shaklni B2 darajasida batafsil o‘rganasiz, hozircha uni shunday oddiy iboralarda ishlating.",
        },
        rules: [
          { en: "Sure: She must be a teacher — she's standing in front of a class.", ru: "Уверенно: She must be a teacher — she's standing in front of a class.", uz: "Ishonch bilan: She must be a teacher — she's standing in front of a class." },
          { en: "Possible: They might / could be sisters. Perhaps they're on holiday. I'd say he's about thirty.", ru: "Возможно: They might / could be sisters. Perhaps they're on holiday. I'd say he's about thirty. (Я бы сказал, ему около тридцати.)", uz: "Ehtimol: They might / could be sisters. Perhaps they're on holiday. I'd say he's about thirty. (Menimcha, u o‘ttizlarda.)" },
          { en: "Sure not: It can't be summer — everyone is wearing a coat.", ru: "Точно нет: It can't be summer — everyone is wearing a coat.", uz: "Aniq emas: It can't be summer — everyone is wearing a coat." },
          { en: "Before the photo: They must have won. · She might have missed the bus. · It's hard to say, but…", ru: "До снимка: They must have won. · She might have missed the bus. · It's hard to say, but… (Трудно сказать, но…)", uz: "Rasmdan oldin: They must have won. · She might have missed the bus. · It's hard to say, but… (Aytish qiyin, lekin…)" },
        ],
        pattern: "Judging by + evidence, + must / might / can't + be…",
      },
      {
        t: "explain",
        head: { en: "Strategy: Describe → Guess → Reason", ru: "Стратегия: описать → предположить → обосновать", uz: "Strategiya: tasvirlash → taxmin qilish → asoslash" },
        body: {
          en: "Don't just list what you see (a man, a table, a cup). For each part of the photo, follow three steps: describe it, make a guess, and give a reason. If you don't know a word, describe it: a thing for carrying babies. Keep talking: use fillers like Let me see… or What else?… instead of being silent.",
          ru: "Не перечисляйте просто то, что видите (a man, a table, a cup). Для каждой части фото сделайте три шага: опишите, предположите и объясните. Если не знаете слова, опишите предмет: a thing for carrying babies. Не замолкайте: используйте фразы-паузы вроде Let me see… (Так, посмотрим…) или What else?… (Что ещё?…).",
          uz: "Ko‘rganlaringizni shunchaki sanab o‘tmang (a man, a table, a cup). Rasmning har bir qismi uchun uch qadamni bajaring: tasvirlang, taxmin qiling va sabab keltiring. So‘zni bilmasangiz, narsani tasvirlang: a thing for carrying babies. Jim qolmang: Let me see… (Qani, ko‘raylik…) yoki What else?… (Yana nima?…) kabi to‘ldiruvchi iboralarni ishlating.",
        },
        rules: [
          { en: "Describe: A young man is holding a big bunch of flowers.", ru: "Опишите: A young man is holding a big bunch of flowers.", uz: "Tasvirlang: A young man is holding a big bunch of flowers." },
          { en: "Guess: He must be waiting for someone special.", ru: "Предположите: He must be waiting for someone special.", uz: "Taxmin qiling: He must be waiting for someone special." },
          { en: "Reason: …because he looks nervous and he keeps checking the board.", ru: "Обоснуйте: …because he looks nervous and he keeps checking the board.", uz: "Asoslang: …because he looks nervous and he keeps checking the board." },
        ],
        pattern: "Describe → Guess → Reason",
      },
      {
        t: "examples",
        items: [
          { en: "In this photo I can see a young man at an airport.", tr: { ru: "На этой фотографии я вижу молодого человека в аэропорту.", uz: "Bu rasmda men aeroportdagi yigitni ko‘ryapman." }, hl: "In this photo I can see" },
          { en: "In the background there are lots of people with suitcases.", tr: { ru: "На заднем плане много людей с чемоданами.", uz: "Orqa fonda chamadonli ko‘p odamlar bor." }, hl: "In the background" },
          { en: "Judging by the flowers, he must be waiting for someone special.", tr: { ru: "Судя по цветам, он, должно быть, ждёт кого-то особенного.", uz: "Gullarga qaraganda, u kimnidir alohida odamni kutayotgan bo‘lsa kerak." }, hl: "Judging by the flowers" },
          { en: "She looks tired, but happy.", tr: { ru: "Она выглядит уставшей, но счастливой.", uz: "U charchagan, lekin baxtli ko‘rinadi." }, hl: "looks tired", note: { en: "look + adjective, without like.", ru: "look + прилагательное, без like.", uz: "look + sifat, like siz." } },
          { en: "It looks like a wedding party.", tr: { ru: "Похоже на свадьбу.", uz: "To‘y bazmiga o‘xshaydi." }, hl: "looks like a wedding", note: { en: "look like + noun.", ru: "look like + существительное.", uz: "look like + ot." } },
          { en: "It looks as if they're celebrating something.", tr: { ru: "Похоже, они что-то празднуют.", uz: "Ular nimanidir nishonlayotganga o‘xshaydi." }, hl: "looks as if" },
          { en: "They might be colleagues, or they could be old friends.", tr: { ru: "Они могут быть коллегами, а может, это старые друзья.", uz: "Ular hamkasblar bo‘lishi mumkin, yoki eski do‘stlar bo‘lishi mumkin." }, hl: "might be colleagues" },
          { en: "Everyone is wearing a coat, so it can't be summer.", tr: { ru: "Все в пальто, так что это не может быть лето.", uz: "Hamma palto kiygan, demak, bu yoz bo‘lishi mumkin emas." }, hl: "can't be summer" },
          { en: "The road is wet, so it must have rained.", tr: { ru: "Дорога мокрая, значит, прошёл дождь.", uz: "Yo‘l ho‘l, demak, yomg‘ir yog‘gan bo‘lsa kerak." }, hl: "must have rained", note: { en: "must have + past participle = a guess about the past.", ru: "must have + 3-я форма = предположение о прошлом.", uz: "must have + 3-shakl = o‘tmish haqidagi taxmin." } },
          { en: "It's hard to say, but I'd say she's about forty.", tr: { ru: "Трудно сказать, но я бы сказал, что ей около сорока.", uz: "Aytish qiyin, lekin menimcha, u qirqlarda." }, hl: "I'd say" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "background", ipa: "/ˈbæk.ɡraʊnd/", pos: "noun", def: { en: "the part of a picture that is behind the main things or people", ru: "часть картинки позади главных предметов или людей; задний план, фон", uz: "rasmning asosiy narsalar yoki odamlar orqasidagi qismi; orqa fon" }, tr: { ru: "задний план, фон", uz: "orqa fon" }, ex: "In the background you can see some mountains.", exTr: { ru: "На заднем плане видны горы.", uz: "Orqa fonda tog‘lar ko‘rinib turibdi." } },
          { w: "foreground", ipa: "/ˈfɔː.ɡraʊnd/", pos: "noun", def: { en: "the part of a picture that is nearest to you", ru: "часть картинки, ближайшая к вам; передний план", uz: "rasmning sizga eng yaqin qismi; old fon" }, tr: { ru: "передний план", uz: "old fon" }, ex: "In the foreground there's a little girl with a balloon.", exTr: { ru: "На переднем плане маленькая девочка с воздушным шариком.", uz: "Old fonda pufak ushlagan kichkina qizcha bor." } },
          { w: "judging by", ipa: "/ˈdʒʌdʒ.ɪŋ baɪ/", pos: "phrase", def: { en: "used before the evidence for your opinion", ru: "используется перед фактом, на котором основано ваше мнение; судя по", uz: "fikringiz asoslangan dalildan oldin ishlatiladi; …ga qaraganda" }, tr: { ru: "судя по", uz: "…ga qaraganda" }, ex: "Judging by his uniform, he must be a pilot.", exTr: { ru: "Судя по форме, он, должно быть, пилот.", uz: "Formasiga qaraganda, u uchuvchi bo‘lsa kerak." } },
          { w: "look like", ipa: "/ˈlʊk laɪk/", pos: "verb", def: { en: "to seem to be something (+ noun); to be similar to someone", ru: "казаться чем-то (+ существительное); быть похожим на кого-то", uz: "biror narsaga o‘xshab ko‘rinmoq (+ ot); kimgadir o‘xshamoq" }, tr: { ru: "быть похожим на", uz: "o‘xshamoq" }, ex: "It looks like a birthday party.", exTr: { ru: "Это похоже на день рождения.", uz: "Bu tug‘ilgan kun bazmiga o‘xshaydi." } },
          { w: "perhaps", ipa: "/pəˈhæps/", pos: "adverb", def: { en: "possibly; maybe", ru: "возможно; может быть", uz: "ehtimol; balki" }, tr: { ru: "возможно", uz: "ehtimol, balki" }, ex: "Perhaps they're waiting for a taxi.", exTr: { ru: "Возможно, они ждут такси.", uz: "Balki ular taksi kutayotgandir." } },
          { w: "celebrate", ipa: "/ˈsel.ə.breɪt/", pos: "verb", def: { en: "to do something enjoyable for a special day or a success", ru: "делать что-то приятное по случаю особого дня или успеха; праздновать", uz: "maxsus kun yoki muvaffaqiyat munosabati bilan yoqimli narsa qilmoq; nishonlamoq" }, tr: { ru: "праздновать", uz: "nishonlamoq" }, ex: "The team is celebrating their win.", exTr: { ru: "Команда празднует победу.", uz: "Jamoa g‘alabasini nishonlayapti." } },
          { w: "upset", ipa: "/ʌpˈset/", pos: "adjective", def: { en: "unhappy and worried because something bad happened", ru: "расстроенный из-за того, что случилось что-то плохое", uz: "yomon narsa yuz bergani uchun xafa va xavotirda" }, tr: { ru: "расстроенный", uz: "xafa" }, ex: "The boy looks upset. He might have lost his toy.", exTr: { ru: "Мальчик выглядит расстроенным. Возможно, он потерял игрушку.", uz: "Bola xafa ko‘rinadi. Balki o‘yinchog‘ini yo‘qotgandir." } },
          { w: "relaxed", ipa: "/rɪˈlækst/", pos: "adjective", def: { en: "calm and not worried", ru: "спокойный, без беспокойства; расслабленный", uz: "xotirjam va tashvishsiz" }, tr: { ru: "расслабленный", uz: "xotirjam" }, ex: "The people on the beach look very relaxed.", exTr: { ru: "Люди на пляже выглядят очень расслабленными.", uz: "Plyajdagi odamlar juda xotirjam ko‘rinadi." } },
          { w: "crowd", ipa: "/kraʊd/", pos: "noun", def: { en: "a large group of people in one place", ru: "большая группа людей в одном месте; толпа", uz: "bir joydagi katta odamlar guruhi; olomon" }, tr: { ru: "толпа", uz: "olomon" }, ex: "There's a huge crowd outside the stadium.", exTr: { ru: "У стадиона огромная толпа.", uz: "Stadion tashqarisida katta olomon bor." } },
          { w: "suitcase", ipa: "/ˈsuːt.keɪs/", pos: "noun", def: { en: "a large bag with a handle for carrying clothes when you travel", ru: "большая сумка с ручкой для одежды в поездке; чемодан", uz: "sayohatda kiyim olib yurish uchun dastali katta sumka; chamadon" }, tr: { ru: "чемодан", uz: "chamadon" }, ex: "She's pulling a heavy suitcase.", exTr: { ru: "Она тащит тяжёлый чемодан.", uz: "U og‘ir chamadonni sudrab ketyapti." } },
          { w: "it's hard to say", ipa: "/ɪts ˌhɑːd tə ˈseɪ/", pos: "phrase", def: { en: "used when you are not sure about something", ru: "используется, когда вы в чём-то не уверены; трудно сказать", uz: "biror narsaga ishonchingiz komil bo‘lmaganda ishlatiladi; aytish qiyin" }, tr: { ru: "трудно сказать", uz: "aytish qiyin" }, ex: "It's hard to say where they are. It could be Spain.", exTr: { ru: "Трудно сказать, где они. Может быть, это Испания.", uz: "Ular qayerdaligini aytish qiyin. Ispaniya bo‘lishi mumkin." } },
        ],
      },
      {
        t: "listen",
        title: "A speaking exam: describe the photo",
        intro: {
          en: "Dilnoza is taking a speaking exam. The examiner gives her a photo of a man at an airport. Listen to how she describes it, speculates and gives reasons.",
          ru: "Дильноза сдаёт устный экзамен. Экзаменатор даёт ей фотографию мужчины в аэропорту. Послушайте, как она описывает фото, делает предположения и объясняет их.",
          uz: "Dilnoza og‘zaki imtihon topshiryapti. Imtihon oluvchi unga aeroportdagi erkakning rasmini beradi. U rasmni qanday tasvirlashi, taxmin qilishi va sabab keltirishini tinglang.",
        },
        lines: [
          { who: "Examiner", voice: "m2", text: "Dilnoza, here is your photo. Please tell me what you can see and what you think is happening.", tr: { ru: "Дильноза, вот ваша фотография. Расскажите, пожалуйста, что вы видите и что, по-вашему, происходит.", uz: "Dilnoza, mana sizning rasmingiz. Iltimos, nimani ko‘rayotganingizni va nima bo‘layapti deb o‘ylashingizni ayting." } },
          { who: "Dilnoza", voice: "f", text: "OK. In this photo I can see a young man at an airport. He's standing in the arrivals hall, and he's holding a big bunch of flowers and a sign that says \"Welcome home, Sara\".", tr: { ru: "Хорошо. На этой фотографии я вижу молодого человека в аэропорту. Он стоит в зале прилёта и держит большой букет цветов и табличку с надписью «С возвращением домой, Сара».", uz: "Xo‘p. Bu rasmda aeroportdagi yigitni ko‘ryapman. U kelish zalida turibdi, qo‘lida katta guldasta va «Uyga xush kelibsan, Sara» degan yozuv bor." } },
          { who: "Dilnoza", voice: "f", text: "Judging by the flowers, he must be waiting for someone special. It might be his girlfriend, or it could be his sister. He looks a bit nervous, so I'd say it's probably his girlfriend.", tr: { ru: "Судя по цветам, он, должно быть, ждёт кого-то особенного. Это может быть его девушка, а может, сестра. Он выглядит немного взволнованным, так что я бы сказала, что это, скорее всего, его девушка.", uz: "Gullarga qaraganda, u kimnidir alohida odamni kutayotgan bo‘lsa kerak. Bu uning sevgilisi yoki opasi bo‘lishi mumkin. U biroz hayajonlangan ko‘rinadi, shuning uchun menimcha, bu ehtimol sevgilisi." } },
          { who: "Dilnoza", voice: "f", text: "In the background there are lots of people with suitcases. They look tired, so they must have just arrived from a long flight.", tr: { ru: "На заднем плане много людей с чемоданами. Они выглядят уставшими, так что, должно быть, только что прилетели после долгого перелёта.", uz: "Orqa fonda chamadonli ko‘p odamlar bor. Ular charchagan ko‘rinadi, demak, uzoq parvozdan endigina kelgan bo‘lsa kerak." } },
          { who: "Dilnoza", voice: "f", text: "The man is wearing a suit and a tie, so he can't be on holiday. Perhaps he came straight from work.", tr: { ru: "Мужчина в костюме и галстуке, так что он не может быть в отпуске. Возможно, он приехал прямо с работы.", uz: "Erkak kostyum va galstuk taqqan, demak, u ta’tilda bo‘lishi mumkin emas. Balki u to‘g‘ri ishdan kelgandir." } },
          { who: "Examiner", voice: "m2", text: "Thank you. Why do you think Sara has been away?", tr: { ru: "Спасибо. Как вы думаете, почему Сара была в отъезде?", uz: "Rahmat. Sizningcha, Sara nega uzoqda bo‘lgan?" } },
          { who: "Dilnoza", voice: "f", text: "It's hard to say. She might be a student who studies abroad, or she might work in another country. The sign says \"Welcome home\", so it can't be a short business trip. She must be coming back after a long time.", tr: { ru: "Трудно сказать. Она может быть студенткой, которая учится за границей, или, может быть, работает в другой стране. На табличке написано «С возвращением домой», так что это не может быть короткая командировка. Должно быть, она возвращается после долгого отсутствия.", uz: "Aytish qiyin. U chet elda o‘qiydigan talaba bo‘lishi mumkin, yoki boshqa davlatda ishlashi mumkin. Yozuvda «Uyga xush kelibsan» deyilgan, demak, bu qisqa xizmat safari bo‘lishi mumkin emas. U uzoq vaqtdan keyin qaytayotgan bo‘lsa kerak." } },
          { who: "Examiner", voice: "m2", text: "And how do you think the man feels?", tr: { ru: "А что, по-вашему, чувствует мужчина?", uz: "Sizningcha, erkak o‘zini qanday his qilyapti?" } },
          { who: "Dilnoza", voice: "f", text: "He looks happy, but also a little nervous. It looks as if he's planning something. Maybe he's going to ask her to marry him! That would explain the flowers.", tr: { ru: "Он выглядит счастливым, но и немного взволнованным. Похоже, он что-то задумал. Может быть, он собирается сделать ей предложение! Это объяснило бы цветы.", uz: "U baxtli, lekin biroz hayajonlangan ham ko‘rinadi. Nimanidir rejalashtirayotganga o‘xshaydi. Balki unga turmush qurishni taklif qilmoqchidir! Gullar shuning uchun bo‘lsa kerak." } },
          { who: "Examiner", voice: "m2", text: "Thank you, Dilnoza. That's the end of the test.", tr: { ru: "Спасибо, Дильноза. На этом экзамен окончен.", uz: "Rahmat, Dilnoza. Imtihon tugadi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "On the background there are some mountains.", right: "In the background there are some mountains.",
            why: { en: "Use in with background, foreground and the middle. Russian «на заднем плане» and Uzbek «orqa fonda» make on feel natural, but it's wrong.", ru: "С background, foreground и the middle используется in. Из-за «на заднем плане» хочется сказать on, но это ошибка.", uz: "background, foreground va the middle bilan in ishlatiladi. «orqa fonda» tufayli on deyish tabiiy tuyuladi, lekin bu xato." },
          },
          {
            wrong: "She looks like tired.", right: "She looks tired.",
            why: { en: "look + adjective (looks tired). Use look like only before a noun: She looks like a teacher.", ru: "look + прилагательное (looks tired). look like — только перед существительным: She looks like a teacher.", uz: "look + sifat (looks tired). look like faqat otdan oldin: She looks like a teacher." },
          },
          {
            wrong: "It can be a birthday party.", right: "It could / might be a birthday party.",
            why: { en: "For a guess about this situation, use could, might or may, not can.", ru: "Для предположения о данной ситуации используйте could, might или may, а не can.", uz: "Shu vaziyat haqidagi taxmin uchun can emas, could, might yoki may ishlating." },
          },
          {
            wrong: "There is a man, a table, a cup and a window.", right: "There's a man sitting at a table with a cup. He might be waiting for someone.",
            why: { en: "Don't just list things. Describe, guess and give a reason.", ru: "Не перечисляйте предметы. Опишите, предположите и объясните.", uz: "Narsalarni shunchaki sanab o‘tmang. Tasvirlang, taxmin qiling va sabab keltiring." },
          },
          {
            wrong: "They're wearing uniforms, so they mustn't be tourists.", right: "They're wearing uniforms, so they can't be tourists.",
            why: { en: "The negative of must (deduction) is can't. mustn't means \"not allowed\".", ru: "Отрицание must в значении вывода — can't. mustn't значит «нельзя».", uz: "Xulosa ma’nosidagi must ning inkori — can't. mustn't «mumkin emas, taqiqlangan» degani." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e1", kind: "listen", instr: LISTEN,
          say: "Judging by the flowers, he must be waiting for someone special.",
          prompt: "How sure is Dilnoza that he is waiting for someone special?",
          options: ["Very sure", "Not sure at all", "Sure that he isn't"], answer: 0,
          hint: { en: "Listen for the modal verb.", ru: "Слушайте модальный глагол.", uz: "Modal fe’lga quloq soling." },
          why: { en: "must be waiting = she is almost sure, and the flowers are her evidence.", ru: "must be waiting = она почти уверена, а цветы — её доказательство.", uz: "must be waiting = u deyarli ishonadi, gullar esa uning dalili." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e2", kind: "listen", instr: LISTEN,
          say: "The man is wearing a suit and a tie, so he can't be on holiday.",
          prompt: "What does Dilnoza think?",
          options: ["He is definitely not on holiday.", "He might be on holiday.", "He is going on holiday."], answer: 0,
          hint: { en: "can't be = sure it isn't true.", ru: "can't be = уверена, что это не так.", uz: "can't be = bunday emasligiga ishonchi komil." },
          why: { en: "The suit and tie are her evidence: he can't be on holiday.", ru: "Костюм и галстук — её доказательство: he can't be on holiday.", uz: "Kostyum va galstuk — uning dalili: he can't be on holiday." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e3", kind: "mc",
          instr: { en: "Think about Dilnoza's answer. Choose the correct answer.", ru: "Вспомните ответ Дильнозы. Выберите правильный ответ.", uz: "Dilnozaning javobini eslang. To‘g‘ri javobni tanlang." },
          prompt: "Why does Dilnoza think Sara has been away for a long time?",
          options: ["The sign says \"Welcome home\".", "Sara has a lot of suitcases.", "The man is wearing a suit."], answer: 0,
          hint: { en: "What is written on the sign?", ru: "Что написано на табличке?", uz: "Yozuvda nima yozilgan?" },
          why: { en: "\"Welcome home\" suggests a long time away, so it can't be a short business trip.", ru: "«Welcome home» говорит о долгом отсутствии, поэтому это не может быть короткая командировка.", uz: "«Welcome home» uzoq vaqt yo‘q bo‘lganini bildiradi, shuning uchun bu qisqa xizmat safari bo‘lishi mumkin emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e4", kind: "mc",
          instr: { en: "Think about Dilnoza's answer. Choose the correct answer.", ru: "Вспомните ответ Дильнозы. Выберите правильный ответ.", uz: "Dilnozaning javobini eslang. To‘g‘ri javobni tanlang." },
          prompt: "Why does she say the people in the background must have just arrived from a long flight?",
          options: ["They look tired and have suitcases.", "They are holding flowers.", "They are wearing suits."], answer: 0,
          hint: { en: "Describe → Guess → Reason. What is the reason?", ru: "Описание → предположение → причина. Какая причина?", uz: "Tasvir → taxmin → sabab. Sabab nima?" },
          why: { en: "They look tired and they have suitcases: that is her evidence.", ru: "Они выглядят уставшими и у них чемоданы — это её доказательство.", uz: "Ular charchagan ko‘rinadi va chamadonlari bor — bu uning dalili." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e5", kind: "match",
          instr: { en: "Match each phrase with its use.", ru: "Соедините каждую фразу с её назначением.", uz: "Har bir iborani vazifasi bilan moslang." },
          pairs: [
            { en: "In the foreground…", m: { en: "talks about the front of the photo", ru: "говорит о переднем плане фото", uz: "rasmning old qismi haqida gapiradi" } },
            { en: "In the background…", m: { en: "talks about the back of the photo", ru: "говорит о заднем плане фото", uz: "rasmning orqa qismi haqida gapiradi" } },
            { en: "Judging by…", m: { en: "introduces your evidence", ru: "вводит ваше доказательство", uz: "dalilingizni kiritadi" } },
            { en: "It's hard to say.", m: { en: "shows you aren't sure", ru: "показывает, что вы не уверены", uz: "ishonchingiz komil emasligini ko‘rsatadi" } },
            { en: "Let me see…", m: { en: "gives you time to think", ru: "даёт время подумать", uz: "o‘ylash uchun vaqt beradi" } },
          ],
          hint: { en: "Think about where each phrase appears in a photo description.", ru: "Подумайте, где каждая фраза встречается в описании фото.", uz: "Har bir ibora rasm tavsifining qayerida kelishini o‘ylang." },
          why: { en: "Place phrases (foreground, background), evidence (Judging by), uncertainty (It's hard to say) and a filler (Let me see).", ru: "Фразы места (foreground, background), доказательство (Judging by), неуверенность (It's hard to say) и пауза (Let me see).", uz: "Joy iboralari (foreground, background), dalil (Judging by), ishonchsizlik (It's hard to say) va to‘ldiruvchi (Let me see)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e6", kind: "mc", instr: CHOOSE,
          prompt: "The woman on the left looks ___.",
          options: ["worried", "like worried", "as worried"], answer: 0,
          wrong: { 1: { en: "look like + noun. Before an adjective, use look without like.", ru: "look like + существительное. Перед прилагательным — look без like.", uz: "look like + ot. Sifatdan oldin like siz look ishlatiladi." } },
          hint: { en: "worried is an adjective.", ru: "worried — прилагательное.", uz: "worried — sifat." },
          why: { en: "look + adjective: She looks worried.", ru: "look + прилагательное: She looks worried.", uz: "look + sifat: She looks worried." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e7", kind: "mc", instr: CHOOSE,
          prompt: "Everyone is dancing and there's a big cake. It looks ___ a birthday party.",
          options: ["like", "as", "such"], answer: 0,
          hint: { en: "a birthday party is a noun phrase.", ru: "a birthday party — существительное.", uz: "a birthday party — ot." },
          why: { en: "look like + noun: It looks like a birthday party.", ru: "look like + существительное: It looks like a birthday party.", uz: "look like + ot: It looks like a birthday party." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e8", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "___ by their clothes, they must be going to a wedding.",
          answer: ["Judging"],
          tr: { ru: "Судя по их одежде, они, должно быть, идут на свадьбу.", uz: "Kiyimlariga qaraganda, ular to‘yga ketayotgan bo‘lsa kerak." },
          hint: { en: "___ by = судя по / …ga qaraganda.", ru: "___ by = судя по.", uz: "___ by = …ga qaraganda." },
          why: { en: "Judging by + evidence: Judging by their clothes, they must be going to a wedding.", ru: "Judging by + доказательство: Judging by their clothes, they must be going to a wedding.", uz: "Judging by + dalil: Judging by their clothes, they must be going to a wedding." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e9", kind: "fill",
          instr: { en: "Complete with must, might or can't.", ru: "Дополните словом must, might или can't.", uz: "must, might yoki can't bilan to‘ldiring." },
          prompt: "There's snow on the trees and everyone is wearing a hat, so it ___ be summer.",
          answer: ["can't", "cannot", "couldn't", "could not"],
          tr: { ru: "На деревьях снег, и все в шапках, так что это не может быть лето.", uz: "Daraxtlarda qor bor va hamma shapka kiygan, demak, bu yoz bo‘lishi mumkin emas." },
          hint: { en: "You're sure it isn't summer.", ru: "Вы уверены, что это не лето.", uz: "Bu yoz emasligiga ishonchingiz komil." },
          why: { en: "Negative deduction = can't: it can't be summer.", ru: "Отрицательный вывод = can't: it can't be summer.", uz: "Inkor xulosa = can't: it can't be summer." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e10", kind: "mc", instr: CHOOSE,
          prompt: "The ground is white and the children are building a snowman. It ___ snowed last night.",
          options: ["must have", "can't have", "must"], answer: 0,
          wrong: { 2: { en: "For a guess about the past, add have + past participle: must have snowed.", ru: "Для предположения о прошлом добавьте have + 3-ю форму: must have snowed.", uz: "O‘tmish haqidagi taxmin uchun have + 3-shakl qo‘shing: must have snowed." } },
          hint: { en: "A guess about the past (last night).", ru: "Предположение о прошлом (last night).", uz: "O‘tmish haqidagi taxmin (last night)." },
          why: { en: "must have + past participle = I'm sure it happened: It must have snowed last night.", ru: "must have + 3-я форма = я уверен, что это произошло: It must have snowed last night.", uz: "must have + 3-shakl = bu sodir bo‘lganiga ishonchim komil: It must have snowed last night." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e11", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are good ways to speculate about a photo?",
          options: ["She might be waiting for a bus.", "She must be very cold. She's shaking.", "It can be a hospital.", "They look like happy.", "It looks as if they're celebrating something."], answer: [0, 1, 4],
          hint: { en: "Check can and look like.", ru: "Проверьте can и look like.", uz: "can va look like ni tekshiring." },
          why: { en: "It could / might be a hospital (not can). They look happy (no like before an adjective).", ru: "It could / might be a hospital (а не can). They look happy (без like перед прилагательным).", uz: "It could / might be a hospital (can emas). They look happy (sifatdan oldin like siz)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e12", kind: "order", instr: ORDER_Q,
          words: ["What", "do", "you", "think", "is", "happening", "here?"],
          tr: { ru: "Как вы думаете, что здесь происходит?", uz: "Sizningcha, bu yerda nima bo‘lyapti?" },
          hint: { en: "What + do you think + is happening…?", ru: "What + do you think + is happening…?", uz: "What + do you think + is happening…?" },
          why: { en: "What is the subject of is happening, so after do you think the order is What … is happening here?", ru: "What — подлежащее для is happening, поэтому после do you think порядок: What … is happening here?", uz: "What — is happening ning egasi, shuning uchun do you think dan keyin tartib: What … is happening here?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e13", kind: "order", instr: ORDER,
          words: ["It", "looks", "as", "if", "they've", "just", "won", "a", "match."],
          tr: { ru: "Похоже, они только что выиграли матч.", uz: "Ular hozirgina o‘yinda g‘alaba qozonganga o‘xshaydi." },
          hint: { en: "It looks as if + subject + verb.", ru: "It looks as if + подлежащее + глагол.", uz: "It looks as if + ega + fe’l." },
          why: { en: "look as if + a full sentence: It looks as if they've just won a match.", ru: "look as if + полное предложение: It looks as if they've just won a match.", uz: "look as if + to‘liq gap: It looks as if they've just won a match." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e14", kind: "fix", instr: FIX,
          sentence: "On the background there are some old houses.", at: 0, answer: ["In"],
          hint: { en: "Which preposition goes with background?", ru: "Какой предлог употребляется с background?", uz: "background bilan qaysi predlog ishlatiladi?" },
          why: { en: "in the background / in the foreground / in the middle.", ru: "in the background / in the foreground / in the middle.", uz: "in the background / in the foreground / in the middle." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e15", kind: "fix", instr: FIX,
          sentence: "They're all wearing uniforms, so they mustn't be tourists.", at: 6, answer: ["can't", "cannot", "couldn't"],
          hint: { en: "A deduction, not a rule.", ru: "Вывод, а не правило.", uz: "Xulosa, qoida emas." },
          why: { en: "Negative deduction = can't: they can't be tourists.", ru: "Отрицательный вывод = can't: they can't be tourists.", uz: "Inkor xulosa = can't: they can't be tourists." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-deduce-speak-e16", kind: "dict", instr: DICT,
          say: "Judging by the snow, it must be winter.",
          answer: ["Judging by the snow, it must be winter.", "Judging by the snow it must be winter."],
          hint: { en: "Eight words. Judging by + evidence.", ru: "Восемь слов. Judging by + доказательство.", uz: "Sakkiz so‘z. Judging by + dalil." },
          why: { en: "Evidence (the snow) + deduction (it must be winter).", ru: "Доказательство (снег) + вывод (должно быть, зима).", uz: "Dalil (qor) + xulosa (qish bo‘lsa kerak)." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these useful exam phrases. Sound sure with must and can't, and a little less sure with might and perhaps.",
          ru: "Послушайте и повторите полезные экзаменационные фразы. С must и can't говорите уверенно, с might и perhaps — чуть менее уверенно.",
          uz: "Foydali imtihon iboralarini tinglang va takrorlang. must va can't bilan ishonch bilan, might va perhaps bilan esa biroz kamroq ishonch bilan gapiring.",
        },
        lines: [
          { voice: "f", text: "In this photo I can see a family in a park.", tr: { ru: "На этой фотографии я вижу семью в парке.", uz: "Bu rasmda bog‘dagi oilani ko‘ryapman." } },
          { voice: "m", text: "In the background there's a big crowd.", tr: { ru: "На заднем плане большая толпа.", uz: "Orqa fonda katta olomon bor." } },
          { voice: "f2", text: "Judging by their clothes, it must be quite cold.", tr: { ru: "Судя по одежде, должно быть, довольно холодно.", uz: "Kiyimlariga qaraganda, havo ancha sovuq bo‘lsa kerak." } },
          { voice: "m2", text: "They might be celebrating a birthday.", tr: { ru: "Может быть, они празднуют день рождения.", uz: "Balki ular tug‘ilgan kunni nishonlayotgandir." } },
          { voice: "f", text: "It's hard to say, but she looks a bit upset.", tr: { ru: "Трудно сказать, но она выглядит немного расстроенной.", uz: "Aytish qiyin, lekin u biroz xafa ko‘rinadi." } },
          { voice: "m", text: "He's wearing a uniform, so he can't be a tourist.", tr: { ru: "Он в форме, так что он не может быть туристом.", uz: "U forma kiygan, demak, u sayyoh bo‘lishi mumkin emas." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are the student (Timur) in a speaking exam. The photo shows a girl sitting alone on a bench in the rain with a broken umbrella. Read Timur's lines aloud. Then try again and describe a photo from your own phone.",
          ru: "Ролевая игра: вы — студент (Тимур) на устном экзамене. На фото девушка одна сидит на скамейке под дождём со сломанным зонтом. Прочитайте вслух реплики Тимура. Затем попробуйте ещё раз и опишите фотографию из своего телефона.",
          uz: "Rolli o‘yin: siz og‘zaki imtihondagi talabasiz (Temur). Rasmda yomg‘irda singan soyabon bilan skameykada yolg‘iz o‘tirgan qiz bor. Temurning gaplarini ovoz chiqarib o‘qing. Keyin yana urinib ko‘ring va o‘z telefoningizdagi rasmni tasvirlang.",
        },
        lines: [
          { who: "Examiner", voice: "f2", text: "Timur, what can you see in this photo?", tr: { ru: "Тимур, что вы видите на этой фотографии?", uz: "Temur, bu rasmda nimani ko‘ryapsiz?" } },
          { who: "Timur", voice: "m", text: "I can see a young woman sitting alone on a bench in a park. It's raining, and her umbrella is broken.", tr: { ru: "Я вижу молодую женщину, которая одна сидит на скамейке в парке. Идёт дождь, и её зонт сломан.", uz: "Bog‘dagi skameykada yolg‘iz o‘tirgan yosh ayolni ko‘ryapman. Yomg‘ir yog‘yapti, soyaboni esa singan." } },
          { who: "Examiner", voice: "f2", text: "How do you think she feels?", tr: { ru: "Как вы думаете, что она чувствует?", uz: "Sizningcha, u o‘zini qanday his qilyapti?" } },
          { who: "Timur", voice: "m", text: "She looks upset. Judging by her face, she might be waiting for someone who is late.", tr: { ru: "Она выглядит расстроенной. Судя по её лицу, она, может быть, ждёт кого-то, кто опаздывает.", uz: "U xafa ko‘rinadi. Yuziga qaraganda, kechikayotgan birovni kutayotgan bo‘lishi mumkin." } },
          { who: "Examiner", voice: "f2", text: "Why do you think she is sitting in the rain?", tr: { ru: "Почему, по-вашему, она сидит под дождём?", uz: "Sizningcha, u nega yomg‘irda o‘tiribdi?" } },
          { who: "Timur", voice: "m", text: "It's hard to say. She can't be enjoying it, because she's completely wet. Perhaps she's had some bad news and doesn't want to go home.", tr: { ru: "Трудно сказать. Ей вряд ли это нравится, ведь она совсем промокла. Возможно, она получила плохие новости и не хочет идти домой.", uz: "Aytish qiyin. Bundan zavqlanayotgan bo‘lishi mumkin emas, chunki u butunlay ho‘l bo‘lgan. Balki yomon xabar olgandir va uyga borgisi kelmayotgandir." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Imagine a photo: an old man and a young boy are sitting at a table in a garden. There's a chessboard between them, and the boy is laughing. Describe the photo (at least 100 words). Say where things are, then speculate: who are they, where are they, what is happening, and how do they feel? Give a reason for each guess.",
          ru: "Представьте фотографию: пожилой мужчина и мальчик сидят за столом в саду. Между ними шахматная доска, мальчик смеётся. Опишите фото (не меньше 100 слов). Скажите, где что находится, затем сделайте предположения: кто они, где они, что происходит и что они чувствуют? Обоснуйте каждое предположение.",
          uz: "Rasmni tasavvur qiling: bog‘da stol atrofida keksa kishi va kichkina bola o‘tiribdi. Ular orasida shaxmat taxtasi bor, bola kulyapti. Rasmni tasvirlang (kamida 100 so‘z). Narsalar qayerda ekanini ayting, keyin taxmin qiling: ular kim, qayerda, nima bo‘lyapti va o‘zlarini qanday his qilyapti? Har bir taxmin uchun sabab keltiring.",
        },
        tips: [
          { en: "Start with In this photo I can see… and use in the foreground / in the background.", ru: "Начните с In this photo I can see… и используйте in the foreground / in the background.", uz: "In this photo I can see… bilan boshlang va in the foreground / in the background ishlating." },
          { en: "Use must, might / could and can't, and Judging by… for evidence.", ru: "Используйте must, might / could и can't, а для доказательств — Judging by…", uz: "must, might / could va can't ishlating, dalil uchun esa Judging by…" },
          { en: "Remember: looks + adjective, looks like + noun.", ru: "Помните: looks + прилагательное, looks like + существительное.", uz: "Esda tuting: looks + sifat, looks like + ot." },
        ],
        model: "In this photo I can see an old man and a young boy sitting at a wooden table in a garden. In the foreground there's a chessboard, and in the background there are some fruit trees. Judging by the sunshine and their T-shirts, it must be summer. The man looks about seventy, so he might be the boy's grandfather. They could be at the family's house in the countryside. The boy is laughing, so he must be winning the game, or perhaps his grandfather has just made a funny mistake. The old man doesn't look upset at all. In fact, he looks very relaxed and proud. It looks as if they spend a lot of time together.",
        modelTr: {
          ru: "На этой фотографии я вижу пожилого мужчину и мальчика, которые сидят за деревянным столом в саду. На переднем плане шахматная доска, а на заднем — фруктовые деревья. Судя по солнцу и футболкам, должно быть, лето. Мужчине на вид около семидесяти, так что он, возможно, дедушка мальчика. Они могут быть на семейной даче за городом. Мальчик смеётся, значит, он, должно быть, выигрывает партию, а может, дедушка только что сделал смешную ошибку. Пожилой мужчина совсем не выглядит расстроенным. Наоборот, он кажется очень спокойным и гордым. Похоже, они проводят много времени вместе.",
          uz: "Bu rasmda bog‘da yog‘och stol atrofida o‘tirgan keksa kishi va kichkina bolani ko‘ryapman. Old fonda shaxmat taxtasi, orqa fonda esa mevali daraxtlar bor. Quyoshga va futbolkalariga qaraganda, yoz bo‘lsa kerak. Kishi yetmish yoshlarda ko‘rinadi, demak, u bolaning bobosi bo‘lishi mumkin. Ular oilaning qishloqdagi hovlisida bo‘lishi mumkin. Bola kulyapti, demak, u o‘yinda yutayotgan bo‘lsa kerak, yoki balki bobosi hozirgina kulgili xato qilgandir. Keksa kishi umuman xafa ko‘rinmaydi. Aksincha, u juda xotirjam va mamnun ko‘rinadi. Ular ko‘p vaqtni birga o‘tkazishadiganga o‘xshaydi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-deduce-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which is the best start for describing a photo?",
        options: ["In this photo I can see two women in a market.", "There is woman, woman, market.", "On this photo I am seeing two women."], answer: 0,
        hint: { en: "Check the preposition and the verb.", ru: "Проверьте предлог и глагол.", uz: "Predlog va fe’lni tekshiring." },
        why: { en: "In this photo (not on), I can see (not I am seeing).", ru: "In this photo (а не on), I can see (а не I am seeing).", uz: "In this photo (on emas), I can see (I am seeing emas)." },
      },
      {
        id: "b1-deduce-speak-q2", kind: "mc", instr: CHOOSE,
        prompt: "He's holding a camera and a map. He ___ be a tourist.",
        options: ["must", "mustn't", "can"], answer: 0,
        hint: { en: "Strong evidence, positive guess.", ru: "Сильный факт, утвердительный вывод.", uz: "Kuchli dalil, bo‘lishli xulosa." },
        why: { en: "The camera and the map are strong evidence: He must be a tourist.", ru: "Фотоаппарат и карта — сильные доказательства: He must be a tourist.", uz: "Fotoapparat va xarita — kuchli dalil: He must be a tourist." },
      },
      {
        id: "b1-deduce-speak-q3", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "It looks ___ if they're having a picnic.",
        answer: ["as"],
        tr: { ru: "Похоже, что у них пикник.", uz: "Ular piknik qilayotganga o‘xshaydi." },
        hint: { en: "look ___ if + sentence.", ru: "look ___ if + предложение.", uz: "look ___ if + gap." },
        why: { en: "look as if + a full sentence: It looks as if they're having a picnic.", ru: "look as if + полное предложение: It looks as if they're having a picnic.", uz: "look as if + to‘liq gap: It looks as if they're having a picnic." },
      },
      {
        id: "b1-deduce-speak-q4", kind: "fix", instr: FIX,
        sentence: "The little girl looks like sad because she's crying.", at: 4, answer: ["very", "so", "really", "quite"],
        hint: { en: "sad is an adjective. Replace like with a word that makes sad stronger.", ru: "sad — прилагательное. Замените like словом, которое усиливает sad.", uz: "sad — sifat. like ni sad ni kuchaytiradigan so‘z bilan almashtiring." },
        why: { en: "look + adjective, no like: The little girl looks very sad.", ru: "look + прилагательное, без like: The little girl looks very sad.", uz: "look + sifat, like siz: The little girl looks very sad." },
      },
      {
        id: "b1-deduce-speak-q5", kind: "mc", instr: CHOOSE,
        prompt: "What is the best strategy for describing a photo in an exam?",
        options: ["Describe, guess and give a reason.", "List everything you can see.", "Stay silent until you are sure."], answer: 0,
        hint: { en: "Three steps.", ru: "Три шага.", uz: "Uch qadam." },
        why: { en: "Describe → Guess → Reason shows both your vocabulary and your grammar.", ru: "Описание → предположение → обоснование показывает и словарный запас, и грамматику.", uz: "Tasvir → taxmin → sabab ham lug‘at boyligingizni, ham grammatikangizni ko‘rsatadi." },
      },
    ],
  },
  {
    id: "b1-crime-words", level: "b1", unit: "b1-u8", title: "Crime and law (basic)",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to use basic words for crime and the law (crime, thief, burglar, witness, arrest, court, guilty, fine, prison…), tell the difference between steal and rob, and report a simple crime story.",
      ru: "Вы научитесь использовать базовые слова о преступлениях и законе (crime, thief, burglar, witness, arrest, court, guilty, fine, prison…), различать steal и rob и пересказывать простую историю о преступлении.",
      uz: "Siz jinoyat va qonun haqidagi asosiy so‘zlarni (crime, thief, burglar, witness, arrest, court, guilty, fine, prison…) ishlatishni, steal va rob farqini ajratishni hamda oddiy jinoyat voqeasini hikoya qilishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Crimes and criminals", ru: "Преступления и преступники", uz: "Jinoyatlar va jinoyatchilar" },
        body: {
          en: "A crime is something that is against the law, and a person who does it is a criminal. We say commit a crime (not make or do a crime). For many crimes, English has three related words: the crime, the person and the verb. Learn them together as a family.",
          ru: "Crime — это действие, нарушающее закон, а человек, который его совершает, — criminal (преступник). Говорят commit a crime — совершить преступление (а не make или do a crime). Для многих преступлений в английском есть три связанных слова: само преступление, человек и глагол. Учите их вместе, как семью слов.",
          uz: "Crime — qonunga zid harakat, uni qilgan odam esa criminal (jinoyatchi). commit a crime — jinoyat sodir etmoq deyiladi (make yoki do a crime emas). Ko‘p jinoyatlar uchun ingliz tilida bir-biriga bog‘liq uchta so‘z bor: jinoyatning o‘zi, odam va fe’l. Ularni bitta so‘zlar oilasi sifatida birga o‘rganing.",
        },
        rules: [
          { en: "theft – a thief – steal (stole, stolen): taking something that isn't yours", ru: "theft (кража) – a thief (вор) – steal (stole, stolen): взять чужое", uz: "theft (o‘g‘irlik) – a thief (o‘g‘ri) – steal (stole, stolen): o‘zganikini olmoq" },
          { en: "robbery – a robber – rob (robbed): taking from a person or a place, often with violence", ru: "robbery (ограбление) – a robber (грабитель) – rob (robbed): отнять у человека или из места, часто с насилием", uz: "robbery (talonchilik) – a robber (talonchi) – rob (robbed): odamdan yoki joydan, ko‘pincha zo‘ravonlik bilan tortib olmoq" },
          { en: "burglary – a burglar – break into a house: entering a building to steal", ru: "burglary (кража со взломом) – a burglar (взломщик) – break into a house: проникнуть в здание, чтобы украсть", uz: "burglary (uyni o‘marish) – a burglar (uy o‘g‘risi) – break into a house: o‘g‘irlik qilish uchun binoga bostirib kirmoq" },
          { en: "commit a crime · a serious / minor crime · report a crime to the police", ru: "commit a crime (совершить преступление) · a serious / minor crime (тяжкое / мелкое) · report a crime to the police (заявить в полицию)", uz: "commit a crime (jinoyat sodir etmoq) · a serious / minor crime (og‘ir / yengil) · report a crime to the police (politsiyaga xabar bermoq)" },
        ],
        pattern: "crime – person – verb: theft – thief – steal",
      },
      {
        t: "explain",
        head: { en: "steal or rob? A common trap", ru: "steal или rob? Частая ловушка", uz: "steal yoki rob? Ko‘p uchraydigan tuzoq" },
        body: {
          en: "In Russian and Uzbek one verb (украсть / o‘g‘irlamoq) often covers both, but English has two patterns. You steal a THING (from a person or a place). You rob a PERSON or a PLACE (of a thing). So: Someone stole my phone. / Someone robbed me. In the passive: My phone was stolen. / I was robbed. Never say \"robbed my phone\" or \"stole me\".",
          ru: "В русском одним глаголом «украсть, ограбить» часто передают оба значения, а в английском две разные конструкции. Steal — ВЕЩЬ (from a person / place: у кого / откуда). Rob — ЧЕЛОВЕКА или МЕСТО (of a thing: лишить чего-то). Поэтому: Someone stole my phone. (У меня украли телефон.) / Someone robbed me. (Меня ограбили.) В страдательном залоге: My phone was stolen. / I was robbed. Никогда не говорите «robbed my phone» или «stole me».",
          uz: "O‘zbek tilida bitta fe’l (o‘g‘irlamoq, talamoq) ko‘pincha ikkala ma’noni beradi, ingliz tilida esa ikki xil qolip bor. Steal — NARSAni o‘g‘irlamoq (from a person / place: kimdan / qayerdan). Rob — ODAMni yoki JOYni talamoq (of a thing). Shuning uchun: Someone stole my phone. (Telefonimni o‘g‘irlashdi.) / Someone robbed me. (Meni talashdi.) Majhul nisbatda: My phone was stolen. / I was robbed. Hech qachon «robbed my phone» yoki «stole me» demang.",
        },
        rules: [
          { en: "steal + thing (+ from + person / place): He stole a bike from the shop.", ru: "steal + вещь (+ from + человек / место): He stole a bike from the shop.", uz: "steal + narsa (+ from + odam / joy): He stole a bike from the shop." },
          { en: "rob + person / place (+ of + thing): They robbed a bank. They robbed him of his watch.", ru: "rob + человек / место (+ of + вещь): They robbed a bank. They robbed him of his watch.", uz: "rob + odam / joy (+ of + narsa): They robbed a bank. They robbed him of his watch." },
          { en: "Passive: My wallet was stolen. (thing) · The bank was robbed. (place) · I was robbed. (person)", ru: "Пассив: My wallet was stolen. (вещь) · The bank was robbed. (место) · I was robbed. (человек)", uz: "Majhul nisbat: My wallet was stolen. (narsa) · The bank was robbed. (joy) · I was robbed. (odam)" },
          { en: "Forms: steal – stole – stolen · rob – robbed – robbed (double b)", ru: "Формы: steal – stole – stolen · rob – robbed – robbed (двойная b)", uz: "Shakllar: steal – stole – stolen · rob – robbed – robbed (ikkita b)" },
        ],
        pattern: "steal a THING · rob a PERSON / PLACE",
      },
      {
        t: "explain",
        head: { en: "From crime to court", ru: "От преступления до суда", uz: "Jinoyatdan sudgacha" },
        body: {
          en: "Here is the usual story of a crime. A witness sees the crime and tells the police. A police officer arrests the suspect (arrest someone for doing something). Then the case goes to court, where a judge (and sometimes a jury) decides if the person is guilty or innocent. If they are guilty, the punishment might be a fine (money) or prison. Note the prepositions: guilty of theft, arrested for stealing, go to prison, sent to prison, in prison.",
          ru: "Обычная история преступления такова. Свидетель (witness) видит преступление и сообщает в полицию. Полицейский арестовывает (arrest) подозреваемого: arrest someone for doing something. Потом дело передают в суд (court), где судья (judge), а иногда присяжные, решает, виновен человек (guilty) или невиновен (innocent). Если он виновен, наказанием может быть штраф (fine) или тюрьма (prison). Обратите внимание на предлоги: guilty of theft, arrested for stealing, go to prison, sent to prison, in prison.",
          uz: "Jinoyatning odatiy tarixi shunday. Guvoh (witness) jinoyatni ko‘radi va politsiyaga xabar beradi. Politsiyachi gumondorni hibsga oladi (arrest): arrest someone for doing something. Keyin ish sudga (court) o‘tadi, u yerda sudya (judge), ba’zan esa hakamlar hay’ati odam aybdor (guilty) yoki aybsiz (innocent) ekanini hal qiladi. Agar u aybdor bo‘lsa, jazo jarima (fine) yoki qamoq (prison) bo‘lishi mumkin. Predloglarga e’tibor bering: guilty of theft, arrested for stealing, go to prison, sent to prison, in prison.",
        },
        rules: [
          { en: "witness a crime → report it → the police arrest the suspect", ru: "witness a crime (стать свидетелем) → report it (заявить) → the police arrest the suspect (арестовать подозреваемого)", uz: "witness a crime (guvoh bo‘lmoq) → report it (xabar bermoq) → the police arrest the suspect (gumondorni hibsga olmoq)" },
          { en: "go to court → the judge finds him guilty (of…) / innocent", ru: "go to court (предстать перед судом) → the judge finds him guilty (of…) / innocent (судья признаёт виновным / невиновным)", uz: "go to court (sudga bormoq) → the judge finds him guilty (of…) / innocent (sudya aybdor / aybsiz deb topadi)" },
          { en: "pay a fine · go to prison / be sent to prison · spend two years in prison", ru: "pay a fine (заплатить штраф) · go to prison / be sent to prison (сесть в тюрьму) · spend two years in prison (провести два года в тюрьме)", uz: "pay a fine (jarima to‘lamoq) · go to prison / be sent to prison (qamalmoq) · spend two years in prison (ikki yil qamoqda o‘tirmoq)" },
          { en: "the police is plural: The police are… / The police have arrested…", ru: "the police — множественное число: The police are… / The police have arrested…", uz: "the police — ko‘plikda: The police are… / The police have arrested…" },
        ],
        pattern: "witness → police → arrest → court → judge → guilty / innocent → fine / prison",
      },
      {
        t: "examples",
        items: [
          { en: "Someone stole my phone on the metro.", tr: { ru: "В метро у меня украли телефон.", uz: "Metroda telefonimni o‘g‘irlab ketishdi." }, hl: "stole my phone" },
          { en: "Two men robbed a jewellery shop in the city centre.", tr: { ru: "Двое мужчин ограбили ювелирный магазин в центре города.", uz: "Ikki erkak shahar markazidagi zargarlik do‘konini talon-toroj qildi." }, hl: "robbed a jewellery shop" },
          { en: "My grandmother was robbed on her way home from the market.", tr: { ru: "Мою бабушку ограбили по дороге с рынка.", uz: "Buvimni bozordan uyga qaytayotganda talab ketishdi." }, hl: "was robbed", note: { en: "A person is robbed; a thing is stolen.", ru: "Человека грабят (robbed), а вещь крадут (stolen).", uz: "Odam talanadi (robbed), narsa esa o‘g‘irlanadi (stolen)." } },
          { en: "A burglar broke into our neighbours' flat while they were on holiday.", tr: { ru: "Пока соседи были в отпуске, в их квартиру залез вор.", uz: "Qo‘shnilarimiz ta’tilda bo‘lganida, ularning kvartirasiga o‘g‘ri tushdi." }, hl: "broke into" },
          { en: "A witness saw the thief and called the police.", tr: { ru: "Свидетель увидел вора и вызвал полицию.", uz: "Guvoh o‘g‘rini ko‘rib, politsiyani chaqirdi." }, hl: "A witness" },
          { en: "The police arrested him for stealing a car.", tr: { ru: "Полиция арестовала его за кражу машины.", uz: "Politsiya uni mashina o‘g‘irlagani uchun hibsga oldi." }, hl: "arrested him for stealing" },
          { en: "The judge found her guilty of theft.", tr: { ru: "Судья признал её виновной в краже.", uz: "Sudya uni o‘g‘irlikda aybdor deb topdi." }, hl: "guilty of theft" },
          { en: "He said he was innocent, but nobody believed him.", tr: { ru: "Он сказал, что невиновен, но ему никто не поверил.", uz: "U aybsiz ekanini aytdi, lekin unga hech kim ishonmadi." }, hl: "innocent" },
          { en: "She had to pay a fine for parking in the wrong place.", tr: { ru: "Ей пришлось заплатить штраф за парковку в неположенном месте.", uz: "Noto‘g‘ri joyda mashina qo‘ygani uchun jarima to‘lashiga to‘g‘ri keldi." }, hl: "pay a fine" },
          { en: "The robber was sent to prison for five years.", tr: { ru: "Грабителя посадили в тюрьму на пять лет.", uz: "Talonchi besh yilga qamoqqa yuborildi." }, hl: "sent to prison" },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "crime", ipa: "/kraɪm/", pos: "noun", def: { en: "an action that is against the law", ru: "действие, нарушающее закон; преступление", uz: "qonunga zid harakat; jinoyat" }, tr: { ru: "преступление", uz: "jinoyat" }, ex: "Crime in our city has fallen this year.", exTr: { ru: "В этом году преступность в нашем городе снизилась.", uz: "Bu yil shahrimizda jinoyatchilik kamaydi." } },
          { w: "criminal", ipa: "/ˈkrɪm.ɪ.nəl/", pos: "noun", def: { en: "a person who has committed a crime", ru: "человек, совершивший преступление; преступник", uz: "jinoyat sodir etgan odam; jinoyatchi" }, tr: { ru: "преступник", uz: "jinoyatchi" }, ex: "The police are looking for a dangerous criminal.", exTr: { ru: "Полиция ищет опасного преступника.", uz: "Politsiya xavfli jinoyatchini qidiryapti." } },
          { w: "thief", ipa: "/θiːf/", pos: "noun", def: { en: "a person who steals things, usually secretly (plural: thieves)", ru: "человек, который ворует, обычно тайно (мн. ч. thieves); вор", uz: "odatda yashirincha narsa o‘g‘irlaydigan odam (ko‘plik: thieves); o‘g‘ri" }, tr: { ru: "вор", uz: "o‘g‘ri" }, ex: "A thief took my bag while I was paying.", exTr: { ru: "Пока я расплачивалась, вор забрал мою сумку.", uz: "Men pul to‘layotganimda o‘g‘ri sumkamni olib ketdi." } },
          { w: "steal", ipa: "/stiːl/", pos: "verb", def: { en: "to take something that belongs to someone else (stole, stolen)", ru: "взять то, что принадлежит другому (stole, stolen); красть", uz: "boshqa birovga tegishli narsani olmoq (stole, stolen); o‘g‘irlamoq" }, tr: { ru: "красть", uz: "o‘g‘irlamoq" }, ex: "Someone stole my bike from outside the shop.", exTr: { ru: "Кто-то украл мой велосипед у магазина.", uz: "Kimdir do‘kon oldidan velosipedimni o‘g‘irladi." } },
          { w: "robber", ipa: "/ˈrɒb.ə/", pos: "noun", def: { en: "a person who takes money or things from a person or a place, often using violence", ru: "человек, который отнимает деньги или вещи у людей или из мест, часто с применением силы; грабитель", uz: "odamdan yoki joydan, ko‘pincha kuch ishlatib, pul yoki narsa tortib oladigan odam; talonchi" }, tr: { ru: "грабитель", uz: "talonchi" }, ex: "The bank robbers escaped in a black car.", exTr: { ru: "Грабители банка скрылись на чёрной машине.", uz: "Bank talonchilari qora mashinada qochib ketishdi." } },
          { w: "rob", ipa: "/rɒb/", pos: "verb", def: { en: "to take money or things from a person or a place (robbed, robbed)", ru: "отнять деньги или вещи у человека или из какого-то места (robbed, robbed); грабить", uz: "odamdan yoki biror joydan pul yoki narsa tortib olmoq (robbed, robbed); talamoq" }, tr: { ru: "грабить", uz: "talamoq" }, ex: "Two men robbed the petrol station last night.", exTr: { ru: "Вчера ночью двое мужчин ограбили заправку.", uz: "Kecha kechasi ikki erkak yoqilg‘i quyish shoxobchasini talab ketdi." } },
          { w: "burglar", ipa: "/ˈbɜː.ɡlə/", pos: "noun", def: { en: "a person who goes into a building, usually at night, to steal things", ru: "человек, который проникает в здание (обычно ночью), чтобы украсть; взломщик, квартирный вор", uz: "odatda kechasi narsa o‘g‘irlash uchun binoga kiradigan odam; uy o‘g‘risi" }, tr: { ru: "взломщик", uz: "uy o‘g‘risi" }, ex: "The burglar came in through the kitchen window.", exTr: { ru: "Взломщик проник через кухонное окно.", uz: "Uy o‘g‘risi oshxona derazasidan kirgan." } },
          { w: "witness", ipa: "/ˈwɪt.nəs/", pos: "noun", def: { en: "a person who sees a crime or an accident happen", ru: "человек, который видел преступление или происшествие; свидетель", uz: "jinoyat yoki baxtsiz hodisa sodir bo‘lganini ko‘rgan odam; guvoh" }, tr: { ru: "свидетель", uz: "guvoh" }, ex: "The police are asking witnesses to call them.", exTr: { ru: "Полиция просит свидетелей позвонить.", uz: "Politsiya guvohlardan qo‘ng‘iroq qilishni so‘ramoqda." } },
          { w: "arrest", ipa: "/əˈrest/", pos: "verb", def: { en: "(of the police) to take someone away because they may have committed a crime", ru: "(о полиции) задержать человека, который, возможно, совершил преступление; арестовать", uz: "(politsiya haqida) jinoyat qilgan bo‘lishi mumkin bo‘lgan odamni olib ketmoq; hibsga olmoq" }, tr: { ru: "арестовать", uz: "hibsga olmoq" }, ex: "The police arrested three men after the robbery.", exTr: { ru: "После ограбления полиция арестовала троих мужчин.", uz: "Talonchilikdan keyin politsiya uch erkakni hibsga oldi." } },
          { w: "court", ipa: "/kɔːt/", pos: "noun", def: { en: "the place where a judge decides if someone is guilty", ru: "место, где судья решает, виновен ли человек; суд", uz: "sudya odamning aybdor yoki aybsizligini hal qiladigan joy; sud" }, tr: { ru: "суд", uz: "sud" }, ex: "The case will go to court next month.", exTr: { ru: "Дело рассмотрят в суде в следующем месяце.", uz: "Ish keyingi oy sudda ko‘riladi." } },
          { w: "judge", ipa: "/dʒʌdʒ/", pos: "noun", def: { en: "the person who controls a court and decides the punishment", ru: "человек, который руководит судом и назначает наказание; судья", uz: "sudni boshqaradigan va jazoni belgilaydigan odam; sudya" }, tr: { ru: "судья", uz: "sudya" }, ex: "The judge sent him to prison for two years.", exTr: { ru: "Судья приговорил его к двум годам тюрьмы.", uz: "Sudya uni ikki yilga qamoqqa hukm qildi." } },
          { w: "guilty", ipa: "/ˈɡɪl.ti/", pos: "adjective", def: { en: "having done a crime (guilty of…); also feeling bad about something you did", ru: "совершивший преступление (guilty of…); также чувствующий вину; виновный", uz: "jinoyat qilgan (guilty of…); shuningdek, qilgan ishidan o‘zini aybdor his qiladigan; aybdor" }, tr: { ru: "виновный", uz: "aybdor" }, ex: "He was found guilty of robbery.", exTr: { ru: "Его признали виновным в ограблении.", uz: "U talonchilikda aybdor deb topildi." } },
          { w: "innocent", ipa: "/ˈɪn.ə.sənt/", pos: "adjective", def: { en: "not guilty; did not do the crime", ru: "не виновный; не совершавший преступления; невиновный", uz: "aybdor emas; jinoyatni qilmagan; aybsiz" }, tr: { ru: "невиновный", uz: "aybsiz" }, ex: "She was innocent, so the judge let her go.", exTr: { ru: "Она была невиновна, поэтому судья её отпустил.", uz: "U aybsiz edi, shuning uchun sudya uni qo‘yib yubordi." } },
          { w: "fine", ipa: "/faɪn/", pos: "noun", def: { en: "money you must pay as a punishment", ru: "деньги, которые нужно заплатить в качестве наказания; штраф", uz: "jazo sifatida to‘lanishi kerak bo‘lgan pul; jarima" }, tr: { ru: "штраф", uz: "jarima" }, ex: "I got a fine for driving too fast.", exTr: { ru: "Я получил штраф за превышение скорости.", uz: "Juda tez haydaganim uchun jarima oldim." } },
          { w: "prison", ipa: "/ˈprɪz.ən/", pos: "noun", def: { en: "a building where criminals must stay as a punishment", ru: "здание, где преступники отбывают наказание; тюрьма", uz: "jinoyatchilar jazo sifatida saqlanadigan bino; qamoqxona" }, tr: { ru: "тюрьма", uz: "qamoqxona" }, ex: "He spent three years in prison.", exTr: { ru: "Он провёл три года в тюрьме.", uz: "U uch yil qamoqda o‘tirdi." } },
        ],
      },
      {
        t: "reading",
        title: "Bike thief caught by \"balcony detective\"",
        text: "Tashkent, Tuesday. A 72-year-old woman has helped the police to catch a thief who stole more than twenty bicycles from outside a sports centre in the city.\n\nNodira Yusupova was sitting on her balcony on Saturday morning when she saw a young man cutting the lock of a blue bicycle. \"He looked very calm, as if it was his own bike,\" she said. She took a photo with her phone and called the police. Twenty minutes later, two police officers arrested the man in a nearby street. He still had the bike with him.\n\nOn Monday the 24-year-old man appeared in court. He said he was innocent, but the judge looked at Mrs Yusupova's photo and found him guilty of theft. He had to pay a large fine and give back the bikes, and he will spend six months in prison.\n\nMrs Yusupova's neighbours now have a new name for her: \"the balcony detective\".",
        tr: {
          ru: "Ташкент, вторник. 72-летняя женщина помогла полиции поймать вора, который украл более двадцати велосипедов у одного из спортивных центров города.\n\nВ субботу утром Нодира Юсупова сидела на балконе, когда увидела, как молодой человек перерезает замок синего велосипеда. «Он выглядел очень спокойным, как будто это был его собственный велосипед», — рассказала она. Она сфотографировала его на телефон и позвонила в полицию. Через двадцать минут двое полицейских задержали мужчину на соседней улице. Велосипед всё ещё был при нём.\n\nВ понедельник 24-летний мужчина предстал перед судом. Он заявил, что невиновен, но судья посмотрел на фотографию госпожи Юсуповой и признал его виновным в краже. Ему пришлось заплатить крупный штраф и вернуть велосипеды, а ещё он проведёт шесть месяцев в тюрьме.\n\nТеперь у соседей есть для госпожи Юсуповой новое прозвище: «детектив с балкона».",
          uz: "Toshkent, seshanba. 72 yoshli ayol shahardagi sport markazi oldidan yigirmadan ortiq velosipedni o‘g‘irlagan o‘g‘rini qo‘lga olishda politsiyaga yordam berdi.\n\nShanba kuni ertalab Nodira Yusupova balkonida o‘tirgan edi, shunda u bir yigitning ko‘k velosiped qulfini kesayotganini ko‘rib qoldi. «U juda xotirjam ko‘rinardi, go‘yo bu o‘zining velosipedidek», — dedi u. U telefonida suratga oldi va politsiyaga qo‘ng‘iroq qildi. Yigirma daqiqadan keyin ikki politsiyachi o‘sha erkakni yaqin ko‘chada hibsga oldi. Velosiped hali ham uning yonida edi.\n\nDushanba kuni 24 yoshli erkak sudga keltirildi. U o‘zini aybsiz deb aytdi, lekin sudya Yusupova opaning suratini ko‘rib, uni o‘g‘irlikda aybdor deb topdi. U katta jarima to‘lashi va velosipedlarni qaytarib berishiga to‘g‘ri keldi, shuningdek, olti oy qamoqda o‘tiradi.\n\nEndi qo‘shnilari Yusupova opani yangi nom bilan atashadi: «balkondagi detektiv».",
        },
        note: {
          en: "Find the crime words in the text: thief, stole, police officers, arrested, court, innocent, judge, guilty of theft, fine, prison.",
          ru: "Найдите в тексте слова о преступлении: thief, stole, police officers, arrested, court, innocent, judge, guilty of theft, fine, prison.",
          uz: "Matndan jinoyat haqidagi so‘zlarni toping: thief, stole, police officers, arrested, court, innocent, judge, guilty of theft, fine, prison.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Someone robbed my phone.", right: "Someone stole my phone.",
            why: { en: "You steal a thing. You rob a person or a place: Someone robbed me.", ru: "Вещь крадут — steal. Человека или место грабят — rob: Someone robbed me.", uz: "Narsa o‘g‘irlanadi — steal. Odam yoki joy talanadi — rob: Someone robbed me." },
          },
          {
            wrong: "A thief stole me in the market.", right: "A thief robbed me in the market. / A thief stole my bag in the market.",
            why: { en: "steal is not used with a person as the object. Use rob + person, or steal + thing.", ru: "После steal не ставится человек. Используйте rob + человек или steal + вещь.", uz: "steal dan keyin odam kelmaydi. rob + odam yoki steal + narsa ishlating." },
          },
          {
            wrong: "He made a crime.", right: "He committed a crime.",
            why: { en: "The collocation is commit a crime (совершить / sodir etmoq), not make or do.", ru: "Устойчивое сочетание — commit a crime (совершить преступление), а не make или do.", uz: "Barqaror birikma — commit a crime (jinoyat sodir etmoq), make yoki do emas." },
          },
          {
            wrong: "The police has arrested the robber.", right: "The police have arrested the robber.",
            why: { en: "the police is always plural in English: the police are / have.", ru: "the police в английском всегда во множественном числе: the police are / have.", uz: "Ingliz tilida the police har doim ko‘plikda: the police are / have." },
          },
          {
            wrong: "She was found guilty in the robbery.", right: "She was found guilty of the robbery.",
            why: { en: "guilty of + crime (виновен в… / …da aybdor). Don't translate «в» / «-da» as in.", ru: "guilty of + преступление. Не переводите «в» как in.", uz: "guilty of + jinoyat. «-da» ni in deb tarjima qilmang." },
          },
          {
            wrong: "He was sent in prison for three years.", right: "He was sent to prison for three years.",
            why: { en: "go / be sent to prison (movement), but be in prison (place). No the in both.", ru: "go / be sent to prison (движение), но be in prison (место). Артикль the не нужен.", uz: "go / be sent to prison (harakat), lekin be in prison (joy). Ikkalasida ham the kerak emas." },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e1", kind: "match",
          instr: { en: "Match each person with the correct description.", ru: "Соедините каждого человека с правильным описанием.", uz: "Har bir odamni to‘g‘ri tavsif bilan moslang." },
          pairs: [
            { en: "thief", m: { en: "takes things secretly", ru: "тайно берёт чужие вещи", uz: "yashirincha birovning narsasini oladi" } },
            { en: "robber", m: { en: "takes money from a person or a bank, often with violence", ru: "отнимает деньги у человека или из банка, часто с насилием", uz: "odamdan yoki bankdan, ko‘pincha zo‘ravonlik bilan pul tortib oladi" } },
            { en: "burglar", m: { en: "breaks into houses to steal", ru: "проникает в дома, чтобы красть", uz: "o‘g‘irlik qilish uchun uylarga bostirib kiradi" } },
            { en: "witness", m: { en: "sees a crime and tells the police", ru: "видит преступление и сообщает полиции", uz: "jinoyatni ko‘radi va politsiyaga aytadi" } },
            { en: "judge", m: { en: "decides the punishment in court", ru: "назначает наказание в суде", uz: "sudda jazoni belgilaydi" } },
            { en: "police officer", m: { en: "arrests suspects", ru: "арестовывает подозреваемых", uz: "gumondorlarni hibsga oladi" } },
          ],
          hint: { en: "Think about what each person does.", ru: "Подумайте, что делает каждый человек.", uz: "Har bir odam nima qilishini o‘ylang." },
          why: { en: "thief – steals, robber – robs, burglar – breaks in, witness – sees, judge – decides, police officer – arrests.", ru: "thief – крадёт, robber – грабит, burglar – взламывает, witness – видит, judge – решает, police officer – арестовывает.", uz: "thief – o‘g‘irlaydi, robber – talaydi, burglar – bostirib kiradi, witness – ko‘radi, judge – hal qiladi, police officer – hibsga oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "Someone ___ my wallet on the bus.",
          options: ["stole", "robbed", "stolen"], answer: 0,
          wrong: { 1: { en: "You rob a person or a place, not a thing. A wallet is a thing.", ru: "rob — человека или место, а не вещь. Кошелёк — вещь.", uz: "rob — odamni yoki joyni, narsani emas. Hamyon — narsa." } },
          hint: { en: "A wallet is a thing.", ru: "Кошелёк — это вещь.", uz: "Hamyon — narsa." },
          why: { en: "steal + thing: Someone stole my wallet.", ru: "steal + вещь: Someone stole my wallet.", uz: "steal + narsa: Someone stole my wallet." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "Three men in masks ___ the bank and escaped in a car.",
          options: ["robbed", "stole", "burgled"], answer: 0,
          wrong: { 1: { en: "You steal money FROM a bank, but you rob a bank.", ru: "Деньги крадут ИЗ банка (steal from), а сам банк грабят (rob).", uz: "Pulni bankdan o‘g‘irlashadi (steal from), bankning o‘zini esa talashadi (rob)." } },
          hint: { en: "A bank is a place.", ru: "Банк — это место.", uz: "Bank — joy." },
          why: { en: "rob + place: They robbed the bank.", ru: "rob + место: They robbed the bank.", uz: "rob + joy: They robbed the bank." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e4", kind: "mc", instr: CHOOSE,
          prompt: "I was ___ on my way home last night. They took my phone and my watch.",
          options: ["robbed", "stolen", "stole"], answer: 0,
          wrong: { 1: { en: "A person is robbed. Things are stolen: My phone was stolen.", ru: "Человека грабят (robbed). Вещи крадут: My phone was stolen.", uz: "Odam talanadi (robbed). Narsalar o‘g‘irlanadi: My phone was stolen." } },
          hint: { en: "The subject I is a person.", ru: "Подлежащее I — это человек.", uz: "I ega — odam." },
          why: { en: "Person + was robbed: I was robbed.", ru: "Человек + was robbed: I was robbed.", uz: "Odam + was robbed: I was robbed." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e5", kind: "fill", instr: FILL_VERB,
          prompt: "My bike was ___ (steal) from outside the library yesterday.",
          answer: ["stolen"],
          tr: { ru: "Вчера мой велосипед украли у библиотеки.", uz: "Kecha velosipedimni kutubxona oldidan o‘g‘irlab ketishdi." },
          hint: { en: "Passive: was + 3rd form. steal – stole – ?", ru: "Пассив: was + 3-я форма. steal – stole – ?", uz: "Majhul nisbat: was + 3-shakl. steal – stole – ?" },
          why: { en: "steal – stole – stolen: My bike was stolen.", ru: "steal – stole – stolen: My bike was stolen.", uz: "steal – stole – stolen: My bike was stolen." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e6", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "Two hours after the robbery, the police ___ a man at the train station.",
          answer: ["arrested"],
          tr: { ru: "Через два часа после ограбления полиция арестовала мужчину на вокзале.", uz: "Talonchilikdan ikki soat o‘tib politsiya vokzalda bir erkakni hibsga oldi." },
          hint: { en: "What do the police do to a suspect? Past form.", ru: "Что полиция делает с подозреваемым? Прошедшая форма.", uz: "Politsiya gumondorga nima qiladi? O‘tgan zamon shakli." },
          why: { en: "The police arrested a man (took him to the police station).", ru: "The police arrested a man — полиция задержала мужчину.", uz: "The police arrested a man — politsiya erkakni hibsga oldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e7", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "The judge decided that she was ___ and she went home free.",
          answer: ["innocent"],
          tr: { ru: "Судья решил, что она невиновна, и она ушла домой свободной.", uz: "Sudya uni aybsiz deb topdi va u ozod holda uyiga ketdi." },
          hint: { en: "The opposite of guilty.", ru: "Противоположность guilty.", uz: "guilty ning teskarisi." },
          why: { en: "innocent = not guilty, so she was free.", ru: "innocent = невиновна, поэтому её отпустили.", uz: "innocent = aybsiz, shuning uchun u ozod bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e8", kind: "fill",
          instr: { en: "Complete with one word from the vocabulary.", ru: "Дополните одним словом из словаря урока.", uz: "Dars lug‘atidan bitta so‘z bilan to‘ldiring." },
          prompt: "He parked in front of the hospital entrance, so he had to pay a ___.",
          answer: ["fine"],
          tr: { ru: "Он припарковался у входа в больницу, поэтому ему пришлось заплатить штраф.", uz: "U mashinasini kasalxona kirish joyi oldida qo‘ydi, shuning uchun jarima to‘lashiga to‘g‘ri keldi." },
          hint: { en: "Money you pay as a punishment.", ru: "Деньги, которые платят в наказание.", uz: "Jazo sifatida to‘lanadigan pul." },
          why: { en: "pay a fine = pay money as a punishment.", ru: "pay a fine = заплатить штраф.", uz: "pay a fine = jarima to‘lamoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "steal or rob? Which sentences are correct?",
          options: ["Someone stole my laptop from the car.", "They robbed an old man in the park.", "A thief robbed my bike.", "My car was stolen last week.", "He stole the bank in 2019."], answer: [0, 1, 3],
          hint: { en: "steal a thing, rob a person or a place.", ru: "steal — вещь, rob — человека или место.", uz: "steal — narsani, rob — odamni yoki joyni." },
          why: { en: "A thief stole my bike (a thing). He robbed the bank (a place).", ru: "A thief stole my bike (вещь). He robbed the bank (место).", uz: "A thief stole my bike (narsa). He robbed the bank (joy)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e10", kind: "order", instr: ORDER,
          words: ["The", "police", "arrested", "him", "for", "stealing", "a", "car."],
          tr: { ru: "Полиция арестовала его за кражу машины.", uz: "Politsiya uni mashina o‘g‘irlagani uchun hibsga oldi." },
          hint: { en: "arrest someone for + -ing.", ru: "arrest someone for + -ing.", uz: "arrest someone for + -ing." },
          why: { en: "arrest + person + for + -ing: The police arrested him for stealing a car.", ru: "arrest + человек + for + -ing: The police arrested him for stealing a car.", uz: "arrest + odam + for + -ing: The police arrested him for stealing a car." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e11", kind: "order", instr: ORDER_Q,
          words: ["Did", "anyone", "see", "who", "robbed", "the", "shop?"],
          tr: { ru: "Кто-нибудь видел, кто ограбил магазин?", uz: "Do‘konni kim talaganini birortasi ko‘rdimi?" },
          hint: { en: "Did + anyone + see + who…?", ru: "Did + anyone + see + who…?", uz: "Did + anyone + see + who…?" },
          why: { en: "Did anyone see who robbed the shop? (rob + place).", ru: "Did anyone see who robbed the shop? (rob + место).", uz: "Did anyone see who robbed the shop? (rob + joy)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e12", kind: "fix", instr: FIX,
          sentence: "A thief robbed my bicycle from the garden.", at: 2, answer: ["stole", "took"],
          hint: { en: "A bicycle is a thing.", ru: "Велосипед — вещь.", uz: "Velosiped — narsa." },
          why: { en: "steal + thing: A thief stole my bicycle from the garden.", ru: "steal + вещь: A thief stole my bicycle from the garden.", uz: "steal + narsa: A thief stole my bicycle from the garden." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e13", kind: "fix", instr: FIX,
          sentence: "Two men stole a jewellery shop in the city centre.", at: 2, answer: ["robbed"],
          hint: { en: "A shop is a place.", ru: "Магазин — это место.", uz: "Do‘kon — joy." },
          why: { en: "rob + place: Two men robbed a jewellery shop.", ru: "rob + место: Two men robbed a jewellery shop.", uz: "rob + joy: Two men robbed a jewellery shop." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e14", kind: "fix", instr: FIX,
          sentence: "The judge decided he was innocent, so he went to prison for five years.", at: 5, answer: ["guilty"],
          hint: { en: "Who goes to prison?", ru: "Кто попадает в тюрьму?", uz: "Kim qamoqqa tushadi?" },
          why: { en: "Only a guilty person goes to prison: The judge decided he was guilty.", ru: "В тюрьму попадает только виновный: The judge decided he was guilty.", uz: "Faqat aybdor odam qamoqqa tushadi: The judge decided he was guilty." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e15", kind: "mc",
          instr: { en: "Read the news story. Choose the correct answer.", ru: "Прочитайте новость. Выберите правильный ответ.", uz: "Yangilikni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What did Mrs Yusupova do when she saw the thief?",
          options: ["She took a photo and called the police.", "She ran after him.", "She shouted at him from the balcony."], answer: 0,
          hint: { en: "Look at the second paragraph.", ru: "Посмотрите на второй абзац.", uz: "Ikkinchi xatboshiga qarang." },
          why: { en: "She took a photo with her phone and called the police. She was the witness.", ru: "Она сфотографировала его на телефон и позвонила в полицию. Она была свидетелем.", uz: "U telefonida suratga oldi va politsiyaga qo‘ng‘iroq qildi. U guvoh edi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e16", kind: "mc",
          instr: { en: "Read the news story. Choose the correct answer.", ru: "Прочитайте новость. Выберите правильный ответ.", uz: "Yangilikni o‘qing. To‘g‘ri javobni tanlang." },
          prompt: "What happened in court?",
          options: ["The judge found the man guilty of theft.", "The judge decided the man was innocent.", "Mrs Yusupova had to pay a fine."], answer: 0,
          hint: { en: "Look at the third paragraph.", ru: "Посмотрите на третий абзац.", uz: "Uchinchi xatboshiga qarang." },
          why: { en: "He said he was innocent, but the judge found him guilty of theft because of the photo.", ru: "Он утверждал, что невиновен, но судья из-за фотографии признал его виновным в краже.", uz: "U aybsizman dedi, lekin sudya surat tufayli uni o‘g‘irlikda aybdor deb topdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e17", kind: "listen", instr: LISTEN,
          say: "The judge said she was guilty, but she didn't have to go to prison. She only had to pay a fine.",
          prompt: "What was her punishment?",
          options: ["A fine", "Prison", "No punishment"], answer: 0,
          wrong: { 1: { en: "Listen again: she didn't have to go to prison.", ru: "Послушайте ещё раз: she didn't have to go to prison.", uz: "Yana tinglang: she didn't have to go to prison." } },
          hint: { en: "Listen for only had to…", ru: "Слушайте only had to…", uz: "only had to… ga quloq soling." },
          why: { en: "She was guilty, but her only punishment was a fine.", ru: "Она была виновна, но её единственным наказанием был штраф.", uz: "U aybdor edi, lekin uning yagona jazosi jarima bo‘ldi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e18", kind: "listen", instr: LISTEN,
          say: "My car was stolen last night, but luckily a neighbour saw the thief and called the police.",
          prompt: "Who was the witness?",
          options: ["A neighbour", "The speaker", "A police officer"], answer: 0,
          hint: { en: "Who saw the thief?", ru: "Кто видел вора?", uz: "O‘g‘rini kim ko‘rdi?" },
          why: { en: "A witness is the person who saw the crime: the neighbour.", ru: "Свидетель — тот, кто видел преступление: сосед.", uz: "Guvoh — jinoyatni ko‘rgan odam: qo‘shni." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-crime-words-e19", kind: "dict", instr: DICT,
          say: "Someone stole my bike from outside the shop.",
          answer: ["Someone stole my bike from outside the shop."],
          hint: { en: "Eight words. steal → stole.", ru: "Восемь слов. steal → stole.", uz: "Sakkiz so‘z. steal → stole." },
          why: { en: "steal + thing + from + place.", ru: "steal + вещь + from + место.", uz: "steal + narsa + from + joy." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Be careful with thief /θiːf/ (th, not s or t) and with the stress: WIT-ness, ar-REST, IN-no-cent.",
          ru: "Послушайте и повторите. Следите за thief /θiːf/ (звук th, а не s или t) и за ударением: WIT-ness, ar-REST, IN-no-cent.",
          uz: "Tinglang va takrorlang. thief /θiːf/ ga ehtiyot bo‘ling (th, s yoki t emas) va urg‘uga e’tibor bering: WIT-ness, ar-REST, IN-no-cent.",
        },
        lines: [
          { voice: "f", text: "Someone stole my phone on the metro.", tr: { ru: "В метро у меня украли телефон.", uz: "Metroda telefonimni o‘g‘irlashdi." } },
          { voice: "m", text: "Two men robbed a bank in the city centre.", tr: { ru: "Двое мужчин ограбили банк в центре города.", uz: "Ikki erkak shahar markazidagi bankni taladi." } },
          { voice: "f2", text: "A witness saw the thief and called the police.", tr: { ru: "Свидетель увидел вора и вызвал полицию.", uz: "Guvoh o‘g‘rini ko‘rib, politsiyani chaqirdi." } },
          { voice: "m2", text: "The police arrested him the same day.", tr: { ru: "Полиция арестовала его в тот же день.", uz: "Politsiya uni o‘sha kuniyoq hibsga oldi." } },
          { voice: "f", text: "The judge found him guilty, and he went to prison.", tr: { ru: "Судья признал его виновным, и он сел в тюрьму.", uz: "Sudya uni aybdor deb topdi va u qamoqqa tushdi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write a short news story (at least 100 words) about a crime in your town. You can invent it. Say what was stolen or who was robbed, who the witness was, how the police caught the criminal, and what happened in court.",
          ru: "Напишите короткую новость (не меньше 100 слов) о преступлении в вашем городе. Можно придумать. Расскажите, что украли или кого ограбили, кто был свидетелем, как полиция поймала преступника и что было в суде.",
          uz: "Shahringizdagi jinoyat haqida qisqa yangilik yozing (kamida 100 so‘z). Uni o‘ylab topishingiz mumkin. Nima o‘g‘irlangani yoki kim talanganini, guvoh kim bo‘lganini, politsiya jinoyatchini qanday ushlaganini va sudda nima bo‘lganini ayting.",
        },
        tips: [
          { en: "steal a thing, rob a person or a place.", ru: "steal — вещь, rob — человека или место.", uz: "steal — narsani, rob — odamni yoki joyni." },
          { en: "Use collocations: arrest someone for…, found guilty of…, pay a fine, sent to prison.", ru: "Используйте сочетания: arrest someone for…, found guilty of…, pay a fine, sent to prison.", uz: "Birikmalarni ishlating: arrest someone for…, found guilty of…, pay a fine, sent to prison." },
          { en: "Start like a real news story: place, day, and the main fact in one sentence.", ru: "Начните как настоящая новость: место, день и главный факт в одном предложении.", uz: "Haqiqiy yangilik kabi boshlang: joy, kun va asosiy fakt bitta gapda." },
        ],
        model: "Samarkand, Friday. A young man who robbed a small shop near the Registan has been sent to prison. Last month he walked into the shop late in the evening and asked for some water. When the shop assistant opened the cash register, he took all the money and ran away. A taxi driver was waiting outside and saw everything. He was an excellent witness: he remembered the man's red jacket and his car number. The police arrested the robber the next morning at his flat. Last week he appeared in court. The judge found him guilty of robbery and sent him to prison for two years. He also had to pay back all the money.",
        modelTr: {
          ru: "Самарканд, пятница. Молодой человек, ограбивший небольшой магазин недалеко от Регистана, отправлен в тюрьму. В прошлом месяце он поздно вечером зашёл в магазин и попросил воды. Когда продавщица открыла кассу, он забрал все деньги и убежал. Снаружи ждал таксист, который всё видел. Он оказался прекрасным свидетелем: запомнил красную куртку мужчины и номер его машины. На следующее утро полиция арестовала грабителя у него в квартире. На прошлой неделе он предстал перед судом. Судья признал его виновным в ограблении и приговорил к двум годам тюрьмы. Ему также пришлось вернуть все деньги.",
          uz: "Samarqand, juma. Registon yaqinidagi kichik do‘konni talagan yigit qamoqqa yuborildi. O‘tgan oy u kechqurun kech do‘konga kirib, suv so‘ragan. Sotuvchi kassani ochganida, u barcha pulni olib qochib ketgan. Tashqarida taksi haydovchisi kutib turgan va hammasini ko‘rgan. U a’lo guvoh bo‘lib chiqdi: erkakning qizil kurtkasini va mashinasining raqamini eslab qoldi. Politsiya ertasi kuni ertalab talonchini o‘z kvartirasida hibsga oldi. O‘tgan hafta u sudga keltirildi. Sudya uni talonchilikda aybdor deb topdi va ikki yilga qamoqqa hukm qildi. Shuningdek, u barcha pulni qaytarib berishiga to‘g‘ri keldi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-crime-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "A person who breaks into houses to steal things is a ___.",
        options: ["burglar", "judge", "witness", "police officer"], answer: 0,
        hint: { en: "breaks into houses…", ru: "проникает в дома…", uz: "uylarga bostirib kiradi…" },
        why: { en: "A burglar breaks into buildings to steal.", ru: "Burglar — тот, кто проникает в здания, чтобы красть.", uz: "Burglar — o‘g‘irlik uchun binolarga bostirib kiradigan odam." },
      },
      {
        id: "b1-crime-words-q2", kind: "mc", instr: CHOOSE,
        prompt: "Help! I've been ___!",
        options: ["robbed", "stolen", "stole"], answer: 0,
        hint: { en: "I is a person.", ru: "I — человек.", uz: "I — odam." },
        why: { en: "A person is robbed: I've been robbed!", ru: "Человека грабят: I've been robbed!", uz: "Odam talanadi: I've been robbed!" },
      },
      {
        id: "b1-crime-words-q3", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "He was found guilty ___ theft and sent to prison.",
        answer: ["of"],
        tr: { ru: "Его признали виновным в краже и отправили в тюрьму.", uz: "U o‘g‘irlikda aybdor deb topildi va qamoqqa yuborildi." },
        hint: { en: "guilty + preposition + crime.", ru: "guilty + предлог + преступление.", uz: "guilty + predlog + jinoyat." },
        why: { en: "guilty of + crime: guilty of theft.", ru: "guilty of + преступление: guilty of theft.", uz: "guilty of + jinoyat: guilty of theft." },
      },
      {
        id: "b1-crime-words-q4", kind: "fix", instr: FIX,
        sentence: "Somebody robbed my passport at the airport.", at: 1, answer: ["stole", "took"],
        hint: { en: "A passport is a thing.", ru: "Паспорт — вещь.", uz: "Pasport — narsa." },
        why: { en: "steal + thing: Somebody stole my passport.", ru: "steal + вещь: Somebody stole my passport.", uz: "steal + narsa: Somebody stole my passport." },
      },
      {
        id: "b1-crime-words-q5", kind: "match",
        instr: { en: "Match the beginnings and endings.", ru: "Соедините начала и окончания.", uz: "Boshlanish va tugallanishlarni moslang." },
        pairs: [
          { en: "commit", m: { en: "a crime", ru: "a crime (совершить преступление)", uz: "a crime (jinoyat sodir etmoq)" } },
          { en: "pay", m: { en: "a fine", ru: "a fine (заплатить штраф)", uz: "a fine (jarima to‘lamoq)" } },
          { en: "go to", m: { en: "prison", ru: "prison (сесть в тюрьму)", uz: "prison (qamalmoq)" } },
          { en: "report a crime to", m: { en: "the police", ru: "the police (заявить в полицию)", uz: "the police (politsiyaga xabar bermoq)" } },
        ],
        hint: { en: "These are fixed collocations.", ru: "Это устойчивые сочетания.", uz: "Bular barqaror birikmalar." },
        why: { en: "commit a crime, pay a fine, go to prison, report a crime to the police.", ru: "commit a crime, pay a fine, go to prison, report a crime to the police.", uz: "commit a crime, pay a fine, go to prison, report a crime to the police." },
      },
    ],
  },
];
