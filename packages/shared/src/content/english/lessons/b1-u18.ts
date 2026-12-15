/* English Academy · unit b1-u18 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-travel-problems", level: "b1", unit: "b1-u18", title: "Travel problems",
    mins: 15, skills: ["vocabulary", "speaking", "listening"],
    goal: {
      en: "You will be able to talk about things that go wrong on a journey — a delay, a cancelled flight, a missed connection, lost luggage, an overbooked plane, a breakdown — and ask for a refund or compensation at a desk.",
      ru: "Вы научитесь рассказывать о том, что пошло не так в поездке: задержка, отменённый рейс, пропущенная пересадка, потерянный багаж, перепроданные билеты, поломка, — и просить возврат денег или компенсацию у стойки.",
      uz: "Siz sayohatda yuz beradigan muammolar haqida gapirishni o‘rganasiz: kechikish, bekor qilingan reys, o‘tkazib yuborilgan ulanish, yo‘qolgan yuk, ortiqcha sotilgan chiptalar, nosozlik — hamda ish stolida pul qaytarishni yoki tovon so‘rashni.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "When things go wrong", ru: "Когда что-то идёт не так", uz: "Ishlar yurishmaganda" },
        body: {
          en: "Most travel problems come from three verbs: delay, cancel and miss. A plane, train or bus is delayed (it leaves later than the timetable says) or it is cancelled (it does not go at all). If your first plane is late, you may miss your connection — the second plane or train you have to catch. Note the grammar: we almost always use be + delayed / cancelled / overbooked, because somebody or something does it to the flight. Delay and cancellation are also nouns: a two-hour delay, a last-minute cancellation. Cars and buses don't get delayed; they break down. When you cannot go on and cannot go home, you get stranded.",
          ru: "Почти все проблемы в поездке описываются тремя глаголами: delay, cancel и miss. Самолёт, поезд или автобус is delayed (вылетает позже расписания) или is cancelled (вообще не идёт). Если первый самолёт опаздывает, вы можете miss your connection — пропустить пересадку, то есть второй рейс. Обратите внимание на грамматику: почти всегда используется be + delayed / cancelled / overbooked, потому что действие совершают с рейсом. Delay и cancellation — ещё и существительные: a two-hour delay (двухчасовая задержка), a last-minute cancellation. Машины и автобусы не «задерживаются» — они break down (ломаются). А когда вы не можете ни ехать дальше, ни вернуться, вы get stranded (застреваете).",
          uz: "Sayohatdagi muammolarning aksariyati uchta fe’l bilan ifodalanadi: delay, cancel va miss. Samolyot, poyezd yoki avtobus is delayed (jadvaldan kechroq jo‘naydi) yoki is cancelled (umuman qatnamaydi). Agar birinchi samolyot kechiksa, siz miss your connection — ulanishni, ya’ni ikkinchi reysni o‘tkazib yuborishingiz mumkin. Grammatikaga e’tibor bering: deyarli har doim be + delayed / cancelled / overbooked ishlatiladi, chunki harakat reysning ustida bajariladi. Delay va cancellation ot ham bo‘ladi: a two-hour delay (ikki soatlik kechikish), a last-minute cancellation. Mashina va avtobuslar «kechikmaydi» — ular break down (buziladi). Na oldinga yura olmay, na ortga qayta olmay qolsangiz, siz get stranded bo‘lasiz.",
        },
        rules: [
          {
            en: "be delayed (not “delay”): The train was delayed by two hours. · There was a two-hour delay.",
            ru: "be delayed (а не «delay»): The train was delayed by two hours. · There was a two-hour delay.",
            uz: "be delayed («delay» emas): The train was delayed by two hours. · There was a two-hour delay.",
          },
          {
            en: "be cancelled (British spelling: cancel – cancelled – cancelled): Our flight has been cancelled.",
            ru: "be cancelled (британское написание: cancel – cancelled – cancelled): Our flight has been cancelled.",
            uz: "be cancelled (britancha yozilishi: cancel – cancelled – cancelled): Our flight has been cancelled.",
          },
          {
            en: "miss a bus / train / flight / connection. You lose things you can hold: a ticket, a passport, your keys.",
            ru: "miss a bus / train / flight / connection — опоздать на транспорт. Lose — потерять то, что можно держать в руках: билет, паспорт, ключи.",
            uz: "miss a bus / train / flight / connection — transportga kechikmoq. Lose — qo‘lda ushlab bo‘ladigan narsani yo‘qotmoq: chipta, pasport, kalit.",
          },
          {
            en: "break down (verb) → a breakdown (noun): The bus broke down. We had a breakdown near Jizzakh.",
            ru: "break down (глагол) → a breakdown (существительное): The bus broke down. We had a breakdown near Jizzakh.",
            uz: "break down (fe’l) → a breakdown (ot): The bus broke down. We had a breakdown near Jizzakh.",
          },
          {
            en: "be held up = be made late by something: We were held up by heavy traffic / at customs.",
            ru: "be held up = задержаться из-за чего-то: We were held up by heavy traffic / at customs.",
            uz: "be held up = biror narsa sababli kechikmoq: We were held up by heavy traffic / at customs.",
          },
        ],
        pattern: "be + delayed / cancelled / overbooked · miss a connection · break down → a breakdown",
      },
      {
        t: "explain",
        head: { en: "Sorting the problem out", ru: "Как решить проблему", uz: "Muammoni hal qilish" },
        body: {
          en: "At the desk you usually want one of two things. A refund is your money back, because you did not get the journey you paid for. Compensation is extra money for the trouble — for a long delay, for example. Many problems are covered by travel insurance, which you buy before the trip and claim on afterwards; keep every ticket and receipt. If your bag does not come off the plane, report the lost luggage at the airport before you leave it. Remember that luggage and baggage are uncountable: my luggage is heavy, not “my luggages are heavy”. And at the border you need a visa in your passport, and you go through customs, where officials may check your bags.",
          ru: "У стойки обычно нужно одно из двух. Refund — возврат денег, потому что вы не получили поездку, за которую заплатили. Compensation — дополнительные деньги за причинённые неудобства, например за долгую задержку. Многие проблемы покрывает travel insurance (туристическая страховка): её покупают до поездки, а потом по ней подают заявление (claim); сохраняйте все билеты и чеки. Если чемодан не выехал с самолёта, заявите о потерянном багаже (report the lost luggage) прямо в аэропорту. Помните: luggage и baggage неисчисляемые: my luggage is heavy, а не «my luggages are heavy». А на границе нужна виза (a visa) в паспорте, и вы проходите таможню (go through customs), где могут проверить сумки.",
          uz: "Ish stolida odatda ikkita narsadan biri kerak bo‘ladi. Refund — pulning qaytarilishi, chunki siz to‘lagan sayohatni ololmadingiz. Compensation — yetkazilgan noqulaylik, masalan, uzoq kechikish uchun beriladigan qo‘shimcha pul. Ko‘p muammolarni travel insurance (sayohat sug‘urtasi) qoplaydi: u sayohatdan oldin sotib olinadi, keyin esa unga ariza beriladi (claim); barcha chipta va cheklarni saqlang. Agar jomadoningiz samolyotdan chiqmasa, yo‘qolgan yuk haqida aeroportning o‘zida xabar bering (report the lost luggage). Esda tuting: luggage va baggage sanalmaydi: my luggage is heavy, «my luggages are heavy» emas. Chegarada esa pasportingizda viza (a visa) bo‘lishi kerak va siz bojxonadan o‘tasiz (go through customs), u yerda sumkalaringizni tekshirishlari mumkin.",
        },
        rules: [
          {
            en: "ask for / get a refund = your money back · claim compensation = extra money for the trouble",
            ru: "ask for / get a refund — вернуть свои деньги · claim compensation — потребовать компенсацию за неудобства",
            uz: "ask for / get a refund — pulni qaytarib olmoq · claim compensation — noqulaylik uchun tovon talab qilmoq",
          },
          {
            en: "luggage / baggage are uncountable: My luggage is lost. · a piece of luggage · two suitcases",
            ru: "luggage / baggage неисчисляемые: My luggage is lost. · a piece of luggage (одно место багажа) · two suitcases",
            uz: "luggage / baggage sanalmaydi: My luggage is lost. · a piece of luggage (bitta joy yuk) · two suitcases",
          },
          {
            en: "take out travel insurance before the trip · claim on your insurance after it",
            ru: "take out travel insurance — оформить страховку до поездки · claim on your insurance — подать по ней заявление после",
            uz: "take out travel insurance — sayohatdan oldin sug‘urta rasmiylashtirmoq · claim on your insurance — keyin unga ariza bermoq",
          },
          {
            en: "Useful at the desk: Excuse me, could you help me? My flight has been cancelled. What are my options?",
            ru: "Полезное у стойки: Excuse me, could you help me? My flight has been cancelled. What are my options? (Какие у меня варианты?)",
            uz: "Ish stolida foydali: Excuse me, could you help me? My flight has been cancelled. What are my options? (Qanday variantlarim bor?)",
          },
        ],
        pattern: "ask for a refund · claim compensation · report lost luggage · go through customs",
      },
      {
        t: "examples",
        items: [
          { en: "Our flight to Istanbul was delayed by four hours.", tr: { ru: "Наш рейс в Стамбул задержали на четыре часа.", uz: "Istanbulga reysimiz to‘rt soatga kechiktirildi." }, hl: "was delayed" },
          {
            en: "The airline cancelled the evening flight because of the snow.", tr: { ru: "Авиакомпания отменила вечерний рейс из-за снега.", uz: "Aviakompaniya qor tufayli kechki reysni bekor qildi." }, hl: "cancelled",
            note: {
              en: "Active: the airline cancelled it. Passive: the flight was cancelled. Both are common.",
              ru: "Актив: the airline cancelled it. Пассив: the flight was cancelled. Оба варианта употребительны.",
              uz: "Aniq nisbat: the airline cancelled it. Majhul: the flight was cancelled. Ikkalasi ham keng ishlatiladi.",
            },
          },
          { en: "If the first plane is late, I'll miss my connection in Dubai.", tr: { ru: "Если первый самолёт опоздает, я пропущу пересадку в Дубае.", uz: "Agar birinchi samolyot kechiksa, Dubaydagi ulanishni o‘tkazib yuboraman." }, hl: "miss my connection" },
          { en: "The flight was overbooked, so they put us on a later one.", tr: { ru: "На рейс продали слишком много билетов, поэтому нас посадили на более поздний.", uz: "Reysga ortiqcha chipta sotilgan edi, shuning uchun bizni keyingi reysga o‘tkazishdi." }, hl: "overbooked" },
          { en: "My luggage didn't arrive in Tashkent, so I filled in a form at the airport.", tr: { ru: "Мой багаж не прилетел в Ташкент, поэтому я заполнил бланк в аэропорту.", uz: "Yukim Toshkentga yetib kelmadi, shuning uchun aeroportda ariza to‘ldirdim." }, hl: "luggage didn't arrive" },
          {
            en: "Always take out travel insurance before a long trip.", tr: { ru: "Всегда оформляйте туристическую страховку перед долгой поездкой.", uz: "Uzoq sayohatdan oldin doim sayohat sug‘urtasini rasmiylashtiring." }, hl: "travel insurance",
            note: {
              en: "take out insurance = buy it. Later you claim on it if something happens.",
              ru: "take out insurance — оформить страховку. Потом по ней подают заявление (claim on it), если что-то случилось.",
              uz: "take out insurance — sug‘urta rasmiylashtirmoq. Keyin biror narsa yuz bersa, unga ariza beriladi (claim on it).",
            },
          },
          { en: "We were held up at customs for almost an hour.", tr: { ru: "Нас задержали на таможне почти на час.", uz: "Bizni bojxonada deyarli bir soat ushlab turishdi." }, hl: "held up" },
          { en: "Our bus broke down halfway to Samarkand.", tr: { ru: "Наш автобус сломался на полпути в Самарканд.", uz: "Avtobusimiz Samarqandga yarim yo‘lda buzildi." }, hl: "broke down" },
          { en: "Hundreds of passengers got stranded at the airport overnight.", tr: { ru: "Сотни пассажиров застряли в аэропорту на всю ночь.", uz: "Yuzlab yo‘lovchilar tun bo‘yi aeroportda qolib ketishdi." }, hl: "got stranded" },
          { en: "I asked for a refund, and in the end they paid compensation too.", tr: { ru: "Я попросил вернуть деньги, и в итоге мне выплатили ещё и компенсацию.", uz: "Men pulni qaytarishni so‘radim va oxir-oqibat ular tovon ham to‘lashdi." }, hl: "a refund" },
          { en: "You need a visa for some countries, and it can take weeks to get one.", tr: { ru: "В некоторые страны нужна виза, и её оформление может занять недели.", uz: "Ba’zi davlatlar uchun viza kerak va uni olish haftalab vaqt olishi mumkin." }, hl: "a visa" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "delay", ipa: "/dɪˈleɪ/", pos: "noun / verb",
            def: { en: "a time when something starts or arrives later than planned", ru: "время, на которое что-то началось или приехало позже плана; задержка", uz: "biror narsa rejadan kechroq boshlangan yoki yetib kelgan vaqt; kechikish" },
            tr: { ru: "задержка; задерживать", uz: "kechikish; kechiktirmoq" },
            ex: "There was a short delay before the train left.", exTr: { ru: "Перед отправлением поезда была небольшая задержка.", uz: "Poyezd jo‘nashidan oldin qisqa kechikish bo‘ldi." },
          },
          {
            w: "cancel", ipa: "/ˈkæn.səl/", pos: "verb",
            def: { en: "to decide that something planned will not happen", ru: "решить, что запланированное не состоится; отменить", uz: "rejalashtirilgan narsa bo‘lmasligiga qaror qilmoq; bekor qilmoq" },
            tr: { ru: "отменять", uz: "bekor qilmoq" },
            ex: "They cancelled the match because of the rain.", exTr: { ru: "Матч отменили из-за дождя.", uz: "O‘yinni yomg‘ir tufayli bekor qilishdi." },
          },
          {
            w: "miss", ipa: "/mɪs/", pos: "verb",
            def: { en: "to arrive too late for a bus, train or plane", ru: "прийти слишком поздно на автобус, поезд или самолёт; опоздать", uz: "avtobus, poyezd yoki samolyotga juda kech kelmoq; kechikmoq" },
            tr: { ru: "пропустить, опоздать на", uz: "o‘tkazib yubormoq, kechikmoq" },
            ex: "Hurry up, or we'll miss the last bus.", exTr: { ru: "Поторопись, иначе мы опоздаем на последний автобус.", uz: "Shoshil, aks holda oxirgi avtobusni o‘tkazib yuboramiz." },
          },
          {
            w: "connection", ipa: "/kəˈnek.ʃən/", pos: "noun",
            def: { en: "the next train, bus or plane that you change on to", ru: "следующий поезд, автобус или самолёт, на который вы пересаживаетесь; пересадка", uz: "siz o‘tiradigan keyingi poyezd, avtobus yoki samolyot; ulanish, o‘tish" },
            tr: { ru: "пересадка, стыковочный рейс", uz: "ulanish reysi" },
            ex: "We only had twenty minutes to catch our connection.", exTr: { ru: "У нас было всего двадцать минут на пересадку.", uz: "Ulanish reysiga yetib olishga atigi yigirma daqiqamiz bor edi." },
          },
          {
            w: "overbooked", ipa: "/ˌəʊ.vəˈbʊkt/", pos: "adjective",
            def: { en: "with more tickets sold than there are seats", ru: "с проданными билетами сверх числа мест; перепроданный", uz: "o‘rindiqlar sonidan ko‘proq chipta sotilgan", },
            tr: { ru: "перепроданный", uz: "ortiqcha chipta sotilgan" },
            ex: "The plane was overbooked and six people had to wait.", exTr: { ru: "На самолёт продали лишние билеты, и шестерым пришлось ждать.", uz: "Samolyotga ortiqcha chipta sotilgan edi va olti kishi kutishga majbur bo‘ldi." },
          },
          {
            w: "luggage", ipa: "/ˈlʌɡ.ɪdʒ/", pos: "noun (uncountable)",
            def: { en: "the bags and suitcases you travel with", ru: "сумки и чемоданы, с которыми вы путешествуете; багаж", uz: "siz bilan sayohat qiladigan sumka va jomadonlar; yuk" },
            tr: { ru: "багаж", uz: "yuk, bagaj" },
            ex: "All our luggage was still in Moscow.", exTr: { ru: "Весь наш багаж всё ещё был в Москве.", uz: "Butun yukimiz hali ham Moskvada edi." },
          },
          {
            w: "travel insurance", ipa: "/ˈtræv.əl ɪnˌʃɔː.rəns/", pos: "noun",
            def: { en: "money you pay before a trip so a company will pay if something goes wrong", ru: "деньги, которые платят до поездки, чтобы компания возместила убытки, если что-то случится; туристическая страховка", uz: "sayohatdan oldin to‘lanadigan pul: muammo yuz bersa, kompaniya zararni qoplaydi; sayohat sug‘urtasi" },
            tr: { ru: "туристическая страховка", uz: "sayohat sug‘urtasi" },
            ex: "Our travel insurance paid for the new tickets.", exTr: { ru: "Наша страховка оплатила новые билеты.", uz: "Sug‘urtamiz yangi chiptalar pulini to‘ladi." },
          },
          {
            w: "visa", ipa: "/ˈviː.zə/", pos: "noun",
            def: { en: "official permission in your passport to enter a country", ru: "официальное разрешение в паспорте на въезд в страну; виза", uz: "pasportingizdagi mamlakatga kirish uchun rasmiy ruxsat; viza" },
            tr: { ru: "виза", uz: "viza" },
            ex: "I applied for a student visa in April.", exTr: { ru: "Я подал заявление на студенческую визу в апреле.", uz: "Aprel oyida talaba vizasiga ariza berdim." },
          },
          {
            w: "customs", ipa: "/ˈkʌs.təmz/", pos: "noun (plural)",
            def: { en: "the place at a border where officials check what you are bringing in", ru: "место на границе, где проверяют, что вы ввозите; таможня", uz: "chegarada nima olib kirayotganingizni tekshiradigan joy; bojxona" },
            tr: { ru: "таможня", uz: "bojxona" },
            ex: "We went through customs without any problems.", exTr: { ru: "Мы прошли таможню без проблем.", uz: "Bojxonadan hech qanday muammosiz o‘tdik." },
          },
          {
            w: "breakdown", ipa: "/ˈbreɪk.daʊn/", pos: "noun",
            def: { en: "a time when a vehicle or machine stops working", ru: "случай, когда машина или механизм перестаёт работать; поломка", uz: "transport yoki mexanizm ishdan chiqqan holat; nosozlik" },
            tr: { ru: "поломка", uz: "nosozlik, buzilish" },
            ex: "A breakdown on the motorway cost us three hours.", exTr: { ru: "Поломка на трассе стоила нам трёх часов.", uz: "Katta yo‘ldagi nosozlik bizga uch soatga tushdi." },
          },
          {
            w: "get stranded", ipa: "/ˌɡet ˈstræn.dɪd/", pos: "phrase",
            def: { en: "to be stuck somewhere with no way to continue or go home", ru: "застрять где-то, не имея возможности ехать дальше или вернуться домой", uz: "biror joyda oldinga ham, ortga ham yura olmay qolmoq" },
            tr: { ru: "застрять", uz: "qolib ketmoq" },
            ex: "We got stranded in the mountains when the road closed.", exTr: { ru: "Мы застряли в горах, когда закрыли дорогу.", uz: "Yo‘l yopilganda tog‘larda qolib ketdik." },
          },
          {
            w: "refund", ipa: "/ˈriː.fʌnd/", pos: "noun",
            def: { en: "money given back to you for something you did not get or use", ru: "деньги, возвращённые за то, что вы не получили или не использовали; возврат", uz: "olmagan yoki foydalanmagan narsangiz uchun qaytarilgan pul" },
            tr: { ru: "возврат денег", uz: "pulning qaytarilishi" },
            ex: "The company gave me a full refund for the ticket.", exTr: { ru: "Компания вернула мне полную стоимость билета.", uz: "Kompaniya chipta pulini to‘liq qaytardi." },
          },
          {
            w: "compensation", ipa: "/ˌkɒm.penˈseɪ.ʃən/", pos: "noun (uncountable)",
            def: { en: "extra money paid to you because of trouble or loss", ru: "дополнительные деньги за причинённые неудобства или убытки; компенсация", uz: "noqulaylik yoki zarar uchun to‘lanadigan qo‘shimcha pul; tovon" },
            tr: { ru: "компенсация", uz: "tovon, kompensatsiya" },
            ex: "Passengers received compensation for the long delay.", exTr: { ru: "Пассажиры получили компенсацию за долгую задержку.", uz: "Yo‘lovchilar uzoq kechikish uchun tovon olishdi." },
          },
          {
            w: "be held up", ipa: "/ˌbi held ˈʌp/", pos: "phrase",
            def: { en: "to be made late by traffic, queues or checks", ru: "задержаться из-за пробок, очередей или проверок", uz: "tirbandlik, navbat yoki tekshiruvlar sababli kechikmoq" },
            tr: { ru: "задержаться", uz: "ushlanib qolmoq" },
            ex: "Sorry I'm late — I was held up in traffic.", exTr: { ru: "Извини за опоздание — я застрял в пробке.", uz: "Kechikkanim uchun uzr — tirbandlikda qolib ketdim." },
          },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Madina", voice: "f", text: "Excuse me, could you help me? My flight to Tashkent has been cancelled.", tr: { ru: "Извините, вы не могли бы мне помочь? Мой рейс в Ташкент отменили.", uz: "Kechirasiz, menga yordam bera olasizmi? Toshkentga reysim bekor qilindi." } },
          { who: "Agent", voice: "m", text: "I'm sorry about that. The snow has closed the runway. May I see your ticket?", tr: { ru: "Очень жаль. Снег закрыл взлётную полосу. Можно ваш билет?", uz: "Juda afsus. Qor uchish-qo‘nish yo‘lagini yopdi. Chiptangizni ko‘rsam bo‘ladimi?" } },
          { who: "Madina", voice: "f", text: "Here you are. Is there another flight tonight?", tr: { ru: "Вот, пожалуйста. Есть ли сегодня вечером другой рейс?", uz: "Mana, oling. Bugun kechqurun boshqa reys bormi?" } },
          { who: "Agent", voice: "m", text: "The nine o'clock is overbooked, I'm afraid. I can put you on the first flight tomorrow morning.", tr: { ru: "Боюсь, на девятичасовой продано слишком много билетов. Могу посадить вас на первый утренний рейс.", uz: "Afsuski, to‘qqizdagi reysga ortiqcha chipta sotilgan. Sizni ertalabki birinchi reysga o‘tkaza olaman." } },
          { who: "Madina", voice: "f", text: "And what about my luggage? It's already checked in.", tr: { ru: "А как же мой багаж? Он уже сдан.", uz: "Yukim-chi? U allaqachon topshirilgan." } },
          { who: "Agent", voice: "m", text: "It stays in the airport and travels with you. We'll also give you a hotel voucher for tonight.", tr: { ru: "Он остаётся в аэропорту и полетит с вами. Мы также дадим вам ваучер в гостиницу на сегодня.", uz: "U aeroportda qoladi va siz bilan birga uchadi. Shuningdek, bugunga mehmonxona vaucherini beramiz." } },
          { who: "Madina", voice: "f", text: "Thank you. Can I claim compensation as well?", tr: { ru: "Спасибо. А могу я ещё потребовать компенсацию?", uz: "Rahmat. Tovon ham talab qila olamanmi?" } },
          { who: "Agent", voice: "m", text: "Not for bad weather, I'm afraid. But if you prefer a refund, just fill in this form.", tr: { ru: "Боюсь, что нет — погода не считается. Но если хотите возврат денег, просто заполните этот бланк.", uz: "Afsuski, yomon ob-havo uchun yo‘q. Lekin pulni qaytarishni istasangiz, shu arizani to‘ldiring." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I lost the bus, so I was late.", right: "I missed the bus, so I was late.",
            why: {
              en: "You miss transport; you lose a ticket or a bag. Russian «пропустить/опоздать» and Uzbek «o‘tkazib yubormoq» are both miss here.",
              ru: "На транспорт опаздывают — miss. Lose — потерять билет или сумку. «Потерял автобус» по-английски не говорят.",
              uz: "Transportga nisbatan miss ishlatiladi; lose — chipta yoki sumkani yo‘qotmoq. «Avtobusni yo‘qotdim» deyilmaydi.",
            },
          },
          {
            wrong: "My flight was delay for two hours.", right: "My flight was delayed for two hours.",
            why: {
              en: "After be we need the third form: was delayed, was cancelled, was overbooked.",
              ru: "После be нужна третья форма: was delayed, was cancelled, was overbooked.",
              uz: "be dan keyin uchinchi shakl kerak: was delayed, was cancelled, was overbooked.",
            },
          },
          {
            wrong: "My luggages were lost at the airport.", right: "My luggage was lost at the airport.",
            why: {
              en: "luggage is uncountable: no -s and a singular verb. Count the pieces instead: two suitcases, three bags.",
              ru: "luggage неисчисляемое: без -s и с глаголом в единственном числе. Считают сами места: two suitcases, three bags.",
              uz: "luggage sanalmaydi: -s qo‘shilmaydi, fe’l birlikda bo‘ladi. O‘rniga joylarni sanang: two suitcases, three bags.",
            },
          },
          {
            wrong: "The airline gave me a compensation.", right: "The airline gave me compensation.",
            why: {
              en: "compensation is uncountable, so no a. You can say some compensation or €250 in compensation.",
              ru: "compensation неисчисляемое, поэтому без a. Можно сказать some compensation или 250 euros in compensation.",
              uz: "compensation sanalmaydi, shuning uchun a qo‘yilmaydi. some compensation yoki 250 euros in compensation deyish mumkin.",
            },
          },
          {
            wrong: "We were stranded in the airport two days.", right: "We were stranded at the airport for two days.",
            why: {
              en: "We say at the airport (a point on a journey), and for + a period of time.",
              ru: "Говорят at the airport (точка маршрута) и for + отрезок времени.",
              uz: "at the airport deyiladi (sayohatdagi nuqta) va for + vaqt oralig‘i qo‘yiladi.",
            },
          },
          {
            wrong: "I want to do a refund.", right: "I'd like to ask for a refund.",
            why: {
              en: "Collocation: ask for / get / receive a refund — never “do a refund”.",
              ru: "Устойчивое сочетание: ask for / get / receive a refund, но не «do a refund».",
              uz: "Turg‘un birikma: ask for / get / receive a refund, «do a refund» emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "overbooked", m: { en: "more tickets sold than seats", ru: "продано больше билетов, чем мест", uz: "o‘rindiqdan ko‘proq chipta sotilgan" } },
            { en: "a refund", m: { en: "your money back", ru: "возврат ваших денег", uz: "pulingizning qaytarilishi" } },
            { en: "compensation", m: { en: "extra money for the trouble", ru: "дополнительные деньги за неудобства", uz: "noqulaylik uchun qo‘shimcha pul" } },
            { en: "a breakdown", m: { en: "a vehicle stops working", ru: "транспорт перестал работать", uz: "transport ishdan chiqdi" } },
            { en: "get stranded", m: { en: "be stuck with no way to go on", ru: "застрять без возможности ехать дальше", uz: "oldinga yura olmay qolmoq" } },
          ],
          hint: { en: "Two of them are about money.", ru: "Два из них связаны с деньгами.", uz: "Ulardan ikkitasi pulga tegishli." },
          why: { en: "A refund returns what you paid; compensation is extra money for the trouble.", ru: "Refund возвращает уплаченное; compensation — дополнительные деньги за неудобства.", uz: "Refund to‘langan pulni qaytaradi; compensation — noqulaylik uchun qo‘shimcha pul." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e2", kind: "mc", instr: CHOOSE,
          prompt: "Our flight ___ because of thick fog.",
          options: ["was cancelled", "cancelled", "was cancel", "is cancelling"], answer: 0,
          wrong: {
            1: { en: "A flight cannot cancel itself — somebody cancels it, so we need the passive.", ru: "Рейс не может отменить сам себя — его отменяют, поэтому нужен пассив.", uz: "Reys o‘zini bekor qila olmaydi — uni bekor qilishadi, shuning uchun majhul nisbat kerak." },
            2: { en: "After be we need the third form: cancelled.", ru: "После be нужна третья форма: cancelled.", uz: "be dan keyin uchinchi shakl kerak: cancelled." },
          },
          hint: { en: "Who cancels a flight — the flight or the airline?", ru: "Кто отменяет рейс — сам рейс или авиакомпания?", uz: "Reysni kim bekor qiladi — reysning o‘zimi yoki aviakompaniyami?" },
          why: { en: "be + V3: the flight was cancelled (by the airline).", ru: "be + V3: the flight was cancelled (авиакомпанией).", uz: "be + V3: the flight was cancelled (aviakompaniya tomonidan)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e3", kind: "mc", instr: CHOOSE,
          prompt: "The traffic was terrible and I ___ my train.",
          options: ["missed", "lost", "failed", "left"], answer: 0,
          wrong: {
            1: { en: "lose = you no longer have something you can hold (a ticket, a bag).", ru: "lose — потерять то, что можно держать (билет, сумку).", uz: "lose — qo‘lda ushlab bo‘ladigan narsani yo‘qotmoq (chipta, sumka)." },
          },
          hint: { en: "Which verb goes with buses, trains and planes?", ru: "Какой глагол сочетается с автобусами, поездами и самолётами?", uz: "Qaysi fe’l avtobus, poyezd va samolyotlar bilan ishlatiladi?" },
          why: { en: "miss a train / bus / flight / connection = arrive too late for it.", ru: "miss a train / bus / flight / connection — опоздать на транспорт.", uz: "miss a train / bus / flight / connection — transportga kechikmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e4", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "The first plane landed late, so we missed our ___ in Istanbul.",
          answer: ["connection", "connecting flight"],
          tr: { ru: "Первый самолёт сел поздно, поэтому мы пропустили пересадку в Стамбуле.", uz: "Birinchi samolyot kech qo‘ndi, shuning uchun Istanbuldagi ulanish reysini o‘tkazib yubordik." },
          hint: { en: "The second flight you have to catch.", ru: "Второй рейс, на который нужно успеть.", uz: "Yetib olish kerak bo‘lgan ikkinchi reys." },
          why: { en: "miss your connection = be too late for the next train or plane.", ru: "miss your connection — не успеть на следующий поезд или самолёт.", uz: "miss your connection — keyingi poyezd yoki samolyotga ulgurmaslik." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e5", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "There was a two-hour ___ at the border, but nobody explained why.",
          answer: ["delay", "hold-up"],
          tr: { ru: "На границе была двухчасовая задержка, но никто не объяснил почему.", uz: "Chegarada ikki soatlik kechikish bo‘ldi, lekin hech kim sababini tushuntirmadi." },
          hint: { en: "A noun: a two-hour ___.", ru: "Существительное: a two-hour ___.", uz: "Ot: a two-hour ___." },
          why: { en: "a delay = extra waiting time. Note: a two-hour delay (no -s on hour).", ru: "a delay — лишнее время ожидания. Обратите внимание: a two-hour delay (без -s у hour).", uz: "a delay — qo‘shimcha kutish vaqti. E’tibor bering: a two-hour delay (hour ga -s qo‘shilmaydi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e6", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is correct?",
          options: ["My luggage is still in Moscow.", "My luggages are still in Moscow.", "My luggages is still in Moscow.", "A luggage is still in Moscow."], answer: 0,
          wrong: {
            1: { en: "luggage has no plural -s.", ru: "У luggage нет окончания -s во множественном числе.", uz: "luggage ko‘plikda -s olmaydi." },
            3: { en: "We cannot say a luggage; say a piece of luggage or a suitcase.", ru: "Нельзя сказать a luggage; говорят a piece of luggage или a suitcase.", uz: "a luggage deyilmaydi; a piece of luggage yoki a suitcase deyiladi." },
          },
          hint: { en: "Is luggage countable?", ru: "luggage исчисляемое?", uz: "luggage sanaladimi?" },
          why: { en: "luggage is uncountable: My luggage is…", ru: "luggage неисчисляемое: My luggage is…", uz: "luggage sanalmaydi: My luggage is…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Choose all the correct sentences.",
          options: [
            "The bus broke down near Jizzakh.",
            "We were held up by heavy traffic.",
            "They gave us a compensation.",
            "Hundreds of tourists got stranded in the mountains.",
            "The train was delay by an hour.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Check the uncountable noun and the passive form.", ru: "Проверьте неисчисляемое существительное и форму пассива.", uz: "Sanalmaydigan otni va majhul nisbat shaklini tekshiring." },
          why: { en: "gave us compensation (no a) and was delayed (be + V3) are the corrections.", ru: "Правильно: gave us compensation (без a) и was delayed (be + V3).", uz: "To‘g‘risi: gave us compensation (a siz) va was delayed (be + V3)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e8", kind: "order", instr: ORDER_Q,
          words: ["Why", "was", "your", "flight", "cancelled?"],
          tr: { ru: "Почему ваш рейс отменили?", uz: "Nima uchun reysingiz bekor qilindi?" },
          hint: { en: "Why + was + subject + V3?", ru: "Why + was + подлежащее + V3?", uz: "Why + was + ega + V3?" },
          why: { en: "A passive question: Why was your flight cancelled?", ru: "Вопрос в пассиве: Why was your flight cancelled?", uz: "Majhul nisbatdagi so‘roq: Why was your flight cancelled?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e9", kind: "order", instr: ORDER,
          words: ["The", "airline", "offered", "us", "a", "hotel", "for", "the", "night."],
          tr: { ru: "Авиакомпания предложила нам гостиницу на ночь.", uz: "Aviakompaniya bizga tunash uchun mehmonxona taklif qildi." },
          hint: { en: "offer somebody something.", ru: "offer somebody something — предложить кому-то что-то.", uz: "offer somebody something — kimgadir nimanidir taklif qilmoq." },
          why: { en: "offer + person + thing: The airline offered us a hotel for the night.", ru: "offer + человек + вещь: The airline offered us a hotel for the night.", uz: "offer + shaxs + narsa: The airline offered us a hotel for the night." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e10", kind: "order", instr: ORDER_Q,
          words: ["Does", "travel", "insurance", "cover", "a", "cancelled", "flight?"],
          tr: { ru: "Покрывает ли туристическая страховка отменённый рейс?", uz: "Sayohat sug‘urtasi bekor qilingan reysni qoplaydimi?" },
          hint: { en: "Does + subject + verb?", ru: "Does + подлежащее + глагол?", uz: "Does + ega + fe’l?" },
          why: { en: "Present simple question with does + the bare verb cover.", ru: "Вопрос в Present Simple: does + глагол без окончания (cover).", uz: "Present Simple so‘roq: does + qo‘shimchasiz fe’l (cover)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e11", kind: "fix", instr: FIX,
          sentence: "I lost my train because the taxi came very late.", at: 1, answer: ["missed"],
          hint: { en: "You cannot lose a train.", ru: "Поезд нельзя «потерять».", uz: "Poyezdni «yo‘qotib» bo‘lmaydi." },
          why: { en: "miss a train, not lose a train.", ru: "miss a train, а не lose a train.", uz: "miss a train, lose a train emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e12", kind: "fix", instr: FIX,
          sentence: "The airline cancel our flight two hours before take-off.", at: 2, answer: ["cancelled", "canceled"],
          hint: { en: "When did it happen?", ru: "Когда это произошло?", uz: "Bu qachon sodir bo‘ldi?" },
          why: { en: "The time is past (two hours before take-off), so we need cancelled.", ru: "Время прошедшее (two hours before take-off), поэтому нужно cancelled.", uz: "Vaqt o‘tgan zamonda (two hours before take-off), shuning uchun cancelled kerak." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e13", kind: "fix", instr: FIX,
          sentence: "We were held on by a long queue at passport control.", at: 3, answer: ["up"],
          hint: { en: "Which small word goes with be held?", ru: "Какое короткое слово идёт с be held?", uz: "be held bilan qaysi kichik so‘z keladi?" },
          why: { en: "be held up = be made late. There is no phrase “be held on”.", ru: "be held up — задержаться. Выражения «be held on» не существует.", uz: "be held up — kechikmoq. «be held on» degan ibora yo‘q." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e14", kind: "listen", instr: LISTEN,
          say: "I'm afraid the ten o'clock flight is overbooked, but I can put you on the one at midnight.",
          prompt: "What is the problem with the ten o'clock flight?",
          options: ["Too many tickets have been sold.", "It has been cancelled.", "It is delayed by two hours.", "The luggage is lost."], answer: 0,
          wrong: {
            1: { en: "The flight is going — the problem is the number of tickets.", ru: "Рейс выполняется — проблема в количестве билетов.", uz: "Reys uchadi — muammo chiptalar sonida." },
          },
          hint: { en: "Listen for one long adjective.", ru: "Прислушайтесь к одному длинному прилагательному.", uz: "Bitta uzun sifatga quloq soling." },
          why: { en: "overbooked = more tickets sold than there are seats.", ru: "overbooked — продано больше билетов, чем мест.", uz: "overbooked — o‘rindiqdan ko‘proq chipta sotilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e15", kind: "listen", instr: LISTEN,
          say: "Our bus broke down twenty kilometres from Samarkand, and we waited two hours for another one.",
          prompt: "Why did they wait two hours?",
          options: ["Their bus stopped working.", "They missed the bus.", "The road was closed.", "Their luggage was lost."], answer: 0,
          hint: { en: "What happened to the bus?", ru: "Что случилось с автобусом?", uz: "Avtobusga nima bo‘ldi?" },
          why: { en: "break down = stop working. They had a breakdown on the road.", ru: "break down — сломаться. У них случилась поломка в дороге.", uz: "break down — buzilmoq. Ular yo‘lda nosozlikka duch kelishdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-travel-problems-e16", kind: "dict", instr: DICT,
          say: "My luggage was lost, so I asked for compensation.",
          answer: ["My luggage was lost, so I asked for compensation."],
          hint: { en: "Nine words. Remember: luggage has no -s.", ru: "Девять слов. Помните: у luggage нет -s.", uz: "To‘qqizta so‘z. Esda tuting: luggage -s olmaydi." },
          why: { en: "luggage was (singular verb) and compensation with no a.", ru: "luggage was (глагол в ед. ч.) и compensation без a.", uz: "luggage was (fe’l birlikda) va compensation a siz." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "You are at an airport desk. Read the passenger's lines aloud, then swap and read the agent's lines. Try it again without looking.",
          ru: "Вы у стойки в аэропорту. Прочитайте вслух реплики пассажира, затем поменяйтесь и прочитайте реплики сотрудника. Повторите, не глядя в текст.",
          uz: "Siz aeroportdagi ish stolidasiz. Yo‘lovchining gaplarini ovoz chiqarib o‘qing, so‘ng almashib, xodimning gaplarini o‘qing. Keyin matnga qaramasdan takrorlang.",
        },
        lines: [
          { who: "Passenger", voice: "f", text: "Excuse me, my train has been cancelled. What are my options?", tr: { ru: "Извините, мой поезд отменили. Какие у меня варианты?", uz: "Kechirasiz, poyezdim bekor qilindi. Qanday variantlarim bor?" } },
          { who: "Agent", voice: "m", text: "You can take the next one at six, or we can give you a full refund.", tr: { ru: "Вы можете поехать следующим в шесть, или мы вернём вам полную стоимость.", uz: "Oltidagi keyingisiga chiqishingiz yoki biz pulni to‘liq qaytarishimiz mumkin." } },
          { who: "Passenger", voice: "f", text: "If I wait until six, I'll miss my connection in Bukhara.", tr: { ru: "Если я подожду до шести, то пропущу пересадку в Бухаре.", uz: "Oltigacha kutsam, Buxorodagi ulanishni o‘tkazib yuboraman." } },
          { who: "Agent", voice: "m", text: "Then I'll book you on tomorrow's early train and you can claim compensation online.", tr: { ru: "Тогда я запишу вас на завтрашний ранний поезд, а компенсацию можно запросить онлайн.", uz: "Unda sizni ertangi erta poyezdga yozaman, tovonni esa onlayn talab qilishingiz mumkin." } },
          { who: "Passenger", voice: "f", text: "That works for me. Could I have that in writing, please?", tr: { ru: "Это мне подходит. Можно получить это в письменном виде?", uz: "Bu menga to‘g‘ri keladi. Buni yozma ravishda olsam bo‘ladimi?" } },
        ],
      },
      {
        t: "write", min: 110,
        prompt: {
          en: "Write a message (110–150 words) to a friend about a journey that went wrong. Say where you were going, what the problem was (a delay, a cancellation, a missed connection, lost luggage, a breakdown…), what you did about it, and how it ended. Use at least five words from this lesson.",
          ru: "Напишите другу сообщение (110–150 слов) о поездке, в которой всё пошло не так. Расскажите, куда вы ехали, в чём была проблема (задержка, отмена, пропущенная пересадка, потерянный багаж, поломка…), что вы сделали и чем всё закончилось. Используйте не менее пяти слов из урока.",
          uz: "Do‘stingizga yurishmagan sayohat haqida xabar yozing (110–150 so‘z). Qayerga ketayotganingizni, muammo nima bo‘lganini (kechikish, bekor qilinish, o‘tkazib yuborilgan ulanish, yo‘qolgan yuk, nosozlik…), nima qilganingizni va hammasi qanday tugaganini yozing. Darsdagi kamida beshta so‘zdan foydalaning.",
        },
        tips: [
          { en: "Use the passive for the flight or train: it was delayed / cancelled / overbooked.", ru: "Для рейса или поезда используйте пассив: it was delayed / cancelled / overbooked.", uz: "Reys yoki poyezd uchun majhul nisbatdan foydalaning: it was delayed / cancelled / overbooked." },
          { en: "Tell the story in the past simple, and use the past perfect for what had happened before.", ru: "Рассказывайте в Past Simple, а для событий, случившихся раньше, используйте Past Perfect.", uz: "Voqeani Past Simple da hikoya qiling, undan oldin bo‘lgan narsalar uchun Past Perfect ishlating." },
          { en: "Finish with the result: In the end they gave us a refund / we got home at two in the morning.", ru: "Закончите результатом: In the end they gave us a refund / we got home at two in the morning.", uz: "Natija bilan yakunlang: In the end they gave us a refund / we got home at two in the morning." },
        ],
        model: "Hi Olga,\n\nYou won't believe our trip to Moscow last week. First, the taxi to the airport was held up by terrible traffic, and we almost missed the flight. Then, after two hours on the plane, the pilot told us that the airport was closed because of snow, so we landed in another city.\n\nWe were stranded there all night. The airline gave us sandwiches and a hotel voucher, but my suitcase stayed on the plane, so I slept in my clothes. Our flight the next morning was overbooked, and four passengers had to wait again.\n\nWe finally arrived twenty hours late, and my luggage came two days after that. I filled in a form at the desk and the company has promised compensation. Next time I'm definitely taking out travel insurance!\n\nWrite soon,\nAziz",
        modelTr: {
          ru: "Привет, Ольга! Ты не поверишь, как прошла наша поездка в Москву на прошлой неделе. Сначала такси в аэропорт застряло в ужасной пробке, и мы чуть не опоздали на рейс. Потом, через два часа полёта, пилот сообщил, что аэропорт закрыт из-за снега, и мы сели в другом городе. Мы застряли там на всю ночь. Авиакомпания выдала нам сэндвичи и ваучер в гостиницу, но мой чемодан остался в самолёте, так что я спал в одежде. На утренний рейс продали слишком много билетов, и четверым пассажирам снова пришлось ждать. В итоге мы прилетели с опозданием на двадцать часов, а багаж пришёл ещё через два дня. Я заполнил бланк у стойки, и компания обещала компенсацию. В следующий раз я точно оформлю страховку! Пиши, Азиз.",
          uz: "Salom, Olga! O‘tgan haftadagi Moskvaga sayohatimizga ishonmaysan. Avvaliga aeroportga ketayotgan taksi dahshatli tirbandlikda qolib ketdi va biz reysga deyarli kechikdik. Keyin, ikki soat uchgach, uchuvchi aeroport qor tufayli yopilganini aytdi va biz boshqa shaharga qo‘ndik. Biz u yerda tun bo‘yi qolib ketdik. Aviakompaniya bizga sendvich va mehmonxona vaucherini berdi, lekin jomadonim samolyotda qoldi, shuning uchun kiyimimda uxladim. Ertalabki reysga ortiqcha chipta sotilgan ekan va to‘rt yo‘lovchi yana kutishga majbur bo‘ldi. Oxir-oqibat yigirma soat kechikib yetib bordik, yukim esa undan ikki kun keyin keldi. Ish stolida ariza to‘ldirdim va kompaniya tovon va’da qildi. Keyingi safar albatta sayohat sug‘urtasini rasmiylashtiraman! Xat yoz, Aziz.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-travel-problems-q1", kind: "mc", instr: CHOOSE,
        prompt: "We got to the station at 9.05 and ___ the nine o'clock train.",
        options: ["missed", "lost", "left", "delayed"], answer: 0,
        hint: { en: "Arrive too late for a train = ?", ru: "Прийти слишком поздно на поезд — это?", uz: "Poyezdga juda kech kelmoq — bu?" },
        why: { en: "miss a train = arrive too late for it.", ru: "miss a train — опоздать на поезд.", uz: "miss a train — poyezdga kechikmoq." },
      },
      {
        id: "b1-travel-problems-q2", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "The company sent me a full ___ because the tour never happened.",
        answer: ["refund"],
        tr: { ru: "Компания вернула мне полную стоимость, потому что тур так и не состоялся.", uz: "Kompaniya menga to‘liq pul qaytardi, chunki tur umuman bo‘lmadi." },
        hint: { en: "Your money back.", ru: "Возврат ваших денег.", uz: "Pulingizning qaytarilishi." },
        why: { en: "a refund = the money you paid, returned to you.", ru: "a refund — возвращённые вам уплаченные деньги.", uz: "a refund — siz to‘lagan pulning qaytarilishi." },
      },
      {
        id: "b1-travel-problems-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Our flight was delayed by three hours.", "Our flight was delay by three hours.", "Our flight delayed by three hours.", "Our flight is delay by three hours."], answer: 0,
        hint: { en: "be + third form.", ru: "be + третья форма.", uz: "be + uchinchi shakl." },
        why: { en: "be delayed is a passive form: was delayed.", ru: "be delayed — пассивная форма: was delayed.", uz: "be delayed — majhul shakl: was delayed." },
      },
      {
        id: "b1-travel-problems-q4", kind: "fix", instr: FIX,
        sentence: "We were stranded in the airport for two days.", at: 3, answer: ["at"],
        hint: { en: "Which preposition goes with airport, station and bus stop on a journey?", ru: "Какой предлог используется с airport, station, bus stop в поездке?", uz: "Sayohatda airport, station, bus stop bilan qaysi predlog ishlatiladi?" },
        why: { en: "at the airport = a point on your journey. In the airport would mean inside the building.", ru: "at the airport — точка маршрута. In the airport означало бы «внутри здания».", uz: "at the airport — sayohatdagi nuqta. In the airport esa «bino ichida» degan ma’noni berardi." },
      },
      {
        id: "b1-travel-problems-q5", kind: "mc", instr: CHOOSE,
        prompt: "Our car stopped working on the road to Nukus. We had ___.",
        options: ["a breakdown", "a delay", "a refund", "a connection"], answer: 0,
        wrong: {
          1: { en: "A delay is extra waiting time, not a broken engine.", ru: "A delay — это лишнее время ожидания, а не сломанный двигатель.", uz: "A delay — qo‘shimcha kutish vaqti, buzilgan motor emas." },
        },
        hint: { en: "The noun from break down.", ru: "Существительное от break down.", uz: "break down dan yasalgan ot." },
        why: { en: "break down (verb) → have a breakdown (noun).", ru: "break down (глагол) → have a breakdown (существительное).", uz: "break down (fe’l) → have a breakdown (ot)." },
      },
    ],
  },
  {
    id: "b1-culture-words", level: "b1", unit: "b1-u18", title: "Culture and traditions",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to describe traditions, customs and celebrations with words like heritage, ritual, hospitality, ancestors and generation, explain superstitions and etiquette, and talk about cultural differences politely instead of calling them strange.",
      ru: "Вы научитесь описывать традиции, обычаи и праздники словами heritage, ritual, hospitality, ancestors, generation, объяснять приметы и правила этикета и вежливо говорить о культурных различиях, не называя их странными.",
      uz: "Siz an’analar, urf-odatlar va bayramlarni heritage, ritual, hospitality, ancestors, generation kabi so‘zlar bilan tasvirlashni, irim va odob qoidalarini tushuntirishni hamda madaniy farqlar haqida ularni g‘alati demasdan, xushmuomalalik bilan gapirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Tradition, custom, heritage, ritual", ru: "Tradition, custom, heritage, ritual", uz: "Tradition, custom, heritage, ritual" },
        body: {
          en: "These four words are close, but not the same. A tradition is something a family or a country has done for a long time and still does: a wedding tradition, a New Year tradition. A custom is the normal way of doing something in a place — it is often about behaviour: in Uzbekistan it is the custom to take off your shoes indoors. Heritage is everything a country has received from the past — buildings, music, language, food — and it is uncountable: our cultural heritage. A ritual is a fixed set of actions, often repeated in the same order at a ceremony. Useful verbs: keep, follow and preserve a tradition; pass it down from generation to generation; celebrate a holiday.",
          ru: "Эти четыре слова близки, но не одинаковы. A tradition — то, что семья или страна делает много лет и продолжает делать: a wedding tradition, a New Year tradition. A custom — принятый в каком-то месте способ что-то делать, часто о поведении: в Узбекистане принято (it is the custom) снимать обувь в доме. Heritage — всё, что страна получила из прошлого: здания, музыка, язык, еда; слово неисчисляемое: our cultural heritage (наше культурное наследие). A ritual — устойчивая последовательность действий, обычно повторяемая в одном порядке на церемонии. Полезные глаголы: keep, follow, preserve a tradition (хранить, соблюдать, сохранять традицию); pass it down from generation to generation (передавать из поколения в поколение); celebrate a holiday (отмечать праздник).",
          uz: "Bu to‘rt so‘z yaqin, lekin bir xil emas. A tradition — oila yoki mamlakat ko‘p yillardan beri qilib kelayotgan va hamon qiladigan narsa: a wedding tradition, a New Year tradition. A custom — biror joyda qabul qilingan ish tutish tarzi, ko‘pincha xulq-atvorga oid: O‘zbekistonda uyda poyabzalni yechish odat (it is the custom). Heritage — mamlakat o‘tmishdan olgan hamma narsa: binolar, musiqa, til, taom; bu so‘z sanalmaydi: our cultural heritage (madaniy merosimiz). A ritual — marosimda bir xil tartibda takrorlanadigan aniq harakatlar ketma-ketligi. Foydali fe’llar: keep, follow, preserve a tradition (an’anani saqlamoq, unga amal qilmoq); pass it down from generation to generation (avloddan avlodga o‘tkazmoq); celebrate a holiday (bayramni nishonlamoq).",
        },
        rules: [
          {
            en: "keep / follow / preserve a tradition · break with a tradition (stop it)",
            ru: "keep / follow / preserve a tradition — хранить, соблюдать, сохранять традицию · break with a tradition — отказаться от неё",
            uz: "keep / follow / preserve a tradition — an’anani saqlamoq, unga amal qilmoq · break with a tradition — undan voz kechmoq",
          },
          {
            en: "pass something down from generation to generation (no article between the two nouns)",
            ru: "pass something down from generation to generation — передавать из поколения в поколение (без артикля между существительными)",
            uz: "pass something down from generation to generation — avloddan avlodga o‘tkazmoq (ikki ot orasida artikl yo‘q)",
          },
          {
            en: "heritage and hospitality are uncountable: rich heritage, warm hospitality (not “a hospitality”).",
            ru: "heritage и hospitality неисчисляемые: rich heritage, warm hospitality (но не «a hospitality»).",
            uz: "heritage va hospitality sanalmaydi: rich heritage, warm hospitality («a hospitality» emas).",
          },
          {
            en: "False friend: a costume is clothes you wear (a national costume); a custom is a way of behaving.",
            ru: "Ложный друг: a costume — одежда (national costume, национальный костюм); a custom — обычай.",
            uz: "Soxta do‘st: a costume — kiyim (national costume — milliy kiyim); a custom — urf-odat.",
          },
        ],
        pattern: "a tradition / a custom / a ritual (countable) · heritage · hospitality (uncountable)",
      },
      {
        t: "explain",
        head: { en: "Superstitions, etiquette and talking about differences", ru: "Приметы, этикет и разговор о различиях", uz: "Irimlar, odob va farqlar haqida gapirish" },
        body: {
          en: "A superstition is a belief that something brings good or bad luck: many people think that whistling inside the house brings bad luck. Etiquette is the set of polite rules in a society — how you greet people, where you sit, when you start eating. Something is a taboo when people feel you must never do or say it. Cultures differ, and the words you choose matter. Avoid saying “That's strange” or “That's weird”; English speakers hear that as a criticism. Say instead: That's interesting — we do it differently. · In my culture, we usually… · It's considered rude to point at someone. · I didn't know that; thank you for explaining.",
          ru: "A superstition — вера в то, что что-то приносит удачу или несчастье: многие считают, что свистеть в доме — к неудаче. Etiquette — свод правил вежливости в обществе: как здороваться, где садиться, когда начинать есть. Что-то является taboo, когда это считается абсолютно недопустимым. Культуры различаются, и выбор слов важен. Не говорите «That's strange» или «That's weird» — англоговорящие слышат в этом осуждение. Лучше: That's interesting — we do it differently. · In my culture, we usually… · It's considered rude to point at someone. (Считается невежливым показывать на человека пальцем.) · I didn't know that; thank you for explaining.",
          uz: "A superstition — biror narsa omad yoki omadsizlik keltiradi degan ishonch: ko‘pchilik uy ichida hushtak chalish omadsizlik keltiradi deb o‘ylaydi. Etiquette — jamiyatdagi odob qoidalari majmui: qanday salomlashish, qayerga o‘tirish, ovqatni qachon boshlash. Biror narsa taboo bo‘ladi, agar uni qilish yoki aytish mutlaqo mumkin emas deb hisoblansa. Madaniyatlar har xil, so‘z tanlash esa muhim. «That's strange» yoki «That's weird» demang — ingliz tilida bu tanqid kabi eshitiladi. Yaxshisi: That's interesting — we do it differently. · In my culture, we usually… · It's considered rude to point at someone. (Odamga barmoq bilan ko‘rsatish qo‘pollik hisoblanadi.) · I didn't know that; thank you for explaining.",
        },
        rules: [
          {
            en: "It's considered rude / polite to + verb: It's considered polite to bring a small gift.",
            ru: "It's considered rude / polite to + глагол: It's considered polite to bring a small gift. (Считается вежливым принести небольшой подарок.)",
            uz: "It's considered rude / polite to + fe’l: It's considered polite to bring a small gift. (Kichik sovg‘a olib kelish odobdan hisoblanadi.)",
          },
          {
            en: "In my culture / Where I come from, we usually… — a good, neutral way to compare.",
            ru: "In my culture / Where I come from, we usually… — хороший нейтральный способ сравнить.",
            uz: "In my culture / Where I come from, we usually… — taqqoslashning yaxshi, betaraf usuli.",
          },
          {
            en: "Not “It's strange” but “It's different from what I'm used to” or “That's new to me”.",
            ru: "Не «It's strange», а «It's different from what I'm used to» или «That's new to me».",
            uz: "«It's strange» emas, balki «It's different from what I'm used to» yoki «That's new to me».",
          },
          {
            en: "respect / understand other people's customs · be open to new ideas",
            ru: "respect / understand other people's customs — уважать и понимать чужие обычаи · be open to new ideas — быть открытым новому",
            uz: "respect / understand other people's customs — o‘zgalar odatlarini hurmat qilmoq va tushunmoq · be open to new ideas — yangilikka ochiq bo‘lmoq",
          },
        ],
        pattern: "It's considered rude to… · In my culture, we usually… · That's interesting — we do it differently.",
      },
      {
        t: "reading",
        title: "The dasturxon",
        text: "In Uzbek homes, the most important piece of furniture is not a table or a sofa: it is the dasturxon, the cloth that is spread out before a meal. Bread, sweets, nuts and dried fruit appear on it long before the hot food, and tea is poured again and again, always by the youngest person at the table.\n\nHospitality here is not a performance for guests; it is a habit passed down from generation to generation. A neighbour who comes to borrow sugar will be asked to sit down and will stay for an hour. Guests are never allowed to leave hungry, and a host who lets that happen loses face.\n\nThere are small rules, too. You break bread with your hands and never put a loaf upside down. You pour only a little tea into a guest's bowl, because filling it to the top quietly suggests that you want them to drink up and go. Foreign visitors sometimes find that strange, until someone explains it. Then it becomes one more piece of heritage that a family is happy to share.",
        tr: {
          ru: "В узбекском доме главный предмет обстановки — не стол и не диван, а дастурхан: скатерть, которую расстилают перед едой. Хлеб, сладости, орехи и сухофрукты появляются на нём задолго до горячего, а чай наливают снова и снова — и всегда это делает самый младший за столом.\n\nГостеприимство здесь — не представление для гостей, а привычка, передающаяся из поколения в поколение. Соседку, зашедшую за сахаром, попросят присесть, и она останется на час. Гостям никогда не дадут уйти голодными, а хозяин, допустивший такое, теряет лицо.\n\nЕсть и маленькие правила. Хлеб ломают руками и никогда не кладут лепёшку перевёрнутой. Чая гостю наливают совсем немного, потому что полная пиала тихо намекает: допивай и иди. Иностранцам это иногда кажется странным — пока им не объяснят. А потом это становится ещё одной частью наследия, которой семья рада поделиться.",
          uz: "O‘zbek uyida eng muhim jihoz stol yoki divan emas — bu dasturxon, ovqatdan oldin yoziladigan mato. Non, shirinliklar, yong‘oq va quruq mevalar unga issiq taomdan ancha oldin qo‘yiladi, choy esa qayta-qayta quyiladi va buni doim dasturxondagi eng yosh kishi qiladi.\n\nBu yerda mehmondo‘stlik mehmonlar uchun ko‘rsatiladigan tomosha emas; u avloddan avlodga o‘tib kelayotgan odat. Shakar so‘rab kirgan qo‘shnini o‘tirishga taklif qilishadi va u bir soat qoladi. Mehmonlarning och ketishiga hech qachon yo‘l qo‘yilmaydi, bunga yo‘l qo‘ygan mezbon esa obro‘sini yo‘qotadi.\n\nKichik qoidalar ham bor. Nonni qo‘l bilan sindirishadi va hech qachon teskari qo‘yishmaydi. Mehmonning piyolasiga ozgina choy quyiladi, chunki to‘ldirib quyish «ichib bo‘ling-u, keting» degan ohista ishora. Chet ellik mehmonlarga bu ba’zan g‘alati tuyuladi — kimdir tushuntirib bermaguncha. Keyin esa bu oila bajonidil baham ko‘radigan yana bir meros bo‘lib qoladi.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "Spreading the dasturxon before a meal is an old custom.", tr: { ru: "Расстилать дастурхан перед едой — старинный обычай.", uz: "Ovqatdan oldin dasturxon yozish — qadimiy odat." }, hl: "an old custom" },
          { en: "These songs have been passed down from generation to generation.", tr: { ru: "Эти песни передавались из поколения в поколение.", uz: "Bu qo‘shiqlar avloddan avlodga o‘tib kelgan." }, hl: "from generation to generation" },
          {
            en: "Samarkand and Bukhara are an important part of our cultural heritage.", tr: { ru: "Самарканд и Бухара — важная часть нашего культурного наследия.", uz: "Samarqand va Buxoro madaniy merosimizning muhim qismidir." }, hl: "cultural heritage",
            note: {
              en: "heritage is uncountable: much heritage, our heritage, but never “heritages”.",
              ru: "heritage неисчисляемое: much heritage, our heritage, но никогда «heritages».",
              uz: "heritage sanalmaydi: much heritage, our heritage, lekin hech qachon «heritages» emas.",
            },
          },
          { en: "Uzbek hospitality means that a guest is never allowed to leave hungry.", tr: { ru: "Узбекское гостеприимство означает, что гостю никогда не дадут уйти голодным.", uz: "O‘zbek mehmondo‘stligi mehmonning och ketishiga yo‘l qo‘ymaslikni anglatadi." }, hl: "hospitality" },
          { en: "My ancestors came to this valley more than two hundred years ago.", tr: { ru: "Мои предки пришли в эту долину более двухсот лет назад.", uz: "Ajdodlarim bu vodiyga ikki yuz yildan ko‘proq vaqt oldin kelishgan." }, hl: "ancestors" },
          {
            en: "Some people believe that whistling indoors brings bad luck, but it's only a superstition.", tr: { ru: "Некоторые верят, что свистеть в доме — к неудаче, но это всего лишь примета.", uz: "Ba’zilar uy ichida hushtak chalish omadsizlik keltiradi deb ishonishadi, lekin bu shunchaki irim." }, hl: "a superstition",
            note: {
              en: "bring bad / good luck is the usual collocation (not “bring a bad luck”).",
              ru: "Устойчивое сочетание — bring bad / good luck (но не «bring a bad luck»).",
              uz: "Turg‘un birikma — bring bad / good luck («bring a bad luck» emas).",
            },
          },
          { en: "It's considered rude to refuse a cup of tea when you visit someone.", tr: { ru: "Считается невежливым отказаться от чашки чая, когда приходишь в гости.", uz: "Mehmonga borganda choydan bosh tortish qo‘pollik hisoblanadi." }, hl: "considered rude" },
          { en: "In my culture, the youngest person at the table pours the tea.", tr: { ru: "В моей культуре чай за столом наливает самый младший.", uz: "Mening madaniyatimda dasturxondagi eng yosh kishi choy quyadi." }, hl: "In my culture" },
          { en: "Talking about money at dinner is almost a taboo in some families.", tr: { ru: "Разговоры о деньгах за ужином в некоторых семьях почти табу.", uz: "Ba’zi oilalarda kechki ovqat paytida pul haqida gapirish deyarli taqiq." }, hl: "a taboo" },
          { en: "The museum is trying to preserve old folk music from the mountains.", tr: { ru: "Музей старается сохранить старинную народную музыку гор.", uz: "Muzey tog‘lardagi qadimiy xalq musiqasini saqlab qolishga harakat qilmoqda." }, hl: "preserve old folk music" },
          { en: "Craftsmen in Bukhara still make copper plates by hand.", tr: { ru: "Ремесленники в Бухаре до сих пор делают медные блюда вручную.", uz: "Buxorodagi hunarmandlar hamon mis laganlarni qo‘lda yasashadi." }, hl: "by hand" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "tradition", ipa: "/trəˈdɪʃ.ən/", pos: "noun",
            def: { en: "something people have done for many years and still do", ru: "то, что люди делают много лет и продолжают делать; традиция", uz: "odamlar ko‘p yillardan beri qilib kelayotgan va hamon qiladigan narsa; an’ana" },
            tr: { ru: "традиция", uz: "an’ana" },
            ex: "It's a family tradition to eat plov on Thursdays.", exTr: { ru: "По четвергам есть плов — семейная традиция.", uz: "Payshanba kunlari palov yeyish — oilaviy an’ana." },
          },
          {
            w: "custom", ipa: "/ˈkʌs.təm/", pos: "noun",
            def: { en: "the usual way of behaving in a place or group", ru: "принятый способ поведения в стране или группе; обычай", uz: "biror joy yoki guruhda qabul qilingan xulq-atvor; urf-odat" },
            tr: { ru: "обычай", uz: "urf-odat" },
            ex: "It's the custom here to take off your shoes indoors.", exTr: { ru: "Здесь принято снимать обувь в доме.", uz: "Bu yerda uyda poyabzalni yechish odat." },
          },
          {
            w: "heritage", ipa: "/ˈher.ɪ.tɪdʒ/", pos: "noun (uncountable)",
            def: { en: "the buildings, art and ideas a country receives from its past", ru: "здания, искусство и идеи, которые страна получила из прошлого; наследие", uz: "mamlakat o‘tmishdan olgan binolar, san’at va g‘oyalar; meros" },
            tr: { ru: "наследие", uz: "meros" },
            ex: "The old city is part of our national heritage.", exTr: { ru: "Старый город — часть нашего национального наследия.", uz: "Eski shahar milliy merosimizning bir qismi." },
          },
          {
            w: "ritual", ipa: "/ˈrɪtʃ.u.əl/", pos: "noun",
            def: { en: "a set of actions always done in the same order at a ceremony", ru: "набор действий, всегда совершаемых в одном порядке на церемонии; ритуал, обряд", uz: "marosimda doim bir xil tartibda bajariladigan harakatlar; marosim, odat" },
            tr: { ru: "ритуал, обряд", uz: "marosim" },
            ex: "The wedding ritual has not changed for centuries.", exTr: { ru: "Свадебный обряд не менялся веками.", uz: "To‘y marosimi asrlar davomida o‘zgarmagan." },
          },
          {
            w: "hospitality", ipa: "/ˌhɒs.pɪˈtæl.ə.ti/", pos: "noun (uncountable)",
            def: { en: "friendly, generous behaviour towards guests", ru: "дружелюбное и щедрое отношение к гостям; гостеприимство", uz: "mehmonlarga do‘stona va saxiy munosabat; mehmondo‘stlik" },
            tr: { ru: "гостеприимство", uz: "mehmondo‘stlik" },
            ex: "Thank you for your warm hospitality.", exTr: { ru: "Спасибо за ваше тёплое гостеприимство.", uz: "Iliq mehmondo‘stligingiz uchun rahmat." },
          },
          {
            w: "ancestors", ipa: "/ˈæn.ses.təz/", pos: "noun (plural)",
            def: { en: "members of your family who lived a long time ago", ru: "члены вашей семьи, жившие давно; предки", uz: "oilangizning ko‘p yillar oldin yashagan a’zolari; ajdodlar" },
            tr: { ru: "предки", uz: "ajdodlar" },
            ex: "Her ancestors were craftsmen in Khiva.", exTr: { ru: "Её предки были ремесленниками в Хиве.", uz: "Uning ajdodlari Xivada hunarmand bo‘lishgan." },
          },
          {
            w: "generation", ipa: "/ˌdʒen.əˈreɪ.ʃən/", pos: "noun",
            def: { en: "all the people born around the same time in a family or country", ru: "все люди, родившиеся примерно в одно время в семье или стране; поколение", uz: "oila yoki mamlakatda taxminan bir vaqtda tug‘ilgan odamlar; avlod" },
            tr: { ru: "поколение", uz: "avlod" },
            ex: "Three generations live in that house.", exTr: { ru: "В том доме живут три поколения.", uz: "U uyda uch avlod yashaydi." },
          },
          {
            w: "celebrate", ipa: "/ˈsel.ɪ.breɪt/", pos: "verb",
            def: { en: "to do something enjoyable because of a special day or event", ru: "отмечать особый день или событие; праздновать", uz: "alohida kun yoki voqea sababli quvonchli tadbir o‘tkazmoq; nishonlamoq" },
            tr: { ru: "праздновать, отмечать", uz: "nishonlamoq" },
            ex: "We celebrate Navruz with our neighbours every spring.", exTr: { ru: "Каждую весну мы празднуем Навруз с соседями.", uz: "Har bahorda Navro‘zni qo‘shnilarimiz bilan nishonlaymiz." },
          },
          {
            w: "superstition", ipa: "/ˌsuː.pəˈstɪʃ.ən/", pos: "noun",
            def: { en: "a belief that something brings good or bad luck", ru: "вера в то, что что-то приносит удачу или несчастье; примета, суеверие", uz: "biror narsa omad yoki omadsizlik keltiradi degan ishonch; irim" },
            tr: { ru: "примета, суеверие", uz: "irim" },
            ex: "There's a superstition about breaking a mirror.", exTr: { ru: "Есть примета про разбитое зеркало.", uz: "Oyna sinishi haqida bir irim bor." },
          },
          {
            w: "etiquette", ipa: "/ˈet.ɪ.ket/", pos: "noun (uncountable)",
            def: { en: "the polite rules of behaviour in a society", ru: "правила вежливого поведения в обществе; этикет", uz: "jamiyatdagi odob qoidalari; odob" },
            tr: { ru: "этикет", uz: "odob qoidalari" },
            ex: "Table etiquette is different in every country.", exTr: { ru: "Застольный этикет в каждой стране свой.", uz: "Dasturxon odobi har bir mamlakatda boshqacha." },
          },
          {
            w: "taboo", ipa: "/təˈbuː/", pos: "noun",
            def: { en: "something people feel you must never do or talk about", ru: "то, чего, по мнению людей, нельзя делать или обсуждать; табу", uz: "odamlar fikricha, qilish yoki gapirish mutlaqo mumkin bo‘lmagan narsa; taqiq" },
            tr: { ru: "табу", uz: "taqiq" },
            ex: "Asking about someone's salary is a taboo here.", exTr: { ru: "Спрашивать о зарплате здесь — табу.", uz: "Bu yerda maoshni so‘rash taqiq hisoblanadi." },
          },
          {
            w: "folk", ipa: "/fəʊk/", pos: "adjective",
            def: { en: "belonging to the ordinary people of a region: folk music, folk dance", ru: "принадлежащий простому народу региона: folk music, folk dance; народный", uz: "biror hududdagi oddiy xalqqa tegishli: folk music, folk dance; xalq (sifat)" },
            tr: { ru: "народный", uz: "xalq (sifat)" },
            ex: "She sings folk songs at weddings.", exTr: { ru: "Она поёт народные песни на свадьбах.", uz: "U to‘ylarda xalq qo‘shiqlarini kuylaydi." },
          },
          {
            w: "craft", ipa: "/krɑːft/", pos: "noun",
            def: { en: "a skill of making things with your hands, such as pottery or carpets", ru: "умение делать вещи руками, например керамику или ковры; ремесло", uz: "qo‘l bilan narsa yasash mahorati, masalan, kulolchilik yoki gilamchilik; hunar" },
            tr: { ru: "ремесло", uz: "hunar" },
            ex: "Silk weaving is a craft that takes years to learn.", exTr: { ru: "Ткачество шёлка — ремесло, которому учатся годами.", uz: "Ipak to‘qish — o‘rganishga yillar ketadigan hunar." },
          },
          {
            w: "preserve", ipa: "/prɪˈzɜːv/", pos: "verb",
            def: { en: "to keep something old safe so it does not disappear", ru: "беречь что-то старое, чтобы оно не исчезло; сохранять", uz: "eski narsani yo‘qolib ketmasligi uchun asramoq; saqlab qolmoq" },
            tr: { ru: "сохранять", uz: "saqlab qolmoq" },
            ex: "The village wants to preserve its old houses.", exTr: { ru: "Село хочет сохранить свои старые дома.", uz: "Qishloq o‘zining eski uylarini saqlab qolmoqchi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I am agree that we should keep this tradition.", right: "I agree that we should keep this tradition.",
            why: {
              en: "agree is a verb, not an adjective. Never put am / is / are in front of it.",
              ru: "agree — глагол, а не прилагательное. Никогда не ставьте перед ним am / is / are.",
              uz: "agree — fe’l, sifat emas. Uning oldiga hech qachon am / is / are qo‘yilmaydi.",
            },
          },
          {
            wrong: "In Uzbekistan the hospitality is very important.", right: "In Uzbekistan, hospitality is very important.",
            why: {
              en: "Uncountable nouns in a general sense take no the: hospitality, heritage, etiquette.",
              ru: "Неисчисляемые существительные в общем значении идут без the: hospitality, heritage, etiquette.",
              uz: "Umumiy ma’nodagi sanalmaydigan otlar the siz keladi: hospitality, heritage, etiquette.",
            },
          },
          {
            wrong: "She wore a beautiful national custom.", right: "She wore a beautiful national costume.",
            why: {
              en: "A costume is clothes; a custom is a way of behaving. The two words look similar but are not related.",
              ru: "Costume — одежда, костюм; custom — обычай. Слова похожи, но не связаны.",
              uz: "Costume — kiyim; custom — urf-odat. So‘zlar o‘xshash, lekin bog‘liq emas.",
            },
          },
          {
            wrong: "My ancestors was farmers in the Fergana valley.", right: "My ancestors were farmers in the Fergana valley.",
            why: {
              en: "ancestors is plural, so the verb is were. The same with people: people were, not people was.",
              ru: "ancestors — множественное число, поэтому were. Так же и с people: people were, а не people was.",
              uz: "ancestors ko‘plikda, shuning uchun were. people bilan ham shunday: people were, people was emas.",
            },
          },
          {
            wrong: "Your tradition is very strange for me.", right: "That's interesting — we do it differently.",
            why: {
              en: "Strange and weird sound like criticism in English. Compare politely instead: In my culture, we usually…",
              ru: "Strange и weird в английском звучат как осуждение. Лучше вежливо сравнить: In my culture, we usually…",
              uz: "Strange va weird ingliz tilida tanqid kabi eshitiladi. Xushmuomalalik bilan taqqoslang: In my culture, we usually…",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e1", kind: "match",
          instr: { en: "Match the word with its meaning.", ru: "Соедините слово с его значением.", uz: "So‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "heritage", m: { en: "what a country receives from its past", ru: "то, что страна получила из прошлого", uz: "mamlakat o‘tmishdan olgan narsa" } },
            { en: "superstition", m: { en: "a belief about good or bad luck", ru: "вера в удачу или неудачу", uz: "omad yoki omadsizlik haqidagi ishonch" } },
            { en: "etiquette", m: { en: "the polite rules of a society", ru: "правила вежливости в обществе", uz: "jamiyatdagi odob qoidalari" } },
            { en: "taboo", m: { en: "something you must never do or say", ru: "то, чего нельзя делать или говорить", uz: "qilish yoki aytish mumkin bo‘lmagan narsa" } },
            { en: "ancestors", m: { en: "family members from long ago", ru: "члены семьи из далёкого прошлого", uz: "uzoq o‘tmishdagi oila a’zolari" } },
          ],
          hint: { en: "Two of them are about rules of behaviour.", ru: "Два из них связаны с правилами поведения.", uz: "Ulardan ikkitasi xulq-atvor qoidalariga tegishli." },
          why: { en: "Etiquette is about politeness; a taboo is a much stronger rule.", ru: "Etiquette — о вежливости; taboo — гораздо более строгий запрет.", uz: "Etiquette odob haqida; taboo esa ancha qattiq taqiq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "In our family it's a ___ to visit our grandparents every Sunday.",
          options: ["tradition", "taboo", "craft", "superstition"], answer: 0,
          wrong: {
            1: { en: "A taboo is something you must never do.", ru: "Taboo — то, чего делать нельзя.", uz: "Taboo — qilish mumkin bo‘lmagan narsa." },
          },
          hint: { en: "Something good the family has done for years.", ru: "Что-то хорошее, что семья делает годами.", uz: "Oila yillar davomida qilib kelayotgan yaxshi narsa." },
          why: { en: "A family tradition is a regular, long-standing habit.", ru: "A family tradition — давняя регулярная привычка семьи.", uz: "A family tradition — oilaning uzoq yillik muntazam odati." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "At the concert the dancers wore a traditional ___.",
          options: ["costume", "custom", "etiquette", "heritage"], answer: 0,
          wrong: {
            1: { en: "A custom is a way of behaving, not clothes.", ru: "Custom — обычай, а не одежда.", uz: "Custom — urf-odat, kiyim emas." },
          },
          hint: { en: "Which word means clothes?", ru: "Какое слово означает одежду?", uz: "Qaysi so‘z kiyimni anglatadi?" },
          why: { en: "costume = clothes for a performance or a national dress. Don't confuse it with custom.", ru: "costume — одежда для выступления или национальный наряд. Не путайте с custom.", uz: "costume — chiqish uchun kiyim yoki milliy libos. Uni custom bilan adashtirmang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e4", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "These recipes have been passed down from generation to ___.",
          answer: ["generation"],
          tr: { ru: "Эти рецепты передавались из поколения в поколение.", uz: "Bu retseptlar avloddan avlodga o‘tib kelgan." },
          hint: { en: "The same word twice, with no article.", ru: "То же слово дважды, без артикля.", uz: "Bir xil so‘z ikki marta, artiklsiz." },
          why: { en: "from generation to generation is a fixed phrase with no articles.", ru: "from generation to generation — устойчивое выражение без артиклей.", uz: "from generation to generation — artiklsiz turg‘un ibora." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e5", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Uzbek ___ means that a guest is always offered tea and bread.",
          answer: ["hospitality"],
          tr: { ru: "Узбекское гостеприимство означает, что гостю всегда предложат чай и хлеб.", uz: "O‘zbek mehmondo‘stligi mehmonga doim choy va non taklif qilinishini anglatadi." },
          hint: { en: "How we treat guests. No article before it.", ru: "Как мы относимся к гостям. Без артикля.", uz: "Mehmonlarga munosabat. Oldidan artikl qo‘yilmaydi." },
          why: { en: "hospitality is uncountable: Uzbek hospitality, warm hospitality.", ru: "hospitality неисчисляемое: Uzbek hospitality, warm hospitality.", uz: "hospitality sanalmaydi: Uzbek hospitality, warm hospitality." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Choose all the polite ways to talk about a custom you don't know.",
          options: [
            "That's interesting — we do it differently in my family.",
            "In my culture, we usually greet people with a handshake.",
            "That's really weird.",
            "I didn't know that. Thank you for explaining.",
            "Your customs are very strange for me.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Two options sound like criticism.", ru: "Два варианта звучат как осуждение.", uz: "Ikki variant tanqid kabi eshitiladi." },
          why: { en: "weird and strange judge the other culture; compare or ask instead.", ru: "weird и strange осуждают другую культуру; лучше сравнить или спросить.", uz: "weird va strange boshqa madaniyatni qoralaydi; taqqoslang yoki so‘rang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e7", kind: "order", instr: ORDER,
          words: ["My", "grandmother", "taught", "me", "this", "old", "recipe."],
          tr: { ru: "Бабушка научила меня этому старинному рецепту.", uz: "Buvim menga bu qadimiy retseptni o‘rgatgan." },
          hint: { en: "teach somebody something.", ru: "teach somebody something — научить кого-то чему-то.", uz: "teach somebody something — kimgadir nimanidir o‘rgatmoq." },
          why: { en: "teach + person + thing: My grandmother taught me this old recipe.", ru: "teach + человек + вещь: My grandmother taught me this old recipe.", uz: "teach + shaxs + narsa: My grandmother taught me this old recipe." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e8", kind: "order", instr: ORDER,
          words: ["Every", "generation", "adds", "something", "new", "to", "the", "tradition."],
          tr: { ru: "Каждое поколение добавляет в традицию что-то новое.", uz: "Har bir avlod an’anaga yangi narsa qo‘shadi." },
          hint: { en: "add something to something.", ru: "add something to something — добавлять что-то к чему-то.", uz: "add something to something — nimagadir nimanidir qo‘shmoq." },
          why: { en: "something new (adjective after something) + to the tradition.", ru: "something new (прилагательное после something) + to the tradition.", uz: "something new (something dan keyin sifat) + to the tradition." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e9", kind: "order", instr: ORDER_Q,
          words: ["Why", "do", "people", "hang", "a", "blue", "bead", "on", "the", "door?"],
          tr: { ru: "Почему люди вешают синюю бусину на дверь?", uz: "Nega odamlar eshikka ko‘k munchoq osishadi?" },
          hint: { en: "Why + do + subject + verb?", ru: "Why + do + подлежащее + глагол?", uz: "Why + do + ega + fe’l?" },
          why: { en: "A present simple question about a superstition: Why do people hang…?", ru: "Вопрос в Present Simple о примете: Why do people hang…?", uz: "Irim haqida Present Simple so‘roq: Why do people hang…?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e10", kind: "fix", instr: FIX,
          sentence: "She wore a beautiful national custom at her sister's wedding.", at: 5, answer: ["costume"],
          hint: { en: "Clothes or behaviour?", ru: "Одежда или поведение?", uz: "Kiyimmi yoki xulq-atvormi?" },
          why: { en: "You wear a costume; you follow a custom.", ru: "Костюм (costume) носят, а обычай (custom) соблюдают.", uz: "Costume kiyiladi; custom esa amal qilinadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e11", kind: "fix", instr: FIX,
          sentence: "My ancestors was craftsmen in the old part of Khiva.", at: 2, answer: ["were"],
          hint: { en: "One ancestor or many?", ru: "Один предок или много?", uz: "Bitta ajdodmi yoki ko‘pmi?" },
          why: { en: "ancestors is plural: My ancestors were…", ru: "ancestors — множественное число: My ancestors were…", uz: "ancestors ko‘plikda: My ancestors were…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e12", kind: "fix", instr: FIX,
          sentence: "This tradition has been passing down for many centuries.", at: 4, answer: ["passed"],
          hint: { en: "Who does it? The tradition receives the action.", ru: "Кто это делает? Традиция — объект действия.", uz: "Buni kim qiladi? An’ana — harakatning obyekti." },
          why: { en: "Passive: has been passed down (by people), not “has been passing”.", ru: "Пассив: has been passed down (людьми), а не «has been passing».", uz: "Majhul: has been passed down (odamlar tomonidan), «has been passing» emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e13", kind: "listen", instr: LISTEN,
          say: "At our table the youngest person pours the tea, and a guest's bowl is never filled to the top.",
          prompt: "Who pours the tea?",
          options: ["The youngest person at the table.", "The oldest person at the table.", "The guest.", "The mother of the family."], answer: 0,
          wrong: {
            1: { en: "Listen again: the youngest, not the oldest.", ru: "Послушайте ещё раз: the youngest, а не the oldest.", uz: "Yana tinglang: the youngest, the oldest emas." },
          },
          hint: { en: "Listen for a superlative adjective.", ru: "Прислушайтесь к прилагательному в превосходной степени.", uz: "Orttirma darajadagi sifatga quloq soling." },
          why: { en: "“the youngest person pours the tea” — a common custom at an Uzbek dasturxon.", ru: "«the youngest person pours the tea» — распространённый обычай за узбекским дастурханом.", uz: "«the youngest person pours the tea» — o‘zbek dasturxonidagi keng tarqalgan odat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e14", kind: "listen", instr: LISTEN,
          say: "My grandmother still believes that you should never give an even number of flowers, but for me it is only a superstition.",
          prompt: "What does the speaker think about the flowers?",
          options: ["It is just a belief about luck.", "It is a rule everybody must follow.", "It is a kind of craft.", "It is a national costume."], answer: 0,
          hint: { en: "Listen to the last word.", ru: "Прислушайтесь к последнему слову.", uz: "Oxirgi so‘zga quloq soling." },
          why: { en: "“for me it is only a superstition” — the speaker does not believe it.", ru: "«for me it is only a superstition» — говорящий в это не верит.", uz: "«for me it is only a superstition» — so‘zlovchi bunga ishonmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e15", kind: "dict", instr: DICT,
          say: "Hospitality is an important part of our culture.",
          answer: ["Hospitality is an important part of our culture."],
          hint: { en: "Eight words. No article before hospitality.", ru: "Восемь слов. Перед hospitality нет артикля.", uz: "Sakkizta so‘z. Hospitality oldidan artikl yo‘q." },
          why: { en: "hospitality is uncountable, so it starts the sentence with no article.", ru: "hospitality неисчисляемое, поэтому в начале предложения без артикля.", uz: "hospitality sanalmaydi, shuning uchun gap boshida artiklsiz keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-culture-words-e16", kind: "mc", instr: CHOOSE,
          prompt: "A visitor asks why you break bread with your hands. What is the best answer?",
          options: [
            "It's our custom — bread is treated with respect here.",
            "Because cutting bread is weird.",
            "I don't know, it's just strange.",
            "Everybody does that, obviously.",
          ], answer: 0,
          wrong: {
            3: { en: "“Obviously” sounds impatient and unfriendly.", ru: "«Obviously» звучит нетерпеливо и недружелюбно.", uz: "«Obviously» sabrsiz va do‘stona emasdek eshitiladi." },
          },
          hint: { en: "Explain, don't judge.", ru: "Объясните, а не осуждайте.", uz: "Tushuntiring, qoralamang." },
          why: { en: "Naming the custom and the reason is clear and polite.", ru: "Назвать обычай и причину — ясно и вежливо.", uz: "Odatni va sababini aytish — tushunarli va xushmuomala." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about a tradition. Then describe one tradition from your own family in three or four sentences.",
          ru: "Послушайте и повторите эти предложения о традиции. Затем опишите одну традицию своей семьи в трёх-четырёх предложениях.",
          uz: "An’ana haqidagi bu gaplarni tinglang va takrorlang. So‘ng o‘z oilangizdagi bitta an’anani uch-to‘rt gapda tasvirlab bering.",
        },
        lines: [
          { voice: "f", text: "In our family we celebrate Navruz with all our neighbours.", tr: { ru: "В нашей семье мы празднуем Навруз со всеми соседями.", uz: "Oilamizda Navro‘zni barcha qo‘shnilarimiz bilan nishonlaymiz." } },
          { voice: "m", text: "My mother learnt the recipe from her grandmother.", tr: { ru: "Мама научилась рецепту у своей бабушки.", uz: "Onam retseptni buvisidan o‘rgangan." } },
          { voice: "f2", text: "It's a custom here to bring a small gift when you visit.", tr: { ru: "Здесь принято приносить небольшой подарок в гости.", uz: "Bu yerda mehmonga borganda kichik sovg‘a olib kelish odat." } },
          { voice: "m2", text: "It's considered rude to start eating before the oldest guest.", tr: { ru: "Считается невежливым начинать есть раньше самого старшего гостя.", uz: "Eng keksa mehmondan oldin ovqatlanishni boshlash qo‘pollik hisoblanadi." } },
          { voice: "f", text: "We want to preserve these traditions for the next generation.", tr: { ru: "Мы хотим сохранить эти традиции для следующего поколения.", uz: "Biz bu an’analarni keyingi avlod uchun saqlab qolmoqchimiz." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "An international student is coming to stay with your family. Write a short text (120–160 words) explaining one tradition or custom from your country: what people do, when, why, and one thing a guest should or shouldn't do. Use at least six words from this lesson.",
          ru: "К вам в семью приезжает иностранный студент. Напишите короткий текст (120–160 слов) об одной традиции или обычае вашей страны: что люди делают, когда, почему и что гостю стоит или не стоит делать. Используйте не менее шести слов из урока.",
          uz: "Oilangizga chet ellik talaba kelmoqchi. Mamlakatingizdagi bitta an’ana yoki urf-odat haqida qisqa matn yozing (120–160 so‘z): odamlar nima qilishadi, qachon, nega va mehmon nima qilishi yoki qilmasligi kerak. Darsdagi kamida oltita so‘zdan foydalaning.",
        },
        tips: [
          { en: "Introduce it clearly: One tradition that is important to us is…", ru: "Чётко представьте тему: One tradition that is important to us is…", uz: "Mavzuni aniq boshlang: One tradition that is important to us is…" },
          { en: "Use It's considered rude / polite to… for the rules a guest needs.", ru: "Для правил для гостя используйте It's considered rude / polite to…", uz: "Mehmon uchun qoidalarni It's considered rude / polite to… bilan bering." },
          { en: "Remember: no article with hospitality, heritage and etiquette in a general sense.", ru: "Помните: hospitality, heritage и etiquette в общем значении идут без артикля.", uz: "Esda tuting: umumiy ma’noda hospitality, heritage va etiquette artiklsiz keladi." },
        ],
        model: "One tradition that is very important to us is the dasturxon. A dasturxon is the cloth we spread out before a meal, and also everything on it: bread, sweets, nuts and dried fruit. We use it for guests, for holidays such as Navruz, and often on ordinary evenings too.\n\nUzbek hospitality means that a guest is never allowed to leave hungry, so please don't be surprised if my mother keeps bringing food. The youngest person at the table pours the tea, and this custom has been passed down from generation to generation.\n\nThere are two small rules. It's considered rude to put bread upside down, and we always break it with our hands instead of cutting it. If you are not sure about something, just ask — we are happy to explain our customs, and we are curious about yours as well.",
        modelTr: {
          ru: "Одна очень важная для нас традиция — дастурхан. Дастурхан — это скатерть, которую мы расстилаем перед едой, а также всё, что на ней: хлеб, сладости, орехи и сухофрукты. Мы накрываем его для гостей, на праздники вроде Навруза и часто в обычные вечера. Узбекское гостеприимство означает, что гостю никогда не дадут уйти голодным, поэтому не удивляйтесь, если мама будет всё время приносить еду. Чай за столом наливает самый младший, и этот обычай передаётся из поколения в поколение. Есть два небольших правила. Считается невежливым класть лепёшку перевёрнутой, и мы всегда ломаем хлеб руками, а не режем. Если в чём-то сомневаетесь, просто спросите: мы с радостью объясним наши обычаи, и нам интересны ваши.",
          uz: "Biz uchun juda muhim bo‘lgan bir an’ana — dasturxon. Dasturxon — ovqatdan oldin yozadigan matomiz va undagi hamma narsa: non, shirinliklar, yong‘oq va quruq mevalar. Uni mehmonlar uchun, Navro‘z kabi bayramlarda, ko‘pincha oddiy kechqurunlari ham yozamiz. O‘zbek mehmondo‘stligi mehmonning och ketishiga yo‘l qo‘ymaslikni anglatadi, shuning uchun onam tinmay ovqat keltiraversa, ajablanmang. Dasturxonda choyni eng yosh kishi quyadi va bu odat avloddan avlodga o‘tib kelgan. Ikkita kichik qoida bor. Nonni teskari qo‘yish qo‘pollik hisoblanadi va biz uni doim kesmasdan, qo‘l bilan sindiramiz. Biror narsaga ishonchingiz komil bo‘lmasa, so‘rang: odatlarimizni bajonidil tushuntiramiz va sizniki ham bizga qiziq.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-culture-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "Samarkand, Bukhara and Khiva are part of our cultural ___.",
        options: ["heritage", "heritages", "custom", "ritual"], answer: 0,
        hint: { en: "Uncountable, about everything from the past.", ru: "Неисчисляемое, обо всём, что пришло из прошлого.", uz: "Sanalmaydigan, o‘tmishdan kelgan hamma narsa haqida." },
        why: { en: "heritage has no plural: our cultural heritage.", ru: "У heritage нет множественного числа: our cultural heritage.", uz: "heritage ko‘plik shakliga ega emas: our cultural heritage." },
      },
      {
        id: "b1-culture-words-q2", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "Many people think a black cat brings bad luck, but it's only a ___.",
        answer: ["superstition"],
        tr: { ru: "Многие думают, что чёрная кошка приносит несчастье, но это всего лишь примета.", uz: "Ko‘pchilik qora mushuk omadsizlik keltiradi deb o‘ylaydi, lekin bu shunchaki irim." },
        hint: { en: "A belief about luck.", ru: "Вера, связанная с удачей.", uz: "Omadga oid ishonch." },
        why: { en: "a superstition = a belief that something brings good or bad luck.", ru: "a superstition — вера в то, что что-то приносит удачу или несчастье.", uz: "a superstition — biror narsa omad yoki omadsizlik keltiradi degan ishonch." },
      },
      {
        id: "b1-culture-words-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["I agree that we should preserve these crafts.", "I am agree that we should preserve these crafts.", "I am agreeing that we should preserve these crafts.", "I agreed with preserve these crafts."], answer: 0,
        hint: { en: "agree is a verb.", ru: "agree — глагол.", uz: "agree — fe’l." },
        why: { en: "I agree (no am). The verb already carries the meaning.", ru: "I agree (без am). Глагол уже несёт значение.", uz: "I agree (am siz). Fe’lning o‘zi ma’noni ifodalaydi." },
      },
      {
        id: "b1-culture-words-q4", kind: "fix", instr: FIX,
        sentence: "It's consider rude to point at someone with your finger.", at: 1, answer: ["considered"],
        hint: { en: "It's + the third form of the verb.", ru: "It's + третья форма глагола.", uz: "It's + fe’lning uchinchi shakli." },
        why: { en: "A passive phrase: It's considered rude to… (people consider it rude).", ru: "Пассивная конструкция: It's considered rude to… (люди считают это невежливым).", uz: "Majhul qurilma: It's considered rude to… (odamlar buni qo‘pollik deb biladi)." },
      },
      {
        id: "b1-culture-words-q5", kind: "mc", instr: CHOOSE,
        prompt: "Your guest eats with the other hand from the one you use. What is the most polite thing to say?",
        options: ["That's interesting — we usually use the right hand here.", "That's a very strange habit.", "Why do you do such a weird thing?", "You are doing it wrong."], answer: 0,
        hint: { en: "Compare, don't criticise.", ru: "Сравнивайте, а не критикуйте.", uz: "Taqqoslang, tanqid qilmang." },
        why: { en: "Naming your own custom is neutral; strange, weird and wrong all sound like criticism.", ru: "Назвать свой обычай — нейтрально; strange, weird и wrong звучат как осуждение.", uz: "O‘z odatingizni aytish — betaraf; strange, weird va wrong tanqid kabi eshitiladi." },
      },
    ],
  },
  {
    id: "b1-apply-write", level: "b1", unit: "b1-u18", title: "Writing: a letter of application",
    mins: 25, skills: ["writing", "reading", "vocabulary"],
    goal: {
      en: "You will be able to write a formal letter of application for a course, a scholarship or a volunteer programme: open it correctly, say why you are suitable, ask for what you need, and finish with Yours sincerely or Yours faithfully.",
      ru: "Вы научитесь писать официальное письмо-заявление на курс, стипендию или волонтёрскую программу: правильно начинать, объяснять, почему вы подходите, просить нужное и правильно заканчивать — Yours sincerely или Yours faithfully.",
      uz: "Siz kurs, stipendiya yoki ko‘ngilli dasturi uchun rasmiy ariza xati yozishni o‘rganasiz: to‘g‘ri boshlash, nega mos kelishingizni tushuntirish, kerakli narsani so‘rash va Yours sincerely yoki Yours faithfully bilan yakunlash.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The shape of an application letter", ru: "Структура письма-заявления", uz: "Ariza xatining tuzilishi" },
        body: {
          en: "A letter of application always has the same four parts. 1) The greeting: Dear Ms Karimova if you know the name, Dear Sir or Madam if you don't. 2) The reason for writing, in the very first sentence: I am writing to apply for the summer volunteer programme advertised on your website. 3) The body, usually two paragraphs: who you are and what you have done, then why you are suitable and what you hope to gain. 4) The closing: a polite request, I look forward to hearing from you, and the sign-off. The rule for the sign-off is easy and examiners check it: Dear + name → Yours sincerely; Dear Sir or Madam → Yours faithfully.",
          ru: "Письмо-заявление всегда состоит из одних и тех же четырёх частей. 1) Обращение: Dear Ms Karimova, если имя известно, и Dear Sir or Madam, если нет. 2) Причина письма — в самом первом предложении: I am writing to apply for the summer volunteer programme advertised on your website. 3) Основная часть, обычно два абзаца: кто вы и что уже сделали, затем почему вы подходите и что хотите получить. 4) Завершение: вежливая просьба, фраза I look forward to hearing from you и подпись. Правило подписи простое, и его проверяют на экзаменах: Dear + имя → Yours sincerely; Dear Sir or Madam → Yours faithfully.",
          uz: "Ariza xati doim bir xil to‘rt qismdan iborat bo‘ladi. 1) Murojaat: ismni bilsangiz Dear Ms Karimova, bilmasangiz Dear Sir or Madam. 2) Yozish sababi — eng birinchi gapda: I am writing to apply for the summer volunteer programme advertised on your website. 3) Asosiy qism, odatda ikki xatboshi: siz kimsiz va nimalar qilgansiz, so‘ng nega mos kelasiz va nima olishni umid qilasiz. 4) Yakun: xushmuomala iltimos, I look forward to hearing from you iborasi va imzo. Imzo qoidasi oddiy va uni imtihonlarda tekshirishadi: Dear + ism → Yours sincerely; Dear Sir or Madam → Yours faithfully.",
        },
        rules: [
          {
            en: "Dear Ms Karimova, … Yours sincerely · Dear Sir or Madam, … Yours faithfully",
            ru: "Dear Ms Karimova, … Yours sincerely · Dear Sir or Madam, … Yours faithfully",
            uz: "Dear Ms Karimova, … Yours sincerely · Dear Sir or Madam, … Yours faithfully",
          },
          {
            en: "Sentence 1 = the reason: I am writing to apply for… / in response to your advertisement for…",
            ru: "Первое предложение — причина: I am writing to apply for… / in response to your advertisement for…",
            uz: "Birinchi gap — sabab: I am writing to apply for… / in response to your advertisement for…",
          },
          {
            en: "Paragraph 2 = who you are. Paragraph 3 = why you are suitable + what you hope to gain.",
            ru: "Второй абзац — кто вы. Третий абзац — почему вы подходите и что хотите получить.",
            uz: "Ikkinchi xatboshi — siz kimsiz. Uchinchi xatboshi — nega mos kelasiz va nima olmoqchisiz.",
          },
          {
            en: "Close with: I would be grateful if you could… · I look forward to hearing from you.",
            ru: "Завершение: I would be grateful if you could… (Я был бы признателен, если бы вы…) · I look forward to hearing from you.",
            uz: "Yakun: I would be grateful if you could… (Agar… qilsangiz, minnatdor bo‘lardim) · I look forward to hearing from you.",
          },
          {
            en: "look forward to + -ing: I look forward to hearing from you (not “to hear”).",
            ru: "look forward to + -ing: I look forward to hearing from you (а не «to hear»).",
            uz: "look forward to + -ing: I look forward to hearing from you («to hear» emas).",
          },
        ],
        pattern: "Dear … → I am writing to apply for … → who I am → why I am suitable → I look forward to … → Yours …",
      },
      {
        t: "explain",
        head: { en: "Formal register", ru: "Официальный стиль", uz: "Rasmiy uslub" },
        body: {
          en: "A formal letter sounds different from a message to a friend. Write full forms, not contractions: I am, I have not, I would. Avoid slang and very short reactions (Hi! Thanks! Can't wait!). Choose longer, more neutral verbs: receive instead of get, require instead of need, attend instead of go to, assist instead of help out. Do not use exclamation marks, emojis or questions like Why not? Instead of asking directly, use a softer form: Could you please send…? or I would be grateful if you could send… Finally, keep your sentences complete: one clear idea in each, joined with Furthermore, In addition or However.",
          ru: "Официальное письмо звучит иначе, чем сообщение другу. Пишите полные формы, а не сокращения: I am, I have not, I would. Избегайте сленга и очень коротких реакций (Hi! Thanks! Can't wait!). Выбирайте более нейтральные глаголы: receive вместо get, require вместо need, attend вместо go to, assist вместо help out. Не ставьте восклицательных знаков, эмодзи и вопросов вроде Why not? Вместо прямого вопроса используйте мягкую форму: Could you please send…? или I would be grateful if you could send… И пишите законченными предложениями: одна ясная мысль в каждом, связки — Furthermore, In addition, However.",
          uz: "Rasmiy xat do‘stga yozilgan xabardan boshqacha eshitiladi. Qisqartmalar emas, to‘liq shakllarni yozing: I am, I have not, I would. Jargon va juda qisqa hissiy iboralardan (Hi! Thanks! Can't wait!) saqlaning. Uzunroq, betaraf fe’llarni tanlang: get o‘rniga receive, need o‘rniga require, go to o‘rniga attend, help out o‘rniga assist. Undov belgisi, emoji va Why not? kabi savollarni ishlatmang. To‘g‘ridan-to‘g‘ri so‘rash o‘rniga yumshoq shakldan foydalaning: Could you please send…? yoki I would be grateful if you could send… Nihoyat, gaplaringiz to‘liq bo‘lsin: har birida bitta aniq fikr, bog‘lovchilar esa Furthermore, In addition, However.",
        },
        rules: [
          {
            en: "No contractions: I am (not I'm) · I do not (not I don't) · I would (not I'd)",
            ru: "Без сокращений: I am (не I'm) · I do not (не I don't) · I would (не I'd)",
            uz: "Qisqartmalarsiz: I am (I'm emas) · I do not (I don't emas) · I would (I'd emas)",
          },
          {
            en: "Formal verbs: receive · require · attend · assist · provide · submit an application",
            ru: "Официальные глаголы: receive (получать) · require (требоваться) · attend (посещать) · assist (помогать) · provide (предоставлять) · submit an application (подать заявление)",
            uz: "Rasmiy fe’llar: receive (olmoq) · require (talab qilinmoq) · attend (qatnashmoq) · assist (yordam bermoq) · provide (taqdim etmoq) · submit an application (ariza topshirmoq)",
          },
          {
            en: "Saying why you are suitable: I believe I am suitable because… · I have experience of + -ing · My strongest skill is…",
            ru: "Как сказать, почему вы подходите: I believe I am suitable because… · I have experience of + -ing · My strongest skill is…",
            uz: "Nega mos kelishingizni aytish: I believe I am suitable because… · I have experience of + -ing · My strongest skill is…",
          },
          {
            en: "Point to documents: Please find my CV attached. · I have attached two references.",
            ru: "Ссылка на документы: Please find my CV attached. (Прилагаю резюме.) · I have attached two references.",
            uz: "Hujjatlarga ishora: Please find my CV attached. (Rezyumemni ilova qilaman.) · I have attached two references.",
          },
        ],
        pattern: "I am writing… · I would be grateful if… · Please find … attached. · I look forward to hearing from you.",
      },
      {
        t: "reading",
        title: "A model letter: applying for a summer programme",
        text: "Dear Sir or Madam,\n\nI am writing to apply for a place on the Green Valley summer volunteer programme, which was advertised on your website in February.\n\nI am eighteen years old and I have just finished secondary school number 34 in Samarkand. English is my strongest subject: I passed my school exams with the highest mark, and I can read and discuss texts fluently. Last summer I worked for six weeks as a helper at a children's camp near Chimgan, where I organised games for groups of twenty children and wrote the daily plan in both Uzbek and English.\n\nI believe I am a suitable applicant for several reasons. I am used to working in a team, I am rarely late, and I am happy to do practical work outdoors. Furthermore, I am genuinely interested in the environment, and I would like to learn how a national park is managed. I hope to use this experience later in my studies, as I plan to apply for a degree in biology.\n\nI have attached my CV and a reference from my class teacher. I would be grateful if you could tell me whether the programme covers accommodation, and when the final deadline for applications is.\n\nI look forward to hearing from you.\n\nYours faithfully,\n\nAziz Karimov",
        note: {
          en: "Notice: Dear Sir or Madam → Yours faithfully. No contractions anywhere, and the reason for writing is in sentence one.",
          ru: "Обратите внимание: Dear Sir or Madam → Yours faithfully. Нигде нет сокращений, а причина письма — в первом предложении.",
          uz: "E’tibor bering: Dear Sir or Madam → Yours faithfully. Hech qayerda qisqartma yo‘q, yozish sababi esa birinchi gapda.",
        },
        tr: {
          ru: "Уважаемые дамы и господа! Пишу, чтобы подать заявку на участие в летней волонтёрской программе «Green Valley», объявление о которой было размещено на вашем сайте в феврале.\n\nМне восемнадцать лет, я только что окончил школу № 34 в Самарканде. Английский — мой самый сильный предмет: школьные экзамены я сдал на высший балл и могу свободно читать и обсуждать тексты. Прошлым летом я шесть недель работал помощником в детском лагере под Чимганом, где организовывал игры для групп по двадцать детей и составлял ежедневный план на узбекском и английском.\n\nСчитаю, что подхожу на это место по нескольким причинам. Я привык работать в команде, почти никогда не опаздываю и с удовольствием выполняю практическую работу на улице. Кроме того, меня искренне интересует экология, и я хотел бы узнать, как управляют национальным парком. Надеюсь использовать этот опыт в дальнейшей учёбе, так как планирую поступать на биологию.\n\nПрилагаю резюме и рекомендацию классного руководителя. Был бы признателен, если бы вы сообщили, включает ли программа проживание и когда истекает окончательный срок подачи заявок.\n\nС нетерпением жду вашего ответа. С уважением, Азиз Каримов.",
          uz: "Hurmatli janoblar! Fevral oyida saytingizda e’lon qilingan «Green Valley» yozgi ko‘ngillilar dasturida ishtirok etish uchun ariza bermoqdaman.\n\nMen o‘n sakkiz yoshdaman va Samarqanddagi 34-maktabni endigina tamomladim. Ingliz tili — eng kuchli fanim: maktab imtihonlarini eng yuqori ball bilan topshirdim, matnlarni ravon o‘qiy va muhokama qila olaman. O‘tgan yozda Chimyon yaqinidagi bolalar lagerida olti hafta yordamchi bo‘lib ishladim, u yerda yigirma nafarlik guruhlar uchun o‘yinlar tashkil qildim va kunlik rejani o‘zbek hamda ingliz tillarida yozdim.\n\nBir necha sababga ko‘ra men mos nomzod deb o‘ylayman. Jamoada ishlashga o‘rganganman, kamdan-kam kechikaman va ochiq havoda amaliy ish qilishdan mamnunman. Bundan tashqari, atrof-muhit meni chindan qiziqtiradi va milliy bog‘ qanday boshqarilishini o‘rganmoqchiman. Bu tajribani keyinchalik o‘qishimda ishlatishni umid qilaman, chunki biologiya yo‘nalishiga hujjat topshirmoqchiman.\n\nRezyumem va sinf rahbarimning tavsiyanomasini ilova qildim. Dastur turar joy xarajatlarini qoplaydimi va arizalar uchun oxirgi muddat qachon ekanini aytsangiz, minnatdor bo‘lardim.\n\nJavobingizni intiqlik bilan kutaman. Hurmat bilan, Aziz Karimov.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "I am writing to apply for the scholarship advertised on your website.", tr: { ru: "Пишу, чтобы подать заявку на стипендию, объявленную на вашем сайте.", uz: "Saytingizda e’lon qilingan stipendiya uchun ariza bermoqdaman." }, hl: "I am writing to apply for" },
          {
            en: "I am writing in response to your advertisement for volunteers.", tr: { ru: "Пишу в ответ на ваше объявление о наборе волонтёров.", uz: "Ko‘ngillilar haqidagi e’loningizga javoban yozmoqdaman." }, hl: "in response to",
            note: {
              en: "in response to + noun is a formal way to say “because I saw”.",
              ru: "in response to + существительное — официальный способ сказать «потому что я увидел».",
              uz: "in response to + ot — «ko‘rganim uchun» deyishning rasmiy usuli.",
            },
          },
          { en: "I believe I am a suitable applicant for this programme.", tr: { ru: "Считаю, что я подходящий кандидат на эту программу.", uz: "Bu dastur uchun o‘zimni mos nomzod deb bilaman." }, hl: "a suitable applicant" },
          { en: "I have experience of working with children in a summer camp.", tr: { ru: "У меня есть опыт работы с детьми в летнем лагере.", uz: "Yozgi lagerda bolalar bilan ishlash tajribam bor." }, hl: "experience of working" },
          { en: "Furthermore, I speak Russian fluently and I am learning German.", tr: { ru: "Кроме того, я свободно говорю по-русски и учу немецкий.", uz: "Bundan tashqari, rus tilida ravon gapiraman va nemis tilini o‘rganyapman." }, hl: "Furthermore" },
          { en: "I would be grateful if you could send me more information about the course.", tr: { ru: "Был бы признателен, если бы вы прислали мне больше информации о курсе.", uz: "Kurs haqida ko‘proq ma’lumot yuborsangiz, minnatdor bo‘lardim." }, hl: "I would be grateful if you could" },
          { en: "Please find my CV and two references attached.", tr: { ru: "Прилагаю резюме и две рекомендации.", uz: "Rezyumem va ikkita tavsiyanomani ilova qilaman." }, hl: "attached" },
          {
            en: "I look forward to hearing from you.", tr: { ru: "С нетерпением жду вашего ответа.", uz: "Javobingizni intiqlik bilan kutaman." }, hl: "hearing from you",
            note: {
              en: "to is a preposition here, so the verb takes -ing: look forward to hearing.",
              ru: "Здесь to — предлог, поэтому глагол с -ing: look forward to hearing.",
              uz: "Bu yerda to — predlog, shuning uchun fe’l -ing bilan: look forward to hearing.",
            },
          },
          { en: "The deadline for applications is the first of March.", tr: { ru: "Крайний срок подачи заявок — первое марта.", uz: "Arizalar uchun oxirgi muddat — birinchi mart." }, hl: "The deadline for applications" },
          { en: "I hope to gain practical experience that will help me at university.", tr: { ru: "Надеюсь получить практический опыт, который поможет мне в университете.", uz: "Universitetda menga yordam beradigan amaliy tajriba olishni umid qilaman." }, hl: "hope to gain" },
          { en: "Thank you for considering my application.", tr: { ru: "Спасибо, что рассмотрели моё заявление.", uz: "Arizamni ko‘rib chiqqaningiz uchun rahmat." }, hl: "considering my application" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "apply for", ipa: "/əˈplaɪ fɔː/", pos: "phrasal verb",
            def: { en: "to ask officially for a job, a course or money, usually in writing", ru: "официально просить о работе, курсе или деньгах, обычно письменно; подавать заявление", uz: "ish, kurs yoki pul uchun rasmiy, odatda yozma ravishda murojaat qilmoq; ariza bermoq" },
            tr: { ru: "подавать заявление на", uz: "ariza bermoq" },
            ex: "She applied for a scholarship in Germany.", exTr: { ru: "Она подала заявление на стипендию в Германии.", uz: "U Germaniyadagi stipendiya uchun ariza berdi." },
          },
          {
            w: "application", ipa: "/ˌæp.lɪˈkeɪ.ʃən/", pos: "noun",
            def: { en: "the form or letter you send when you apply for something", ru: "бланк или письмо, которое отправляют при подаче заявки; заявление", uz: "biror narsaga murojaat qilganda yuboriladigan ariza yoki xat" },
            tr: { ru: "заявление, заявка", uz: "ariza" },
            ex: "My application was sent two weeks ago.", exTr: { ru: "Моё заявление отправили две недели назад.", uz: "Arizam ikki hafta oldin yuborilgan." },
          },
          {
            w: "applicant", ipa: "/ˈæp.lɪ.kənt/", pos: "noun",
            def: { en: "a person who applies for something", ru: "человек, который подаёт заявление; кандидат, соискатель", uz: "biror narsaga ariza beruvchi shaxs; nomzod" },
            tr: { ru: "кандидат, заявитель", uz: "nomzod, ariza beruvchi" },
            ex: "There were two hundred applicants for ten places.", exTr: { ru: "На десять мест было двести кандидатов.", uz: "O‘nta o‘ringa ikki yuz nomzod bor edi." },
          },
          {
            w: "scholarship", ipa: "/ˈskɒl.ə.ʃɪp/", pos: "noun",
            def: { en: "money given to a student so that they can study", ru: "деньги, которые дают студенту на учёбу; стипендия, грант", uz: "talabaga o‘qishi uchun beriladigan pul; stipendiya" },
            tr: { ru: "стипендия", uz: "stipendiya" },
            ex: "He won a scholarship to study in Seoul.", exTr: { ru: "Он выиграл стипендию на учёбу в Сеуле.", uz: "U Seulda o‘qish uchun stipendiya yutdi." },
          },
          {
            w: "volunteer", ipa: "/ˌvɒl.ənˈtɪər/", pos: "noun / verb",
            def: { en: "a person who works without payment because they want to help", ru: "человек, который работает бесплатно, потому что хочет помочь; волонтёр", uz: "yordam bergisi kelgani uchun bepul ishlaydigan odam; ko‘ngilli" },
            tr: { ru: "волонтёр; вызваться", uz: "ko‘ngilli; ixtiyoriy bo‘lmoq" },
            ex: "Twenty volunteers cleaned the river bank.", exTr: { ru: "Двадцать волонтёров убрали берег реки.", uz: "Yigirma ko‘ngilli daryo qirg‘og‘ini tozaladi." },
          },
          {
            w: "suitable", ipa: "/ˈsuː.tə.bəl/", pos: "adjective",
            def: { en: "right for a particular purpose, person or situation", ru: "подходящий для определённой цели, человека или ситуации", uz: "ma’lum maqsad, odam yoki vaziyatga mos" },
            tr: { ru: "подходящий", uz: "mos" },
            ex: "I believe I am suitable for this position.", exTr: { ru: "Считаю, что подхожу на эту должность.", uz: "Bu lavozimga mos kelaman deb o‘ylayman." },
          },
          {
            w: "qualification", ipa: "/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/", pos: "noun",
            def: { en: "an exam result or certificate that shows what you can do", ru: "результат экзамена или сертификат, подтверждающий умения; квалификация, диплом", uz: "nimani uddalay olishingizni ko‘rsatadigan imtihon natijasi yoki sertifikat; malaka" },
            tr: { ru: "квалификация, диплом", uz: "malaka, sertifikat" },
            ex: "The job requires a teaching qualification.", exTr: { ru: "Для этой работы нужна педагогическая квалификация.", uz: "Bu ish o‘qituvchilik malakasini talab qiladi." },
          },
          {
            w: "reference", ipa: "/ˈref.ər.əns/", pos: "noun",
            def: { en: "a letter from a teacher or employer about how good you are", ru: "письмо от преподавателя или работодателя о ваших качествах; рекомендация", uz: "o‘qituvchi yoki ish beruvchidan olingan tavsiyanoma" },
            tr: { ru: "рекомендация", uz: "tavsiyanoma" },
            ex: "My head teacher wrote me a very good reference.", exTr: { ru: "Директор написал мне очень хорошую рекомендацию.", uz: "Maktab direktori menga juda yaxshi tavsiyanoma yozdi." },
          },
          {
            w: "attach", ipa: "/əˈtætʃ/", pos: "verb",
            def: { en: "to send a document together with a letter or email", ru: "отправлять документ вместе с письмом; прилагать, прикреплять", uz: "hujjatni xat bilan birga yubormoq; ilova qilmoq" },
            tr: { ru: "прилагать", uz: "ilova qilmoq" },
            ex: "I have attached a copy of my certificate.", exTr: { ru: "Я приложил копию сертификата.", uz: "Sertifikatimning nusxasini ilova qildim." },
          },
          {
            w: "deadline", ipa: "/ˈded.laɪn/", pos: "noun",
            def: { en: "the last day or time when something must be done", ru: "последний день или час, когда что-то нужно сделать; крайний срок", uz: "biror ishni bajarish kerak bo‘lgan oxirgi kun yoki vaqt; muddat" },
            tr: { ru: "крайний срок", uz: "oxirgi muddat" },
            ex: "The deadline is Friday at five o'clock.", exTr: { ru: "Крайний срок — пятница, пять часов.", uz: "Oxirgi muddat — juma kuni soat beshda." },
          },
          {
            w: "be grateful", ipa: "/ˌbi ˈɡreɪt.fəl/", pos: "phrase",
            def: { en: "to feel thankful; used in polite formal requests", ru: "быть благодарным; используется в вежливых официальных просьбах", uz: "minnatdor bo‘lmoq; xushmuomala rasmiy iltimoslarda ishlatiladi" },
            tr: { ru: "быть признательным", uz: "minnatdor bo‘lmoq" },
            ex: "I would be grateful if you could reply before Monday.", exTr: { ru: "Был бы признателен, если бы вы ответили до понедельника.", uz: "Dushanbagacha javob bersangiz, minnatdor bo‘lardim." },
          },
          {
            w: "look forward to", ipa: "/ˌlʊk ˈfɔː.wəd tuː/", pos: "phrase",
            def: { en: "to feel happy about something that is going to happen; + verb -ing", ru: "ждать чего-то с радостью; после него глагол с -ing", uz: "bo‘lajak narsani intiqlik bilan kutmoq; keyin fe’l -ing bilan keladi" },
            tr: { ru: "с нетерпением ждать", uz: "intiqlik bilan kutmoq" },
            ex: "I look forward to meeting you in September.", exTr: { ru: "С нетерпением жду встречи с вами в сентябре.", uz: "Sentyabrda siz bilan uchrashishni intiqlik bilan kutaman." },
          },
          {
            w: "fluently", ipa: "/ˈfluː.ənt.li/", pos: "adverb",
            def: { en: "speaking or reading easily, without stopping", ru: "говоря или читая легко, без остановок; свободно", uz: "oson, to‘xtalmasdan gapirib yoki o‘qib; ravon" },
            tr: { ru: "свободно, бегло", uz: "ravon" },
            ex: "She speaks three languages fluently.", exTr: { ru: "Она свободно говорит на трёх языках.", uz: "U uch tilda ravon gapiradi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "Dear Sir or Madam, … Yours sincerely,", right: "Dear Sir or Madam, … Yours faithfully,",
            why: {
              en: "No name in the greeting → Yours faithfully. With a name (Dear Mr Tashev) → Yours sincerely.",
              ru: "Нет имени в обращении → Yours faithfully. Если имя есть (Dear Mr Tashev) → Yours sincerely.",
              uz: "Murojaatda ism bo‘lmasa → Yours faithfully. Ism bo‘lsa (Dear Mr Tashev) → Yours sincerely.",
            },
          },
          {
            wrong: "I am writing for apply for your course.", right: "I am writing to apply for your course.",
            why: {
              en: "Purpose = to + verb. For is followed by a noun: for a place on your course.",
              ru: "Цель — to + глагол. После for идёт существительное: for a place on your course.",
              uz: "Maqsad — to + fe’l. For dan keyin ot keladi: for a place on your course.",
            },
          },
          {
            wrong: "I look forward to hear from you.", right: "I look forward to hearing from you.",
            why: {
              en: "Here to is a preposition, so the next verb ends in -ing. Compare: I want to hear from you.",
              ru: "Здесь to — предлог, поэтому следующий глагол с -ing. Сравните: I want to hear from you.",
              uz: "Bu yerda to — predlog, shuning uchun keyingi fe’l -ing bilan tugaydi. Taqqoslang: I want to hear from you.",
            },
          },
          {
            wrong: "I'm really interested and I can't wait to start!", right: "I am very interested in the programme and I would be pleased to start in July.",
            why: {
              en: "Formal letters avoid contractions, slang and exclamation marks.",
              ru: "В официальных письмах не используют сокращения, сленг и восклицательные знаки.",
              uz: "Rasmiy xatlarda qisqartma, jargon va undov belgisi ishlatilmaydi.",
            },
          },
          {
            wrong: "I am waiting your answer.", right: "I look forward to hearing from you.",
            why: {
              en: "wait takes for (wait for an answer), but in a letter the standard closing is I look forward to hearing from you.",
              ru: "После wait нужен for (wait for an answer), но стандартная концовка письма — I look forward to hearing from you.",
              uz: "wait dan keyin for kerak (wait for an answer), lekin xatning odatiy yakuni — I look forward to hearing from you.",
            },
          },
          {
            wrong: "I have a big experience of teaching.", right: "I have a lot of experience of teaching.",
            why: {
              en: "experience in this sense is uncountable: a lot of / plenty of experience, not “a big experience”.",
              ru: "experience в этом значении неисчисляемое: a lot of / plenty of experience, но не «a big experience».",
              uz: "Bu ma’noda experience sanalmaydi: a lot of / plenty of experience, «a big experience» emas.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e1", kind: "match",
          instr: { en: "Match the phrase with its job in the letter.", ru: "Соедините фразу с её ролью в письме.", uz: "Iborani xatdagi vazifasi bilan moslang." },
          pairs: [
            { en: "I am writing to apply for…", m: { en: "says why you are writing", ru: "называет причину письма", uz: "yozish sababini bildiradi" } },
            { en: "I believe I am suitable because…", m: { en: "explains why they should choose you", ru: "объясняет, почему выбрать вас", uz: "nega sizni tanlash kerakligini tushuntiradi" } },
            { en: "Please find my CV attached.", m: { en: "points to a document", ru: "указывает на приложенный документ", uz: "ilova qilingan hujjatga ishora qiladi" } },
            { en: "I would be grateful if you could…", m: { en: "makes a polite request", ru: "вежливо о чём-то просит", uz: "xushmuomalalik bilan iltimos qiladi" } },
            { en: "Yours faithfully", m: { en: "ends a letter with no name in the greeting", ru: "завершает письмо без имени в обращении", uz: "murojaatda ism bo‘lmagan xatni yakunlaydi" } },
          ],
          hint: { en: "Think about the order: why → why me → documents → request → sign-off.", ru: "Подумайте о порядке: зачем → почему я → документы → просьба → подпись.", uz: "Tartibni o‘ylang: nega → nega men → hujjatlar → iltimos → imzo." },
          why: { en: "Every part of a formal letter has one job. Learn the phrase for each.", ru: "У каждой части официального письма своя задача. Запомните фразу для каждой.", uz: "Rasmiy xatning har bir qismi o‘z vazifasiga ega. Har biri uchun iborani yodlang." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e2", kind: "mc", instr: CHOOSE,
          prompt: "Your letter begins “Dear Sir or Madam,”. How should it end?",
          options: ["Yours faithfully", "Yours sincerely", "Best wishes", "See you soon"], answer: 0,
          wrong: {
            1: { en: "Yours sincerely goes with a name in the greeting.", ru: "Yours sincerely используют, когда в обращении есть имя.", uz: "Yours sincerely murojaatda ism bo‘lganda ishlatiladi." },
            2: { en: "Best wishes is friendly, not formal.", ru: "Best wishes — дружеское, не официальное.", uz: "Best wishes — do‘stona, rasmiy emas." },
          },
          hint: { en: "No name → f… ; name → s… .", ru: "Нет имени → f…; есть имя → s… .", uz: "Ism yo‘q → f…; ism bor → s… ." },
          why: { en: "Dear Sir or Madam → Yours faithfully.", ru: "Dear Sir or Madam → Yours faithfully.", uz: "Dear Sir or Madam → Yours faithfully." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e3", kind: "mc", instr: CHOOSE,
          prompt: "Your letter begins “Dear Ms Karimova,”. How should it end?",
          options: ["Yours sincerely", "Yours faithfully", "Love", "Bye for now"], answer: 0,
          hint: { en: "You know the person's name.", ru: "Имя адресата известно.", uz: "Murojaat qilayotgan odamning ismi ma’lum." },
          why: { en: "Dear + name → Yours sincerely.", ru: "Dear + имя → Yours sincerely.", uz: "Dear + ism → Yours sincerely." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e4", kind: "mc", instr: CHOOSE,
          prompt: "Which sentence is suitable for the first line of a formal application?",
          options: [
            "I am writing to apply for a place on your summer course.",
            "Hi! I saw your course and I want to join.",
            "I'm writing because I wanna do your course.",
            "Can you tell me about the course? Thanks!",
          ], answer: 0,
          wrong: {
            1: { en: "Hi and the exclamation mark are too informal for a letter of application.", ru: "Hi и восклицательный знак слишком неформальны для письма-заявления.", uz: "Hi va undov belgisi ariza xati uchun juda norasmiy." },
          },
          hint: { en: "Full forms, no slang, the reason first.", ru: "Полные формы, без сленга, сначала причина.", uz: "To‘liq shakllar, jargonsiz, avval sabab." },
          why: { en: "I am writing to apply for… is the standard formal opening.", ru: "I am writing to apply for… — стандартное официальное начало.", uz: "I am writing to apply for… — odatiy rasmiy boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e5", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "I am writing ___ apply for the volunteer programme in Bukhara.",
          answer: ["to"],
          tr: { ru: "Пишу, чтобы подать заявку на волонтёрскую программу в Бухаре.", uz: "Buxorodagi ko‘ngillilar dasturi uchun ariza bermoqdaman." },
          hint: { en: "Purpose: ___ + verb.", ru: "Цель: ___ + глагол.", uz: "Maqsad: ___ + fe’l." },
          why: { en: "to + infinitive shows purpose. “for apply” is wrong.", ru: "to + инфинитив выражает цель. «for apply» — ошибка.", uz: "to + infinitiv maqsadni bildiradi. «for apply» — xato." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e6", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "I would be ___ if you could send me the application form.",
          answer: ["grateful", "thankful"],
          tr: { ru: "Был бы признателен, если бы вы прислали мне бланк заявления.", uz: "Ariza blankasini yuborsangiz, minnatdor bo‘lardim." },
          hint: { en: "An adjective meaning “thankful”.", ru: "Прилагательное со значением «благодарный».", uz: "«Minnatdor» ma’nosidagi sifat." },
          why: { en: "I would be grateful if you could… is the standard polite formal request.", ru: "I would be grateful if you could… — стандартная вежливая официальная просьба.", uz: "I would be grateful if you could… — odatiy xushmuomala rasmiy iltimos." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e7", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Choose all the sentences that are suitable for a formal letter.",
          options: [
            "I have attached a reference from my class teacher.",
            "Furthermore, I have experience of working in a team.",
            "I can't wait to hear from you!!",
            "Thank you for considering my application.",
            "Drop me a line when you decide.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Look for contractions, exclamation marks and informal phrasal verbs.", ru: "Ищите сокращения, восклицательные знаки и разговорные фразовые глаголы.", uz: "Qisqartma, undov belgisi va so‘zlashuv frazeologik fe’llarini qidiring." },
          why: { en: "“Can't wait” and “drop me a line” belong in a message to a friend.", ru: "«Can't wait» и «drop me a line» уместны в сообщении другу.", uz: "«Can't wait» va «drop me a line» do‘stga yozilgan xabarga mos keladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e8", kind: "order", instr: ORDER,
          words: ["I", "am", "writing", "to", "apply", "for", "the", "scholarship", "advertised", "on", "your", "website."],
          tr: { ru: "Пишу, чтобы подать заявку на стипендию, объявленную на вашем сайте.", uz: "Saytingizda e’lon qilingan stipendiya uchun ariza bermoqdaman." },
          hint: { en: "Start with the reason for writing.", ru: "Начните с причины письма.", uz: "Yozish sababidan boshlang." },
          why: { en: "I am writing to apply for + the thing + where you saw it.", ru: "I am writing to apply for + предмет заявки + где вы это увидели.", uz: "I am writing to apply for + nima uchun + buni qayerda ko‘rgansiz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e9", kind: "order", instr: ORDER,
          words: ["I", "have", "attached", "my", "CV", "and", "a", "reference", "from", "my", "teacher."],
          tr: { ru: "Прилагаю резюме и рекомендацию от преподавателя.", uz: "Rezyume va o‘qituvchimdan tavsiyanomani ilova qildim." },
          hint: { en: "Present perfect: have + V3.", ru: "Present Perfect: have + V3.", uz: "Present Perfect: have + V3." },
          why: { en: "I have attached… tells the reader the documents are with the letter.", ru: "I have attached… сообщает читателю, что документы приложены к письму.", uz: "I have attached… o‘quvchiga hujjatlar xat bilan birga ekanini bildiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e10", kind: "order", instr: ORDER_Q,
          words: ["Where", "should", "I", "send", "my", "application", "form?"],
          tr: { ru: "Куда мне отправить бланк заявления?", uz: "Ariza blankasini qayerga yuborishim kerak?" },
          hint: { en: "Where + should + subject + verb?", ru: "Where + should + подлежащее + глагол?", uz: "Where + should + ega + fe’l?" },
          why: { en: "should asks for advice or instructions in a polite question.", ru: "should в вежливом вопросе используется для совета или инструкции.", uz: "should xushmuomala savolda maslahat yoki ko‘rsatma so‘rash uchun ishlatiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e11", kind: "fix", instr: FIX,
          sentence: "I am writing for apply for a place on the course.", at: 3, answer: ["to"],
          hint: { en: "How do we show purpose before a verb?", ru: "Как выражают цель перед глаголом?", uz: "Fe’l oldidan maqsad qanday ifodalanadi?" },
          why: { en: "to + verb for purpose: I am writing to apply…", ru: "to + глагол для цели: I am writing to apply…", uz: "Maqsad uchun to + fe’l: I am writing to apply…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e12", kind: "fix", instr: FIX,
          sentence: "I look forward to hear from you soon.", at: 4, answer: ["hearing"],
          hint: { en: "What form follows look forward to?", ru: "Какая форма идёт после look forward to?", uz: "look forward to dan keyin qaysi shakl keladi?" },
          why: { en: "look forward to is followed by -ing: hearing.", ru: "После look forward to идёт -ing: hearing.", uz: "look forward to dan keyin -ing keladi: hearing." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e13", kind: "fix", instr: FIX,
          sentence: "I hope you will considerate my application carefully.", at: 4, answer: ["consider"],
          hint: { en: "After will we need the base form of the verb.", ru: "После will нужна начальная форма глагола.", uz: "will dan keyin fe’lning asosiy shakli kerak." },
          why: { en: "consider is the verb; considerate is an adjective meaning “kind”.", ru: "consider — глагол; considerate — прилагательное со значением «внимательный».", uz: "consider — fe’l; considerate — «e’tiborli» ma’nosidagi sifat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e14", kind: "mc", instr: CHOOSE,
          prompt: "Read the model letter again. Why does Aziz mention the children's camp?",
          options: [
            "To show that he already has useful experience.",
            "To explain why he cannot start in July.",
            "To ask for money for the programme.",
            "To say that he prefers working alone.",
          ], answer: 0,
          wrong: {
            3: { en: "He writes that he is used to working in a team.", ru: "Он пишет, что привык работать в команде.", uz: "U jamoada ishlashga o‘rganganini yozadi." },
          },
          hint: { en: "Look at the paragraph about what he has done.", ru: "Посмотрите абзац о том, что он уже делал.", uz: "U nimalar qilganiga oid xatboshiga qarang." },
          why: { en: "Experience is the strongest argument that you are a suitable applicant.", ru: "Опыт — самый сильный аргумент, что вы подходящий кандидат.", uz: "Tajriba — mos nomzod ekaningizni isbotlovchi eng kuchli dalil." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e15", kind: "listen", instr: LISTEN,
          say: "I would be grateful if you could tell me whether the programme covers accommodation.",
          prompt: "What does the writer want to know?",
          options: ["Whether a place to stay is included.", "How much the flight costs.", "When the course starts.", "Who the teachers are."], answer: 0,
          hint: { en: "Listen for one long noun at the end.", ru: "Прислушайтесь к длинному существительному в конце.", uz: "Oxiridagi uzun otga quloq soling." },
          why: { en: "accommodation = a place to live or stay.", ru: "accommodation — жильё, место проживания.", uz: "accommodation — turar joy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-apply-write-e16", kind: "dict", instr: DICT,
          say: "I look forward to hearing from you.",
          answer: ["I look forward to hearing from you."],
          hint: { en: "Seven words. The verb after to ends in -ing.", ru: "Семь слов. Глагол после to оканчивается на -ing.", uz: "Yettita so‘z. to dan keyingi fe’l -ing bilan tugaydi." },
          why: { en: "This is the standard closing line of a formal letter.", ru: "Это стандартная завершающая фраза официального письма.", uz: "Bu — rasmiy xatning odatiy yakuniy jumlasi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Practise the formal phrases aloud. Repeat each sentence, then say the whole set without looking.",
          ru: "Проговорите официальные фразы вслух. Повторите каждое предложение, затем произнесите все, не глядя в текст.",
          uz: "Rasmiy iboralarni ovoz chiqarib mashq qiling. Har bir gapni takrorlang, so‘ng matnga qaramay hammasini ayting.",
        },
        lines: [
          { voice: "m", text: "I am writing to apply for a place on your summer programme.", tr: { ru: "Пишу, чтобы подать заявку на место в вашей летней программе.", uz: "Yozgi dasturingizda o‘rin olish uchun ariza bermoqdaman." } },
          { voice: "f", text: "I believe I am suitable because I have experience of working with children.", tr: { ru: "Считаю, что подхожу, потому что у меня есть опыт работы с детьми.", uz: "Bolalar bilan ishlash tajribam borligi uchun mos kelaman deb o‘ylayman." } },
          { voice: "m2", text: "Furthermore, I speak English and Russian fluently.", tr: { ru: "Кроме того, я свободно говорю по-английски и по-русски.", uz: "Bundan tashqari, ingliz va rus tillarida ravon gapiraman." } },
          { voice: "f2", text: "I would be grateful if you could send me more information.", tr: { ru: "Был бы признателен, если бы вы прислали мне больше информации.", uz: "Ko‘proq ma’lumot yuborsangiz, minnatdor bo‘lardim." } },
          { voice: "m", text: "I look forward to hearing from you. Yours faithfully, Aziz Karimov.", tr: { ru: "С нетерпением жду вашего ответа. С уважением, Азиз Каримов.", uz: "Javobingizni intiqlik bilan kutaman. Hurmat bilan, Aziz Karimov." } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "Write a formal letter of application (150–190 words) for a course, a scholarship or a volunteer programme abroad. Include: the reason for writing in sentence one, who you are and what you have done, why you are suitable, one polite question, and the correct sign-off.",
          ru: "Напишите официальное письмо-заявление (150–190 слов) на курс, стипендию или волонтёрскую программу за рубежом. Включите: причину письма в первом предложении, кто вы и что уже сделали, почему вы подходите, один вежливый вопрос и правильную подпись.",
          uz: "Kurs, stipendiya yoki chet eldagi ko‘ngillilar dasturi uchun rasmiy ariza xati yozing (150–190 so‘z). Quyidagilarni kiriting: birinchi gapda yozish sababi, siz kimsiz va nimalar qilgansiz, nega mos kelasiz, bitta xushmuomala savol va to‘g‘ri imzo.",
        },
        tips: [
          { en: "Check the pair: Dear Sir or Madam → Yours faithfully; Dear Mr / Ms + name → Yours sincerely.", ru: "Проверьте пару: Dear Sir or Madam → Yours faithfully; Dear Mr / Ms + имя → Yours sincerely.", uz: "Juftlikni tekshiring: Dear Sir or Madam → Yours faithfully; Dear Mr / Ms + ism → Yours sincerely." },
          { en: "No contractions: write I am, I have not, I would like.", ru: "Без сокращений: пишите I am, I have not, I would like.", uz: "Qisqartmalarsiz: I am, I have not, I would like deb yozing." },
          { en: "Give evidence, not adjectives: instead of “I am very responsible”, say what you did.", ru: "Приводите факты, а не прилагательные: вместо «I am very responsible» напишите, что вы сделали.", uz: "Sifat emas, dalil keltiring: «I am very responsible» o‘rniga nima qilganingizni yozing." },
        ],
        model: "Dear Sir or Madam,\n\nI am writing to apply for a place on the English Summer School in Edinburgh, which was advertised on your website last week.\n\nI am seventeen years old and I am in my final year at school number 12 in Tashkent. I have studied English for eight years and I passed my last school exam with the highest mark. Outside school, I help younger pupils with their reading twice a week, and last year I was a volunteer at an international chess tournament, where I translated for guests from three countries.\n\nI believe I am a suitable applicant because I am used to working in a team and I am not afraid to speak in front of people. In addition, I would like to improve my pronunciation before I apply to university, as I hope to study international law.\n\nI have attached my CV and a reference from my English teacher. I would be grateful if you could tell me whether the fee includes accommodation.\n\nI look forward to hearing from you.\n\nYours faithfully,\n\nMadina Yusupova",
        modelTr: {
          ru: "Уважаемые дамы и господа! Пишу, чтобы подать заявку на участие в летней школе английского языка в Эдинбурге, объявление о которой было размещено на вашем сайте на прошлой неделе. Мне семнадцать лет, я учусь в выпускном классе школы № 12 в Ташкенте. Английский я изучаю восемь лет и последний школьный экзамен сдала на высший балл. Вне школы я дважды в неделю помогаю младшим ученикам с чтением, а в прошлом году была волонтёром на международном шахматном турнире, где переводила для гостей из трёх стран. Считаю, что подхожу, потому что привыкла работать в команде и не боюсь выступать перед людьми. Кроме того, я хотела бы улучшить произношение до поступления в университет, так как планирую изучать международное право. Прилагаю резюме и рекомендацию учителя английского. Была бы признательна, если бы вы сообщили, входит ли проживание в стоимость. С нетерпением жду ответа. С уважением, Мадина Юсупова.",
          uz: "Hurmatli janoblar! O‘tgan hafta saytingizda e’lon qilingan Edinburgdagi ingliz tili yozgi maktabida o‘rin olish uchun ariza bermoqdaman. Men o‘n yetti yoshdaman va Toshkentdagi 12-maktabning bitiruvchi sinfida o‘qiyman. Ingliz tilini sakkiz yildan beri o‘rganaman va oxirgi maktab imtihonini eng yuqori ball bilan topshirdim. Maktabdan tashqari haftada ikki marta kichik sinf o‘quvchilariga o‘qishda yordam beraman, o‘tgan yili esa xalqaro shaxmat turnirida ko‘ngilli bo‘lib, uch mamlakatdan kelgan mehmonlarga tarjima qildim. O‘zimni mos nomzod deb bilaman, chunki jamoada ishlashga o‘rganganman va odamlar oldida gapirishdan qo‘rqmayman. Bundan tashqari, universitetga hujjat topshirishdan oldin talaffuzimni yaxshilamoqchiman, chunki xalqaro huquqni o‘rganmoqchiman. Rezyumem va ingliz tili o‘qituvchimning tavsiyanomasini ilova qildim. To‘lov turar joyni qamrab oladimi, aytsangiz minnatdor bo‘lardim. Javobingizni intiqlik bilan kutaman. Hurmat bilan, Madina Yusupova.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-apply-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which opening is correct for a formal application?",
        options: [
          "I am writing to apply for the post of summer assistant.",
          "I write for apply to the post of summer assistant.",
          "I'm writing because I want the summer assistant job.",
          "Hello, is the summer assistant job still free?",
        ], answer: 0,
        hint: { en: "Present continuous + to + verb, full forms.", ru: "Present Continuous + to + глагол, полные формы.", uz: "Present Continuous + to + fe’l, to‘liq shakllar." },
        why: { en: "I am writing to apply for… — the standard formal first sentence.", ru: "I am writing to apply for… — стандартное первое предложение официального письма.", uz: "I am writing to apply for… — rasmiy xatning odatiy birinchi gapi." },
      },
      {
        id: "b1-apply-write-q2", kind: "fill",
        instr: { en: "Complete the closing line with one word.", ru: "Дополните завершающую фразу одним словом.", uz: "Yakuniy jumlani bitta so‘z bilan to‘ldiring." },
        prompt: "I look forward to ___ from you.",
        answer: ["hearing"],
        tr: { ru: "С нетерпением жду вашего ответа.", uz: "Javobingizni intiqlik bilan kutaman." },
        hint: { en: "The -ing form of hear.", ru: "Форма hear с -ing.", uz: "hear fe’lining -ing shakli." },
        why: { en: "to is a preposition here, so we use hearing.", ru: "Здесь to — предлог, поэтому используется hearing.", uz: "Bu yerda to — predlog, shuning uchun hearing ishlatiladi." },
      },
      {
        id: "b1-apply-write-q3", kind: "mc", instr: CHOOSE,
        prompt: "You are writing to Dr Rustamov. How should the letter end?",
        options: ["Yours sincerely", "Yours faithfully", "All the best", "Kind regards to all"], answer: 0,
        hint: { en: "You know the name.", ru: "Имя известно.", uz: "Ism ma’lum." },
        why: { en: "A name in the greeting → Yours sincerely.", ru: "Имя в обращении → Yours sincerely.", uz: "Murojaatda ism bor → Yours sincerely." },
      },
      {
        id: "b1-apply-write-q4", kind: "fix", instr: FIX,
        sentence: "I would be grateful if you could sent me the form.", at: 7, answer: ["send"],
        hint: { en: "What form comes after could?", ru: "Какая форма идёт после could?", uz: "could dan keyin qaysi shakl keladi?" },
        why: { en: "After could we use the base form: could send.", ru: "После could — начальная форма: could send.", uz: "could dan keyin asosiy shakl: could send." },
      },
      {
        id: "b1-apply-write-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence best shows that you are suitable for a volunteer programme?",
        options: [
          "Last summer I worked as a helper at a children's camp for six weeks.",
          "I am a very good person and everybody likes me.",
          "I really need this programme because I am bored at home.",
          "I think your programme is probably interesting.",
        ], answer: 0,
        wrong: {
          1: { en: "Adjectives about yourself prove nothing; facts do.", ru: "Прилагательные о себе ничего не доказывают — доказывают факты.", uz: "O‘zingiz haqingizdagi sifatlar hech narsani isbotlamaydi; faktlar isbotlaydi." },
        },
        hint: { en: "Which option gives real evidence?", ru: "В каком варианте есть реальные факты?", uz: "Qaysi variantda haqiqiy dalil bor?" },
        why: { en: "Give concrete experience with details: what, where, how long.", ru: "Приводите конкретный опыт с деталями: что, где, как долго.", uz: "Aniq tajribani tafsilotlari bilan bering: nima, qayerda, qancha vaqt." },
      },
    ],
  },
  {
    id: "b1-instructions", level: "b1", unit: "b1-u18", title: "Giving instructions",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to give clear, step-by-step instructions — how to use a machine or how to get somewhere — with phrases like First, make sure you…, Once that's done… and Be careful not to…, and check that the other person has understood.",
      ru: "Вы научитесь давать чёткие пошаговые инструкции — как пользоваться устройством или как куда-то добраться — с помощью фраз First, make sure you…, Once that's done…, Be careful not to… и проверять, понял ли вас собеседник.",
      uz: "Siz aniq, bosqichma-bosqich ko‘rsatma berishni — qurilmadan qanday foydalanish yoki biror joyga qanday borishni — First, make sure you…, Once that's done…, Be careful not to… kabi iboralar bilan tushuntirishni va suhbatdoshingiz tushunganini tekshirishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "One step at a time", ru: "Шаг за шагом", uz: "Bosqichma-bosqich" },
        body: {
          en: "Good instructions are short sentences in the right order. The main verb form is the imperative — the verb with no subject: Press the green button. Turn left at the lights. To show the order, put a signpost in front of each step: First / First of all…, Then…, After that…, Once that's done…, Finally… Before the first step, people often check that everything is ready: Before you start, make sure you have your card. Notice that make sure is followed by a present tense, never by will: make sure you have it, not “make sure you will have it”.",
          ru: "Хорошая инструкция — это короткие предложения в правильном порядке. Основная форма глагола — повелительное наклонение, то есть глагол без подлежащего: Press the green button. Turn left at the lights. Чтобы показать порядок, перед каждым шагом ставят указатель: First / First of all…, Then…, After that…, Once that's done…, Finally… Перед первым шагом обычно проверяют, всё ли готово: Before you start, make sure you have your card. Обратите внимание: после make sure идёт настоящее время, но не will: make sure you have it, а не «make sure you will have it».",
          uz: "Yaxshi ko‘rsatma — to‘g‘ri tartibdagi qisqa gaplar. Asosiy fe’l shakli — buyruq mayli, ya’ni egasiz fe’l: Press the green button. Turn left at the lights. Tartibni ko‘rsatish uchun har bir qadam oldiga ishora qo‘yiladi: First / First of all…, Then…, After that…, Once that's done…, Finally… Birinchi qadamdan oldin odatda hamma narsa tayyorligini tekshirishadi: Before you start, make sure you have your card. E’tibor bering: make sure dan keyin hozirgi zamon keladi, will emas: make sure you have it, «make sure you will have it» emas.",
        },
        rules: [
          {
            en: "Imperative = the bare verb: Press… · Hold the button down… · Don't press it twice.",
            ru: "Повелительное наклонение — глагол без окончаний: Press… · Hold the button down… · Don't press it twice.",
            uz: "Buyruq mayli — qo‘shimchasiz fe’l: Press… · Hold the button down… · Don't press it twice.",
          },
          {
            en: "Order words: First (of all) → Then / After that → Once that's done → Finally.",
            ru: "Слова порядка: First (of all) → Then / After that → Once that's done → Finally.",
            uz: "Tartib so‘zlari: First (of all) → Then / After that → Once that's done → Finally.",
          },
          {
            en: "make sure (that) + present: Make sure you take your ticket. (never make sure you will take)",
            ru: "make sure (that) + настоящее время: Make sure you take your ticket. (но не make sure you will take)",
            uz: "make sure (that) + hozirgi zamon: Make sure you take your ticket. (make sure you will take emas)",
          },
          {
            en: "After until, before, when and as soon as we also use the present: until you see the bridge.",
            ru: "После until, before, when и as soon as тоже используется настоящее время: until you see the bridge.",
            uz: "until, before, when va as soon as dan keyin ham hozirgi zamon ishlatiladi: until you see the bridge.",
          },
        ],
        pattern: "First… → Then… → Once that's done… → Finally… · Make sure you + present",
      },
      {
        t: "explain",
        head: { en: "Softer instructions and checking understanding", ru: "Более мягкие инструкции и проверка понимания", uz: "Yumshoqroq ko‘rsatma va tushunganini tekshirish" },
        body: {
          en: "A string of imperatives can sound like an order, so we often soften them. You need to + verb and You have to + verb explain what is necessary. It's best to / I'd recommend + -ing gives advice. For dangers, use Be careful not to + verb or Don't forget to + verb. After explaining, check that the other person is following you: Does that make sense? · Have you got that? · Shall I go through it again? If you are the listener, ask: Sorry, could you run through that again? · So, do I press it twice? Repeating the step in your own words is the safest way to check.",
          ru: "Цепочка повелительных предложений может звучать как приказ, поэтому их часто смягчают. You need to + глагол и You have to + глагол объясняют, что необходимо. It's best to / I'd recommend + -ing дают совет. Об опасностях говорят так: Be careful not to + глагол или Don't forget to + глагол. После объяснения проверьте, успевает ли собеседник: Does that make sense? · Have you got that? · Shall I go through it again? Если слушаете вы, спросите: Sorry, could you run through that again? · So, do I press it twice? Повторить шаг своими словами — самый надёжный способ проверить.",
          uz: "Ketma-ket buyruq gaplar buyruqdek eshitilishi mumkin, shuning uchun ular ko‘pincha yumshatiladi. You need to + fe’l va You have to + fe’l nima zarurligini tushuntiradi. It's best to / I'd recommend + -ing maslahat beradi. Xavf haqida shunday aytiladi: Be careful not to + fe’l yoki Don't forget to + fe’l. Tushuntirgandan so‘ng suhbatdoshingiz tushunayotganini tekshiring: Does that make sense? · Have you got that? · Shall I go through it again? Agar siz tinglovchi bo‘lsangiz, so‘rang: Sorry, could you run through that again? · So, do I press it twice? Qadamni o‘z so‘zlaringiz bilan takrorlash — tekshirishning eng ishonchli yo‘li.",
        },
        rules: [
          {
            en: "You need to / You have to + bare verb: You need to press it twice. (not “need to pressing”)",
            ru: "You need to / You have to + глагол без to-окончаний: You need to press it twice. (но не «need to pressing»)",
            uz: "You need to / You have to + sof fe’l: You need to press it twice. («need to pressing» emas)",
          },
          {
            en: "Be careful not to + verb: Be careful not to touch the hot plate.",
            ru: "Be careful not to + глагол: Be careful not to touch the hot plate. (Осторожно, не трогайте горячую плиту.)",
            uz: "Be careful not to + fe’l: Be careful not to touch the hot plate. (Ehtiyot bo‘ling, issiq plitaga tegmang.)",
          },
          {
            en: "Checking: Does that make sense? · Have you got that? · Shall I go through it again?",
            ru: "Проверка: Does that make sense? (Понятно?) · Have you got that? · Shall I go through it again? (Повторить?)",
            uz: "Tekshirish: Does that make sense? (Tushunarlimi?) · Have you got that? · Shall I go through it again? (Yana takrorlaymi?)",
          },
          {
            en: "Directions: head towards the park · take the second turning on the right · it's opposite the bank",
            ru: "Направления: head towards the park (идите в сторону парка) · take the second turning on the right (второй поворот направо) · it's opposite the bank (напротив банка)",
            uz: "Yo‘l ko‘rsatish: head towards the park (bog‘ tomon yuring) · take the second turning on the right (o‘ngdagi ikkinchi burilish) · it's opposite the bank (bank ro‘parasida)",
          },
          {
            en: "Tell / show somebody how to…, but explain something TO somebody: Tell me how it works. · Explain it to me.",
            ru: "Tell / show somebody how to…, но explain something TO somebody: Tell me how it works. · Explain it to me.",
            uz: "Tell / show somebody how to…, lekin explain something TO somebody: Tell me how it works. · Explain it to me.",
          },
        ],
        pattern: "You need to… · Be careful not to… · Don't forget to… · Does that make sense?",
      },
      {
        t: "dialog",
        lines: [
          { who: "Timur", voice: "m", text: "Olga, could you show me how this ticket machine works? I've never used one.", tr: { ru: "Ольга, покажешь, как работает этот билетный автомат? Я им ни разу не пользовался.", uz: "Olga, shu chipta avtomati qanday ishlashini ko‘rsata olasanmi? Men hech ishlatmaganman." } },
          { who: "Olga", voice: "f", text: "Of course. First of all, make sure you have a bank card or small notes — it doesn't give much change.", tr: { ru: "Конечно. Прежде всего убедись, что у тебя есть карта или мелкие купюры: сдачи он даёт мало.", uz: "Albatta. Avvalo, bank karta yoki mayda pul borligiga ishonch hosil qil — u ko‘p qaytim bermaydi." } },
          { who: "Timur", voice: "m", text: "I've got a card. What next?", tr: { ru: "Карта есть. Что дальше?", uz: "Kartam bor. Keyin-chi?" } },
          { who: "Olga", voice: "f", text: "Touch the screen to wake it up, then choose English in the top corner. After that, select the number of journeys.", tr: { ru: "Коснись экрана, чтобы он включился, затем выбери English в верхнем углу. После этого выбери количество поездок.", uz: "Ekranga tegib uyg‘ot, so‘ng yuqori burchakdan English ni tanla. Shundan keyin safarlar sonini tanla." } },
          { who: "Timur", voice: "m", text: "Two journeys. And then I pay?", tr: { ru: "Две поездки. А потом плачу?", uz: "Ikkita safar. Keyin to‘laymanmi?" } },
          { who: "Olga", voice: "f", text: "Exactly. Once that's done, put your card on the reader and wait for the beep. Be careful not to take the card away too early.", tr: { ru: "Именно. Когда это сделаешь, приложи карту к считывателю и дождись сигнала. Только не убирай карту слишком рано.", uz: "Aynan. Shu ish bitgach, kartani o‘quvchiga qo‘y va signalni kut. Kartani juda erta olib qo‘yma." } },
          { who: "Timur", voice: "m", text: "And the ticket comes out at the bottom?", tr: { ru: "А билет выходит снизу?", uz: "Chipta pastdan chiqadimi?" } },
          { who: "Olga", voice: "f", text: "Yes, from the slot under the screen. Don't forget to take your receipt as well. Does that make sense?", tr: { ru: "Да, из отверстия под экраном. Не забудь ещё забрать чек. Понятно?", uz: "Ha, ekran ostidagi tirqishdan. Chekni ham olishni unutma. Tushunarlimi?" } },
          { who: "Timur", voice: "m", text: "I think so. So I choose English first, then the number of journeys, then I pay.", tr: { ru: "Кажется, да. То есть сначала выбираю English, потом количество поездок, потом плачу.", uz: "Tushundim shekilli. Demak, avval English ni tanlayman, keyin safarlar sonini, keyin to‘layman." } },
        ],
      },
      {
        t: "examples",
        items: [
          { en: "First of all, make sure you have your passport with you.", tr: { ru: "Прежде всего убедитесь, что паспорт при вас.", uz: "Avvalo, pasportingiz yoningizda ekaniga ishonch hosil qiling." }, hl: "make sure you have" },
          {
            en: "Once that's done, press the green button and wait.", tr: { ru: "Когда это сделаете, нажмите зелёную кнопку и подождите.", uz: "Shu ish bitgach, yashil tugmani bosing va kuting." }, hl: "Once that's done",
            note: {
              en: "Once that's done is a natural way to say “when you have finished this step”.",
              ru: "Once that's done — естественный способ сказать «когда вы закончили этот шаг».",
              uz: "Once that's done — «bu qadamni tugatganingizdan so‘ng» deyishning tabiiy usuli.",
            },
          },
          { en: "Be careful not to pull the cable out of the socket.", tr: { ru: "Осторожно, не выдерните кабель из розетки.", uz: "Ehtiyot bo‘ling, kabelni rozetkadan sug‘urib olmang." }, hl: "Be careful not to" },
          { en: "You need to hold the button down for three seconds.", tr: { ru: "Нужно удерживать кнопку три секунды.", uz: "Tugmani uch soniya bosib turish kerak." }, hl: "hold the button down" },
          { en: "Don't forget to switch the machine off at the end.", tr: { ru: "Не забудьте в конце выключить машину.", uz: "Oxirida mashinani o‘chirishni unutmang." }, hl: "Don't forget to" },
          { en: "Head towards the big mosque and take the second turning on the left.", tr: { ru: "Идите в сторону большой мечети и сверните во второй поворот налево.", uz: "Katta masjid tomon yuring va chapdagi ikkinchi burilishga kiring." }, hl: "take the second turning" },
          { en: "Go past the market and you'll see our building opposite the bank.", tr: { ru: "Пройдите мимо рынка, и вы увидите наше здание напротив банка.", uz: "Bozorni o‘tib keting va bankning ro‘parasida binomizni ko‘rasiz." }, hl: "opposite the bank" },
          { en: "Keep walking until you reach the traffic lights.", tr: { ru: "Идите, пока не дойдёте до светофора.", uz: "Svetoforga yetguningizcha yuravering." }, hl: "until you reach" },
          { en: "Does that make sense, or shall I go through it again?", tr: { ru: "Понятно или объяснить ещё раз?", uz: "Tushunarlimi yoki yana bir bor tushuntiraymi?" }, hl: "Does that make sense" },
          { en: "Sorry, could you run through the last part again?", tr: { ru: "Извините, не могли бы вы повторить последнюю часть?", uz: "Kechirasiz, oxirgi qismini yana bir bor aytib bera olasizmi?" }, hl: "run through" },
          { en: "Tell me how it works and I'll do it myself next time.", tr: { ru: "Расскажи, как это работает, и в следующий раз я сделаю сам.", uz: "Qanday ishlashini ayt, keyingi safar o‘zim qilaman." }, hl: "Tell me how it works" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "instructions", ipa: "/ɪnˈstrʌk.ʃənz/", pos: "noun (plural)",
            def: { en: "words that tell you how to do something or use something", ru: "слова, объясняющие, как что-то сделать или чем-то пользоваться; инструкция", uz: "biror ishni qanday bajarish yoki ishlatishni tushuntiruvchi so‘zlar; ko‘rsatma" },
            tr: { ru: "инструкция", uz: "ko‘rsatma" },
            ex: "Read the instructions before you start.", exTr: { ru: "Прочитайте инструкцию, прежде чем начинать.", uz: "Boshlashdan oldin ko‘rsatmani o‘qing." },
          },
          {
            w: "step", ipa: "/step/", pos: "noun",
            def: { en: "one action in a series of actions", ru: "одно действие в последовательности действий; шаг, этап", uz: "harakatlar ketma-ketligidagi bitta harakat; qadam, bosqich" },
            tr: { ru: "шаг, этап", uz: "qadam" },
            ex: "The first step is to switch the printer on.", exTr: { ru: "Первый шаг — включить принтер.", uz: "Birinchi qadam — printerni yoqish." },
          },
          {
            w: "press", ipa: "/pres/", pos: "verb",
            def: { en: "to push a button or a key with your finger", ru: "нажимать пальцем кнопку или клавишу", uz: "tugma yoki tugmachani barmoq bilan bosmoq" },
            tr: { ru: "нажимать", uz: "bosmoq" },
            ex: "Press the red button to stop the machine.", exTr: { ru: "Нажмите красную кнопку, чтобы остановить машину.", uz: "Mashinani to‘xtatish uchun qizil tugmani bosing." },
          },
          {
            w: "hold down", ipa: "/ˌhəʊld ˈdaʊn/", pos: "phrasal verb",
            def: { en: "to keep pressing a button for some seconds", ru: "удерживать кнопку нажатой несколько секунд", uz: "tugmani bir necha soniya bosib turmoq" },
            tr: { ru: "удерживать (нажатым)", uz: "bosib turmoq" },
            ex: "Hold down the power button until the screen goes dark.", exTr: { ru: "Удерживайте кнопку питания, пока экран не погаснет.", uz: "Ekran o‘chguncha quvvat tugmasini bosib turing." },
          },
          {
            w: "plug in", ipa: "/ˌplʌɡ ˈɪn/", pos: "phrasal verb",
            def: { en: "to connect a machine to electricity", ru: "подключить устройство к электричеству; включить в розетку", uz: "qurilmani elektrga ulamoq; rozetkaga tiqmoq" },
            tr: { ru: "включить в розетку", uz: "rozetkaga ulamoq" },
            ex: "Plug in the charger before you go to bed.", exTr: { ru: "Включите зарядку в розетку перед сном.", uz: "Uxlashdan oldin quvvatlagichni rozetkaga ulang." },
          },
          {
            w: "switch off", ipa: "/ˌswɪtʃ ˈɒf/", pos: "phrasal verb",
            def: { en: "to stop a machine working by using a switch or button", ru: "выключить устройство кнопкой или выключателем", uz: "qurilmani tugma yoki o‘chirgich bilan o‘chirmoq" },
            tr: { ru: "выключать", uz: "o‘chirmoq" },
            ex: "Please switch off your phone during the exam.", exTr: { ru: "Пожалуйста, выключите телефон во время экзамена.", uz: "Iltimos, imtihon paytida telefoningizni o‘chiring." },
          },
          {
            w: "head", ipa: "/hed/", pos: "verb",
            def: { en: "to go in a particular direction", ru: "двигаться в определённом направлении; направляться", uz: "ma’lum yo‘nalishda yurmoq; qarab ketmoq" },
            tr: { ru: "направляться", uz: "yo‘l olmoq" },
            ex: "Head towards the river and you'll find the café.", exTr: { ru: "Идите в сторону реки, и вы найдёте кафе.", uz: "Daryo tomon yuring, kafeni topasiz." },
          },
          {
            w: "turning", ipa: "/ˈtɜː.nɪŋ/", pos: "noun",
            def: { en: "a place where one road goes off another", ru: "место, где одна дорога отходит от другой; поворот", uz: "bir yo‘l boshqasidan ajralib chiqadigan joy; burilish" },
            tr: { ru: "поворот", uz: "burilish" },
            ex: "Take the first turning after the bridge.", exTr: { ru: "Сверните на первом повороте после моста.", uz: "Ko‘prikdan keyingi birinchi burilishga kiring." },
          },
          {
            w: "opposite", ipa: "/ˈɒp.ə.zɪt/", pos: "preposition",
            def: { en: "on the other side of the street, facing something", ru: "на другой стороне улицы, лицом к чему-то; напротив", uz: "ko‘chaning narigi tomonida, biror narsaga qarama-qarshi; ro‘parasida" },
            tr: { ru: "напротив", uz: "ro‘parasida" },
            ex: "The pharmacy is opposite the school.", exTr: { ru: "Аптека напротив школы.", uz: "Dorixona maktabning ro‘parasida." },
          },
          {
            w: "go past", ipa: "/ˌɡəʊ ˈpɑːst/", pos: "phrasal verb",
            def: { en: "to walk or drive by something without stopping", ru: "пройти или проехать мимо чего-то, не останавливаясь", uz: "biror narsaning yonidan to‘xtamay o‘tib ketmoq" },
            tr: { ru: "пройти мимо", uz: "yonidan o‘tmoq" },
            ex: "Go past two bus stops and then turn right.", exTr: { ru: "Пройдите две автобусные остановки, затем поверните направо.", uz: "Ikkita bekatdan o‘ting, so‘ng o‘ngga buriling." },
          },
          {
            w: "run through", ipa: "/ˌrʌn ˈθruː/", pos: "phrasal verb",
            def: { en: "to explain or repeat something quickly from the beginning", ru: "быстро объяснить или повторить что-то с начала; пробежаться по", uz: "biror narsani boshidan tez tushuntirib yoki takrorlab chiqmoq" },
            tr: { ru: "пройтись по, повторить", uz: "qayta ko‘rib chiqmoq" },
            ex: "Let me run through the steps once more.", exTr: { ru: "Давайте ещё раз пройдёмся по шагам.", uz: "Qadamlarni yana bir bor ko‘rib chiqaylik." },
          },
          {
            w: "make sure", ipa: "/ˌmeɪk ˈʃɔː/", pos: "phrase",
            def: { en: "to check that something is true or done", ru: "проверить, что что-то верно или сделано; убедиться", uz: "biror narsa to‘g‘ri yoki bajarilganini tekshirmoq; ishonch hosil qilmoq" },
            tr: { ru: "убедиться", uz: "ishonch hosil qilmoq" },
            ex: "Make sure the door is locked before you leave.", exTr: { ru: "Убедитесь, что дверь заперта, прежде чем уходить.", uz: "Ketishdan oldin eshik qulflanganiga ishonch hosil qiling." },
          },
          {
            w: "make sense", ipa: "/ˌmeɪk ˈsens/", pos: "phrase",
            def: { en: "to be clear and easy to understand", ru: "быть понятным и ясным; иметь смысл", uz: "tushunarli va aniq bo‘lmoq; ma’noga ega bo‘lmoq" },
            tr: { ru: "быть понятным", uz: "tushunarli bo‘lmoq" },
            ex: "Sorry, that doesn't make sense to me.", exTr: { ru: "Извините, мне это непонятно.", uz: "Kechirasiz, bu menga tushunarli emas." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "First you must to press the green button.", right: "First you must press the green button.",
            why: {
              en: "After must, can, should and will there is no to: must press, can see, should wait.",
              ru: "После must, can, should и will частица to не ставится: must press, can see, should wait.",
              uz: "must, can, should va will dan keyin to qo‘yilmaydi: must press, can see, should wait.",
            },
          },
          {
            wrong: "Explain me how the machine works.", right: "Tell me how the machine works.",
            why: {
              en: "Explain needs to before the person: explain it to me. The simplest fix is tell me, which needs no preposition.",
              ru: "После explain перед человеком нужен to: explain it to me. Проще сказать tell me — здесь предлог не нужен.",
              uz: "Explain dan keyin shaxs oldida to kerak: explain it to me. Eng oson yo‘li — tell me, unda predlog kerak emas.",
            },
          },
          {
            wrong: "Be careful to not touch the hot plate.", right: "Be careful not to touch the hot plate.",
            why: {
              en: "The word order is fixed: not comes before to. Compare: I decided not to go.",
              ru: "Порядок слов фиксирован: not стоит перед to. Сравните: I decided not to go.",
              uz: "So‘z tartibi qat’iy: not to dan oldin keladi. Taqqoslang: I decided not to go.",
            },
          },
          {
            wrong: "Go straight on until you will see the bridge.", right: "Go straight on until you see the bridge.",
            why: {
              en: "After until, when, before and as soon as we use the present, even about the future.",
              ru: "После until, when, before и as soon as используется настоящее время, даже если речь о будущем.",
              uz: "until, when, before va as soon as dan keyin kelasi zamon haqida bo‘lsa ham hozirgi zamon ishlatiladi.",
            },
          },
          {
            wrong: "Say me the way to the station, please.", right: "Tell me the way to the station, please.",
            why: {
              en: "tell somebody something, but say something (to somebody): Tell me the way. / What did you say?",
              ru: "tell somebody something, но say something (to somebody): Tell me the way. / What did you say?",
              uz: "tell somebody something, lekin say something (to somebody): Tell me the way. / What did you say?",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e1", kind: "match",
          instr: { en: "Match the phrase with its job.", ru: "Соедините фразу с её функцией.", uz: "Iborani vazifasi bilan moslang." },
          pairs: [
            { en: "First of all, …", m: { en: "starts the first step", ru: "начинает первый шаг", uz: "birinchi qadamni boshlaydi" } },
            { en: "Once that's done, …", m: { en: "moves on to the next step", ru: "переходит к следующему шагу", uz: "keyingi qadamga o‘tadi" } },
            { en: "Be careful not to…", m: { en: "warns about a danger", ru: "предупреждает об опасности", uz: "xavf haqida ogohlantiradi" } },
            { en: "Make sure you…", m: { en: "tells you to check something", ru: "просит что-то проверить", uz: "biror narsani tekshirishni aytadi" } },
            { en: "Does that make sense?", m: { en: "checks the other person understands", ru: "проверяет, понял ли собеседник", uz: "suhbatdosh tushunganini tekshiradi" } },
          ],
          hint: { en: "Two of them are about the order of the steps.", ru: "Два из них — о порядке шагов.", uz: "Ulardan ikkitasi qadamlar tartibiga oid." },
          why: { en: "Signposts keep instructions clear; warnings and checks make them safe.", ru: "Указатели делают инструкцию понятной, а предупреждения и проверки — безопасной.", uz: "Ishoralar ko‘rsatmani tushunarli, ogohlantirish va tekshiruvlar esa xavfsiz qiladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e2", kind: "mc", instr: CHOOSE,
          prompt: "Before you start, make sure you ___ your bank card with you.",
          options: ["have", "will have", "having", "to have"], answer: 0,
          wrong: {
            1: { en: "After make sure we use the present, not will.", ru: "После make sure используется настоящее время, а не will.", uz: "make sure dan keyin hozirgi zamon ishlatiladi, will emas." },
          },
          hint: { en: "make sure + present tense.", ru: "make sure + настоящее время.", uz: "make sure + hozirgi zamon." },
          why: { en: "make sure you have / you take / it is — always a present form.", ru: "make sure you have / you take / it is — всегда форма настоящего времени.", uz: "make sure you have / you take / it is — doim hozirgi zamon shakli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e3", kind: "mc", instr: CHOOSE,
          prompt: "Be careful not ___ the wrong button.",
          options: ["to press", "press", "pressing", "to pressing"], answer: 0,
          hint: { en: "not + to + verb.", ru: "not + to + глагол.", uz: "not + to + fe’l." },
          why: { en: "Be careful not to + bare verb: not to press.", ru: "Be careful not to + глагол: not to press.", uz: "Be careful not to + sof fe’l: not to press." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e4", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "___ that's done, take your ticket from the slot under the screen.",
          answer: ["Once", "When", "After"],
          tr: { ru: "Когда это сделано, заберите билет из отверстия под экраном.", uz: "Shu ish bitgach, chiptani ekran ostidagi tirqishdan oling." },
          hint: { en: "A word that means “as soon as this step is finished”.", ru: "Слово со значением «как только этот шаг закончен».", uz: "«Bu qadam tugashi bilan» ma’nosidagi so‘z." },
          why: { en: "Once that's done is a very common way to move to the next step.", ru: "Once that's done — очень частый способ перейти к следующему шагу.", uz: "Once that's done — keyingi qadamga o‘tishning juda keng tarqalgan usuli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e5", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Keep walking ___ you reach the traffic lights, then turn left.",
          answer: ["until", "till"],
          tr: { ru: "Идите, пока не дойдёте до светофора, затем поверните налево.", uz: "Svetoforga yetguningizcha yuring, so‘ng chapga buriling." },
          hint: { en: "“up to the moment when”.", ru: "«до того момента, когда».", uz: "«shu vaqtgacha» ma’nosi." },
          why: { en: "until + present tense: until you reach (not “until you will reach”).", ru: "until + настоящее время: until you reach (а не «until you will reach»).", uz: "until + hozirgi zamon: until you reach («until you will reach» emas)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e6", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Choose all the correct instructions.",
          options: [
            "Hold the button down for three seconds.",
            "You need to press it twice.",
            "First you must to plug it in.",
            "Don't forget to take your receipt.",
            "Make sure you will close the window.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Check what comes after must and after make sure.", ru: "Проверьте, что идёт после must и после make sure.", uz: "must va make sure dan keyin nima kelishini tekshiring." },
          why: { en: "must + bare verb (must plug) and make sure + present (make sure you close).", ru: "must + глагол без to (must plug) и make sure + настоящее время (make sure you close).", uz: "must + sof fe’l (must plug) va make sure + hozirgi zamon (make sure you close)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e7", kind: "order", instr: ORDER,
          words: ["Hold", "the", "button", "down", "for", "three", "seconds."],
          tr: { ru: "Удерживайте кнопку три секунды.", uz: "Tugmani uch soniya bosib turing." },
          hint: { en: "hold + object + down.", ru: "hold + дополнение + down.", uz: "hold + to‘ldiruvchi + down." },
          why: { en: "With a short object, down usually comes after it: hold the button down.", ru: "С коротким дополнением down обычно идёт после него: hold the button down.", uz: "Qisqa to‘ldiruvchi bilan down odatda undan keyin keladi: hold the button down." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e8", kind: "order", instr: ORDER,
          words: ["Be", "careful", "not", "to", "touch", "the", "hot", "plate."],
          tr: { ru: "Осторожно, не трогайте горячую плиту.", uz: "Ehtiyot bo‘ling, issiq plitaga tegmang." },
          hint: { en: "careful + not + to + verb.", ru: "careful + not + to + глагол.", uz: "careful + not + to + fe’l." },
          why: { en: "The fixed order is Be careful not to + verb.", ru: "Фиксированный порядок: Be careful not to + глагол.", uz: "Qat’iy tartib: Be careful not to + fe’l." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e9", kind: "order", instr: ORDER_Q,
          words: ["Could", "you", "run", "through", "that", "again?"],
          tr: { ru: "Не могли бы вы повторить это ещё раз?", uz: "Buni yana bir bor aytib bera olasizmi?" },
          hint: { en: "Could + you + verb…?", ru: "Could + you + глагол…?", uz: "Could + you + fe’l…?" },
          why: { en: "A polite request for a repeat: Could you run through that again?", ru: "Вежливая просьба повторить: Could you run through that again?", uz: "Takrorlashni xushmuomalalik bilan so‘rash: Could you run through that again?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e10", kind: "fix", instr: FIX,
          sentence: "First you must pressing the green button on the left.", at: 3, answer: ["press"],
          hint: { en: "What form comes after must?", ru: "Какая форма идёт после must?", uz: "must dan keyin qaysi shakl keladi?" },
          why: { en: "must + bare verb: must press.", ru: "must + глагол без окончаний: must press.", uz: "must + sof fe’l: must press." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e11", kind: "fix", instr: FIX,
          sentence: "Explain me how this machine works, please.", at: 0, answer: ["Tell", "Show"],
          hint: { en: "Which verb takes a person with no preposition?", ru: "Какой глагол берёт человека без предлога?", uz: "Qaysi fe’l shaxsni predlogsiz oladi?" },
          why: { en: "tell / show me how…, but explain it to me.", ru: "tell / show me how…, но explain it to me.", uz: "tell / show me how…, lekin explain it to me." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e12", kind: "fix", instr: FIX,
          sentence: "Don't forget of lock the door when you go out.", at: 2, answer: ["to"],
          hint: { en: "forget + ? + verb.", ru: "forget + ? + глагол.", uz: "forget + ? + fe’l." },
          why: { en: "Don't forget to + verb (an action you must remember).", ru: "Don't forget to + глагол (действие, которое нужно помнить).", uz: "Don't forget to + fe’l (esda tutish kerak bo‘lgan harakat)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e13", kind: "listen", instr: LISTEN,
          say: "Go out of the station, head towards the park and take the second turning on the right. Our office is opposite the pharmacy.",
          prompt: "Where is the office?",
          options: ["Opposite the pharmacy.", "Inside the station.", "Next to the park gate.", "Above the bank."], answer: 0,
          wrong: {
            2: { en: "The park is only the direction, not the destination.", ru: "Парк — только направление, а не конечная точка.", uz: "Bog‘ faqat yo‘nalish, manzil emas." },
          },
          hint: { en: "Listen to the last sentence.", ru: "Прислушайтесь к последнему предложению.", uz: "Oxirgi gapga quloq soling." },
          why: { en: "opposite = on the other side of the street, facing it.", ru: "opposite — на другой стороне улицы, напротив.", uz: "opposite — ko‘chaning narigi tomonida, ro‘parasida." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e14", kind: "listen", instr: LISTEN,
          say: "Before you start, make sure the printer is plugged in. Once that's done, press the small grey button and wait for the green light.",
          prompt: "What do you do first?",
          options: ["Check that the printer is connected to electricity.", "Press the grey button.", "Wait for the green light.", "Switch the computer off."], answer: 0,
          hint: { en: "Listen for “Before you start”.", ru: "Прислушайтесь к фразе «Before you start».", uz: "«Before you start» iborasiga quloq soling." },
          why: { en: "plugged in = connected to electricity; that is step one.", ru: "plugged in — подключено к электричеству; это первый шаг.", uz: "plugged in — elektrga ulangan; bu birinchi qadam." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e15", kind: "dict", instr: DICT,
          say: "Make sure you switch it off before you leave.",
          answer: ["Make sure you switch it off before you leave."],
          hint: { en: "Nine words. No will after before.", ru: "Девять слов. После before нет will.", uz: "To‘qqizta so‘z. before dan keyin will yo‘q." },
          why: { en: "make sure + present, and before + present for the future.", ru: "make sure + настоящее время и before + настоящее время для будущего.", uz: "make sure + hozirgi zamon va kelasi zamon uchun before + hozirgi zamon." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-instructions-e16", kind: "mc", instr: CHOOSE,
          prompt: "You have explained three steps. What do you say to check that your friend is following you?",
          options: ["Does that make sense so far?", "Do you know everything?", "Are you clever enough?", "Why don't you understand?"], answer: 0,
          wrong: {
            3: { en: "This sounds rude — it blames the listener.", ru: "Это звучит грубо: вина перекладывается на слушателя.", uz: "Bu qo‘pol eshitiladi — ayb tinglovchiga yuklanadi." },
          },
          hint: { en: "A short, friendly check.", ru: "Короткая дружелюбная проверка.", uz: "Qisqa, do‘stona tekshiruv." },
          why: { en: "Does that make sense? / Have you got that? are the normal checks.", ru: "Does that make sense? / Have you got that? — обычные способы проверить.", uz: "Does that make sense? / Have you got that? — odatdagi tekshirish usullari." },
        },
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: one person asks how to use a coffee machine, the other explains it step by step. Read the parts aloud, then change roles and explain a machine in your own kitchen.",
          ru: "Ролевая игра: один спрашивает, как пользоваться кофемашиной, другой объясняет по шагам. Прочитайте роли вслух, затем поменяйтесь и объясните устройство из своей кухни.",
          uz: "Rol o‘yini: biri kofe mashinasidan qanday foydalanishni so‘raydi, ikkinchisi bosqichma-bosqich tushuntiradi. Rollarni ovoz chiqarib o‘qing, so‘ng almashib, o‘z oshxonangizdagi qurilmani tushuntiring.",
        },
        lines: [
          { who: "Guest", voice: "f", text: "Could you show me how the coffee machine works?", tr: { ru: "Покажете, как работает кофемашина?", uz: "Kofe mashinasi qanday ishlashini ko‘rsata olasizmi?" } },
          { who: "Host", voice: "m", text: "Of course. First of all, make sure there is water in the tank at the back.", tr: { ru: "Конечно. Прежде всего убедитесь, что в баке сзади есть вода.", uz: "Albatta. Avvalo, orqadagi idishda suv borligiga ishonch hosil qiling." } },
          { who: "Guest", voice: "f", text: "It's about half full. What next?", tr: { ru: "Он примерно наполовину полон. Что дальше?", uz: "U taxminan yarmigacha to‘la. Keyin-chi?" } },
          { who: "Host", voice: "m", text: "Put a cup under the spout, then hold the big button down until the light turns green.", tr: { ru: "Поставьте чашку под носик, затем удерживайте большую кнопку, пока лампочка не загорится зелёным.", uz: "Chashkani jo‘mrak ostiga qo‘ying, so‘ng chiroq yashil bo‘lguncha katta tugmani bosib turing." } },
          { who: "Guest", voice: "f", text: "And do I need to clean anything afterwards?", tr: { ru: "А нужно ли потом что-то мыть?", uz: "Keyin biror narsani tozalash kerakmi?" } },
          { who: "Host", voice: "m", text: "Just empty the small tray. Be careful not to pull it out while the machine is hot. Does that make sense?", tr: { ru: "Просто вылейте маленький поддон. Только не вынимайте его, пока машина горячая. Понятно?", uz: "Faqat kichik lagancha bo‘shating. Mashina issiq paytida uni sug‘urib olmang. Tushunarlimi?" } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "A visitor is coming to your home for the first time. Write clear instructions (120–160 words) for getting from the station, bus stop or airport to your front door, and add one instruction about something in your home (how to open the gate, how to use the lift, how to find the light switch). Use First…, Then…, Once that's done…, Make sure you… and Be careful not to…",
          ru: "К вам впервые приезжает гость. Напишите понятную инструкцию (120–160 слов), как добраться от вокзала, остановки или аэропорта до вашей двери, и добавьте одну инструкцию про что-то в доме (как открыть калитку, как пользоваться лифтом, где найти выключатель). Используйте First…, Then…, Once that's done…, Make sure you…, Be careful not to…",
          uz: "Uyingizga birinchi marta mehmon kelmoqda. Vokzal, bekat yoki aeroportdan eshigingizgacha qanday yetib kelishni tushunarli qilib yozing (120–160 so‘z) va uyingizdagi biror narsa haqida bitta ko‘rsatma qo‘shing (darvozani qanday ochish, liftdan qanday foydalanish, chiroq tugmasini qayerdan topish). First…, Then…, Once that's done…, Make sure you…, Be careful not to… iboralaridan foydalaning.",
        },
        tips: [
          { en: "One step per sentence, in the right order, with a signpost in front.", ru: "Один шаг — одно предложение, в правильном порядке, с указателем в начале.", uz: "Har bir gapda bitta qadam, to‘g‘ri tartibda, oldida ishora bilan." },
          { en: "Use the imperative (Take, Turn, Walk) and soften the important ones with You need to…", ru: "Используйте повелительное наклонение (Take, Turn, Walk), а важные шаги смягчайте: You need to…", uz: "Buyruq maylidan foydalaning (Take, Turn, Walk), muhimlarini You need to… bilan yumshating." },
          { en: "After until, when and before use the present: until you see the blue gate.", ru: "После until, when и before используйте настоящее время: until you see the blue gate.", uz: "until, when va before dan keyin hozirgi zamonni ishlating: until you see the blue gate." },
        ],
        model: "Here is how to get to our flat from the bus station.\n\nFirst of all, leave the station by the main exit and head towards the big clock on the square. Then cross the road at the traffic lights and go past the bakery and the pharmacy. Take the second turning on the left, which is a narrow street with tall trees.\n\nKeep walking until you reach a yellow five-storey building opposite the playground. That is ours. Make sure you press the button for flat 24, not 42 — people often make that mistake.\n\nOnce that's done, I will open the door from upstairs. Take the lift to the fourth floor; the switch for the lift light is on the right, just inside the door. Be careful not to let the heavy door close on your bag.\n\nIf anything is unclear, call me and I will run through it again.",
        modelTr: {
          ru: "Вот как добраться до нашей квартиры от автовокзала. Прежде всего выйдите из вокзала через главный выход и идите в сторону больших часов на площади. Затем перейдите дорогу на светофоре и пройдите мимо пекарни и аптеки. Сверните во второй поворот налево — это узкая улица с высокими деревьями. Идите, пока не дойдёте до жёлтого пятиэтажного дома напротив детской площадки. Это наш. Обязательно нажмите кнопку квартиры 24, а не 42 — многие ошибаются. Когда сделаете это, я открою дверь сверху. Поднимитесь на лифте на четвёртый этаж; выключатель света в лифте справа, сразу за дверью. Будьте осторожны, чтобы тяжёлая дверь не защемила вашу сумку. Если что-то непонятно, позвоните мне, и я объясню ещё раз.",
          uz: "Avtovokzaldan kvartiramizga qanday yetib kelish mumkin. Avvalo, vokzaldan asosiy chiqish orqali chiqing va maydondagi katta soat tomon yuring. So‘ng svetoforda yo‘lni kesib o‘ting va novvoyxona hamda dorixona yonidan o‘ting. Chapdagi ikkinchi burilishga kiring — bu baland daraxtli tor ko‘cha. Bolalar maydonchasi ro‘parasidagi sariq besh qavatli binoga yetguningizcha yuring. O‘sha bizniki. 42 emas, 24-kvartira tugmasini bosing — ko‘pchilik shunda adashadi. Shu ish bitgach, men yuqoridan eshikni ochaman. Lift bilan to‘rtinchi qavatga chiqing; liftdagi chiroq tugmasi o‘ngda, eshikning ichkarisida. Og‘ir eshik sumkangizni qisib qolmasligiga ehtiyot bo‘ling. Agar biror narsa tushunarsiz bo‘lsa, menga qo‘ng‘iroq qiling, yana tushuntirib beraman.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-instructions-q1", kind: "mc", instr: CHOOSE,
        prompt: "Make sure you ___ the gas off before you go out.",
        options: ["turn", "will turn", "turning", "to turn"], answer: 0,
        hint: { en: "make sure + present.", ru: "make sure + настоящее время.", uz: "make sure + hozirgi zamon." },
        why: { en: "make sure you turn… — never with will.", ru: "make sure you turn… — никогда с will.", uz: "make sure you turn… — hech qachon will bilan emas." },
      },
      {
        id: "b1-instructions-q2", kind: "fill",
        instr: { en: "Complete the warning with one word.", ru: "Дополните предупреждение одним словом.", uz: "Ogohlantirishni bitta so‘z bilan to‘ldiring." },
        prompt: "Be careful ___ to touch the hot plate.",
        answer: ["not"],
        tr: { ru: "Осторожно, не трогайте горячую плиту.", uz: "Ehtiyot bo‘ling, issiq plitaga tegmang." },
        hint: { en: "It goes before to.", ru: "Оно стоит перед to.", uz: "U to dan oldin keladi." },
        why: { en: "Be careful not to + verb is a fixed order.", ru: "Be careful not to + глагол — фиксированный порядок слов.", uz: "Be careful not to + fe’l — qat’iy so‘z tartibi." },
      },
      {
        id: "b1-instructions-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["Tell me how the lift works.", "Explain me how the lift works.", "Say me how the lift works.", "Tell to me how the lift works."], answer: 0,
        hint: { en: "Which verb takes the person directly?", ru: "Какой глагол берёт человека без предлога?", uz: "Qaysi fe’l shaxsni to‘g‘ridan-to‘g‘ri oladi?" },
        why: { en: "tell somebody something; explain something to somebody; say something.", ru: "tell somebody something; explain something to somebody; say something.", uz: "tell somebody something; explain something to somebody; say something." },
      },
      {
        id: "b1-instructions-q4", kind: "fix", instr: FIX,
        sentence: "Please hold the button down during three seconds.", at: 5, answer: ["for"],
        hint: { en: "Which preposition goes with a period of time?", ru: "Какой предлог используется с отрезком времени?", uz: "Vaqt oralig‘i bilan qaysi predlog ishlatiladi?" },
        why: { en: "for + a length of time (for three seconds); during + an event (during the lesson).", ru: "for + продолжительность (for three seconds); during + событие (during the lesson).", uz: "for + davomiylik (for three seconds); during + voqea (during the lesson)." },
      },
      {
        id: "b1-instructions-q5", kind: "mc", instr: CHOOSE,
        prompt: "Put the steps in the best order: (a) Once that's done, press start. (b) First of all, plug the machine in. (c) Finally, take out the tray.",
        options: ["b, a, c", "a, b, c", "c, b, a", "b, c, a"], answer: 0,
        hint: { en: "Which signpost comes first, and which last?", ru: "Какой указатель идёт первым, а какой последним?", uz: "Qaysi ishora birinchi, qaysi biri oxirgi keladi?" },
        why: { en: "First of all → Once that's done → Finally.", ru: "First of all → Once that's done → Finally.", uz: "First of all → Once that's done → Finally." },
      },
    ],
  },
  {
    id: "b1-trip-read", level: "b1", unit: "b1-u18", title: "Reading: travel writing",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a piece of travel writing about a journey into the mountains, understand description that uses the five senses, work out what the writer feels without being told, and use that descriptive language in your own writing.",
      ru: "Вы научитесь читать travel writing — рассказ о поездке в горы, понимать описания, построенные на пяти чувствах, догадываться о чувствах автора, даже когда он о них не говорит, и использовать такой язык в собственных текстах.",
      uz: "Siz tog‘larga sayohat haqidagi sayohat nasrini o‘qishni, besh sezgiga asoslangan tasvirni tushunishni, muallif aytmagan his-tuyg‘ularni anglab olishni va bunday tasviriy tilni o‘z matnlaringizda ishlatishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "What travel writing does", ru: "Что делает travel writing", uz: "Sayohat nasri nima qiladi" },
        body: {
          en: "Travel writing is not a timetable. A good travel writer does three things. First, they use the senses: not only what they saw, but what they heard, smelt, tasted and felt on their skin. Second, they choose small, exact details instead of big words — “a man folding his newspaper into a square” tells us more than “it was interesting”. Third, near the end they add a reflection: one or two sentences about what the journey meant to them. Notice how often the present tense is used, even about a past trip: it makes the reader feel they are on the train now. Useful words for describing landscape: slope, valley, peak, bend, dust, scent, thin air.",
          ru: "Travel writing — это не расписание. Хороший автор делает три вещи. Во-первых, использует чувства: не только то, что увидел, но и то, что услышал, почувствовал на запах, на вкус и кожей. Во-вторых, выбирает маленькие точные детали вместо громких слов: «мужчина складывает газету в квадрат» говорит больше, чем «было интересно». В-третьих, ближе к концу добавляет размышление (reflection) — одно-два предложения о том, что поездка значила для него. Обратите внимание, как часто используется настоящее время, даже о прошлой поездке: читателю кажется, что он в поезде прямо сейчас. Полезные слова для описания пейзажа: slope, valley, peak, bend, dust, scent, thin air.",
          uz: "Sayohat nasri — jadval emas. Yaxshi muallif uch ishni qiladi. Birinchidan, sezgilardan foydalanadi: nafaqat ko‘rganini, balki eshitganini, hidini, ta’mini va terisi bilan his qilganini ham yozadi. Ikkinchidan, baland so‘zlar o‘rniga kichik, aniq tafsilotlarni tanlaydi: «gazetasini to‘rtburchak qilib buklayotgan erkak» «qiziq edi» degandan ko‘proq narsa aytadi. Uchinchidan, oxiriga yaqin mulohaza (reflection) qo‘shadi — sayohat u uchun nimani anglatgani haqida bir-ikki gap. E’tibor bering: o‘tgan sayohat haqida bo‘lsa ham, ko‘pincha hozirgi zamon ishlatiladi: shunda o‘quvchi o‘zini hozir poyezdda his qiladi. Manzarani tasvirlash uchun foydali so‘zlar: slope, valley, peak, bend, dust, scent, thin air.",
        },
        rules: [
          {
            en: "Five senses: I saw… / I could hear… / it smelt of… / the air tasted… / the wind felt…",
            ru: "Пять чувств: I saw… / I could hear… / it smelt of… / the air tasted… / the wind felt…",
            uz: "Besh sezgi: I saw… / I could hear… / it smelt of… / the air tasted… / the wind felt…",
          },
          {
            en: "Small details beat big adjectives: “sheep complaining above the roofs” > “it was very nice”.",
            ru: "Маленькие детали сильнее громких прилагательных: «sheep complaining above the roofs» лучше, чем «it was very nice».",
            uz: "Kichik tafsilotlar baland sifatlardan kuchliroq: «sheep complaining above the roofs» «it was very nice» dan yaxshiroq.",
          },
          {
            en: "Finish with a reflection: The best part was never the arrival. · I understood why people come back.",
            ru: "Заканчивайте размышлением: The best part was never the arrival. · I understood why people come back.",
            uz: "Mulohaza bilan yakunlang: The best part was never the arrival. · I understood why people come back.",
          },
          {
            en: "Landscape nouns: a slope (side of a hill) · a valley (low land between hills) · a peak (the top) · a bend (a turn in the road)",
            ru: "Существительные о пейзаже: a slope (склон) · a valley (долина) · a peak (вершина) · a bend (поворот дороги)",
            uz: "Manzara otlari: a slope (yonbag‘ir) · a valley (vodiy) · a peak (cho‘qqi) · a bend (yo‘l burilishi)",
          },
        ],
        pattern: "senses + exact detail + reflection",
      },
      {
        t: "explain",
        head: { en: "How to read a descriptive text", ru: "Как читать описательный текст", uz: "Tasviriy matnni qanday o‘qish kerak" },
        body: {
          en: "Don't stop at every unknown word. In description, most unknown words are nouns and adjectives, and the sentence around them usually tells you enough: “apricot trees cling to the slope” — whatever cling means exactly, the trees are holding on to the side of a hill. Read the whole paragraph first, then go back. Look for the writer's attitude: it is rarely stated directly. If the writer says “I keep the door handle in my hand”, we can infer that the road frightens her a little. Questions that begin “Why does the writer…?” or “How does the writer feel about…?” are inference questions: the answer comes from two or three details together, not from one sentence.",
          ru: "Не останавливайтесь на каждом незнакомом слове. В описании большинство незнакомых слов — существительные и прилагательные, а окружающее предложение обычно объясняет достаточно: «apricot trees cling to the slope» — что бы точно ни значило cling, деревья держатся за склон. Сначала прочитайте весь абзац, потом возвращайтесь. Ищите отношение автора: прямо оно почти никогда не названо. Если автор пишет «I keep the door handle in my hand», можно сделать вывод (infer), что дорога её немного пугает. Вопросы, начинающиеся с «Why does the writer…?» или «How does the writer feel about…?», — это вопросы на вывод: ответ складывается из двух-трёх деталей, а не из одного предложения.",
          uz: "Har bir notanish so‘zda to‘xtab qolmang. Tasvirda notanish so‘zlarning ko‘pi ot va sifat bo‘ladi, atrofdagi gap esa odatda yetarlicha tushuntiradi: «apricot trees cling to the slope» — cling aniq nimani anglatmasin, daraxtlar yonbag‘irga yopishib turibdi. Avval butun xatboshini o‘qing, keyin qaytib keling. Muallifning munosabatini qidiring: u kamdan-kam to‘g‘ridan-to‘g‘ri aytiladi. Agar muallif «I keep the door handle in my hand» deb yozsa, yo‘l uni biroz qo‘rqitayotganini xulosa qilish (infer) mumkin. «Why does the writer…?» yoki «How does the writer feel about…?» bilan boshlanadigan savollar — xulosa savollari: javob bitta gapdan emas, ikki-uch tafsilotdan kelib chiqadi.",
        },
        rules: [
          {
            en: "Guess from the sentence around the word; check the word only if the whole idea stops making sense.",
            ru: "Догадывайтесь по окружающему предложению; смотрите слово в словаре, только если без него теряется смысл.",
            uz: "So‘zni atrofdagi gapdan taxmin qiling; faqat butun fikr tushunarsiz bo‘lib qolsagina lug‘atga qarang.",
          },
          {
            en: "Attitude words are hidden in actions: she keeps her eyes shut = she is afraid.",
            ru: "Отношение спрятано в действиях: she keeps her eyes shut — ей страшно.",
            uz: "Munosabat harakatlarda yashiringan: she keeps her eyes shut — u qo‘rqyapti.",
          },
          {
            en: "Inference = two details + common sense. The answer is true but not written in one sentence.",
            ru: "Inference (вывод) = две детали + здравый смысл. Ответ верен, но его нет в одном предложении.",
            uz: "Inference (xulosa) = ikki tafsilot + mantiq. Javob to‘g‘ri, lekin u bitta gapda yozilmagan.",
          },
        ],
        pattern: "read the paragraph → find the senses → ask what the writer feels → infer",
      },
      {
        t: "reading",
        title: "The six-forty to the mountains",
        text: "The six-forty leaves Tashkent while the sky is still the colour of weak tea. In the carriage nobody says much. A man in a grey jacket folds his newspaper into a neat square; two students share one pair of headphones; somebody's grandmother unpacks boiled eggs and a round loaf of bread, and the warm smell of it fills the whole row of seats.\n\nFor the first hour the window shows only flat fields, grey canals and the backs of villages. Then the land begins to rise. The train slows, the engine changes its note, and suddenly the fields are below us. Apricot trees cling to the slope in narrow lines, and a boy on a bicycle waves at the train. Half the carriage waves back.\n\nAt the last station the air hits you. It is thin and cold and full of the scent of dust and cut grass, and it makes you breathe more deeply than you ever do in the city. From there a shared taxi takes the mountain road: nine kilometres of bends, a driver who knows every one of them, and a river far below that appears and disappears between the rocks. My cousin keeps her eyes shut the whole way. I keep mine open and hold the door handle.\n\nWe reach the village before ten. A radio is playing somewhere; sheep are complaining above the roofs; the peaks on the other side of the valley still have snow on them, although it is the middle of June.\n\nI have made this journey nine or ten times now, and the strange thing is that the best part is never the arrival. It is that moment on the train when the flat land ends, the first slope appears in the window, and everybody in the carriage, without saying a word, turns their head to look.",
        note: {
          en: "An original piece written for this lesson. Notice the present tense: it puts you on the train.",
          ru: "Оригинальный текст, написанный для этого урока. Обратите внимание на настоящее время: оно помещает вас в поезд.",
          uz: "Bu dars uchun yozilgan original matn. Hozirgi zamonga e’tibor bering: u sizni poyezdga olib kiradi.",
        },
        tr: {
          ru: "Поезд 6:40 уходит из Ташкента, когда небо ещё цвета слабого чая. В вагоне почти не разговаривают. Мужчина в сером пиджаке складывает газету аккуратным квадратом; двое студентов делят одни наушники; чья-то бабушка достаёт варёные яйца и круглую лепёшку, и тёплый запах хлеба заполняет весь ряд.\n\nПервый час в окне только плоские поля, серые каналы и задворки кишлаков. Потом земля начинает подниматься. Поезд замедляется, двигатель меняет тон, и вдруг поля оказываются внизу. Абрикосовые деревья цепляются за склон узкими рядами, мальчик на велосипеде машет поезду. Полвагона машет в ответ.\n\nНа последней станции воздух бьёт в лицо. Он разрежённый, холодный, полный запаха пыли и скошенной травы, и от него дышишь глубже, чем когда-либо в городе. Дальше маршрутка идёт по горной дороге: девять километров поворотов, водитель, который знает каждый, и река далеко внизу, то появляющаяся, то исчезающая между камней. Двоюродная сестра всю дорогу держит глаза закрытыми. Я свои не закрываю и держусь за ручку двери.\n\nВ кишлак мы приезжаем до десяти. Где-то играет радио; выше крыш жалуются овцы; на вершинах по ту сторону долины ещё лежит снег, хотя середина июня.\n\nЯ проделал эту дорогу раз девять или десять, и странно, что лучшая часть — никогда не приезд. Это тот момент в поезде, когда равнина заканчивается, в окне появляется первый склон, и все в вагоне, не говоря ни слова, поворачивают голову, чтобы посмотреть.",
          uz: "6:40 dagi poyezd Toshkentdan osmon hali suyuq choy rangida turganda jo‘naydi. Vagonda deyarli gaplashishmaydi. Kulrang pidjakli erkak gazetasini tekis to‘rtburchak qilib buklaydi; ikki talaba bitta quloqchinni bo‘lishib oladi; kimningdir buvisi qaynatilgan tuxum va yumaloq non chiqaradi, nonning iliq hidi esa butun qatorni to‘ldiradi.\n\nBirinchi soat davomida deraza faqat tekis dalalarni, kulrang kanallarni va qishloqlarning orqa tomonini ko‘rsatadi. So‘ng yer ko‘tarila boshlaydi. Poyezd sekinlaydi, motor ohangini o‘zgartiradi va to‘satdan dalalar pastda qoladi. O‘rik daraxtlari yonbag‘irga tor qatorlar bo‘lib yopishib turibdi, velosipedli bola esa poyezdga qo‘l silkitadi. Vagonning yarmi javoban qo‘l silkitadi.\n\nOxirgi bekatda havo yuzingga uriladi. U tiniq, sovuq va chang hamda o‘rilgan o‘t hidiga to‘la; undan shaharda hech qachon nafas olmagandek chuqur nafas olasan. U yerdan yo‘lovchi taksi tog‘ yo‘liga chiqadi: to‘qqiz kilometr burilish, ularning har birini biladigan haydovchi va pastda, toshlar orasida goh paydo bo‘lib, goh yo‘qoladigan daryo. Amakimning qizi butun yo‘l davomida ko‘zini yumib oladi. Men ko‘zimni ochiq tutaman va eshik dastasidan ushlab olaman.\n\nQishloqqa o‘ngacha yetib boramiz. Qayerdadir radio yangraydi; tomlar ustida qo‘ylar ma’raydi; vodiyning narigi tomonidagi cho‘qqilarda, iyun o‘rtasi bo‘lishiga qaramay, hali ham qor yotibdi.\n\nBu yo‘lni endi to‘qqiz-o‘n marta bosib o‘tdim va qizig‘i shundaki, eng yaxshi qismi hech qachon manzilga yetish emas. Bu — poyezdda tekislik tugab, derazada birinchi yonbag‘ir paydo bo‘lganda, vagondagi hamma hech narsa demay boshini o‘girib qaraydigan o‘sha lahza.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "The six-forty leaves Tashkent while the sky is still the colour of weak tea.", tr: { ru: "Поезд 6:40 уходит из Ташкента, когда небо ещё цвета слабого чая.", uz: "6:40 dagi poyezd Toshkentdan osmon hali suyuq choy rangida turganda jo‘naydi." }, hl: "the colour of weak tea" },
          {
            en: "The warm smell of the bread fills the whole row of seats.", tr: { ru: "Тёплый запах хлеба заполняет весь ряд сидений.", uz: "Nonning iliq hidi butun o‘rindiqlar qatorini to‘ldiradi." }, hl: "The warm smell",
            note: {
              en: "Smell is one of the strongest senses in travel writing — use it.",
              ru: "Запах — одно из самых сильных чувств в travel writing: используйте его.",
              uz: "Hid — sayohat nasridagi eng kuchli sezgilardan biri: undan foydalaning.",
            },
          },
          { en: "The train slows, the engine changes its note, and suddenly the fields are below us.", tr: { ru: "Поезд замедляется, двигатель меняет тон, и вдруг поля оказываются внизу.", uz: "Poyezd sekinlaydi, motor ohangini o‘zgartiradi va to‘satdan dalalar pastda qoladi." }, hl: "changes its note" },
          { en: "Apricot trees cling to the slope in narrow lines.", tr: { ru: "Абрикосовые деревья цепляются за склон узкими рядами.", uz: "O‘rik daraxtlari yonbag‘irga tor qatorlar bo‘lib yopishib turibdi." }, hl: "cling to the slope" },
          { en: "At the last station the air hits you.", tr: { ru: "На последней станции воздух бьёт в лицо.", uz: "Oxirgi bekatda havo yuzingga uriladi." }, hl: "the air hits you" },
          {
            en: "It is thin and cold and full of the scent of dust and cut grass.", tr: { ru: "Он разрежённый, холодный и полный запаха пыли и скошенной травы.", uz: "U tiniq, sovuq va chang hamda o‘rilgan o‘t hidiga to‘la." }, hl: "the scent of dust",
            note: {
              en: "thin air = air high in the mountains, with less oxygen.",
              ru: "thin air — разрежённый воздух высоко в горах, где меньше кислорода.",
              uz: "thin air — tog‘larda yuqorida, kislorodi kamroq havo.",
            },
          },
          { en: "The mountain road has nine kilometres of bends.", tr: { ru: "На горной дороге девять километров поворотов.", uz: "Tog‘ yo‘lida to‘qqiz kilometr burilish bor." }, hl: "bends" },
          { en: "A river far below appears and disappears between the rocks.", tr: { ru: "Река далеко внизу то появляется, то исчезает между камней.", uz: "Pastdagi daryo toshlar orasida goh paydo bo‘ladi, goh yo‘qoladi." }, hl: "appears and disappears" },
          { en: "My cousin keeps her eyes shut the whole way.", tr: { ru: "Двоюродная сестра всю дорогу держит глаза закрытыми.", uz: "Amakimning qizi butun yo‘l davomida ko‘zini yumib oladi." }, hl: "keeps her eyes shut" },
          { en: "The peaks on the other side of the valley still have snow on them.", tr: { ru: "На вершинах по ту сторону долины ещё лежит снег.", uz: "Vodiyning narigi tomonidagi cho‘qqilarda hali ham qor bor." }, hl: "The peaks" },
          { en: "The best part is never the arrival.", tr: { ru: "Лучшая часть — никогда не приезд.", uz: "Eng yaxshi qism hech qachon manzilga yetish emas." }, hl: "the arrival" },
        ],
      },
      {
        t: "vocab",
        words: [
          {
            w: "carriage", ipa: "/ˈkær.ɪdʒ/", pos: "noun",
            def: { en: "one of the separate parts of a train where passengers sit", ru: "отдельная часть поезда, где сидят пассажиры; вагон", uz: "poyezdning yo‘lovchilar o‘tiradigan alohida qismi; vagon" },
            tr: { ru: "вагон", uz: "vagon" },
            ex: "Our carriage was almost empty.", exTr: { ru: "Наш вагон был почти пустой.", uz: "Vagonimiz deyarli bo‘sh edi." },
          },
          {
            w: "slope", ipa: "/sləʊp/", pos: "noun",
            def: { en: "the side of a hill or mountain that goes up or down", ru: "сторона холма или горы, идущая вверх или вниз; склон", uz: "tepalik yoki tog‘ning yuqoriga yoki pastga ketgan tomoni; yonbag‘ir" },
            tr: { ru: "склон", uz: "yonbag‘ir" },
            ex: "Small houses stood all along the slope.", exTr: { ru: "Вдоль всего склона стояли небольшие дома.", uz: "Butun yonbag‘ir bo‘ylab kichik uylar turardi." },
          },
          {
            w: "bend", ipa: "/bend/", pos: "noun",
            def: { en: "a curve in a road or river", ru: "изгиб дороги или реки; поворот", uz: "yo‘l yoki daryodagi burilish" },
            tr: { ru: "поворот, изгиб", uz: "burilish" },
            ex: "Drive slowly: there is a sharp bend after the bridge.", exTr: { ru: "Езжайте медленно: после моста крутой поворот.", uz: "Sekin yuring: ko‘prikdan keyin keskin burilish bor." },
          },
          {
            w: "scent", ipa: "/sent/", pos: "noun",
            def: { en: "a pleasant smell, especially of plants or food", ru: "приятный запах, особенно растений или еды; аромат", uz: "yoqimli hid, ayniqsa o‘simlik yoki ovqatniki; xushbo‘y hid" },
            tr: { ru: "аромат, запах", uz: "xushbo‘y hid" },
            ex: "The garden was full of the scent of roses.", exTr: { ru: "Сад был наполнен ароматом роз.", uz: "Bog‘ atirgul hidiga to‘la edi." },
          },
          {
            w: "peak", ipa: "/piːk/", pos: "noun",
            def: { en: "the pointed top of a mountain", ru: "острая верхушка горы; пик, вершина", uz: "tog‘ning o‘tkir cho‘qqisi" },
            tr: { ru: "вершина", uz: "cho‘qqi" },
            ex: "There is snow on the peaks all summer.", exTr: { ru: "На вершинах снег лежит всё лето.", uz: "Cho‘qqilarda yoz bo‘yi qor yotadi." },
          },
          {
            w: "valley", ipa: "/ˈvæl.i/", pos: "noun",
            def: { en: "the low land between hills or mountains, often with a river", ru: "низина между холмами или горами, часто с рекой; долина", uz: "tepalik yoki tog‘lar orasidagi pastlik, ko‘pincha daryoli; vodiy" },
            tr: { ru: "долина", uz: "vodiy" },
            ex: "Our village is at the end of a narrow valley.", exTr: { ru: "Наше село в конце узкой долины.", uz: "Qishlog‘imiz tor vodiyning oxirida joylashgan." },
          },
          {
            w: "cling", ipa: "/klɪŋ/", pos: "verb",
            def: { en: "to hold on to something tightly and not let go", ru: "крепко держаться за что-то и не отпускать; цепляться", uz: "biror narsani mahkam ushlab, qo‘yib yubormaslik; yopishib olmoq" },
            tr: { ru: "цепляться", uz: "yopishib olmoq" },
            ex: "The child clung to his mother's hand.", exTr: { ru: "Ребёнок цеплялся за руку матери.", uz: "Bola onasining qo‘lidan mahkam ushlab oldi." },
          },
          {
            w: "thin", ipa: "/θɪn/", pos: "adjective",
            def: { en: "about air: high up, with less oxygen, harder to breathe", ru: "о воздухе: высоко в горах, с меньшим количеством кислорода; разрежённый", uz: "havo haqida: baland joyda, kislorodi kam, nafas olish qiyinroq; siyrak" },
            tr: { ru: "разрежённый", uz: "siyrak (havo)" },
            ex: "The air is thin at three thousand metres.", exTr: { ru: "На трёх тысячах метров воздух разрежённый.", uz: "Uch ming metrda havo siyrak bo‘ladi." },
          },
          {
            w: "breathe", ipa: "/briːð/", pos: "verb",
            def: { en: "to take air into your body and let it out again", ru: "вдыхать воздух и выдыхать его; дышать", uz: "havoni ichga olib, yana chiqarmoq; nafas olmoq" },
            tr: { ru: "дышать", uz: "nafas olmoq" },
            ex: "Open the window so we can breathe.", exTr: { ru: "Открой окно, чтобы мы могли дышать.", uz: "Nafas olishimiz uchun derazani och." },
          },
          {
            w: "wave", ipa: "/weɪv/", pos: "verb",
            def: { en: "to move your hand in the air to say hello or goodbye", ru: "махать рукой в знак приветствия или прощания", uz: "salomlashish yoki xayrlashish uchun qo‘l silkitmoq" },
            tr: { ru: "махать рукой", uz: "qo‘l silkitmoq" },
            ex: "The children waved at the train from the field.", exTr: { ru: "Дети махали поезду с поля.", uz: "Bolalar daladan poyezdga qo‘l silkitishdi." },
          },
          {
            w: "complain", ipa: "/kəmˈpleɪn/", pos: "verb",
            def: { en: "to say that you are not happy about something", ru: "говорить, что вы чем-то недовольны; жаловаться", uz: "biror narsadan norozi ekaningizni aytmoq; shikoyat qilmoq" },
            tr: { ru: "жаловаться", uz: "shikoyat qilmoq" },
            ex: "Nobody complained about the long journey.", exTr: { ru: "Никто не жаловался на долгую дорогу.", uz: "Uzoq yo‘ldan hech kim shikoyat qilmadi." },
          },
          {
            w: "arrival", ipa: "/əˈraɪ.vəl/", pos: "noun",
            def: { en: "the moment when you get to a place", ru: "момент, когда вы добираетесь до места; прибытие", uz: "biror joyga yetib kelgan lahza; yetib kelish" },
            tr: { ru: "прибытие", uz: "yetib kelish" },
            ex: "Our arrival in the village woke up all the dogs.", exTr: { ru: "Наш приезд в село разбудил всех собак.", uz: "Qishloqqa kelishimiz barcha itlarni uyg‘otib yubordi." },
          },
        ],
      },
      {
        t: "mistakes",
        items: [
          {
            wrong: "I enjoyed from the journey very much.", right: "I really enjoyed the journey.",
            why: {
              en: "enjoy takes a direct object with no preposition: enjoy the journey, enjoy the view.",
              ru: "enjoy берёт прямое дополнение без предлога: enjoy the journey, enjoy the view.",
              uz: "enjoy predlogsiz to‘g‘ridan-to‘g‘ri to‘ldiruvchi oladi: enjoy the journey, enjoy the view.",
            },
          },
          {
            wrong: "The nature in the mountains was beautiful.", right: "The scenery in the mountains was beautiful.",
            why: {
              en: "English nature means the natural world in general. For what you see on a trip, say scenery, countryside or landscape.",
              ru: "Английское nature — природа как таковая. О том, что видно в поездке, говорят scenery, countryside или landscape.",
              uz: "Inglizchada nature — umuman tabiat. Sayohatda ko‘rganingiz haqida scenery, countryside yoki landscape deyiladi.",
            },
          },
          {
            wrong: "We travelled by the train to Samarkand.", right: "We travelled by train to Samarkand.",
            why: {
              en: "by train / by bus / by car / by plane — no article after by.",
              ru: "by train / by bus / by car / by plane — после by артикль не ставится.",
              uz: "by train / by bus / by car / by plane — by dan keyin artikl qo‘yilmaydi.",
            },
          },
          {
            wrong: "The valley was very much beautiful.", right: "The valley was really beautiful.",
            why: {
              en: "very much does not go before an adjective. Use very, really or incredibly: really beautiful.",
              ru: "very much не ставится перед прилагательным. Используйте very, really или incredibly: really beautiful.",
              uz: "very much sifat oldidan qo‘yilmaydi. very, really yoki incredibly ishlating: really beautiful.",
            },
          },
          {
            wrong: "In the morning early we arrived to the village.", right: "We arrived in the village early in the morning.",
            why: {
              en: "arrive in a town or village, arrive at a station; and the time phrase goes at the end: early in the morning.",
              ru: "arrive in (город, село), arrive at (станция); а обстоятельство времени идёт в конце: early in the morning.",
              uz: "arrive in (shahar, qishloq), arrive at (bekat); vaqt ifodasi esa oxirida keladi: early in the morning.",
            },
          },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e1", kind: "mc", instr: CHOOSE,
          prompt: "Where does the journey described in the text begin?",
          options: ["In Tashkent, early in the morning.", "In a mountain village at night.", "At an airport in June.", "On a mountain road in a taxi."], answer: 0,
          wrong: {
            3: { en: "The taxi comes later, after the train.", ru: "Маршрутка появляется позже, после поезда.", uz: "Taksi keyinroq, poyezddan keyin paydo bo‘ladi." },
          },
          hint: { en: "Read the first sentence.", ru: "Прочитайте первое предложение.", uz: "Birinchi gapni o‘qing." },
          why: { en: "“The six-forty leaves Tashkent while the sky is still the colour of weak tea.”", ru: "«The six-forty leaves Tashkent while the sky is still the colour of weak tea.»", uz: "«The six-forty leaves Tashkent while the sky is still the colour of weak tea.»" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e2", kind: "mc", instr: CHOOSE,
          prompt: "What does the writer notice about the grandmother in the carriage?",
          options: ["The warm smell of her bread.", "The noise of her radio.", "Her loud conversation.", "Her bright red suitcase."], answer: 0,
          hint: { en: "Which sense is used in paragraph one?", ru: "Какое чувство используется в первом абзаце?", uz: "Birinchi xatboshida qaysi sezgi ishlatilgan?" },
          why: { en: "“the warm smell of it fills the whole row of seats” — smell, not sound.", ru: "«the warm smell of it fills the whole row of seats» — запах, а не звук.", uz: "«the warm smell of it fills the whole row of seats» — hid, ovoz emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e3", kind: "mc", instr: CHOOSE,
          prompt: "How does the writer show that the train has started to climb?",
          options: [
            "The engine changes its note and the fields are suddenly below.",
            "The passengers all stand up.",
            "The windows are opened.",
            "The train stops for half an hour.",
          ], answer: 0,
          hint: { en: "Look at the start of paragraph two.", ru: "Посмотрите начало второго абзаца.", uz: "Ikkinchi xatboshining boshiga qarang." },
          why: { en: "Sound (the engine) plus sight (the fields below) show the climb without naming it.", ru: "Звук (двигатель) и зрение (поля внизу) показывают подъём, не называя его.", uz: "Ovoz (motor) va ko‘rish (pastdagi dalalar) ko‘tarilishni aytmasdan ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e4", kind: "mc", instr: CHOOSE,
          prompt: "Inference: how does the cousin probably feel on the mountain road?",
          options: ["Frightened.", "Bored.", "Angry with the driver.", "Hungry."], answer: 0,
          wrong: {
            1: { en: "A bored passenger would look out of the window, not shut her eyes.", ru: "Скучающий пассажир смотрел бы в окно, а не закрывал глаза.", uz: "Zerikkan yo‘lovchi derazaga qarardi, ko‘zini yummasdi." },
          },
          hint: { en: "“My cousin keeps her eyes shut the whole way.”", ru: "«My cousin keeps her eyes shut the whole way.»", uz: "«My cousin keeps her eyes shut the whole way.»" },
          why: { en: "Closed eyes on a road of bends, high above a river, suggest fear. The writer never says it.", ru: "Закрытые глаза на дороге с поворотами высоко над рекой говорят о страхе. Автор этого не называет.", uz: "Daryodan baland, burilishli yo‘lda yumuq ko‘zlar qo‘rquvdan darak beradi. Muallif buni aytmaydi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e5", kind: "mc", instr: CHOOSE,
          prompt: "What does the writer say is the best part of the journey?",
          options: [
            "The moment when the first slope appears in the window.",
            "Arriving in the village before ten.",
            "The taxi ride up the mountain road.",
            "Eating boiled eggs and bread on the train.",
          ], answer: 0,
          wrong: {
            1: { en: "The text says the best part is never the arrival.", ru: "В тексте сказано, что лучшая часть — никогда не приезд.", uz: "Matnda eng yaxshi qism hech qachon manzilga yetish emasligi aytilgan." },
          },
          hint: { en: "Read the last paragraph — the reflection.", ru: "Прочитайте последний абзац — размышление.", uz: "Oxirgi xatboshini — mulohazani o‘qing." },
          why: { en: "The reflection names that one shared moment on the train.", ru: "Размышление называет тот самый общий момент в поезде.", uz: "Mulohaza poyezddagi o‘sha umumiy lahzani ko‘rsatadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e6", kind: "match",
          instr: { en: "Match the word from the text with its meaning.", ru: "Соедините слово из текста с его значением.", uz: "Matndagi so‘zni ma’nosi bilan moslang." },
          pairs: [
            { en: "slope", m: { en: "the side of a hill", ru: "сторона холма, склон", uz: "tepalikning yon tomoni" } },
            { en: "peak", m: { en: "the top of a mountain", ru: "вершина горы", uz: "tog‘ cho‘qqisi" } },
            { en: "valley", m: { en: "low land between mountains", ru: "низина между горами", uz: "tog‘lar orasidagi pastlik" } },
            { en: "bend", m: { en: "a curve in the road", ru: "поворот дороги", uz: "yo‘ldagi burilish" } },
            { en: "scent", m: { en: "a pleasant smell", ru: "приятный запах", uz: "yoqimli hid" } },
          ],
          hint: { en: "Three of them are parts of a mountain landscape.", ru: "Три из них — части горного пейзажа.", uz: "Ulardan uchtasi tog‘ manzarasining qismlari." },
          why: { en: "slope, peak and valley describe the shape of the land; a bend belongs to a road.", ru: "slope, peak и valley описывают форму земли; bend относится к дороге.", uz: "slope, peak va valley yer shaklini tasvirlaydi; bend yo‘lga tegishli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e7", kind: "fill",
          instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
          prompt: "High in the mountains the air is ___ and it is harder to breathe.",
          answer: ["thin", "thinner"],
          tr: { ru: "Высоко в горах воздух разрежённый, и дышать труднее.", uz: "Tog‘larda baland joyda havo siyrak va nafas olish qiyinroq." },
          hint: { en: "The opposite of thick, used about air.", ru: "Противоположность thick, о воздухе.", uz: "Havo haqida thick ning teskarisi." },
          why: { en: "thin air = less oxygen high above the sea.", ru: "thin air — меньше кислорода высоко над уровнем моря.", uz: "thin air — dengiz sathidan baland joyda kislorod kamroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e8", kind: "fill",
          instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
          prompt: "There is still snow on the ___ on the other side of the valley.",
          answer: ["peaks"],
          tr: { ru: "На вершинах по ту сторону долины ещё лежит снег.", uz: "Vodiyning narigi tomonidagi cho‘qqilarda hali qor bor." },
          hint: { en: "Plural: the tops of the mountains.", ru: "Множественное число: верхушки гор.", uz: "Ko‘plik: tog‘larning cho‘qqilari." },
          why: { en: "peaks = the pointed tops of mountains.", ru: "peaks — острые вершины гор.", uz: "peaks — tog‘larning o‘tkir cho‘qqilari." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Choose all the details the writer actually gives about the carriage.",
          options: [
            "A man folds his newspaper into a square.",
            "Two students share one pair of headphones.",
            "A grandmother unpacks boiled eggs and bread.",
            "A guide explains the history of the valley.",
            "A child is crying all the way.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Look at paragraph one only.", ru: "Смотрите только первый абзац.", uz: "Faqat birinchi xatboshiga qarang." },
          why: { en: "There is no guide and no crying child in the text — those details are invented.", ru: "В тексте нет ни гида, ни плачущего ребёнка — эти детали выдуманы.", uz: "Matnda na yo‘lboshchi, na yig‘layotgan bola bor — bu tafsilotlar to‘qilgan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e10", kind: "order", instr: ORDER,
          words: ["Apricot", "trees", "cling", "to", "the", "slope", "in", "narrow", "lines."],
          tr: { ru: "Абрикосовые деревья цепляются за склон узкими рядами.", uz: "O‘rik daraxtlari yonbag‘irga tor qatorlar bo‘lib yopishib turibdi." },
          hint: { en: "cling to + place.", ru: "cling to + место.", uz: "cling to + joy." },
          why: { en: "cling always takes to: cling to the slope, cling to a hand.", ru: "После cling всегда идёт to: cling to the slope, cling to a hand.", uz: "cling dan keyin doim to keladi: cling to the slope, cling to a hand." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e11", kind: "order", instr: ORDER_Q,
          words: ["What", "can", "you", "smell", "at", "the", "last", "station?"],
          tr: { ru: "Чем пахнет на последней станции?", uz: "Oxirgi bekatda qanday hid keladi?" },
          hint: { en: "What + can + you + verb?", ru: "What + can + you + глагол?", uz: "What + can + you + fe’l?" },
          why: { en: "With the senses we often use can: I can smell, I can hear, I can see.", ru: "С глаголами чувств часто используется can: I can smell, I can hear, I can see.", uz: "Sezgi fe’llari bilan ko‘pincha can ishlatiladi: I can smell, I can hear, I can see." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e12", kind: "fix", instr: FIX,
          sentence: "The nature in the valley was more beautiful than I expected.", at: 1, answer: ["scenery", "countryside", "landscape"],
          hint: { en: "Which word describes what you see on a trip?", ru: "Какое слово описывает то, что видишь в поездке?", uz: "Qaysi so‘z sayohatda ko‘rgan manzarani ifodalaydi?" },
          why: { en: "English nature = the natural world in general; the view is the scenery.", ru: "Английское nature — природа вообще; вид, пейзаж — scenery.", uz: "Inglizchada nature — umuman tabiat; ko‘rinish esa scenery." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e13", kind: "fix", instr: FIX,
          sentence: "We arrived to the village before ten o'clock.", at: 2, answer: ["in", "at"],
          hint: { en: "Which preposition follows arrive?", ru: "Какой предлог идёт после arrive?", uz: "arrive dan keyin qaysi predlog keladi?" },
          why: { en: "arrive in a town or village, arrive at a station or airport — never arrive to.", ru: "arrive in (город, село), arrive at (станция, аэропорт) — но никогда arrive to.", uz: "arrive in (shahar, qishloq), arrive at (bekat, aeroport) — hech qachon arrive to emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e14", kind: "fix", instr: FIX,
          sentence: "For the writer the journey is more interesting that the arrival.", at: 8, answer: ["than"],
          hint: { en: "Comparing two things: more interesting ___.", ru: "Сравнение двух вещей: more interesting ___.", uz: "Ikki narsani solishtirish: more interesting ___." },
          why: { en: "more + adjective + than for comparisons.", ru: "more + прилагательное + than для сравнения.", uz: "Solishtirishda more + sifat + than." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e15", kind: "listen", instr: LISTEN,
          say: "At the last station the air hits you. It is thin and cold and full of the scent of dust and cut grass.",
          prompt: "How does the air at the last station feel?",
          options: ["Cold and hard to breathe.", "Warm and heavy.", "Wet after rain.", "Hot and dry like a desert."], answer: 0,
          wrong: {
            1: { en: "Listen again: thin and cold, not warm.", ru: "Послушайте ещё раз: thin and cold, а не warm.", uz: "Yana tinglang: thin and cold, warm emas." },
          },
          hint: { en: "Two adjectives come straight after “It is”.", ru: "Сразу после «It is» идут два прилагательных.", uz: "«It is» dan keyin darhol ikkita sifat keladi." },
          why: { en: "thin air is high-mountain air with less oxygen, so breathing is harder.", ru: "thin air — разрежённый горный воздух с меньшим количеством кислорода, дышать труднее.", uz: "thin air — kislorodi kam, baland tog‘ havosi, nafas olish qiyinroq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e16", kind: "listen", instr: LISTEN,
          say: "I have made this journey nine or ten times now, and the best part is never the arrival.",
          prompt: "What do we learn about the writer?",
          options: ["He has travelled this way many times.", "This is his first trip.", "He does not like the village.", "He always travels alone."], answer: 0,
          hint: { en: "Listen for the number.", ru: "Прислушайтесь к числу.", uz: "Raqamga quloq soling." },
          why: { en: "nine or ten times + present perfect = a journey repeated over the years.", ru: "nine or ten times + Present Perfect = поездка, повторённая за эти годы.", uz: "nine or ten times + Present Perfect = yillar davomida takrorlangan sayohat." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-trip-read-e17", kind: "dict", instr: DICT,
          say: "We arrived in the village before ten.",
          answer: ["We arrived in the village before ten.", "We arrived in the village before 10."],
          hint: { en: "Six words. Which preposition goes after arrived?", ru: "Шесть слов. Какой предлог идёт после arrived?", uz: "Oltita so‘z. arrived dan keyin qaysi predlog keladi?" },
          why: { en: "arrive in + a town or village.", ru: "arrive in + город или село.", uz: "arrive in + shahar yoki qishloq." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Read these descriptive sentences aloud, slowly, as if you were telling someone about the journey. Then describe your own last trip in four or five sentences, using at least two senses.",
          ru: "Прочитайте эти описательные предложения вслух, медленно, как будто рассказываете кому-то о поездке. Затем опишите свою последнюю поездку в четырёх-пяти предложениях, используя хотя бы два чувства.",
          uz: "Bu tasviriy gaplarni sekin, kimgadir sayohat haqida gapirayotgandek, ovoz chiqarib o‘qing. So‘ng o‘zingizning so‘nggi sayohatingizni to‘rt-besh gapda, kamida ikkita sezgidan foydalanib tasvirlang.",
        },
        lines: [
          { voice: "m", text: "The sky was still the colour of weak tea when we left.", tr: { ru: "Когда мы выехали, небо было ещё цвета слабого чая.", uz: "Biz jo‘naganimizda osmon hali suyuq choy rangida edi." } },
          { voice: "f", text: "The warm smell of bread filled the whole carriage.", tr: { ru: "Тёплый запах хлеба заполнил весь вагон.", uz: "Nonning iliq hidi butun vagonni to‘ldirdi." } },
          { voice: "m2", text: "Then the land began to rise and the fields fell away below us.", tr: { ru: "Потом земля начала подниматься, и поля ушли вниз.", uz: "So‘ng yer ko‘tarila boshladi va dalalar pastda qoldi." } },
          { voice: "f2", text: "The air was thin and cold and smelt of dust and cut grass.", tr: { ru: "Воздух был разрежённый, холодный и пах пылью и скошенной травой.", uz: "Havo siyrak, sovuq edi va chang hamda o‘rilgan o‘t hidi kelardi." } },
          { voice: "m", text: "The best part was never the arrival.", tr: { ru: "Лучшей частью никогда не был приезд.", uz: "Eng yaxshi qism hech qachon manzilga yetish bo‘lmagan." } },
        ],
      },
      {
        t: "write", min: 140,
        prompt: {
          en: "Write a piece of travel writing (140–180 words) about a journey you remember — by train, bus, shared taxi or on foot. Do not write a timetable: use at least three senses, two or three small exact details (a person, a sound, a smell), and finish with one or two sentences of reflection about what the journey meant to you.",
          ru: "Напишите текст в жанре travel writing (140–180 слов) о поездке, которую вы помните, — на поезде, автобусе, маршрутке или пешком. Не пишите расписание: используйте не менее трёх чувств, две-три маленькие точные детали (человек, звук, запах) и закончите одним-двумя предложениями-размышлениями о том, что эта поездка для вас значила.",
          uz: "Esingizda qolgan sayohat haqida sayohat nasri yozing (140–180 so‘z) — poyezdda, avtobusda, yo‘lovchi taksida yoki piyoda. Jadval yozmang: kamida uchta sezgidan, ikki-uchta kichik aniq tafsilotdan (odam, ovoz, hid) foydalaning va sayohat siz uchun nimani anglatgani haqidagi bir-ikki gap bilan yakunlang.",
        },
        tips: [
          { en: "Say what you heard and smelt, not only what you saw.", ru: "Напишите, что вы слышали и чувствовали на запах, а не только что видели.", uz: "Nafaqat ko‘rganingizni, balki eshitganingiz va hidini sezganingizni ham yozing." },
          { en: "One exact detail is worth ten adjectives: “a driver who knew every bend”.", ru: "Одна точная деталь стоит десяти прилагательных: «a driver who knew every bend».", uz: "Bitta aniq tafsilot o‘nta sifatga arziydi: «a driver who knew every bend»." },
          { en: "Watch the mistakes: arrive in a village, travel by train, really beautiful (not very much beautiful).", ru: "Следите за ошибками: arrive in a village, travel by train, really beautiful (не very much beautiful).", uz: "Xatolarga e’tibor bering: arrive in a village, travel by train, really beautiful (very much beautiful emas)." },
        ],
        model: "The bus to my grandparents' village leaves the city at five in the morning, when the streets still smell of wet dust from the night watering. I always take a seat by the window on the left, because after an hour the road turns and you can see the whole plain behind you.\n\nThere is always the same driver, a quiet man with a thermos of green tea, and always the same radio station, half music and half news. An old woman in front of me shares dried apricots with everybody who looks at her. The windows rattle. The air gets colder and smells of smoke from the first houses.\n\nWe arrive in the village just after eight. My grandmother is already standing at the gate, although nobody has called her.\n\nThe journey is only two hours, but every time it feels like travelling between two different lives: the noise of the city behind me, and the sound of sheep and water in front.",
        modelTr: {
          ru: "Автобус в село к бабушке и дедушке уходит из города в пять утра, когда улицы ещё пахнут мокрой пылью после ночного полива. Я всегда сажусь у окна слева, потому что через час дорога поворачивает и позади видна вся равнина. Всегда один и тот же водитель, тихий человек с термосом зелёного чая, и всегда одна и та же радиостанция — наполовину музыка, наполовину новости. Пожилая женщина впереди угощает курагой всех, кто на неё посмотрит. Окна дребезжат. Воздух становится холоднее и пахнет дымом из первых домов. В село мы приезжаем сразу после восьми. Бабушка уже стоит у калитки, хотя ей никто не звонил. Дорога занимает всего два часа, но каждый раз кажется, что едешь между двумя разными жизнями: позади шум города, впереди — звук овец и воды.",
          uz: "Bobom va buvimning qishlog‘iga ketadigan avtobus shahardan ertalab soat beshda, ko‘chalar hali tungi suv sepilganidan nam chang hidi anqib turganda jo‘naydi. Men doim chap tomondagi deraza yoniga o‘tiraman, chunki bir soatdan keyin yo‘l buriladi va orqangizda butun tekislik ko‘rinadi. Haydovchi ham doim o‘sha — ko‘k choyli termosi bor kamgap odam, radio to‘lqini ham o‘sha — yarmi musiqa, yarmi yangilik. Oldimdagi keksa ayol o‘ziga qaragan hammaga quritilgan o‘rik ulashadi. Derazalar taraqlaydi. Havo sovuqlashadi va dastlabki uylardan kelayotgan tutun hidi sezila boshlaydi. Qishloqqa sakkizdan biroz keyin yetib boramiz. Buvim allaqachon darvoza oldida turibdi, garchi unga hech kim qo‘ng‘iroq qilmagan bo‘lsa ham. Yo‘l atigi ikki soat, lekin har safar ikki xil hayot orasida sayohat qilayotgandek tuyuladi: orqada shahar shovqini, oldinda esa qo‘ylar va suv ovozi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-trip-read-q1", kind: "mc", instr: CHOOSE,
        prompt: "Why does the writer describe the smell of bread and the sound of the engine?",
        options: [
          "To make the reader feel they are in the carriage.",
          "To explain why the train was late.",
          "To show that the passengers were hungry.",
          "To compare two different trains.",
        ], answer: 0,
        hint: { en: "What do the senses do for a reader?", ru: "Что чувства дают читателю?", uz: "Sezgilar o‘quvchiga nima beradi?" },
        why: { en: "Travel writing uses the senses so the reader can imagine being there.", ru: "В travel writing чувства нужны, чтобы читатель представил себя там.", uz: "Sayohat nasrida sezgilar o‘quvchi o‘zini o‘sha yerda tasavvur qilishi uchun kerak." },
      },
      {
        id: "b1-trip-read-q2", kind: "fill",
        instr: { en: "Complete with one word from the text.", ru: "Дополните одним словом из текста.", uz: "Matndagi bitta so‘z bilan to‘ldiring." },
        prompt: "The mountain road has nine kilometres of ___, and the driver knows every one of them.",
        answer: ["bends"],
        tr: { ru: "На горной дороге девять километров поворотов, и водитель знает каждый.", uz: "Tog‘ yo‘lida to‘qqiz kilometr burilish bor va haydovchi har birini biladi." },
        hint: { en: "Curves in a road, plural.", ru: "Повороты дороги, множественное число.", uz: "Yo‘ldagi burilishlar, ko‘plikda." },
        why: { en: "a bend = a curve in a road or river.", ru: "a bend — изгиб дороги или реки.", uz: "a bend — yo‘l yoki daryodagi burilish." },
      },
      {
        id: "b1-trip-read-q3", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is correct?",
        options: ["We travelled by train and arrived in Samarkand at noon.", "We travelled by the train and arrived to Samarkand at noon.", "We travelled with train and arrived in Samarkand at noon.", "We travelled by train and arrived to Samarkand at noon."], answer: 0,
        hint: { en: "by + transport, arrive + in a city.", ru: "by + транспорт, arrive + in (город).", uz: "by + transport, arrive + in (shahar)." },
        why: { en: "by train (no article) and arrive in a city.", ru: "by train (без артикля) и arrive in (город).", uz: "by train (artiklsiz) va arrive in (shahar)." },
      },
      {
        id: "b1-trip-read-q4", kind: "fix", instr: FIX,
        sentence: "I have never saw such high mountains before.", at: 3, answer: ["seen"],
        hint: { en: "What form follows have / has?", ru: "Какая форма идёт после have / has?", uz: "have / has dan keyin qaysi shakl keladi?" },
        why: { en: "Present perfect: have + the third form — have never seen.", ru: "Present Perfect: have + третья форма — have never seen.", uz: "Present Perfect: have + uchinchi shakl — have never seen." },
      },
      {
        id: "b1-trip-read-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is the best ending (a reflection) for a piece of travel writing?",
        options: [
          "Every time, the journey teaches me more about the place than the arrival does.",
          "The bus left at five and arrived at eight.",
          "The ticket cost thirty thousand.",
          "There were twenty-four seats on the bus.",
        ], answer: 0,
        wrong: {
          1: { en: "Times and numbers are information, not reflection.", ru: "Время и цифры — это информация, а не размышление.", uz: "Vaqt va raqamlar — ma’lumot, mulohaza emas." },
        },
        hint: { en: "A reflection says what the journey meant.", ru: "Размышление говорит о том, что значила поездка.", uz: "Mulohaza sayohat nimani anglatganini aytadi." },
        why: { en: "A reflection gives the reader the meaning of the trip, not its timetable.", ru: "Размышление даёт читателю смысл поездки, а не её расписание.", uz: "Mulohaza o‘quvchiga sayohatning ma’nosini beradi, jadvalini emas." },
      },
    ],
  },
];
