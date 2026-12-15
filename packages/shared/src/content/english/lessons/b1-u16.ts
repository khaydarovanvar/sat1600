/* English Academy · unit b1-u16 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-money-words", level: "b1", unit: "b1-u16", title: "Money and consumerism",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about spending and saving with words like afford, budget, bargain, refund, receipt, loan and instalments, say whether something is good value for money, and use lend and borrow correctly instead of “economy money”.",
      ru: "Вы научитесь говорить о тратах и сбережениях, используя слова afford, budget, bargain, refund, receipt, loan, instalments, оценивать, стоит ли вещь своих денег (value for money), и правильно употреблять lend и borrow вместо «economy money».",
      uz: "Siz afford, budget, bargain, refund, receipt, loan, instalments kabi so‘zlar bilan xarajat va jamg‘arma haqida gapirishni, biror narsa puliga arziydimi (value for money) deb baholashni hamda «economy money» o‘rniga lend va borrow ni to‘g‘ri ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Money coming in and money going out", ru: "Деньги приходят и уходят", uz: "Pul kirishi va chiqishi" },
        body: {
          en: "If you can afford something, you have enough money for it: I can't afford a car. I can't afford to fly. A budget is a plan for your money — how much you can spend on food, travel and clothes each month. If you are on a tight budget, you have very little money to spend. Money you keep for the future is your savings (always plural), and if you put money into a business or a flat because you hope it will grow, you invest it. When you need more money than you have, you can take out a loan from a bank; then you pay it back with interest (the extra money the bank charges) or you pay for something in instalments — a little every month.",
          ru: "Если вы can afford something, у вас хватает на это денег: I can't afford a car (не могу позволить себе машину). I can't afford to fly. Budget — план ваших денег: сколько можно потратить на еду, транспорт и одежду за месяц. On a tight budget — когда денег очень мало. Деньги, отложенные на будущее, — это savings (всегда во множественном числе), а если вы вкладываете деньги в бизнес или квартиру, рассчитывая на прибыль, вы их invest. Если денег не хватает, можно взять кредит (take out a loan) в банке; потом вы возвращаете его с процентами (interest) или платите за покупку in instalments — частями, каждый месяц.",
          uz: "Agar siz can afford something desangiz, buning uchun pulingiz yetadi: I can't afford a car (mashinaga pulim yetmaydi). I can't afford to fly. Budget — pulingiz rejasi: bir oyda ovqat, yo‘l va kiyimga qancha sarflash mumkinligi. On a tight budget — puling juda kam bo‘lganda. Kelajak uchun saqlanadigan pul — savings (doim ko‘plikda), biznesga yoki uyga foyda umidida pul qo‘ysangiz, uni invest qilasiz. Pul yetmasa, bankdan qarz olish (take out a loan) mumkin; keyin uni foizi bilan (interest) qaytarasiz yoki xaridni in instalments — har oy bo‘lib-bo‘lib to‘laysiz.",
        },
        rules: [
          {
            en: "afford + noun or to + verb: I can't afford the tickets. · We can't afford to wait.",
            ru: "afford + существительное или to + глагол: I can't afford the tickets. · We can't afford to wait. Никогда «afford to it».",
            uz: "afford + ot yoki to + fe’l: I can't afford the tickets. · We can't afford to wait. Hech qachon «afford to it» emas.",
          },
          {
            en: "borrow money FROM a bank · pay BACK a loan · pay interest ON a loan · pay IN instalments",
            ru: "borrow money FROM a bank (занять у банка) · pay BACK a loan (вернуть кредит) · pay interest ON a loan (платить проценты по кредиту) · pay IN instalments (платить частями)",
            uz: "borrow money FROM a bank (bankdan qarz olmoq) · pay BACK a loan (qarzni qaytarmoq) · pay interest ON a loan (qarz foizini to‘lamoq) · pay IN instalments (bo‘lib-bo‘lib to‘lamoq)",
          },
          {
            en: "save money · savings are plural: My savings are in the bank (not «my savings is»). · invest IN something",
            ru: "save money (копить) · savings — множественное число: My savings are in the bank (а не «my savings is»). · invest IN something (вкладывать во что-то)",
            uz: "save money (jamg‘armoq) · savings — ko‘plik: My savings are in the bank («my savings is» emas). · invest IN something (biror narsaga sarmoya kiritmoq)",
          },
        ],
        pattern: "afford + noun / to + verb · pay in instalments · interest on a loan",
      },
      {
        t: "explain",
        head: { en: "Good deals and bad buys", ru: "Удачные покупки и пустые траты", uz: "Yaxshi xaridlar va behuda xarajatlar" },
        body: {
          en: "A bargain is something good that you buy for much less than usual: These boots were a real bargain. If a thing is worth the money you paid, it is good value for money; if it is not, it is poor value for money or you wasted money on it. A consumer is any person who buys things, and consumers have rights. Always keep the receipt — the small piece of paper from the shop. With it you can ask for a refund (the shop gives your money back) or exchange the thing for another size or colour. Expensive products usually come with a warranty (also called a guarantee): for one or two years the shop or factory repairs the product free.",
          ru: "Bargain — удачная покупка, вещь, купленная намного дешевле обычного: These boots were a real bargain. Если вещь стоит заплаченных денег, это good value for money; если нет — poor value for money, то есть вы wasted money on it (потратили впустую). Consumer — потребитель, любой покупатель, и у потребителей есть права. Всегда сохраняйте receipt — чек из магазина. С ним можно попросить refund (возврат денег) или exchange вещь на другой размер или цвет. У дорогих товаров обычно есть warranty (или guarantee) — гарантия: год или два магазин либо завод ремонтирует товар бесплатно.",
          uz: "Bargain — arzonga tushgan yaxshi xarid, odatdagidan ancha arzon olingan narsa: These boots were a real bargain. Agar narsa to‘langan pulga arzisa, bu good value for money; arzimasa — poor value for money, ya’ni siz unga wasted money on it (pulni behuda sarfladingiz). Consumer — iste’molchi, har qanday xaridor, va iste’molchilarning huquqlari bor. Doim receipt — do‘kondan olingan chekni saqlang. U bilan refund (pulni qaytarish) so‘rash yoki narsani boshqa o‘lcham yo rangga exchange qilish mumkin. Qimmat mahsulotlarda odatda warranty (yoki guarantee) — kafolat bo‘ladi: bir-ikki yil davomida do‘kon yoki zavod mahsulotni bepul ta’mirlaydi.",
        },
        rules: [
          {
            en: "ask FOR a refund · get a refund · exchange something FOR something else · keep the receipt",
            ru: "ask FOR a refund (попросить возврат) · get a refund · exchange something FOR something else (обменять на что-то) · keep the receipt",
            uz: "ask FOR a refund (pulni qaytarishni so‘ramoq) · get a refund · exchange something FOR something else (boshqasiga almashtirmoq) · keep the receipt",
          },
          {
            en: "spend / waste money ON something (not «for something») · good value for money · still under warranty",
            ru: "spend / waste money ON something (а не «for something») · good value for money · still under warranty (ещё на гарантии)",
            uz: "spend / waste money ON something («for something» emas) · good value for money · still under warranty (hali kafolatda)",
          },
          {
            en: "a bargain is a noun: It was a bargain (not «it was a cheap»). cheap can sound negative — cheap shoes often means poor quality.",
            ru: "bargain — существительное: It was a bargain (а не «it was a cheap»). Слово cheap может звучать негативно: cheap shoes часто значит «плохого качества».",
            uz: "bargain — ot: It was a bargain («it was a cheap» emas). cheap so‘zi salbiy ohangda bo‘lishi mumkin: cheap shoes ko‘pincha «sifatsiz» degani.",
          },
        ],
        pattern: "keep the receipt → ask for a refund / exchange it for a bigger size",
      },
      {
        t: "explain",
        head: { en: "lend, borrow and “economy money”", ru: "lend, borrow и «economy money»", uz: "lend, borrow va «economy money»" },
        body: {
          en: "These two verbs confuse almost every student. The person who gives the money lends it; the person who takes it borrows it. So a bank lends you money and you borrow money from the bank. Another common mistake comes from Russian and Uzbek: in English we never say «economy money». The verb is save: I want to save money this year. Economy is a noun (the economy of a country), and economical is an adjective meaning “using little money, fuel or electricity”: a very economical car.",
          ru: "Эти два глагола путают почти все. Тот, кто даёт деньги, — lends; тот, кто берёт, — borrows. Значит, банк lends you money, а вы borrow money from the bank. Ещё одна частая ошибка из русского и узбекского: по-английски никогда не говорят «economy money». Глагол — save: I want to save money this year. Economy — существительное (экономика страны), а economical — прилагательное «экономный, малорасходный»: a very economical car.",
          uz: "Bu ikki fe’lni deyarli hamma chalkashtiradi. Pulni beradigan odam — lends; oladigan odam — borrows. Demak, bank lends you money, siz esa borrow money from the bank. Yana bir keng tarqalgan xato rus va o‘zbek tilidan keladi: ingliz tilida hech qachon «economy money» deyilmaydi. Fe’l — save: I want to save money this year. Economy — ot (mamlakat iqtisodiyoti), economical esa sifat — «kam pul, yoqilg‘i yoki elektr sarflaydigan»: a very economical car.",
        },
        rules: [
          {
            en: "lend somebody something / lend something TO somebody: Can you lend me ten dollars? · I lent my bike to Aziz.",
            ru: "lend somebody something / lend something TO somebody: Can you lend me ten dollars? · I lent my bike to Aziz.",
            uz: "lend somebody something / lend something TO somebody: Can you lend me ten dollars? · I lent my bike to Aziz.",
          },
          {
            en: "borrow something FROM somebody: I borrowed a jacket from my brother (never «borrow me»).",
            ru: "borrow something FROM somebody: I borrowed a jacket from my brother (никогда «borrow me»).",
            uz: "borrow something FROM somebody: I borrowed a jacket from my brother («borrow me» aslo emas).",
          },
          {
            en: "save money / save up for something — not «economy money». economical = cheap to run; economic = about the economy.",
            ru: "save money / save up for something — не «economy money». economical — экономный в расходах; economic — экономический, об экономике.",
            uz: "save money / save up for something — «economy money» emas. economical — kam sarflaydigan; economic — iqtisodiyotga oid.",
          },
        ],
        pattern: "I lend → you borrow from me · save money (never «economy money»)",
      },
      {
        t: "examples",
        items: [
          { en: "I'd love that phone, but I can't afford it until the summer.", tr: { ru: "Мне очень нравится этот телефон, но я не могу позволить его себе до лета.", uz: "O‘sha telefon menga juda yoqadi, lekin yozgacha unga pulim yetmaydi." }, hl: "can't afford it" },
          { en: "We're on a tight budget this month, so we eat at home every day.", tr: { ru: "В этом месяце у нас мало денег, поэтому мы каждый день едим дома.", uz: "Bu oy pulimiz tig‘iz, shuning uchun har kuni uyda ovqatlanamiz." }, hl: "on a tight budget" },
          { en: "Those boots were a real bargain — thirty per cent off.", tr: { ru: "Эти ботинки были настоящей находкой — скидка тридцать процентов.", uz: "O‘sha etiklar chinakam arzon xarid bo‘ldi — o‘ttiz foiz chegirma bilan." }, hl: "a real bargain" },
          {
            en: "Keep the receipt, or the shop won't give you a refund.", tr: { ru: "Сохрани чек, иначе магазин не вернёт тебе деньги.", uz: "Chekni saqlab qo‘y, aks holda do‘kon pulingni qaytarmaydi." }, hl: "receipt",
            note: {
              en: "receipt (the paper from the shop) is not the English word “check”. The c in receipt is silent: /rɪˈsiːt/.",
              ru: "receipt (чек из магазина) — это не английское «check». Буква c в receipt не читается: /rɪˈsiːt/.",
              uz: "receipt (do‘kondan olingan chek) — inglizcha «check» emas. receipt dagi c harfi o‘qilmaydi: /rɪˈsiːt/.",
            },
          },
          { en: "Can I exchange this shirt for a larger size?", tr: { ru: "Можно обменять эту рубашку на размер побольше?", uz: "Bu ko‘ylakni kattaroq o‘lchamga almashtirsam bo‘ladimi?" }, hl: "exchange this shirt for" },
          { en: "The laptop is still under warranty, so the repair costs nothing.", tr: { ru: "Ноутбук ещё на гарантии, поэтому ремонт ничего не стоит.", uz: "Noutbuk hali kafolatda, shuning uchun ta’mir bepul." }, hl: "under warranty" },
          { en: "They bought the fridge in instalments: ten payments over ten months.", tr: { ru: "Они купили холодильник в рассрочку: десять платежей за десять месяцев.", uz: "Muzlatgichni bo‘lib-bo‘lib olishdi: o‘n oy davomida o‘nta to‘lov." }, hl: "in instalments" },
          {
            en: "My brother took out a loan and now he pays interest every month.", tr: { ru: "Мой брат взял кредит и теперь каждый месяц платит проценты.", uz: "Akam qarz oldi va endi har oy foiz to‘laydi." }, hl: "pays interest",
            note: {
              en: "take out a loan = borrow money officially from a bank. The money you pay the bank for the loan is interest.",
              ru: "take out a loan — официально взять кредит в банке. Деньги, которые вы платите банку за кредит, — это interest (проценты).",
              uz: "take out a loan — bankdan rasmiy qarz olmoq. Qarz uchun bankka to‘laydigan pulingiz — interest (foiz).",
            },
          },
          { en: "I don't want to waste money on another cheap charger.", tr: { ru: "Я не хочу зря тратить деньги на очередную дешёвую зарядку.", uz: "Yana bir arzon quvvatlagichga pulni behuda sarflashni xohlamayman." }, hl: "waste money on" },
          { en: "For that price, the hotel in Bukhara was excellent value for money.", tr: { ru: "За такую цену отель в Бухаре был отличным соотношением цены и качества.", uz: "O‘sha narxga Buxorodagi mehmonxona puliga to‘liq arzidi." }, hl: "value for money" },
          { en: "She keeps her savings in the bank and invests a little in her sister's shop.", tr: { ru: "Она держит сбережения в банке и немного вкладывает в магазин сестры.", uz: "U jamg‘armasini bankda saqlaydi va bir ozini singlisining do‘koniga sarmoya qiladi." }, hl: "savings" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "afford", ipa: "/əˈfɔːd/", pos: "verb",
            def: { en: "to have enough money for something (usually with can / can't)", ru: "иметь достаточно денег на что-то (обычно с can / can't)", uz: "biror narsaga puli yetmoq (odatda can / can't bilan)" },
            tr: { ru: "позволить себе", uz: "pul yetmoq, imkoni bo‘lmoq" },
            ex: "We can't afford a holiday abroad this year.", exTr: { ru: "В этом году мы не можем позволить себе отпуск за границей.", uz: "Bu yil chet eldagi ta’tilga pulimiz yetmaydi." },
          },
          {
            w: "budget", ipa: "/ˈbʌdʒ.ɪt/", pos: "noun / verb",
            def: { en: "a plan of how much money you can spend; to plan your spending", ru: "план, сколько денег можно потратить; планировать расходы", uz: "qancha pul sarflash mumkinligi rejasi; xarajatni rejalashtirmoq" },
            tr: { ru: "бюджет", uz: "byudjet, xarajat rejasi" },
            ex: "Our monthly budget for food is quite small.", exTr: { ru: "Наш месячный бюджет на еду довольно маленький.", uz: "Ovqatga bo‘lgan oylik byudjetimiz ancha kichik." },
          },
          {
            w: "bargain", ipa: "/ˈbɑː.ɡɪn/", pos: "noun",
            def: { en: "something you buy much more cheaply than usual", ru: "вещь, купленная намного дешевле обычного; выгодная покупка", uz: "odatdagidan ancha arzonga olingan narsa; foydali xarid" },
            tr: { ru: "выгодная покупка", uz: "arzon xarid" },
            ex: "Two jackets for the price of one is a bargain.", exTr: { ru: "Две куртки по цене одной — это выгодная покупка.", uz: "Bitta kurtka narxiga ikkita olish — foydali xarid." },
          },
          {
            w: "refund", ipa: "/ˈriː.fʌnd/", pos: "noun",
            def: { en: "money a shop gives back when you return something", ru: "деньги, которые магазин возвращает за возвращённый товар", uz: "mol qaytarilganda do‘kon qaytaradigan pul" },
            tr: { ru: "возврат денег", uz: "pulni qaytarish" },
            ex: "The shoes broke after a week, so I asked for a refund.", exTr: { ru: "Туфли порвались через неделю, и я попросил вернуть деньги.", uz: "Tufli bir haftada yirtildi, shuning uchun pulni qaytarishni so‘radim." },
          },
          {
            w: "receipt", ipa: "/rɪˈsiːt/", pos: "noun",
            def: { en: "the paper from a shop that shows what you paid (the c is silent)", ru: "бумажка из магазина, подтверждающая оплату; чек (буква c не читается)", uz: "do‘kondan olingan, to‘lovni tasdiqlovchi qog‘oz; chek (c harfi o‘qilmaydi)" },
            tr: { ru: "чек", uz: "chek" },
            ex: "Without a receipt they cannot exchange the item.", exTr: { ru: "Без чека они не смогут обменять товар.", uz: "Cheksiz ular mahsulotni almashtira olmaydi." },
          },
          {
            w: "warranty", ipa: "/ˈwɒr.ən.ti/", pos: "noun",
            def: { en: "a written promise to repair or replace a product free for a period of time (also: guarantee)", ru: "письменное обещание бесплатно починить или заменить товар в течение срока; гарантия (также guarantee)", uz: "mahsulotni ma’lum muddat bepul ta’mirlash yoki almashtirish haqidagi yozma va’da; kafolat (guarantee ham)" },
            tr: { ru: "гарантия", uz: "kafolat" },
            ex: "The phone has a two-year warranty.", exTr: { ru: "У телефона двухлетняя гарантия.", uz: "Telefonning ikki yillik kafolati bor." },
          },
          {
            w: "instalment", ipa: "/ɪnˈstɔːl.mənt/", pos: "noun",
            def: { en: "one of several payments for something you buy over months", ru: "один из нескольких платежей за покупку, растянутую на месяцы", uz: "oylab to‘lanadigan xaridning to‘lovlaridan biri" },
            tr: { ru: "платёж, взнос", uz: "bo‘lib to‘lanadigan to‘lov" },
            ex: "We pay for the sofa in twelve monthly instalments.", exTr: { ru: "Мы платим за диван двенадцатью ежемесячными платежами.", uz: "Divan uchun o‘n ikki oylik to‘lovda to‘laymiz." },
          },
          {
            w: "loan", ipa: "/ləʊn/", pos: "noun",
            def: { en: "money you borrow, usually from a bank, and pay back later", ru: "деньги, взятые в долг, обычно у банка, и возвращаемые позже", uz: "odatda bankdan olinadigan va keyin qaytariladigan qarz" },
            tr: { ru: "кредит, заём", uz: "qarz, kredit" },
            ex: "They took out a loan to open a small café.", exTr: { ru: "Они взяли кредит, чтобы открыть небольшое кафе.", uz: "Kichik kafe ochish uchun qarz olishdi." },
          },
          {
            w: "interest", ipa: "/ˈɪn.trəst/", pos: "noun",
            def: { en: "the extra money you pay for a loan, or the bank pays you for your savings", ru: "дополнительные деньги за кредит или деньги, которые банк платит за ваши сбережения; проценты", uz: "qarz uchun to‘lanadigan qo‘shimcha pul yoki bank jamg‘armangiz uchun to‘laydigan pul; foiz" },
            tr: { ru: "проценты", uz: "foiz" },
            ex: "The interest on that loan is very high.", exTr: { ru: "Проценты по этому кредиту очень высокие.", uz: "O‘sha qarzning foizi juda yuqori." },
          },
          {
            w: "savings", ipa: "/ˈseɪ.vɪŋz/", pos: "noun (plural)",
            def: { en: "money you have kept and not spent", ru: "деньги, которые вы отложили и не потратили; сбережения", uz: "saqlab qo‘yilgan, sarflanmagan pul; jamg‘arma" },
            tr: { ru: "сбережения", uz: "jamg‘arma" },
            ex: "All my savings are in one account.", exTr: { ru: "Все мои сбережения на одном счёте.", uz: "Barcha jamg‘armam bitta hisobda." },
          },
          {
            w: "invest", ipa: "/ɪnˈvest/", pos: "verb",
            def: { en: "to put money into a business or property to get more money later", ru: "вложить деньги в бизнес или недвижимость, чтобы получить больше позже", uz: "keyin ko‘proq pul olish uchun biznesga yoki mulkka pul qo‘ymoq" },
            tr: { ru: "вкладывать", uz: "sarmoya kiritmoq" },
            ex: "She invested part of her savings in her brother's bakery.", exTr: { ru: "Она вложила часть сбережений в пекарню брата.", uz: "U jamg‘armasining bir qismini akasining nonvoyxonasiga sarmoya qildi." },
          },
          {
            w: "consumer", ipa: "/kənˈsjuː.mər/", pos: "noun",
            def: { en: "a person who buys and uses goods and services", ru: "человек, который покупает и использует товары и услуги; потребитель", uz: "mahsulot va xizmatlarni sotib oluvchi va ishlatuvchi odam; iste’molchi" },
            tr: { ru: "потребитель", uz: "iste’molchi" },
            ex: "Consumers have the right to return a faulty product.", exTr: { ru: "Потребители имеют право вернуть бракованный товар.", uz: "Iste’molchilar nuqsonli mahsulotni qaytarish huquqiga ega." },
          },
          {
            w: "value for money", ipa: "/ˌvæl.juː fə ˈmʌn.i/", pos: "phrase",
            def: { en: "how much a thing is worth compared with its price", ru: "насколько вещь стоит своих денег; соотношение цены и качества", uz: "narsaning narxiga nisbatan qanchalik arzishi" },
            tr: { ru: "цена/качество", uz: "narxiga arzishi" },
            ex: "The meal was tasty and cheap: great value for money.", exTr: { ru: "Еда была вкусной и дешёвой: отличное соотношение цены и качества.", uz: "Ovqat mazali va arzon edi: puliga to‘liq arzidi." },
          },
          {
            w: "waste money on", ipa: "/ˌweɪst ˈmʌn.i ɒn/", pos: "phrase",
            def: { en: "to spend money on something useless", ru: "тратить деньги впустую на что-то ненужное", uz: "keraksiz narsaga pulni behuda sarflamoq" },
            tr: { ru: "тратить впустую", uz: "pulni behuda sarflamoq" },
            ex: "Don't waste money on things you will never use.", exTr: { ru: "Не трать деньги на вещи, которыми никогда не воспользуешься.", uz: "Hech qachon ishlatmaydigan narsalarga pulni behuda sarflama." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Look at this jacket. It's half price today.", tr: { ru: "Посмотри на эту куртку. Сегодня она за полцены.", uz: "Mana bu kurtkaga qara. Bugun yarim narxda." } },
          { who: "Timur", voice: "m", text: "It does look like a bargain. But can you afford it? You said you were on a tight budget.", tr: { ru: "Правда похоже на выгодную покупку. Но ты можешь себе её позволить? Ты говорила, что у тебя мало денег.", uz: "Haqiqatan ham arzon xaridga o‘xshaydi. Lekin pulingiz yetadimi? Pulim tig‘iz degan eding-ku." } },
          { who: "Madina", voice: "f", text: "I've got some savings. And I can pay in three instalments with no interest.", tr: { ru: "У меня есть сбережения. И я могу заплатить тремя частями без процентов.", uz: "Jamg‘armam bor. Hamda uchta bo‘lib, foizsiz to‘lasam bo‘ladi." } },
          { who: "Timur", voice: "m", text: "Hmm. Last winter you wasted money on a coat you never wore.", tr: { ru: "Хм. Прошлой зимой ты зря потратила деньги на пальто, которое так и не носила.", uz: "Hmm. O‘tgan qishda hech kiymagan paltoga pulni behuda sarflagansan." } },
          { who: "Madina", voice: "f", text: "That's true. But this one is warm and it will last for years — good value for money.", tr: { ru: "Это правда. Но эта тёплая и прослужит годы — хорошее соотношение цены и качества.", uz: "To‘g‘ri. Lekin bunisi issiq va yillar davomida xizmat qiladi — puliga arziydi." } },
          { who: "Timur", voice: "m", text: "Fine. Just keep the receipt. If the zip breaks, you can ask for a refund.", tr: { ru: "Хорошо. Только сохрани чек. Если молния сломается, сможешь попросить возврат денег.", uz: "Mayli. Faqat chekni saqlab qo‘y. Agar zamok buzilsa, pulni qaytarishni so‘rashing mumkin." } },
          { who: "Madina", voice: "f", text: "Or exchange it for another one. The shop gives a one-year warranty on all coats.", tr: { ru: "Или обменять на другую. Магазин даёт год гарантии на все пальто.", uz: "Yoki boshqasiga almashtirsam bo‘ladi. Do‘kon barcha paltolarga bir yillik kafolat beradi." } },
          { who: "Timur", voice: "m", text: "Then buy it. And please don't borrow money from me again this month!", tr: { ru: "Тогда покупай. И, пожалуйста, не занимай у меня денег ещё раз в этом месяце!", uz: "Unda sotib ol. Va iltimos, bu oy mendan yana qarz olma!" } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Can you borrow me some money?", right: "Can you lend me some money?",
            why: {
              en: "The person who gives money lends it. You borrow money from someone.",
              ru: "Тот, кто даёт деньги, — lends. Вы borrow money from someone.",
              uz: "Pulni beradigan odam — lends. Siz esa borrow money from someone.",
            },
          },
          {
            wrong: "I want to economy money this year.", right: "I want to save money this year.",
            why: {
              en: "«Economy money» does not exist in English. The verb is save. economy is a noun; economical is an adjective.",
              ru: "«Economy money» в английском не существует. Глагол — save. economy — существительное, economical — прилагательное.",
              uz: "Ingliz tilida «economy money» yo‘q. Fe’l — save. economy — ot, economical — sifat.",
            },
          },
          {
            wrong: "This phone is nice, but I can't afford to it.", right: "This phone is nice, but I can't afford it.",
            why: {
              en: "afford + noun has no to. Use to only before a verb: I can't afford to buy it.",
              ru: "После afford перед существительным нет to. To нужно только перед глаголом: I can't afford to buy it.",
              uz: "afford dan keyin ot oldidan to qo‘yilmaydi. To faqat fe’l oldidan keladi: I can't afford to buy it.",
            },
          },
          {
            wrong: "They gave my money back because I had the check.", right: "They gave my money back because I had the receipt.",
            why: {
              en: "A shop receipt is a receipt. In English a cheque is a bank paper, and a check in a restaurant is American English.",
              ru: "Магазинный чек — это receipt. Cheque в английском — банковский документ, а check (счёт в ресторане) — американский вариант.",
              uz: "Do‘kon cheki — receipt. Inglizchada cheque — bank hujjati, restorandagi check esa Amerika varianti.",
            },
          },
          {
            wrong: "I spent a lot of money for new headphones.", right: "I spent a lot of money on new headphones.",
            why: {
              en: "spend / waste money ON something. For is used with people: I bought it for my sister.",
              ru: "spend / waste money ON something. For используется с людьми: I bought it for my sister.",
              uz: "spend / waste money ON something. For odamlar bilan ishlatiladi: I bought it for my sister.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e1", kind: "mc", instr: CHOOSE,
          prompt: "That laptop is beautiful, but I can't ___ it this year.",
          options: ["afford", "allow", "cost", "spend"], answer: 0,
          wrong: { 2: { en: "cost is what a thing does: The laptop costs a lot.", ru: "cost — это то, что делает вещь: The laptop costs a lot.", uz: "cost — narsaning o‘zi qiladigan ish: The laptop costs a lot." } },
          hint: { en: "Which verb means “I have enough money for it”?", ru: "Какой глагол значит «у меня хватает на это денег»?", uz: "Qaysi fe’l «bunga pulim yetadi» degan ma’noni beradi?" },
          why: { en: "can / can't afford + noun = to have / not have enough money for it.", ru: "can / can't afford + существительное — хватает / не хватает денег.", uz: "can / can't afford + ot — pul yetadi / yetmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "Please keep your ___ so that you can return the jacket.",
          options: ["receipt", "recipe", "refund", "warranty"], answer: 0,
          wrong: { 1: { en: "A recipe tells you how to cook something — a different word.", ru: "recipe — рецепт блюда, совсем другое слово.", uz: "recipe — taom retsepti, bu boshqa so‘z." } },
          hint: { en: "The small piece of paper the shop prints for you.", ru: "Маленькая бумажка, которую печатает магазин.", uz: "Do‘kon chop etib beradigan kichik qog‘oz." },
          why: { en: "receipt /rɪˈsiːt/ = proof that you paid. A refund is the money you get back.", ru: "receipt /rɪˈsiːt/ — подтверждение оплаты. Refund — возвращённые деньги.", uz: "receipt /rɪˈsiːt/ — to‘lov dalili. Refund — qaytarilgan pul." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e3", kind: "fill",
          instr: { en: "Complete with lend or borrow in the correct form.", ru: "Дополните lend или borrow в правильной форме.", uz: "lend yoki borrow ni to‘g‘ri shaklda qo‘ying." },
          prompt: "Could you ___ me five thousand until Friday? I'll pay you back.",
          answer: ["lend"],
          tr: { ru: "Можешь одолжить мне пять тысяч до пятницы? Я верну.", uz: "Jumagacha menga besh ming qarz bera olasanmi? Qaytaraman." },
          hint: { en: "The listener gives the money.", ru: "Деньги даёт собеседник.", uz: "Pulni suhbatdosh beradi." },
          why: { en: "lend me = give me for a short time. (I borrow the money from you.)", ru: "lend me — дать мне на время. (Я borrow the money from you.)", uz: "lend me — menga vaqtincha bermoq. (Men borrow the money from you.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e4", kind: "fill",
          instr: { en: "Complete with one preposition.", ru: "Вставьте один предлог.", uz: "Bitta predlog qo‘ying." },
          prompt: "She borrowed the money ___ her older brother.",
          answer: ["from"],
          tr: { ru: "Она заняла деньги у старшего брата.", uz: "U pulni katta akasidan qarz oldi." },
          hint: { en: "borrow something ___ somebody", ru: "borrow something ___ somebody", uz: "borrow something ___ somebody" },
          why: { en: "borrow something FROM somebody. (The brother lent the money TO her.)", ru: "borrow something FROM somebody. (Брат lent the money TO her.)", uz: "borrow something FROM somebody. (Akasi lent the money TO her.)" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e5", kind: "match",
          instr: { en: "Match the money phrases with their meanings.", ru: "Соедините выражения о деньгах с их значениями.", uz: "Pul haqidagi iboralarni ma’nolari bilan moslang." },
          pairs: [
            { en: "a real bargain", m: { en: "something very cheap for its quality", ru: "очень дёшево для такого качества", uz: "sifatiga nisbatan juda arzon narsa" } },
            { en: "good value for money", m: { en: "worth the price you paid", ru: "стоит заплаченных денег", uz: "to‘langan pulga arziydi" } },
            { en: "under warranty", m: { en: "still repaired free by the shop", ru: "ещё ремонтируется магазином бесплатно", uz: "hali do‘kon tomonidan bepul ta’mirlanadi" } },
            { en: "in instalments", m: { en: "paid a little every month", ru: "оплачивается понемногу каждый месяц", uz: "har oy bo‘lib-bo‘lib to‘lanadi" } },
            { en: "on a tight budget", m: { en: "with very little money to spend", ru: "с очень небольшими деньгами на расходы", uz: "sarflashga puli juda kam holatda" } },
          ],
          hint: { en: "Two of them are about the price being right; one is about repairs.", ru: "Два из них — о выгодной цене; одно — о ремонте.", uz: "Ikkitasi narxning foydaliligi haqida; bittasi ta’mir haqida." },
          why: { en: "These five phrases cover most shopping conversations about price.", ru: "Эти пять выражений покрывают большинство разговоров о цене в магазине.", uz: "Bu beshta ibora narx haqidagi aksariyat xarid suhbatlarini qamrab oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e6", kind: "mc", instr: CHOOSE,
          prompt: "We're on a tight ___ this month, so no restaurants.",
          options: ["budget", "savings", "loan", "interest"], answer: 0,
          hint: { en: "The word means “plan for your money”.", ru: "Слово означает «план ваших денег».", uz: "Bu so‘z «pul rejasi» degani." },
          why: { en: "on a tight budget = you have planned very little money to spend.", ru: "on a tight budget — вы запланировали очень мало денег на траты.", uz: "on a tight budget — sarflash uchun juda kam pul rejalashtirilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are correct?",
          options: [
            "I spent too much money on games.",
            "He borrowed two hundred from his uncle.",
            "Can you borrow me your pen?",
            "My savings are in two different banks.",
            "They can't afford to buy a flat.",
            "I want to economy money for a bike.",
          ],
          answer: [0, 1, 3, 4],
          hint: { en: "Check lend / borrow, spend on and the verb for keeping money.", ru: "Проверьте lend / borrow, spend on и глагол «копить».", uz: "lend / borrow, spend on va «jamg‘armoq» fe’lini tekshiring." },
          why: {
            en: "1, 2, 4 and 5 are right. 3: lend me your pen. 6: save money (there is no verb «economy»).",
            ru: "Верны 1, 2, 4 и 5. 3: lend me your pen. 6: save money (глагола «economy» нет).",
            uz: "1, 2, 4 va 5 to‘g‘ri. 3: lend me your pen. 6: save money («economy» degan fe’l yo‘q).",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e8", kind: "fill",
          instr: { en: "Complete with one preposition.", ru: "Вставьте один предлог.", uz: "Bitta predlog qo‘ying." },
          prompt: "He wasted a lot of money ___ games he never plays.",
          answer: ["on"],
          tr: { ru: "Он зря потратил много денег на игры, в которые никогда не играет.", uz: "U hech o‘ynamaydigan o‘yinlarga ko‘p pulni behuda sarfladi." },
          hint: { en: "waste / spend money ___ something", ru: "waste / spend money ___ something", uz: "waste / spend money ___ something" },
          why: { en: "spend and waste take on before the thing you buy, never for.", ru: "После spend и waste перед покупкой ставится on, а не for.", uz: "spend va waste dan keyin xarid oldidan on qo‘yiladi, for emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e9", kind: "fix", instr: FIX,
          sentence: "I want to economy money this year.", at: 3, answer: ["save"],
          hint: { en: "Which verb means “keep money for later”?", ru: "Какой глагол значит «откладывать деньги»?", uz: "Qaysi fe’l «pul yig‘moq» degani?" },
          why: { en: "save money. economy is a noun and never a verb.", ru: "save money. economy — существительное и никогда не глагол.", uz: "save money. economy — ot, hech qachon fe’l emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e10", kind: "fix", instr: FIX,
          sentence: "Can you borrow me your calculator for an hour?", at: 2, answer: ["lend"],
          hint: { en: "Who gives and who takes?", ru: "Кто даёт, а кто берёт?", uz: "Kim beradi, kim oladi?" },
          why: { en: "The other person gives, so lend me. I borrow it from him.", ru: "Другой человек даёт, значит lend me. Я borrow it from him.", uz: "Boshqa odam beradi, demak lend me. Men borrow it from him." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e11", kind: "fix", instr: FIX,
          sentence: "The shop gave me a refund because I kept the check.", at: 10, answer: ["receipt"],
          hint: { en: "What proof does a shop want?", ru: "Какое подтверждение требует магазин?", uz: "Do‘kon qanday dalil so‘raydi?" },
          why: { en: "The shop paper is a receipt. Cheque / check means something else in English.", ru: "Бумажка из магазина — receipt. Cheque / check в английском значит другое.", uz: "Do‘kon qog‘ozi — receipt. Cheque / check inglizchada boshqa narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e12", kind: "order", instr: ORDER_Q,
          words: ["How", "much", "interest", "do", "you", "pay", "on", "the", "loan?"],
          extra: ["many"],
          tr: { ru: "Сколько процентов ты платишь по кредиту?", uz: "Qarz uchun qancha foiz to‘laysan?" },
          hint: { en: "How much + uncountable noun + do you…?", ru: "How much + неисчисляемое + do you…?", uz: "How much + sanalmaydigan ot + do you…?" },
          why: { en: "interest is uncountable, and we pay interest ON a loan.", ru: "interest — неисчисляемое, и проценты платят ON a loan.", uz: "interest sanalmaydi, foiz esa ON a loan to‘lanadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e13", kind: "order", instr: ORDER,
          words: ["She", "invested", "her", "savings", "in", "a", "small", "bakery."],
          tr: { ru: "Она вложила свои сбережения в маленькую пекарню.", uz: "U jamg‘armasini kichik nonvoyxonaga sarmoya qildi." },
          hint: { en: "invest + money + in + business", ru: "invest + деньги + in + бизнес", uz: "invest + pul + in + biznes" },
          why: { en: "invest something IN something: the preposition is always in.", ru: "invest something IN something: предлог всегда in.", uz: "invest something IN something: predlog doim in." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e14", kind: "listen", instr: LISTEN,
          say: "The camera was a real bargain. It was half price in the January sale, and it still has a two-year warranty.",
          prompt: "Why was the camera a bargain?",
          options: ["It cost fifty per cent less.", "The shop gave it to her free.", "She paid in instalments.", "She got a refund for it."], answer: 0,
          wrong: { 2: { en: "Instalments are not mentioned: she bought it at half price.", ru: "О рассрочке речи нет: она купила её за полцены.", uz: "Bo‘lib to‘lash haqida gapirilmadi: u yarim narxda sotib oldi." } },
          hint: { en: "Listen for half price.", ru: "Слушайте half price.", uz: "half price ga quloq soling." },
          why: { en: "half price = fifty per cent of the normal price, so it was a bargain.", ru: "half price — пятьдесят процентов от обычной цены, поэтому это выгодная покупка.", uz: "half price — odatdagi narxning ellik foizi, shuning uchun bu arzon xarid." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e15", kind: "listen", instr: LISTEN,
          say: "I would like a refund for these headphones, but I am afraid I have not got the receipt with me.",
          prompt: "What is the customer's problem?",
          options: ["He has no proof that he paid.", "The shop has closed.", "He has spent all his savings.", "The warranty is too short."], answer: 0,
          hint: { en: "What is he missing?", ru: "Чего у него нет?", uz: "Unda nima yo‘q?" },
          why: { en: "Without the receipt the shop cannot see that he bought the headphones there.", ru: "Без чека магазин не видит, что он купил наушники именно там.", uz: "Cheksiz do‘kon quloqchinni o‘sha yerdan olganini ko‘ra olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-money-words-e16", kind: "dict", instr: DICT,
          say: "Keep the receipt if you want a refund later.",
          answer: ["Keep the receipt if you want a refund later."],
          hint: { en: "Nine words. Remember the silent c in receipt.", ru: "Девять слов. Помните о немой c в receipt.", uz: "To‘qqizta so‘z. receipt dagi o‘qilmaydigan c ni unutmang." },
          why: { en: "receipt is spelt with ei and a silent c: r-e-c-e-i-p-t.", ru: "receipt пишется через ei, c не читается: r-e-c-e-i-p-t.", uz: "receipt ei bilan yoziladi, c o‘qilmaydi: r-e-c-e-i-p-t." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Then change each sentence so that it is true for you (change the thing, the price or the number of months).",
          ru: "Послушайте и повторите. Затем измените каждое предложение так, чтобы оно было верным для вас (поменяйте вещь, цену или число месяцев).",
          uz: "Tinglang va takrorlang. Keyin har bir gapni o‘zingizga mos qilib o‘zgartiring (narsani, narxni yoki oylar sonini almashtiring).",
        },
        lines: [
          { voice: "f", text: "I'm saving up for a new laptop, so I'm on a tight budget.", tr: { ru: "Я коплю на новый ноутбук, поэтому у меня мало свободных денег.", uz: "Yangi noutbukka pul yig‘yapman, shuning uchun pulim tig‘iz." } },
          { voice: "m", text: "I never buy anything in instalments, because of the interest.", tr: { ru: "Я никогда не покупаю в рассрочку из-за процентов.", uz: "Foizi borligi uchun hech qachon bo‘lib to‘lab olmayman." } },
          { voice: "f2", text: "My jacket was a real bargain in the winter sale.", tr: { ru: "Моя куртка была очень выгодной покупкой на зимней распродаже.", uz: "Kurtkam qishki chegirmada juda arzonga tushdi." } },
          { voice: "m2", text: "I always keep the receipt for a month, just in case.", tr: { ru: "Я всегда храню чек месяц, на всякий случай.", uz: "Har ehtimolga qarshi chekni doim bir oy saqlayman." } },
          { voice: "f", text: "I think street food in Tashkent is excellent value for money.", tr: { ru: "По-моему, уличная еда в Ташкенте — отличное соотношение цены и качества.", uz: "Menimcha, Toshkentdagi ko‘cha taomlari puliga to‘liq arziydi." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write about your own money habits (110–140 words). Say what you spend most money on, whether you are on a tight budget, the best bargain you have ever found, something you wasted money on, and what you are saving for.",
          ru: "Напишите о своих денежных привычках (110–140 слов). Расскажите, на что тратите больше всего, ограничены ли вы в деньгах, какая покупка была самой выгодной, на что вы зря потратили деньги и на что копите.",
          uz: "O‘z pul odatlaringiz haqida yozing (110–140 so‘z). Ko‘p pulni nimaga sarflashingiz, pulingiz tig‘izmi, eng foydali xaridingiz qanday bo‘lgani, nimaga pulni behuda sarflaganingiz va nimaga pul yig‘ayotganingizni yozing.",
        },
        tips: [
          { en: "Use at least six words from this lesson: afford, budget, bargain, savings, value for money, waste money on, receipt…", ru: "Используйте минимум шесть слов из урока: afford, budget, bargain, savings, value for money, waste money on, receipt…", uz: "Darsdagi kamida oltita so‘zni ishlating: afford, budget, bargain, savings, value for money, waste money on, receipt…" },
          { en: "Check the prepositions: spend money on, invest in, borrow from, pay in instalments.", ru: "Проверьте предлоги: spend money on, invest in, borrow from, pay in instalments.", uz: "Predloglarni tekshiring: spend money on, invest in, borrow from, pay in instalments." },
          { en: "Never write «economy money» — write save money.", ru: "Никогда не пишите «economy money» — пишите save money.", uz: "Hech qachon «economy money» deb yozmang — save money deb yozing." },
        ],
        model: "I am a student, so I am usually on a tight budget. Most of my money goes on transport and food, and a little on books. I try to save about ten per cent of everything I get, and I keep those savings in a separate account so that I do not touch them.\n\nThe best bargain I have ever found was a winter coat in a January sale. It was half price and it is still warm after three years, so it was excellent value for money. The worst thing I ever bought was a cheap pair of headphones. They broke in two weeks, and I had lost the receipt, so I could not ask for a refund. I wasted money on them.\n\nAt the moment I am saving up for a laptop. I do not want to take out a loan and pay interest, so I will wait another six months.",
        modelTr: {
          ru: "Я студент, поэтому обычно ограничен в деньгах. Больше всего уходит на транспорт и еду, немного — на книги. Я стараюсь откладывать около десяти процентов всего, что получаю, и держу эти сбережения на отдельном счёте, чтобы их не трогать. Самой выгодной покупкой в моей жизни было зимнее пальто на январской распродаже. Оно стоило вполовину дешевле и спустя три года всё ещё тёплое, так что оно полностью оправдало деньги. Худшая покупка — дешёвые наушники. Они сломались через две недели, а чек я потерял, поэтому не смог попросить возврат денег. Я зря потратил на них деньги. Сейчас я коплю на ноутбук. Я не хочу брать кредит и платить проценты, поэтому подожду ещё полгода.",
          uz: "Men talabaman, shuning uchun odatda pulim tig‘iz. Pulimning ko‘p qismi yo‘lkira va ovqatga, bir oz qismi kitoblarga ketadi. Olgan pulimning taxminan o‘n foizini jamg‘arishga harakat qilaman va bu jamg‘armani tegmaslik uchun alohida hisobda saqlayman. Hayotimdagi eng foydali xarid yanvar chegirmasida olingan qishki palto bo‘ldi. U yarim narxda edi va uch yildan keyin ham issiq, demak puliga to‘liq arzidi. Eng yomon xaridim esa arzon quloqchin bo‘ldi. Ular ikki haftada buzildi, chekni esa yo‘qotgan edim, shuning uchun pulni qaytarishni so‘ray olmadim. Ularga pulni behuda sarfladim. Hozir noutbukka pul yig‘yapman. Qarz olib, foiz to‘lashni istamayman, shuning uchun yana olti oy kutaman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-money-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "The fridge is still ___ warranty, so the repair is free.",
        options: ["under", "in", "on"], answer: 0,
        hint: { en: "A fixed phrase with warranty.", ru: "Устойчивое выражение со словом warranty.", uz: "warranty bilan turg‘un ibora." },
        why: { en: "under warranty / under guarantee.", ru: "under warranty / under guarantee.", uz: "under warranty / under guarantee." },
      },
      {
        id: "b1-money-words-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "The hotel was clean and cheap: great ___ for money.",
        answer: ["value"],
        tr: { ru: "Отель был чистым и дешёвым: отличное соотношение цены и качества.", uz: "Mehmonxona toza va arzon edi: puliga to‘liq arzidi." },
        hint: { en: "___ for money", ru: "___ for money", uz: "___ for money" },
        why: { en: "good / great / excellent value for money.", ru: "good / great / excellent value for money.", uz: "good / great / excellent value for money." },
      },
      {
        id: "b1-money-words-q3", kind: "fix", instr: FIX,
        sentence: "My sister borrowed me her camera for the trip.", at: 2, answer: ["lent"],
        hint: { en: "She gave it to me — and the sentence is in the past.", ru: "Она дала её мне — и предложение в прошедшем времени.", uz: "U menga berdi — va gap o‘tgan zamonda." },
        why: { en: "lend → lent. She lent me her camera; I borrowed it from her.", ru: "lend → lent. She lent me her camera; I borrowed it from her.", uz: "lend → lent. She lent me her camera; I borrowed it from her." },
      },
      {
        id: "b1-money-words-q4", kind: "order", instr: ORDER,
        words: ["We", "paid", "for", "the", "sofa", "in", "six", "instalments."],
        tr: { ru: "Мы заплатили за диван шестью платежами.", uz: "Divan uchun olti bo‘lib to‘lovda to‘ladik." },
        hint: { en: "pay for something in instalments", ru: "pay for something in instalments", uz: "pay for something in instalments" },
        why: { en: "pay FOR a thing, and pay IN instalments.", ru: "pay FOR a thing и pay IN instalments.", uz: "pay FOR a thing va pay IN instalments." },
      },
      {
        id: "b1-money-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "She returned the broken kettle and the shop gave her a ___.",
        options: ["refund", "receipt", "budget", "loan"], answer: 0,
        hint: { en: "The shop gave her money back.", ru: "Магазин вернул ей деньги.", uz: "Do‘kon unga pulni qaytardi." },
        why: { en: "a refund = the money a shop returns to you.", ru: "refund — деньги, которые магазин возвращает.", uz: "refund — do‘kon qaytaradigan pul." },
      },
    ],
  },
  {
    id: "b1-complaint-f", level: "b1", unit: "b1-u16", title: "Making a formal complaint",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to complain in a shop or on the phone in polite, formal English: open with I'd like to make a complaint, describe the problem with I'm afraid there's a problem with…, report what you were told, ask Could you look into it?, and escalate to a manager if nothing happens.",
      ru: "Вы научитесь жаловаться в магазине или по телефону вежливо и официально: начинать с I'd like to make a complaint, описывать проблему через I'm afraid there's a problem with…, передавать, что вам говорили, просить Could you look into it? и обращаться к менеджеру, если ничего не меняется.",
      uz: "Siz do‘konda yoki telefonda xushmuomala va rasmiy ingliz tilida shikoyat qilishni o‘rganasiz: I'd like to make a complaint bilan boshlash, I'm afraid there's a problem with… orqali muammoni tushuntirish, sizga nima aytilganini yetkazish, Could you look into it? deb so‘rash va natija bo‘lmasa menejerga murojaat qilish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Opening a complaint and describing the problem", ru: "Как начать жалобу и описать проблему", uz: "Shikoyatni qanday boshlash va muammoni tushuntirish" },
        body: {
          en: "In English a complaint usually starts with a soft opening, not with the problem itself. Say Excuse me, I'd like to make a complaint, or on the phone Good morning. I'm calling about an order I placed last week. Then describe the problem with a softener: I'm afraid there's a problem with my bill. There seems to be a mistake here. Unfortunately, the fridge you delivered doesn't work. These phrases (I'm afraid, there seems to be, unfortunately) do not make you weak — they make you sound professional, and staff listen to you more, not less. If somebody has promised you something, report it: I was told that the parcel would arrive on Monday. Your assistant said the repair was free. That shows you are not inventing the problem.",
          ru: "По-английски жалоба обычно начинается не с самой проблемы, а с мягкого вступления. Скажите: Excuse me, I'd like to make a complaint, а по телефону — Good morning. I'm calling about an order I placed last week. Затем опишите проблему со «смягчителем»: I'm afraid there's a problem with my bill. There seems to be a mistake here. Unfortunately, the fridge you delivered doesn't work. Эти фразы (I'm afraid, there seems to be, unfortunately) не делают вас слабым — они звучат профессионально, и сотрудники слушают вас внимательнее, а не меньше. Если вам что-то обещали, сошлитесь на это: I was told that the parcel would arrive on Monday. Your assistant said the repair was free. Так видно, что вы не выдумываете проблему.",
          uz: "Ingliz tilida shikoyat odatda muammoning o‘zidan emas, yumshoq kirish bilan boshlanadi. Shunday deng: Excuse me, I'd like to make a complaint, telefonda esa Good morning. I'm calling about an order I placed last week. Keyin muammoni yumshatuvchi ibora bilan ayting: I'm afraid there's a problem with my bill. There seems to be a mistake here. Unfortunately, the fridge you delivered doesn't work. Bu iboralar (I'm afraid, there seems to be, unfortunately) sizni kuchsiz qilmaydi — ular kasbiy ohang beradi va xodimlar sizni kamroq emas, ko‘proq tinglaydi. Agar sizga biror narsa va’da qilingan bo‘lsa, buni eslating: I was told that the parcel would arrive on Monday. Your assistant said the repair was free. Shunda muammoni o‘ylab topmaganingiz ko‘rinadi.",
        },
        rules: [
          {
            en: "Opening: Excuse me, I'd like to make a complaint. · I'm calling about an order I placed on Tuesday.",
            ru: "Начало: Excuse me, I'd like to make a complaint. · I'm calling about an order I placed on Tuesday.",
            uz: "Boshlanish: Excuse me, I'd like to make a complaint. · I'm calling about an order I placed on Tuesday.",
          },
          {
            en: "The problem: I'm afraid there's a problem with… · There seems to be a mistake in… · Unfortunately, it doesn't work.",
            ru: "Проблема: I'm afraid there's a problem with… · There seems to be a mistake in… · Unfortunately, it doesn't work.",
            uz: "Muammo: I'm afraid there's a problem with… · There seems to be a mistake in… · Unfortunately, it doesn't work.",
          },
          {
            en: "Evidence: I was told that… · Your website says… · I've got the receipt here.",
            ru: "Доказательства: I was told that… (мне сказали, что…) · Your website says… · I've got the receipt here.",
            uz: "Dalil: I was told that… (menga … deyilgan edi) · Your website says… · I've got the receipt here.",
          },
          {
            en: "complaint is the noun, complain is the verb: make a complaint · complain about something (never «make a complain»).",
            ru: "complaint — существительное, complain — глагол: make a complaint · complain about something (никогда «make a complain»).",
            uz: "complaint — ot, complain — fe’l: make a complaint · complain about something («make a complain» aslo emas).",
          },
        ],
        pattern: "soft opening → I'm afraid there's a problem with… → I was told that… → what you want",
      },
      {
        t: "explain",
        head: { en: "Polite but firm — and how to escalate", ru: "Вежливо, но твёрдо — и как добиться своего", uz: "Xushmuomala, lekin qat’iy — va yuqoriga murojaat qilish" },
        body: {
          en: "Being polite does not mean giving up. Ask for action with a question, not an order: Could you look into it, please? Could you check the order for me? I'd like you to replace it. Then say what you expect and when: I'd like a refund, please. I'd be grateful if you could sort this out today. If the answer is no, stay calm and repeat your point once more. Useful firm phrases: I'm afraid that's not good enough. I've already called twice about this. I'd rather not wait another week. Only after that do you escalate: Could I speak to the manager, please? Who is in charge of deliveries? Shouting or saying You must do it now! usually stops people helping you, so keep your voice down and your words clear.",
          ru: "Быть вежливым не значит сдаваться. Просите действия вопросом, а не приказом: Could you look into it, please? Could you check the order for me? I'd like you to replace it. Затем скажите, чего ждёте и когда: I'd like a refund, please. I'd be grateful if you could sort this out today. Если отвечают «нет», сохраняйте спокойствие и ещё раз повторите свою мысль. Полезные твёрдые фразы: I'm afraid that's not good enough (это меня не устраивает). I've already called twice about this. I'd rather not wait another week. Только после этого обращайтесь выше: Could I speak to the manager, please? Who is in charge of deliveries? Крик и фразы вроде You must do it now! обычно отбивают у людей желание помогать, поэтому говорите тихо и чётко.",
          uz: "Xushmuomala bo‘lish taslim bo‘lish degani emas. Harakatni buyruq bilan emas, savol bilan so‘rang: Could you look into it, please? Could you check the order for me? I'd like you to replace it. Keyin nimani va qachon kutayotganingizni ayting: I'd like a refund, please. I'd be grateful if you could sort this out today. Javob «yo‘q» bo‘lsa, xotirjam bo‘ling va fikringizni yana bir marta takrorlang. Foydali qat’iy iboralar: I'm afraid that's not good enough (bu meni qoniqtirmaydi). I've already called twice about this. I'd rather not wait another week. Faqat shundan keyin yuqoriga murojaat qiling: Could I speak to the manager, please? Who is in charge of deliveries? Baqirish yoki You must do it now! kabi gaplar odamlarning yordam berish istagini so‘ndiradi, shuning uchun ovozingizni past va so‘zlaringizni aniq tuting.",
        },
        rules: [
          {
            en: "Asking for action: Could you look into it? · Could you check…? · I'd like you to replace it. · I'd be grateful if you could…",
            ru: "Просьба о действии: Could you look into it? · Could you check…? · I'd like you to replace it. · I'd be grateful if you could…",
            uz: "Harakat so‘rash: Could you look into it? · Could you check…? · I'd like you to replace it. · I'd be grateful if you could…",
          },
          {
            en: "Firm, not rude: I'm afraid that's not good enough. · I've already phoned twice. · I'd rather not wait another week.",
            ru: "Твёрдо, но не грубо: I'm afraid that's not good enough. · I've already phoned twice. · I'd rather not wait another week.",
            uz: "Qat’iy, lekin qo‘pol emas: I'm afraid that's not good enough. · I've already phoned twice. · I'd rather not wait another week.",
          },
          {
            en: "Escalating: Could I speak to the manager, please? · Is there someone else I could speak to? · Who is in charge here?",
            ru: "Обращение выше: Could I speak to the manager, please? · Is there someone else I could speak to? · Who is in charge here?",
            uz: "Yuqoriga murojaat: Could I speak to the manager, please? · Is there someone else I could speak to? · Who is in charge here?",
          },
          {
            en: "Avoid: You must repair it now! · Give me my money! · It's your fault! — these make the other person defensive.",
            ru: "Избегайте: You must repair it now! · Give me my money! · It's your fault! — такие фразы заставляют человека защищаться.",
            uz: "Qochish kerak: You must repair it now! · Give me my money! · It's your fault! — bunday gaplar odamni himoyalanishga majbur qiladi.",
          },
        ],
        pattern: "Could you…? → I'm afraid that's not good enough → Could I speak to the manager?",
      },
      {
        t: "examples",
        items: [
          { en: "Excuse me, I'd like to make a complaint about a delivery.", tr: { ru: "Извините, я хотел бы подать жалобу по поводу доставки.", uz: "Kechirasiz, yetkazib berish bo‘yicha shikoyat qilmoqchi edim." }, hl: "make a complaint" },
          {
            en: "I'm afraid there's a problem with the washing machine you delivered.", tr: { ru: "Боюсь, с доставленной вами стиральной машиной есть проблема.", uz: "Afsuski, siz yetkazib bergan kir yuvish mashinasida muammo bor." }, hl: "I'm afraid there's a problem",
            note: {
              en: "I'm afraid does not mean you are frightened. It softens bad news for the listener.",
              ru: "I'm afraid здесь не «я боюсь». Эта фраза смягчает плохую новость для собеседника.",
              uz: "Bu yerda I'm afraid «qo‘rqaman» degani emas. U yomon xabarni tinglovchi uchun yumshatadi.",
            },
          },
          { en: "There seems to be a mistake in my bill — I was charged twice.", tr: { ru: "Кажется, в счёте ошибка — с меня списали дважды.", uz: "Hisobda xatolik bordek — mendan ikki marta pul olingan." }, hl: "There seems to be a mistake" },
          { en: "I was told that the repair would be free, because the laptop is under warranty.", tr: { ru: "Мне сказали, что ремонт будет бесплатным, потому что ноутбук на гарантии.", uz: "Menga ta’mir bepul bo‘ladi deyilgan edi, chunki noutbuk kafolatda." }, hl: "I was told that" },
          { en: "Could you look into it for me, please?", tr: { ru: "Не могли бы вы разобраться с этим, пожалуйста?", uz: "Iltimos, buni tekshirib ko‘ra olasizmi?" }, hl: "look into it" },
          { en: "I'd be grateful if you could sort this out before Friday.", tr: { ru: "Буду признателен, если вы решите это до пятницы.", uz: "Agar buni jumagacha hal qilsangiz, minnatdor bo‘lardim." }, hl: "sort this out" },
          {
            en: "I'm afraid that's not good enough — I've already phoned three times.", tr: { ru: "Боюсь, это меня не устраивает — я уже звонил три раза.", uz: "Afsuski, bu meni qoniqtirmaydi — men allaqachon uch marta qo‘ng‘iroq qilganman." }, hl: "that's not good enough",
            note: {
              en: "A strong but still polite sentence. Use it when the first answer solves nothing.",
              ru: "Сильное, но всё ещё вежливое предложение. Используйте, когда первый ответ ничего не решает.",
              uz: "Kuchli, lekin baribir xushmuomala gap. Birinchi javob hech narsani hal qilmasa ishlating.",
            },
          },
          { en: "I'd rather not wait another two weeks for the replacement.", tr: { ru: "Я бы предпочёл не ждать замену ещё две недели.", uz: "Almashtirishni yana ikki hafta kutmaslikni afzal ko‘rardim." }, hl: "I'd rather not wait" },
          { en: "Could I speak to the manager, please?", tr: { ru: "Можно поговорить с менеджером, пожалуйста?", uz: "Iltimos, menejer bilan gaplashsam bo‘ladimi?" }, hl: "speak to the manager" },
          { en: "Who is in charge of customer service here?", tr: { ru: "Кто здесь отвечает за обслуживание клиентов?", uz: "Bu yerda mijozlarga xizmat ko‘rsatish uchun kim mas’ul?" }, hl: "in charge of" },
          { en: "Thank you for dealing with this so quickly.", tr: { ru: "Спасибо, что так быстро этим занялись.", uz: "Buni shunchalik tez hal qilganingiz uchun rahmat." }, hl: "dealing with this" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "complaint", ipa: "/kəmˈpleɪnt/", pos: "noun",
            def: { en: "what you say or write when you are not happy with a product or service", ru: "то, что вы говорите или пишете, когда недовольны товаром или услугой; жалоба", uz: "mahsulot yoki xizmatdan norozi bo‘lganda aytadigan yoki yozadigan gapingiz; shikoyat" },
            tr: { ru: "жалоба", uz: "shikoyat" },
            ex: "I made a complaint about the noise in the hotel.", exTr: { ru: "Я пожаловался на шум в отеле.", uz: "Mehmonxonadagi shovqin haqida shikoyat qildim." },
          },
          {
            w: "faulty", ipa: "/ˈfɔːl.ti/", pos: "adjective",
            def: { en: "not working correctly because something is wrong inside", ru: "неисправный, с браком, работающий неправильно", uz: "ichida nuqson borligi uchun to‘g‘ri ishlamaydigan; nuqsonli" },
            tr: { ru: "неисправный", uz: "nuqsonli" },
            ex: "They sent me a faulty keyboard.", exTr: { ru: "Мне прислали неисправную клавиатуру.", uz: "Menga nuqsonli klaviatura yuborishdi." },
          },
          {
            w: "delay", ipa: "/dɪˈleɪ/", pos: "noun / verb",
            def: { en: "a situation when something happens later than planned", ru: "ситуация, когда что-то происходит позже плана; задержка", uz: "biror narsa rejadan kechroq sodir bo‘lishi; kechikish" },
            tr: { ru: "задержка", uz: "kechikish" },
            ex: "There has been a delay of two weeks.", exTr: { ru: "Задержка составила две недели.", uz: "Ikki haftalik kechikish bo‘ldi." },
          },
          {
            w: "look into", ipa: "/ˌlʊk ˈɪn.tuː/", pos: "phrasal verb",
            def: { en: "to examine a problem in order to find out what happened", ru: "разобраться в проблеме, выяснить, что произошло", uz: "nima bo‘lganini aniqlash uchun muammoni tekshirmoq" },
            tr: { ru: "разобраться", uz: "tekshirib ko‘rmoq" },
            ex: "I will look into it and call you back today.", exTr: { ru: "Я разберусь и перезвоню вам сегодня.", uz: "Men buni tekshiraman va bugun sizga qayta qo‘ng‘iroq qilaman." },
          },
          {
            w: "sort out", ipa: "/ˌsɔːt ˈaʊt/", pos: "phrasal verb",
            def: { en: "to solve a problem successfully", ru: "успешно решить проблему, уладить", uz: "muammoni muvaffaqiyatli hal qilmoq" },
            tr: { ru: "уладить", uz: "hal qilmoq" },
            ex: "Could you sort this out before the weekend?", exTr: { ru: "Не могли бы вы уладить это до выходных?", uz: "Buni dam olish kunlaridan oldin hal qila olasizmi?" },
          },
          {
            w: "apologise", ipa: "/əˈpɒl.ə.dʒaɪz/", pos: "verb",
            def: { en: "to say sorry for something you or your company did", ru: "извиняться за то, что сделали вы или ваша компания", uz: "o‘zingiz yoki kompaniyangiz qilgan ish uchun uzr so‘ramoq" },
            tr: { ru: "извиняться", uz: "uzr so‘ramoq" },
            ex: "The manager apologised for the delay.", exTr: { ru: "Менеджер извинился за задержку.", uz: "Menejer kechikish uchun uzr so‘radi." },
          },
          {
            w: "inconvenience", ipa: "/ˌɪn.kənˈviː.ni.əns/", pos: "noun",
            def: { en: "trouble or difficulty that a problem causes you", ru: "неудобство, беспокойство, вызванное проблемой", uz: "muammo keltirgan noqulaylik yoki tashvish" },
            tr: { ru: "неудобство", uz: "noqulaylik" },
            ex: "We are sorry for any inconvenience.", exTr: { ru: "Приносим извинения за возможные неудобства.", uz: "Yuzaga kelgan noqulaylik uchun uzr so‘raymiz." },
          },
          {
            w: "overcharge", ipa: "/ˌəʊ.vəˈtʃɑːdʒ/", pos: "verb",
            def: { en: "to make somebody pay more than the correct price", ru: "взять с кого-то больше правильной цены", uz: "kimdandir to‘g‘ri narxdan ko‘proq pul olmoq" },
            tr: { ru: "взять лишнее", uz: "ortiqcha pul olmoq" },
            ex: "I think the taxi driver overcharged us.", exTr: { ru: "Думаю, таксист взял с нас лишнее.", uz: "Menimcha, taksi haydovchisi bizdan ortiqcha pul oldi." },
          },
          {
            w: "replacement", ipa: "/rɪˈpleɪs.mənt/", pos: "noun",
            def: { en: "a new thing that a shop gives you instead of a broken one", ru: "новая вещь, которую магазин даёт вместо сломанной; замена", uz: "do‘kon buzuq narsa o‘rniga beradigan yangi narsa; almashtirish" },
            tr: { ru: "замена", uz: "almashtirish" },
            ex: "They sent a replacement the next day.", exTr: { ru: "На следующий день они прислали замену.", uz: "Ular ertasi kuni almashtirib berishdi." },
          },
          {
            w: "in charge of", ipa: "/ɪn ˈtʃɑːdʒ əv/", pos: "phrase",
            def: { en: "responsible for a group of people or part of a business", ru: "ответственный за группу людей или часть бизнеса", uz: "bir guruh odam yoki biznesning bir qismi uchun mas’ul" },
            tr: { ru: "ответственный за", uz: "mas’ul" },
            ex: "Who is in charge of deliveries?", exTr: { ru: "Кто отвечает за доставку?", uz: "Yetkazib berish uchun kim mas’ul?" },
          },
          {
            w: "deal with", ipa: "/ˈdiːl wɪð/", pos: "phrasal verb",
            def: { en: "to take action about a person or problem", ru: "заниматься человеком или проблемой, решать вопрос", uz: "odam yoki muammo bilan shug‘ullanmoq, chora ko‘rmoq" },
            tr: { ru: "заниматься", uz: "shug‘ullanmoq" },
            ex: "Our team deals with complaints every day.", exTr: { ru: "Наша команда каждый день занимается жалобами.", uz: "Jamoamiz har kuni shikoyatlar bilan shug‘ullanadi." },
          },
          {
            w: "urgent", ipa: "/ˈɜː.dʒənt/", pos: "adjective",
            def: { en: "needing action very soon", ru: "требующий действий очень скоро; срочный", uz: "juda tez chora ko‘rishni talab qiladigan; shoshilinch" },
            tr: { ru: "срочный", uz: "shoshilinch" },
            ex: "This is urgent: the shop opens tomorrow.", exTr: { ru: "Это срочно: магазин открывается завтра.", uz: "Bu shoshilinch: do‘kon ertaga ochiladi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Olga", voice: "f", text: "Good morning. I'd like to make a complaint about an order I placed last Monday.", tr: { ru: "Доброе утро. Я хотела бы подать жалобу по поводу заказа, который сделала в прошлый понедельник.", uz: "Xayrli tong. O‘tgan dushanba kuni bergan buyurtmam haqida shikoyat qilmoqchiman." } },
          { who: "Assistant", voice: "m", text: "Of course. Could you give me the order number, please?", tr: { ru: "Конечно. Не могли бы вы назвать номер заказа?", uz: "Albatta. Buyurtma raqamini ayta olasizmi?" } },
          { who: "Olga", voice: "f", text: "It's 4-0-2-7. I'm afraid there's a problem with the oven: it arrived three days late, and now it doesn't heat.", tr: { ru: "4-0-2-7. Боюсь, с духовкой есть проблема: её привезли на три дня позже, и теперь она не греет.", uz: "4-0-2-7. Afsuski, duxovkada muammo bor: u uch kun kech keldi va endi qizimayapti." } },
          { who: "Assistant", voice: "m", text: "I'm sorry about that. Did you buy an extra warranty?", tr: { ru: "Мне очень жаль. Вы покупали дополнительную гарантию?", uz: "Buning uchun uzr. Qo‘shimcha kafolat sotib olganmidingiz?" } },
          { who: "Olga", voice: "f", text: "No, but I was told that all ovens have a two-year guarantee. Could you look into it, please?", tr: { ru: "Нет, но мне сказали, что на все духовки есть двухлетняя гарантия. Не могли бы вы разобраться?", uz: "Yo‘q, lekin menga barcha duxovkalarga ikki yillik kafolat beriladi deyishgan edi. Iltimos, tekshirib ko‘ra olasizmi?" } },
          { who: "Assistant", voice: "m", text: "I can book an engineer for next month.", tr: { ru: "Я могу записать мастера на следующий месяц.", uz: "Keyingi oyga usta yozib qo‘yishim mumkin." } },
          { who: "Olga", voice: "f", text: "I'm afraid that's not good enough. The oven is new and I'd rather not wait four weeks. Could I speak to the manager, please?", tr: { ru: "Боюсь, это меня не устраивает. Духовка новая, и я бы предпочла не ждать четыре недели. Можно поговорить с менеджером?", uz: "Afsuski, bu meni qoniqtirmaydi. Duxovka yangi va men to‘rt hafta kutmaslikni afzal ko‘raman. Iltimos, menejer bilan gaplashsam bo‘ladimi?" } },
          { who: "Manager", voice: "f2", text: "Good morning, this is the manager. I do apologise for the inconvenience. We'll send a replacement on Thursday and collect the faulty one.", tr: { ru: "Доброе утро, это менеджер. Прошу прощения за неудобства. В четверг мы пришлём замену и заберём неисправную духовку.", uz: "Xayrli tong, men menejerman. Noqulaylik uchun uzr so‘rayman. Payshanba kuni almashtirib beramiz va nuqsonlisini olib ketamiz." } },
          { who: "Olga", voice: "f", text: "Thank you for dealing with it so quickly.", tr: { ru: "Спасибо, что так быстро этим занялись.", uz: "Buni shunchalik tez hal qilganingiz uchun rahmat." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'd like to make a complain about the delivery.", right: "I'd like to make a complaint about the delivery.",
            why: {
              en: "complain is the verb, complaint is the noun. After make you need the noun.",
              ru: "complain — глагол, complaint — существительное. После make нужно существительное.",
              uz: "complain — fe’l, complaint — ot. make dan keyin ot kerak.",
            },
          },
          {
            wrong: "I am agree with you, but the oven is still broken.", right: "I agree with you, but the oven is still broken.",
            why: {
              en: "agree is a verb in English, not an adjective: I agree, he agrees, I agreed.",
              ru: "agree в английском — глагол, а не прилагательное: I agree, he agrees, I agreed.",
              uz: "agree ingliz tilida fe’l, sifat emas: I agree, he agrees, I agreed.",
            },
          },
          {
            wrong: "They said me that the parcel had been sent.", right: "They told me that the parcel had been sent.",
            why: {
              en: "tell somebody something, but say something (to somebody). Never «say me».",
              ru: "tell somebody something, но say something (to somebody). Никогда «say me».",
              uz: "tell somebody something, lekin say something (to somebody). «say me» aslo bo‘lmaydi.",
            },
          },
          {
            wrong: "There is a problem with my order. Look into it!", right: "There's a problem with my order. Could you look into it, please?",
            why: {
              en: "An imperative sounds like an order to a servant. A Could you…? question gets much better service.",
              ru: "Повелительное наклонение звучит как приказ слуге. Вопрос Could you…? работает гораздо лучше.",
              uz: "Buyruq shakli xizmatkorga berilgan buyruqdek eshitiladi. Could you…? savoli ancha yaxshi natija beradi.",
            },
          },
          {
            wrong: "I waited the delivery for four hours.", right: "I waited for the delivery for four hours.",
            why: {
              en: "wait FOR somebody or something. Without for the sentence is not English.",
              ru: "wait FOR somebody or something. Без for предложение не по-английски.",
              uz: "wait FOR somebody or something. for siz gap inglizcha bo‘lmaydi.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which is the best way to start a complaint in a shop?",
          options: [
            "Excuse me, I'd like to make a complaint.",
            "Hey! This thing is broken!",
            "You sold me a bad product.",
            "Give me the manager now.",
          ], answer: 0,
          wrong: { 3: { en: "This is an order, not a request. Ask: Could I speak to the manager, please?", ru: "Это приказ, а не просьба. Спросите: Could I speak to the manager, please?", uz: "Bu iltimos emas, buyruq. So‘rang: Could I speak to the manager, please?" } },
          hint: { en: "Start softly, then explain.", ru: "Начните мягко, потом объясните.", uz: "Yumshoq boshlang, keyin tushuntiring." },
          why: { en: "A soft opening gets the assistant on your side before you describe the problem.", ru: "Мягкое начало располагает сотрудника к вам ещё до описания проблемы.", uz: "Yumshoq boshlanish muammoni aytishdan oldin xodimni o‘z tomoningizga og‘diradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e2", kind: "mc", instr: CHOOSE,
          prompt: "I'd like to make a ___ about the service in your restaurant.",
          options: ["complaint", "complain", "complaining", "complainer"], answer: 0,
          hint: { en: "After make we need a noun.", ru: "После make нужно существительное.", uz: "make dan keyin ot kerak." },
          why: { en: "make a complaint (noun) · complain about something (verb).", ru: "make a complaint (существительное) · complain about something (глагол).", uz: "make a complaint (ot) · complain about something (fe’l)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e3", kind: "fill",
          instr: { en: "Complete the softener with two words.", ru: "Дополните смягчающую фразу двумя словами.", uz: "Yumshatuvchi iborani ikki so‘z bilan to‘ldiring." },
          prompt: "I'm ___ there's a problem with my bill.",
          answer: ["afraid", "I'm afraid", "sorry but"],
          tr: { ru: "Боюсь, с моим счётом есть проблема.", uz: "Afsuski, hisobimda muammo bor." },
          hint: { en: "The phrase begins I'm a…", ru: "Фраза начинается с I'm a…", uz: "Ibora I'm a… bilan boshlanadi." },
          why: { en: "I'm afraid + bad news. It does not mean you are frightened.", ru: "I'm afraid + плохая новость. Это не значит «я боюсь».", uz: "I'm afraid + yomon xabar. Bu «qo‘rqaman» degani emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e4", kind: "fill",
          instr: { en: "Complete with one preposition.", ru: "Вставьте один предлог.", uz: "Bitta predlog qo‘ying." },
          prompt: "We waited ___ the engineer all morning, but nobody came.",
          answer: ["for"],
          tr: { ru: "Мы всё утро ждали мастера, но никто не пришёл.", uz: "Butun tong usta kutdik, lekin hech kim kelmadi." },
          hint: { en: "wait ___ somebody", ru: "wait ___ somebody", uz: "wait ___ somebody" },
          why: { en: "wait FOR somebody or something — the for is never dropped.", ru: "wait FOR somebody or something — предлог for не опускается.", uz: "wait FOR somebody or something — for hech qachon tushib qolmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e5", kind: "match",
          instr: { en: "Match each phrase with what it does in a complaint.", ru: "Соедините фразу с её ролью в жалобе.", uz: "Har bir iborani shikoyatdagi vazifasi bilan moslang." },
          pairs: [
            { en: "I'd like to make a complaint.", m: { en: "opening the complaint", ru: "начало жалобы", uz: "shikoyatning boshlanishi" } },
            { en: "There seems to be a mistake.", m: { en: "describing the problem gently", ru: "мягкое описание проблемы", uz: "muammoni yumshoq tushuntirish" } },
            { en: "I was told that the repair was free.", m: { en: "reporting a promise you were given", ru: "ссылка на данное вам обещание", uz: "sizga berilgan va’dani eslatish" } },
            { en: "Could you look into it, please?", m: { en: "asking for action", ru: "просьба о действии", uz: "harakat so‘rash" } },
            { en: "Could I speak to the manager?", m: { en: "escalating to someone higher", ru: "обращение к вышестоящему", uz: "yuqoriroq odamga murojaat" } },
          ],
          hint: { en: "Think about the order: open, describe, prove, ask, escalate.", ru: "Подумайте о порядке: начать, описать, доказать, попросить, обратиться выше.", uz: "Tartibni o‘ylang: boshlash, tushuntirish, isbotlash, so‘rash, yuqoriga murojaat." },
          why: { en: "A good complaint moves through these five steps in this order.", ru: "Хорошая жалоба проходит эти пять шагов именно в таком порядке.", uz: "Yaxshi shikoyat shu beshta bosqichdan aynan shu tartibda o‘tadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e6", kind: "mc", instr: CHOOSE,
          prompt: "The assistant offers you an engineer in five weeks. You are not happy. What do you say?",
          options: [
            "I'm afraid that's not good enough.",
            "You are a terrible company!",
            "That's wonderful, thank you.",
            "I don't care about your rules.",
          ], answer: 0,
          wrong: { 2: { en: "This accepts the offer — the opposite of what you want.", ru: "Так вы соглашаетесь с предложением — это обратное тому, что нужно.", uz: "Bu taklifni qabul qilish — kerakli narsaning teskarisi." } },
          hint: { en: "Firm but still polite.", ru: "Твёрдо, но всё ещё вежливо.", uz: "Qat’iy, lekin baribir xushmuomala." },
          why: { en: "I'm afraid that's not good enough refuses the offer without being rude.", ru: "I'm afraid that's not good enough отклоняет предложение, не переходя на грубость.", uz: "I'm afraid that's not good enough taklifni qo‘pollik qilmay rad etadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are polite enough for a formal complaint?",
          options: [
            "Could you check the order for me, please?",
            "Repair it today!",
            "I'd be grateful if you could sort this out this week.",
            "It's your fault, not mine.",
            "I'd like you to replace the faulty kettle.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Polite complaints use questions and I'd like / I'd be grateful.", ru: "Вежливые жалобы строятся на вопросах и I'd like / I'd be grateful.", uz: "Xushmuomala shikoyatlar savol va I'd like / I'd be grateful bilan tuziladi." },
          why: {
            en: "1, 3 and 5 are polite. 2 is an order; 4 blames the other person directly.",
            ru: "1, 3 и 5 вежливы. 2 — приказ; 4 прямо обвиняет собеседника.",
            uz: "1, 3 va 5 xushmuomala. 2 — buyruq; 4 suhbatdoshni to‘g‘ridan-to‘g‘ri ayblaydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e8", kind: "fill",
          instr: { en: "Complete the phrasal verb with one word.", ru: "Дополните фразовый глагол одним словом.", uz: "Frazeologik fe’lni bitta so‘z bilan to‘ldiring." },
          prompt: "Don't worry, madam. I'll look ___ it this afternoon and call you back.",
          answer: ["into"],
          tr: { ru: "Не волнуйтесь. Я разберусь с этим после обеда и перезвоню вам.", uz: "Xavotir olmang. Tushdan keyin buni tekshiraman va sizga qayta qo‘ng‘iroq qilaman." },
          hint: { en: "look ___ a problem = examine it", ru: "look ___ a problem — разобраться", uz: "look ___ a problem — tekshirib ko‘rmoq" },
          why: { en: "look into something = investigate it. look at = just see it.", ru: "look into something — изучить, разобраться. look at — просто посмотреть.", uz: "look into something — tekshirmoq. look at — shunchaki qaramoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e9", kind: "fix", instr: FIX,
          sentence: "I'd like to make a complain about the delivery.", at: 5, answer: ["complaint"],
          hint: { en: "After make you need a noun.", ru: "После make нужно существительное.", uz: "make dan keyin ot kerak." },
          why: { en: "make a complaint. The verb complain is used differently: complain about something.", ru: "make a complaint. Глагол complain используется иначе: complain about something.", uz: "make a complaint. complain fe’li boshqacha ishlatiladi: complain about something." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e10", kind: "fix", instr: FIX,
          sentence: "The shop assistant said me that the oven was under guarantee.", at: 3, answer: ["told"],
          hint: { en: "Which verb takes a person straight after it?", ru: "Какой глагол ставит человека сразу после себя?", uz: "Qaysi fe’ldan keyin darhol odam keladi?" },
          why: { en: "tell somebody something. With say we need to: said to me.", ru: "tell somebody something. С say нужно to: said to me.", uz: "tell somebody something. say bilan to kerak: said to me." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e11", kind: "fix", instr: FIX,
          sentence: "Please accept our apologies for the inconvenient.", at: 6, answer: ["inconvenience"],
          hint: { en: "After the we need a noun, not an adjective.", ru: "После the нужно существительное, а не прилагательное.", uz: "the dan keyin sifat emas, ot kerak." },
          why: { en: "inconvenience is the noun; inconvenient is the adjective (an inconvenient time).", ru: "inconvenience — существительное; inconvenient — прилагательное (an inconvenient time).", uz: "inconvenience — ot; inconvenient — sifat (an inconvenient time)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e12", kind: "order", instr: ORDER,
          words: ["I'd", "like", "to", "make", "a", "complaint", "about", "the", "delivery."],
          tr: { ru: "Я хотел бы подать жалобу по поводу доставки.", uz: "Yetkazib berish bo‘yicha shikoyat qilmoqchiman." },
          hint: { en: "I'd like + to + verb.", ru: "I'd like + to + глагол.", uz: "I'd like + to + fe’l." },
          why: { en: "make a complaint ABOUT something.", ru: "make a complaint ABOUT something.", uz: "make a complaint ABOUT something." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e13", kind: "order", instr: ORDER,
          words: ["There", "seems", "to", "be", "a", "mistake", "in", "my", "bill."],
          tr: { ru: "Кажется, в моём счёте ошибка.", uz: "Hisobimda xatolik bordek." },
          hint: { en: "There seems to be + noun.", ru: "There seems to be + существительное.", uz: "There seems to be + ot." },
          why: { en: "There seems to be… is softer than There is a mistake.", ru: "There seems to be… мягче, чем There is a mistake.", uz: "There seems to be… — There is a mistake dan yumshoqroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e14", kind: "listen", instr: LISTEN,
          say: "Good afternoon. I am calling about a sofa I ordered in March. I was told it would arrive in two weeks, but it is now the middle of May.",
          prompt: "What is the customer complaining about?",
          options: ["A long delay", "A high price", "A rude assistant", "A wrong colour"], answer: 0,
          wrong: { 1: { en: "The price is not mentioned: the problem is the date.", ru: "О цене речи нет: проблема в сроках.", uz: "Narx haqida gapirilmadi: muammo muddatda." } },
          hint: { en: "Compare March and May.", ru: "Сравните март и май.", uz: "Mart va mayni solishtiring." },
          why: { en: "Two weeks were promised, but two months have passed — that is a delay.", ru: "Обещали две недели, а прошло два месяца — это задержка.", uz: "Ikki hafta va’da qilingan, ammo ikki oy o‘tdi — bu kechikish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e15", kind: "listen", instr: LISTEN,
          say: "I am afraid that is not good enough. I have already phoned twice this week. Could I speak to the manager, please?",
          prompt: "What is the speaker doing?",
          options: [
            "Asking for someone with more authority",
            "Apologising for the mistake",
            "Agreeing with the assistant",
            "Cancelling the order",
          ], answer: 0,
          hint: { en: "Listen to the last question.", ru: "Слушайте последний вопрос.", uz: "Oxirgi savolga quloq soling." },
          why: { en: "Could I speak to the manager? = escalating the complaint to a higher person.", ru: "Could I speak to the manager? — обращение к вышестоящему сотруднику.", uz: "Could I speak to the manager? — shikoyatni yuqoriroq xodimga ko‘tarish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-f-e16", kind: "dict", instr: DICT,
          say: "Could you look into it and call me back today?",
          answer: ["Could you look into it and call me back today?"],
          hint: { en: "Nine words. It is a question, so finish with a question mark.", ru: "Девять слов. Это вопрос, поэтому в конце вопросительный знак.", uz: "To‘qqizta so‘z. Bu savol, shuning uchun oxirida so‘roq belgisi." },
          why: { en: "look into it = investigate; call me back = phone again later.", ru: "look into it — разобраться; call me back — перезвонить.", uz: "look into it — tekshirmoq; call me back — qayta qo‘ng‘iroq qilmoq." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: you are the customer. You bought a phone two weeks ago and the screen has stopped working. Read the customer's lines aloud — polite at first, then firm.",
          ru: "Ролевая игра: вы — покупатель. Две недели назад вы купили телефон, и у него перестал работать экран. Прочитайте реплики покупателя вслух — сначала вежливо, затем твёрдо.",
          uz: "Rolli o‘yin: siz xaridorsiz. Ikki hafta oldin telefon sotib olgansiz va uning ekrani ishlamay qoldi. Xaridorning gaplarini ovoz chiqarib o‘qing — avval xushmuomala, keyin qat’iy.",
        },
        lines: [
          { who: "Customer", voice: "m", text: "Excuse me, I'd like to make a complaint about a phone I bought here two weeks ago.", tr: { ru: "Извините, я хотел бы подать жалобу на телефон, купленный здесь две недели назад.", uz: "Kechirasiz, ikki hafta oldin shu yerdan olgan telefonim haqida shikoyat qilmoqchiman." } },
          { who: "Assistant", voice: "f", text: "I see. What exactly is the problem?", tr: { ru: "Понятно. В чём именно проблема?", uz: "Tushunarli. Aniq muammo nimada?" } },
          { who: "Customer", voice: "m", text: "I'm afraid there's a problem with the screen. It goes black after a few minutes. Here's the receipt.", tr: { ru: "Боюсь, проблема с экраном. Через несколько минут он гаснет. Вот чек.", uz: "Afsuski, ekranda muammo bor. Bir necha daqiqadan keyin o‘chib qoladi. Mana chek." } },
          { who: "Assistant", voice: "f", text: "We can send it for repair. It usually takes about a month.", tr: { ru: "Мы можем отправить его в ремонт. Обычно это занимает около месяца.", uz: "Uni ta’mirga yuborishimiz mumkin. Odatda bir oycha vaqt oladi." } },
          { who: "Customer", voice: "m", text: "I'm afraid that's not good enough. The phone is two weeks old, and I was told it had a one-year guarantee. I'd like a replacement, please.", tr: { ru: "Боюсь, это меня не устраивает. Телефону две недели, и мне сказали, что на него год гарантии. Я хотел бы замену.", uz: "Afsuski, bu meni qoniqtirmaydi. Telefon ikki haftalik, menga esa bir yillik kafolati bor deyilgan edi. Almashtirib berishingizni so‘rayman." } },
          { who: "Assistant", voice: "f", text: "I'm not sure I can do that.", tr: { ru: "Не уверена, что могу это сделать.", uz: "Buni qila olishimga ishonchim yo‘q." } },
          { who: "Customer", voice: "m", text: "Then could I speak to the manager, please? I'd be grateful if we could sort this out today.", tr: { ru: "Тогда можно поговорить с менеджером? Буду признателен, если мы решим это сегодня.", uz: "Unda menejer bilan gaplashsam bo‘ladimi? Agar buni bugun hal qilsak, minnatdor bo‘lardim." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write a message to a friend about a complaint you made (110–140 words). Say what you bought and where, what went wrong, exactly what you said to the shop, how the staff answered, and whether you had to ask for the manager.",
          ru: "Напишите другу сообщение о жалобе, которую вы подавали (110–140 слов). Расскажите, что и где купили, что пошло не так, что именно вы сказали в магазине, как ответил персонал и пришлось ли просить менеджера.",
          uz: "Do‘stingizga qilgan shikoyatingiz haqida xabar yozing (110–140 so‘z). Nimani qayerdan olganingiz, nima noto‘g‘ri bo‘lgani, do‘konda aynan nima deganingiz, xodimlar qanday javob bergani va menejerni so‘rashga to‘g‘ri keldimi — shularni yozing.",
        },
        tips: [
          { en: "Quote your own polite phrases: “I'm afraid there's a problem with…”, “Could you look into it?”", ru: "Процитируйте свои вежливые фразы: «I'm afraid there's a problem with…», «Could you look into it?»", uz: "O‘zingizning xushmuomala iboralaringizni keltiring: «I'm afraid there's a problem with…», «Could you look into it?»" },
          { en: "Use reported speech for what the staff said: They told me that…, The manager said he would…", ru: "Используйте косвенную речь для слов персонала: They told me that…, The manager said he would…", uz: "Xodimlarning gaplarini bilvosita nutqda bering: They told me that…, The manager said he would…" },
          { en: "Finish by saying whether you were happy with the result.", ru: "Закончите тем, довольны ли вы результатом.", uz: "Natijadan mamnun bo‘lgan-bo‘lmaganingiz bilan yakunlang." },
        ],
        model: "You will not believe what happened with my new headphones. I bought them in a big shop in the centre of Tashkent, and after five days the left one stopped working completely.\n\nI went back with the receipt and said, “Excuse me, I'd like to make a complaint. I'm afraid there's a problem with these headphones.” The assistant told me that they could send them for repair, but it would take six weeks. I said that was not good enough, because they were almost new, and I asked him to look into it again.\n\nIn the end I had to ask for the manager. She apologised for the inconvenience and gave me a replacement the same afternoon. I was polite the whole time, and I think that is why it worked.",
        modelTr: {
          ru: "Ты не поверишь, что случилось с моими новыми наушниками. Я купил их в большом магазине в центре Ташкента, и через пять дней левый совсем перестал работать. Я вернулся с чеком и сказал: «Извините, я хотел бы подать жалобу. Боюсь, с этими наушниками проблема». Продавец сказал, что их могут отправить в ремонт, но это займёт шесть недель. Я ответил, что это меня не устраивает, ведь они почти новые, и попросил его разобраться ещё раз. В итоге пришлось просить менеджера. Она извинилась за неудобства и в тот же день выдала мне замену. Я всё время был вежлив, и думаю, именно поэтому всё получилось.",
          uz: "Yangi quloqchinim bilan nima bo‘lganiga ishonmaysan. Uni Toshkent markazidagi katta do‘kondan sotib oldim va besh kundan keyin chapi butunlay ishlamay qoldi. Chek bilan qaytib borib: «Kechirasiz, shikoyat qilmoqchiman. Afsuski, bu quloqchinda muammo bor», dedim. Sotuvchi uni ta’mirga yuborish mumkinligini, lekin olti hafta ketishini aytdi. Men bu meni qoniqtirmasligini, chunki ular deyarli yangi ekanini aytdim va yana bir bor tekshirib ko‘rishini so‘radim. Oxir-oqibat menejerni chaqirishga to‘g‘ri keldi. U noqulaylik uchun uzr so‘radi va o‘sha kuni tushdan keyin almashtirib berdi. Men butun vaqt davomida xushmuomala bo‘ldim va menimcha, shuning uchun natija chiqdi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-complaint-f-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is the politest way to ask for action?",
        options: [
          "Could you look into it, please?",
          "Look into it.",
          "You have to look into it.",
          "Why don't you do your job?",
        ], answer: 0,
        hint: { en: "A question with could is the softest.", ru: "Самый мягкий вариант — вопрос с could.", uz: "Could bilan tuzilgan savol eng yumshog‘i." },
        why: { en: "Could you…, please? is a polite request; the others are orders or criticism.", ru: "Could you…, please? — вежливая просьба; остальные — приказы или критика.", uz: "Could you…, please? — xushmuomala iltimos; qolganlari buyruq yoki tanqid." },
      },
      {
        id: "b1-complaint-f-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "The manager apologised for the ___ and promised a replacement.",
        answer: ["inconvenience", "delay"],
        tr: { ru: "Менеджер извинился за неудобства и пообещал замену.", uz: "Menejer noqulaylik uchun uzr so‘radi va almashtirib berishga va’da berdi." },
        hint: { en: "A long formal word meaning “trouble we caused you”.", ru: "Длинное официальное слово со значением «доставленные неудобства».", uz: "«Keltirgan noqulayligimiz» ma’nosidagi uzun rasmiy so‘z." },
        why: { en: "We apologise for any inconvenience is the standard business phrase.", ru: "We apologise for any inconvenience — стандартная деловая фраза.", uz: "We apologise for any inconvenience — standart ish iborasi." },
      },
      {
        id: "b1-complaint-f-q3", kind: "fix", instr: FIX,
        sentence: "The assistant said me that the engineer was busy.", at: 2, answer: ["told"],
        hint: { en: "say or tell before a person?", ru: "say или tell перед человеком?", uz: "Odam oldidan say yoki tell?" },
        why: { en: "tell + person: told me. say needs to: said to me.", ru: "tell + человек: told me. После say нужно to: said to me.", uz: "tell + odam: told me. say bilan to kerak: said to me." },
      },
      {
        id: "b1-complaint-f-q4", kind: "order", instr: ORDER_Q,
        words: ["Could", "I", "speak", "to", "the", "manager?"],
        tr: { ru: "Можно поговорить с менеджером?", uz: "Menejer bilan gaplashsam bo‘ladimi?" },
        hint: { en: "Could + I + verb…?", ru: "Could + I + глагол…?", uz: "Could + I + fe’l…?" },
        why: { en: "speak TO somebody. This is the standard way to escalate a complaint.", ru: "speak TO somebody. Это стандартный способ обратиться выше.", uz: "speak TO somebody. Bu shikoyatni yuqoriga ko‘tarishning standart usuli." },
      },
      {
        id: "b1-complaint-f-q5", kind: "mc", instr: CHOOSE,
        prompt: "They charged me twice for the same meal. They ___ me.",
        options: ["overcharged", "refunded", "apologised", "replaced"], answer: 0,
        hint: { en: "They took too much money.", ru: "С вас взяли слишком много денег.", uz: "Sizdan ortiqcha pul olishdi." },
        why: { en: "overcharge somebody = make them pay more than the correct price.", ru: "overcharge somebody — взять с кого-то больше правильной цены.", uz: "overcharge somebody — kimdandir to‘g‘ri narxdan ko‘proq pul olmoq." },
      },
    ],
  },
  {
    id: "b1-complaint-write", level: "b1", unit: "b1-u16", title: "Writing: a letter of complaint",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write a formal letter of complaint of 130–160 words: Dear Sir or Madam, your reason for writing, what happened in the right order, what you want the company to do, and Yours faithfully — all in formal English with no contractions.",
      ru: "Вы научитесь писать официальное письмо-жалобу на 130–160 слов: Dear Sir or Madam, причина обращения, события по порядку, чего вы хотите от компании, и Yours faithfully — всё официальным английским, без сокращений.",
      uz: "Siz 130–160 so‘zlik rasmiy shikoyat xatini yozishni o‘rganasiz: Dear Sir or Madam, murojaat sababi, voqealar tartib bilan, kompaniyadan nima kutayotganingiz va Yours faithfully — barchasi rasmiy ingliz tilida, qisqartmalarsiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The five parts of a letter of complaint", ru: "Пять частей письма-жалобы", uz: "Shikoyat xatining besh qismi" },
        body: {
          en: "A formal letter of complaint always has the same five parts, and examiners look for all of them. 1) The greeting: Dear Sir or Madam if you do not know the name, Dear Mr Karimov / Dear Ms Petrova if you do. 2) The reason for writing, in the very first sentence: I am writing to complain about a washing machine which I purchased from your shop on 3 March. Give the date, the product and an order or reference number. 3) What happened, in the order it happened, usually in two short paragraphs: first the problem, then what you already did about it (I telephoned your office twice…). 4) What you want: a refund, a replacement, a repair or an apology, with a time limit (within ten days). 5) The ending: I look forward to hearing from you, then Yours faithfully if you began Dear Sir or Madam, or Yours sincerely if you used a name.",
          ru: "В официальном письме-жалобе всегда пять частей, и проверяющий ищет их все. 1) Приветствие: Dear Sir or Madam, если имя неизвестно, Dear Mr Karimov / Dear Ms Petrova, если известно. 2) Причина письма в самом первом предложении: I am writing to complain about a washing machine which I purchased from your shop on 3 March. Укажите дату, товар и номер заказа. 3) Что произошло — в хронологическом порядке, обычно двумя короткими абзацами: сначала проблема, затем что вы уже предприняли (I telephoned your office twice…). 4) Чего вы хотите: возврат денег, замену, ремонт или извинения, со сроком (within ten days). 5) Концовка: I look forward to hearing from you, затем Yours faithfully, если начинали с Dear Sir or Madam, или Yours sincerely, если обращались по имени.",
          uz: "Rasmiy shikoyat xatida doim besh qism bo‘ladi va tekshiruvchi ularning barchasini qidiradi. 1) Murojaat: ism noma’lum bo‘lsa Dear Sir or Madam, ma’lum bo‘lsa Dear Mr Karimov / Dear Ms Petrova. 2) Yozish sababi eng birinchi gapda: I am writing to complain about a washing machine which I purchased from your shop on 3 March. Sana, mahsulot va buyurtma raqamini keltiring. 3) Nima bo‘lgani — sodir bo‘lgan tartibda, odatda ikkita qisqa xatboshida: avval muammo, keyin siz allaqachon qilgan ishlaringiz (I telephoned your office twice…). 4) Nima istayotganingiz: pulni qaytarish, almashtirish, ta’mirlash yoki uzr, muddati bilan (within ten days). 5) Yakun: I look forward to hearing from you, keyin Dear Sir or Madam bilan boshlagan bo‘lsangiz Yours faithfully, ism ishlatgan bo‘lsangiz Yours sincerely.",
        },
        rules: [
          {
            en: "Dear Sir or Madam → Yours faithfully · Dear Mr Karimov → Yours sincerely (remember: no name = faithfully).",
            ru: "Dear Sir or Madam → Yours faithfully · Dear Mr Karimov → Yours sincerely (запомните: нет имени — faithfully).",
            uz: "Dear Sir or Madam → Yours faithfully · Dear Mr Karimov → Yours sincerely (eslang: ism yo‘q — faithfully).",
          },
          {
            en: "First sentence: I am writing to complain about… · I am writing with regard to an order I placed on…",
            ru: "Первое предложение: I am writing to complain about… · I am writing with regard to an order I placed on…",
            uz: "Birinchi gap: I am writing to complain about… · I am writing with regard to an order I placed on…",
          },
          {
            en: "What you want: I would be grateful if you could replace it. · I would like a full refund. · I expect a reply within ten days.",
            ru: "Чего вы хотите: I would be grateful if you could replace it. · I would like a full refund. · I expect a reply within ten days.",
            uz: "Nima istaysiz: I would be grateful if you could replace it. · I would like a full refund. · I expect a reply within ten days.",
          },
          {
            en: "Ending: I look forward to hearing from you. (to + -ing, never «to hear»)",
            ru: "Концовка: I look forward to hearing from you. (to + -ing, никогда «to hear»)",
            uz: "Yakun: I look forward to hearing from you. (to + -ing, hech qachon «to hear» emas)",
          },
        ],
        pattern: "Dear Sir or Madam → reason → what happened → what you want → Yours faithfully",
      },
      {
        t: "explain",
        head: { en: "Formal register: no contractions, no slang", ru: "Официальный стиль: без сокращений и сленга", uz: "Rasmiy uslub: qisqartmasiz va jargon so‘zlarsiz" },
        body: {
          en: "In a formal letter, write full forms: I am (not I'm), do not (not don't), it is (not it's), I have not received (not I haven't got). Choose longer, neutral words instead of everyday ones: purchase instead of buy, receive instead of get, request instead of ask for, resolve instead of sort out, dissatisfied instead of not happy, extremely instead of really. Keep your feelings under control: write I am extremely dissatisfied with the service, not I am furious or This is a terrible shop! Also avoid exclamation marks, question tags and friendly openings like Hi or How are you? A calm, exact letter is far more likely to get your money back than an angry one.",
          ru: "В официальном письме пишите полные формы: I am (не I'm), do not (не don't), it is (не it's), I have not received (не I haven't got). Выбирайте более длинные нейтральные слова вместо разговорных: purchase вместо buy, receive вместо get, request вместо ask for, resolve вместо sort out, dissatisfied вместо not happy, extremely вместо really. Держите эмоции под контролем: пишите I am extremely dissatisfied with the service, а не I am furious или This is a terrible shop! Избегайте также восклицательных знаков, разделительных вопросов и дружеских приветствий вроде Hi или How are you? Спокойное и точное письмо вернёт вам деньги гораздо вероятнее, чем злое.",
          uz: "Rasmiy xatda to‘liq shakllarni yozing: I am (I'm emas), do not (don't emas), it is (it's emas), I have not received (I haven't got emas). Kundalik so‘zlar o‘rniga uzunroq, betaraf so‘zlarni tanlang: buy o‘rniga purchase, get o‘rniga receive, ask for o‘rniga request, sort out o‘rniga resolve, not happy o‘rniga dissatisfied, really o‘rniga extremely. Hissiyotni jilovlang: I am furious yoki This is a terrible shop! emas, I am extremely dissatisfied with the service deb yozing. Shuningdek undov belgilari, so‘roq qo‘shimchalari va Hi yoki How are you? kabi samimiy murojaatlardan voz keching. Xotirjam va aniq xat jahldor xatga qaraganda pulingizni ancha ko‘proq ehtimol bilan qaytaradi.",
        },
        rules: [
          {
            en: "buy → purchase · get → receive · ask for → request · sort out → resolve · not happy → dissatisfied",
            ru: "buy → purchase · get → receive · ask for → request · sort out → resolve · not happy → dissatisfied",
            uz: "buy → purchase · get → receive · ask for → request · sort out → resolve · not happy → dissatisfied",
          },
          {
            en: "I'm → I am · don't → do not · haven't → have not · it's → it is · won't → will not",
            ru: "I'm → I am · don't → do not · haven't → have not · it's → it is · won't → will not",
            uz: "I'm → I am · don't → do not · haven't → have not · it's → it is · won't → will not",
          },
          {
            en: "Useful formal links: Furthermore, … · However, … · Unfortunately, … · I would therefore be grateful if…",
            ru: "Полезные официальные связки: Furthermore, … (Более того) · However, … · Unfortunately, … · I would therefore be grateful if…",
            uz: "Foydali rasmiy bog‘lovchilar: Furthermore, … (Bundan tashqari) · However, … · Unfortunately, … · I would therefore be grateful if…",
          },
          {
            en: "Not in a formal letter: Hi there! · This is awful!!! · Call me ASAP · Thanks a lot, Aziz",
            ru: "Не для официального письма: Hi there! · This is awful!!! · Call me ASAP · Thanks a lot, Aziz",
            uz: "Rasmiy xatga mos emas: Hi there! · This is awful!!! · Call me ASAP · Thanks a lot, Aziz",
          },
        ],
        pattern: "full forms + neutral words + calm tone",
      },
      {
        t: "examples",
        items: [
          { en: "I am writing to complain about a washing machine which I purchased from your shop on 3 March.", tr: { ru: "Пишу, чтобы пожаловаться на стиральную машину, которую я купила в вашем магазине 3 марта.", uz: "3-mart kuni do‘koningizdan sotib olgan kir yuvish mashinasi haqida shikoyat qilish uchun yozyapman." }, hl: "I am writing to complain about" },
          {
            en: "The order number is 4521 and I enclose a copy of the receipt.", tr: { ru: "Номер заказа — 4521, прилагаю копию чека.", uz: "Buyurtma raqami 4521 va chek nusxasini ilova qilaman." }, hl: "I enclose",
            note: {
              en: "enclose = put another paper in the same envelope. In an email people write I attach.",
              ru: "enclose — вложить другой документ в тот же конверт. В письме по электронной почте пишут I attach.",
              uz: "enclose — boshqa hujjatni shu konvertga solmoq. Elektron xatda I attach deb yoziladi.",
            },
          },
          { en: "The machine was delivered ten days later than the date you promised.", tr: { ru: "Машину доставили на десять дней позже обещанной даты.", uz: "Mashina siz va’da qilgan sanadan o‘n kun kech yetkazildi." }, hl: "was delivered" },
          { en: "Unfortunately, water began to leak from the back of the machine the next morning.", tr: { ru: "К сожалению, на следующее утро из задней части машины начала течь вода.", uz: "Afsuski, ertasi kuni ertalab mashinaning orqasidan suv oqa boshladi." }, hl: "Unfortunately," },
          { en: "I telephoned your customer service department on 12 March and again on 15 March.", tr: { ru: "Я звонила в вашу службу поддержки 12 марта и ещё раз 15 марта.", uz: "12-mart va yana 15-mart kuni mijozlarga xizmat bo‘limingizga qo‘ng‘iroq qildim." }, hl: "I telephoned" },
          {
            en: "On both occasions I was told that an engineer would visit within two days.", tr: { ru: "Оба раза мне сказали, что мастер приедет в течение двух дней.", uz: "Ikkala safar ham menga usta ikki kun ichida keladi deyishdi." }, hl: "I was told that",
            note: {
              en: "The passive (I was told, I was promised) sounds formal and does not blame one person.",
              ru: "Пассив (I was told, I was promised) звучит официально и не обвиняет конкретного человека.",
              uz: "Majhul nisbat (I was told, I was promised) rasmiy eshitiladi va aniq bir odamni ayblamaydi.",
            },
          },
          { en: "However, nobody has visited and nobody has contacted me.", tr: { ru: "Однако никто не приехал и никто со мной не связался.", uz: "Biroq hech kim kelmadi va hech kim men bilan bog‘lanmadi." }, hl: "However," },
          { en: "I am extremely dissatisfied with the service I have received.", tr: { ru: "Я крайне недовольна обслуживанием, которое получила.", uz: "Men ko‘rsatilgan xizmatdan nihoyatda norozi." }, hl: "extremely dissatisfied" },
          { en: "I would therefore be grateful if you could replace the machine or refund the full price.", tr: { ru: "Поэтому буду признательна, если вы замените машину или вернёте полную стоимость.", uz: "Shu sababli mashinani almashtirsangiz yoki to‘liq pulni qaytarsangiz, minnatdor bo‘lardim." }, hl: "I would therefore be grateful if" },
          { en: "I expect a reply within ten working days.", tr: { ru: "Жду ответа в течение десяти рабочих дней.", uz: "O‘n ish kuni ichida javob kutaman." }, hl: "within ten working days" },
          {
            en: "I look forward to hearing from you.", tr: { ru: "С нетерпением жду вашего ответа.", uz: "Javobingizni kutaman." }, hl: "look forward to hearing",
            note: {
              en: "look forward TO is followed by -ing, because to is a preposition here: to hearing, to receiving.",
              ru: "После look forward TO идёт -ing, потому что здесь to — предлог: to hearing, to receiving.",
              uz: "look forward TO dan keyin -ing keladi, chunki bu yerda to — predlog: to hearing, to receiving.",
            },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "purchase", ipa: "/ˈpɜː.tʃəs/", pos: "verb / noun",
            def: { en: "to buy something (formal); the thing you bought", ru: "покупать (официально); покупка", uz: "sotib olmoq (rasmiy); xarid" },
            tr: { ru: "приобретать", uz: "sotib olmoq" },
            ex: "I purchased the printer online on 5 April.", exTr: { ru: "Я приобрёл принтер в интернете 5 апреля.", uz: "Printerni 5-aprel kuni internetdan sotib oldim." },
          },
          {
            w: "enclose", ipa: "/ɪnˈkləʊz/", pos: "verb",
            def: { en: "to put a document in the same envelope as your letter", ru: "вложить документ в тот же конверт, что и письмо", uz: "hujjatni xat bilan bir konvertga solmoq" },
            tr: { ru: "прилагать", uz: "ilova qilmoq" },
            ex: "I enclose a copy of the delivery note.", exTr: { ru: "Прилагаю копию накладной.", uz: "Yetkazib berish hujjati nusxasini ilova qilaman." },
          },
          {
            w: "dissatisfied", ipa: "/dɪsˈsæt.ɪs.faɪd/", pos: "adjective",
            def: { en: "not happy with something, especially a service (formal)", ru: "недовольный чем-то, особенно услугой (официально)", uz: "biror narsadan, ayniqsa xizmatdan norozi (rasmiy)" },
            tr: { ru: "недовольный", uz: "norozi" },
            ex: "We are dissatisfied with the quality of the work.", exTr: { ru: "Мы недовольны качеством работы.", uz: "Biz ishning sifatidan norozimiz." },
          },
          {
            w: "resolve", ipa: "/rɪˈzɒlv/", pos: "verb",
            def: { en: "to solve a problem or end a disagreement (formal)", ru: "решить проблему, уладить разногласие (официально)", uz: "muammoni hal qilmoq, kelishmovchilikka yechim topmoq (rasmiy)" },
            tr: { ru: "разрешить", uz: "hal qilmoq" },
            ex: "I hope we can resolve this matter quickly.", exTr: { ru: "Надеюсь, мы сможем быстро решить этот вопрос.", uz: "Umid qilamanki, bu masalani tez hal qila olamiz." },
          },
          {
            w: "prompt", ipa: "/prɒmpt/", pos: "adjective",
            def: { en: "done quickly and without delay", ru: "быстрый, без задержек; незамедлительный", uz: "tez va kechikmasdan qilingan" },
            tr: { ru: "незамедлительный", uz: "tezkor" },
            ex: "Thank you for your prompt reply.", exTr: { ru: "Благодарю за быстрый ответ.", uz: "Tezkor javobingiz uchun rahmat." },
          },
          {
            w: "request", ipa: "/rɪˈkwest/", pos: "verb / noun",
            def: { en: "to ask for something politely and formally", ru: "вежливо и официально просить о чём-то", uz: "biror narsani xushmuomala va rasmiy so‘ramoq" },
            tr: { ru: "просить, запрос", uz: "so‘ramoq, so‘rov" },
            ex: "I request a full refund of the purchase price.", exTr: { ru: "Я прошу полностью вернуть стоимость покупки.", uz: "Xarid narxini to‘liq qaytarishni so‘rayman." },
          },
          {
            w: "acceptable", ipa: "/əkˈsep.tə.bəl/", pos: "adjective",
            def: { en: "good enough; something you can agree to", ru: "приемлемый, достаточно хороший, с чем можно согласиться", uz: "maqbul, yetarli darajada yaxshi, rozi bo‘lsa bo‘ladigan" },
            tr: { ru: "приемлемый", uz: "maqbul" },
            ex: "A delay of six weeks is simply not acceptable.", exTr: { ru: "Задержка в шесть недель просто неприемлема.", uz: "Olti haftalik kechikish mutlaqo maqbul emas." },
          },
          {
            w: "compensation", ipa: "/ˌkɒm.penˈseɪ.ʃən/", pos: "noun",
            def: { en: "money paid to you because you lost something or suffered a problem", ru: "деньги, выплачиваемые за потерю или причинённые неудобства; компенсация", uz: "yo‘qotish yoki ko‘rgan noqulaylik uchun to‘lanadigan pul; tovon" },
            tr: { ru: "компенсация", uz: "tovon" },
            ex: "The airline paid compensation for the lost suitcase.", exTr: { ru: "Авиакомпания выплатила компенсацию за потерянный чемодан.", uz: "Aviakompaniya yo‘qolgan chamadon uchun tovon to‘ladi." },
          },
          {
            w: "reference number", ipa: "/ˈref.rəns ˌnʌm.bər/", pos: "noun",
            def: { en: "the number a company gives an order so it can find it", ru: "номер, который компания присваивает заказу, чтобы его найти", uz: "kompaniya buyurtmani topa olishi uchun beradigan raqam" },
            tr: { ru: "номер заказа", uz: "buyurtma raqami" },
            ex: "The reference number of my order is BK-4521.", exTr: { ru: "Номер моего заказа — BK-4521.", uz: "Buyurtmamning raqami BK-4521." },
          },
          {
            w: "state", ipa: "/steɪt/", pos: "verb",
            def: { en: "to say or write something clearly and officially", ru: "чётко и официально сказать или написать", uz: "aniq va rasmiy aytmoq yoki yozmoq" },
            tr: { ru: "заявить, указать", uz: "bayon qilmoq" },
            ex: "Your website states that delivery takes three days.", exTr: { ru: "На вашем сайте указано, что доставка занимает три дня.", uz: "Veb-saytingizda yetkazib berish uch kun olishi yozilgan." },
          },
          {
            w: "look forward to", ipa: "/ˌlʊk ˈfɔː.wəd tuː/", pos: "phrase",
            def: { en: "to wait for something with pleasure or expectation; followed by -ing", ru: "ждать чего-то с интересом; после фразы идёт -ing", uz: "biror narsani intiqlik bilan kutmoq; iboradan keyin -ing keladi" },
            tr: { ru: "ждать с нетерпением", uz: "intiqlik bilan kutmoq" },
            ex: "I look forward to receiving your reply.", exTr: { ru: "Жду вашего ответа.", uz: "Javobingizni olishni kutaman." },
          },
          {
            w: "Yours faithfully", ipa: "/ˌjɔːz ˈfeɪθ.fəl.i/", pos: "phrase",
            def: { en: "the formal ending used when the letter begins Dear Sir or Madam", ru: "официальная концовка письма, начатого с Dear Sir or Madam", uz: "Dear Sir or Madam bilan boshlangan xatning rasmiy yakuni" },
            tr: { ru: "с уважением", uz: "hurmat bilan" },
            ex: "Yours faithfully, Olga Petrova.", exTr: { ru: "С уважением, Ольга Петрова.", uz: "Hurmat bilan, Olga Petrova." },
          },
        ],
      },
      {
        t: "reading",
        title: "Model letter: a washing machine that leaks",
        text: "Dear Sir or Madam,\n\nI am writing to complain about a washing machine which I purchased from your Chilanzar branch on 3 March. The reference number of the order is BK-4521, and I enclose a copy of the receipt.\n\nThe machine was delivered ten days later than the date your assistant promised. When it finally arrived, the engineer connected it and left immediately. The following morning we discovered that water was leaking from the back of the machine onto the kitchen floor.\n\nI telephoned your customer service department on 12 March and again on 15 March. On both occasions I was told that an engineer would visit within forty-eight hours. However, nobody has visited and nobody has contacted me. Three weeks later the machine is still unusable.\n\nI have shopped at your store for many years, and I am extremely dissatisfied with this level of service. A delay of three weeks is not acceptable for a new product which is still under guarantee.\n\nI would therefore be grateful if you could either replace the machine or refund the full purchase price within ten working days. I look forward to hearing from you.\n\nYours faithfully,\n\nOlga Petrova",
        note: {
          en: "Notice the five parts, the full forms (I am, do not, nobody has) and the calm tone. The writer never says who is to blame — she says what happened and what she wants.",
          ru: "Обратите внимание на пять частей, полные формы (I am, do not, nobody has) и спокойный тон. Автор ни разу не ищет виноватого — она говорит, что произошло и чего она хочет.",
          uz: "Besh qismga, to‘liq shakllarga (I am, do not, nobody has) va xotirjam ohangga e’tibor bering. Muallif hech kimni ayblamaydi — u nima bo‘lganini va nima istayotganini aytadi.",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I'm writing to complain about the fridge. It's still broken and I haven't got a reply.", right: "I am writing to complain about the fridge. It is still broken and I have not received a reply.",
            why: {
              en: "A formal letter uses full forms, not contractions, and receive instead of get.",
              ru: "В официальном письме используются полные формы, а не сокращения, и receive вместо get.",
              uz: "Rasmiy xatda qisqartma emas, to‘liq shakllar va get o‘rniga receive ishlatiladi.",
            },
          },
          {
            wrong: "Dear Sir or Madam, … Yours sincerely, Timur Rashidov", right: "Dear Sir or Madam, … Yours faithfully, Timur Rashidov",
            why: {
              en: "No name in the greeting means Yours faithfully. Yours sincerely goes with Dear Mr / Ms + name.",
              ru: "Если в приветствии нет имени — Yours faithfully. Yours sincerely идёт с Dear Mr / Ms + имя.",
              uz: "Murojaatda ism bo‘lmasa — Yours faithfully. Yours sincerely esa Dear Mr / Ms + ism bilan keladi.",
            },
          },
          {
            wrong: "I am writing for complain about your service.", right: "I am writing to complain about your service.",
            why: {
              en: "Purpose is expressed with to + verb. For is followed by a noun: for an explanation.",
              ru: "Цель выражается через to + глагол. После for идёт существительное: for an explanation.",
              uz: "Maqsad to + fe’l orqali ifodalanadi. For dan keyin ot keladi: for an explanation.",
            },
          },
          {
            wrong: "I am waiting your answer.", right: "I look forward to hearing from you.",
            why: {
              en: "«Waiting your answer» is not English. The standard closing line is I look forward to hearing from you (to + -ing).",
              ru: "«Waiting your answer» — не по-английски. Стандартная заключительная фраза: I look forward to hearing from you (to + -ing).",
              uz: "«Waiting your answer» inglizcha emas. Standart yakuniy ibora: I look forward to hearing from you (to + -ing).",
            },
          },
          {
            wrong: "I wrote you last week about this problem.", right: "I wrote to you last week about this problem.",
            why: {
              en: "In British English we write TO somebody. Also prefer the Present Perfect for recent action with a result: I have written to you twice.",
              ru: "В британском английском write TO somebody. Для недавнего действия с результатом лучше Present Perfect: I have written to you twice.",
              uz: "Britaniya inglizchasida write TO somebody. Natijasi bor yaqin harakat uchun Present Perfect afzal: I have written to you twice.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e1", kind: "mc", instr: CHOOSE,
          prompt: "In the model letter, what is the writer's main problem?",
          options: [
            "The machine leaks and nobody has come to repair it.",
            "The machine was the wrong colour.",
            "The shop charged her twice.",
            "The engineer broke her kitchen floor.",
          ], answer: 0,
          wrong: { 3: { en: "The water damaged the floor, but the engineer did not break it.", ru: "Вода попала на пол, но мастер его не ломал.", uz: "Suv polga tushdi, lekin usta uni buzmagan." } },
          hint: { en: "Read the second and third paragraphs again.", ru: "Перечитайте второй и третий абзацы.", uz: "Ikkinchi va uchinchi xatboshini qayta o‘qing." },
          why: { en: "The water leak plus three weeks of silence from the company is the complaint.", ru: "Жалоба — течь воды плюс три недели молчания компании.", uz: "Shikoyat — suv oqishi va kompaniyaning uch haftalik sukuti." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "What does the writer ask the company to do?",
          options: [
            "Replace the machine or give the money back within ten working days",
            "Send a written apology only",
            "Pay for a new kitchen floor",
            "Phone her every day until the problem is solved",
          ], answer: 0,
          hint: { en: "Look at the last paragraph before the ending.", ru: "Посмотрите последний абзац перед концовкой.", uz: "Yakundan oldingi so‘nggi xatboshiga qarang." },
          why: { en: "She offers the company a choice (either… or…) and sets a clear time limit.", ru: "Она предлагает компании выбор (either… or…) и ставит чёткий срок.", uz: "U kompaniyaga tanlov beradi (either… or…) va aniq muddat belgilaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e3", kind: "mc", instr: CHOOSE,
          prompt: "Your letter begins “Dear Sir or Madam”. How must it end?",
          options: ["Yours faithfully", "Yours sincerely", "Best wishes", "All the best"], answer: 0,
          wrong: { 1: { en: "Yours sincerely is for letters that begin with a name: Dear Mr Karimov.", ru: "Yours sincerely — для писем, начинающихся с имени: Dear Mr Karimov.", uz: "Yours sincerely ism bilan boshlanadigan xatlar uchun: Dear Mr Karimov." } },
          hint: { en: "No name in the greeting…", ru: "В приветствии нет имени…", uz: "Murojaatda ism yo‘q…" },
          why: { en: "Dear Sir or Madam → Yours faithfully. Dear + name → Yours sincerely.", ru: "Dear Sir or Madam → Yours faithfully. Dear + имя → Yours sincerely.", uz: "Dear Sir or Madam → Yours faithfully. Dear + ism → Yours sincerely." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is formal enough for a letter of complaint?",
          options: [
            "I am extremely dissatisfied with the service I have received.",
            "I'm really angry about this!!!",
            "Your shop is the worst in the city.",
            "Hi there, I've got a problem with my order.",
          ], answer: 0,
          hint: { en: "Formal English is calm and has no contractions.", ru: "Официальный английский спокоен и без сокращений.", uz: "Rasmiy ingliz tili xotirjam va qisqartmasiz bo‘ladi." },
          why: { en: "extremely dissatisfied is strong but formal; the others are emotional or informal.", ru: "extremely dissatisfied — сильно, но официально; остальные эмоциональны или разговорны.", uz: "extremely dissatisfied — kuchli, lekin rasmiy; qolganlari hissiy yoki norasmiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e5", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "I am writing ___ complain about a jacket I purchased last month.",
          answer: ["to"],
          tr: { ru: "Пишу, чтобы пожаловаться на куртку, купленную в прошлом месяце.", uz: "O‘tgan oy sotib olgan kurtkam haqida shikoyat qilish uchun yozyapman." },
          hint: { en: "Purpose: ___ + verb.", ru: "Цель: ___ + глагол.", uz: "Maqsad: ___ + fe’l." },
          why: { en: "to + verb shows purpose. Never «for complain».", ru: "to + глагол выражает цель. Никогда «for complain».", uz: "to + fe’l maqsadni bildiradi. «for complain» aslo emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e6", kind: "fill",
          instr: { en: "Write the verb in the correct form.", ru: "Напишите глагол в правильной форме.", uz: "Fe’lni to‘g‘ri shaklda yozing." },
          prompt: "I look forward to ___ (hear) from you.",
          answer: ["hearing"],
          tr: { ru: "С нетерпением жду вашего ответа.", uz: "Javobingizni kutaman." },
          hint: { en: "After to in look forward to we use -ing.", ru: "После to в look forward to используется -ing.", uz: "look forward to dagi to dan keyin -ing ishlatiladi." },
          why: { en: "Here to is a preposition, so the verb takes -ing: to hearing, to receiving, to meeting.", ru: "Здесь to — предлог, поэтому глагол в -ing: to hearing, to receiving, to meeting.", uz: "Bu yerda to — predlog, shuning uchun fe’l -ing oladi: to hearing, to receiving, to meeting." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e7", kind: "match",
          instr: { en: "Match the everyday words with their formal equivalents.", ru: "Соедините разговорные слова с их официальными эквивалентами.", uz: "Kundalik so‘zlarni rasmiy muqobillari bilan moslang." },
          pairs: [
            { en: "buy", m: { en: "purchase", ru: "purchase (приобретать)", uz: "purchase (sotib olmoq)" } },
            { en: "get", m: { en: "receive", ru: "receive (получать)", uz: "receive (olmoq)" } },
            { en: "ask for", m: { en: "request", ru: "request (просить)", uz: "request (so‘ramoq)" } },
            { en: "sort out", m: { en: "resolve", ru: "resolve (разрешить)", uz: "resolve (hal qilmoq)" } },
            { en: "not happy", m: { en: "dissatisfied", ru: "dissatisfied (недовольный)", uz: "dissatisfied (norozi)" } },
          ],
          hint: { en: "Formal words are usually longer and come from Latin or French.", ru: "Официальные слова обычно длиннее и пришли из латыни или французского.", uz: "Rasmiy so‘zlar odatda uzunroq va lotin yoki fransuz tilidan kelgan." },
          why: { en: "Replacing these five words makes a letter sound much more formal.", ru: "Замена этих пяти слов делает письмо гораздо официальнее.", uz: "Shu beshta so‘zni almashtirish xatni ancha rasmiy qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e8", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences belong in a formal letter of complaint?",
          options: [
            "I am writing with regard to an order I placed on 2 June.",
            "I would be grateful if you could refund the full price.",
            "Can't wait to hear from you!",
            "I enclose a copy of the receipt.",
            "Your delivery driver was so rude, it's unbelievable!!",
          ],
          answer: [0, 1, 3],
          hint: { en: "Look for contractions and exclamation marks.", ru: "Ищите сокращения и восклицательные знаки.", uz: "Qisqartma va undov belgilarini qidiring." },
          why: {
            en: "1, 2 and 4 are formal. 3 uses a contraction and an exclamation mark; 5 is emotional and informal.",
            ru: "1, 2 и 4 официальны. В 3 — сокращение и восклицательный знак; 5 эмоционально и разговорно.",
            uz: "1, 2 va 4 rasmiy. 3 da qisqartma va undov belgisi bor; 5 hissiy va norasmiy.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e9", kind: "fix", instr: FIX,
          sentence: "I am writing for complain about the delivery of my order.", at: 3, answer: ["to"],
          hint: { en: "How do we show purpose before a verb?", ru: "Как выражается цель перед глаголом?", uz: "Fe’l oldidan maqsad qanday ifodalanadi?" },
          why: { en: "to + verb = purpose: I am writing to complain.", ru: "to + глагол — цель: I am writing to complain.", uz: "to + fe’l — maqsad: I am writing to complain." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e10", kind: "fix", instr: FIX,
          sentence: "I would be grateful if you could resolve this matter as soon as possibly.", at: 13, answer: ["possible"],
          hint: { en: "The fixed phrase is as soon as ___.", ru: "Устойчивое выражение: as soon as ___.", uz: "Turg‘un ibora: as soon as ___." },
          why: { en: "as soon as possible is a fixed phrase with the adjective, not the adverb.", ru: "as soon as possible — устойчивое выражение с прилагательным, а не наречием.", uz: "as soon as possible — sifat bilan keladigan turg‘un ibora, ravish bilan emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e11", kind: "fix", instr: FIX,
          sentence: "I look forward to hear from you at your earliest convenience.", at: 4, answer: ["hearing"],
          hint: { en: "look forward to + what form of the verb?", ru: "look forward to + какая форма глагола?", uz: "look forward to + fe’lning qaysi shakli?" },
          why: { en: "to is a preposition here, so the verb takes -ing: to hearing from you.", ru: "Здесь to — предлог, поэтому глагол в -ing: to hearing from you.", uz: "Bu yerda to — predlog, shuning uchun fe’l -ing oladi: to hearing from you." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e12", kind: "order", instr: ORDER,
          words: ["I", "am", "writing", "to", "complain", "about", "a", "faulty", "kettle."],
          tr: { ru: "Пишу, чтобы пожаловаться на неисправный чайник.", uz: "Nuqsonli choynak haqida shikoyat qilish uchun yozyapman." },
          hint: { en: "This is the first sentence of the letter.", ru: "Это первое предложение письма.", uz: "Bu xatning birinchi gapi." },
          why: { en: "I am writing to complain about + the product is the standard opening.", ru: "I am writing to complain about + товар — стандартное начало.", uz: "I am writing to complain about + mahsulot — standart boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e13", kind: "order", instr: ORDER,
          words: ["I", "enclose", "a", "copy", "of", "the", "receipt."],
          tr: { ru: "Прилагаю копию чека.", uz: "Chek nusxasini ilova qilaman." },
          hint: { en: "a copy OF something", ru: "a copy OF something", uz: "a copy OF something" },
          why: { en: "I enclose / I am enclosing a copy of the receipt — the formal way to send proof.", ru: "I enclose / I am enclosing a copy of the receipt — официальный способ приложить доказательство.", uz: "I enclose / I am enclosing a copy of the receipt — dalil yuborishning rasmiy usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e14", kind: "listen", instr: LISTEN,
          say: "I telephoned your office twice, and on both occasions I was told that an engineer would visit within two days. However, nobody has come.",
          prompt: "What is the writer showing with these two sentences?",
          options: [
            "That she has already tried to solve the problem",
            "That she wants a new engineer",
            "That she will call again tomorrow",
            "That she has lost the receipt",
          ], answer: 0,
          hint: { en: "Why mention the two phone calls?", ru: "Зачем упоминать два звонка?", uz: "Nega ikkita qo‘ng‘iroq eslatiladi?" },
          why: { en: "Paragraph three of a complaint letter shows what you have already done, so the company cannot say “why didn't you call us?”.", ru: "Третий абзац письма-жалобы показывает, что вы уже предприняли, чтобы компания не спросила: «а почему вы не звонили?».", uz: "Shikoyat xatining uchinchi xatboshisi siz allaqachon nima qilganingizni ko‘rsatadi, shunda kompaniya «nega qo‘ng‘iroq qilmadingiz?» deya olmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e15", kind: "listen", instr: LISTEN,
          say: "A delay of three weeks is not acceptable for a new product which is still under guarantee.",
          prompt: "How does the speaker describe the delay?",
          options: ["As unacceptable", "As normal", "As her own fault", "As very short"], answer: 0,
          hint: { en: "Listen for not acceptable.", ru: "Слушайте not acceptable.", uz: "not acceptable ga quloq soling." },
          why: { en: "not acceptable = the writer refuses to accept the situation, in formal language.", ru: "not acceptable — автор отказывается принять ситуацию, официальным языком.", uz: "not acceptable — muallif vaziyatni qabul qilmasligini rasmiy tilda bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-complaint-write-e16", kind: "dict", instr: DICT,
          say: "I look forward to hearing from you.",
          answer: ["I look forward to hearing from you."],
          hint: { en: "Seven words. The verb after to ends in -ing.", ru: "Семь слов. Глагол после to оканчивается на -ing.", uz: "Yettita so‘z. to dan keyingi fe’l -ing bilan tugaydi." },
          why: { en: "This is the standard closing line of a formal letter.", ru: "Это стандартная заключительная фраза официального письма.", uz: "Bu rasmiy xatning standart yakuniy iborasi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read these formal sentences aloud, slowly and calmly, with full forms (I am, do not). Then say each one again with your own product and date.",
          ru: "Прочитайте эти официальные предложения вслух, медленно и спокойно, с полными формами (I am, do not). Затем повторите каждое со своим товаром и датой.",
          uz: "Bu rasmiy gaplarni sekin va xotirjam, to‘liq shakllar bilan (I am, do not) ovoz chiqarib o‘qing. Keyin har birini o‘z mahsulotingiz va sanangiz bilan takrorlang.",
        },
        lines: [
          { voice: "f", text: "I am writing to complain about a laptop which I purchased from your shop on 12 April.", tr: { ru: "Пишу, чтобы пожаловаться на ноутбук, купленный в вашем магазине 12 апреля.", uz: "12-aprel kuni do‘koningizdan sotib olgan noutbuk haqida shikoyat qilish uchun yozyapman." } },
          { voice: "m", text: "Unfortunately, the screen stopped working after only three days.", tr: { ru: "К сожалению, экран перестал работать всего через три дня.", uz: "Afsuski, ekran bor-yo‘g‘i uch kundan keyin ishlamay qoldi." } },
          { voice: "f2", text: "I telephoned your office twice, but I have not received a reply.", tr: { ru: "Я дважды звонила к вам в офис, но ответа не получила.", uz: "Ofisingizga ikki marta qo‘ng‘iroq qildim, lekin javob olmadim." } },
          { voice: "m2", text: "I am extremely dissatisfied with this level of service.", tr: { ru: "Я крайне недоволен таким уровнем обслуживания.", uz: "Men bunday xizmat darajasidan nihoyatda noroziman." } },
          { voice: "f", text: "I would be grateful if you could refund the full price within ten days.", tr: { ru: "Буду признательна, если вы вернёте полную стоимость в течение десяти дней.", uz: "O‘n kun ichida to‘liq pulni qaytarsangiz, minnatdor bo‘lardim." } },
          { voice: "m", text: "I look forward to hearing from you. Yours faithfully.", tr: { ru: "Жду вашего ответа. С уважением.", uz: "Javobingizni kutaman. Hurmat bilan." } },
        ],
      },
      {
        t: "write", min: 140,
        prompt: {
          en: "Write a formal letter of complaint (140–170 words). You ordered a mobile phone online on 10 October. It arrived two weeks late, the box had been opened, and the battery lasts only two hours. You have emailed the company twice with no reply. Begin Dear Sir or Madam and end Yours faithfully. Use no contractions.",
          ru: "Напишите официальное письмо-жалобу (140–170 слов). Вы заказали мобильный телефон онлайн 10 октября. Он пришёл на две недели позже, коробка была вскрыта, а батарея держит всего два часа. Вы дважды писали компании на почту без ответа. Начните с Dear Sir or Madam и закончите Yours faithfully. Без сокращений.",
          uz: "Rasmiy shikoyat xatini yozing (140–170 so‘z). Siz 10-oktyabr kuni internetdan mobil telefon buyurtma qilgansiz. U ikki hafta kech keldi, qutisi ochilgan edi, batareyasi esa atigi ikki soat ishlaydi. Kompaniyaga ikki marta elektron xat yozdingiz, javob yo‘q. Dear Sir or Madam bilan boshlang va Yours faithfully bilan yakunlang. Qisqartmalarsiz.",
        },
        tips: [
          { en: "Follow the five parts: greeting, reason for writing (with the date and order number), what happened, what you want, closing.", ru: "Следуйте пяти частям: приветствие, причина письма (с датой и номером заказа), что произошло, чего вы хотите, концовка.", uz: "Besh qismga rioya qiling: murojaat, yozish sababi (sana va buyurtma raqami bilan), nima bo‘lgani, nima istayotganingiz, yakun." },
          { en: "Check every contraction: I'm → I am, haven't → have not, it's → it is.", ru: "Проверьте все сокращения: I'm → I am, haven't → have not, it's → it is.", uz: "Barcha qisqartmalarni tekshiring: I'm → I am, haven't → have not, it's → it is." },
          { en: "Finish with I look forward to hearing from you. Yours faithfully — never «Waiting your answer».", ru: "Закончите фразой I look forward to hearing from you. Yours faithfully — никогда «Waiting your answer».", uz: "I look forward to hearing from you. Yours faithfully bilan yakunlang — «Waiting your answer» aslo emas." },
        ],
        model: "Dear Sir or Madam,\n\nI am writing to complain about a mobile phone which I ordered from your website on 10 October. The reference number of my order is TK-3390.\n\nAccording to your website, delivery takes five working days. However, the parcel arrived two weeks later than that date, and the box had clearly been opened before it reached me. Furthermore, the battery of the phone lasts only two hours, although your advertisement states that it lasts a full day.\n\nI have sent two emails to your customer service address, on 28 October and on 4 November, but I have not received any reply.\n\nI have been a customer of your company for three years, and I am extremely dissatisfied with the way this order has been handled. A phone which cannot hold its charge is simply not acceptable.\n\nI would therefore be grateful if you could send a replacement or refund the full purchase price within ten working days. I enclose a copy of the receipt.\n\nI look forward to hearing from you.\n\nYours faithfully,\n\nDilnoza Yusupova",
        modelTr: {
          ru: "Уважаемые господа! Пишу, чтобы пожаловаться на мобильный телефон, который я заказала на вашем сайте 10 октября. Номер моего заказа — TK-3390. Согласно вашему сайту, доставка занимает пять рабочих дней. Однако посылка пришла на две недели позже этого срока, и коробка явно была вскрыта до того, как дошла до меня. Более того, батарея телефона держит всего два часа, хотя в вашей рекламе указано, что её хватает на целый день. Я отправила два письма на адрес вашей службы поддержки, 28 октября и 4 ноября, но ответа не получила. Я являюсь клиентом вашей компании уже три года и крайне недовольна тем, как был обработан этот заказ. Телефон, который не держит заряд, просто неприемлем. Поэтому буду признательна, если вы пришлёте замену или вернёте полную стоимость покупки в течение десяти рабочих дней. Прилагаю копию чека. Жду вашего ответа. С уважением, Дильноза Юсупова.",
          uz: "Hurmatli janoblar! 10-oktyabr kuni veb-saytingizdan buyurtma qilgan mobil telefon haqida shikoyat qilish uchun yozyapman. Buyurtmamning raqami TK-3390. Veb-saytingizga ko‘ra, yetkazib berish besh ish kuni oladi. Biroq posilka o‘sha sanadan ikki hafta kech keldi va qutisi menga yetib kelgunicha ochilgani aniq ko‘rinib turardi. Bundan tashqari, telefonning batareyasi atigi ikki soat ishlaydi, holbuki reklamangizda u butun kunga yetishi aytilgan. Mijozlarga xizmat manzilingizga 28-oktyabr va 4-noyabr kunlari ikkita elektron xat yubordim, lekin hech qanday javob olmadim. Men uch yildan beri kompaniyangizning mijoziman va bu buyurtma bilan ishlash tarzidan nihoyatda noroziman. Quvvatini ushlab tura olmaydigan telefon mutlaqo maqbul emas. Shu sababli o‘n ish kuni ichida almashtirib bersangiz yoki xarid narxini to‘liq qaytarsangiz, minnatdor bo‘lardim. Chek nusxasini ilova qilaman. Javobingizni kutaman. Hurmat bilan, Dilnoza Yusupova.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-complaint-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Your letter begins “Dear Mr Karimov”. How should it end?",
        options: ["Yours sincerely", "Yours faithfully", "Best regards", "See you soon"], answer: 0,
        hint: { en: "You know the person's name.", ru: "Имя человека вам известно.", uz: "Odamning ismini bilasiz." },
        why: { en: "Dear + name → Yours sincerely. Dear Sir or Madam → Yours faithfully.", ru: "Dear + имя → Yours sincerely. Dear Sir or Madam → Yours faithfully.", uz: "Dear + ism → Yours sincerely. Dear Sir or Madam → Yours faithfully." },
      },
      {
        id: "b1-complaint-write-q2", kind: "fill",
        instr: { en: "Rewrite the underlined word formally: I want to GET my money back. (one word)", ru: "Замените выделенное слово официальным: I want to GET my money back. (одно слово)", uz: "Ajratilgan so‘zni rasmiy so‘z bilan almashtiring: I want to GET my money back. (bitta so‘z)" },
        prompt: "I would like to ___ a full refund of the purchase price.",
        answer: ["receive", "request"],
        tr: { ru: "Я хотел бы получить полный возврат стоимости покупки.", uz: "Xarid narxining to‘liq qaytarilishini olmoqchiman." },
        hint: { en: "The formal word for get or ask for.", ru: "Официальное слово вместо get или ask for.", uz: "get yoki ask for o‘rnidagi rasmiy so‘z." },
        why: { en: "receive = get (formal); request = ask for (formal).", ru: "receive — get (официально); request — ask for (официально).", uz: "receive — get (rasmiy); request — ask for (rasmiy)." },
      },
      {
        id: "b1-complaint-write-q3", kind: "fix", instr: FIX,
        sentence: "I am writing for complain about your delivery service.", at: 3, answer: ["to"],
        hint: { en: "Purpose before a verb.", ru: "Цель перед глаголом.", uz: "Fe’l oldidan maqsad." },
        why: { en: "to + verb shows why you are writing.", ru: "to + глагол показывает, зачем вы пишете.", uz: "to + fe’l nega yozayotganingizni ko‘rsatadi." },
      },
      {
        id: "b1-complaint-write-q4", kind: "order", instr: ORDER,
        words: ["I", "look", "forward", "to", "hearing", "from", "you."],
        tr: { ru: "С нетерпением жду вашего ответа.", uz: "Javobingizni kutaman." },
        hint: { en: "The last line before Yours faithfully.", ru: "Последняя строка перед Yours faithfully.", uz: "Yours faithfully dan oldingi oxirgi qator." },
        why: { en: "look forward to + -ing: hearing, not hear.", ru: "look forward to + -ing: hearing, а не hear.", uz: "look forward to + -ing: hearing, hear emas." },
      },
      {
        id: "b1-complaint-write-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence has the right formal register?",
        options: [
          "I have not received any reply to my emails.",
          "I haven't got any answer to my emails.",
          "You never answer anybody, do you?",
          "Nobody replied — that's so rude!",
        ], answer: 0,
        hint: { en: "Full forms and neutral words only.", ru: "Только полные формы и нейтральные слова.", uz: "Faqat to‘liq shakllar va betaraf so‘zlar." },
        why: { en: "have not received is the full, neutral form; the others use contractions or emotion.", ru: "have not received — полная нейтральная форма; остальные содержат сокращения или эмоции.", uz: "have not received — to‘liq, betaraf shakl; qolganlarida qisqartma yoki hissiyot bor." },
      },
    ],
  },
  {
    id: "b1-negotiate", level: "b1", unit: "b1-u16", title: "Negotiating politely",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to negotiate a price or an agreement in polite English: make an offer and a counter-offer (Would you consider…?, How about if we…?, I could go up to…), put conditions on it (If you…, then we could…), and agree and close the deal.",
      ru: "Вы научитесь вести переговоры о цене или условиях на вежливом английском: делать предложение и встречное предложение (Would you consider…?, How about if we…?, I could go up to…), ставить условия (If you…, then we could…), соглашаться и закрывать сделку.",
      uz: "Siz narx yoki kelishuv bo‘yicha xushmuomala ingliz tilida muzokara qilishni o‘rganasiz: taklif va qarshi taklif qilish (Would you consider…?, How about if we…?, I could go up to…), shart qo‘yish (If you…, then we could…), rozi bo‘lish va kelishuvni yakunlash.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Offers and counter-offers", ru: "Предложения и встречные предложения", uz: "Taklif va qarshi taklif" },
        body: {
          en: "Negotiating is not arguing. You make an offer, the other person makes a counter-offer, and you move slowly towards the middle. Open softly, never with a demand: Would you consider a small discount? Is there any room on the price? What is the best you can do? When you answer an offer, say what you can do, not just no: I'm afraid that's a little more than I wanted to spend. I could go up to two hundred. How about if we take two and you give us ten per cent off? Notice how often English speakers use would, could and might here. These past forms make the offer sound like an idea, not a demand, so the other person can say no without losing face — and that is exactly why they say yes more often.",
          ru: "Переговоры — это не спор. Вы делаете предложение, собеседник — встречное, и вы постепенно движетесь к середине. Начинайте мягко, не с требования: Would you consider a small discount? Is there any room on the price? What is the best you can do? Отвечая на предложение, говорите, что вы можете сделать, а не просто «нет»: I'm afraid that's a little more than I wanted to spend. I could go up to two hundred. How about if we take two and you give us ten per cent off? Обратите внимание, как часто здесь используются would, could и might. Эти формы прошедшего времени превращают предложение в идею, а не в требование, и собеседник может отказать, не теряя лица, — именно поэтому он чаще соглашается.",
          uz: "Muzokara — bu janjal emas. Siz taklif qilasiz, suhbatdosh qarshi taklif qiladi va siz asta-sekin o‘rtaga yaqinlashasiz. Talab bilan emas, yumshoq boshlang: Would you consider a small discount? Is there any room on the price? What is the best you can do? Taklifga javob berganda shunchaki «yo‘q» demay, nima qila olishingizni ayting: I'm afraid that's a little more than I wanted to spend. I could go up to two hundred. How about if we take two and you give us ten per cent off? Bu yerda would, could va might qanchalik ko‘p ishlatilishiga e’tibor bering. Bu o‘tgan zamon shakllari taklifni talab emas, fikrga aylantiradi, suhbatdosh esa obro‘sini yo‘qotmay rad eta oladi — aynan shuning uchun u ko‘proq rozi bo‘ladi.",
        },
        rules: [
          {
            en: "Opening an offer: Would you consider…? · How about if we…? · Is there any room on the price? · What's the best you can do?",
            ru: "Начало переговоров: Would you consider…? (Вы бы рассмотрели…?) · How about if we…? (А если мы…?) · Is there any room on the price? (Есть движение по цене?) · What's the best you can do?",
            uz: "Taklifni boshlash: Would you consider…? (… ni ko‘rib chiqarmidingiz?) · How about if we…? (Agar biz … qilsak-chi?) · Is there any room on the price? (Narxda imkon bormi?) · What's the best you can do?",
          },
          {
            en: "Counter-offer: I could go up to… · I'm afraid that's a bit more than I wanted to spend. · Could we say two hundred?",
            ru: "Встречное предложение: I could go up to… (Я мог бы дойти до…) · I'm afraid that's a bit more than I wanted to spend. · Could we say two hundred? (Скажем, двести?)",
            uz: "Qarshi taklif: I could go up to… (… gacha ko‘tara olaman) · I'm afraid that's a bit more than I wanted to spend. · Could we say two hundred? (Ikki yuz desak-chi?)",
          },
          {
            en: "After consider and how about we use -ing or a clause: Would you consider lowering the price? · How about if we pay in cash?",
            ru: "После consider и how about идёт -ing или придаточное: Would you consider lowering the price? · How about if we pay in cash?",
            uz: "consider va how about dan keyin -ing yoki ergash gap keladi: Would you consider lowering the price? · How about if we pay in cash?",
          },
          {
            en: "Ask for a discount with give, not make: Could you give me a discount? (never «make me a discount»).",
            ru: "Просите скидку через give, а не make: Could you give me a discount? (никогда «make me a discount»).",
            uz: "Chegirmani make emas, give bilan so‘rang: Could you give me a discount? («make me a discount» aslo emas).",
          },
        ],
        pattern: "Would you consider…? → I could go up to… → How about if we…? → It's a deal.",
      },
      {
        t: "explain",
        head: { en: "Conditions, agreeing and closing", ru: "Условия, согласие и завершение сделки", uz: "Shartlar, rozilik va kelishuvni yakunlash" },
        body: {
          en: "The strongest tool in a negotiation is a condition: you give something only if you get something. Use the first conditional — if + present, then will / can / could: If you take two jackets, I can give you ten per cent off. If you deliver on Friday, then we could pay the whole amount at once. Remember that we never use will in the if-part: If you buy (not «if you will buy»). When you are close to an agreement, suggest meeting in the middle: Let's split the difference. Could we meet halfway? Shall we say three hundred and fifty? Then close clearly so that nobody can change the terms later: That sounds fair. It's a deal. Right, so we've agreed on three hundred and fifty, delivery on Friday. In business, repeat the terms out loud before you shake hands.",
          ru: "Самый сильный инструмент в переговорах — условие: вы что-то даёте только если что-то получаете. Используйте первый тип условных: if + настоящее, затем will / can / could: If you take two jackets, I can give you ten per cent off. If you deliver on Friday, then we could pay the whole amount at once. Помните: в части с if никогда не ставят will: If you buy (а не «if you will buy»). Когда соглашение близко, предложите встретиться посередине: Let's split the difference (разделим разницу). Could we meet halfway? Shall we say three hundred and fifty? Затем чётко закройте сделку, чтобы условия потом не поменяли: That sounds fair. It's a deal. Right, so we've agreed on three hundred and fifty, delivery on Friday. В бизнесе повторите условия вслух, прежде чем пожать руку.",
          uz: "Muzokaradagi eng kuchli vosita — shart: siz biror narsa olsangizgina biror narsa berasiz. Birinchi tur shart gapdan foydalaning — if + hozirgi zamon, keyin will / can / could: If you take two jackets, I can give you ten per cent off. If you deliver on Friday, then we could pay the whole amount at once. Yodda tuting: if qismida hech qachon will ishlatilmaydi: If you buy («if you will buy» emas). Kelishuvga yaqinlashganda o‘rtada uchrashishni taklif qiling: Let's split the difference (farqni bo‘lib olaylik). Could we meet halfway? Shall we say three hundred and fifty? Keyin shartlar keyinchalik o‘zgarmasligi uchun aniq yakunlang: That sounds fair. It's a deal. Right, so we've agreed on three hundred and fifty, delivery on Friday. Biznesda qo‘l berishdan oldin shartlarni ovoz chiqarib takrorlang.",
        },
        rules: [
          {
            en: "Condition: If you + present simple, I can / could / will + verb: If you pay today, I can include delivery.",
            ru: "Условие: If you + Present Simple, I can / could / will + глагол: If you pay today, I can include delivery.",
            uz: "Shart: If you + Present Simple, I can / could / will + fe’l: If you pay today, I can include delivery.",
          },
          {
            en: "Meeting in the middle: Let's split the difference. · Could we meet halfway? · Shall we say…?",
            ru: "Компромисс: Let's split the difference. · Could we meet halfway? · Shall we say…?",
            uz: "O‘rtada kelishish: Let's split the difference. · Could we meet halfway? · Shall we say…?",
          },
          {
            en: "Closing: That sounds fair. · It's a deal. · Agreed. · So we've agreed on… — then repeat the terms.",
            ru: "Завершение: That sounds fair. · It's a deal (договорились). · Agreed. · So we've agreed on… — затем повторите условия.",
            uz: "Yakunlash: That sounds fair. · It's a deal (kelishdik). · Agreed. · So we've agreed on… — keyin shartlarni takrorlang.",
          },
          {
            en: "Say Let's agree on… (no to after let's) and talk about / discuss the price (discuss takes no about).",
            ru: "Говорите Let's agree on… (без to после let's) и talk about / discuss the price (после discuss нет about).",
            uz: "Let's agree on… deng (let's dan keyin to yo‘q) va talk about / discuss the price (discuss dan keyin about kelmaydi).",
          },
        ],
        pattern: "If you… , then I can… → Let's split the difference → It's a deal.",
      },
      {
        t: "examples",
        items: [
          { en: "Would you consider a small discount if we buy three?", tr: { ru: "Вы бы рассмотрели небольшую скидку, если мы возьмём три?", uz: "Agar uchta olsak, kichik chegirmani ko‘rib chiqarmidingiz?" }, hl: "Would you consider" },
          { en: "Is there any room on the price? It's a little high for us.", tr: { ru: "Есть ли движение по цене? Для нас немного дороговато.", uz: "Narxda imkon bormi? Biz uchun biroz qimmatroq." }, hl: "any room on the price" },
          {
            en: "I'm afraid that's a bit more than I wanted to spend.", tr: { ru: "Боюсь, это немного больше, чем я планировал потратить.", uz: "Afsuski, bu men mo‘ljallagandan biroz ko‘proq." }, hl: "a bit more than I wanted to spend",
            note: {
              en: "A polite way to say “too expensive” without criticising the seller or the product.",
              ru: "Вежливый способ сказать «слишком дорого», не критикуя продавца или товар.",
              uz: "Sotuvchini yoki mahsulotni tanqid qilmay «juda qimmat» deyishning xushmuomala usuli.",
            },
          },
          { en: "I could go up to four hundred, but not more than that.", tr: { ru: "Я мог бы дойти до четырёхсот, но не больше.", uz: "To‘rt yuzgacha ko‘tara olaman, lekin undan ortiq emas." }, hl: "I could go up to" },
          { en: "How about if we pay in cash today?", tr: { ru: "А если мы заплатим наличными сегодня?", uz: "Agar bugun naqd to‘lasak-chi?" }, hl: "How about if we" },
          {
            en: "If you take two shirts, I can knock off twenty per cent.", tr: { ru: "Если возьмёте две рубашки, я могу скинуть двадцать процентов.", uz: "Agar ikkita ko‘ylak olsangiz, yigirma foiz tushira olaman." }, hl: "If you take two shirts",
            note: {
              en: "First conditional: if + present simple, then can / will. Never «if you will take».",
              ru: "Первый тип условных: if + Present Simple, затем can / will. Никогда «if you will take».",
              uz: "Birinchi tur shart gap: if + Present Simple, keyin can / will. «if you will take» aslo emas.",
            },
          },
          { en: "Could you give me a discount if I pay the whole amount now?", tr: { ru: "Вы могли бы сделать мне скидку, если я заплачу всю сумму сейчас?", uz: "Agar butun summani hozir to‘lasam, menga chegirma bera olasizmi?" }, hl: "give me a discount" },
          { en: "Let's split the difference and say three hundred and fifty.", tr: { ru: "Давайте разделим разницу и остановимся на трёхстах пятидесяти.", uz: "Keling, farqni bo‘lib olaylik va uch yuz ellik deylik." }, hl: "split the difference" },
          { en: "We're ready to meet you halfway on the delivery date.", tr: { ru: "Мы готовы пойти вам навстречу по дате доставки.", uz: "Yetkazib berish sanasi bo‘yicha sizga yarim yo‘lda chiqishga tayyormiz." }, hl: "meet you halfway" },
          { en: "That sounds fair. It's a deal.", tr: { ru: "Звучит справедливо. Договорились.", uz: "Adolatli ko‘rinadi. Kelishdik." }, hl: "It's a deal" },
          { en: "So we've agreed on three hundred and fifty, with delivery on Friday.", tr: { ru: "Итак, мы договорились о трёхстах пятидесяти с доставкой в пятницу.", uz: "Demak, uch yuz ellikka va jumadagi yetkazib berishga kelishdik." }, hl: "we've agreed on" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "negotiate", ipa: "/nəˈɡəʊ.ʃi.eɪt/", pos: "verb",
            def: { en: "to talk with somebody in order to reach an agreement", ru: "вести переговоры, чтобы прийти к соглашению", uz: "kelishuvga erishish uchun suhbatlashmoq, muzokara qilmoq" },
            tr: { ru: "вести переговоры", uz: "muzokara qilmoq" },
            ex: "We negotiated the price for twenty minutes.", exTr: { ru: "Мы торговались о цене двадцать минут.", uz: "Narx ustida yigirma daqiqa muzokara qildik." },
          },
          {
            w: "discount", ipa: "/ˈdɪs.kaʊnt/", pos: "noun",
            def: { en: "money taken off the normal price", ru: "сумма, на которую снижена обычная цена; скидка", uz: "oddiy narxdan tushiriladigan pul; chegirma" },
            tr: { ru: "скидка", uz: "chegirma" },
            ex: "Students get a ten per cent discount.", exTr: { ru: "Студентам дают скидку десять процентов.", uz: "Talabalarga o‘n foiz chegirma beriladi." },
          },
          {
            w: "deal", ipa: "/diːl/", pos: "noun",
            def: { en: "an agreement, especially in business, that both sides accept", ru: "соглашение, особенно деловое, которое принимают обе стороны; сделка", uz: "ikkala tomon qabul qiladigan kelishuv, ayniqsa biznesda" },
            tr: { ru: "сделка", uz: "kelishuv" },
            ex: "We shook hands and the deal was done.", exTr: { ru: "Мы пожали руки, и сделка состоялась.", uz: "Qo‘l berib ko‘rishdik va kelishuv amalga oshdi." },
          },
          {
            w: "compromise", ipa: "/ˈkɒm.prə.maɪz/", pos: "noun / verb",
            def: { en: "an agreement where each side gives up part of what it wanted", ru: "соглашение, при котором каждая сторона уступает часть желаемого; компромисс", uz: "har bir tomon xohlaganining bir qismidan voz kechadigan kelishuv; murosa" },
            tr: { ru: "компромисс", uz: "murosa" },
            ex: "In the end we found a compromise on the delivery date.", exTr: { ru: "В итоге мы нашли компромисс по дате доставки.", uz: "Oxir-oqibat yetkazib berish sanasi bo‘yicha murosaga keldik." },
          },
          {
            w: "deposit", ipa: "/dɪˈpɒz.ɪt/", pos: "noun",
            def: { en: "part of the price that you pay first to keep the thing for yourself", ru: "часть цены, которую платят сразу, чтобы товар оставили за вами; задаток", uz: "narsani o‘zingiz uchun saqlab qo‘yishlari uchun oldindan to‘lanadigan narxning bir qismi; zakalat" },
            tr: { ru: "задаток", uz: "zakalat" },
            ex: "We paid a deposit of twenty per cent.", exTr: { ru: "Мы внесли задаток в двадцать процентов.", uz: "Yigirma foiz zakalat to‘ladik." },
          },
          {
            w: "haggle", ipa: "/ˈhæɡ.əl/", pos: "verb",
            def: { en: "to argue about a price in a market until both sides agree", ru: "торговаться о цене на рынке, пока обе стороны не согласятся", uz: "bozorda ikkala tomon kelishguncha narx ustida savdolashmoq" },
            tr: { ru: "торговаться", uz: "savdolashmoq" },
            ex: "At Chorsu bazaar people often haggle over fruit.", exTr: { ru: "На Чорсу люди часто торгуются из-за фруктов.", uz: "Chorsu bozorida odamlar meva narxi ustida tez-tez savdolashadi." },
          },
          {
            w: "knock off", ipa: "/ˌnɒk ˈɒf/", pos: "phrasal verb",
            def: { en: "to take an amount off a price (informal)", ru: "скинуть определённую сумму с цены (разговорное)", uz: "narxdan ma’lum miqdorni tushirmoq (so‘zlashuv)" },
            tr: { ru: "скинуть", uz: "tushirmoq" },
            ex: "He knocked ten dollars off the price.", exTr: { ru: "Он скинул с цены десять долларов.", uz: "U narxdan o‘n dollar tushirdi." },
          },
          {
            w: "meet somebody halfway", ipa: "/ˌmiːt ˈhɑːf.weɪ/", pos: "phrase",
            def: { en: "to agree to something in the middle, so both sides give a little", ru: "пойти навстречу, согласиться на середину, когда уступают обе стороны", uz: "o‘rtada kelishmoq, ikkala tomon ham bir oz yon bosmoq" },
            tr: { ru: "пойти навстречу", uz: "yarim yo‘lda uchrashmoq" },
            ex: "I'll meet you halfway: let's say sixty.", exTr: { ru: "Пойду вам навстречу: пусть будет шестьдесят.", uz: "Sizga yarim yo‘lda chiqaman: oltmish bo‘laqolsin." },
          },
          {
            w: "reasonable", ipa: "/ˈriː.zən.ə.bəl/", pos: "adjective",
            def: { en: "fair and sensible, not too high (about a price) ", ru: "разумный и справедливый, не слишком высокий (о цене)", uz: "oqilona va adolatli, juda baland emas (narx haqida)" },
            tr: { ru: "разумный", uz: "oqilona" },
            ex: "Two hundred sounds like a reasonable price.", exTr: { ru: "Двести звучит как разумная цена.", uz: "Ikki yuz oqilona narxdek tuyuladi." },
          },
          {
            w: "fixed price", ipa: "/ˌfɪkst ˈpraɪs/", pos: "noun",
            def: { en: "a price that cannot be changed or discussed", ru: "цена, которую нельзя изменить или обсуждать; фиксированная цена", uz: "o‘zgartirib yoki muhokama qilib bo‘lmaydigan narx; qat’iy narx" },
            tr: { ru: "фиксированная цена", uz: "qat’iy narx" },
            ex: "In supermarkets everything has a fixed price.", exTr: { ru: "В супермаркетах у всего фиксированная цена.", uz: "Supermarketlarda hamma narsaning narxi qat’iy." },
          },
          {
            w: "offer", ipa: "/ˈɒf.ər/", pos: "noun / verb",
            def: { en: "the price or conditions you say you are ready to accept", ru: "цена или условия, которые вы готовы принять; предложение", uz: "siz qabul qilishga tayyor bo‘lgan narx yoki shartlar; taklif" },
            tr: { ru: "предложение", uz: "taklif" },
            ex: "That's my final offer.", exTr: { ru: "Это моё окончательное предложение.", uz: "Bu mening so‘nggi taklifim." },
          },
          {
            w: "worth", ipa: "/wɜːθ/", pos: "adjective",
            def: { en: "having a particular value; good enough for the money or time", ru: "имеющий определённую ценность; стоящий потраченных денег или времени", uz: "ma’lum qiymatga ega; pul yoki vaqtga arziydigan" },
            tr: { ru: "стоящий", uz: "arziydigan" },
            ex: "This carpet is worth much more than they are asking.", exTr: { ru: "Этот ковёр стоит гораздо больше, чем просят.", uz: "Bu gilam ular so‘rayotganidan ancha ko‘proqqa arziydi." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Sara", voice: "f", text: "Excuse me, how much is this carpet?", tr: { ru: "Извините, сколько стоит этот ковёр?", uz: "Kechirasiz, bu gilam qancha turadi?" } },
          { who: "Seller", voice: "m", text: "Six hundred. It's handmade in Bukhara, so it's worth every penny.", tr: { ru: "Шестьсот. Он ручной работы из Бухары, так что стоит каждой копейки.", uz: "Olti yuz. U Buxoroda qo‘lda to‘qilgan, shuning uchun har bir tiyiniga arziydi." } },
          { who: "Sara", voice: "f", text: "It's beautiful, but I'm afraid that's a bit more than I wanted to spend. Is there any room on the price?", tr: { ru: "Он красивый, но, боюсь, это немного больше, чем я планировала потратить. Есть движение по цене?", uz: "U chiroyli, lekin afsuski bu men mo‘ljallagandan biroz ko‘proq. Narxda imkon bormi?" } },
          { who: "Seller", voice: "m", text: "What did you have in mind?", tr: { ru: "А сколько вы имели в виду?", uz: "Siz qanchani nazarda tutgandingiz?" } },
          { who: "Sara", voice: "f", text: "I could go up to four hundred and fifty.", tr: { ru: "Я могла бы дойти до четырёхсот пятидесяти.", uz: "To‘rt yuz ellikkacha ko‘tara olaman." } },
          { who: "Seller", voice: "m", text: "Four hundred and fifty is too low for this quality. Five hundred and fifty, and I'll deliver it to your flat.", tr: { ru: "Четыреста пятьдесят — слишком мало для такого качества. Пятьсот пятьдесят, и я доставлю его к вам домой.", uz: "Bunday sifat uchun to‘rt yuz ellik juda kam. Besh yuz ellik, va men uni uyingizga yetkazib beraman." } },
          { who: "Sara", voice: "f", text: "How about if we split the difference? Five hundred, with delivery.", tr: { ru: "А если разделим разницу? Пятьсот с доставкой.", uz: "Agar farqni bo‘lib olsak-chi? Besh yuz, yetkazib berish bilan." } },
          { who: "Seller", voice: "m", text: "If you pay in cash today, I can do five hundred.", tr: { ru: "Если заплатите сегодня наличными, могу сделать пятьсот.", uz: "Agar bugun naqd to‘lasangiz, besh yuzga bera olaman." } },
          { who: "Sara", voice: "f", text: "That sounds fair. It's a deal. So, five hundred, delivered on Saturday?", tr: { ru: "Звучит справедливо. Договорились. Итак, пятьсот, доставка в субботу?", uz: "Adolatli ko‘rinadi. Kelishdik. Demak, besh yuz, shanbada yetkazib beriladi?" } },
          { who: "Seller", voice: "m", text: "Saturday morning. Thank you, and enjoy your carpet.", tr: { ru: "В субботу утром. Спасибо, и пусть ковёр радует вас.", uz: "Shanba kuni ertalab. Rahmat, gilamingiz muborak bo‘lsin." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Could you make me a discount?", right: "Could you give me a discount?",
            why: {
              en: "In English a shop gives a discount; it does not «make» one.",
              ru: "По-английски магазин gives a discount; слово «make» здесь не употребляется.",
              uz: "Ingliz tilida do‘kon gives a discount; bu yerda «make» ishlatilmaydi.",
            },
          },
          {
            wrong: "If you will buy two, I can give you a discount.", right: "If you buy two, I can give you a discount.",
            why: {
              en: "In the if-part of a first conditional we use the present simple, never will.",
              ru: "В части с if в первом типе условных используется Present Simple, а не will.",
              uz: "Birinchi tur shart gapning if qismida Present Simple ishlatiladi, will emas.",
            },
          },
          {
            wrong: "This carpet is too much expensive for my budget.", right: "This carpet is too expensive for my budget.",
            why: {
              en: "too + adjective. Too much goes with nouns: too much money.",
              ru: "too + прилагательное. Too much идёт с существительными: too much money.",
              uz: "too + sifat. Too much otlar bilan keladi: too much money.",
            },
          },
          {
            wrong: "Let's to agree on five hundred.", right: "Let's agree on five hundred.",
            why: {
              en: "After let's the verb has no to: let's go, let's agree, let's wait.",
              ru: "После let's глагол идёт без to: let's go, let's agree, let's wait.",
              uz: "let's dan keyin fe’l to siz keladi: let's go, let's agree, let's wait.",
            },
          },
          {
            wrong: "We need to discuss about the delivery date.", right: "We need to discuss the delivery date.",
            why: {
              en: "discuss takes no preposition. If you want about, use talk: talk about the date.",
              ru: "После discuss нет предлога. Если нужен about, используйте talk: talk about the date.",
              uz: "discuss dan keyin predlog kelmaydi. about kerak bo‘lsa, talk ishlating: talk about the date.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e1", kind: "mc", instr: CHOOSE,
          prompt: "Which is the most polite way to start negotiating a price?",
          options: [
            "Would you consider a small discount?",
            "Make it cheaper.",
            "This is far too expensive!",
            "Nobody would pay that much.",
          ], answer: 0,
          wrong: { 1: { en: "This is an order. Negotiation opens with a question.", ru: "Это приказ. Переговоры начинаются с вопроса.", uz: "Bu buyruq. Muzokara savol bilan boshlanadi." } },
          hint: { en: "Start with a question and would.", ru: "Начните с вопроса и would.", uz: "Savol va would bilan boshlang." },
          why: { en: "Would you consider…? gives the other person an easy way to say yes or no.", ru: "Would you consider…? оставляет собеседнику простую возможность согласиться или отказать.", uz: "Would you consider…? suhbatdoshga ha yoki yo‘q deyish uchun qulay imkon beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e2", kind: "mc", instr: CHOOSE,
          prompt: "“I could go up to four hundred.” What does the speaker mean?",
          options: [
            "Four hundred is his maximum.",
            "He wants to pay more than four hundred.",
            "He has already paid four hundred.",
            "He thinks the price is too low.",
          ], answer: 0,
          hint: { en: "go up to = raise my offer as far as…", ru: "go up to — поднять своё предложение до…", uz: "go up to — taklifini … gacha ko‘tarmoq." },
          why: { en: "I could go up to X = X is the highest I am willing to pay.", ru: "I could go up to X — больше X я платить не готов.", uz: "I could go up to X — X dan ortig‘iga to‘lashga tayyor emasman." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e3", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "Would you ___ a discount if we order fifty boxes?",
          answer: ["consider"],
          tr: { ru: "Вы бы рассмотрели скидку, если мы закажем пятьдесят коробок?", uz: "Agar ellikta quti buyurtma qilsak, chegirmani ko‘rib chiqarmidingiz?" },
          hint: { en: "Would you ___ = would you think about it?", ru: "Would you ___ — «вы бы подумали об этом?»", uz: "Would you ___ — «buni o‘ylab ko‘rarmidingiz?»" },
          why: { en: "Would you consider + noun or -ing: consider a discount, consider lowering the price.", ru: "Would you consider + существительное или -ing: consider a discount, consider lowering the price.", uz: "Would you consider + ot yoki -ing: consider a discount, consider lowering the price." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e4", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
          prompt: "How about ___ we pay half now and half on delivery?",
          answer: ["if"],
          tr: { ru: "А если мы заплатим половину сейчас и половину при доставке?", uz: "Agar yarmini hozir, yarmini yetkazib berishda to‘lasak-chi?" },
          hint: { en: "How about ___ we…? introduces a condition.", ru: "How about ___ we…? вводит условие.", uz: "How about ___ we…? shart kiritadi." },
          why: { en: "How about if + clause, or How about + -ing: How about paying half now?", ru: "How about if + придаточное или How about + -ing: How about paying half now?", uz: "How about if + ergash gap yoki How about + -ing: How about paying half now?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e5", kind: "match",
          instr: { en: "Match each sentence with what it does in a negotiation.", ru: "Соедините предложение с его ролью в переговорах.", uz: "Har bir gapni muzokaradagi vazifasi bilan moslang." },
          pairs: [
            { en: "Is there any room on the price?", m: { en: "opening the negotiation", ru: "начало переговоров", uz: "muzokarani boshlash" } },
            { en: "I could go up to four hundred.", m: { en: "making a counter-offer", ru: "встречное предложение", uz: "qarshi taklif qilish" } },
            { en: "If you pay in cash, I can lower it.", m: { en: "giving a condition", ru: "постановка условия", uz: "shart qo‘yish" } },
            { en: "Let's split the difference.", m: { en: "suggesting a compromise", ru: "предложение компромисса", uz: "murosa taklif qilish" } },
            { en: "That sounds fair. It's a deal.", m: { en: "closing the agreement", ru: "завершение сделки", uz: "kelishuvni yakunlash" } },
          ],
          hint: { en: "A negotiation usually moves in this order.", ru: "Переговоры обычно идут именно в таком порядке.", uz: "Muzokara odatda aynan shu tartibda boradi." },
          why: { en: "Open, counter-offer, condition, compromise, close — the five steps of any negotiation.", ru: "Начало, встречное предложение, условие, компромисс, завершение — пять шагов любых переговоров.", uz: "Boshlash, qarshi taklif, shart, murosa, yakun — har qanday muzokaraning besh bosqichi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e6", kind: "fill", instr: FILL_VERB,
          prompt: "If you ___ (take) three jackets, I can give you twenty per cent off.",
          answer: ["take"],
          tr: { ru: "Если возьмёте три куртки, я могу дать вам двадцать процентов скидки.", uz: "Agar uchta kurtka olsangiz, yigirma foiz chegirma bera olaman." },
          hint: { en: "First conditional: no will after if.", ru: "Первый тип условных: после if нет will.", uz: "Birinchi tur shart gap: if dan keyin will yo‘q." },
          why: { en: "if + present simple, then can / will + verb: If you take…, I can give…", ru: "if + Present Simple, затем can / will + глагол: If you take…, I can give…", uz: "if + Present Simple, keyin can / will + fe’l: If you take…, I can give…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which sentences are polite, useful negotiation language?",
          options: [
            "What's the best you can do?",
            "Could we meet halfway on this?",
            "You are trying to cheat me.",
            "I'm afraid that's a bit more than I wanted to spend.",
            "Take it or leave it!",
          ],
          answer: [0, 1, 3],
          hint: { en: "Polite negotiators ask questions and never accuse.", ru: "Вежливые переговорщики задают вопросы и никогда не обвиняют.", uz: "Xushmuomala muzokarachilar savol beradi va hech qachon ayblamaydi." },
          why: {
            en: "1, 2 and 4 keep the conversation open. 3 is an accusation and 5 ends the negotiation.",
            ru: "1, 2 и 4 оставляют разговор открытым. 3 — обвинение, 5 прекращает переговоры.",
            uz: "1, 2 va 4 suhbatni ochiq qoldiradi. 3 — ayblov, 5 esa muzokarani tugatadi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e8", kind: "fill",
          instr: { en: "Complete the closing phrase with two words.", ru: "Дополните заключительную фразу двумя словами.", uz: "Yakuniy iborani ikki so‘z bilan to‘ldiring." },
          prompt: "Five hundred with delivery? That sounds fair. ___ a deal.",
          answer: ["It's", "It is"],
          tr: { ru: "Пятьсот с доставкой? Звучит справедливо. Договорились.", uz: "Yetkazib berish bilan besh yuzmi? Adolatli ko‘rinadi. Kelishdik." },
          hint: { en: "The famous two-word way to close a deal.", ru: "Знаменитый способ закрыть сделку двумя словами.", uz: "Kelishuvni yopishning mashhur ikki so‘zli usuli." },
          why: { en: "It's a deal = I accept your terms. You can also say Agreed or Done.", ru: "It's a deal — я принимаю ваши условия. Можно также сказать Agreed или Done.", uz: "It's a deal — shartlaringizni qabul qilaman. Agreed yoki Done ham deyish mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e9", kind: "fix", instr: FIX,
          sentence: "Could you make me a discount on these two carpets?", at: 2, answer: ["give"],
          hint: { en: "A shop ___ you a discount.", ru: "Магазин ___ вам скидку.", uz: "Do‘kon sizga chegirma ___." },
          why: { en: "give somebody a discount. «Make a discount» is not English.", ru: "give somebody a discount. «Make a discount» — не по-английски.", uz: "give somebody a discount. «Make a discount» inglizcha emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e10", kind: "fix", instr: FIX,
          sentence: "Would you consider give us a longer deadline?", at: 3, answer: ["giving"],
          hint: { en: "consider + which form of the verb?", ru: "consider + какая форма глагола?", uz: "consider + fe’lning qaysi shakli?" },
          why: { en: "consider is followed by -ing: consider giving, consider lowering, consider changing.", ru: "После consider идёт -ing: consider giving, consider lowering, consider changing.", uz: "consider dan keyin -ing keladi: consider giving, consider lowering, consider changing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e11", kind: "fix", instr: FIX,
          sentence: "We are happy to meet you halfway in the price.", at: 7, answer: ["on"],
          hint: { en: "meet somebody halfway ___ something", ru: "meet somebody halfway ___ something", uz: "meet somebody halfway ___ something" },
          why: { en: "meet somebody halfway ON a price or a date.", ru: "meet somebody halfway ON a price or a date.", uz: "meet somebody halfway ON a price or a date." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e12", kind: "order", instr: ORDER_Q,
          words: ["Would", "you", "consider", "a", "small", "discount?"],
          tr: { ru: "Вы бы рассмотрели небольшую скидку?", uz: "Kichik chegirmani ko‘rib chiqarmidingiz?" },
          hint: { en: "Would + you + verb + noun?", ru: "Would + you + глагол + существительное?", uz: "Would + you + fe’l + ot?" },
          why: { en: "Would you consider + noun is the standard polite opening.", ru: "Would you consider + существительное — стандартное вежливое начало.", uz: "Would you consider + ot — standart xushmuomala boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e13", kind: "order", instr: ORDER_Q,
          words: ["How", "about", "if", "we", "split", "the", "difference?"],
          tr: { ru: "А если мы разделим разницу?", uz: "Agar farqni bo‘lib olsak-chi?" },
          hint: { en: "How about if + subject + verb?", ru: "How about if + подлежащее + глагол?", uz: "How about if + ega + fe’l?" },
          why: { en: "split the difference = agree on the price exactly in the middle.", ru: "split the difference — сойтись ровно на середине цены.", uz: "split the difference — narxning aynan o‘rtasida kelishmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e14", kind: "listen", instr: LISTEN,
          say: "Six hundred is a little more than I wanted to spend, but if you include delivery, I could go up to five hundred and fifty.",
          prompt: "What is the speaker offering?",
          options: [
            "Five hundred and fifty if delivery is included",
            "Six hundred with no conditions",
            "Nothing at all until next month",
            "Five hundred and fifty plus a delivery charge",
          ], answer: 0,
          wrong: { 3: { en: "She wants delivery included in the price, not added to it.", ru: "Она хочет, чтобы доставка входила в цену, а не прибавлялась к ней.", uz: "U yetkazib berish narxga qo‘shilishini emas, narx ichida bo‘lishini xohlaydi." } },
          hint: { en: "Listen for the condition after if.", ru: "Слушайте условие после if.", uz: "if dan keyingi shartga quloq soling." },
          why: { en: "The offer is conditional: a higher price only if delivery is free.", ru: "Предложение с условием: цена выше только при бесплатной доставке.", uz: "Taklif shartli: narx faqat yetkazib berish bepul bo‘lsa yuqoriroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e15", kind: "listen", instr: LISTEN,
          say: "Right, so we have agreed on three hundred and fifty, with delivery on Friday morning. That sounds fair to me.",
          prompt: "What is the speaker doing?",
          options: ["Closing the deal and repeating the terms", "Making a first offer", "Refusing the offer", "Asking for a bigger discount"], answer: 0,
          hint: { en: "Listen for we have agreed.", ru: "Слушайте we have agreed.", uz: "we have agreed ga quloq soling." },
          why: { en: "Repeating the terms out loud at the end stops misunderstandings later.", ru: "Повторение условий вслух в конце предотвращает недоразумения.", uz: "Oxirida shartlarni ovoz chiqarib takrorlash keyingi tushunmovchiliklarning oldini oladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-negotiate-e16", kind: "dict", instr: DICT,
          say: "Let's split the difference and say five hundred.",
          answer: ["Let's split the difference and say five hundred.", "Lets split the difference and say five hundred."],
          hint: { en: "Eight words. Let's has an apostrophe.", ru: "Восемь слов. В Let's есть апостроф.", uz: "Sakkizta so‘z. Let's da apostrof bor." },
          why: { en: "Let's = let us, and after it the verb has no to: let's split.", ru: "Let's = let us, и после него глагол без to: let's split.", uz: "Let's = let us, undan keyin fe’l to siz keladi: let's split." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play at work: you are Aziz, and you are asking a supplier for a better price and an earlier delivery. Read Aziz's lines aloud — stay friendly, use would and could, and close the deal clearly.",
          ru: "Ролевая игра на работе: вы — Азиз, вы просите поставщика о лучшей цене и более ранней доставке. Прочитайте реплики Азиза вслух — дружелюбно, с would и could, и чётко закройте сделку.",
          uz: "Ishdagi rolli o‘yin: siz Azizsiz, ta’minotchidan yaxshiroq narx va erta yetkazib berishni so‘rayapsiz. Azizning gaplarini ovoz chiqarib o‘qing — samimiy bo‘ling, would va could ishlating va kelishuvni aniq yakunlang.",
        },
        lines: [
          { who: "Aziz", voice: "m", text: "Thank you for the quotation. Would you consider a lower price if we order a hundred units?", tr: { ru: "Спасибо за расчёт. Вы бы рассмотрели более низкую цену, если мы закажем сто штук?", uz: "Hisob-kitob uchun rahmat. Agar yuzta buyurtma qilsak, pastroq narxni ko‘rib chiqarmidingiz?" } },
          { who: "Supplier", voice: "f2", text: "For a hundred units I could take off five per cent.", tr: { ru: "За сто штук я могла бы скинуть пять процентов.", uz: "Yuzta uchun besh foiz tushira olardim." } },
          { who: "Aziz", voice: "m", text: "I'm afraid five per cent is a bit less than we hoped. How about if we pay the whole amount in advance?", tr: { ru: "Боюсь, пять процентов — немного меньше, чем мы надеялись. А если мы оплатим всю сумму заранее?", uz: "Afsuski, besh foiz biz umid qilgandan biroz kamroq. Agar butun summani oldindan to‘lasak-chi?" } },
          { who: "Supplier", voice: "f2", text: "In that case I could make it eight per cent.", tr: { ru: "В таком случае я могла бы сделать восемь процентов.", uz: "Unday bo‘lsa, sakkiz foiz qila olardim." } },
          { who: "Aziz", voice: "m", text: "Let's split the difference: ten per cent, and you deliver before the fifteenth. Would that work for you?", tr: { ru: "Давайте разделим разницу: десять процентов, а вы доставляете до пятнадцатого. Вас устроит?", uz: "Keling, farqni bo‘lib olaylik: o‘n foiz, siz esa o‘n beshinchidan oldin yetkazib berasiz. Sizga ma’qulmi?" } },
          { who: "Supplier", voice: "f2", text: "Nine per cent and delivery on the fourteenth.", tr: { ru: "Девять процентов и доставка четырнадцатого.", uz: "To‘qqiz foiz va o‘n to‘rtinchida yetkazib berish." } },
          { who: "Aziz", voice: "m", text: "That sounds fair. It's a deal. So, a hundred units, nine per cent off, delivery on the fourteenth. I'll send the order today.", tr: { ru: "Звучит справедливо. Договорились. Итак, сто штук, скидка девять процентов, доставка четырнадцатого. Заказ отправлю сегодня.", uz: "Adolatli ko‘rinadi. Kelishdik. Demak, yuzta, to‘qqiz foiz chegirma, o‘n to‘rtinchida yetkazib berish. Buyurtmani bugun yuboraman." } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write about a negotiation you have had or would like to have (110–140 words). It can be at a bazaar, in a shop, with a landlord or at work. Say what you wanted, what the first price or condition was, what you offered, what condition you added, and how it ended.",
          ru: "Напишите о переговорах, которые у вас были или которые вы хотели бы провести (110–140 слов). Это может быть базар, магазин, разговор с арендодателем или работа. Расскажите, чего вы хотели, какой была первая цена или условие, что вы предложили, какое условие добавили и чем всё закончилось.",
          uz: "O‘zingiz o‘tkazgan yoki o‘tkazmoqchi bo‘lgan muzokara haqida yozing (110–140 so‘z). Bu bozor, do‘kon, uy egasi bilan suhbat yoki ish joyi bo‘lishi mumkin. Nimani xohlaganingiz, birinchi narx yoki shart qanday bo‘lgani, nima taklif qilganingiz, qanday shart qo‘shganingiz va qanday tugaganini yozing.",
        },
        tips: [
          { en: "Use at least four negotiation phrases: Would you consider…?, I could go up to…, How about if we…?, Let's split the difference, It's a deal.", ru: "Используйте минимум четыре фразы переговоров: Would you consider…?, I could go up to…, How about if we…?, Let's split the difference, It's a deal.", uz: "Kamida to‘rtta muzokara iborasini ishlating: Would you consider…?, I could go up to…, How about if we…?, Let's split the difference, It's a deal." },
          { en: "Add at least one condition with if + present simple (no will after if).", ru: "Добавьте хотя бы одно условие с if + Present Simple (после if нет will).", uz: "Kamida bitta shart qo‘shing: if + Present Simple (if dan keyin will yo‘q)." },
          { en: "Finish by repeating the terms you agreed on.", ru: "Закончите повтором условий, о которых договорились.", uz: "Kelishilgan shartlarni takrorlash bilan yakunlang." },
        ],
        model: "Last summer I bought a second-hand bicycle from a man in our neighbourhood in Tashkent. He wanted two million, which was a bit more than I wanted to spend, so I asked him whether there was any room on the price.\n\nHe said the bicycle was almost new and the price was fixed. I told him that I could go up to one million six hundred, and that I would pay in cash the same day. Then I added a condition: if he included the lock and the pump, I would not ask for anything else.\n\nHe thought about it and offered one million eight. In the end we split the difference and agreed on one million seven hundred, with the lock included. It was a fair deal, and I still ride that bicycle to college every morning.",
        modelTr: {
          ru: "Прошлым летом я купил подержанный велосипед у человека из нашего района в Ташкенте. Он хотел два миллиона, это было немного больше, чем я планировал потратить, поэтому я спросил, есть ли движение по цене. Он сказал, что велосипед почти новый и цена фиксированная. Я ответил, что могу дойти до миллиона шестисот и заплачу наличными в тот же день. Потом я добавил условие: если он отдаст замок и насос, я больше ничего просить не буду. Он подумал и предложил миллион восемьсот. В итоге мы разделили разницу и сошлись на миллионе семистах, вместе с замком. Сделка была честной, и я до сих пор каждое утро езжу на этом велосипеде в колледж.",
          uz: "O‘tgan yozda Toshkentdagi mahallamizdan bir kishidan ishlatilgan velosiped sotib oldim. U ikki million so‘radi, bu men mo‘ljallagandan biroz ko‘proq edi, shuning uchun narxda imkon bor-yo‘qligini so‘radim. U velosiped deyarli yangi ekanini va narx qat’iy ekanini aytdi. Men bir million olti yuzgacha ko‘tara olishimni va o‘sha kuni naqd to‘lashimni aytdim. Keyin shart qo‘shdim: agar u qulf va nasosni ham bersa, boshqa hech narsa so‘ramayman. U o‘ylab ko‘rdi va bir million sakkiz yuzni taklif qildi. Oxir-oqibat farqni bo‘lib, qulf bilan birga bir million yetti yuzga kelishdik. Adolatli kelishuv bo‘ldi va men hali ham har kuni ertalab o‘sha velosipedda kollejga boraman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-negotiate-q1", kind: "mc", instr: CHOOSE,
        prompt: "Would you consider ___ the price a little?",
        options: ["lowering", "to lower", "lower", "lowered"], answer: 0,
        hint: { en: "consider + which form?", ru: "consider + какая форма?", uz: "consider + qaysi shakl?" },
        why: { en: "consider is always followed by -ing.", ru: "После consider всегда идёт -ing.", uz: "consider dan keyin doim -ing keladi." },
      },
      {
        id: "b1-negotiate-q2", kind: "fill",
        instr: { en: "Complete with one word.", ru: "Дополните одним словом.", uz: "Bitta so‘z bilan to‘ldiring." },
        prompt: "Could you ___ me a discount if I buy two?",
        answer: ["give", "offer"],
        tr: { ru: "Вы могли бы дать мне скидку, если я куплю две?", uz: "Agar ikkita olsam, menga chegirma bera olasizmi?" },
        hint: { en: "Not make — the other verb.", ru: "Не make — другой глагол.", uz: "make emas — boshqa fe’l." },
        why: { en: "give / offer somebody a discount. «Make a discount» is wrong.", ru: "give / offer somebody a discount. «Make a discount» — ошибка.", uz: "give / offer somebody a discount. «Make a discount» noto‘g‘ri." },
      },
      {
        id: "b1-negotiate-q3", kind: "fix", instr: FIX,
        sentence: "She offered us a ten per cent reduce on the total.", at: 7, answer: ["reduction", "discount"],
        hint: { en: "After a ten per cent we need a noun.", ru: "После a ten per cent нужно существительное.", uz: "a ten per cent dan keyin ot kerak." },
        why: { en: "reduce is a verb; the noun is reduction. A discount is also correct here.", ru: "reduce — глагол; существительное — reduction. Здесь подходит и discount.", uz: "reduce — fe’l; oti — reduction. Bu yerda discount ham to‘g‘ri." },
      },
      {
        id: "b1-negotiate-q4", kind: "order", instr: ORDER,
        words: ["I", "could", "go", "up", "to", "four", "hundred."],
        tr: { ru: "Я мог бы дойти до четырёхсот.", uz: "To‘rt yuzgacha ko‘tara olaman." },
        hint: { en: "go up to + the highest amount.", ru: "go up to + максимальная сумма.", uz: "go up to + eng yuqori summa." },
        why: { en: "I could go up to X = X is my maximum offer.", ru: "I could go up to X — моё максимальное предложение.", uz: "I could go up to X — mening eng yuqori taklifim." },
      },
      {
        id: "b1-negotiate-q5", kind: "mc", instr: CHOOSE,
        prompt: "The seller wants 600, you offered 400. You both agree on 500. What have you done?",
        options: ["Split the difference", "Paid a deposit", "Asked for a refund", "Fixed the price"], answer: 0,
        hint: { en: "500 is exactly in the middle.", ru: "500 — ровно посередине.", uz: "500 — aynan o‘rtada." },
        why: { en: "split the difference = agree on the amount exactly between the two offers.", ru: "split the difference — сойтись ровно между двумя предложениями.", uz: "split the difference — ikkita taklif o‘rtasidagi summada kelishmoq." },
      },
    ],
  },
  {
    id: "b1-shopping-read", level: "b1", unit: "b1-u16", title: "Reading: smart shopping",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a 300-word article about shopping habits, find the main idea by skimming, scan for details, work out what the writer means without saying it directly, and guess the meaning of new words such as aisle, till and impulse buy from the context.",
      ru: "Вы научитесь читать статью на 300 слов о покупательских привычках: находить главную мысль беглым чтением, искать детали, понимать, что автор имеет в виду, не говоря прямо, и угадывать значение новых слов вроде aisle, till, impulse buy по контексту.",
      uz: "Siz xarid odatlari haqidagi 300 so‘zlik maqolani o‘qishni o‘rganasiz: tez ko‘z yugurtirib asosiy fikrni topish, tafsilotlarni qidirish, muallif to‘g‘ridan-to‘g‘ri aytmagan ma’noni anglash va aisle, till, impulse buy kabi yangi so‘zlarning ma’nosini matndan taxmin qilish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Three ways to read one article", ru: "Три способа читать одну статью", uz: "Bir maqolani o‘qishning uch usuli" },
        body: {
          en: "Good readers do not read every article in the same way. First skim it: read the title and the first sentence of each paragraph in about thirty seconds, and ask yourself “What is this text mainly about?” Then scan it: run your eyes over the text looking only for the detail you need (a number, a name, a place) without reading the other words. Finally, read closely the one or two paragraphs that matter, and look for inference — the ideas the writer suggests but never states. If a text says “a small, cheap treat feels like a reward”, the writer is suggesting that shops place sweets near the till on purpose, although that sentence does not say so. In exams, the hardest questions are always inference questions, so always ask: what is the writer trying to make me think?",
          ru: "Хорошие читатели читают разные статьи по-разному. Сначала просмотрите текст (skim): за тридцать секунд прочитайте заголовок и первое предложение каждого абзаца и спросите себя: «О чём в основном этот текст?» Затем просканируйте (scan): пробегите глазами, ища только нужную деталь (число, имя, место), не читая остальное. Наконец, внимательно прочитайте один-два важных абзаца и ищите подтекст (inference) — мысли, на которые автор намекает, но прямо их не высказывает. Если в тексте сказано «a small, cheap treat feels like a reward», автор намекает, что сладости у кассы стоят там намеренно, хотя прямо это не написано. На экзаменах самые трудные вопросы — именно на подтекст, поэтому всегда спрашивайте: к какой мысли автор меня подводит?",
          uz: "Yaxshi o‘quvchilar har bir maqolani bir xil o‘qimaydi. Avval ko‘z yugurtiring (skim): o‘ttiz soniyada sarlavha va har bir xatboshining birinchi gapini o‘qing va o‘zingizdan so‘rang: «Bu matn asosan nima haqida?» Keyin skanerlang (scan): faqat kerakli tafsilotni (son, ism, joy) izlab ko‘z yugurtiring, qolgan so‘zlarni o‘qimang. Nihoyat, muhim bir-ikki xatboshini diqqat bilan o‘qing va yashirin ma’noni (inference) qidiring — muallif ishora qilgan, lekin ochiq aytmagan fikrlarni. Agar matnda «a small, cheap treat feels like a reward» deyilsa, muallif shirinliklar kassa yonida ataylab qo‘yilganiga ishora qilyapti, garchi bu gap buni aytmasa ham. Imtihonlarda eng qiyin savollar — aynan yashirin ma’no savollari, shuning uchun doim so‘rang: muallif meni qanday fikrga olib kelyapti?",
        },
        rules: [
          {
            en: "Skim = get the main idea fast (title + first sentence of each paragraph).",
            ru: "Skim — быстро понять главную мысль (заголовок + первое предложение каждого абзаца).",
            uz: "Skim — asosiy fikrni tez tushunmoq (sarlavha + har bir xatboshining birinchi gapi).",
          },
          {
            en: "Scan = look for one detail only: a number, a date, a name. Do not read the rest.",
            ru: "Scan — искать только одну деталь: число, дату, имя. Остальное не читать.",
            uz: "Scan — faqat bitta tafsilotni qidirmoq: son, sana, ism. Qolganini o‘qimaslik.",
          },
          {
            en: "Inference = what the writer suggests, not what the writer says. Ask: why did the writer choose this example?",
            ru: "Inference — на что автор намекает, а не что прямо говорит. Спросите: зачем автор выбрал этот пример?",
            uz: "Inference — muallif ishora qilgan narsa, aytgani emas. So‘rang: muallif nega aynan shu misolni tanlagan?",
          },
          {
            en: "Careful with “not”, “few” and “rarely”: one small word can turn an answer from right to wrong.",
            ru: "Осторожно со словами «not», «few», «rarely»: одно маленькое слово может сделать верный ответ неверным.",
            uz: "«not», «few», «rarely» so‘zlariga ehtiyot bo‘ling: bitta kichik so‘z to‘g‘ri javobni noto‘g‘riga aylantiradi.",
          },
        ],
        pattern: "skim (main idea) → scan (details) → close reading (inference)",
      },
      {
        t: "explain",
        head: { en: "Guessing new words from the context", ru: "Как угадать новое слово по контексту", uz: "Yangi so‘zni matndan qanday taxmin qilish" },
        body: {
          en: "You do not need a dictionary for every new word. First decide what kind of word it is: a noun, a verb or an adjective. Then look for help around it. Examples after a word often explain it: “products at eye level — exactly where an adult's eyes rest”. Contrast words (but, however, rather than) tell you that the meaning is opposite to something nearby. Lists tell you that the word belongs to a group: “the fruit, the bread and the milk” are all food. Word parts help too: shopper is a person who shops, accidental comes from accident, and un- or in- makes a word negative (unusual, inexpensive). Finally, read the whole sentence again with your guess inside it. If the sentence still makes sense, your guess is probably good enough, and you can keep reading.",
          ru: "Словарь нужен не для каждого нового слова. Сначала определите часть речи: существительное, глагол или прилагательное. Затем ищите подсказки рядом. Примеры после слова часто его объясняют: «products at eye level — exactly where an adult's eyes rest». Слова противопоставления (but, however, rather than) подсказывают, что значение противоположно соседнему. Перечисления показывают, что слово входит в группу: «the fruit, the bread and the milk» — всё это еда. Помогают и части слова: shopper — тот, кто shops, accidental — от accident, а un- или in- делают слово отрицательным (unusual, inexpensive). Наконец, перечитайте всё предложение со своей догадкой внутри. Если смысл сохраняется, догадка, скорее всего, достаточно хороша, и можно читать дальше.",
          uz: "Har bir yangi so‘z uchun lug‘at kerak emas. Avval so‘zning turkumini aniqlang: ot, fe’l yoki sifat. Keyin atrofidagi yordamchi belgilarni qidiring. So‘zdan keyingi misollar ko‘pincha uni tushuntiradi: «products at eye level — exactly where an adult's eyes rest». Qarama-qarshilik so‘zlari (but, however, rather than) ma’no yondosh narsaga teskari ekanini bildiradi. Sanab o‘tish so‘zning guruhga kirishini ko‘rsatadi: «the fruit, the bread and the milk» — barchasi oziq-ovqat. So‘z qismlari ham yordam beradi: shopper — xarid qiladigan odam, accidental — accident dan, un- yoki in- esa so‘zni inkorga aylantiradi (unusual, inexpensive). Nihoyat, taxminingizni ichiga qo‘yib, butun gapni qayta o‘qing. Agar ma’no saqlansa, taxminingiz yetarlicha yaxshi va o‘qishni davom ettiraversangiz bo‘ladi.",
        },
        rules: [
          {
            en: "Examples and dashes explain: X — that is, Y · X, for example Y · X, such as Y",
            ru: "Примеры и тире объясняют: X — that is, Y · X, for example Y · X, such as Y",
            uz: "Misollar va tirelar tushuntiradi: X — that is, Y · X, for example Y · X, such as Y",
          },
          {
            en: "Contrast signals an opposite: but · however · rather than · while · on the other hand",
            ru: "Противопоставление указывает на противоположность: but · however · rather than · while · on the other hand",
            uz: "Qarama-qarshilik teskari ma’noni bildiradi: but · however · rather than · while · on the other hand",
          },
          {
            en: "Word parts: shop → shopper (person) · accident → accidental (adjective) · expensive → inexpensive (opposite)",
            ru: "Части слова: shop → shopper (человек) · accident → accidental (прилагательное) · expensive → inexpensive (противоположность)",
            uz: "So‘z qismlari: shop → shopper (odam) · accident → accidental (sifat) · expensive → inexpensive (teskari)",
          },
        ],
        pattern: "word class → clues around it → put your guess back in the sentence",
      },
      {
        t: "examples",
        items: [
          { en: "The fruit and vegetables are near the entrance, because bright colours put shoppers in a good mood.", tr: { ru: "Фрукты и овощи стоят у входа, потому что яркие цвета поднимают покупателям настроение.", uz: "Meva va sabzavotlar kirish joyiga yaqin turadi, chunki yorqin ranglar xaridorlarning kayfiyatini ko‘taradi." }, hl: "shoppers" },
          {
            en: "Milk and eggs are usually at the back, so customers walk down every aisle.", tr: { ru: "Молоко и яйца обычно в глубине зала, чтобы покупатели прошли по всем рядам.", uz: "Sut va tuxum odatda orqa tomonda bo‘ladi, shunda xaridorlar barcha javon oralari bo‘ylab yuradi." }, hl: "aisle",
            note: {
              en: "aisle is pronounced /aɪl/ — the s is silent, like in island.",
              ru: "aisle произносится /aɪl/ — буква s не читается, как в island.",
              uz: "aisle /aɪl/ deb o‘qiladi — s harfi o‘qilmaydi, xuddi island dagidek.",
            },
          },
          { en: "Products at eye level sell better than products near the floor.", tr: { ru: "Товары на уровне глаз продаются лучше, чем те, что у пола.", uz: "Ko‘z balandligidagi mahsulotlar polga yaqin turganlaridan yaxshiroq sotiladi." }, hl: "at eye level" },
          { en: "The sweets by the till are there for a reason.", tr: { ru: "Сладости у кассы стоят там не просто так.", uz: "Kassa yonidagi shirinliklar u yerda bejiz turmaydi." }, hl: "the till" },
          {
            en: "Very little about a supermarket is accidental.", tr: { ru: "В супермаркете почти ничего не бывает случайным.", uz: "Supermarketda deyarli hech narsa tasodifiy emas." }, hl: "accidental",
            note: {
              en: "accidental comes from accident: happening by chance, with no plan.",
              ru: "accidental — от accident: происходящий случайно, без плана.",
              uz: "accidental — accident dan: tasodifan, rejasiz sodir bo‘ladigan.",
            },
          },
          { en: "Writing a list before you leave home is still the best advice.", tr: { ru: "Составить список перед выходом из дома — всё ещё лучший совет.", uz: "Uydan chiqishdan oldin ro‘yxat tuzish — hali ham eng yaxshi maslahat." }, hl: "the best advice" },
          { en: "Compare the price per kilo rather than the price per packet.", tr: { ru: "Сравнивайте цену за килограмм, а не за пачку.", uz: "Qadoq narxini emas, kilogramm narxini solishtiring." }, hl: "rather than" },
          {
            en: "Many special offers are not actually cheaper.", tr: { ru: "Многие акции на самом деле не дешевле.", uz: "Ko‘p chegirma takliflari aslida arzonroq emas." }, hl: "special offers",
            note: {
              en: "The word actually means “in reality”, not «at the moment» — a classic false friend.",
              ru: "Слово actually значит «на самом деле», а не «актуально» — классический ложный друг.",
              uz: "actually so‘zi «aslida» degani, «hozirda» emas — mashhur soxta do‘st.",
            },
          },
          { en: "It is worth waiting a day or two before an expensive purchase.", tr: { ru: "Перед дорогой покупкой стоит подождать день-два.", uz: "Qimmat xariddan oldin bir-ikki kun kutish arziydi." }, hl: "worth waiting" },
          { en: "Hungry shoppers often buy more food than they need.", tr: { ru: "Голодные покупатели часто берут больше еды, чем им нужно.", uz: "Och xaridorlar ko‘pincha kerakligidan ko‘proq oziq-ovqat sotib oladi." }, hl: "more food than they need" },
          { en: "An impulse buy is something you did not plan to buy at all.", tr: { ru: "Импульсивная покупка — это то, что вы вообще не планировали покупать.", uz: "Impulsiv xarid — bu umuman sotib olishni rejalashtirmagan narsangiz." }, hl: "impulse buy" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "aisle", ipa: "/aɪl/", pos: "noun",
            def: { en: "the long narrow space between the shelves in a shop (the s is silent)", ru: "длинный узкий проход между полками в магазине (буква s не читается)", uz: "do‘kondagi javonlar orasidagi uzun tor yo‘lak (s harfi o‘qilmaydi)" },
            tr: { ru: "проход, ряд", uz: "javonlar orasidagi yo‘lak" },
            ex: "The drinks are in the third aisle on the left.", exTr: { ru: "Напитки в третьем ряду слева.", uz: "Ichimliklar chapdagi uchinchi yo‘lakda." },
          },
          {
            w: "till", ipa: "/tɪl/", pos: "noun",
            def: { en: "the place in a shop where you pay (British English)", ru: "место в магазине, где платят; касса (британский вариант)", uz: "do‘konda to‘lov qilinadigan joy; kassa (Britaniya varianti)" },
            tr: { ru: "касса", uz: "kassa" },
            ex: "There were six people waiting at the till.", exTr: { ru: "У кассы ждали шесть человек.", uz: "Kassada olti kishi kutib turardi." },
          },
          {
            w: "shelf", ipa: "/ʃelf/", pos: "noun",
            def: { en: "a flat board on a wall or in a shop where things are put (plural: shelves)", ru: "плоская доска на стене или в магазине, куда кладут вещи; полка (мн. ч.: shelves)", uz: "narsalar qo‘yiladigan devordagi yoki do‘kondagi yassi taxta; javon (ko‘plik: shelves)" },
            tr: { ru: "полка", uz: "javon, tokcha" },
            ex: "The cheapest rice is on the bottom shelf.", exTr: { ru: "Самый дешёвый рис — на нижней полке.", uz: "Eng arzon guruch pastki javonda." },
          },
          {
            w: "brand", ipa: "/brænd/", pos: "noun",
            def: { en: "the name of a product made by one particular company", ru: "название товара одной конкретной компании; бренд, марка", uz: "ma’lum bir kompaniya ishlab chiqaradigan mahsulot nomi; brend" },
            tr: { ru: "марка", uz: "brend" },
            ex: "This brand of tea is more expensive than the others.", exTr: { ru: "Эта марка чая дороже остальных.", uz: "Choyning bu brendi boshqalaridan qimmatroq." },
          },
          {
            w: "impulse buy", ipa: "/ˈɪm.pʌls baɪ/", pos: "noun",
            def: { en: "something you buy suddenly, without planning it", ru: "вещь, купленная внезапно, без плана; импульсивная покупка", uz: "rejasiz, to‘satdan sotib olingan narsa; impulsiv xarid" },
            tr: { ru: "импульсивная покупка", uz: "impulsiv xarid" },
            ex: "The chocolate was an impulse buy at the till.", exTr: { ru: "Шоколадка была импульсивной покупкой у кассы.", uz: "Shokolad kassada qilingan impulsiv xarid edi." },
          },
          {
            w: "special offer", ipa: "/ˌspeʃ.əl ˈɒf.ər/", pos: "noun",
            def: { en: "a lower price or an extra item for a short time", ru: "сниженная цена или дополнительный товар на короткое время; акция", uz: "qisqa muddatga pasaytirilgan narx yoki qo‘shimcha mahsulot; aksiya" },
            tr: { ru: "акция", uz: "aksiya" },
            ex: "Buy one, get one free is their special offer this week.", exTr: { ru: "«Два по цене одного» — их акция на этой неделе.", uz: "«Bittasini ol, ikkinchisi bepul» — bu haftadagi aksiyasi." },
          },
          {
            w: "treat", ipa: "/triːt/", pos: "noun",
            def: { en: "a small nice thing you buy to make yourself happy", ru: "маленькая приятная покупка, чтобы себя порадовать", uz: "o‘zingizni xursand qilish uchun olingan kichik yoqimli narsa" },
            tr: { ru: "маленькая радость", uz: "tansiq narsa" },
            ex: "A coffee on the way home is my weekly treat.", exTr: { ru: "Кофе по дороге домой — моя еженедельная маленькая радость.", uz: "Uyga ketishda ichgan qahva — haftalik tansiq odatim." },
          },
          {
            w: "accidental", ipa: "/ˌæk.sɪˈden.təl/", pos: "adjective",
            def: { en: "happening by chance, not planned", ru: "случайный, не запланированный", uz: "tasodifiy, rejalashtirilmagan" },
            tr: { ru: "случайный", uz: "tasodifiy" },
            ex: "The position of the bread is not accidental.", exTr: { ru: "Расположение хлеба не случайно.", uz: "Nonning joylashuvi tasodifiy emas." },
          },
          {
            w: "compare", ipa: "/kəmˈpeər/", pos: "verb",
            def: { en: "to look at two things to see how they are different", ru: "рассматривать две вещи, чтобы увидеть разницу; сравнивать", uz: "farqini ko‘rish uchun ikki narsaga qaramoq; solishtirmoq" },
            tr: { ru: "сравнивать", uz: "solishtirmoq" },
            ex: "Always compare the price per kilo.", exTr: { ru: "Всегда сравнивайте цену за килограмм.", uz: "Doim kilogramm narxini solishtiring." },
          },
          {
            w: "shopper", ipa: "/ˈʃɒp.ər/", pos: "noun",
            def: { en: "a person who is buying things in shops", ru: "человек, который делает покупки в магазинах", uz: "do‘konlarda xarid qilayotgan odam" },
            tr: { ru: "покупатель", uz: "xaridor" },
            ex: "On Saturdays the centre is full of shoppers.", exTr: { ru: "По субботам центр полон покупателей.", uz: "Shanba kunlari markaz xaridorlarga to‘lib ketadi." },
          },
          {
            w: "queue", ipa: "/kjuː/", pos: "noun",
            def: { en: "a line of people waiting for their turn (British English)", ru: "очередь людей, ждущих своей очереди (британский вариант)", uz: "navbatini kutayotgan odamlar qatori; navbat (Britaniya varianti)" },
            tr: { ru: "очередь", uz: "navbat" },
            ex: "There was a long queue at every till.", exTr: { ru: "У каждой кассы была длинная очередь.", uz: "Har bir kassada uzun navbat bor edi." },
          },
          {
            w: "reward", ipa: "/rɪˈwɔːd/", pos: "noun",
            def: { en: "something good you get because you have done something well", ru: "то приятное, что вы получаете за хорошо сделанное дело; награда", uz: "biror ishni yaxshi bajargan uchun olinadigan yaxshi narsa; mukofot" },
            tr: { ru: "награда", uz: "mukofot" },
            ex: "She bought the cake as a reward for a hard week.", exTr: { ru: "Она купила торт как награду за тяжёлую неделю.", uz: "U og‘ir hafta uchun mukofot sifatida tort sotib oldi." },
          },
        ],
      },
      {
        t: "reading",
        title: "The art of the shopping trip",
        text: "Walk into any large supermarket and you are walking into a carefully designed space. Very little about it is accidental. The fruit and vegetables are usually near the entrance, because fresh colours put shoppers in a good mood at the start of the trip. Bread is often baked in the shop itself, so that the smell travels down the aisles. Milk and eggs, which almost everybody needs, tend to be at the far end, so that customers walk past hundreds of other products on the way to them.\n\nShops also know a great deal about how we look at shelves. Products at eye level usually sell better than products near the floor, and well-known brands are often placed exactly where an adult's eyes rest. The sweets beside the till are there for a reason too: by the time we reach the queue, we are tired of making decisions, and a small, cheap treat feels like a reward.\n\nNone of this means that shoppers are helpless. A few simple habits make a surprising difference. Writing a list before you leave home, and buying only what is on it, is still the oldest and best advice. Eating before you shop helps as well, because hungry shoppers often buy more food than they need. Comparing the price per kilo rather than the price per packet shows which “special offer” is really cheaper — and quite a few of them are not. It is also worth waiting a day or two before any expensive purchase: an item that still feels necessary on Thursday was probably a good idea on Tuesday.\n\nPerhaps the most useful question is also the simplest. Before you carry something to the till, ask yourself: would I come back tomorrow and buy this again at full price? If the honest answer is no, the shop has done its job better than you have done yours.",
        note: {
          en: "Skim it first in thirty seconds. Then read it again slowly. The last sentence is an inference question in disguise: what exactly is “your job” as a shopper?",
          ru: "Сначала просмотрите текст за тридцать секунд. Затем перечитайте медленно. Последнее предложение — это скрытый вопрос на подтекст: в чём именно состоит «ваша работа» как покупателя?",
          uz: "Avval o‘ttiz soniyada ko‘z yugurtiring. Keyin sekin qayta o‘qing. Oxirgi gap — yashirin ma’no savoli: xaridor sifatida «sizning ishingiz» aynan nima?",
        },
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I bought these shoes on sale last week.", right: "I bought these shoes in the sale last week.",
            why: {
              en: "In British English things are reduced IN the sale. On sale can mean simply “available to buy”.",
              ru: "В британском английском товары дешевеют IN the sale. On sale может означать просто «продаётся».",
              uz: "Britaniya inglizchasida narsalar IN the sale da arzonlashadi. On sale esa shunchaki «sotuvda» degani bo‘lishi mumkin.",
            },
          },
          {
            wrong: "The assistant gave me some useful advices.", right: "The assistant gave me some useful advice.",
            why: {
              en: "advice is uncountable: some advice, a piece of advice — never «advices» or «an advice».",
              ru: "advice — неисчисляемое: some advice, a piece of advice — никогда «advices» или «an advice».",
              uz: "advice sanalmaydi: some advice, a piece of advice — «advices» yoki «an advice» bo‘lmaydi.",
            },
          },
          {
            wrong: "I made shopping on Saturday morning.", right: "I did some shopping on Saturday morning.",
            why: {
              en: "do the shopping or go shopping. Make is not used with shopping.",
              ru: "do the shopping или go shopping. С shopping слово make не используется.",
              uz: "do the shopping yoki go shopping. shopping bilan make ishlatilmaydi.",
            },
          },
          {
            wrong: "This packet is more cheaper than that one.", right: "This packet is cheaper than that one.",
            why: {
              en: "Never use more with a short comparative. Say cheaper, bigger, easier — not «more cheaper».",
              ru: "Нельзя ставить more перед короткой сравнительной формой. Говорите cheaper, bigger, easier — не «more cheaper».",
              uz: "Qisqa qiyosiy shakl oldidan more qo‘yilmaydi. cheaper, bigger, easier deng — «more cheaper» emas.",
            },
          },
          {
            wrong: "The expensive brands are on eye level.", right: "The expensive brands are at eye level.",
            why: {
              en: "The fixed phrase is at eye level, with at.",
              ru: "Устойчивое выражение — at eye level, с предлогом at.",
              uz: "Turg‘un ibora — at eye level, at predlogi bilan.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e1", kind: "mc", instr: CHOOSE,
          prompt: "What is the article mainly about?",
          options: [
            "How shops are designed and how shoppers can think for themselves",
            "Why supermarkets are cheaper than small shops",
            "The history of the supermarket",
            "How to complain about a bad product",
          ], answer: 0,
          wrong: { 1: { en: "The text never compares supermarket prices with small shops.", ru: "В тексте нигде не сравниваются цены супермаркетов и маленьких магазинов.", uz: "Matnda supermarket va kichik do‘kon narxlari solishtirilmagan." } },
          hint: { en: "Skim the title and the first sentence of each paragraph.", ru: "Просмотрите заголовок и первые предложения абзацев.", uz: "Sarlavha va xatboshilarning birinchi gaplariga ko‘z yugurtiring." },
          why: { en: "Paragraphs 1–2 explain the design of shops; paragraphs 3–4 give the shopper's answer.", ru: "Абзацы 1–2 объясняют устройство магазина; абзацы 3–4 дают ответ покупателя.", uz: "1–2-xatboshilar do‘kon tuzilishini tushuntiradi; 3–4-xatboshilar xaridorning javobini beradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e2", kind: "mc", instr: CHOOSE,
          prompt: "According to the article, why are the fruit and vegetables near the entrance?",
          options: [
            "Fresh colours put shoppers in a good mood.",
            "They are the cheapest products in the shop.",
            "They are too heavy to carry to the back.",
            "They must be kept near the door to stay cold.",
          ], answer: 0,
          hint: { en: "Scan paragraph one for the word mood.", ru: "Просканируйте первый абзац, ищите слово mood.", uz: "Birinchi xatboshini skanerlang, mood so‘zini qidiring." },
          why: { en: "“because fresh colours put shoppers in a good mood at the start of the trip”.", ru: "«because fresh colours put shoppers in a good mood at the start of the trip».", uz: "«because fresh colours put shoppers in a good mood at the start of the trip»." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e3", kind: "mc", instr: CHOOSE,
          prompt: "Why are milk and eggs usually at the far end of the shop?",
          options: [
            "So that customers walk past many other products",
            "Because they are the most popular products",
            "Because the fridges are cheaper there",
            "So that they are easy to find quickly",
          ], answer: 0,
          wrong: { 3: { en: "The opposite: the shop does not want you to find them quickly.", ru: "Наоборот: магазину не нужно, чтобы вы нашли их быстро.", uz: "Aksincha: do‘kon ularni tez topishingizni istamaydi." } },
          hint: { en: "What happens on the way to them?", ru: "Что происходит по пути к ним?", uz: "Ularga boraytganda nima sodir bo‘ladi?" },
          why: { en: "Almost everybody needs them, so the walk to them passes hundreds of other products.", ru: "Они нужны почти всем, поэтому путь к ним проходит мимо сотен других товаров.", uz: "Ular deyarli hammaga kerak, shuning uchun ularga boradigan yo‘l yuzlab boshqa mahsulotlar yonidan o‘tadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e4", kind: "mc", instr: CHOOSE,
          prompt: "Why, according to the writer, do sweets sell well beside the till?",
          options: [
            "Shoppers are tired of deciding and a cheap treat feels like a reward.",
            "Sweets are always on special offer there.",
            "Children choose everything in the queue.",
            "The sweets there are fresher than in the aisles.",
          ], answer: 0,
          hint: { en: "Read the end of paragraph two.", ru: "Прочитайте конец второго абзаца.", uz: "Ikkinchi xatboshining oxirini o‘qing." },
          why: { en: "By the queue we have made many decisions, so a small treat feels earned.", ru: "К моменту очереди мы приняли много решений, поэтому маленькая радость кажется заслуженной.", uz: "Navbatga yetguncha ko‘p qaror qabul qilamiz, shuning uchun kichik tansiq narsa haqqimizdek tuyuladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which pieces of advice does the article actually give?",
          options: [
            "Write a list and buy only what is on it.",
            "Eat something before you go shopping.",
            "Compare the price per kilo, not per packet.",
            "Never shop in a supermarket at all.",
            "Always buy the cheapest brand on the bottom shelf.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Scan paragraph three.", ru: "Просканируйте третий абзац.", uz: "Uchinchi xatboshini skanerlang." },
          why: {
            en: "1, 2 and 3 are in the text. The writer never says to avoid supermarkets, and never says the cheapest brand is always best.",
            ru: "1, 2 и 3 есть в тексте. Автор не призывает избегать супермаркетов и не утверждает, что самая дешёвая марка всегда лучшая.",
            uz: "1, 2 va 3 matnda bor. Muallif supermarketlardan voz kechishni aytmaydi va eng arzon brend doim yaxshi demaydi.",
          },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e6", kind: "mc", instr: CHOOSE,
          prompt: "“If the honest answer is no, the shop has done its job better than you have done yours.” What does the writer mean?",
          options: [
            "The shop has persuaded you to buy something you do not really want.",
            "The shop has given you excellent service.",
            "You should apply for a job in the shop.",
            "The shop has sold the product too cheaply.",
          ], answer: 0,
          wrong: { 1: { en: "This is not a compliment. The writer is warning the reader.", ru: "Это не комплимент. Автор предупреждает читателя.", uz: "Bu maqtov emas. Muallif o‘quvchini ogohlantiryapti." } },
          hint: { en: "What is the shop's job? What is the shopper's job?", ru: "В чём работа магазина? А работа покупателя?", uz: "Do‘konning ishi nima? Xaridorning ishi-chi?" },
          why: { en: "The shop's job is to sell; your job is to buy only what you need. If you would not buy it again, the shop won.", ru: "Работа магазина — продать; ваша — купить только нужное. Если вы не купили бы это снова, магазин победил.", uz: "Do‘konning ishi — sotish; sizniki — faqat keraklisini olish. Agar uni qaytadan olmasangiz, do‘kon yutgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e7", kind: "mc", instr: CHOOSE,
          prompt: "In the text, “the smell travels down the aisles” — what are aisles?",
          options: [
            "the passages between the shelves",
            "the shop's back rooms",
            "the shopping trolleys",
            "the windows at the front",
          ], answer: 0,
          hint: { en: "A smell can travel along them, and you walk down them.", ru: "По ним может распространяться запах, и по ним ходят.", uz: "Ular bo‘ylab hid tarqaladi va odamlar ular bo‘ylab yuradi." },
          why: { en: "An aisle /aɪl/ is the long space between two rows of shelves.", ru: "Aisle /aɪl/ — длинный проход между двумя рядами полок.", uz: "Aisle /aɪl/ — ikki qator javon orasidagi uzun yo‘lak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e8", kind: "match",
          instr: { en: "Match the words from the text with their meanings.", ru: "Соедините слова из текста с их значениями.", uz: "Matndagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "till", m: { en: "where you pay in a shop", ru: "место в магазине, где платят", uz: "do‘konda to‘lov qilinadigan joy" } },
            { en: "queue", m: { en: "a line of people waiting", ru: "очередь ожидающих людей", uz: "kutayotgan odamlar qatori" } },
            { en: "treat", m: { en: "a small nice thing you buy for yourself", ru: "маленькая приятная покупка для себя", uz: "o‘zingiz uchun olingan kichik yoqimli narsa" } },
            { en: "brand", m: { en: "a product name of one company", ru: "название товара одной компании", uz: "bitta kompaniyaning mahsulot nomi" } },
            { en: "accidental", m: { en: "happening by chance", ru: "происходящий случайно", uz: "tasodifan sodir bo‘ladigan" } },
            { en: "impulse buy", m: { en: "an unplanned purchase", ru: "незапланированная покупка", uz: "rejalashtirilmagan xarid" } },
          ],
          hint: { en: "Two of them are about the place where you pay.", ru: "Два из них связаны с местом оплаты.", uz: "Ulardan ikkitasi to‘lov joyiga tegishli." },
          why: { en: "These six words appear in almost every text about shopping.", ru: "Эти шесть слов встречаются почти в каждом тексте о покупках.", uz: "Bu oltita so‘z xarid haqidagi deyarli har bir matnda uchraydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e9", kind: "fill",
          instr: { en: "Complete with one word from the text.", ru: "Вставьте одно слово из текста.", uz: "Matndan bitta so‘z qo‘ying." },
          prompt: "Well-known brands are often placed at eye ___, where an adult's eyes rest.",
          answer: ["level"],
          tr: { ru: "Известные марки часто ставят на уровне глаз, туда, куда смотрит взрослый человек.", uz: "Mashhur brendlar ko‘pincha kattalarning ko‘zi tushadigan ko‘z balandligiga qo‘yiladi." },
          hint: { en: "eye ___ — a fixed phrase.", ru: "eye ___ — устойчивое выражение.", uz: "eye ___ — turg‘un ibora." },
          why: { en: "at eye level = at the height of a standing person's eyes.", ru: "at eye level — на высоте глаз стоящего человека.", uz: "at eye level — tik turgan odamning ko‘zi balandligida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e10", kind: "fill",
          instr: { en: "Complete with one word.", ru: "Вставьте одно слово.", uz: "Bitta so‘z qo‘ying." },
          prompt: "Compare the price ___ kilo, not the price of the packet.",
          answer: ["per", "a"],
          tr: { ru: "Сравнивайте цену за килограмм, а не цену пачки.", uz: "Qadoq narxini emas, bir kilogramm narxini solishtiring." },
          hint: { en: "A short Latin word meaning “for each”.", ru: "Короткое латинское слово со значением «за каждый».", uz: "«Har biri uchun» ma’nosidagi qisqa lotincha so‘z." },
          why: { en: "per kilo / per litre / per person = for each kilo, litre or person.", ru: "per kilo / per litre / per person — за каждый килограмм, литр, человека.", uz: "per kilo / per litre / per person — har bir kilogramm, litr, odam uchun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e11", kind: "fix", instr: FIX,
          sentence: "I bought these shoes on the sale last week.", at: 4, answer: ["in"],
          hint: { en: "Which preposition goes with the sale in British English?", ru: "Какой предлог идёт с the sale в британском английском?", uz: "Britaniya inglizchasida the sale bilan qaysi predlog keladi?" },
          why: { en: "in the sale = at a reduced price during a sale period.", ru: "in the sale — по сниженной цене во время распродажи.", uz: "in the sale — chegirma davrida pasaytirilgan narxda." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e12", kind: "fix", instr: FIX,
          sentence: "The assistant gave me some useful advices.", at: 6, answer: ["advice"],
          hint: { en: "Is advice countable?", ru: "advice — исчисляемое?", uz: "advice sanaladimi?" },
          why: { en: "advice is uncountable: some advice, a piece of advice, a lot of advice.", ru: "advice — неисчисляемое: some advice, a piece of advice, a lot of advice.", uz: "advice sanalmaydi: some advice, a piece of advice, a lot of advice." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e13", kind: "fix", instr: FIX,
          sentence: "Products at eye level sells better than products near the floor.", at: 4, answer: ["sell"],
          hint: { en: "What is the subject: products or level?", ru: "Что является подлежащим: products или level?", uz: "Ega qaysi: products yoki level?" },
          why: { en: "The subject is products (plural), so the verb has no -s: products sell.", ru: "Подлежащее — products (мн. ч.), поэтому глагол без -s: products sell.", uz: "Ega — products (ko‘plik), shuning uchun fe’l -s siz: products sell." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e14", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "shops", "put", "milk", "at", "the", "back?"],
          tr: { ru: "Почему магазины ставят молоко в глубине зала?", uz: "Nega do‘konlar sutni orqa tomonga qo‘yadi?" },
          hint: { en: "Why + do + subject + verb…?", ru: "Why + do + подлежащее + глагол…?", uz: "Why + do + ega + fe’l…?" },
          why: { en: "Present simple question: Why do shops put…? — put stays in the base form.", ru: "Вопрос в Present Simple: Why do shops put…? — put остаётся в начальной форме.", uz: "Present Simple savoli: Why do shops put…? — put asosiy shaklda qoladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e15", kind: "listen", instr: LISTEN,
          say: "It is worth waiting a day or two before any expensive purchase. An item that still feels necessary on Thursday was probably a good idea on Tuesday.",
          prompt: "What does the speaker suggest?",
          options: [
            "Wait a couple of days before buying something expensive.",
            "Buy expensive things only on Tuesdays.",
            "Never buy anything that costs a lot.",
            "Ask a friend before every purchase.",
          ], answer: 0,
          wrong: { 1: { en: "Tuesday and Thursday are only an example of waiting two days.", ru: "Вторник и четверг — лишь пример двухдневного ожидания.", uz: "Seshanba va payshanba — ikki kun kutishning shunchaki misoli." } },
          hint: { en: "Listen for worth waiting.", ru: "Слушайте worth waiting.", uz: "worth waiting ga quloq soling." },
          why: { en: "If you still want it two days later, it was a real need, not an impulse.", ru: "Если через два дня вещь всё ещё нужна, это была настоящая потребность, а не импульс.", uz: "Agar ikki kundan keyin ham kerak bo‘lsa, bu haqiqiy ehtiyoj bo‘lgan, impuls emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-shopping-read-e16", kind: "dict", instr: DICT,
          say: "Many special offers are not actually cheaper.",
          answer: ["Many special offers are not actually cheaper.", "Many special offers aren't actually cheaper."],
          hint: { en: "Six words. actually means “in reality”.", ru: "Шесть слов. actually значит «на самом деле».", uz: "Oltita so‘z. actually «aslida» degani." },
          why: { en: "Compare the price per kilo and quite a few offers stop looking cheap.", ru: "Сравните цену за килограмм — и многие акции перестанут казаться выгодными.", uz: "Kilogramm narxini solishtirsangiz, ko‘p aksiyalar arzon ko‘rinmay qoladi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read these pieces of shopping advice aloud. Then say which two you follow yourself and which one you never do.",
          ru: "Прочитайте вслух эти советы о покупках. Затем скажите, каким двум вы следуете сами, а какой никогда не соблюдаете.",
          uz: "Bu xarid maslahatlarini ovoz chiqarib o‘qing. Keyin qaysi ikkitasiga o‘zingiz amal qilishingizni va qaysi birini hech qachon bajarmasligingizni ayting.",
        },
        lines: [
          { voice: "f", text: "Write a list before you leave home, and buy only what is on it.", tr: { ru: "Составьте список перед выходом и покупайте только то, что в нём.", uz: "Uydan chiqishdan oldin ro‘yxat tuzing va faqat undagilarni oling." } },
          { voice: "m", text: "Never go shopping when you are hungry.", tr: { ru: "Никогда не ходите за покупками голодными.", uz: "Hech qachon och holda xaridga bormang." } },
          { voice: "f2", text: "Compare the price per kilo, not the price of the packet.", tr: { ru: "Сравнивайте цену за килограмм, а не цену упаковки.", uz: "Qadoq narxini emas, kilogramm narxini solishtiring." } },
          { voice: "m2", text: "Look at the bottom shelf as well as at eye level.", tr: { ru: "Смотрите и на нижнюю полку, а не только на уровень глаз.", uz: "Faqat ko‘z balandligiga emas, pastki javonga ham qarang." } },
          { voice: "f", text: "Wait two days before you buy anything expensive.", tr: { ru: "Подождите два дня, прежде чем купить что-то дорогое.", uz: "Qimmat narsa olishdan oldin ikki kun kuting." } },
          { voice: "m", text: "Before the till, ask yourself: would I buy this again at full price?", tr: { ru: "Перед кассой спросите себя: купил бы я это снова по полной цене?", uz: "Kassaga borishdan oldin o‘zingizdan so‘rang: buni to‘liq narxda yana olarmidim?" } },
        ],
      },
      {
        t: "write", min: 130,
        prompt: {
          en: "Write a short article for your college magazine called “How I shop” (130–160 words). Describe your own habits honestly: do you make a list, do you compare prices, when do you make impulse buys? Use at least three ideas from the text and say whether you agree with the writer.",
          ru: "Напишите небольшую статью для студенческого журнала под названием «Как я делаю покупки» (130–160 слов). Честно опишите свои привычки: составляете ли список, сравниваете ли цены, когда совершаете импульсивные покупки? Используйте минимум три идеи из текста и скажите, согласны ли вы с автором.",
          uz: "Kollej jurnali uchun «Men qanday xarid qilaman» nomli qisqa maqola yozing (130–160 so‘z). O‘z odatlaringizni rostgo‘ylik bilan tasvirlang: ro‘yxat tuzasizmi, narxlarni solishtirasizmi, impulsiv xaridlarni qachon qilasiz? Matndan kamida uchta fikrdan foydalaning va muallif bilan rozimisiz — ayting.",
        },
        tips: [
          { en: "Use words from the text: aisle, till, queue, shelf, brand, impulse buy, special offer.", ru: "Используйте слова из текста: aisle, till, queue, shelf, brand, impulse buy, special offer.", uz: "Matndagi so‘zlardan foydalaning: aisle, till, queue, shelf, brand, impulse buy, special offer." },
          { en: "Give one real example of an impulse buy of your own — it makes the article alive.", ru: "Приведите один настоящий пример своей импульсивной покупки — это оживит статью.", uz: "O‘zingizning bitta haqiqiy impulsiv xaridingizni misol qiling — bu maqolani jonlantiradi." },
          { en: "Finish with your opinion: do you agree that shops design everything on purpose?", ru: "Закончите своим мнением: согласны ли вы, что магазины всё продумывают намеренно?", uz: "Fikringiz bilan yakunlang: do‘konlar hamma narsani ataylab o‘ylab topadi deb hisoblaysizmi?" },
        ],
        model: "I used to think that I was a careful shopper, but this article has made me less sure. I do write a list, usually on my phone, and I almost always buy the milk and bread that are on it. The problem starts after that.\n\nI never compare the price per kilo, so I probably pay more for small packets than I need to. I also look only at eye level, and I have never once bent down to the bottom shelf, where the cheaper brands are. My worst habit is the queue: last Saturday I came home with two chocolate bars and a magazine that I had not planned to buy at all. That is a perfect impulse buy, and the sweets beside the till clearly work on me.\n\nI do agree with the writer that nothing in a supermarket is accidental. From now on I am going to try the two-day rule before anything expensive.",
        modelTr: {
          ru: "Раньше я думал, что я внимательный покупатель, но после этой статьи уже не так уверен. Я действительно пишу список, обычно в телефоне, и почти всегда покупаю молоко и хлеб из него. Проблемы начинаются потом. Я никогда не сравниваю цену за килограмм, поэтому, наверное, переплачиваю за маленькие упаковки. Ещё я смотрю только на уровень глаз и ни разу не наклонился к нижней полке, где стоят марки подешевле. Моя худшая привычка — очередь: в прошлую субботу я пришёл домой с двумя шоколадками и журналом, которые вообще не планировал покупать. Это идеальная импульсивная покупка, и сладости у кассы явно на меня действуют. Я согласен с автором, что в супермаркете нет ничего случайного. Отныне я буду пробовать правило двух дней перед любой дорогой покупкой.",
          uz: "Ilgari o‘zimni ehtiyotkor xaridor deb o‘ylardim, lekin bu maqoladan keyin unchalik ishonchim qolmadi. Men ro‘yxat yozaman, odatda telefonda, va undagi sut bilan nonni deyarli doim olaman. Muammo shundan keyin boshlanadi. Men hech qachon kilogramm narxini solishtirmayman, shuning uchun kichik qadoqlarga keragidan ko‘proq to‘layotgandirman. Yana faqat ko‘z balandligiga qarayman va arzonroq brendlar turadigan pastki javonga bironta ham marta egilmaganman. Eng yomon odatim — navbat: o‘tgan shanbada uyga umuman rejalashtirmagan ikkita shokolad va bitta jurnal bilan qaytdim. Bu haqiqiy impulsiv xarid va kassa yonidagi shirinliklar menga aniq ta’sir qiladi. Muallifning supermarketda hech narsa tasodifiy emas degan fikriga qo‘shilaman. Bundan buyon qimmat narsa olishdan oldin ikki kunlik qoidani sinab ko‘raman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-shopping-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "According to the article, which habit helps most?",
        options: [
          "Writing a list and buying only what is on it",
          "Shopping late in the evening",
          "Always choosing the best-known brand",
          "Paying in cash instead of by card",
        ], answer: 0,
        hint: { en: "The writer calls it the oldest and best advice.", ru: "Автор называет это самым старым и лучшим советом.", uz: "Muallif buni eng eski va eng yaxshi maslahat deb ataydi." },
        why: { en: "“Writing a list… is still the oldest and best advice.”", ru: "«Writing a list… is still the oldest and best advice».", uz: "«Writing a list… is still the oldest and best advice»." },
      },
      {
        id: "b1-shopping-read-q2", kind: "fill",
        instr: { en: "Complete with one word from the lesson.", ru: "Вставьте одно слово из урока.", uz: "Darsdan bitta so‘z qo‘ying." },
        prompt: "The chocolate by the ___ was an impulse buy, not something on my list.",
        answer: ["till", "queue"],
        tr: { ru: "Шоколадка у кассы была импульсивной покупкой, а не из моего списка.", uz: "Kassa yonidagi shokolad ro‘yxatdagi narsa emas, impulsiv xarid edi." },
        hint: { en: "The place in a British shop where you pay.", ru: "Место в британском магазине, где платят.", uz: "Britaniya do‘konida to‘lov qilinadigan joy." },
        why: { en: "till = the pay desk. The queue is the line of people in front of it.", ru: "till — касса. Queue — очередь перед ней.", uz: "till — kassa. Queue — uning oldidagi navbat." },
      },
      {
        id: "b1-shopping-read-q3", kind: "fix", instr: FIX,
        sentence: "In most supermarkets the best-known brands are on eye level.", at: 7, answer: ["at"],
        hint: { en: "Which preposition goes with eye level?", ru: "Какой предлог идёт с eye level?", uz: "eye level bilan qaysi predlog keladi?" },
        why: { en: "The fixed phrase is at eye level — the height where an adult's eyes rest.", ru: "Устойчивое выражение — at eye level: высота, на которой находятся глаза взрослого.", uz: "Turg‘un ibora — at eye level: kattalarning ko‘zi joylashgan balandlik." },
      },
      {
        id: "b1-shopping-read-q4", kind: "mc", instr: CHOOSE,
        prompt: "“An item that still feels necessary on Thursday was probably a good idea on Tuesday.” What is the writer's point?",
        options: [
          "Waiting two days shows whether you really need something.",
          "Thursday is the best day for shopping.",
          "Expensive items are never necessary.",
          "You should buy items twice to be sure.",
        ], answer: 0,
        hint: { en: "Count the days between Tuesday and Thursday.", ru: "Посчитайте дни между вторником и четвергом.", uz: "Seshanba bilan payshanba orasidagi kunlarni sanang." },
        why: { en: "Two days of waiting separate a real need from an impulse.", ru: "Два дня ожидания отделяют настоящую потребность от импульса.", uz: "Ikki kun kutish haqiqiy ehtiyojni impulsdan ajratadi." },
      },
      {
        id: "b1-shopping-read-q5", kind: "order", instr: ORDER,
        words: ["Hungry", "shoppers", "often", "buy", "more", "food", "than", "they", "need."],
        tr: { ru: "Голодные покупатели часто берут больше еды, чем им нужно.", uz: "Och xaridorlar ko‘pincha kerakligidan ko‘proq oziq-ovqat oladi." },
        hint: { en: "more + noun + than + clause.", ru: "more + существительное + than + придаточное.", uz: "more + ot + than + ergash gap." },
        why: { en: "more food than they need compares the amount bought with the amount needed.", ru: "more food than they need сравнивает купленное количество с нужным.", uz: "more food than they need sotib olingan miqdorni kerakli miqdor bilan solishtiradi." },
      },
    ],
  },
];
