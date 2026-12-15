/* English Academy · unit b1-u14 — lesson content, loaded on demand. */
import type { ELesson } from "../../../english";
import { CHOOSE, CHOOSE_ALL, FILL_VERB, ORDER, ORDER_Q, FIX, LISTEN, DICT } from "./shared";

export const LESSONS: ELesson[] = [
  {
    id: "b1-env-words", level: "b1", unit: "b1-u14", title: "Environment and climate",
    mins: 15, skills: ["vocabulary", "reading", "speaking"],
    goal: {
      en: "You will be able to talk and write about environmental problems and solutions with key B1 words: climate change, emissions, carbon footprint, renewable energy, deforestation, drought, desertification and more.",
      ru: "Вы научитесь говорить и писать об экологических проблемах и их решениях с помощью ключевых слов уровня B1: climate change, emissions, carbon footprint, renewable energy, deforestation, drought, desertification и других.",
      uz: "Siz B1 darajasidagi asosiy so‘zlar yordamida atrof-muhit muammolari va ularning yechimlari haqida gapirish va yozishni o‘rganasiz: climate change, emissions, carbon footprint, renewable energy, deforestation, drought, desertification va boshqalar.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Weather, climate and global warming", ru: "Погода, климат и глобальное потепление", uz: "Ob-havo, iqlim va global isish" },
        body: {
          en: "Weather is what happens on one day: rain, sun, wind. Climate is the usual weather of a place over many years. Global warming is the rise in the Earth's average temperature, and climate change is the wider result: more heatwaves, droughts, floods and storms. The main cause is greenhouse gases, such as carbon dioxide (CO2), which trap heat in the air. These gases come from emissions — the gas and smoke that cars, factories and power stations send into the air. Your carbon footprint is the amount of greenhouse gas that your lifestyle produces.",
          ru: "Weather — это погода в конкретный день: дождь, солнце, ветер. Climate — это обычная погода в каком-то месте за много лет. Global warming — это рост средней температуры Земли, а climate change — более широкое следствие: больше жары, засух, наводнений и бурь. Главная причина — парниковые газы (greenhouse gases), например углекислый газ (CO2), которые удерживают тепло в воздухе. Эти газы появляются из-за выбросов (emissions) — газа и дыма, которые машины, заводы и электростанции выпускают в воздух. Carbon footprint (углеродный след) — это количество парниковых газов, которое производит ваш образ жизни.",
          uz: "Weather — bir kunlik ob-havo: yomg‘ir, quyosh, shamol. Climate — biror joyning ko‘p yillar davomidagi odatiy ob-havosi, ya’ni iqlim. Global warming — Yerning o‘rtacha haroratining ko‘tarilishi, climate change esa uning kengroq natijasi: ko‘proq jazirama, qurg‘oqchilik, suv toshqini va bo‘ronlar. Asosiy sabab — issiqxona gazlari (greenhouse gases), masalan, karbonat angidrid (CO2); ular havoda issiqlikni ushlab qoladi. Bu gazlar chiqindi gazlardan (emissions) paydo bo‘ladi — mashinalar, zavodlar va elektr stansiyalari havoga chiqaradigan gaz va tutun. Carbon footprint (uglerod izi) — sizning turmush tarzingiz hosil qiladigan issiqxona gazlari miqdori.",
        },
        rules: [
          {
            en: "Climate change, global warming and pollution are usually used without a/an: Climate change is a global problem. Pollution is uncountable: not \"pollutions\".",
            ru: "Climate change, global warming и pollution обычно употребляются без a/an: Climate change is a global problem. Pollution — неисчисляемое: не \"pollutions\".",
            uz: "Climate change, global warming va pollution odatda a/an artiklisiz ishlatiladi: Climate change is a global problem. Pollution sanalmaydigan ot: \"pollutions\" deyilmaydi.",
          },
          {
            en: "the environment = the air, water and land around us that people can damage or protect (always with the). nature = plants, animals and wild places, usually without the: We must protect the environment. I love walking in nature.",
            ru: "the environment — воздух, вода и земля вокруг нас, которые люди могут загрязнить или защитить (всегда с the). nature — растения, животные и дикие места, обычно без the: We must protect the environment. I love walking in nature.",
            uz: "the environment — biz atrofimizdagi havo, suv va yer, odamlar ularga zarar yetkazishi yoki himoya qilishi mumkin (doim the bilan). nature — o‘simliklar, hayvonlar va yovvoyi joylar, odatda the siz: We must protect the environment. I love walking in nature.",
          },
          {
            en: "False friend: ecology is a science. Don't say \"the ecology in our city is bad\". Say \"there is a lot of pollution in our city\" or \"the environment in our city is polluted\".",
            ru: "Ложный друг: ecology — это наука. Не говорите \"the ecology in our city is bad\" («плохая экология»). Говорите \"there is a lot of pollution in our city\" или \"the environment in our city is polluted\".",
            uz: "Soxta do‘st: ecology — bu fan. \"The ecology in our city is bad\" («ekologiya yomon») demang. \"There is a lot of pollution in our city\" yoki \"the environment in our city is polluted\" deng.",
          },
        ],
        pattern: "reduce / cut / produce + emissions · protect / damage / pollute + the environment",
      },
      {
        t: "explain",
        head: { en: "Energy, land and the 3 Rs", ru: "Энергия, земля и правило трёх R", uz: "Energiya, yer va uchta R qoidasi" },
        body: {
          en: "Fossil fuels — coal, oil and gas — formed from plants and animals millions of years ago. When we burn them, they produce emissions. Renewable energy comes from sources that never run out: the sun (solar power), the wind (wind power) and water (hydropower). Something is sustainable if we can continue doing it for a long time without damaging the environment. On land, deforestation (cutting down forests), drought (a long period without rain) and desertification (land slowly turning into desert) are serious problems in Central Asia. When animals lose their homes, they can become endangered species: animals or plants that may disappear for ever.",
          ru: "Ископаемое топливо (fossil fuels) — уголь, нефть и газ — образовалось из растений и животных миллионы лет назад. Когда мы его сжигаем, появляются выбросы. Возобновляемая энергия (renewable energy) берётся из источников, которые не заканчиваются: солнце (solar power), ветер (wind power) и вода (hydropower). Что-то является sustainable (устойчивым), если это можно делать долго, не вредя окружающей среде. На суше серьёзные проблемы Центральной Азии — вырубка лесов (deforestation), засуха (drought) и опустынивание (desertification), когда земля постепенно превращается в пустыню. Когда животные теряют дом, они могут стать исчезающими видами (endangered species) — животными или растениями, которые могут исчезнуть навсегда.",
          uz: "Qazilma yoqilg‘ilar (fossil fuels) — ko‘mir, neft va gaz — millionlab yillar oldin o‘simlik va hayvonlardan hosil bo‘lgan. Ularni yoqqanimizda chiqindi gazlar paydo bo‘ladi. Qayta tiklanadigan energiya (renewable energy) hech qachon tugamaydigan manbalardan olinadi: quyosh (solar power), shamol (wind power) va suv (hydropower). Agar biror ishni atrof-muhitga zarar yetkazmasdan uzoq vaqt davom ettirish mumkin bo‘lsa, u sustainable (barqaror) hisoblanadi. Quruqlikda o‘rmonlarning kesilishi (deforestation), qurg‘oqchilik (drought) va cho‘llanish (desertification) — yerning asta-sekin cho‘lga aylanishi — Markaziy Osiyoning jiddiy muammolaridir. Hayvonlar uyini yo‘qotganda, ular yo‘qolib ketish xavfi ostidagi turlarga (endangered species) aylanishi mumkin.",
        },
        rules: [
          {
            en: "The 3 Rs: reduce (use less), reuse (use something again), recycle (turn waste into new material). Reduce is the best; recycle is the last step.",
            ru: "Правило трёх R: reduce (использовать меньше), reuse (использовать повторно), recycle (перерабатывать отходы в новый материал). Reduce — самое лучшее, recycle — последний шаг.",
            uz: "Uchta R qoidasi: reduce (kamroq ishlatish), reuse (qayta foydalanish), recycle (chiqindini yangi materialga qayta ishlash). Eng yaxshisi — reduce, recycle esa oxirgi qadam.",
          },
          {
            en: "Word families: environment → environmental · sustain → sustainable · renew → renewable · danger → endangered · pollute → pollution → polluted · desert → desertification.",
            ru: "Семьи слов: environment → environmental · sustain → sustainable · renew → renewable · danger → endangered · pollute → pollution → polluted · desert → desertification.",
            uz: "So‘z oilalari: environment → environmental · sustain → sustainable · renew → renewable · danger → endangered · pollute → pollution → polluted · desert → desertification.",
          },
          {
            en: "Emissions is usually plural: Carbon emissions are rising. Species has the same form in the singular and plural: one species, many species.",
            ru: "Emissions обычно во множественном числе: Carbon emissions are rising. Species одинаково в единственном и множественном числе: one species, many species.",
            uz: "Emissions odatda ko‘plikda ishlatiladi: Carbon emissions are rising. Species birlik va ko‘plikda bir xil: one species, many species.",
          },
          {
            en: "False friend: don't use utilise for throwing away or recycling things. In English, utilise just means \"use\". Say: Old phones should be recycled.",
            ru: "Ложный друг: не используйте utilise в значении «утилизировать». В английском utilise значит просто «использовать». Говорите: Old phones should be recycled.",
            uz: "Soxta do‘st: utilise so‘zini «utilizatsiya qilmoq» ma’nosida ishlatmang. Ingliz tilida utilise shunchaki «foydalanmoq» degani. Shunday deng: Old phones should be recycled.",
          },
        ],
        pattern: "renewable energy · sustainable future · endangered species · environmental problem",
      },
      {
        t: "examples",
        items: [
          { en: "Climate change is affecting farmers all over Central Asia.", hl: "Climate change", tr: { ru: "Изменение климата влияет на фермеров по всей Центральной Азии.", uz: "Iqlim o‘zgarishi butun Markaziy Osiyodagi fermerlarga ta’sir qilmoqda." } },
          { en: "Because of global warming, summers in Tashkent are getting hotter.", hl: "global warming", tr: { ru: "Из-за глобального потепления лето в Ташкенте становится жарче.", uz: "Global isish tufayli Toshkentda yoz tobora issiqroq bo‘lmoqda." } },
          { en: "Cars and factories produce most of the city's emissions.", hl: "emissions", tr: { ru: "Машины и заводы производят большую часть выбросов в городе.", uz: "Shahardagi chiqindi gazlarning ko‘p qismini mashinalar va zavodlar chiqaradi." } },
          { en: "One long flight can make your carbon footprint much bigger.", hl: "carbon footprint", tr: { ru: "Один долгий перелёт может сильно увеличить ваш углеродный след.", uz: "Bitta uzoq parvoz uglerod izingizni ancha kattalashtirishi mumkin." } },
          { en: "Burning fossil fuels such as coal and gas releases greenhouse gases.", hl: "fossil fuels", tr: { ru: "Сжигание ископаемого топлива, например угля и газа, выделяет парниковые газы.", uz: "Ko‘mir va gaz kabi qazilma yoqilg‘ilarni yoqish issiqxona gazlarini chiqaradi." } },
          { en: "Uzbekistan is building large solar power stations in the desert.", hl: "solar power", tr: { ru: "Узбекистан строит в пустыне большие солнечные электростанции.", uz: "O‘zbekiston cho‘lda katta quyosh elektr stansiyalarini qurmoqda." } },
          { en: "Wind and solar power are renewable energy sources.", hl: "renewable energy", tr: { ru: "Энергия ветра и солнца — возобновляемые источники энергии.", uz: "Shamol va quyosh energiyasi — qayta tiklanadigan energiya manbalari." } },
          { en: "Deforestation destroys the homes of many animals.", hl: "Deforestation", tr: { ru: "Вырубка лесов разрушает дома многих животных.", uz: "O‘rmonlarning kesilishi ko‘plab hayvonlarning uyini vayron qiladi." } },
          {
            en: "The Bukhara deer was once a highly endangered species, but its numbers have grown.", hl: "endangered species",
            tr: { ru: "Бухарский олень когда-то был видом на грани исчезновения, но его численность выросла.", uz: "Buxoro bug‘usi bir paytlar yo‘qolib ketish xavfi juda yuqori bo‘lgan tur edi, lekin uning soni ko‘paydi." },
            note: { en: "species is the same in the singular and plural: one species, two species.", ru: "species одинаково в единственном и множественном числе: one species, two species.", uz: "species birlik va ko‘plikda bir xil: one species, two species." },
          },
          { en: "After two years of drought, the river was almost dry.", hl: "drought", tr: { ru: "После двух лет засухи река почти пересохла.", uz: "Ikki yillik qurg‘oqchilikdan keyin daryo deyarli qurib qoldi." } },
          {
            en: "Desertification is turning farmland into sand near the Aral Sea.", hl: "Desertification",
            tr: { ru: "Опустынивание превращает пашни в песок у Аральского моря.", uz: "Orol dengizi yaqinida cho‘llanish ekin yerlarini qumga aylantirmoqda." },
            note: { en: "Stress: de-ser-ti-fi-CA-tion — the stress falls on -ca-, as in most -tion words.", ru: "Ударение: de-ser-ti-fi-CA-tion — на слог перед -tion, как в большинстве слов на -tion.", uz: "Urg‘u: de-ser-ti-fi-CA-tion — ko‘pchilik -tion so‘zlaridagidek, -tion dan oldingi bo‘g‘inga tushadi." },
          },
          {
            en: "Taking the bus is more sustainable than driving your own car.", hl: "sustainable",
            tr: { ru: "Ездить на автобусе экологичнее, чем на собственной машине.", uz: "Avtobusda yurish o‘z mashinangizda yurishdan ko‘ra barqarorroq (atrof-muhitga kamroq zarar)." },
          },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "climate change", ipa: "/ˈklaɪ.mət ˌtʃeɪndʒ/", pos: "noun", def: { en: "long-term changes in the Earth's weather, especially caused by people", ru: "долгосрочные изменения погоды на Земле, особенно вызванные людьми", uz: "Yer ob-havosidagi uzoq muddatli o‘zgarishlar, ayniqsa odamlar sabab bo‘lgan" }, tr: { ru: "изменение климата", uz: "iqlim o‘zgarishi" }, ex: "Climate change is making droughts more common.", exTr: { ru: "Изменение климата делает засухи более частыми.", uz: "Iqlim o‘zgarishi qurg‘oqchiliklarni tez-tez takrorlanadigan qilmoqda." } },
          { w: "global warming", ipa: "/ˌɡləʊ.bəl ˈwɔː.mɪŋ/", pos: "noun", def: { en: "the slow rise in the average temperature of the Earth", ru: "медленный рост средней температуры Земли", uz: "Yer o‘rtacha haroratining sekin-asta ko‘tarilishi" }, tr: { ru: "глобальное потепление", uz: "global isish" }, ex: "Global warming is melting the glaciers in the Pamir mountains.", exTr: { ru: "Глобальное потепление растапливает ледники Памира.", uz: "Global isish Pomir tog‘laridagi muzliklarni eritmoqda." } },
          { w: "greenhouse gas", ipa: "/ˈɡriːn.haʊs ˌɡæs/", pos: "noun", def: { en: "a gas, such as carbon dioxide, that traps heat in the air", ru: "газ (например, углекислый), который удерживает тепло в воздухе", uz: "havoda issiqlikni ushlab qoladigan gaz, masalan, karbonat angidrid" }, tr: { ru: "парниковый газ", uz: "issiqxona gazi" }, ex: "Methane is a powerful greenhouse gas.", exTr: { ru: "Метан — сильный парниковый газ.", uz: "Metan — kuchli issiqxona gazi." } },
          { w: "emissions", ipa: "/iˈmɪʃ.ənz/", pos: "noun (plural)", def: { en: "gas and smoke that cars, factories and power stations send into the air", ru: "газ и дым, которые машины, заводы и электростанции выпускают в воздух; выбросы", uz: "mashinalar, zavodlar va elektr stansiyalari havoga chiqaradigan gaz va tutun" }, tr: { ru: "выбросы", uz: "chiqindi gazlar" }, ex: "The new factory has cut its emissions by half.", exTr: { ru: "Новый завод сократил свои выбросы вдвое.", uz: "Yangi zavod chiqindi gazlarini ikki baravar kamaytirdi." } },
          { w: "carbon footprint", ipa: "/ˌkɑː.bən ˈfʊt.prɪnt/", pos: "noun", def: { en: "the amount of greenhouse gas that a person, a product or a company produces", ru: "количество парниковых газов, которое производит человек, товар или компания", uz: "biror odam, mahsulot yoki kompaniya hosil qiladigan issiqxona gazlari miqdori" }, tr: { ru: "углеродный след", uz: "uglerod izi" }, ex: "Eating local food can reduce your carbon footprint.", exTr: { ru: "Местная еда может уменьшить ваш углеродный след.", uz: "Mahalliy oziq-ovqat iste’mol qilish uglerod izingizni kamaytirishi mumkin." } },
          { w: "fossil fuel", ipa: "/ˈfɒs.əl ˌfjuː.əl/", pos: "noun", def: { en: "coal, oil or gas, formed in the ground over millions of years", ru: "уголь, нефть или газ, образовавшиеся в земле за миллионы лет", uz: "millionlab yillar davomida yer ostida hosil bo‘lgan ko‘mir, neft yoki gaz" }, tr: { ru: "ископаемое топливо", uz: "qazilma yoqilg‘i" }, ex: "Most of the world's electricity still comes from fossil fuels.", exTr: { ru: "Большая часть электроэнергии в мире всё ещё получается из ископаемого топлива.", uz: "Dunyodagi elektr energiyasining katta qismi hali ham qazilma yoqilg‘ilardan olinadi." } },
          { w: "renewable energy", ipa: "/rɪˌnjuː.ə.bəl ˈen.ə.dʒi/", pos: "noun", def: { en: "energy from the sun, wind or water, which never runs out", ru: "энергия солнца, ветра или воды, которая никогда не заканчивается", uz: "quyosh, shamol yoki suvdan olinadigan, hech qachon tugamaydigan energiya" }, tr: { ru: "возобновляемая энергия", uz: "qayta tiklanadigan energiya" }, ex: "The country wants to get more of its electricity from renewable energy.", exTr: { ru: "Страна хочет получать больше электроэнергии из возобновляемых источников.", uz: "Mamlakat elektr energiyasining ko‘proq qismini qayta tiklanadigan manbalardan olmoqchi." } },
          { w: "solar power", ipa: "/ˌsəʊ.lə ˈpaʊ.ə/", pos: "noun", def: { en: "electricity made from the light of the sun", ru: "электричество, получаемое из солнечного света", uz: "quyosh nuridan olinadigan elektr energiyasi" }, tr: { ru: "солнечная энергия", uz: "quyosh energiyasi" }, ex: "Our school uses solar power to heat water.", exTr: { ru: "Наша школа использует солнечную энергию для нагрева воды.", uz: "Maktabimiz suvni isitish uchun quyosh energiyasidan foydalanadi." } },
          { w: "deforestation", ipa: "/diːˌfɒr.ɪˈsteɪ.ʃən/", pos: "noun", def: { en: "cutting down large areas of forest", ru: "вырубка больших площадей леса", uz: "katta hududlardagi o‘rmonlarni kesib tashlash" }, tr: { ru: "вырубка лесов", uz: "o‘rmonlarning kesilishi" }, ex: "Deforestation makes floods and landslides more likely.", exTr: { ru: "Вырубка лесов повышает риск наводнений и оползней.", uz: "O‘rmonlarning kesilishi suv toshqini va ko‘chkilar xavfini oshiradi." } },
          { w: "endangered species", ipa: "/ɪnˌdeɪn.dʒəd ˈspiː.ʃiːz/", pos: "noun", def: { en: "a type of animal or plant that may soon disappear completely", ru: "вид животных или растений, который может скоро полностью исчезнуть", uz: "tez orada butunlay yo‘qolib ketishi mumkin bo‘lgan hayvon yoki o‘simlik turi" }, tr: { ru: "исчезающий вид", uz: "yo‘qolib ketish xavfi ostidagi tur" }, ex: "The snow leopard is in the Red Book of Uzbekistan as an endangered species.", exTr: { ru: "Снежный барс занесён в Красную книгу Узбекистана как исчезающий вид.", uz: "Qor qoploni yo‘qolib ketish xavfi ostidagi tur sifatida O‘zbekiston Qizil kitobiga kiritilgan." } },
          { w: "sustainable", ipa: "/səˈsteɪ.nə.bəl/", pos: "adjective", def: { en: "that can continue for a long time without harming the environment", ru: "такой, который может продолжаться долго, не вредя окружающей среде; устойчивый", uz: "atrof-muhitga zarar yetkazmasdan uzoq davom eta oladigan; barqaror" }, tr: { ru: "устойчивый, экологичный", uz: "barqaror" }, ex: "We need a more sustainable way to use water.", exTr: { ru: "Нам нужен более экологичный способ использовать воду.", uz: "Bizga suvdan foydalanishning barqarorroq usuli kerak." } },
          { w: "recycle", ipa: "/ˌriːˈsaɪ.kəl/", pos: "verb", def: { en: "to collect used things and turn them into new material", ru: "собирать использованные вещи и перерабатывать их в новый материал", uz: "ishlatilgan narsalarni yig‘ib, yangi materialga aylantirish" }, tr: { ru: "перерабатывать", uz: "qayta ishlamoq" }, ex: "We recycle all our paper and plastic bottles.", exTr: { ru: "Мы сдаём на переработку всю бумагу и пластиковые бутылки.", uz: "Biz barcha qog‘oz va plastik butilkalarni qayta ishlashga topshiramiz." } },
          { w: "drought", ipa: "/draʊt/", pos: "noun", def: { en: "a long period with little or no rain", ru: "долгий период почти без дождей; засуха", uz: "yomg‘ir deyarli yog‘maydigan uzoq davr" }, tr: { ru: "засуха", uz: "qurg‘oqchilik" }, ex: "The drought destroyed most of the cotton crop.", exTr: { ru: "Засуха уничтожила большую часть урожая хлопка.", uz: "Qurg‘oqchilik paxta hosilining katta qismini nobud qildi." } },
          { w: "desertification", ipa: "/dɪˌzɜː.tɪ.fɪˈkeɪ.ʃən/", pos: "noun", def: { en: "the process of good land slowly becoming desert", ru: "процесс, при котором плодородная земля постепенно становится пустыней", uz: "unumdor yerning asta-sekin cho‘lga aylanish jarayoni" }, tr: { ru: "опустынивание", uz: "cho‘llanish" }, ex: "Planting trees can slow down desertification.", exTr: { ru: "Посадка деревьев может замедлить опустынивание.", uz: "Daraxt ekish cho‘llanishni sekinlashtirishi mumkin." } },
          { w: "environment", ipa: "/ɪnˈvaɪ.rən.mənt/", pos: "noun", def: { en: "the air, water and land where people, animals and plants live", ru: "воздух, вода и земля, где живут люди, животные и растения; окружающая среда", uz: "odamlar, hayvonlar va o‘simliklar yashaydigan havo, suv va yer; atrof-muhit" }, tr: { ru: "окружающая среда", uz: "atrof-muhit" }, ex: "Plastic bags are very bad for the environment.", exTr: { ru: "Пластиковые пакеты очень вредны для окружающей среды.", uz: "Plastik paketlar atrof-muhit uchun juda zararli." } },
        ],
      },
      {
        t: "dialog",
        lines: [
          { who: "Dilnoza", voice: "f", text: "Timur, we need a topic for the eco-club poster. Any ideas?", tr: { ru: "Тимур, нам нужна тема для плаката эко-клуба. Есть идеи?", uz: "Temur, eko-klub plakati uchun mavzu kerak. G‘oyalaring bormi?" } },
          { who: "Timur", voice: "m", text: "What about climate change? Everyone talks about it, but not many people know what it really means.", tr: { ru: "Как насчёт изменения климата? Все о нём говорят, но мало кто знает, что это на самом деле значит.", uz: "Iqlim o‘zgarishi-chi? Hamma u haqda gapiradi, lekin uning aslida nimani anglatishini ko‘pchilik bilmaydi." } },
          { who: "Dilnoza", voice: "f", text: "Good idea. We could explain that greenhouse gases from fossil fuels trap heat and cause global warming.", tr: { ru: "Хорошая идея. Можно объяснить, что парниковые газы от ископаемого топлива удерживают тепло и вызывают глобальное потепление.", uz: "Yaxshi fikr. Qazilma yoqilg‘ilardan chiqadigan issiqxona gazlari issiqlikni ushlab qolib, global isishga sabab bo‘lishini tushuntirishimiz mumkin." } },
          { who: "Timur", voice: "m", text: "And we should show local examples. My grandfather says droughts are much more common now than when he was young.", tr: { ru: "И надо показать местные примеры. Мой дедушка говорит, что засухи сейчас бывают гораздо чаще, чем в его молодости.", uz: "Mahalliy misollarni ham ko‘rsatishimiz kerak. Bobomning aytishicha, hozir qurg‘oqchilik u yoshligidagidan ancha ko‘p bo‘ladi." } },
          { who: "Dilnoza", voice: "f", text: "Yes, and desertification near the Aral Sea is a huge problem. Good farmland is turning into sand.", tr: { ru: "Да, а опустынивание у Аральского моря — огромная проблема. Хорошая пахотная земля превращается в песок.", uz: "Ha, Orol dengizi yaqinidagi cho‘llanish ham katta muammo. Yaxshi ekin yerlari qumga aylanmoqda." } },
          { who: "Timur", voice: "m", text: "But I don't want the poster to be only bad news. Let's add some solutions too, like solar power and recycling.", tr: { ru: "Но я не хочу, чтобы на плакате были только плохие новости. Давай добавим и решения, например солнечную энергию и переработку.", uz: "Lekin plakatda faqat yomon xabarlar bo‘lishini xohlamayman. Yechimlarni ham qo‘shaylik, masalan, quyosh energiyasi va qayta ishlash." } },
          { who: "Dilnoza", voice: "f", text: "Great. We can also ask students to calculate their carbon footprint and think about how to reduce it.", tr: { ru: "Отлично. Ещё можно предложить ученикам посчитать свой углеродный след и подумать, как его уменьшить.", uz: "Zo‘r. O‘quvchilardan uglerod izini hisoblab, uni qanday kamaytirish haqida o‘ylab ko‘rishni ham so‘rashimiz mumkin." } },
          { who: "Timur", voice: "m", text: "Perfect. I'll find some photos of the new solar power stations, and you can write the text.", tr: { ru: "Отлично. Я найду фотографии новых солнечных электростанций, а ты напишешь текст.", uz: "Ajoyib. Men yangi quyosh elektr stansiyalarining rasmlarini topaman, sen esa matnni yozasan." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          { wrong: "The ecology in our city is very bad.", right: "There is a lot of pollution in our city.", why: { en: "Ecology is the science of living things and their environment. For the problem, say pollution or the environment.", ru: "Ecology — это наука о живых организмах и их среде. Для проблемы говорите pollution или the environment.", uz: "Ecology — tirik organizmlar va ularning muhiti haqidagi fan. Muammo haqida pollution yoki the environment deng." } },
          { wrong: "We must protect the nature.", right: "We must protect the environment.", why: { en: "For things people damage or protect, English usually says the environment. nature is used without the: I love nature.", ru: "О том, что люди загрязняют или защищают, обычно говорят the environment. nature употребляется без the: I love nature.", uz: "Odamlar zarar yetkazadigan yoki himoya qiladigan narsa haqida odatda the environment deyiladi. nature the siz ishlatiladi: I love nature." } },
          { wrong: "The climate is very hot today.", right: "The weather is very hot today.", why: { en: "Today = one day → weather. Climate is the usual weather over many years: Uzbekistan has a dry climate.", ru: "Сегодня — один день → weather. Climate — обычная погода за много лет: Uzbekistan has a dry climate.", uz: "Bugun — bir kun → weather. Climate — ko‘p yillik odatiy ob-havo: Uzbekistan has a dry climate." } },
          { wrong: "Our town needs more renewal energy.", right: "Our town needs more renewable energy.", why: { en: "The adjective is renewable (it can be renewed). Renewal is a noun.", ru: "Прилагательное — renewable (то, что может возобновляться). Renewal — существительное.", uz: "Sifat — renewable (yangilanishi mumkin bo‘lgan). Renewal esa ot." } },
          { wrong: "Pollutions from cars are a big problem.", right: "Pollution from cars is a big problem.", why: { en: "Pollution is uncountable: no -s and a singular verb (is).", ru: "Pollution — неисчисляемое: без -s и с глаголом в единственном числе (is).", uz: "Pollution sanalmaydigan ot: -s qo‘shilmaydi va fe’l birlikda bo‘ladi (is)." } },
          { wrong: "Old phones should be utilised correctly.", right: "Old phones should be recycled correctly.", why: { en: "False friend: utilise means \"use\". For getting rid of old things safely, say recycle or dispose of.", ru: "Ложный друг: utilise значит «использовать». Для «утилизировать» говорите recycle или dispose of.", uz: "Soxta do‘st: utilise «foydalanmoq» degani. «Utilizatsiya qilmoq» uchun recycle yoki dispose of deng." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e1", kind: "match",
          instr: { en: "Match the words to their meanings.", ru: "Соедините слова с их значениями.", uz: "So‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "drought", m: { en: "a long time without rain", ru: "долгое время без дождя", uz: "uzoq vaqt yomg‘irsiz davr" } },
            { en: "deforestation", m: { en: "cutting down forests", ru: "вырубка лесов", uz: "o‘rmonlarni kesish" } },
            { en: "fossil fuels", m: { en: "coal, oil and gas", ru: "уголь, нефть и газ", uz: "ko‘mir, neft va gaz" } },
            { en: "endangered species", m: { en: "animals or plants that may disappear", ru: "животные или растения, которые могут исчезнуть", uz: "yo‘qolib ketishi mumkin bo‘lgan hayvon yoki o‘simliklar" } },
            { en: "emissions", m: { en: "gas and smoke sent into the air", ru: "газ и дым, выпускаемые в воздух", uz: "havoga chiqariladigan gaz va tutun" } },
          ],
          hint: { en: "Start with the words you are sure about.", ru: "Начните со слов, в которых уверены.", uz: "Ishonchingiz komil bo‘lgan so‘zlardan boshlang." },
          why: { en: "drought = no rain; deforestation = cutting forests; fossil fuels = coal, oil, gas; endangered species = may disappear; emissions = gas and smoke.", ru: "drought — нет дождя; deforestation — вырубка; fossil fuels — уголь, нефть, газ; endangered species — могут исчезнуть; emissions — газ и дым.", uz: "drought — yomg‘ir yo‘q; deforestation — o‘rmon kesish; fossil fuels — ko‘mir, neft, gaz; endangered species — yo‘qolishi mumkin; emissions — gaz va tutun." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e2", kind: "mc", instr: CHOOSE,
          prompt: "Samarkand has a dry ___ with hot summers and cool winters.",
          options: ["climate", "weather", "nature"], answer: 0,
          wrong: { 1: { en: "Weather is for one day or a few days. Hot summers and cool winters every year = climate.", ru: "Weather — про один или несколько дней. Жаркое лето и прохладная зима каждый год — это climate.", uz: "Weather — bir yoki bir necha kun haqida. Har yili issiq yoz va salqin qish — bu climate." } },
          hint: { en: "Is this about one day or about many years?", ru: "Это про один день или про много лет?", uz: "Bu bir kun haqidami yoki ko‘p yillar haqidami?" },
          why: { en: "The usual weather of a place over many years is its climate.", ru: "Обычная погода места за много лет — это его climate.", uz: "Biror joyning ko‘p yillik odatiy ob-havosi — uning climate i." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e3", kind: "mc", instr: CHOOSE,
          prompt: "Plastic bags are very bad for ___.",
          options: ["the environment", "the nature", "the ecology"], answer: 0,
          wrong: {
            1: { en: "nature is used without the, and for damage we usually say the environment.", ru: "nature употребляется без the, а о вреде обычно говорят the environment.", uz: "nature the siz ishlatiladi, zarar haqida esa odatda the environment deyiladi." },
            2: { en: "Ecology is a science — plastic can't be bad for a science. False friend!", ru: "Ecology — это наука, пластик не может вредить науке. Ложный друг!", uz: "Ecology — fan, plastik fanga zarar qilolmaydi. Soxta do‘st!" },
          },
          hint: { en: "Which word means the air, water and land around us?", ru: "Какое слово означает воздух, воду и землю вокруг нас?", uz: "Qaysi so‘z atrofimizdagi havo, suv va yerni bildiradi?" },
          why: { en: "bad for the environment is the natural collocation.", ru: "bad for the environment — естественное сочетание.", uz: "bad for the environment — tabiiy birikma." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e4", kind: "fill",
          instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Coal, oil and gas are ___ fuels.",
          answer: ["fossil"],
          tr: { ru: "Уголь, нефть и газ — ископаемое топливо.", uz: "Ko‘mir, neft va gaz — qazilma yoqilg‘ilar." },
          hint: { en: "They formed from plants and animals millions of years ago.", ru: "Они образовались из растений и животных миллионы лет назад.", uz: "Ular millionlab yillar oldin o‘simlik va hayvonlardan hosil bo‘lgan." },
          why: { en: "fossil fuels = coal, oil and gas.", ru: "fossil fuels — уголь, нефть и газ.", uz: "fossil fuels — ko‘mir, neft va gaz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e5", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "Solar and wind power are ___ (renew) energy sources: they never run out.",
          answer: ["renewable"],
          tr: { ru: "Солнечная и ветровая энергия — возобновляемые источники: они никогда не заканчиваются.", uz: "Quyosh va shamol energiyasi qayta tiklanadigan manbalardir: ular hech qachon tugamaydi." },
          hint: { en: "You need an adjective ending in -able.", ru: "Нужно прилагательное на -able.", uz: "-able bilan tugaydigan sifat kerak." },
          why: { en: "renew → renewable (adjective): renewable energy.", ru: "renew → renewable (прилагательное): renewable energy.", uz: "renew → renewable (sifat): renewable energy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e6", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "Air pollution is a serious ___ (environment) problem in big cities.",
          answer: ["environmental"],
          tr: { ru: "Загрязнение воздуха — серьёзная экологическая проблема в больших городах.", uz: "Havo ifloslanishi katta shaharlarda jiddiy ekologik muammo." },
          hint: { en: "Before a noun (problem) you need an adjective.", ru: "Перед существительным (problem) нужно прилагательное.", uz: "Ot (problem) oldidan sifat kerak." },
          why: { en: "environment (noun) → environmental (adjective): an environmental problem.", ru: "environment (сущ.) → environmental (прил.): an environmental problem.", uz: "environment (ot) → environmental (sifat): an environmental problem." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e7", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "Driving everywhere is not ___ (sustain) in the long term.",
          answer: ["sustainable"],
          tr: { ru: "Ездить везде на машине в долгосрочной перспективе неэкологично.", uz: "Hamma joyga mashinada borish uzoq muddatda barqaror emas." },
          hint: { en: "is not + adjective. Add -able.", ru: "is not + прилагательное. Добавьте -able.", uz: "is not + sifat. -able qo‘shing." },
          why: { en: "sustain → sustainable: something we can continue without damaging the environment.", ru: "sustain → sustainable: то, что можно продолжать, не вредя природе.", uz: "sustain → sustainable: atrof-muhitga zarar yetkazmay davom ettirsa bo‘ladigan narsa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e8", kind: "match",
          instr: { en: "Match the 3 Rs to their meanings.", ru: "Соедините три R с их значениями.", uz: "Uchta R ni ma’nolari bilan moslang." },
          pairs: [
            { en: "reduce", m: { en: "use less of something", ru: "использовать меньше чего-то", uz: "biror narsani kamroq ishlatish" } },
            { en: "reuse", m: { en: "use something again", ru: "использовать что-то снова", uz: "biror narsadan yana foydalanish" } },
            { en: "recycle", m: { en: "turn waste into new material", ru: "перерабатывать отходы в новый материал", uz: "chiqindini yangi materialga aylantirish" } },
          ],
          hint: { en: "re- means \"again\"; reduce means \"make smaller\".", ru: "re- значит «снова»; reduce — «уменьшать».", uz: "re- «yana» degani; reduce — «kamaytirmoq»." },
          why: { en: "Reduce = less; reuse = again in the same form; recycle = make into something new.", ru: "Reduce — меньше; reuse — снова в том же виде; recycle — переделать в новое.", uz: "Reduce — kamroq; reuse — o‘sha holida yana; recycle — yangi narsaga aylantirish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e9", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which of these reduce your carbon footprint?",
          options: [
            "Taking the bus instead of driving.",
            "Leaving the lights on all night.",
            "Buying fruit and vegetables from local farmers.",
            "Flying abroad three times a year.",
            "Repairing old clothes instead of buying new ones.",
          ],
          answer: [0, 2, 4],
          hint: { en: "Which actions use less energy and produce fewer emissions?", ru: "Какие действия тратят меньше энергии и дают меньше выбросов?", uz: "Qaysi harakatlar kamroq energiya sarflaydi va kamroq chiqindi gaz chiqaradi?" },
          why: { en: "Buses, local food and repairing things save energy. Lights on all night and frequent flights increase emissions.", ru: "Автобус, местные продукты и ремонт вещей экономят энергию. Свет всю ночь и частые перелёты увеличивают выбросы.", uz: "Avtobus, mahalliy oziq-ovqat va narsalarni ta’mirlash energiyani tejaydi. Tun bo‘yi yoqilgan chiroq va tez-tez parvozlar chiqindi gazlarni ko‘paytiradi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e10", kind: "mc", instr: CHOOSE,
          prompt: "A type of animal that may disappear for ever is ___.",
          options: ["an endangered species", "a dangerous species", "a sustainable species"], answer: 0,
          wrong: { 1: { en: "Dangerous = it can hurt you (a dangerous snake). Endangered = it is in danger itself.", ru: "Dangerous — может навредить вам (a dangerous snake). Endangered — само находится в опасности.", uz: "Dangerous — sizga zarar yetkazishi mumkin (a dangerous snake). Endangered — o‘zi xavf ostida." } },
          hint: { en: "The animal itself is in danger.", ru: "Само животное в опасности.", uz: "Hayvonning o‘zi xavf ostida." },
          why: { en: "endangered = in danger of disappearing: an endangered species.", ru: "endangered — под угрозой исчезновения: an endangered species.", uz: "endangered — yo‘qolib ketish xavfi ostida: an endangered species." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e11", kind: "fix", instr: FIX,
          sentence: "Pollutions from old cars is a big problem in our city.", at: 0, answer: ["Pollution"],
          hint: { en: "Is this noun countable?", ru: "Это существительное исчисляемое?", uz: "Bu ot sanaladimi?" },
          why: { en: "Pollution is uncountable, so it has no -s: Pollution from old cars is a big problem.", ru: "Pollution — неисчисляемое, без -s: Pollution from old cars is a big problem.", uz: "Pollution sanalmaydi, -s olmaydi: Pollution from old cars is a big problem." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e12", kind: "fix", instr: FIX,
          sentence: "Factories produce a lot of emission every day.", at: 5, answer: ["emissions"],
          hint: { en: "This word is usually plural.", ru: "Это слово обычно во множественном числе.", uz: "Bu so‘z odatda ko‘plikda bo‘ladi." },
          why: { en: "We talk about emissions (plural): Factories produce a lot of emissions every day.", ru: "Говорят emissions (мн. ч.): Factories produce a lot of emissions every day.", uz: "emissions (ko‘plik) deyiladi: Factories produce a lot of emissions every day." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e13", kind: "order", instr: ORDER,
          words: ["Deforestation", "destroys", "the", "homes", "of", "many", "animals."],
          tr: { ru: "Вырубка лесов разрушает дома многих животных.", uz: "O‘rmonlarning kesilishi ko‘plab hayvonlarning uyini vayron qiladi." },
          hint: { en: "Subject + verb + object: Deforestation destroys…", ru: "Подлежащее + глагол + дополнение: Deforestation destroys…", uz: "Ega + fe’l + to‘ldiruvchi: Deforestation destroys…" },
          why: { en: "Deforestation (subject) destroys (verb) the homes of many animals (object).", ru: "Deforestation (подлежащее) destroys (глагол) the homes of many animals (дополнение).", uz: "Deforestation (ega) destroys (fe’l) the homes of many animals (to‘ldiruvchi)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e14", kind: "listen", instr: LISTEN,
          say: "After three years of drought, many farmers had to leave their land.",
          prompt: "Why did the farmers leave their land?",
          options: ["There was no rain for a long time.", "There were terrible floods.", "The land was too expensive."], answer: 0,
          wrong: { 1: { en: "A flood is too much water. A drought is the opposite.", ru: "Наводнение — слишком много воды. Засуха — наоборот.", uz: "Suv toshqini — juda ko‘p suv. Qurg‘oqchilik esa aksincha." } },
          hint: { en: "Listen for the word drought.", ru: "Слушайте слово drought.", uz: "drought so‘ziga quloq soling." },
          why: { en: "Drought = a long period without rain, so the farmers couldn't grow crops.", ru: "Drought — долгий период без дождя, поэтому фермеры не могли выращивать урожай.", uz: "Drought — uzoq yomg‘irsiz davr, shuning uchun fermerlar hosil yetishtira olmadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-words-e15", kind: "dict", instr: DICT,
          say: "Renewable energy can help us reduce greenhouse gas emissions.",
          answer: ["Renewable energy can help us reduce greenhouse gas emissions."],
          hint: { en: "Ten words. Listen for renewable, greenhouse and emissions.", ru: "Десять слов. Слушайте renewable, greenhouse и emissions.", uz: "O‘nta so‘z. renewable, greenhouse va emissions so‘zlariga e’tibor bering." },
          why: { en: "Renewable energy can help us reduce greenhouse gas emissions.", ru: "Возобновляемая энергия может помочь нам сократить выбросы парниковых газов.", uz: "Qayta tiklanadigan energiya bizga issiqxona gazlari chiqishini kamaytirishga yordam beradi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Stress the key words: CLImate CHANGE, reNEWable, deSERtifiCAtion, DROUGHT.",
          ru: "Послушайте и повторите. Выделяйте ударением ключевые слова: CLImate CHANGE, reNEWable, deSERtifiCAtion, DROUGHT.",
          uz: "Tinglang va takrorlang. Asosiy so‘zlarni urg‘u bilan ayting: CLImate CHANGE, reNEWable, deSERtifiCAtion, DROUGHT.",
        },
        lines: [
          { voice: "f", text: "Climate change is a global problem.", tr: { ru: "Изменение климата — глобальная проблема.", uz: "Iqlim o‘zgarishi — global muammo." } },
          { voice: "m", text: "We need to cut our emissions and use more renewable energy.", tr: { ru: "Нам нужно сократить выбросы и использовать больше возобновляемой энергии.", uz: "Biz chiqindi gazlarni kamaytirishimiz va ko‘proq qayta tiklanadigan energiyadan foydalanishimiz kerak." } },
          { voice: "f", text: "Droughts and desertification are serious problems in Central Asia.", tr: { ru: "Засухи и опустынивание — серьёзные проблемы в Центральной Азии.", uz: "Qurg‘oqchilik va cho‘llanish Markaziy Osiyoda jiddiy muammolardir." } },
          { voice: "m", text: "You can reduce your carbon footprint by taking the bus.", tr: { ru: "Вы можете уменьшить свой углеродный след, если будете ездить на автобусе.", uz: "Avtobusda yurib, uglerod izingizni kamaytirishingiz mumkin." } },
          { voice: "f", text: "Reduce, reuse, recycle — and protect the environment.", tr: { ru: "Сокращай, используй повторно, перерабатывай — и защищай окружающую среду.", uz: "Kamaytir, qayta foydalan, qayta ishla — va atrof-muhitni asra." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Write at least 100 words about the biggest environmental problem in your city or region. What is it? What causes it? How does it affect people? What can be done? Use at least six words from this lesson.",
          ru: "Напишите не меньше 100 слов о самой большой экологической проблеме вашего города или региона. Что это за проблема? Что её вызывает? Как она влияет на людей? Что можно сделать? Используйте не меньше шести слов из урока.",
          uz: "Shahringiz yoki viloyatingizdagi eng katta ekologik muammo haqida kamida 100 so‘z yozing. U qanday muammo? Unga nima sabab bo‘ladi? Odamlarga qanday ta’sir qiladi? Nima qilish mumkin? Darsdagi kamida oltita so‘zdan foydalaning.",
        },
        tips: [
          { en: "Organise your text: problem → causes (First, Second, Finally) → effects → solutions.", ru: "Постройте текст так: проблема → причины (First, Second, Finally) → последствия → решения.", uz: "Matnni shunday tuzing: muammo → sabablar (First, Second, Finally) → oqibatlar → yechimlar." },
          { en: "Use collocations: produce emissions, reduce your carbon footprint, protect the environment, invest in renewable energy.", ru: "Используйте сочетания: produce emissions, reduce your carbon footprint, protect the environment, invest in renewable energy.", uz: "Birikmalardan foydalaning: produce emissions, reduce your carbon footprint, protect the environment, invest in renewable energy." },
          { en: "Don't write \"the ecology is bad\" — write \"there is a lot of pollution\".", ru: "Не пишите \"the ecology is bad\" — пишите \"there is a lot of pollution\".", uz: "\"The ecology is bad\" deb yozmang — \"there is a lot of pollution\" deb yozing." },
        ],
        model: "I live in Tashkent, and I think the biggest environmental problem here is air pollution. In winter, the sky is often grey and it can be hard to breathe. There are several causes. First, the number of cars has grown very quickly, and many of them are old, so they produce a lot of emissions. Second, many houses still burn coal or gas for heating. Finally, there are fewer trees than before, so the air is not cleaned naturally. This problem affects everyone, especially children and old people. However, there are solutions. The city could plant more trees and build bike lanes. People could use the metro and buses instead of driving. The government could also invest in renewable energy, such as solar power, which is perfect for our sunny climate.",
        modelTr: {
          ru: "Я живу в Ташкенте и думаю, что самая большая экологическая проблема здесь — загрязнение воздуха. Зимой небо часто серое, и бывает трудно дышать. Причин несколько. Во-первых, количество машин очень быстро выросло, и многие из них старые, поэтому они дают много выбросов. Во-вторых, во многих домах до сих пор для отопления сжигают уголь или газ. Наконец, деревьев стало меньше, чем раньше, поэтому воздух не очищается естественным путём. Эта проблема касается всех, особенно детей и пожилых людей. Однако решения есть. Город мог бы посадить больше деревьев и построить велодорожки. Люди могли бы ездить на метро и автобусах вместо машин. Правительство также могло бы вкладывать в возобновляемую энергию, например в солнечную, которая идеально подходит для нашего солнечного климата.",
          uz: "Men Toshkentda yashayman va menimcha, bu yerdagi eng katta ekologik muammo — havo ifloslanishi. Qishda osmon ko‘pincha kulrang bo‘ladi va nafas olish qiyinlashadi. Buning bir necha sababi bor. Birinchidan, mashinalar soni juda tez ko‘paydi va ularning ko‘pi eski, shuning uchun ular ko‘p chiqindi gaz chiqaradi. Ikkinchidan, ko‘p uylarda hali ham isitish uchun ko‘mir yoki gaz yoqiladi. Nihoyat, daraxtlar avvalgidan kamaygan, shuning uchun havo tabiiy yo‘l bilan tozalanmaydi. Bu muammo hammaga, ayniqsa bolalar va keksalarga ta’sir qiladi. Biroq yechimlar bor. Shahar ko‘proq daraxt ekishi va velosiped yo‘laklari qurishi mumkin. Odamlar mashina o‘rniga metro va avtobuslardan foydalanishi mumkin. Hukumat esa qayta tiklanadigan energiyaga, masalan, quyoshli iqlimimizga juda mos keladigan quyosh energiyasiga sarmoya kiritishi mumkin.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-env-words-q1", kind: "mc", instr: CHOOSE,
        prompt: "The gas and smoke that cars and factories send into the air are called ___.",
        options: ["emissions", "fossil fuels", "droughts", "species"], answer: 0,
        hint: { en: "Cars and factories send them into the air.", ru: "Машины и заводы выпускают их в воздух.", uz: "Mashinalar va zavodlar ularni havoga chiqaradi." },
        why: { en: "emissions = gas and smoke sent into the air.", ru: "emissions — газ и дым, выпускаемые в воздух.", uz: "emissions — havoga chiqariladigan gaz va tutun." },
      },
      {
        id: "b1-env-words-q2", kind: "fill",
        instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
        prompt: "Public transport is more ___ (sustain) than private cars.",
        answer: ["sustainable"],
        tr: { ru: "Общественный транспорт экологичнее, чем личные автомобили.", uz: "Jamoat transporti shaxsiy mashinalardan ko‘ra barqarorroq." },
        hint: { en: "more + adjective.", ru: "more + прилагательное.", uz: "more + sifat." },
        why: { en: "sustain → sustainable: more sustainable than private cars.", ru: "sustain → sustainable: more sustainable than private cars.", uz: "sustain → sustainable: more sustainable than private cars." },
      },
      {
        id: "b1-env-words-q3", kind: "fix", instr: FIX,
        sentence: "We must do more to protect the ecology of our planet.", at: 7, answer: ["environment"],
        hint: { en: "Which word is a science, not the world around us?", ru: "Какое слово — наука, а не окружающий мир?", uz: "Qaysi so‘z atrofimizdagi dunyo emas, balki fan?" },
        why: { en: "Ecology is a science. We protect the environment.", ru: "Ecology — наука. Защищают the environment.", uz: "Ecology — fan. Biz the environment ni himoya qilamiz." },
      },
      {
        id: "b1-env-words-q4", kind: "mc", instr: CHOOSE,
        prompt: "When good farmland slowly turns into desert, it is called ___.",
        options: ["desertification", "deforestation", "global warming"], answer: 0,
        hint: { en: "Look for the word desert inside.", ru: "Найдите внутри слово desert.", uz: "Ichida desert so‘zi bor so‘zni toping." },
        why: { en: "desert → desertification: land becoming desert. Deforestation is about forests.", ru: "desert → desertification: земля превращается в пустыню. Deforestation — про леса.", uz: "desert → desertification: yerning cho‘lga aylanishi. Deforestation — o‘rmonlar haqida." },
      },
      {
        id: "b1-env-words-q5", kind: "order", instr: ORDER,
        words: ["Eating", "local", "food", "reduces", "your", "carbon", "footprint."],
        tr: { ru: "Местная еда уменьшает ваш углеродный след.", uz: "Mahalliy oziq-ovqat iste’mol qilish uglerod izingizni kamaytiradi." },
        hint: { en: "The subject is an -ing phrase: Eating local food…", ru: "Подлежащее — фраза с -ing: Eating local food…", uz: "Ega — -ing li ibora: Eating local food…" },
        why: { en: "Eating local food (subject) reduces (verb) your carbon footprint (object).", ru: "Eating local food (подлежащее) reduces (глагол) your carbon footprint (дополнение).", uz: "Eating local food (ega) reduces (fe’l) your carbon footprint (to‘ldiruvchi)." },
      },
    ],
  },
  {
    id: "b1-article-read", level: "b1", unit: "b1-u14", title: "Reading: a climate article",
    mins: 20, skills: ["reading", "vocabulary", "writing"],
    goal: {
      en: "You will be able to read a 300-word article about an environmental problem, find the main idea and details, work out what the writer suggests, and guess new words from context.",
      ru: "Вы научитесь читать статью из 300 слов об экологической проблеме, находить главную мысль и детали, понимать, на что намекает автор, и догадываться о значении новых слов по контексту.",
      uz: "Siz ekologik muammo haqidagi 300 so‘zli maqolani o‘qishni, asosiy fikr va tafsilotlarni topishni, muallif nimaga ishora qilayotganini tushunishni va yangi so‘zlar ma’nosini kontekstdan topishni o‘rganasiz.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "How to read an article", ru: "Как читать статью", uz: "Maqolani qanday o‘qish kerak" },
        body: {
          en: "Don't read an article word by word from the start. First skim it: read the title and the first sentence of each paragraph to get the main idea and see how the text is organised (problem → causes → effects → solutions). Then read the questions. For a detail question, scan the text for names, numbers and dates, and read that part carefully. Many news articles follow the same plan: a surprising start, the background (what happened and why), the effects, and then hope or a solution at the end.",
          ru: "Не читайте статью слово за словом с самого начала. Сначала просмотрите её (skim): прочитайте заголовок и первое предложение каждого абзаца, чтобы понять главную мысль и структуру (проблема → причины → последствия → решения). Затем прочитайте вопросы. Для вопроса о деталях ищите в тексте (scan) имена, числа и даты и внимательно читайте это место. Многие статьи построены одинаково: неожиданное начало, предыстория (что случилось и почему), последствия, а в конце — надежда или решение.",
          uz: "Maqolani boshidan so‘zma-so‘z o‘qimang. Avval uni ko‘zdan kechiring (skim): asosiy fikrni va matn qanday tuzilganini (muammo → sabablar → oqibatlar → yechimlar) bilish uchun sarlavhani va har bir xatboshining birinchi gapini o‘qing. Keyin savollarni o‘qing. Tafsilot haqidagi savol uchun matndan ismlar, raqamlar va sanalarni qidiring (scan) va o‘sha joyni diqqat bilan o‘qing. Ko‘p maqolalar bir xil rejada yoziladi: kutilmagan boshlanish, voqea tarixi (nima bo‘ldi va nima uchun), oqibatlar, oxirida esa umid yoki yechim.",
        },
        rules: [
          {
            en: "Linking words show the direction of the text: However = a change (often from bad news to good news); Instead = a different plan; Since then = from that time until now; As a result = a consequence.",
            ru: "Слова-связки показывают направление текста: However — поворот (часто от плохих новостей к хорошим); Instead — другой план; Since then — с тех пор и до сих пор; As a result — следствие.",
            uz: "Bog‘lovchi so‘zlar matn yo‘nalishini ko‘rsatadi: However — burilish (ko‘pincha yomon xabardan yaxshisiga); Instead — boshqa reja; Since then — o‘sha paytdan hozirgacha; As a result — natija.",
          },
          {
            en: "Inference: the writer doesn't always say things directly. Ask yourself: What does this sentence suggest? Which answer is supported by the text, not just by your general knowledge?",
            ru: "Вывод (inference): автор не всегда говорит прямо. Спросите себя: на что намекает это предложение? Какой ответ подтверждается текстом, а не только вашими общими знаниями?",
            uz: "Xulosa chiqarish (inference): muallif har doim to‘g‘ridan-to‘g‘ri aytmaydi. O‘zingizdan so‘rang: bu gap nimaga ishora qilyapti? Qaysi javobni umumiy bilimingiz emas, balki matnning o‘zi tasdiqlaydi?",
          },
        ],
      },
      {
        t: "explain",
        head: { en: "Guessing words from context", ru: "Как угадать слово по контексту", uz: "So‘zni kontekstdan topish" },
        body: {
          en: "When you meet a new word, don't stop at once. Look at the word itself (is it a noun, a verb, an adjective? Does it have a familiar part, like sea + bed?), then at the sentence around it, and then at the next sentence, which often explains it. For example: \"Workers have planted saxaul, a tough desert bush.\" The words after the comma tell you what saxaul is. Only use a dictionary if the word is still unclear and important for the question.",
          ru: "Встретив новое слово, не останавливайтесь сразу. Посмотрите на само слово (существительное, глагол, прилагательное? Есть ли знакомая часть, как в sea + bed?), затем на предложение вокруг, затем на следующее предложение — оно часто объясняет слово. Например: \"Workers have planted saxaul, a tough desert bush.\" Слова после запятой объясняют, что такое saxaul. Берите словарь, только если слово всё ещё непонятно и важно для ответа.",
          uz: "Yangi so‘zga duch kelsangiz, darhol to‘xtamang. Avval so‘zning o‘ziga qarang (ot, fe’l yoki sifatmi? sea + bed kabi tanish qismi bormi?), keyin atrofidagi gapga, so‘ng keyingi gapga qarang — u ko‘pincha so‘zni tushuntiradi. Masalan: \"Workers have planted saxaul, a tough desert bush.\" Verguldan keyingi so‘zlar saksovul nima ekanini aytadi. Lug‘atni faqat so‘z hali ham tushunarsiz va savol uchun muhim bo‘lsa oching.",
        },
        rules: [
          {
            en: "Compound words: split them. seabed = the bed (bottom) of the sea; shoreline = the line of the shore; farmland = land for farming.",
            ru: "Сложные слова: разделите их. seabed — дно (bed) моря; shoreline — линия берега; farmland — земля для фермерства.",
            uz: "Qo‘shma so‘zlar: ularni bo‘lib ko‘ring. seabed — dengizning tubi (bed); shoreline — qirg‘oq chizig‘i; farmland — dehqonchilik yeri.",
          },
          {
            en: "A word can have several meanings. tough exam = difficult, but a tough plant = strong, able to live in hard conditions. Choose the meaning that fits the context.",
            ru: "У слова может быть несколько значений. tough exam — трудный экзамен, но a tough plant — выносливое растение. Выбирайте значение по контексту.",
            uz: "So‘z bir necha ma’noga ega bo‘lishi mumkin. tough exam — qiyin imtihon, a tough plant esa — chidamli o‘simlik. Kontekstga mos ma’noni tanlang.",
          },
        ],
      },
      {
        t: "reading",
        title: "Can the Aral Sea region recover?",
        text: "Sixty years ago, the Aral Sea was one of the largest lakes in the world. Fishing boats sailed from busy ports such as Muynak in Karakalpakstan, and thousands of people worked in the fishing industry. Today, rusty ships stand in the sand, many kilometres from the water.\n\nWhat went wrong? From the 1960s, huge amounts of water from the two rivers that fed the sea, the Amu Darya and the Syr Darya, were taken to irrigate cotton and other crops. Less and less water reached the sea, and it began to shrink. It slowly split into separate parts, and most of the old seabed became a new desert, now called the Aralkum.\n\nThe disaster did not stop at the shoreline. Strong winds pick up salt and dust from the dry seabed and carry them hundreds of kilometres. This damages farmland and has been linked to health problems for local people. The climate of the region has also changed: summers have become hotter and drier, and winters colder.\n\nHowever, there is some hope. In 2005, Kazakhstan finished a dam that keeps water in the northern part of the sea, called the Small Aral. Since then, its water level has risen, the water has become less salty, and fish have returned. Some fishermen are working again.\n\nIn Uzbekistan, the largest part of the old sea will probably never come back. Instead, the aim is to stop the desert from spreading. Workers have planted saxaul, a tough desert bush, on large areas of the dry seabed. Its roots hold the sand in place and reduce dust storms. International organisations are also supporting projects for clean water, health and new jobs.\n\nThe Aral Sea shows how quickly people can damage the environment, but also that careful, long-term work can slowly repair some of the harm.",
        tr: {
          ru: "Шестьдесят лет назад Аральское море было одним из крупнейших озёр в мире. Из оживлённых портов, таких как Муйнак в Каракалпакстане, выходили рыболовецкие суда, и тысячи людей работали в рыбной отрасли. Сегодня ржавые корабли стоят в песке, во многих километрах от воды.\n\nЧто пошло не так? С 1960-х годов огромное количество воды из двух рек, питавших море, — Амударьи и Сырдарьи — забирали для орошения хлопка и других культур. До моря доходило всё меньше воды, и оно начало уменьшаться. Постепенно оно разделилось на отдельные части, а большая часть бывшего дна превратилась в новую пустыню, которую теперь называют Аралкум.\n\nКатастрофа не остановилась у берега. Сильные ветры поднимают соль и пыль с высохшего дна и уносят их на сотни километров. Это вредит пахотным землям и связывается с проблемами со здоровьем у местных жителей. Климат региона тоже изменился: лето стало жарче и суше, а зима — холоднее.\n\nОднако надежда есть. В 2005 году Казахстан достроил плотину, которая удерживает воду в северной части моря — Малом Арале. С тех пор уровень воды в нём поднялся, вода стала менее солёной, и вернулась рыба. Некоторые рыбаки снова работают.\n\nВ Узбекистане самая большая часть бывшего моря, вероятно, уже никогда не вернётся. Вместо этого цель — остановить распространение пустыни. На больших площадях высохшего дна высажен саксаул — выносливый пустынный кустарник. Его корни удерживают песок и уменьшают пыльные бури. Международные организации также поддерживают проекты по чистой воде, здравоохранению и созданию рабочих мест.\n\nАральское море показывает, как быстро люди могут нанести вред окружающей среде, но и то, что тщательная долгосрочная работа может постепенно исправить часть этого вреда.",
          uz: "Oltmish yil oldin Orol dengizi dunyodagi eng katta ko‘llardan biri edi. Qoraqalpog‘istondagi Mo‘ynoq kabi gavjum portlardan baliqchilik kemalari suzib chiqardi va minglab odamlar baliqchilik sohasida ishlardi. Bugun zanglagan kemalar suvdan ko‘p kilometr uzoqda, qum ustida turibdi.\n\nNima noto‘g‘ri bo‘ldi? 1960-yillardan boshlab dengizni suv bilan ta’minlagan ikki daryo — Amudaryo va Sirdaryodan paxta va boshqa ekinlarni sug‘orish uchun juda ko‘p suv olindi. Dengizga tobora kamroq suv yetib bordi va u qisqara boshladi. U asta-sekin alohida qismlarga bo‘linib ketdi, eski dengiz tubining katta qismi esa hozir Orolqum deb ataladigan yangi cho‘lga aylandi.\n\nOfat qirg‘oq chizig‘ida to‘xtab qolmadi. Kuchli shamollar qurigan dengiz tubidan tuz va changni ko‘tarib, yuzlab kilometrlarga olib ketadi. Bu ekin yerlariga zarar yetkazadi va mahalliy aholining sog‘lig‘idagi muammolar bilan bog‘lanadi. Mintaqa iqlimi ham o‘zgardi: yoz issiqroq va quruqroq, qish esa sovuqroq bo‘lib qoldi.\n\nBiroq umid bor. 2005-yilda Qozog‘iston dengizning shimoliy qismi — Kichik Orolda suvni ushlab turadigan to‘g‘onni qurib bitkazdi. O‘shandan beri u yerda suv sathi ko‘tarildi, suv kamroq sho‘r bo‘ldi va baliqlar qaytdi. Ba’zi baliqchilar yana ishlay boshladi.\n\nO‘zbekistonda eski dengizning eng katta qismi, ehtimol, hech qachon qaytmaydi. Buning o‘rniga maqsad — cho‘lning kengayishini to‘xtatish. Qurigan dengiz tubining katta maydonlariga chidamli cho‘l butasi — saksovul ekildi. Uning ildizlari qumni joyida ushlab turadi va chang bo‘ronlarini kamaytiradi. Xalqaro tashkilotlar toza suv, sog‘liqni saqlash va yangi ish o‘rinlari bo‘yicha loyihalarni ham qo‘llab-quvvatlamoqda.\n\nOrol dengizi odamlar atrof-muhitga qanchalik tez zarar yetkazishi mumkinligini ko‘rsatadi, lekin shu bilan birga puxta va uzoq muddatli mehnat bu zararning bir qismini asta-sekin tuzatishi mumkinligini ham ko‘rsatadi.",
        },
        note: {
          en: "Notice the plan: surprising start (ships in the sand) → causes (water for cotton) → effects (dust, salt, climate) → However: hope → a balanced conclusion.",
          ru: "Обратите внимание на план: неожиданное начало (корабли в песке) → причины (вода для хлопка) → последствия (пыль, соль, климат) → However: надежда → взвешенный вывод.",
          uz: "Rejaga e’tibor bering: kutilmagan boshlanish (qumdagi kemalar) → sabablar (paxta uchun suv) → oqibatlar (chang, tuz, iqlim) → However: umid → muvozanatli xulosa.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "Today, rusty ships stand in the sand, many kilometres from the water.", hl: "rusty", tr: { ru: "Сегодня ржавые корабли стоят в песке, во многих километрах от воды.", uz: "Bugun zanglagan kemalar suvdan ko‘p kilometr uzoqda, qum ustida turibdi." }, note: { en: "rust + -y = covered in rust (the brown-red layer on old metal).", ru: "rust + -y — покрытый ржавчиной (коричнево-красный слой на старом металле).", uz: "rust + -y — zang bosgan (eski metaldagi jigarrang-qizil qatlam)." } },
          { en: "Water from the rivers was taken to irrigate cotton and other crops.", hl: "irrigate", tr: { ru: "Воду из рек забирали для орошения хлопка и других культур.", uz: "Daryolardagi suv paxta va boshqa ekinlarni sug‘orish uchun olindi." } },
          { en: "Less and less water reached the sea, and it began to shrink.", hl: "Less and less", tr: { ru: "До моря доходило всё меньше и меньше воды, и оно начало уменьшаться.", uz: "Dengizga tobora kamroq suv yetib bordi va u qisqara boshladi." }, note: { en: "less and less / more and more = a change that continues: It's getting hotter and hotter.", ru: "less and less / more and more — продолжающееся изменение: It's getting hotter and hotter.", uz: "less and less / more and more — davom etayotgan o‘zgarish: It's getting hotter and hotter." } },
          { en: "Most of the old seabed became a new desert.", hl: "seabed", tr: { ru: "Большая часть бывшего морского дна стала новой пустыней.", uz: "Eski dengiz tubining katta qismi yangi cho‘lga aylandi." } },
          { en: "The disaster did not stop at the shoreline.", hl: "did not stop at the shoreline", tr: { ru: "Катастрофа не остановилась у береговой линии.", uz: "Ofat qirg‘oq chizig‘ida to‘xtab qolmadi." } },
          { en: "Dust from the seabed has been linked to health problems.", hl: "has been linked to", tr: { ru: "Пыль с морского дна связывают с проблемами со здоровьем.", uz: "Dengiz tubidagi chang sog‘liq muammolari bilan bog‘lanadi." } },
          { en: "However, there is some hope.", hl: "However", tr: { ru: "Однако надежда есть.", uz: "Biroq umid bor." } },
          { en: "Since then, the water level has risen and fish have returned.", hl: "Since then", tr: { ru: "С тех пор уровень воды поднялся, и рыба вернулась.", uz: "O‘shandan beri suv sathi ko‘tarildi va baliqlar qaytdi." } },
          { en: "Instead, the aim is to stop the desert from spreading.", hl: "stop the desert from spreading", tr: { ru: "Вместо этого цель — остановить распространение пустыни.", uz: "Buning o‘rniga maqsad — cho‘lning kengayishini to‘xtatish." } },
          { en: "Its roots hold the sand in place.", hl: "hold the sand in place", tr: { ru: "Его корни удерживают песок на месте.", uz: "Uning ildizlari qumni joyida ushlab turadi." } },
          { en: "Long-term work can slowly repair some of the harm.", hl: "Long-term", tr: { ru: "Долгосрочная работа может постепенно исправить часть вреда.", uz: "Uzoq muddatli mehnat zararning bir qismini asta-sekin tuzatishi mumkin." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "shrink", ipa: "/ʃrɪŋk/", pos: "verb", def: { en: "to become smaller (shrink – shrank – shrunk)", ru: "становиться меньше (shrink – shrank – shrunk)", uz: "kichrayib qolmoq (shrink – shrank – shrunk)" }, tr: { ru: "уменьшаться, сжиматься", uz: "qisqarmoq, kichraymoq" }, ex: "My sweater shrank in the washing machine.", exTr: { ru: "Мой свитер сел в стиральной машине.", uz: "Sviterim kir yuvish mashinasida kirishib qoldi." } },
          { w: "irrigate", ipa: "/ˈɪr.ɪ.ɡeɪt/", pos: "verb", def: { en: "to bring water to land so that crops can grow", ru: "подводить воду к земле, чтобы росли растения; орошать", uz: "ekinlar o‘sishi uchun yerga suv keltirmoq" }, tr: { ru: "орошать", uz: "sug‘ormoq" }, ex: "Farmers irrigate their fields with water from the canal.", exTr: { ru: "Фермеры орошают поля водой из канала.", uz: "Fermerlar dalalarini kanal suvi bilan sug‘oradi." } },
          { w: "crops", ipa: "/krɒps/", pos: "noun (plural)", def: { en: "plants such as cotton, wheat or vegetables that farmers grow", ru: "растения, которые выращивают фермеры: хлопок, пшеница, овощи", uz: "fermerlar yetishtiradigan paxta, bug‘doy, sabzavot kabi o‘simliklar" }, tr: { ru: "сельхозкультуры, урожай", uz: "ekinlar, hosil" }, ex: "The drought destroyed the crops.", exTr: { ru: "Засуха уничтожила урожай.", uz: "Qurg‘oqchilik ekinlarni nobud qildi." } },
          { w: "seabed", ipa: "/ˈsiː.bed/", pos: "noun", def: { en: "the ground at the bottom of the sea", ru: "земля на дне моря", uz: "dengiz ostidagi yer" }, tr: { ru: "морское дно", uz: "dengiz tubi" }, ex: "They found an old ship on the seabed.", exTr: { ru: "Они нашли старый корабль на морском дне.", uz: "Ular dengiz tubidan eski kema topishdi." } },
          { w: "rusty", ipa: "/ˈrʌs.ti/", pos: "adjective", def: { en: "covered in rust, the red-brown layer on old iron", ru: "покрытый ржавчиной", uz: "zang bosgan" }, tr: { ru: "ржавый", uz: "zanglagan" }, ex: "There was a rusty old bike in the garden.", exTr: { ru: "В саду стоял старый ржавый велосипед.", uz: "Bog‘da zanglagan eski velosiped turardi." } },
          { w: "dust storm", ipa: "/ˈdʌst ˌstɔːm/", pos: "noun", def: { en: "a strong wind that carries clouds of dust", ru: "сильный ветер, который несёт облака пыли", uz: "chang bulutlarini olib keladigan kuchli shamol" }, tr: { ru: "пыльная буря", uz: "chang bo‘roni" }, ex: "The dust storm closed the airport for a day.", exTr: { ru: "Из-за пыльной бури аэропорт закрыли на день.", uz: "Chang bo‘roni tufayli aeroport bir kunga yopildi." } },
          { w: "dam", ipa: "/dæm/", pos: "noun", def: { en: "a wall built across a river to hold water back", ru: "стена поперёк реки, которая удерживает воду; плотина", uz: "suvni ushlab turish uchun daryo bo‘ylab qurilgan devor" }, tr: { ru: "плотина", uz: "to‘g‘on" }, ex: "The Charvak dam provides electricity for Tashkent.", exTr: { ru: "Чарвакская плотина даёт электричество Ташкенту.", uz: "Chorvoq to‘g‘oni Toshkentni elektr energiyasi bilan ta’minlaydi." } },
          { w: "water level", ipa: "/ˈwɔː.tə ˌlev.əl/", pos: "noun", def: { en: "how high the surface of the water is", ru: "насколько высоко находится поверхность воды", uz: "suv yuzasining balandligi" }, tr: { ru: "уровень воды", uz: "suv sathi" }, ex: "The water level in the lake falls every summer.", exTr: { ru: "Уровень воды в озере каждое лето падает.", uz: "Ko‘ldagi suv sathi har yozda pasayadi." } },
          { w: "salty", ipa: "/ˈsɔːl.ti/", pos: "adjective", def: { en: "containing a lot of salt", ru: "содержащий много соли", uz: "ko‘p tuzli" }, tr: { ru: "солёный", uz: "sho‘r" }, ex: "Fish can't live in water that is too salty.", exTr: { ru: "Рыба не может жить в слишком солёной воде.", uz: "Baliqlar juda sho‘r suvda yashay olmaydi." } },
          { w: "spread", ipa: "/spred/", pos: "verb", def: { en: "to cover a larger and larger area (spread – spread – spread)", ru: "занимать всё большую площадь; распространяться (spread – spread – spread)", uz: "tobora kattaroq hududni egallamoq; tarqalmoq (spread – spread – spread)" }, tr: { ru: "распространяться", uz: "tarqalmoq, kengaymoq" }, ex: "The fire spread quickly through the dry forest.", exTr: { ru: "Огонь быстро распространился по сухому лесу.", uz: "Olov quruq o‘rmon bo‘ylab tez tarqaldi." } },
          { w: "root", ipa: "/ruːt/", pos: "noun", def: { en: "the part of a plant that grows under the ground", ru: "часть растения, которая растёт под землёй", uz: "o‘simlikning yer ostida o‘sadigan qismi" }, tr: { ru: "корень", uz: "ildiz" }, ex: "This tree has very long roots.", exTr: { ru: "У этого дерева очень длинные корни.", uz: "Bu daraxtning ildizlari juda uzun." } },
          { w: "harm", ipa: "/hɑːm/", pos: "noun / verb", def: { en: "damage or injury; to damage something", ru: "вред; вредить", uz: "zarar; zarar yetkazmoq" }, tr: { ru: "вред", uz: "zarar" }, ex: "Plastic does a lot of harm to sea animals.", exTr: { ru: "Пластик наносит большой вред морским животным.", uz: "Plastik dengiz hayvonlariga katta zarar yetkazadi." } },
          { w: "long-term", ipa: "/ˌlɒŋˈtɜːm/", pos: "adjective", def: { en: "continuing for a long time into the future", ru: "продолжающийся долгое время; долгосрочный", uz: "kelajakda uzoq vaqt davom etadigan; uzoq muddatli" }, tr: { ru: "долгосрочный", uz: "uzoq muddatli" }, ex: "We need a long-term plan for water.", exTr: { ru: "Нам нужен долгосрочный план по воде.", uz: "Bizga suv bo‘yicha uzoq muddatli reja kerak." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          { wrong: "The sea became more small every year.", right: "The sea became smaller every year.", why: { en: "Short adjectives take -er: small → smaller. Or use the article's phrase: less and less water.", ru: "Короткие прилагательные получают -er: small → smaller. Или фраза из статьи: less and less water.", uz: "Qisqa sifatlarga -er qo‘shiladi: small → smaller. Yoki maqoladagi ibora: less and less water." } },
          { wrong: "Since 2005 the water level rose.", right: "Since 2005 the water level has risen.", why: { en: "since + a time until now → present perfect: has risen.", ru: "since + момент до настоящего → present perfect: has risen.", uz: "since + hozirgacha davom etgan vaqt → present perfect: has risen." } },
          { wrong: "The desert spreaded quickly.", right: "The desert spread quickly.", why: { en: "spread is irregular: spread – spread – spread.", ru: "spread — неправильный глагол: spread – spread – spread.", uz: "spread — noto‘g‘ri fe’l: spread – spread – spread." } },
          { wrong: "Many fishes have returned to the Small Aral.", right: "Many fish have returned to the Small Aral.", why: { en: "The usual plural of fish is fish.", ru: "Обычное множественное число от fish — fish.", uz: "fish so‘zining odatiy ko‘pligi — fish." } },
          { wrong: "The problems started in 1960 years.", right: "The problems started in the 1960s.", why: { en: "For a decade, say the 1960s (with the and -s), not \"1960 years\".", ru: "Для десятилетия говорят the 1960s (с the и -s), а не \"1960 years\" («1960-е годы»).", uz: "O‘n yillik uchun the 1960s deyiladi (the va -s bilan), \"1960 years\" emas." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e1", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "What is the main idea of the article?",
          options: [
            "The Aral Sea was badly damaged by people, but some of the harm is slowly being repaired.",
            "The Aral Sea has fully recovered and is as big as it was sixty years ago.",
            "Cotton is the most important crop in Central Asia.",
            "Fishing is now the main industry in Karakalpakstan.",
          ], answer: 0,
          wrong: { 1: { en: "The article says the largest part will probably never come back. Only the Small Aral has improved.", ru: "В статье сказано, что большая часть, вероятно, не вернётся. Улучшилось только состояние Малого Арала.", uz: "Maqolada eng katta qism, ehtimol, qaytmasligi aytilgan. Faqat Kichik Orol yaxshilangan." } },
          hint: { en: "Look at the first and the last paragraph together.", ru: "Посмотрите вместе на первый и последний абзацы.", uz: "Birinchi va oxirgi xatboshini birga ko‘ring." },
          why: { en: "The text moves from damage to hope, and the last sentence sums it up: people damaged it, and long-term work can repair some of the harm.", ru: "Текст идёт от ущерба к надежде, а последнее предложение подводит итог: люди нанесли вред, а долгосрочная работа может часть его исправить.", uz: "Matn zarardan umidga qarab boradi, oxirgi gap esa xulosa qiladi: odamlar zarar yetkazdi, uzoq muddatli mehnat uning bir qismini tuzatishi mumkin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e2", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "Why did the Aral Sea begin to shrink?",
          options: ["Water from its rivers was used for farming.", "A dam stopped the rivers in the 1960s.", "Global warming dried it up quickly.", "Too many fish were caught."], answer: 0,
          wrong: { 1: { en: "The dam was built in 2005, and it keeps water in the sea.", ru: "Плотину построили в 2005 году, и она удерживает воду в море.", uz: "To‘g‘on 2005-yilda qurilgan va u dengizda suvni ushlab turadi." } },
          hint: { en: "Read paragraph 2: What went wrong?", ru: "Прочитайте 2-й абзац: What went wrong?", uz: "2-xatboshini o‘qing: What went wrong?" },
          why: { en: "Huge amounts of river water were taken to irrigate cotton and other crops, so less water reached the sea.", ru: "Огромное количество речной воды забирали для орошения хлопка и других культур, поэтому до моря доходило меньше воды.", uz: "Daryo suvining katta qismi paxta va boshqa ekinlarni sug‘orish uchun olindi, shuning uchun dengizga kamroq suv yetib bordi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e3", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "What is the Aralkum?",
          options: ["A new desert on the old seabed", "A port in Karakalpakstan", "A river that fed the sea", "A desert bush"], answer: 0,
          hint: { en: "Scan paragraph 2 for the name.", ru: "Найдите название во 2-м абзаце.", uz: "Nomni 2-xatboshidan qidiring." },
          why: { en: "Most of the old seabed became a new desert, now called the Aralkum.", ru: "Большая часть бывшего дна стала новой пустыней, которую сейчас называют Аралкум.", uz: "Eski dengiz tubining katta qismi hozir Orolqum deb ataladigan yangi cho‘lga aylandi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e4", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "\"The disaster did not stop at the shoreline.\" What does the writer mean?",
          options: [
            "The problems also affected land and people far from the sea.",
            "The sea did not stop at the old coast but became bigger.",
            "People stopped working at the coast.",
          ], answer: 0,
          wrong: { 1: { en: "The sea became smaller, not bigger. Read what comes next: winds, salt, dust, health problems.", ru: "Море уменьшилось, а не выросло. Прочитайте дальше: ветры, соль, пыль, здоровье.", uz: "Dengiz kattalashmadi, kichraydi. Davomini o‘qing: shamollar, tuz, chang, sog‘liq." } },
          hint: { en: "Read the sentences that follow it in the same paragraph.", ru: "Прочитайте предложения после него в том же абзаце.", uz: "Shu xatboshidagi undan keyingi gaplarni o‘qing." },
          why: { en: "The next sentences explain: salt and dust travel hundreds of kilometres and damage farmland and health. The problem went beyond the sea.", ru: "Следующие предложения объясняют: соль и пыль разносятся на сотни километров и вредят земле и здоровью. Проблема вышла за пределы моря.", uz: "Keyingi gaplar tushuntiradi: tuz va chang yuzlab kilometrga tarqaladi, yerga va sog‘liqqa zarar yetkazadi. Muammo dengizdan tashqariga chiqdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e5", kind: "multi", instr: CHOOSE_ALL,
          prompt: "Which things have happened in the Small Aral since 2005?",
          options: [
            "The water level has risen.",
            "The water has become less salty.",
            "Fish have come back.",
            "It has joined the southern part of the sea again.",
            "All the old ports are busy again.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Read paragraph 4 carefully. Only choose what the text says.", ru: "Внимательно прочитайте 4-й абзац. Выбирайте только то, что сказано в тексте.", uz: "4-xatboshini diqqat bilan o‘qing. Faqat matnda aytilganini tanlang." },
          why: { en: "Since then, its water level has risen, the water has become less salty, and fish have returned. Only some fishermen are working again; nothing is said about joining the south.", ru: "С тех пор уровень воды поднялся, вода стала менее солёной, вернулась рыба. Снова работают лишь некоторые рыбаки; о соединении с югом ничего не сказано.", uz: "O‘shandan beri suv sathi ko‘tarildi, suv kamroq sho‘r bo‘ldi, baliqlar qaytdi. Faqat ba’zi baliqchilar yana ishlayapti; janub bilan qo‘shilish haqida hech narsa aytilmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e6", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "What is the main aim in Uzbekistan, according to the article?",
          options: ["To stop the desert from spreading", "To bring the whole sea back", "To build a second dam", "To grow more cotton on the seabed"], answer: 0,
          wrong: { 1: { en: "The text says the largest part will probably never come back. Look for Instead.", ru: "В тексте сказано, что большая часть, вероятно, не вернётся. Найдите Instead.", uz: "Matnda eng katta qism, ehtimol, qaytmasligi aytilgan. Instead so‘zini toping." } },
          hint: { en: "Find the word Instead in paragraph 5.", ru: "Найдите слово Instead в 5-м абзаце.", uz: "5-xatboshidan Instead so‘zini toping." },
          why: { en: "Instead, the aim is to stop the desert from spreading — for example by planting saxaul.", ru: "Instead, the aim is to stop the desert from spreading — например, сажая саксаул.", uz: "Instead, the aim is to stop the desert from spreading — masalan, saksovul ekish orqali." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e7", kind: "mc",
          instr: { en: "Choose the meaning of the word in the article.", ru: "Выберите значение слова в статье.", uz: "Maqoladagi so‘zning ma’nosini tanlang." },
          prompt: "\"Workers have planted saxaul, a tough desert bush.\" Here, tough means…",
          options: ["strong and able to live in hard conditions", "difficult to understand", "very soft and weak"], answer: 0,
          wrong: { 1: { en: "tough can mean difficult (a tough exam), but here it describes a plant in the desert.", ru: "tough может значить «трудный» (a tough exam), но здесь это описание растения в пустыне.", uz: "tough «qiyin» degani ham bo‘lishi mumkin (a tough exam), lekin bu yerda cho‘ldagi o‘simlik tasvirlangan." } },
          hint: { en: "What kind of plant can grow in a salty desert?", ru: "Какое растение может расти в солёной пустыне?", uz: "Sho‘r cho‘lda qanday o‘simlik o‘sa oladi?" },
          why: { en: "A plant that grows in a dry, salty desert must be strong: tough = able to survive hard conditions.", ru: "Растение, которое растёт в сухой солёной пустыне, должно быть выносливым: tough — способный выжить в тяжёлых условиях.", uz: "Quruq, sho‘r cho‘lda o‘sadigan o‘simlik chidamli bo‘lishi kerak: tough — og‘ir sharoitga bardosh bera oladigan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e8", kind: "match",
          instr: { en: "Match the words from the article to their meanings.", ru: "Соедините слова из статьи с их значениями.", uz: "Maqoladagi so‘zlarni ma’nolari bilan moslang." },
          pairs: [
            { en: "shrink", m: { en: "become smaller", ru: "становиться меньше", uz: "kichraymoq" } },
            { en: "irrigate", m: { en: "bring water to fields", ru: "подводить воду к полям", uz: "dalalarga suv keltirmoq" } },
            { en: "seabed", m: { en: "the bottom of the sea", ru: "дно моря", uz: "dengiz tubi" } },
            { en: "harm", m: { en: "damage", ru: "вред", uz: "zarar" } },
            { en: "long-term", m: { en: "lasting a long time", ru: "длящийся долго", uz: "uzoq davom etadigan" } },
          ],
          hint: { en: "Use the context in the article to help you.", ru: "Используйте контекст статьи.", uz: "Maqoladagi kontekstdan foydalaning." },
          why: { en: "shrink = become smaller; irrigate = water fields; seabed = sea bottom; harm = damage; long-term = lasting a long time.", ru: "shrink — уменьшаться; irrigate — орошать; seabed — дно моря; harm — вред; long-term — долгосрочный.", uz: "shrink — kichraymoq; irrigate — sug‘ormoq; seabed — dengiz tubi; harm — zarar; long-term — uzoq muddatli." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e9", kind: "fill",
          instr: { en: "Complete the sentence from the article with one word.", ru: "Дополните предложение из статьи одним словом.", uz: "Maqoladagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Its roots hold the sand in ___ and reduce dust storms.",
          answer: ["place"],
          tr: { ru: "Его корни удерживают песок на месте и уменьшают пыльные бури.", uz: "Uning ildizlari qumni joyida ushlab turadi va chang bo‘ronlarini kamaytiradi." },
          hint: { en: "hold something in ___ = stop it from moving.", ru: "hold something in ___ — не давать двигаться.", uz: "hold something in ___ — qimirlashiga yo‘l qo‘ymaslik." },
          why: { en: "hold something in place = keep it where it is.", ru: "hold something in place — удерживать на месте.", uz: "hold something in place — joyida ushlab turmoq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e10", kind: "fill",
          instr: { en: "Complete the sentence from the article with one word.", ru: "Дополните предложение из статьи одним словом.", uz: "Maqoladagi gapni bitta so‘z bilan to‘ldiring." },
          prompt: "Less and less water reached the sea, and it began to ___.",
          answer: ["shrink"],
          tr: { ru: "До моря доходило всё меньше воды, и оно начало уменьшаться.", uz: "Dengizga tobora kamroq suv yetib bordi va u qisqara boshladi." },
          hint: { en: "A verb meaning \"become smaller\".", ru: "Глагол со значением «становиться меньше».", uz: "«Kichraymoq» ma’nosidagi fe’l." },
          why: { en: "began to shrink = began to become smaller.", ru: "began to shrink — начало уменьшаться.", uz: "began to shrink — kichraya boshladi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e11", kind: "fix", instr: FIX,
          sentence: "Since 2005, the water level in the Small Aral has rose.", at: 10, answer: ["risen"],
          hint: { en: "has + past participle. rise – rose – ?", ru: "has + третья форма. rise – rose – ?", uz: "has + uchinchi shakl. rise – rose – ?" },
          why: { en: "Present perfect = has + past participle: rise – rose – risen → has risen.", ru: "Present perfect = has + третья форма: rise – rose – risen → has risen.", uz: "Present perfect = has + uchinchi shakl: rise – rose – risen → has risen." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e12", kind: "order", instr: ORDER,
          words: ["Its", "roots", "hold", "the", "sand", "in", "place."],
          tr: { ru: "Его корни удерживают песок на месте.", uz: "Uning ildizlari qumni joyida ushlab turadi." },
          hint: { en: "Subject + verb + object + in place.", ru: "Подлежащее + глагол + дополнение + in place.", uz: "Ega + fe’l + to‘ldiruvchi + in place." },
          why: { en: "Its roots (subject) hold (verb) the sand (object) in place.", ru: "Its roots (подлежащее) hold (глагол) the sand (дополнение) in place.", uz: "Its roots (ega) hold (fe’l) the sand (to‘ldiruvchi) in place." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e13", kind: "listen", instr: LISTEN,
          say: "In 2005, Kazakhstan finished a dam that keeps water in the northern part of the sea.",
          prompt: "What does the dam do?",
          options: ["It keeps water in the north of the sea.", "It takes water to the cotton fields.", "It stops dust storms in the south."], answer: 0,
          hint: { en: "Listen for keeps water.", ru: "Слушайте keeps water.", uz: "keeps water ga quloq soling." },
          why: { en: "The dam keeps water in the northern part of the sea, the Small Aral.", ru: "Плотина удерживает воду в северной части моря — Малом Арале.", uz: "To‘g‘on dengizning shimoliy qismida — Kichik Orolda suvni ushlab turadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e14", kind: "dict", instr: DICT,
          say: "Strong winds carry salt and dust hundreds of kilometres.",
          answer: ["Strong winds carry salt and dust hundreds of kilometres.", "Strong winds carry salt and dust hundreds of kilometers.", "Strong winds carry salt and dust 100s of kilometres."],
          hint: { en: "Nine words. British spelling: kilometres.", ru: "Девять слов. Британское написание: kilometres.", uz: "To‘qqizta so‘z. Britancha yozilishi: kilometres." },
          why: { en: "Strong winds carry salt and dust hundreds of kilometres.", ru: "Сильные ветры уносят соль и пыль на сотни километров.", uz: "Kuchli shamollar tuz va changni yuzlab kilometrlarga olib ketadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-article-read-e15", kind: "mc",
          instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
          prompt: "How does the writer feel about the future of the region?",
          options: [
            "Hopeful, but realistic: some harm can be repaired, but not all of it.",
            "Completely negative: nothing can be done.",
            "Very excited: the sea will soon be as big as before.",
          ], answer: 0,
          hint: { en: "Look at the words some hope, probably never and some of the harm.", ru: "Обратите внимание на some hope, probably never и some of the harm.", uz: "some hope, probably never va some of the harm so‘zlariga qarang." },
          why: { en: "The writer sees some hope (the Small Aral, saxaul) but says the largest part will probably never come back and only some of the harm can be repaired.", ru: "Автор видит надежду (Малый Арал, саксаул), но говорит, что большая часть, вероятно, не вернётся и исправить можно лишь часть вреда.", uz: "Muallif umid ko‘radi (Kichik Orol, saksovul), lekin eng katta qism, ehtimol, qaytmasligini va zararning faqat bir qismini tuzatish mumkinligini aytadi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat this short summary of the article. Then try to say it again without reading.",
          ru: "Послушайте и повторите краткий пересказ статьи. Затем попробуйте сказать его снова, не глядя в текст.",
          uz: "Maqolaning qisqacha mazmunini tinglang va takrorlang. Keyin uni matnga qaramasdan yana aytib ko‘ring.",
        },
        lines: [
          { voice: "f", text: "The Aral Sea used to be one of the largest lakes in the world.", tr: { ru: "Аральское море когда-то было одним из крупнейших озёр в мире.", uz: "Orol dengizi bir paytlar dunyodagi eng katta ko‘llardan biri edi." } },
          { voice: "m", text: "Its rivers were used to irrigate cotton, so the sea began to shrink.", tr: { ru: "Воду его рек использовали для орошения хлопка, поэтому море начало мелеть.", uz: "Uning daryolari paxtani sug‘orish uchun ishlatildi, shuning uchun dengiz qisqara boshladi." } },
          { voice: "f", text: "Salt and dust from the dry seabed now harm people and farmland.", tr: { ru: "Соль и пыль с высохшего дна теперь вредят людям и земле.", uz: "Qurigan dengiz tubidagi tuz va chang endi odamlarga va ekin yerlariga zarar yetkazmoqda." } },
          { voice: "m", text: "However, a dam has helped the Small Aral, and fish have returned.", tr: { ru: "Однако плотина помогла Малому Аралу, и рыба вернулась.", uz: "Biroq to‘g‘on Kichik Orolga yordam berdi va baliqlar qaytdi." } },
          { voice: "f", text: "In Uzbekistan, people are planting saxaul to stop the desert from spreading.", tr: { ru: "В Узбекистане сажают саксаул, чтобы остановить наступление пустыни.", uz: "O‘zbekistonda cho‘lning kengayishini to‘xtatish uchun saksovul ekilmoqda." } },
        ],
      },
      {
        t: "write", min: 120,
        prompt: {
          en: "A friend from another country asks you about the Aral Sea. Write an email (at least 120 words) summarising the article in your own words: what happened, why, what the effects are, and what is being done now. End with your own opinion.",
          ru: "Друг из другой страны спрашивает вас об Аральском море. Напишите письмо (не меньше 120 слов) с пересказом статьи своими словами: что случилось, почему, какие последствия и что делается сейчас. В конце выскажите своё мнение.",
          uz: "Boshqa mamlakatdagi do‘stingiz sizdan Orol dengizi haqida so‘rayapti. Maqolani o‘z so‘zlaringiz bilan qisqacha bayon qilib, xat yozing (kamida 120 so‘z): nima bo‘ldi, nima uchun, qanday oqibatlar bor va hozir nima qilinmoqda. Oxirida o‘z fikringizni bildiring.",
        },
        tips: [
          { en: "Don't copy whole sentences: change the words (began to shrink → became smaller and smaller).", ru: "Не копируйте целые предложения: меняйте слова (began to shrink → became smaller and smaller).", uz: "Butun gaplarni ko‘chirmang: so‘zlarni o‘zgartiring (began to shrink → became smaller and smaller)." },
          { en: "Follow the article's plan: problem → causes → effects → However, … → your opinion.", ru: "Следуйте плану статьи: проблема → причины → последствия → However, … → ваше мнение.", uz: "Maqola rejasiga amal qiling: muammo → sabablar → oqibatlar → However, … → sizning fikringiz." },
          { en: "Use the present perfect for changes up to now: the water level has risen, fish have returned.", ru: "Используйте present perfect для изменений до настоящего момента: the water level has risen, fish have returned.", uz: "Hozirgacha bo‘lgan o‘zgarishlar uchun present perfect ishlating: the water level has risen, fish have returned." },
        ],
        model: "Hi Sara,\n\nYou asked me about the Aral Sea, so here is a short summary of an article I read. Sixty years ago, it was a huge lake with busy fishing ports. From the 1960s, people took too much water from the Amu Darya and the Syr Darya to grow cotton, so the sea became smaller and smaller. Most of the old seabed is now a desert called the Aralkum. Strong winds carry salt and dust from it, which damages farmland and people's health. The local climate has become more extreme too.\n\nHowever, there is some good news. A dam in Kazakhstan has saved the northern part, and fish have come back there. In Uzbekistan, workers are planting saxaul bushes to stop the desert from spreading.\n\nIn my opinion, the story is a warning for all of us: we must use water much more carefully.\n\nBest wishes,\nAziz",
        modelTr: {
          ru: "Привет, Сара!\n\nТы спрашивала меня об Аральском море, вот краткий пересказ статьи, которую я прочитал. Шестьдесят лет назад это было огромное озеро с оживлёнными рыболовными портами. С 1960-х годов люди забирали слишком много воды из Амударьи и Сырдарьи для выращивания хлопка, поэтому море становилось всё меньше и меньше. Большая часть бывшего дна теперь — пустыня под названием Аралкум. Сильные ветры поднимают оттуда соль и пыль, которые вредят земле и здоровью людей. Местный климат тоже стал более суровым.\n\nОднако есть и хорошие новости. Плотина в Казахстане спасла северную часть, и туда вернулась рыба. В Узбекистане сажают кусты саксаула, чтобы остановить наступление пустыни.\n\nПо-моему, эта история — предупреждение для всех нас: мы должны гораздо бережнее использовать воду.\n\nВсего доброго,\nАзиз",
          uz: "Salom, Sara!\n\nSen mendan Orol dengizi haqida so‘ragan eding, shuning uchun o‘qigan maqolamning qisqacha mazmunini yozyapman. Oltmish yil oldin u gavjum baliqchilik portlari bo‘lgan ulkan ko‘l edi. 1960-yillardan boshlab odamlar paxta yetishtirish uchun Amudaryo va Sirdaryodan juda ko‘p suv olishdi, shuning uchun dengiz tobora kichrayib bordi. Eski dengiz tubining katta qismi hozir Orolqum deb ataladigan cho‘l. Kuchli shamollar u yerdan tuz va changni olib ketadi, bu esa ekin yerlariga va odamlar sog‘lig‘iga zarar yetkazadi. Mahalliy iqlim ham keskinroq bo‘lib qoldi.\n\nBiroq yaxshi xabarlar ham bor. Qozog‘istondagi to‘g‘on shimoliy qismni saqlab qoldi va u yerga baliqlar qaytdi. O‘zbekistonda esa cho‘lning kengayishini to‘xtatish uchun saksovul butalari ekilmoqda.\n\nMenimcha, bu voqea barchamiz uchun ogohlantirish: suvdan ancha ehtiyotkorlik bilan foydalanishimiz kerak.\n\nEng yaxshi tilaklar bilan,\nAziz",
        },
      },
    ],
    quiz: [
      {
        id: "b1-article-read-q1", kind: "mc",
        instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
        prompt: "Which two rivers fed the Aral Sea?",
        options: ["The Amu Darya and the Syr Darya", "The Volga and the Ural", "The Zarafshan and the Chirchik"], answer: 0,
        hint: { en: "Scan paragraph 2 for river names.", ru: "Найдите названия рек во 2-м абзаце.", uz: "2-xatboshidan daryo nomlarini qidiring." },
        why: { en: "The two rivers that fed the sea were the Amu Darya and the Syr Darya.", ru: "Море питали две реки — Амударья и Сырдарья.", uz: "Dengizni Amudaryo va Sirdaryo suv bilan ta’minlagan." },
      },
      {
        id: "b1-article-read-q2", kind: "mc", instr: CHOOSE,
        prompt: "Which linking word introduces good news after bad news?",
        options: ["However", "As a result", "Because", "First"], answer: 0,
        hint: { en: "Paragraph 4 starts with it.", ru: "С него начинается 4-й абзац.", uz: "4-xatbosh shu so‘z bilan boshlanadi." },
        why: { en: "However shows a change of direction: \"However, there is some hope.\"", ru: "However показывает поворот: \"However, there is some hope.\"", uz: "However yo‘nalish o‘zgarishini bildiradi: \"However, there is some hope.\"" },
      },
      {
        id: "b1-article-read-q3", kind: "fill",
        instr: { en: "Complete the sentence with one word.", ru: "Дополните предложение одним словом.", uz: "Gapni bitta so‘z bilan to‘ldiring." },
        prompt: "Farmers took water from the rivers to ___ their cotton fields.",
        answer: ["irrigate", "water"],
        tr: { ru: "Фермеры брали воду из рек, чтобы орошать хлопковые поля.", uz: "Fermerlar paxta dalalarini sug‘orish uchun daryolardan suv olishdi." },
        hint: { en: "A verb: bring water to fields.", ru: "Глагол: подводить воду к полям.", uz: "Fe’l: dalalarga suv keltirmoq." },
        why: { en: "irrigate = bring water to land so crops can grow.", ru: "irrigate — орошать землю, чтобы росли растения.", uz: "irrigate — ekinlar o‘sishi uchun yerni sug‘ormoq." },
      },
      {
        id: "b1-article-read-q4", kind: "fix", instr: FIX,
        sentence: "Most of the old seabed has became a desert.", at: 6, answer: ["become"],
        hint: { en: "has + past participle: become – became – ?", ru: "has + третья форма: become – became – ?", uz: "has + uchinchi shakl: become – became – ?" },
        why: { en: "become – became – become. Present perfect: has become.", ru: "become – became – become. Present perfect: has become.", uz: "become – became – become. Present perfect: has become." },
      },
      {
        id: "b1-article-read-q5", kind: "mc",
        instr: { en: "Choose the best answer about the article.", ru: "Выберите лучший ответ о статье.", uz: "Maqola haqidagi eng to‘g‘ri javobni tanlang." },
        prompt: "Why are workers planting saxaul on the dry seabed?",
        options: ["Its roots hold the sand and reduce dust storms.", "People eat its fruit.", "It brings the water back."], answer: 0,
        hint: { en: "Read paragraph 5.", ru: "Прочитайте 5-й абзац.", uz: "5-xatboshini o‘qing." },
        why: { en: "Its roots hold the sand in place and reduce dust storms.", ru: "Его корни удерживают песок и уменьшают пыльные бури.", uz: "Uning ildizlari qumni ushlab turadi va chang bo‘ronlarini kamaytiradi." },
      },
    ],
  },
  {
    id: "b1-graphs", level: "b1", unit: "b1-u14", title: "Describing simple graphs",
    mins: 15, skills: ["writing", "vocabulary", "speaking"],
    goal: {
      en: "You will be able to describe the changes in a simple graph or table: say what went up, went down or stayed the same, how fast it changed, and by how much.",
      ru: "Вы научитесь описывать изменения на простом графике или в таблице: что выросло, снизилось или осталось прежним, насколько быстро и на сколько изменилось.",
      uz: "Siz oddiy grafik yoki jadvaldagi o‘zgarishlarni tasvirlashni o‘rganasiz: nima oshgani, kamaygani yoki o‘zgarmay qolganini, qanchalik tez va qancha o‘zgarganini aytish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Verbs of change", ru: "Глаголы изменения", uz: "O‘zgarish fe’llari" },
        body: {
          en: "To describe a graph, you need verbs for three movements. Up: rise, increase, go up. Down: fall, decrease, drop, go down. No change: stay the same, remain stable. For the highest point, use peak (at) or reach a peak; to talk about the level at the end of a movement, use reach: The number reached 500. Many of these verbs are irregular, so learn the forms: rise – rose – risen, fall – fell – fallen, go up – went up – gone up.",
          ru: "Для описания графика нужны глаголы трёх видов движения. Вверх: rise, increase, go up. Вниз: fall, decrease, drop, go down. Без изменений: stay the same, remain stable. Для самой высокой точки — peak (at) или reach a peak; для уровня, которого что-то достигло, — reach: The number reached 500. Многие из этих глаголов неправильные, выучите формы: rise – rose – risen, fall – fell – fallen, go up – went up – gone up.",
          uz: "Grafikni tasvirlash uchun uch xil harakat fe’llari kerak. Yuqoriga: rise, increase, go up. Pastga: fall, decrease, drop, go down. O‘zgarishsiz: stay the same, remain stable. Eng yuqori nuqta uchun peak (at) yoki reach a peak; biror narsa yetib borgan daraja uchun reach: The number reached 500. Bu fe’llarning ko‘pi noto‘g‘ri fe’llar, shakllarini yodlang: rise – rose – risen, fall – fell – fallen, go up – went up – gone up.",
        },
        rules: [
          {
            en: "rise or raise? Things rise by themselves (no object): Prices rose. You raise something (with an object): The shop raised its prices. In graphs, you almost always need rise.",
            ru: "rise или raise? rise — само поднимается (без дополнения): Prices rose. raise — поднимать что-то (с дополнением): The shop raised its prices. В описании графиков почти всегда нужен rise.",
            uz: "rise yoki raise? rise — o‘zi ko‘tariladi (to‘ldiruvchisiz): Prices rose. raise — biror narsani ko‘tarmoq (to‘ldiruvchi bilan): The shop raised its prices. Grafiklarda deyarli har doim rise kerak.",
          },
          {
            en: "Stress changes in increase and decrease: as verbs the stress is on the second syllable (to in-CREASE), as nouns on the first (an IN-crease).",
            ru: "В increase и decrease меняется ударение: у глагола — на второй слог (to in-CREASE), у существительного — на первый (an IN-crease).",
            uz: "increase va decrease da urg‘u o‘zgaradi: fe’lda ikkinchi bo‘g‘inga (to in-CREASE), otda birinchi bo‘g‘inga (an IN-crease) tushadi.",
          },
          {
            en: "Tense: past simple for a finished period (In 2020, sales fell). Present perfect for a change up to now, with since or for (Sales have risen since 2020).",
            ru: "Время: past simple для завершённого периода (In 2020, sales fell). Present perfect — для изменения до настоящего момента, с since или for (Sales have risen since 2020).",
            uz: "Zamon: tugagan davr uchun past simple (In 2020, sales fell). Hozirgacha davom etgan o‘zgarish uchun since yoki for bilan present perfect (Sales have risen since 2020).",
          },
        ],
        pattern: "↑ rise / increase / go up · ↓ fall / decrease / drop / go down · → stay the same · ▲ peak at",
      },
      {
        t: "explain",
        head: { en: "How fast? How much? Adverbs and nouns", ru: "Как быстро? Насколько? Наречия и существительные", uz: "Qanchalik tez? Qancha? Ravishlar va otlar" },
        body: {
          en: "Add an adverb after the verb to show the size or speed of the change: sharply (a lot and quickly), slightly (a little), steadily (at the same speed), gradually (slowly, over a long time). You can say the same thing with an adjective + noun: Sales rose sharply = There was a sharp rise in sales. Using both forms makes your description less repetitive.",
          ru: "Добавьте наречие после глагола, чтобы показать размер или скорость изменения: sharply (резко и сильно), slightly (немного), steadily (равномерно), gradually (постепенно, медленно). То же можно сказать прилагательным + существительным: Sales rose sharply = There was a sharp rise in sales. Чередуйте обе формы, чтобы текст не был однообразным.",
          uz: "O‘zgarish hajmi yoki tezligini ko‘rsatish uchun fe’ldan keyin ravish qo‘shing: sharply (keskin va ko‘p), slightly (biroz), steadily (bir maromda), gradually (asta-sekin, uzoq vaqt davomida). Xuddi shu narsani sifat + ot bilan ham aytish mumkin: Sales rose sharply = There was a sharp rise in sales. Matn bir xil bo‘lmasligi uchun ikkala shakldan foydalaning.",
        },
        rules: [
          {
            en: "verb + adverb: rose sharply, fell slightly, increased steadily, decreased gradually. adjective + noun: a sharp rise, a slight fall, a steady increase, a gradual decrease.",
            ru: "глагол + наречие: rose sharply, fell slightly, increased steadily, decreased gradually. прилагательное + существительное: a sharp rise, a slight fall, a steady increase, a gradual decrease.",
            uz: "fe’l + ravish: rose sharply, fell slightly, increased steadily, decreased gradually. sifat + ot: a sharp rise, a slight fall, a steady increase, a gradual decrease.",
          },
          {
            en: "Nouns: rise, increase, fall, decrease, drop, peak. Use a/an and in + the thing that changes: a drop in temperature, an increase in emissions.",
            ru: "Существительные: rise, increase, fall, decrease, drop, peak. Используйте a/an и in + то, что меняется: a drop in temperature, an increase in emissions.",
            uz: "Otlar: rise, increase, fall, decrease, drop, peak. a/an va in + o‘zgaradigan narsa ishlating: a drop in temperature, an increase in emissions.",
          },
        ],
        pattern: "verb + adverb (rose sharply) = there was + a/an + adjective + noun + in … (a sharp rise in sales)",
      },
      {
        t: "explain",
        head: { en: "Numbers and prepositions", ru: "Числа и предлоги", uz: "Raqamlar va predloglar" },
        body: {
          en: "Small words carry the numbers. from … to … gives the start and the end: It rose from 100 to 150. by gives the size of the change: It rose by 50. at gives a level, especially the top: It peaked at 240. of comes after a noun with the amount: a rise of 50. in comes after a noun with the thing that changed: a rise in visitors. Use the number of + plural nouns (the number of cars) and the amount of + uncountable nouns (the amount of paper).",
          ru: "Маленькие слова несут числа. from … to … — начало и конец: It rose from 100 to 150. by — величина изменения: It rose by 50 (на 50). at — уровень, особенно пик: It peaked at 240. of — после существительного с величиной: a rise of 50. in — после существительного с тем, что изменилось: a rise in visitors. the number of + исчисляемые во мн. ч. (the number of cars), the amount of + неисчисляемые (the amount of paper).",
          uz: "Raqamlarni kichik so‘zlar olib yuradi. from … to … — boshlanish va oxir: It rose from 100 to 150. by — o‘zgarish miqdori: It rose by 50 (50 ga). at — daraja, ayniqsa eng yuqori nuqta: It peaked at 240. of — miqdor bilan otdan keyin: a rise of 50. in — o‘zgargan narsa bilan otdan keyin: a rise in visitors. the number of + ko‘plikdagi sanaladigan otlar (the number of cars), the amount of + sanalmaydigan otlar (the amount of paper).",
        },
        rules: [
          {
            en: "Russian на / Uzbek -ga for the size of a change = by in English: It increased by 20 per cent (not \"on 20 per cent\").",
            ru: "Русское «на» для величины изменения = by: It increased by 20 per cent (не \"on 20 per cent\").",
            uz: "O‘zgarish miqdoridagi o‘zbekcha -ga = by: It increased by 20 per cent (\"on 20 per cent\" emas).",
          },
          {
            en: "the number of + plural noun takes a singular verb: The number of tourists has increased.",
            ru: "the number of + существительное во мн. ч. требует глагола в ед. ч.: The number of tourists has increased.",
            uz: "the number of + ko‘plikdagi ot birlikdagi fe’l talab qiladi: The number of tourists has increased.",
          },
          {
            en: "Start with an overview sentence: The table shows… / The graph shows how… changed between … and …. End with Overall, … to give the main trend.",
            ru: "Начните с общего предложения: The table shows… / The graph shows how… changed between … and …. Закончите фразой Overall, … с главной тенденцией.",
            uz: "Umumiy gap bilan boshlang: The table shows… / The graph shows how… changed between … and …. Asosiy tendensiyani aytish uchun Overall, … bilan tugating.",
          },
        ],
        pattern: "from 120 to 150 · by 30 · peaked at 240 · a rise of 30 · a rise in recycling",
      },
      {
        t: "reading",
        title: "A table and its description",
        text: "Paper collected for recycling at School No. 21, Tashkent (kilograms per month)\n\nSeptember — 120\nOctober — 150\nNovember — 240\nDecember — 240\nJanuary — 200\nFebruary — 90\nMarch — 160\n\nThe table shows how much paper students at School No. 21 collected for recycling each month from September to March. In September, the school collected 120 kilograms. The amount rose slightly to 150 kilograms in October, and then it increased sharply to 240 kilograms in November, when the school started a recycling competition between classes. It stayed the same in December. After the winter holidays, the figure fell slightly to 200 kilograms. In February, there was a sharp drop of 110 kilograms, to only 90, because the competition had finished. However, in March the amount went up again to 160 kilograms. Overall, the amount of paper changed a lot during the year, and it peaked at 240 kilograms in November and December.",
        tr: {
          ru: "Бумага, собранная на переработку в школе № 21, Ташкент (килограммов в месяц)\n\nСентябрь — 120\nОктябрь — 150\nНоябрь — 240\nДекабрь — 240\nЯнварь — 200\nФевраль — 90\nМарт — 160\n\nВ таблице показано, сколько бумаги ученики школы № 21 собирали на переработку каждый месяц с сентября по март. В сентябре школа собрала 120 килограммов. В октябре количество немного выросло до 150 килограммов, а в ноябре резко увеличилось до 240 килограммов, когда в школе начался конкурс по переработке между классами. В декабре оно не изменилось. После зимних каникул показатель немного снизился до 200 килограммов. В феврале произошло резкое падение на 110 килограммов — всего до 90, потому что конкурс закончился. Однако в марте количество снова выросло до 160 килограммов. В целом количество бумаги в течение года сильно менялось, а пик — 240 килограммов — пришёлся на ноябрь и декабрь.",
          uz: "Toshkentdagi 21-maktabda qayta ishlash uchun yig‘ilgan qog‘oz (oyiga kilogramm)\n\nSentabr — 120\nOktabr — 150\nNoyabr — 240\nDekabr — 240\nYanvar — 200\nFevral — 90\nMart — 160\n\nJadvalda 21-maktab o‘quvchilari sentabrdan martgacha har oy qayta ishlash uchun qancha qog‘oz yig‘gani ko‘rsatilgan. Sentabrda maktab 120 kilogramm yig‘di. Oktabrda miqdor biroz oshib, 150 kilogrammga yetdi, noyabrda esa maktabda sinflar o‘rtasida qayta ishlash musobaqasi boshlanganda keskin oshib, 240 kilogrammga chiqdi. Dekabrda u o‘zgarmadi. Qishki ta’tildan keyin ko‘rsatkich biroz kamayib, 200 kilogramm bo‘ldi. Fevralda musobaqa tugagani uchun 110 kilogrammga keskin tushib, atigi 90 kilogrammga kamaydi. Biroq martda miqdor yana 160 kilogrammgacha oshdi. Umuman olganda, qog‘oz miqdori yil davomida ko‘p o‘zgardi va noyabr hamda dekabrda eng yuqori nuqtaga — 240 kilogrammga yetdi.",
        },
        note: {
          en: "Look at the plan: overview (The table shows…) → the changes in order, with numbers and reasons → Overall, … Notice how the writer mixes verbs (rose, increased, fell, went up) and nouns (a sharp drop).",
          ru: "Обратите внимание на план: общее предложение (The table shows…) → изменения по порядку с числами и причинами → Overall, … Автор чередует глаголы (rose, increased, fell, went up) и существительные (a sharp drop).",
          uz: "Rejaga e’tibor bering: umumiy gap (The table shows…) → o‘zgarishlar tartib bilan, raqamlar va sabablar bilan → Overall, … Muallif fe’llarni (rose, increased, fell, went up) va otlarni (a sharp drop) almashtirib ishlatadi.",
        },
      },
      {
        t: "examples",
        items: [
          { en: "The number of tourists in Samarkand rose sharply last year.", hl: "rose sharply", tr: { ru: "Количество туристов в Самарканде в прошлом году резко выросло.", uz: "O‘tgan yili Samarqanddagi sayyohlar soni keskin oshdi." } },
          { en: "Electricity prices increased slightly in January.", hl: "increased slightly", tr: { ru: "В январе цены на электричество немного выросли.", uz: "Yanvarda elektr energiyasi narxi biroz oshdi." } },
          { en: "Car sales fell from 5,000 to 3,000.", hl: "fell from 5,000 to 3,000", tr: { ru: "Продажи машин упали с 5000 до 3000.", uz: "Mashina sotuvi 5000 tadan 3000 taga tushdi." } },
          { en: "The temperature dropped by ten degrees overnight.", hl: "dropped by ten degrees", tr: { ru: "За ночь температура упала на десять градусов.", uz: "Bir kechada harorat o‘n darajaga tushdi." }, note: { en: "by = the size of the change (Russian на, Uzbek -ga).", ru: "by — величина изменения (русское «на»).", uz: "by — o‘zgarish miqdori (o‘zbekcha -ga)." } },
          { en: "The number of club members stayed the same in March and April.", hl: "stayed the same", tr: { ru: "В марте и апреле количество членов клуба не изменилось.", uz: "Mart va aprelda klub a’zolari soni o‘zgarmadi." } },
          { en: "Visitor numbers peaked at 12,000 in August.", hl: "peaked at 12,000", tr: { ru: "Число посетителей достигло пика — 12 000 — в августе.", uz: "Tashrif buyuruvchilar soni avgustda eng yuqori nuqtaga — 12 000 ga yetdi." } },
          { en: "In our region, solar power reached 15 per cent of all electricity last year.", hl: "reached 15 per cent", tr: { ru: "В прошлом году в нашем регионе солнечная энергия достигла 15 процентов всей электроэнергии.", uz: "O‘tgan yili viloyatimizda quyosh energiyasi barcha elektr energiyasining 15 foiziga yetdi." } },
          { en: "There was a sharp rise in water use in July.", hl: "a sharp rise in", tr: { ru: "В июле произошёл резкий рост потребления воды.", uz: "Iyulda suv iste’molida keskin o‘sish bo‘ldi." } },
          { en: "The graph shows a gradual decrease in plastic waste.", hl: "a gradual decrease in", tr: { ru: "График показывает постепенное уменьшение пластиковых отходов.", uz: "Grafik plastik chiqindilarning asta-sekin kamayishini ko‘rsatadi." } },
          { en: "Emissions have fallen steadily since 2015.", hl: "have fallen steadily", tr: { ru: "С 2015 года выбросы стабильно снижаются.", uz: "2015-yildan beri chiqindi gazlar bir maromda kamaymoqda." }, note: { en: "since + start → present perfect: the change continues up to now.", ru: "since + начало → present perfect: изменение продолжается до сих пор.", uz: "since + boshlanish → present perfect: o‘zgarish hozirgacha davom etmoqda." } },
          { en: "After a fall in February, the figure went up again in March.", hl: "went up again", tr: { ru: "После падения в феврале показатель в марте снова вырос.", uz: "Fevraldagi pasayishdan keyin martda ko‘rsatkich yana oshdi." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "rise", ipa: "/raɪz/", pos: "verb / noun", def: { en: "to go up (rise – rose – risen); a movement up", ru: "подниматься, расти (rise – rose – risen); рост", uz: "ko‘tarilmoq, oshmoq (rise – rose – risen); o‘sish" }, tr: { ru: "расти; рост", uz: "oshmoq; o‘sish" }, ex: "The price of bread rose last month.", exTr: { ru: "В прошлом месяце цена на хлеб выросла.", uz: "O‘tgan oy non narxi oshdi." } },
          { w: "increase", ipa: "/ɪnˈkriːs/", pos: "verb / noun", def: { en: "to become larger in number or amount; noun: an IN-crease", ru: "увеличиваться в числе или количестве; существительное: an IN-crease", uz: "son yoki miqdorda ko‘paymoq; ot: an IN-crease" }, tr: { ru: "увеличиваться; увеличение", uz: "ko‘paymoq; o‘sish" }, ex: "The number of electric cars has increased.", exTr: { ru: "Количество электромобилей увеличилось.", uz: "Elektromobillar soni ko‘paydi." } },
          { w: "fall", ipa: "/fɔːl/", pos: "verb / noun", def: { en: "to go down (fall – fell – fallen); a movement down", ru: "падать, снижаться (fall – fell – fallen); падение", uz: "tushmoq, kamaymoq (fall – fell – fallen); pasayish" }, tr: { ru: "падать; падение", uz: "tushmoq; pasayish" }, ex: "Sales fell in the winter.", exTr: { ru: "Зимой продажи упали.", uz: "Qishda sotuv kamaydi." } },
          { w: "decrease", ipa: "/dɪˈkriːs/", pos: "verb / noun", def: { en: "to become smaller in number or amount; noun: a DE-crease", ru: "уменьшаться в числе или количестве; существительное: a DE-crease", uz: "son yoki miqdorda kamaymoq; ot: a DE-crease" }, tr: { ru: "уменьшаться; уменьшение", uz: "kamaymoq; kamayish" }, ex: "Plastic waste decreased after the ban.", exTr: { ru: "После запрета пластиковых отходов стало меньше.", uz: "Taqiqdan keyin plastik chiqindilar kamaydi." } },
          { w: "drop", ipa: "/drɒp/", pos: "verb / noun", def: { en: "to fall, often suddenly; a sudden fall", ru: "падать, часто внезапно; резкое падение", uz: "tushmoq, ko‘pincha to‘satdan; to‘satdan pasayish" }, tr: { ru: "падать; падение", uz: "tushmoq; pasayish" }, ex: "The temperature dropped to minus five.", exTr: { ru: "Температура упала до минус пяти.", uz: "Harorat minus beshgacha tushdi." } },
          { w: "stay the same", ipa: "/ˌsteɪ ðə ˈseɪm/", pos: "phrase", def: { en: "not change", ru: "не меняться", uz: "o‘zgarmaslik" }, tr: { ru: "оставаться прежним", uz: "o‘zgarmay qolmoq" }, ex: "The number of students stayed the same.", exTr: { ru: "Количество учеников осталось прежним.", uz: "O‘quvchilar soni o‘zgarmadi." } },
          { w: "peak", ipa: "/piːk/", pos: "verb / noun", def: { en: "to reach the highest point; the highest point", ru: "достигать наивысшей точки; пик", uz: "eng yuqori nuqtaga yetmoq; cho‘qqi" }, tr: { ru: "достигать пика; пик", uz: "cho‘qqiga yetmoq; cho‘qqi" }, ex: "Electricity use peaks in July.", exTr: { ru: "Потребление электричества достигает пика в июле.", uz: "Elektr iste’moli iyulda eng yuqori nuqtaga yetadi." } },
          { w: "reach", ipa: "/riːtʃ/", pos: "verb", def: { en: "to arrive at a certain level or number", ru: "достигать определённого уровня или числа", uz: "ma’lum darajaga yoki songa yetmoq" }, tr: { ru: "достигать", uz: "yetmoq" }, ex: "The temperature reached 45 degrees.", exTr: { ru: "Температура достигла 45 градусов.", uz: "Harorat 45 darajaga yetdi." } },
          { w: "sharply", ipa: "/ˈʃɑːp.li/", pos: "adverb", def: { en: "suddenly and by a large amount", ru: "резко и сильно", uz: "to‘satdan va katta miqdorda" }, tr: { ru: "резко", uz: "keskin" }, ex: "Prices rose sharply after the holiday.", exTr: { ru: "После праздника цены резко выросли.", uz: "Bayramdan keyin narxlar keskin oshdi." } },
          { w: "slightly", ipa: "/ˈslaɪt.li/", pos: "adverb", def: { en: "a little", ru: "немного, слегка", uz: "biroz, ozgina" }, tr: { ru: "слегка", uz: "biroz" }, ex: "The number of visitors fell slightly.", exTr: { ru: "Число посетителей немного снизилось.", uz: "Tashrif buyuruvchilar soni biroz kamaydi." } },
          { w: "steadily", ipa: "/ˈsted.əl.i/", pos: "adverb", def: { en: "at an even, regular speed", ru: "равномерно, стабильно", uz: "bir maromda, barqaror" }, tr: { ru: "стабильно", uz: "bir maromda" }, ex: "Our sales have grown steadily for five years.", exTr: { ru: "Наши продажи стабильно растут пять лет.", uz: "Sotuvimiz besh yildan beri bir maromda o‘smoqda." } },
          { w: "gradually", ipa: "/ˈɡrædʒ.u.ə.li/", pos: "adverb", def: { en: "slowly, over a long period", ru: "постепенно, медленно", uz: "asta-sekin, uzoq vaqt davomida" }, tr: { ru: "постепенно", uz: "asta-sekin" }, ex: "The lake is gradually getting smaller.", exTr: { ru: "Озеро постепенно уменьшается.", uz: "Ko‘l asta-sekin kichrayib bormoqda." } },
          { w: "figure", ipa: "/ˈfɪɡ.ə/", pos: "noun", def: { en: "a number, especially in official information", ru: "число, показатель (особенно в официальных данных)", uz: "raqam, ko‘rsatkich (ayniqsa rasmiy ma’lumotlarda)" }, tr: { ru: "показатель, цифра", uz: "ko‘rsatkich, raqam" }, ex: "The figure for March was higher than for February.", exTr: { ru: "Показатель за март был выше, чем за февраль.", uz: "Mart ko‘rsatkichi fevralnikidan yuqori edi." } },
          { w: "overall", ipa: "/ˌəʊ.vərˈɔːl/", pos: "adverb", def: { en: "in general, looking at the whole picture", ru: "в целом, если смотреть на всю картину", uz: "umuman olganda, butun manzaraga qaraganda" }, tr: { ru: "в целом", uz: "umuman olganda" }, ex: "Overall, the number of visitors increased.", exTr: { ru: "В целом число посетителей выросло.", uz: "Umuman olganda, tashrif buyuruvchilar soni oshdi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          { wrong: "The number of visitors raised sharply.", right: "The number of visitors rose sharply.", why: { en: "rise (rose, risen) has no object. raise needs an object: They raised prices.", ru: "rise (rose, risen) — без дополнения. raise требует дополнения: They raised prices.", uz: "rise (rose, risen) to‘ldiruvchisiz. raise to‘ldiruvchi talab qiladi: They raised prices." } },
          { wrong: "Sales increased on 20 per cent.", right: "Sales increased by 20 per cent.", why: { en: "The size of the change takes by, not on (don't translate на / -ga as on).", ru: "Величина изменения — с by, а не on (не переводите «на» как on).", uz: "O‘zgarish miqdori by bilan, on emas (-ga ni on deb tarjima qilmang)." } },
          { wrong: "There was a sharp increase of sales.", right: "There was a sharp increase in sales.", why: { en: "noun + in + the thing that changes (an increase in sales). Use of only with the amount (an increase of 20 per cent).", ru: "существительное + in + то, что меняется (an increase in sales). of — только с величиной (an increase of 20 per cent).", uz: "ot + in + o‘zgaradigan narsa (an increase in sales). of faqat miqdor bilan (an increase of 20 per cent)." } },
          { wrong: "The number of cars have grown.", right: "The number of cars has grown.", why: { en: "The subject is the number (singular), so the verb is has.", ru: "Подлежащее — the number (ед. ч.), поэтому глагол has.", uz: "Ega — the number (birlik), shuning uchun fe’l has." } },
          { wrong: "Prices falled in May.", right: "Prices fell in May.", why: { en: "fall is irregular: fall – fell – fallen.", ru: "fall — неправильный глагол: fall – fell – fallen.", uz: "fall — noto‘g‘ri fe’l: fall – fell – fallen." } },
          { wrong: "The amount of tourists increased.", right: "The number of tourists increased.", why: { en: "Tourists can be counted → the number of. Use the amount of with uncountable nouns: the amount of water.", ru: "Туристов можно посчитать → the number of. the amount of — с неисчисляемыми: the amount of water.", uz: "Sayyohlarni sanash mumkin → the number of. the amount of sanalmaydigan otlar bilan: the amount of water." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e1", kind: "match",
          instr: { en: "Match the expressions to their meanings.", ru: "Соедините выражения с их значениями.", uz: "Iboralarni ma’nolari bilan moslang." },
          pairs: [
            { en: "go up", m: { en: "rise", ru: "расти", uz: "oshmoq" } },
            { en: "go down", m: { en: "fall", ru: "снижаться", uz: "kamaymoq" } },
            { en: "stay the same", m: { en: "not change", ru: "не меняться", uz: "o‘zgarmaslik" } },
            { en: "peak", m: { en: "reach the highest point", ru: "достигать наивысшей точки", uz: "eng yuqori nuqtaga yetmoq" } },
            { en: "gradually", m: { en: "slowly, over a long time", ru: "медленно, в течение долгого времени", uz: "sekin, uzoq vaqt davomida" } },
          ],
          hint: { en: "Think of an arrow: ↑, ↓, →, ▲.", ru: "Представьте стрелку: ↑, ↓, →, ▲.", uz: "Strelkani tasavvur qiling: ↑, ↓, →, ▲." },
          why: { en: "go up = rise; go down = fall; stay the same = not change; peak = the highest point; gradually = slowly.", ru: "go up — расти; go down — снижаться; stay the same — не меняться; peak — пик; gradually — постепенно.", uz: "go up — oshmoq; go down — kamaymoq; stay the same — o‘zgarmaslik; peak — cho‘qqi; gradually — asta-sekin." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e2", kind: "mc", instr: CHOOSE,
          prompt: "Sales ___ sharply from 200 to 500.",
          options: ["rose", "raised", "rised"], answer: 0,
          wrong: {
            1: { en: "raise needs an object (raise prices). Here nothing follows the verb, so use rise → rose.", ru: "raise требует дополнения (raise prices). Здесь дополнения нет — нужен rise → rose.", uz: "raise to‘ldiruvchi talab qiladi (raise prices). Bu yerda to‘ldiruvchi yo‘q — rise → rose kerak." },
            2: { en: "rise is irregular: rise – rose – risen.", ru: "rise — неправильный: rise – rose – risen.", uz: "rise noto‘g‘ri fe’l: rise – rose – risen." },
          },
          hint: { en: "Irregular verb with no object.", ru: "Неправильный глагол без дополнения.", uz: "To‘ldiruvchisiz noto‘g‘ri fe’l." },
          why: { en: "rise – rose – risen: Sales rose sharply.", ru: "rise – rose – risen: Sales rose sharply.", uz: "rise – rose – risen: Sales rose sharply." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e3", kind: "fill", instr: FILL_VERB,
          prompt: "Last year, the price of bread ___ (fall) slightly.",
          answer: ["fell"],
          tr: { ru: "В прошлом году цена на хлеб немного снизилась.", uz: "O‘tgan yili non narxi biroz tushdi." },
          hint: { en: "Last year → past simple. fall is irregular.", ru: "Last year → past simple. fall — неправильный.", uz: "Last year → past simple. fall noto‘g‘ri fe’l." },
          why: { en: "fall – fell – fallen. A finished period → fell.", ru: "fall – fell – fallen. Завершённый период → fell.", uz: "fall – fell – fallen. Tugagan davr → fell." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e4", kind: "fill", instr: FILL_VERB,
          prompt: "Since 2020, the number of electric cars in Tashkent ___ (increase) steadily.",
          answer: ["has increased", "has been increasing", "'s increased"],
          tr: { ru: "С 2020 года количество электромобилей в Ташкенте стабильно растёт.", uz: "2020-yildan beri Toshkentda elektromobillar soni bir maromda oshmoqda." },
          hint: { en: "since + a year → present perfect. The subject is the number (singular).", ru: "since + год → present perfect. Подлежащее — the number (ед. ч.).", uz: "since + yil → present perfect. Ega — the number (birlik)." },
          why: { en: "A change up to now → present perfect, and the number is singular: has increased.", ru: "Изменение до настоящего → present perfect, а the number — ед. ч.: has increased.", uz: "Hozirgacha o‘zgarish → present perfect, the number esa birlik: has increased." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e5", kind: "mc", instr: CHOOSE,
          prompt: "There was a ___ fall in sales in January.",
          options: ["sharp", "sharply"], answer: 0,
          wrong: { 1: { en: "Before a noun (fall) you need an adjective. sharply goes after a verb: Sales fell sharply.", ru: "Перед существительным (fall) нужно прилагательное. sharply ставится после глагола: Sales fell sharply.", uz: "Ot (fall) oldidan sifat kerak. sharply fe’ldan keyin keladi: Sales fell sharply." } },
          hint: { en: "Here fall is a noun (a … fall).", ru: "Здесь fall — существительное (a … fall).", uz: "Bu yerda fall — ot (a … fall)." },
          why: { en: "adjective + noun: a sharp fall.", ru: "прилагательное + существительное: a sharp fall.", uz: "sifat + ot: a sharp fall." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e6", kind: "fill",
          instr: { en: "Complete the second sentence so that it means the same. Write one word.", ru: "Дополните второе предложение так, чтобы смысл не изменился. Впишите одно слово.", uz: "Ikkinchi gapni ma’nosi o‘zgarmaydigan qilib to‘ldiring. Bitta so‘z yozing." },
          prompt: "Prices rose slightly. → There was a ___ rise in prices.",
          answer: ["slight"],
          tr: { ru: "Цены немного выросли. → Был небольшой рост цен.", uz: "Narxlar biroz oshdi. → Narxlarda biroz o‘sish bo‘ldi." },
          hint: { en: "adverb → adjective: remove -ly.", ru: "наречие → прилагательное: уберите -ly.", uz: "ravish → sifat: -ly ni olib tashlang." },
          why: { en: "rose slightly = a slight rise.", ru: "rose slightly = a slight rise.", uz: "rose slightly = a slight rise." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e7", kind: "mc", instr: CHOOSE,
          prompt: "The figure went from 100 to 140. It increased ___ 40 kilograms.",
          options: ["by", "on", "with"], answer: 0,
          wrong: { 1: { en: "Don't translate на / -ga as on. The size of a change takes by.", ru: "Не переводите «на» как on. Величина изменения — с by.", uz: "-ga ni on deb tarjima qilmang. O‘zgarish miqdori by bilan." } },
          hint: { en: "The size of the change.", ru: "Величина изменения.", uz: "O‘zgarish miqdori." },
          why: { en: "increase by + amount: It increased by 40 kilograms.", ru: "increase by + величина: It increased by 40 kilograms.", uz: "increase by + miqdor: It increased by 40 kilograms." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e8", kind: "mc", instr: CHOOSE,
          prompt: "Paper collection peaked ___ 240 kilograms in November.",
          options: ["at", "by", "on"], answer: 0,
          hint: { en: "Which preposition gives a level?", ru: "Какой предлог указывает уровень?", uz: "Qaysi predlog darajani ko‘rsatadi?" },
          why: { en: "peak at + the highest level: It peaked at 240 kilograms.", ru: "peak at + наивысший уровень: It peaked at 240 kilograms.", uz: "peak at + eng yuqori daraja: It peaked at 240 kilograms." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e9", kind: "multi",
          instr: { en: "Look at the table in the reading. Choose all the true sentences.", ru: "Посмотрите на таблицу в тексте. Выберите все верные предложения.", uz: "Matndagi jadvalga qarang. Barcha to‘g‘ri gaplarni tanlang." },
          prompt: "Paper collected at School No. 21 (kg): Sep 120 · Oct 150 · Nov 240 · Dec 240 · Jan 200 · Feb 90 · Mar 160",
          options: [
            "The amount rose sharply in November.",
            "The amount stayed the same in December.",
            "The amount peaked in March.",
            "There was a sharp drop in February.",
            "The amount fell steadily from September to March.",
          ],
          answer: [0, 1, 3],
          hint: { en: "Compare each month with the month before.", ru: "Сравните каждый месяц с предыдущим.", uz: "Har bir oyni oldingisi bilan solishtiring." },
          why: { en: "Nov: 150 → 240 (sharp rise); Dec: 240 → 240 (no change); Feb: 200 → 90 (sharp drop). The peak was in Nov/Dec, and the trend was not a steady fall.", ru: "Нояб.: 150 → 240 (резкий рост); дек.: 240 → 240 (без изменений); февр.: 200 → 90 (резкое падение). Пик — ноябрь/декабрь, стабильного снижения не было.", uz: "Noyabr: 150 → 240 (keskin o‘sish); dekabr: 240 → 240 (o‘zgarishsiz); fevral: 200 → 90 (keskin pasayish). Cho‘qqi noyabr/dekabrda, bir maromda kamayish bo‘lmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e10", kind: "mc", instr: CHOOSE,
          prompt: "Water use: 2021 — 500 litres, 2022 — 490 litres. Which sentence is correct?",
          options: ["Water use fell slightly.", "Water use fell sharply.", "Water use rose slightly.", "Water use peaked in 2022."], answer: 0,
          wrong: { 1: { en: "A fall of 10 out of 500 is very small — not sharp.", ru: "Снижение на 10 из 500 — очень маленькое, не резкое.", uz: "500 dan 10 ga kamayish juda kichik — keskin emas." } },
          hint: { en: "Is it up or down? A lot or a little?", ru: "Вверх или вниз? Сильно или немного?", uz: "Yuqorigami yoki pastgami? Ko‘pmi yoki ozmi?" },
          why: { en: "500 → 490 is a small fall: Water use fell slightly.", ru: "500 → 490 — небольшое снижение: Water use fell slightly.", uz: "500 → 490 — kichik pasayish: Water use fell slightly." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e11", kind: "fix", instr: FIX,
          sentence: "The number of visitors have risen steadily since 2019.", at: 4, answer: ["has"],
          hint: { en: "What is the subject: the number or visitors?", ru: "Что является подлежащим: the number или visitors?", uz: "Ega nima: the number mi yoki visitors mi?" },
          why: { en: "The subject is the number (singular) → has risen.", ru: "Подлежащее — the number (ед. ч.) → has risen.", uz: "Ega — the number (birlik) → has risen." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e12", kind: "fix", instr: FIX,
          sentence: "Exports increased on 15 per cent last year.", at: 2, answer: ["by"],
          hint: { en: "Which preposition gives the size of a change?", ru: "Какой предлог передаёт величину изменения?", uz: "Qaysi predlog o‘zgarish miqdorini bildiradi?" },
          why: { en: "increase by + amount: Exports increased by 15 per cent.", ru: "increase by + величина: Exports increased by 15 per cent.", uz: "increase by + miqdor: Exports increased by 15 per cent." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e13", kind: "fix", instr: FIX,
          sentence: "The temperature raised to 42 degrees in July.", at: 2, answer: ["rose"],
          hint: { en: "rise or raise? Is there an object?", ru: "rise или raise? Есть ли дополнение?", uz: "rise yoki raise? To‘ldiruvchi bormi?" },
          why: { en: "No object → rise: The temperature rose to 42 degrees.", ru: "Нет дополнения → rise: The temperature rose to 42 degrees.", uz: "To‘ldiruvchi yo‘q → rise: The temperature rose to 42 degrees." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e14", kind: "order", instr: ORDER,
          words: ["The", "number", "of", "visitors", "peaked", "at", "ten", "thousand."],
          tr: { ru: "Число посетителей достигло пика в десять тысяч.", uz: "Tashrif buyuruvchilar soni o‘n mingga yetib, cho‘qqiga chiqdi." },
          hint: { en: "The number of + noun + verb + at + level.", ru: "The number of + существительное + глагол + at + уровень.", uz: "The number of + ot + fe’l + at + daraja." },
          why: { en: "The number of visitors (subject) peaked (verb) at ten thousand (level).", ru: "The number of visitors (подлежащее) peaked (глагол) at ten thousand (уровень).", uz: "The number of visitors (ega) peaked (fe’l) at ten thousand (daraja)." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e15", kind: "listen", instr: LISTEN,
          say: "Water use stayed the same in June, and then it rose sharply in July.",
          prompt: "What happened to water use in July?",
          options: ["It went up a lot.", "It went up a little.", "It did not change.", "It went down a lot."], answer: 0,
          wrong: { 2: { en: "It stayed the same in June, not in July.", ru: "Без изменений было в июне, а не в июле.", uz: "Iyunda o‘zgarmagan, iyulda emas." } },
          hint: { en: "Listen for the verb and adverb after July.", ru: "Слушайте глагол и наречие рядом с July.", uz: "July yonidagi fe’l va ravishga quloq soling." },
          why: { en: "rose sharply = went up a lot.", ru: "rose sharply — сильно выросло.", uz: "rose sharply — ancha oshdi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-graphs-e16", kind: "dict", instr: DICT,
          say: "Car sales have fallen steadily since last year.",
          answer: ["Car sales have fallen steadily since last year.", "Car sales've fallen steadily since last year."],
          hint: { en: "Present perfect: have + fallen.", ru: "Present perfect: have + fallen.", uz: "Present perfect: have + fallen." },
          why: { en: "Car sales have fallen steadily since last year.", ru: "С прошлого года продажи машин стабильно снижаются.", uz: "O‘tgan yildan beri mashina sotuvi bir maromda kamaymoqda." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat these sentences about the school recycling table. Then describe the table yourself in 4–5 sentences.",
          ru: "Послушайте и повторите предложения о таблице школьной переработки. Затем опишите таблицу сами в 4–5 предложениях.",
          uz: "Maktabdagi qayta ishlash jadvali haqidagi gaplarni tinglang va takrorlang. Keyin jadvalni o‘zingiz 4–5 gap bilan tasvirlang.",
        },
        lines: [
          { voice: "f", text: "The table shows how much paper the school collected each month.", tr: { ru: "Таблица показывает, сколько бумаги школа собирала каждый месяц.", uz: "Jadval maktab har oy qancha qog‘oz yig‘ganini ko‘rsatadi." } },
          { voice: "m", text: "The amount rose slightly in October and then increased sharply in November.", tr: { ru: "В октябре количество немного выросло, а в ноябре резко увеличилось.", uz: "Miqdor oktabrda biroz oshdi, noyabrda esa keskin ko‘paydi." } },
          { voice: "f", text: "It stayed the same in December.", tr: { ru: "В декабре оно не изменилось.", uz: "Dekabrda u o‘zgarmadi." } },
          { voice: "m", text: "In February, there was a sharp drop to only ninety kilograms.", tr: { ru: "В феврале было резкое падение — всего до девяноста килограммов.", uz: "Fevralda keskin pasayish bo‘lib, atigi to‘qson kilogrammga tushdi." } },
          { voice: "f", text: "Overall, the amount peaked at two hundred and forty kilograms.", tr: { ru: "В целом пиковое значение составило двести сорок килограммов.", uz: "Umuman olganda, miqdor ikki yuz qirq kilogrammda eng yuqori nuqtaga yetdi." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Describe this table in at least 100 words. Bikes rented from a city bike-sharing scheme (per month): March 400 · April 900 · May 1,500 · June 1,500 · July 1,100 · August 1,300. Start with an overview, describe the changes in order, and finish with Overall, …",
          ru: "Опишите эту таблицу (не меньше 100 слов). Велосипеды, взятые напрокат в городском велопрокате (в месяц): март 400 · апрель 900 · май 1500 · июнь 1500 · июль 1100 · август 1300. Начните с общего предложения, опишите изменения по порядку и закончите фразой Overall, …",
          uz: "Ushbu jadvalni kamida 100 so‘z bilan tasvirlang. Shahar velosiped ijarasi tizimida ijaraga olingan velosipedlar (oyiga): mart 400 · aprel 900 · may 1500 · iyun 1500 · iyul 1100 · avgust 1300. Umumiy gap bilan boshlang, o‘zgarishlarni tartib bilan tasvirlang va Overall, … bilan tugating.",
        },
        tips: [
          { en: "Use different verbs (rose, increased, went up, fell, dropped) and at least two noun forms (a sharp rise, a slight fall).", ru: "Используйте разные глаголы (rose, increased, went up, fell, dropped) и хотя бы две формы с существительным (a sharp rise, a slight fall).", uz: "Turli fe’llarni (rose, increased, went up, fell, dropped) va kamida ikkita ot shaklini (a sharp rise, a slight fall) ishlating." },
          { en: "Give numbers with from … to …, by and at.", ru: "Давайте числа с from … to …, by и at.", uz: "Raqamlarni from … to …, by va at bilan bering." },
          { en: "You can suggest a reason (the weather, the holidays), but don't invent too much.", ru: "Можно предположить причину (погода, каникулы), но не выдумывайте слишком много.", uz: "Sababni taxmin qilishingiz mumkin (ob-havo, ta’til), lekin ko‘p narsani o‘ylab topmang." },
        ],
        model: "The table shows how many bikes people rented from the city bike-sharing scheme each month from March to August. In March, only 400 bikes were rented, probably because the weather was still cold. The number rose sharply to 900 in April and then increased again by 600, reaching 1,500 in May. It stayed the same in June. In July, however, there was a sharp fall to 1,100, perhaps because it was too hot to cycle. In August, the figure went up slightly to 1,300. Overall, the number of rentals more than tripled between March and August, and it peaked at 1,500 in May and June.",
        modelTr: {
          ru: "В таблице показано, сколько велосипедов люди брали в городском велопрокате каждый месяц с марта по август. В марте взяли всего 400 велосипедов — вероятно, потому что было ещё холодно. В апреле число резко выросло до 900, а затем увеличилось ещё на 600 и в мае достигло 1500. В июне оно не изменилось. Однако в июле произошло резкое падение до 1100 — возможно, потому что было слишком жарко для езды. В августе показатель немного вырос до 1300. В целом число прокатов с марта по август выросло более чем втрое, а пик — 1500 — пришёлся на май и июнь.",
          uz: "Jadvalda odamlar martdan avgustgacha har oy shahar velosiped ijarasi tizimidan nechta velosiped ijaraga olgani ko‘rsatilgan. Martda atigi 400 ta velosiped olingan, ehtimol, havo hali sovuq bo‘lgani uchun. Aprelda bu son keskin oshib, 900 taga yetdi, keyin yana 600 taga ko‘payib, mayda 1500 taga chiqdi. Iyunda u o‘zgarmadi. Biroq iyulda 1100 tagacha keskin pasayish bo‘ldi, ehtimol, velosiped haydash uchun juda issiq bo‘lgani sababli. Avgustda ko‘rsatkich biroz oshib, 1300 taga yetdi. Umuman olganda, ijaralar soni martdan avgustgacha uch baravardan ko‘proq oshdi va may hamda iyunda 1500 ta bilan eng yuqori nuqtaga chiqdi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-graphs-q1", kind: "mc", instr: CHOOSE,
        prompt: "Visitors: 2022 — 8,000; 2023 — 8,000. Which sentence is correct?",
        options: ["The number of visitors stayed the same.", "The number of visitors peaked.", "The number of visitors rose slightly."], answer: 0,
        hint: { en: "Did the number change?", ru: "Изменилось ли число?", uz: "Son o‘zgardimi?" },
        why: { en: "8,000 → 8,000 = no change: stayed the same.", ru: "8000 → 8000 — без изменений: stayed the same.", uz: "8000 → 8000 — o‘zgarishsiz: stayed the same." },
      },
      {
        id: "b1-graphs-q2", kind: "fill", instr: FILL_VERB,
        prompt: "In 2021, the price of petrol ___ (rise) by 10 per cent.",
        answer: ["rose"],
        tr: { ru: "В 2021 году цена на бензин выросла на 10 процентов.", uz: "2021-yilda benzin narxi 10 foizga oshdi." },
        hint: { en: "Finished year → past simple. Irregular verb.", ru: "Прошедший год → past simple. Неправильный глагол.", uz: "Tugagan yil → past simple. Noto‘g‘ri fe’l." },
        why: { en: "rise – rose – risen. In 2021 → rose.", ru: "rise – rose – risen. In 2021 → rose.", uz: "rise – rose – risen. In 2021 → rose." },
      },
      {
        id: "b1-graphs-q3", kind: "mc", instr: CHOOSE,
        prompt: "There has been a steady increase ___ the number of electric buses.",
        options: ["in", "of", "on"], answer: 0,
        hint: { en: "noun + ? + the thing that changes.", ru: "существительное + ? + то, что меняется.", uz: "ot + ? + o‘zgaradigan narsa." },
        why: { en: "an increase in + the thing that changes; of is used with the amount (an increase of 20).", ru: "an increase in + то, что меняется; of — с величиной (an increase of 20).", uz: "an increase in + o‘zgaradigan narsa; of miqdor bilan ishlatiladi (an increase of 20)." },
      },
      {
        id: "b1-graphs-q4", kind: "fix", instr: FIX,
        sentence: "The amount of plastic waste fell gradual over ten years.", at: 6, answer: ["gradually"],
        hint: { en: "After a verb (fell) you need an adverb.", ru: "После глагола (fell) нужно наречие.", uz: "Fe’ldan (fell) keyin ravish kerak." },
        why: { en: "verb + adverb: fell gradually. (adjective + noun: a gradual fall).", ru: "глагол + наречие: fell gradually. (прилагательное + существительное: a gradual fall).", uz: "fe’l + ravish: fell gradually. (sifat + ot: a gradual fall)." },
      },
      {
        id: "b1-graphs-q5", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is the best way to start a description of a graph?",
        options: [
          "The graph shows how the number of tourists changed between 2015 and 2024.",
          "In 2017, it went up a bit.",
          "Overall, I like this graph.",
        ], answer: 0,
        hint: { en: "Start with an overview.", ru: "Начните с общего предложения.", uz: "Umumiy gap bilan boshlang." },
        why: { en: "First say what the graph shows and the time period; then describe the details.", ru: "Сначала скажите, что показывает график и за какой период, затем описывайте детали.", uz: "Avval grafik nimani va qaysi davrni ko‘rsatishini ayting, keyin tafsilotlarni tasvirlang." },
      },
    ],
  },
  {
    id: "b1-env-speak", level: "b1", unit: "b1-u14", title: "Speaking: greener living",
    mins: 15, skills: ["speaking", "listening", "vocabulary"],
    goal: {
      en: "You will be able to take part in a discussion about what people and governments can do for the environment: make suggestions, agree, partly agree and disagree politely, and give reasons.",
      ru: "Вы научитесь участвовать в обсуждении того, что люди и правительства могут сделать для окружающей среды: вносить предложения, соглашаться, частично соглашаться и вежливо возражать, приводя причины.",
      uz: "Siz odamlar va hukumatlar atrof-muhit uchun nima qila olishi haqidagi muhokamada qatnashishni o‘rganasiz: taklif kiritish, rozi bo‘lish, qisman rozi bo‘lish, xushmuomalalik bilan e’tiroz bildirish va sabab keltirish.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "Making suggestions", ru: "Как вносить предложения", uz: "Qanday taklif kiritish kerak" },
        body: {
          en: "In a discussion, you need several ways to suggest ideas, so you don't repeat \"we should\" every time. Some phrases are followed by the base verb, some by -ing and one by the past simple. Always add a reason: because…, That way…, or Otherwise…. A suggestion with a reason sounds much stronger.",
          ru: "В обсуждении нужно несколько способов предложить идею, чтобы не повторять каждый раз \"we should\". После одних фраз идёт глагол в начальной форме, после других — форма на -ing, а после одной — past simple. Всегда добавляйте причину: because…, That way… (так…), Otherwise… (иначе…). Предложение с причиной звучит гораздо убедительнее.",
          uz: "Muhokamada har safar \"we should\" ni takrorlamaslik uchun g‘oyani taklif qilishning bir necha usuli kerak. Ba’zi iboralardan keyin fe’lning asosiy shakli, ba’zilaridan keyin -ing shakli, bittasidan keyin esa past simple keladi. Har doim sabab qo‘shing: because…, That way… (shunda…), Otherwise… (aks holda…). Sababli taklif ancha ishonarli eshitiladi.",
        },
        rules: [
          {
            en: "+ base verb: We should… / We shouldn't… / We could… / Why don't we…? / The government ought to… — We should plant more trees.",
            ru: "+ начальная форма глагола: We should… / We shouldn't… / We could… / Why don't we…? / The government ought to… — We should plant more trees.",
            uz: "+ fe’lning asosiy shakli: We should… / We shouldn't… / We could… / Why don't we…? / The government ought to… — We should plant more trees.",
          },
          {
            en: "+ -ing: How about…? / What about…? / I'd suggest… — How about using cloth bags?",
            ru: "+ -ing: How about…? / What about…? / I'd suggest… — How about using cloth bags?",
            uz: "+ -ing: How about…? / What about…? / I'd suggest… — How about using cloth bags?",
          },
          {
            en: "It would be better if + subject + past simple (it talks about the present or future, not the past): It would be better if people used public transport. Not \"if people will use\".",
            ru: "It would be better if + подлежащее + past simple (речь о настоящем или будущем, не о прошлом): It would be better if people used public transport. Не \"if people will use\".",
            uz: "It would be better if + ega + past simple (gap o‘tmish haqida emas, hozirgi yoki kelajak haqida): It would be better if people used public transport. \"if people will use\" emas.",
          },
        ],
        pattern: "We should + verb · How about + -ing? · Why don't we + verb? · It would be better if + past simple",
      },
      {
        t: "explain",
        head: { en: "Agreeing and disagreeing politely", ru: "Как вежливо соглашаться и возражать", uz: "Xushmuomalalik bilan rozi bo‘lish va e’tiroz bildirish" },
        body: {
          en: "In English, a direct \"No, you're wrong\" sounds rude. People usually soften disagreement: they first show they understand the other person, then give their own view with a reason. Use a scale: full agreement → partial agreement → polite disagreement. Remember that agree is a verb: I agree (not \"I am agree\").",
          ru: "В английском прямое \"No, you're wrong\" звучит грубо. Обычно несогласие смягчают: сначала показывают, что поняли собеседника, затем высказывают своё мнение с причиной. Используйте шкалу: полное согласие → частичное согласие → вежливое несогласие. Помните, что agree — это глагол: I agree (а не \"I am agree\").",
          uz: "Ingliz tilida to‘g‘ridan-to‘g‘ri \"No, you're wrong\" deyish qo‘pol eshitiladi. Odatda e’tiroz yumshatiladi: avval suhbatdoshni tushunganingizni ko‘rsatasiz, keyin o‘z fikringizni sabab bilan aytasiz. Shkaladan foydalaning: to‘liq rozilik → qisman rozilik → xushmuomala e’tiroz. Esda tuting: agree — fe’l: I agree (\"I am agree\" emas).",
        },
        rules: [
          {
            en: "Agree: I completely agree. / Absolutely. / That's a good point. / You're right.",
            ru: "Согласие: I completely agree. / Absolutely. / That's a good point. / You're right.",
            uz: "Rozilik: I completely agree. / Absolutely. / That's a good point. / You're right.",
          },
          {
            en: "Partly agree: I see what you mean, but… / That's true, but… / You have a point, but…",
            ru: "Частичное согласие: I see what you mean, but… / That's true, but… / You have a point, but…",
            uz: "Qisman rozilik: I see what you mean, but… / That's true, but… / You have a point, but…",
          },
          {
            en: "Disagree politely: I'm not convinced that + clause (I'm not convinced that bins alone will help). / I'm not sure that would work. / I'm afraid I don't agree.",
            ru: "Вежливое несогласие: I'm not convinced that + придаточное (I'm not convinced that bins alone will help). / I'm not sure that would work. / I'm afraid I don't agree.",
            uz: "Xushmuomala e’tiroz: I'm not convinced that + ergash gap (I'm not convinced that bins alone will help). / I'm not sure that would work. / I'm afraid I don't agree.",
          },
        ],
        pattern: "I completely agree → I see what you mean, but… → I'm not convinced that…",
      },
      {
        t: "examples",
        items: [
          { en: "We should turn off the lights when we leave the classroom.", hl: "We should", tr: { ru: "Нам следует выключать свет, когда мы выходим из класса.", uz: "Sinfdan chiqayotganda chiroqlarni o‘chirishimiz kerak." } },
          { en: "Why don't we ask the city to build safe bike lanes?", hl: "Why don't we", tr: { ru: "Почему бы нам не попросить город построить безопасные велодорожки?", uz: "Nega shahardan xavfsiz velosiped yo‘laklari qurishni so‘ramaymiz?" } },
          { en: "How about putting recycling bins in every street?", hl: "How about putting", tr: { ru: "Как насчёт того, чтобы поставить контейнеры для раздельного сбора на каждой улице?", uz: "Har bir ko‘chaga qayta ishlash qutilarini qo‘yish-chi?" } },
          { en: "It would be better if buses ran more often in the evening.", hl: "It would be better if buses ran", tr: { ru: "Было бы лучше, если бы автобусы вечером ходили чаще.", uz: "Kechqurun avtobuslar tez-tez qatnasa yaxshi bo‘lardi." }, note: { en: "ran is past simple, but the meaning is present/future: a hypothetical idea.", ru: "ran — past simple, но смысл — настоящее/будущее: гипотетическая идея.", uz: "ran — past simple, lekin ma’nosi hozirgi/kelajak: faraziy g‘oya." } },
          { en: "The government ought to support families who install solar panels.", hl: "ought to", tr: { ru: "Правительству следует поддерживать семьи, которые устанавливают солнечные панели.", uz: "Hukumat quyosh panellarini o‘rnatadigan oilalarni qo‘llab-quvvatlashi kerak." } },
          { en: "I completely agree. Fewer cars would mean cleaner air.", hl: "I completely agree", tr: { ru: "Полностью согласен. Меньше машин — чище воздух.", uz: "To‘liq qo‘shilaman. Mashinalar kamroq bo‘lsa, havo tozaroq bo‘ladi." } },
          { en: "I see what you mean, but people also need information.", hl: "I see what you mean, but", tr: { ru: "Я понимаю, что ты имеешь в виду, но людям ещё нужна информация.", uz: "Nima demoqchi ekaningizni tushunaman, lekin odamlarga ma’lumot ham kerak." } },
          { en: "I'm not convinced that a ban on plastic bags will work.", hl: "I'm not convinced that", tr: { ru: "Я не уверен, что запрет на пластиковые пакеты сработает.", uz: "Plastik paketlarni taqiqlash natija berishiga ishonchim komil emas." } },
          { en: "That's a good point. Otherwise, the bins will stay empty.", hl: "Otherwise", tr: { ru: "Это хорошее замечание. Иначе контейнеры так и останутся пустыми.", uz: "Yaxshi fikr. Aks holda qutilar bo‘sh qolaveradi." } },
          { en: "We could share cars to work. That way, there would be less traffic.", hl: "That way", tr: { ru: "Мы могли бы ездить на работу вместе на одной машине. Так было бы меньше пробок.", uz: "Ishga bitta mashinada birga borishimiz mumkin. Shunda tirbandlik kamroq bo‘lardi." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "public transport", ipa: "/ˌpʌb.lɪk ˈtræn.spɔːt/", pos: "noun", def: { en: "buses, trains and the metro that everyone can use", ru: "автобусы, поезда и метро, которыми может пользоваться каждый", uz: "hamma foydalana oladigan avtobus, poyezd va metro" }, tr: { ru: "общественный транспорт", uz: "jamoat transporti" }, ex: "Tashkent's public transport is cheap.", exTr: { ru: "Общественный транспорт в Ташкенте недорогой.", uz: "Toshkent jamoat transporti arzon." } },
          { w: "bike lane", ipa: "/ˈbaɪk ˌleɪn/", pos: "noun", def: { en: "a part of the road only for bicycles", ru: "часть дороги только для велосипедов", uz: "yo‘lning faqat velosipedlar uchun ajratilgan qismi" }, tr: { ru: "велодорожка", uz: "velosiped yo‘lagi" }, ex: "The new bike lane goes along the canal.", exTr: { ru: "Новая велодорожка идёт вдоль канала.", uz: "Yangi velosiped yo‘lagi kanal bo‘ylab o‘tadi." } },
          { w: "waste", ipa: "/weɪst/", pos: "noun", def: { en: "things people throw away because they don't need them", ru: "то, что люди выбрасывают за ненадобностью; отходы", uz: "odamlar keraksiz deb tashlab yuboradigan narsalar; chiqindilar" }, tr: { ru: "отходы", uz: "chiqindilar" }, ex: "Our family produces less waste now.", exTr: { ru: "Наша семья теперь производит меньше отходов.", uz: "Oilamiz endi kamroq chiqindi chiqaradi." } },
          { w: "landfill", ipa: "/ˈlænd.fɪl/", pos: "noun", def: { en: "a large place where rubbish is buried in the ground", ru: "большое место, где мусор закапывают в землю; свалка", uz: "chiqindi yerga ko‘miladigan katta joy; axlatxona" }, tr: { ru: "свалка, полигон", uz: "chiqindi poligoni" }, ex: "Most plastic still ends up in landfill.", exTr: { ru: "Большая часть пластика всё ещё попадает на свалку.", uz: "Plastikning ko‘p qismi hali ham chiqindi poligoniga tushadi." } },
          { w: "campaign", ipa: "/kæmˈpeɪn/", pos: "noun", def: { en: "a planned group of activities to make people do or know something", ru: "запланированные действия, чтобы люди что-то узнали или сделали; кампания", uz: "odamlar biror narsani bilishi yoki qilishi uchun rejalashtirilgan tadbirlar; kampaniya" }, tr: { ru: "кампания", uz: "kampaniya" }, ex: "The school started a campaign to save water.", exTr: { ru: "Школа начала кампанию по экономии воды.", uz: "Maktab suvni tejash kampaniyasini boshladi." } },
          { w: "solar panel", ipa: "/ˌsəʊ.lə ˈpæn.əl/", pos: "noun", def: { en: "a flat piece of equipment that makes electricity from sunlight", ru: "плоское устройство, которое производит электричество из солнечного света", uz: "quyosh nuridan elektr ishlab chiqaradigan yassi uskuna" }, tr: { ru: "солнечная панель", uz: "quyosh paneli" }, ex: "My uncle put solar panels on his roof.", exTr: { ru: "Мой дядя установил на крыше солнечные панели.", uz: "Amakim tomiga quyosh panellarini o‘rnatdi." } },
          { w: "loan", ipa: "/ləʊn/", pos: "noun", def: { en: "money that a bank lends you and you must pay back", ru: "деньги, которые банк даёт в долг и которые нужно вернуть; кредит", uz: "bank qarzga beradigan va qaytarish kerak bo‘lgan pul; kredit" }, tr: { ru: "кредит, заём", uz: "kredit, qarz" }, ex: "They took a loan to buy a new car.", exTr: { ru: "Они взяли кредит на новую машину.", uz: "Ular yangi mashina olish uchun kredit olishdi." } },
          { w: "encourage", ipa: "/ɪnˈkʌr.ɪdʒ/", pos: "verb", def: { en: "to make someone more likely to do something (encourage someone to do)", ru: "побуждать кого-то что-то сделать (encourage someone to do)", uz: "kimnidir biror ishni qilishga undamoq (encourage someone to do)" }, tr: { ru: "поощрять, побуждать", uz: "rag‘batlantirmoq" }, ex: "Low prices encourage people to use the metro.", exTr: { ru: "Низкие цены побуждают людей ездить на метро.", uz: "Arzon narxlar odamlarni metrodan foydalanishga undaydi." } },
          { w: "ban", ipa: "/bæn/", pos: "noun / verb", def: { en: "an official rule that says something is not allowed; to forbid", ru: "официальный запрет; запрещать", uz: "rasmiy taqiq; taqiqlamoq" }, tr: { ru: "запрет; запрещать", uz: "taqiq; taqiqlamoq" }, ex: "Some countries have a ban on plastic bags.", exTr: { ru: "В некоторых странах действует запрет на пластиковые пакеты.", uz: "Ba’zi mamlakatlarda plastik paketlarga taqiq bor." } },
          { w: "convinced", ipa: "/kənˈvɪnst/", pos: "adjective", def: { en: "completely sure that something is true", ru: "полностью уверенный, что что-то правда; убеждённый", uz: "biror narsa to‘g‘ri ekaniga to‘liq ishongan" }, tr: { ru: "убеждённый", uz: "ishonchi komil" }, ex: "I'm not convinced that this plan will work.", exTr: { ru: "Я не уверен, что этот план сработает.", uz: "Bu reja ish berishiga ishonchim komil emas." } },
          { w: "neighbourhood", ipa: "/ˈneɪ.bə.hʊd/", pos: "noun", def: { en: "the area of a town where you live", ru: "район города, где вы живёте", uz: "shaharning siz yashaydigan qismi; mahalla" }, tr: { ru: "район", uz: "mahalla" }, ex: "There are no parks in our neighbourhood.", exTr: { ru: "В нашем районе нет парков.", uz: "Mahallamizda bog‘lar yo‘q." } },
        ],
      },
      {
        t: "listen",
        title: "A youth council meeting",
        intro: {
          en: "Madina, Aziz and Olga are members of a youth council. They must suggest three ways to make their neighbourhood greener. Listen first, then answer the questions.",
          ru: "Мадина, Азиз и Ольга — члены молодёжного совета. Им нужно предложить три способа сделать свой район более зелёным. Сначала послушайте, затем ответьте на вопросы.",
          uz: "Madina, Aziz va Olga yoshlar kengashi a’zolari. Ular mahallasini yanada yashil qilishning uchta usulini taklif qilishlari kerak. Avval tinglang, keyin savollarga javob bering.",
        },
        lines: [
          { who: "Madina", voice: "f", text: "OK, our task is to suggest three ways to make our neighbourhood greener. Any ideas?", tr: { ru: "Итак, наша задача — предложить три способа сделать наш район зеленее. Есть идеи?", uz: "Xo‘sh, vazifamiz mahallamizni yashilroq qilishning uchta usulini taklif qilish. G‘oyalar bormi?" } },
          { who: "Aziz", voice: "m", text: "I think we should start with transport. Lots of people drive very short distances. Why don't we ask the city to build safe bike lanes?", tr: { ru: "Думаю, начать стоит с транспорта. Многие ездят на машине совсем недалеко. Почему бы не попросить город построить безопасные велодорожки?", uz: "Menimcha, transportdan boshlashimiz kerak. Ko‘p odamlar juda qisqa masofaga mashinada boradi. Nega shahardan xavfsiz velosiped yo‘laklari qurishni so‘ramaymiz?" } },
          { who: "Olga", voice: "f2", text: "I completely agree. And it would be better if buses ran more often in the evening. Then people wouldn't need their cars so much.", tr: { ru: "Полностью согласна. И было бы лучше, если бы вечером автобусы ходили чаще. Тогда людям меньше нужны были бы машины.", uz: "To‘liq qo‘shilaman. Kechqurun avtobuslar tez-tez qatnasa yaxshi bo‘lardi. Shunda odamlarga mashina unchalik kerak bo‘lmasdi." } },
          { who: "Madina", voice: "f", text: "That's a good point. What about waste? Almost all our rubbish goes to landfill.", tr: { ru: "Хорошее замечание. А что с отходами? Почти весь наш мусор идёт на свалку.", uz: "Yaxshi fikr. Chiqindilar-chi? Deyarli barcha axlatimiz poligonga ketadi." } },
          { who: "Aziz", voice: "m", text: "How about putting recycling bins in every street? Separate ones for plastic, paper and glass.", tr: { ru: "Как насчёт контейнеров для раздельного сбора на каждой улице? Отдельно для пластика, бумаги и стекла.", uz: "Har bir ko‘chaga qayta ishlash qutilarini qo‘yish-chi? Plastik, qog‘oz va shisha uchun alohida." } },
          { who: "Olga", voice: "f2", text: "I'm not convinced that bins alone are enough. People need to know how to use them. We should run a campaign in schools first.", tr: { ru: "Я не уверена, что одних контейнеров достаточно. Людям нужно знать, как ими пользоваться. Сначала надо провести кампанию в школах.", uz: "Faqat qutilarning o‘zi yetarli ekaniga ishonchim komil emas. Odamlar ulardan qanday foydalanishni bilishi kerak. Avval maktablarda kampaniya o‘tkazishimiz kerak." } },
          { who: "Aziz", voice: "m", text: "I see what you mean, but people learn quickly when the bins are right in front of them. Maybe we could do both.", tr: { ru: "Понимаю, о чём ты, но люди быстро учатся, когда контейнеры стоят прямо перед ними. Может, сделаем и то и другое.", uz: "Nima demoqchi ekaningni tushunaman, lekin qutilar ko‘z oldida tursa, odamlar tez o‘rganadi. Balki ikkalasini ham qilarmiz." } },
          { who: "Madina", voice: "f", text: "Fine. My last idea: the government ought to pay for solar panels on people's roofs.", tr: { ru: "Хорошо. Моя последняя идея: правительству следует оплачивать солнечные панели на крышах.", uz: "Mayli. Oxirgi g‘oyam: hukumat odamlarning tomlaridagi quyosh panellari uchun pul to‘lashi kerak." } },
          { who: "Olga", voice: "f2", text: "I'm not sure the government can pay for everyone. It would be better if banks offered cheap loans for solar panels.", tr: { ru: "Не уверена, что правительство может заплатить за всех. Было бы лучше, если бы банки давали дешёвые кредиты на солнечные панели.", uz: "Hukumat hamma uchun to‘lay olishiga ishonchim yo‘q. Banklar quyosh panellari uchun arzon kredit bersa yaxshiroq bo‘lardi." } },
          { who: "Madina", voice: "f", text: "OK, let's include that. So: bike lanes and more buses, recycling bins with a school campaign, and cheap loans for solar panels.", tr: { ru: "Ладно, включим это. Итак: велодорожки и больше автобусов, контейнеры для раздельного сбора со школьной кампанией и дешёвые кредиты на солнечные панели.", uz: "Mayli, buni ham qo‘shamiz. Demak: velosiped yo‘laklari va ko‘proq avtobus, maktab kampaniyasi bilan qayta ishlash qutilari va quyosh panellari uchun arzon kreditlar." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          { wrong: "I am agree with you.", right: "I agree with you.", why: { en: "agree is a verb, so don't add am. Negative: I don't agree.", ru: "agree — глагол, am не нужен. Отрицание: I don't agree.", uz: "agree — fe’l, am kerak emas. Inkor: I don't agree." } },
          { wrong: "How about to plant more trees?", right: "How about planting more trees?", why: { en: "How about / What about + -ing.", ru: "How about / What about + -ing.", uz: "How about / What about + -ing." } },
          { wrong: "It would be better if people will use the metro.", right: "It would be better if people used the metro.", why: { en: "After It would be better if, use the past simple, not will.", ru: "После It would be better if — past simple, а не will.", uz: "It would be better if dan keyin will emas, past simple ishlatiladi." } },
          { wrong: "We should to recycle more plastic.", right: "We should recycle more plastic.", why: { en: "should + base verb, without to. (But ought to has to.)", ru: "should + глагол без to. (А вот в ought to частица to есть.)", uz: "should + to siz fe’l. (Lekin ought to da to bor.)" } },
          { wrong: "Why we don't build more parks?", right: "Why don't we build more parks?", why: { en: "Question word order: Why + don't + we + verb?", ru: "Порядок слов в вопросе: Why + don't + we + глагол?", uz: "So‘roq gap tartibi: Why + don't + we + fe’l?" } },
          { wrong: "I'm not convinced in this idea.", right: "I'm not convinced about this idea.", why: { en: "Don't translate «убеждён в» word by word. Say convinced about something or convinced that + clause.", ru: "Не переводите «убеждён в» дословно. Говорите convinced about something или convinced that + придаточное.", uz: "«…ga ishonchim komil» ni so‘zma-so‘z tarjima qilmang. convinced about something yoki convinced that + ergash gap deng." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e1", kind: "listen", instr: LISTEN,
          say: "Why don't we ask the city to build safe bike lanes?",
          prompt: "What does Aziz suggest first?",
          options: ["Safe bike lanes", "More buses in the evening", "Recycling bins", "Solar panels"], answer: 0,
          wrong: { 1: { en: "That was Olga's idea, when she agreed with Aziz.", ru: "Это идея Ольги, когда она соглашалась с Азизом.", uz: "Bu Olganing g‘oyasi, u Azizga qo‘shilganda aytgan." } },
          hint: { en: "Listen for Why don't we…?", ru: "Слушайте Why don't we…?", uz: "Why don't we…? ga quloq soling." },
          why: { en: "Aziz says: Why don't we ask the city to build safe bike lanes?", ru: "Азиз говорит: Why don't we ask the city to build safe bike lanes?", uz: "Aziz aytadi: Why don't we ask the city to build safe bike lanes?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e2", kind: "mc",
          instr: { en: "Answer the question about the meeting.", ru: "Ответьте на вопрос о встрече.", uz: "Uchrashuv haqidagi savolga javob bering." },
          prompt: "Who is not sure that recycling bins alone are enough?",
          options: ["Olga", "Aziz", "Madina"], answer: 0,
          hint: { en: "Who says I'm not convinced that…?", ru: "Кто говорит I'm not convinced that…?", uz: "Kim I'm not convinced that… deydi?" },
          why: { en: "Olga: I'm not convinced that bins alone are enough. People need to know how to use them.", ru: "Ольга: I'm not convinced that bins alone are enough. People need to know how to use them.", uz: "Olga: I'm not convinced that bins alone are enough. People need to know how to use them." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e3", kind: "mc",
          instr: { en: "Answer the question about the meeting.", ru: "Ответьте на вопрос о встрече.", uz: "Uchrashuv haqidagi savolga javob bering." },
          prompt: "What does Olga think is better than the government paying for solar panels?",
          options: ["Cheap loans from banks", "A ban on cars", "Solar panels only on schools"], answer: 0,
          hint: { en: "Listen for It would be better if…", ru: "Слушайте It would be better if…", uz: "It would be better if… ga quloq soling." },
          why: { en: "It would be better if banks offered cheap loans for solar panels.", ru: "It would be better if banks offered cheap loans for solar panels.", uz: "It would be better if banks offered cheap loans for solar panels." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e4", kind: "multi",
          instr: { en: "Choose all the ideas in the group's final list.", ru: "Выберите все идеи из итогового списка группы.", uz: "Guruhning yakuniy ro‘yxatidagi barcha g‘oyalarni tanlang." },
          prompt: "What does Madina say at the end?",
          options: ["Bike lanes and more buses", "Recycling bins with a school campaign", "Cheap loans for solar panels", "A ban on plastic bags", "Free metro tickets"],
          answer: [0, 1, 2],
          hint: { en: "Listen to Madina's last line: So: …", ru: "Послушайте последнюю реплику Мадины: So: …", uz: "Madinaning oxirgi gapini tinglang: So: …" },
          why: { en: "Her summary: bike lanes and more buses, recycling bins with a school campaign, and cheap loans for solar panels. Plastic bags and the metro were not mentioned.", ru: "Её итог: велодорожки и больше автобусов, контейнеры со школьной кампанией и дешёвые кредиты на панели. Пакеты и метро не упоминались.", uz: "Uning xulosasi: velosiped yo‘laklari va ko‘proq avtobus, maktab kampaniyasi bilan qutilar va panellar uchun arzon kredit. Paketlar va metro tilga olinmagan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e5", kind: "match",
          instr: { en: "Match each phrase to its function.", ru: "Соедините каждую фразу с её функцией.", uz: "Har bir iborani vazifasi bilan moslang." },
          pairs: [
            { en: "Why don't we…?", m: { en: "making a suggestion", ru: "предложение", uz: "taklif kiritish" } },
            { en: "I completely agree.", m: { en: "full agreement", ru: "полное согласие", uz: "to‘liq rozilik" } },
            { en: "I see what you mean, but…", m: { en: "partial agreement", ru: "частичное согласие", uz: "qisman rozilik" } },
            { en: "I'm not convinced that…", m: { en: "polite disagreement", ru: "вежливое несогласие", uz: "xushmuomala e’tiroz" } },
          ],
          hint: { en: "but… usually means the speaker only partly agrees.", ru: "but… обычно значит, что говорящий согласен лишь частично.", uz: "but… odatda so‘zlovchi qisman rozi ekanini bildiradi." },
          why: { en: "Why don't we…? = suggestion; I completely agree = full agreement; I see what you mean, but… = partial; I'm not convinced that… = polite disagreement.", ru: "Why don't we…? — предложение; I completely agree — полное согласие; I see what you mean, but… — частичное; I'm not convinced that… — вежливое несогласие.", uz: "Why don't we…? — taklif; I completely agree — to‘liq rozilik; I see what you mean, but… — qisman; I'm not convinced that… — xushmuomala e’tiroz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e6", kind: "mc", instr: CHOOSE,
          prompt: "How about ___ more trees in the school yard?",
          options: ["planting", "plant", "to plant"], answer: 0,
          wrong: { 2: { en: "How about is followed by -ing, not to + verb.", ru: "После How about идёт -ing, а не to + глагол.", uz: "How about dan keyin to + fe’l emas, -ing keladi." } },
          hint: { en: "How about + ?", ru: "How about + ?", uz: "How about + ?" },
          why: { en: "How about + -ing: How about planting more trees?", ru: "How about + -ing: How about planting more trees?", uz: "How about + -ing: How about planting more trees?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e7", kind: "fill", instr: FILL_VERB,
          prompt: "It would be better if more people ___ (use) public transport.",
          answer: ["used"],
          tr: { ru: "Было бы лучше, если бы больше людей пользовались общественным транспортом.", uz: "Ko‘proq odamlar jamoat transportidan foydalansa yaxshiroq bo‘lardi." },
          hint: { en: "It would be better if + past simple.", ru: "It would be better if + past simple.", uz: "It would be better if + past simple." },
          why: { en: "After It would be better if we use the past simple for a present/future idea: used.", ru: "После It would be better if — past simple для идеи о настоящем/будущем: used.", uz: "It would be better if dan keyin hozirgi/kelajak g‘oyasi uchun past simple: used." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e8", kind: "fill", instr: FILL_VERB,
          prompt: "Why don't we ___ (turn) off the lights when we leave the room?",
          answer: ["turn"],
          tr: { ru: "Почему бы нам не выключать свет, когда мы выходим из комнаты?", uz: "Nega xonadan chiqayotganda chiroqlarni o‘chirmaymiz?" },
          hint: { en: "Why don't we + base verb.", ru: "Why don't we + начальная форма.", uz: "Why don't we + asosiy shakl." },
          why: { en: "Why don't we + base verb: Why don't we turn off the lights?", ru: "Why don't we + начальная форма: Why don't we turn off the lights?", uz: "Why don't we + asosiy shakl: Why don't we turn off the lights?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e9", kind: "fix", instr: FIX,
          sentence: "How about use cloth bags instead of plastic ones?", at: 2, answer: ["using"],
          hint: { en: "Which form comes after How about?", ru: "Какая форма идёт после How about?", uz: "How about dan keyin qaysi shakl keladi?" },
          why: { en: "How about + -ing: How about using cloth bags?", ru: "How about + -ing: How about using cloth bags?", uz: "How about + -ing: How about using cloth bags?" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e10", kind: "fix", instr: FIX,
          sentence: "It would be better if the city build more parks.", at: 7, answer: ["built"],
          hint: { en: "It would be better if + which tense?", ru: "It would be better if + какое время?", uz: "It would be better if + qaysi zamon?" },
          why: { en: "Past simple after It would be better if: the city built more parks.", ru: "После It would be better if — past simple: the city built more parks.", uz: "It would be better if dan keyin past simple: the city built more parks." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e11", kind: "order", instr: ORDER_Q,
          words: ["Why", "don't", "we", "plant", "more", "trees?"],
          tr: { ru: "Почему бы нам не посадить больше деревьев?", uz: "Nega ko‘proq daraxt ekmaymiz?" },
          hint: { en: "Why + don't + we + verb…?", ru: "Why + don't + we + глагол…?", uz: "Why + don't + we + fe’l…?" },
          why: { en: "Why don't we plant more trees? — a friendly suggestion.", ru: "Why don't we plant more trees? — дружелюбное предложение.", uz: "Why don't we plant more trees? — do‘stona taklif." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e12", kind: "order", instr: ORDER,
          words: ["I'm", "not", "convinced", "that", "it", "will", "work."],
          tr: { ru: "Я не уверен, что это сработает.", uz: "Bu ish berishiga ishonchim komil emas." },
          hint: { en: "I'm not convinced + that + subject + verb.", ru: "I'm not convinced + that + подлежащее + глагол.", uz: "I'm not convinced + that + ega + fe’l." },
          why: { en: "I'm not convinced that it will work. — polite disagreement.", ru: "I'm not convinced that it will work. — вежливое несогласие.", uz: "I'm not convinced that it will work. — xushmuomala e’tiroz." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e13", kind: "mc",
          instr: { en: "Choose the most polite reply.", ru: "Выберите самый вежливый ответ.", uz: "Eng xushmuomala javobni tanlang." },
          prompt: "\"We should ban all cars from the city centre.\"",
          options: [
            "I see what you mean, but some people really need their cars, for example older people.",
            "That's a stupid idea.",
            "No. You are wrong.",
          ], answer: 0,
          wrong: {
            1: { en: "This sounds rude. Show you understand first, then give a reason.", ru: "Это звучит грубо. Сначала покажите, что понимаете, затем приведите причину.", uz: "Bu qo‘pol eshitiladi. Avval tushunganingizni ko‘rsating, keyin sabab keltiring." },
            2: { en: "Too direct, and there is no reason.", ru: "Слишком прямо, и нет причины.", uz: "Juda keskin va sabab yo‘q." },
          },
          hint: { en: "Polite disagreement = understanding + but + a reason.", ru: "Вежливое несогласие = понимание + but + причина.", uz: "Xushmuomala e’tiroz = tushunish + but + sabab." },
          why: { en: "I see what you mean, but… + a reason is polite and clear.", ru: "I see what you mean, but… + причина — вежливо и понятно.", uz: "I see what you mean, but… + sabab — xushmuomala va aniq." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e14", kind: "listen", instr: LISTEN,
          say: "I'm not convinced that bins alone are enough. We should run a campaign in schools first.",
          prompt: "What does the speaker want to do first?",
          options: ["Run a campaign in schools", "Put bins in every street", "Ask the government for money"], answer: 0,
          wrong: { 1: { en: "She doesn't think bins alone are enough.", ru: "Она считает, что одних контейнеров недостаточно.", uz: "U faqat qutilar yetarli emas deb hisoblaydi." } },
          hint: { en: "Listen for first.", ru: "Слушайте слово first.", uz: "first so‘ziga quloq soling." },
          why: { en: "We should run a campaign in schools first.", ru: "We should run a campaign in schools first.", uz: "We should run a campaign in schools first." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-env-speak-e15", kind: "dict", instr: DICT,
          say: "I see what you mean, but I'm not convinced that it will work.",
          answer: ["I see what you mean, but I'm not convinced that it will work.", "I see what you mean, but I am not convinced that it will work.", "I see what you mean, but I'm not convinced that it'll work."],
          hint: { en: "Two parts joined by but.", ru: "Две части, соединённые but.", uz: "but bilan bog‘langan ikki qism." },
          why: { en: "I see what you mean, but I'm not convinced that it will work.", ru: "Я понимаю, о чём ты, но не уверен, что это сработает.", uz: "Nima demoqchi ekaningni tushunaman, lekin bu ish berishiga ishonchim komil emas." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Use a friendly, rising tone for suggestions and a soft tone for but.",
          ru: "Послушайте и повторите. Предложения произносите дружелюбно, с повышением тона, а but — мягко.",
          uz: "Tinglang va takrorlang. Takliflarni do‘stona, ko‘tariluvchi ohangda, but ni esa yumshoq ohangda ayting.",
        },
        lines: [
          { voice: "m", text: "Why don't we ask the city to build safe bike lanes?", tr: { ru: "Почему бы не попросить город построить безопасные велодорожки?", uz: "Nega shahardan xavfsiz velosiped yo‘laklari qurishni so‘ramaymiz?" } },
          { voice: "f", text: "How about putting recycling bins in every street?", tr: { ru: "Как насчёт контейнеров для раздельного сбора на каждой улице?", uz: "Har bir ko‘chaga qayta ishlash qutilarini qo‘yish-chi?" } },
          { voice: "m", text: "It would be better if buses ran more often.", tr: { ru: "Было бы лучше, если бы автобусы ходили чаще.", uz: "Avtobuslar tez-tez qatnasa yaxshiroq bo‘lardi." } },
          { voice: "f", text: "I see what you mean, but people need information too.", tr: { ru: "Понимаю, о чём ты, но людям нужна и информация.", uz: "Nima demoqchi ekaningni tushunaman, lekin odamlarga ma’lumot ham kerak." } },
          { voice: "m", text: "I'm not convinced that a ban will work.", tr: { ru: "Я не уверен, что запрет сработает.", uz: "Taqiq ish berishiga ishonchim komil emas." } },
        ],
      },
      {
        t: "speak", mode: "role",
        prompt: {
          en: "Role-play: your friend Timur has some ideas for a greener school. Read your part. Agree with one idea, partly agree with another and suggest something better.",
          ru: "Ролевая игра: у вашего друга Тимура есть идеи, как сделать школу экологичнее. Прочитайте свою роль: согласитесь с одной идеей, частично согласитесь с другой и предложите что-то лучше.",
          uz: "Rolli o‘yin: do‘stingiz Temurda maktabni ekologikroq qilish bo‘yicha g‘oyalar bor. O‘z rolingizni o‘qing: bitta g‘oyaga qo‘shiling, boshqasiga qisman qo‘shiling va yaxshiroq narsa taklif qiling.",
        },
        lines: [
          { who: "Timur", voice: "m", text: "I think we should stop using plastic cups in the canteen.", tr: { ru: "Думаю, нам стоит перестать пользоваться пластиковыми стаканчиками в столовой.", uz: "Menimcha, oshxonada plastik stakanlardan foydalanishni to‘xtatishimiz kerak." } },
          { who: "You", voice: "f", text: "I completely agree. Everyone could bring their own bottle. That way, we'd produce much less waste.", tr: { ru: "Полностью согласна. Каждый мог бы приносить свою бутылку. Так у нас было бы гораздо меньше отходов.", uz: "To‘liq qo‘shilaman. Har kim o‘z idishini olib kelishi mumkin. Shunda ancha kam chiqindi chiqarardik." } },
          { who: "Timur", voice: "m", text: "And the school ought to turn off the heating on Fridays.", tr: { ru: "А ещё школе следует отключать отопление по пятницам.", uz: "Maktab esa juma kunlari isitishni o‘chirishi kerak." } },
          { who: "You", voice: "f", text: "I see what you mean, but it's very cold in January. It would be better if we closed the windows and doors.", tr: { ru: "Понимаю, о чём ты, но в январе очень холодно. Было бы лучше, если бы мы закрывали окна и двери.", uz: "Nima demoqchi ekaningni tushunaman, lekin yanvarda juda sovuq. Deraza va eshiklarni yopib yursak yaxshiroq bo‘lardi." } },
          { who: "Timur", voice: "m", text: "OK, that's fair. Any other ideas?", tr: { ru: "Ладно, справедливо. Ещё идеи есть?", uz: "Mayli, to‘g‘ri. Boshqa g‘oyalar bormi?" } },
          { who: "You", voice: "f", text: "How about starting an eco-club? We could plant trees and organise a recycling competition.", tr: { ru: "Как насчёт эко-клуба? Мы могли бы сажать деревья и устроить конкурс по переработке.", uz: "Eko-klub ochish-chi? Daraxt ekishimiz va qayta ishlash musobaqasini tashkil qilishimiz mumkin." } },
        ],
      },
      {
        t: "write", min: 100,
        prompt: {
          en: "Your school forum asks: \"How can our town become greener?\" Write a post (at least 100 words). Suggest three ideas with reasons, and answer one idea from another student that you don't fully agree with: \"The government should ban all cars.\"",
          ru: "На школьном форуме спрашивают: \"How can our town become greener?\" Напишите пост (не меньше 100 слов). Предложите три идеи с причинами и ответьте на идею другого ученика, с которой вы не совсем согласны: \"The government should ban all cars.\"",
          uz: "Maktab forumida so‘rashyapti: \"How can our town become greener?\" Post yozing (kamida 100 so‘z). Sabablari bilan uchta g‘oya taklif qiling va boshqa o‘quvchining siz to‘liq qo‘shilmaydigan g‘oyasiga javob bering: \"The government should ban all cars.\"",
        },
        tips: [
          { en: "Use at least three different suggestion phrases: We should…, How about…?, It would be better if…", ru: "Используйте не меньше трёх разных фраз-предложений: We should…, How about…?, It would be better if…", uz: "Kamida uchta turli taklif iborasini ishlating: We should…, How about…?, It would be better if…" },
          { en: "Give a reason after each idea: because…, That way…, Otherwise…", ru: "После каждой идеи давайте причину: because…, That way…, Otherwise…", uz: "Har bir g‘oyadan keyin sabab keltiring: because…, That way…, Otherwise…" },
          { en: "Disagree politely: I see what you mean, but… / I'm not convinced that…", ru: "Возражайте вежливо: I see what you mean, but… / I'm not convinced that…", uz: "Xushmuomalalik bilan e’tiroz bildiring: I see what you mean, but… / I'm not convinced that…" },
        ],
        model: "I think there are several simple things our town could do. First, we should plant more trees along the main roads, because they give shade in summer and clean the air. Second, how about putting recycling bins near every school and shop? That way, people wouldn't throw plastic bottles in the street. Third, it would be better if buses ran more often, especially in the evening. Then fewer people would drive. Someone wrote that the government should ban all cars. I see what you mean, but I'm not convinced that a total ban would work. Many people need cars for their jobs. It would be fairer to make the city centre car-free on Sundays.",
        modelTr: {
          ru: "Мне кажется, есть несколько простых вещей, которые мог бы сделать наш город. Во-первых, нам стоит посадить больше деревьев вдоль главных дорог, потому что летом они дают тень и очищают воздух. Во-вторых, как насчёт контейнеров для раздельного сбора возле каждой школы и магазина? Так люди не бросали бы пластиковые бутылки на улице. В-третьих, было бы лучше, если бы автобусы ходили чаще, особенно вечером. Тогда меньше людей ездили бы на машинах. Кто-то написал, что правительству следует запретить все машины. Я понимаю, о чём речь, но не уверен, что полный запрет сработает. Многим людям машина нужна для работы. Было бы справедливее закрывать центр города для машин по воскресеньям.",
          uz: "Menimcha, shahrimiz qila oladigan bir nechta oddiy ishlar bor. Birinchidan, asosiy yo‘llar bo‘ylab ko‘proq daraxt ekishimiz kerak, chunki ular yozda soya beradi va havoni tozalaydi. Ikkinchidan, har bir maktab va do‘kon yoniga qayta ishlash qutilarini qo‘yish-chi? Shunda odamlar plastik butilkalarni ko‘chaga tashlamasdi. Uchinchidan, avtobuslar, ayniqsa kechqurun, tez-tez qatnasa yaxshiroq bo‘lardi. Shunda kamroq odam mashinada yurardi. Kimdir hukumat barcha mashinalarni taqiqlashi kerak deb yozibdi. Nima demoqchi ekanini tushunaman, lekin to‘liq taqiq ish berishiga ishonchim komil emas. Ko‘p odamlarga ish uchun mashina kerak. Yakshanba kunlari shahar markazini mashinalarsiz qilish adolatliroq bo‘lardi.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-env-speak-q1", kind: "mc", instr: CHOOSE,
        prompt: "What about ___ to school by bike?",
        options: ["going", "go", "to go"], answer: 0,
        hint: { en: "What about = How about.", ru: "What about = How about.", uz: "What about = How about." },
        why: { en: "What about / How about + -ing: What about going to school by bike?", ru: "What about / How about + -ing: What about going to school by bike?", uz: "What about / How about + -ing: What about going to school by bike?" },
      },
      {
        id: "b1-env-speak-q2", kind: "fill", instr: FILL_VERB,
        prompt: "It would be better if shops ___ (stop) giving free plastic bags.",
        answer: ["stopped"],
        tr: { ru: "Было бы лучше, если бы магазины перестали давать бесплатные пластиковые пакеты.", uz: "Do‘konlar bepul plastik paket berishni to‘xtatsa yaxshiroq bo‘lardi." },
        hint: { en: "Past simple. Double the p.", ru: "Past simple. Удвойте p.", uz: "Past simple. p ni ikkilantiring." },
        why: { en: "It would be better if + past simple: stopped.", ru: "It would be better if + past simple: stopped.", uz: "It would be better if + past simple: stopped." },
      },
      {
        id: "b1-env-speak-q3", kind: "fix", instr: FIX,
        sentence: "We should using less water in summer.", at: 2, answer: ["use"],
        hint: { en: "should + base verb. Which word is extra?", ru: "should + начальная форма. Какое слово лишнее?", uz: "should + asosiy shakl. Qaysi so‘z ortiqcha?" },
        why: { en: "should is followed by the base verb without to: We should use less water.", ru: "После should — глагол без to: We should use less water.", uz: "should dan keyin to siz fe’l keladi: We should use less water." },
      },
      {
        id: "b1-env-speak-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which phrase shows partial agreement?",
        options: ["That's true, but…", "Absolutely.", "I'm afraid I don't agree."], answer: 0,
        hint: { en: "Agree a little + but.", ru: "Немного согласиться + but.", uz: "Biroz rozi bo‘lish + but." },
        why: { en: "That's true, but… = I agree with part of it, but not all.", ru: "That's true, but… — согласен с частью, но не со всем.", uz: "That's true, but… — bir qismiga qo‘shilaman, lekin hammasiga emas." },
      },
      {
        id: "b1-env-speak-q5", kind: "order", instr: ORDER_Q,
        words: ["Why", "don't", "we", "start", "an", "eco-club?"],
        tr: { ru: "Почему бы нам не открыть эко-клуб?", uz: "Nega eko-klub ochmaymiz?" },
        hint: { en: "Why + don't + we + verb…?", ru: "Why + don't + we + глагол…?", uz: "Why + don't + we + fe’l…?" },
        why: { en: "Why don't we start an eco-club? — a suggestion.", ru: "Why don't we start an eco-club? — предложение.", uz: "Why don't we start an eco-club? — taklif." },
      },
    ],
  },
  {
    id: "b1-report-write", level: "b1", unit: "b1-u14", title: "Writing: a simple report",
    mins: 25, skills: ["writing", "reading", "grammar"],
    goal: {
      en: "You will be able to write a short report based on a survey: a clear title, an introduction with the aim, findings under headings, and recommendations, in a formal, neutral style.",
      ru: "Вы научитесь писать короткий отчёт по результатам опроса: с понятным заголовком, введением с целью, результатами под подзаголовками и рекомендациями, в официальном нейтральном стиле.",
      uz: "Siz so‘rovnoma asosida qisqa hisobot yozishni o‘rganasiz: aniq sarlavha, maqsad ko‘rsatilgan kirish qismi, sarlavhalar ostidagi natijalar va tavsiyalar bilan, rasmiy va neytral uslubda.",
    },
    blocks: [
      {
        t: "explain",
        head: { en: "The structure of a report", ru: "Структура отчёта", uz: "Hisobotning tuzilishi" },
        body: {
          en: "A report gives facts to a reader who must make a decision: a head teacher, a manager or a city council. It is not a story or an essay. The reader must find information quickly, so a report has a title and headings. A typical plan: Title (Report on…) → Introduction (the aim of the report and where the information comes from) → Findings (two or three sections with headings, each about one topic, with numbers) → Recommendations (what should be done) → Conclusion (one or two sentences). Bullet points are fine for recommendations.",
          ru: "Отчёт сообщает факты читателю, который должен принять решение: директору школы, руководителю или городскому совету. Это не рассказ и не эссе. Читатель должен быстро найти информацию, поэтому у отчёта есть заголовок и подзаголовки. Типичный план: Заголовок (Report on…) → Введение (цель отчёта и откуда взяты данные) → Результаты (два-три раздела с подзаголовками, каждый об одной теме, с цифрами) → Рекомендации (что нужно сделать) → Заключение (одно-два предложения). Для рекомендаций можно использовать списки.",
          uz: "Hisobot qaror qabul qilishi kerak bo‘lgan o‘quvchiga — maktab direktori, rahbar yoki shahar kengashiga faktlarni yetkazadi. Bu hikoya yoki insho emas. O‘quvchi ma’lumotni tez topishi kerak, shuning uchun hisobotda sarlavha va kichik sarlavhalar bo‘ladi. Odatiy reja: Sarlavha (Report on…) → Kirish (hisobot maqsadi va ma’lumot qayerdan olingani) → Natijalar (har biri bitta mavzu haqida, raqamlar bilan, sarlavhali ikki-uch bo‘lim) → Tavsiyalar (nima qilish kerak) → Xulosa (bir-ikki gap). Tavsiyalar uchun ro‘yxatdan foydalansa bo‘ladi.",
        },
        rules: [
          {
            en: "Introduction: The aim of this report is to… / The purpose of this report is to… / This report is based on a survey of…",
            ru: "Введение: The aim of this report is to… / The purpose of this report is to… / This report is based on a survey of…",
            uz: "Kirish: The aim of this report is to… / The purpose of this report is to… / This report is based on a survey of…",
          },
          {
            en: "Recommendations: It is recommended that the school should… / The school should consider + -ing… / I would recommend + -ing…",
            ru: "Рекомендации: It is recommended that the school should… / The school should consider + -ing… / I would recommend + -ing…",
            uz: "Tavsiyalar: It is recommended that the school should… / The school should consider + -ing… / I would recommend + -ing…",
          },
          {
            en: "Conclusion: In conclusion, … / Overall, … Don't add new information in the conclusion.",
            ru: "Заключение: In conclusion, … / Overall, … Не добавляйте в заключение новую информацию.",
            uz: "Xulosa: In conclusion, … / Overall, … Xulosaga yangi ma’lumot qo‘shmang.",
          },
        ],
        pattern: "Title → Introduction (aim) → Findings (headings) → Recommendations → Conclusion",
      },
      {
        t: "explain",
        head: { en: "Formal, neutral style", ru: "Официальный нейтральный стиль", uz: "Rasmiy neytral uslub" },
        body: {
          en: "A report sounds objective: it reports what was found, not your feelings. Use impersonal language: It was found that…, The survey showed that…, Most students said that…. The passive is useful because the person doing the action is not important: Paper is collected once a week. The survey was carried out in October. Avoid contractions (don't → do not), chatty words (kids, lots of, stuff, really) and personal phrases like I think or I feel, except in the recommendations.",
          ru: "Отчёт звучит объективно: он сообщает, что было выяснено, а не ваши чувства. Используйте безличные конструкции: It was found that…, The survey showed that…, Most students said that…. Полезен пассивный залог, потому что неважно, кто действует: Paper is collected once a week. The survey was carried out in October. Избегайте сокращений (don't → do not), разговорных слов (kids, lots of, stuff, really) и личных фраз вроде I think или I feel — разве что в рекомендациях.",
          uz: "Hisobot xolis eshitiladi: u sizning his-tuyg‘ularingizni emas, nima aniqlanganini bayon qiladi. Shaxssiz iboralardan foydalaning: It was found that…, The survey showed that…, Most students said that…. Majhul nisbat foydali, chunki harakatni kim bajargani muhim emas: Paper is collected once a week. The survey was carried out in October. Qisqartmalardan (don't → do not), so‘zlashuv so‘zlaridan (kids, lots of, stuff, really) va I think, I feel kabi shaxsiy iboralardan qoching — tavsiyalardan tashqari.",
        },
        rules: [
          {
            en: "informal → formal: lots of → many / a large number of; kids → students / children; get → receive / obtain; a bit → slightly; really important → very important / essential.",
            ru: "разговорное → официальное: lots of → many / a large number of; kids → students / children; get → receive / obtain; a bit → slightly; really important → very important / essential.",
            uz: "so‘zlashuv → rasmiy: lots of → many / a large number of; kids → students / children; get → receive / obtain; a bit → slightly; really important → very important / essential.",
          },
          {
            en: "Past tense for what happened in the survey (Students said that…, 78 per cent agreed); present tense for the situation now (The school has paper bins in every classroom).",
            ru: "Прошедшее время — для того, что происходило в опросе (Students said that…, 78 per cent agreed); настоящее — для нынешней ситуации (The school has paper bins in every classroom).",
            uz: "So‘rovnomada bo‘lgan narsalar uchun o‘tgan zamon (Students said that…, 78 per cent agreed); hozirgi holat uchun hozirgi zamon (The school has paper bins in every classroom).",
          },
        ],
        pattern: "It was found that… · The survey showed that… · The majority of students said that…",
      },
      {
        t: "explain",
        head: { en: "Reporting numbers", ru: "Как передавать цифры", uz: "Raqamlarni qanday ifodalash kerak" },
        body: {
          en: "Reports use numbers, but too many figures are hard to read. Mix exact numbers with words: the majority of (more than half), almost half, around a third, a quarter, only a few, nobody. You can give both: The majority of students (78 per cent) said that recycling was important.",
          ru: "В отчётах используются цифры, но слишком много чисел трудно читать. Чередуйте точные числа со словами: the majority of (больше половины), almost half (почти половина), around a third (около трети), a quarter (четверть), only a few (лишь немногие), nobody (никто). Можно давать и то и другое: The majority of students (78 per cent) said that recycling was important.",
          uz: "Hisobotlarda raqamlar ishlatiladi, lekin juda ko‘p raqamni o‘qish qiyin. Aniq raqamlarni so‘zlar bilan almashtirib turing: the majority of (yarmidan ko‘pi), almost half (deyarli yarmi), around a third (taxminan uchdan biri), a quarter (to‘rtdan biri), only a few (faqat bir nechtasi), nobody (hech kim). Ikkalasini ham berish mumkin: The majority of students (78 per cent) said that recycling was important.",
        },
        rules: [
          {
            en: "Write per cent (British) as two words, with no -s: 35 per cent (not \"35 percents\").",
            ru: "Пишите per cent (британский вариант) двумя словами и без -s: 35 per cent (не \"35 percents\").",
            uz: "per cent (britancha) ni ikki so‘z bilan va -s siz yozing: 35 per cent (\"35 percents\" emas).",
          },
          {
            en: "Most students / Most of the students — not \"The most of students\". The majority of + plural noun + plural verb: The majority of students were…",
            ru: "Most students / Most of the students — а не \"The most of students\". The majority of + существительное во мн. ч. + глагол во мн. ч.: The majority of students were…",
            uz: "Most students / Most of the students — \"The most of students\" emas. The majority of + ko‘plikdagi ot + ko‘plikdagi fe’l: The majority of students were…",
          },
        ],
        pattern: "the majority (78 per cent) · almost half · around a third · a quarter · only a few",
      },
      {
        t: "reading",
        title: "Model report: recycling at School No. 21",
        text: "Report on recycling at School No. 21\n\nIntroduction\nThe aim of this report is to describe how students at School No. 21 deal with waste and to suggest ways to improve recycling. The report is based on a survey of 200 students from Years 7 to 11, which was carried out in October.\n\nThe current situation\nThe school has bins for paper in every classroom, but there are no bins for plastic or glass. Paper is collected once a week by a local company. It was found that most plastic bottles are thrown away with ordinary rubbish.\n\nStudents' attitudes\nThe majority of students (78 per cent) said that recycling was important. However, only 35 per cent recycle regularly at home. Many students explained that they did not know which items could be recycled. Around a quarter complained that the paper bins were often full.\n\nRecommendations\nBased on these findings, the school should:\n• put plastic recycling bins in the canteen and the corridors;\n• ask the company to collect paper twice a week;\n• organise a short information campaign during class hours.\nIt is also recommended that the eco-club should repeat the survey in the spring.\n\nConclusion\nStudents clearly care about the environment, but they need better facilities and clearer information. If these recommendations are followed, the amount of waste the school sends to landfill should fall significantly.",
        tr: {
          ru: "Отчёт о переработке отходов в школе № 21\n\nВведение\nЦель этого отчёта — описать, как ученики школы № 21 обращаются с отходами, и предложить способы улучшить переработку. Отчёт основан на опросе 200 учеников 7–11 классов, который был проведён в октябре.\n\nНынешняя ситуация\nВ школе в каждом классе есть контейнеры для бумаги, но нет контейнеров для пластика и стекла. Бумагу раз в неделю вывозит местная компания. Было выяснено, что большинство пластиковых бутылок выбрасывается вместе с обычным мусором.\n\nОтношение учеников\nБольшинство учеников (78 процентов) сказали, что переработка важна. Однако только 35 процентов регулярно сортируют отходы дома. Многие ученики объяснили, что не знают, какие вещи можно перерабатывать. Около четверти пожаловались, что контейнеры для бумаги часто переполнены.\n\nРекомендации\nНа основании этих результатов школе следует:\n• поставить контейнеры для пластика в столовой и коридорах;\n• попросить компанию вывозить бумагу два раза в неделю;\n• провести короткую информационную кампанию на классных часах.\nТакже рекомендуется, чтобы эко-клуб повторил опрос весной.\n\nЗаключение\nУченикам явно небезразлична окружающая среда, но им нужны лучшие условия и более понятная информация. Если эти рекомендации будут выполнены, количество отходов, которые школа отправляет на свалку, должно значительно сократиться.",
          uz: "21-maktabda chiqindilarni qayta ishlash bo‘yicha hisobot\n\nKirish\nUshbu hisobotning maqsadi — 21-maktab o‘quvchilari chiqindilar bilan qanday munosabatda bo‘lishini tasvirlash va qayta ishlashni yaxshilash yo‘llarini taklif qilish. Hisobot oktabrda o‘tkazilgan 7–11-sinflarning 200 nafar o‘quvchisi o‘rtasidagi so‘rovnomaga asoslangan.\n\nHozirgi holat\nMaktabda har bir sinfda qog‘oz uchun qutilar bor, lekin plastik va shisha uchun qutilar yo‘q. Qog‘ozni haftada bir marta mahalliy kompaniya olib ketadi. Plastik butilkalarning ko‘pchiligi oddiy axlat bilan birga tashlab yuborilishi aniqlandi.\n\nO‘quvchilarning munosabati\nO‘quvchilarning ko‘pchiligi (78 foiz) qayta ishlash muhim ekanini aytdi. Biroq faqat 35 foizi uyda muntazam ravishda chiqindilarni ajratadi. Ko‘p o‘quvchilar qaysi narsalarni qayta ishlash mumkinligini bilmasliklarini tushuntirdi. Taxminan to‘rtdan biri qog‘oz qutilari ko‘pincha to‘lib qolishidan shikoyat qildi.\n\nTavsiyalar\nUshbu natijalarga asoslanib, maktab:\n• oshxona va yo‘laklarga plastik uchun qayta ishlash qutilarini qo‘yishi;\n• kompaniyadan qog‘ozni haftada ikki marta olib ketishni so‘rashi;\n• sinf soatlarida qisqa axborot kampaniyasini tashkil qilishi kerak.\nShuningdek, eko-klub bahorda so‘rovnomani takrorlashi tavsiya etiladi.\n\nXulosa\nO‘quvchilar atrof-muhitga befarq emasligi aniq, lekin ularga yaxshiroq sharoit va aniqroq ma’lumot kerak. Agar ushbu tavsiyalarga amal qilinsa, maktab chiqindi poligoniga yuboradigan chiqindilar miqdori sezilarli darajada kamayishi kerak.",
        },
        note: {
          en: "Notice: a title and a heading for each section; numbers from the survey; impersonal language (It was found that…, is collected); no contractions; recommendations as bullet points with base verbs (put, ask, organise).",
          ru: "Обратите внимание: заголовок и подзаголовок у каждого раздела; цифры из опроса; безличные конструкции (It was found that…, is collected); без сокращений; рекомендации списком с глаголами в начальной форме (put, ask, organise).",
          uz: "E’tibor bering: sarlavha va har bir bo‘limning kichik sarlavhasi; so‘rovnomadan olingan raqamlar; shaxssiz iboralar (It was found that…, is collected); qisqartmalar yo‘q; tavsiyalar asosiy shakldagi fe’llar bilan ro‘yxat ko‘rinishida (put, ask, organise).",
        },
      },
      {
        t: "examples",
        items: [
          { en: "The aim of this report is to describe how students deal with waste.", hl: "The aim of this report is to", tr: { ru: "Цель этого отчёта — описать, как ученики обращаются с отходами.", uz: "Ushbu hisobotning maqsadi — o‘quvchilar chiqindilar bilan qanday munosabatda bo‘lishini tasvirlash." } },
          { en: "The report is based on a survey of 200 students.", hl: "is based on a survey of", tr: { ru: "Отчёт основан на опросе 200 учеников.", uz: "Hisobot 200 nafar o‘quvchi o‘rtasidagi so‘rovnomaga asoslangan." } },
          { en: "The survey was carried out in October.", hl: "was carried out", tr: { ru: "Опрос был проведён в октябре.", uz: "So‘rovnoma oktabrda o‘tkazildi." }, note: { en: "carry out a survey / research / a plan = do it. Passive: was carried out.", ru: "carry out a survey / research / a plan — проводить. Пассив: was carried out.", uz: "carry out a survey / research / a plan — o‘tkazmoq. Majhul: was carried out." } },
          { en: "It was found that most plastic bottles are thrown away.", hl: "It was found that", tr: { ru: "Было выяснено, что большинство пластиковых бутылок выбрасывается.", uz: "Plastik butilkalarning ko‘pchiligi tashlab yuborilishi aniqlandi." } },
          { en: "Paper is collected once a week by a local company.", hl: "is collected", tr: { ru: "Бумагу раз в неделю вывозит местная компания.", uz: "Qog‘ozni haftada bir marta mahalliy kompaniya olib ketadi." } },
          { en: "The majority of students (78 per cent) said that recycling was important.", hl: "The majority of students", tr: { ru: "Большинство учеников (78 процентов) сказали, что переработка важна.", uz: "O‘quvchilarning ko‘pchiligi (78 foiz) qayta ishlash muhim ekanini aytdi." } },
          { en: "Around a quarter complained that the bins were often full.", hl: "Around a quarter", tr: { ru: "Около четверти жаловались, что контейнеры часто переполнены.", uz: "Taxminan to‘rtdan biri qutilar ko‘pincha to‘lib qolishidan shikoyat qildi." } },
          { en: "Many students did not know which items could be recycled.", hl: "did not know", tr: { ru: "Многие ученики не знали, какие вещи можно перерабатывать.", uz: "Ko‘p o‘quvchilar qaysi narsalarni qayta ishlash mumkinligini bilmasdi." }, note: { en: "Full form did not, not didn't — reports avoid contractions.", ru: "Полная форма did not, а не didn't — в отчётах сокращений избегают.", uz: "didn't emas, to‘liq shakl did not — hisobotlarda qisqartmalardan qochiladi." } },
          { en: "It is recommended that the school should buy more bins.", hl: "It is recommended that", tr: { ru: "Рекомендуется, чтобы школа купила больше контейнеров.", uz: "Maktab ko‘proq quti sotib olishi tavsiya etiladi." } },
          { en: "The school should consider organising an information campaign.", hl: "should consider organising", tr: { ru: "Школе следует рассмотреть возможность проведения информационной кампании.", uz: "Maktab axborot kampaniyasini tashkil qilishni ko‘rib chiqishi kerak." } },
          { en: "In conclusion, students care about the environment but need better facilities.", hl: "In conclusion", tr: { ru: "В заключение: ученикам небезразлична окружающая среда, но им нужны лучшие условия.", uz: "Xulosa qilib aytganda, o‘quvchilar atrof-muhitga befarq emas, lekin ularga yaxshiroq sharoit kerak." } },
        ],
      },
      {
        t: "vocab",
        words: [
          { w: "report", ipa: "/rɪˈpɔːt/", pos: "noun", def: { en: "a document that gives facts about a topic, often with recommendations", ru: "документ с фактами по теме, часто с рекомендациями; отчёт", uz: "biror mavzu bo‘yicha faktlar, ko‘pincha tavsiyalar ham berilgan hujjat; hisobot" }, tr: { ru: "отчёт", uz: "hisobot" }, ex: "The manager asked me to write a report on the project.", exTr: { ru: "Руководитель попросил меня написать отчёт о проекте.", uz: "Rahbar mendan loyiha haqida hisobot yozishni so‘radi." } },
          { w: "aim", ipa: "/eɪm/", pos: "noun", def: { en: "what you want to achieve; purpose", ru: "то, чего вы хотите достичь; цель", uz: "erishmoqchi bo‘lgan narsangiz; maqsad" }, tr: { ru: "цель", uz: "maqsad" }, ex: "The aim of the project is to save water.", exTr: { ru: "Цель проекта — сэкономить воду.", uz: "Loyihaning maqsadi — suvni tejash." } },
          { w: "survey", ipa: "/ˈsɜː.veɪ/", pos: "noun", def: { en: "a set of questions you ask many people to learn what they think or do", ru: "набор вопросов, которые задают многим людям, чтобы узнать их мнение; опрос", uz: "ko‘p odamlarning fikri yoki odatlarini bilish uchun beriladigan savollar; so‘rovnoma" }, tr: { ru: "опрос", uz: "so‘rovnoma" }, ex: "We did a survey of 50 families.", exTr: { ru: "Мы провели опрос 50 семей.", uz: "Biz 50 ta oila o‘rtasida so‘rovnoma o‘tkazdik." } },
          { w: "carry out", ipa: "/ˌkær.i ˈaʊt/", pos: "phrasal verb", def: { en: "to do a piece of work, such as a survey or research", ru: "выполнять работу, например опрос или исследование; проводить", uz: "so‘rovnoma yoki tadqiqot kabi ishni bajarmoq; o‘tkazmoq" }, tr: { ru: "проводить", uz: "o‘tkazmoq" }, ex: "The students carried out a survey in their school.", exTr: { ru: "Ученики провели опрос в своей школе.", uz: "O‘quvchilar maktablarida so‘rovnoma o‘tkazishdi." } },
          { w: "findings", ipa: "/ˈfaɪn.dɪŋz/", pos: "noun (plural)", def: { en: "the information you discover from a survey or study", ru: "информация, полученная в ходе опроса или исследования; результаты", uz: "so‘rovnoma yoki tadqiqot natijasida topilgan ma’lumot; natijalar" }, tr: { ru: "результаты, выводы", uz: "natijalar" }, ex: "The findings show that most people walk to work.", exTr: { ru: "Результаты показывают, что большинство людей ходят на работу пешком.", uz: "Natijalar ko‘pchilik ishga piyoda borishini ko‘rsatadi." } },
          { w: "majority", ipa: "/məˈdʒɒr.ə.ti/", pos: "noun", def: { en: "more than half of a group", ru: "больше половины группы; большинство", uz: "guruhning yarmidan ko‘pi; ko‘pchilik" }, tr: { ru: "большинство", uz: "ko‘pchilik" }, ex: "The majority of students voted for the new rule.", exTr: { ru: "Большинство учеников проголосовали за новое правило.", uz: "O‘quvchilarning ko‘pchiligi yangi qoidaga ovoz berdi." } },
          { w: "attitude", ipa: "/ˈæt.ɪ.tʃuːd/", pos: "noun", def: { en: "what you think and feel about something", ru: "то, что вы думаете и чувствуете о чём-то; отношение", uz: "biror narsa haqida nima o‘ylashingiz va his qilishingiz; munosabat" }, tr: { ru: "отношение", uz: "munosabat" }, ex: "Young people's attitude to recycling is changing.", exTr: { ru: "Отношение молодёжи к переработке меняется.", uz: "Yoshlarning qayta ishlashga munosabati o‘zgarmoqda." } },
          { w: "lack", ipa: "/læk/", pos: "noun", def: { en: "when there is not enough of something (a lack of + noun)", ru: "когда чего-то не хватает (a lack of + существительное); нехватка", uz: "biror narsa yetishmasligi (a lack of + ot); tanqislik" }, tr: { ru: "нехватка", uz: "yetishmovchilik" }, ex: "The main problem is a lack of information.", exTr: { ru: "Главная проблема — нехватка информации.", uz: "Asosiy muammo — ma’lumot yetishmasligi." } },
          { w: "facilities", ipa: "/fəˈsɪl.ə.tiz/", pos: "noun (plural)", def: { en: "buildings, equipment or services for a particular purpose", ru: "здания, оборудование или услуги для определённой цели; условия, оснащение", uz: "ma’lum maqsad uchun binolar, jihozlar yoki xizmatlar; sharoitlar" }, tr: { ru: "условия, оснащение", uz: "sharoitlar, jihozlar" }, ex: "The new school has excellent sports facilities.", exTr: { ru: "В новой школе отличные спортивные сооружения.", uz: "Yangi maktabda ajoyib sport inshootlari bor." } },
          { w: "recommend", ipa: "/ˌrek.əˈmend/", pos: "verb", def: { en: "to say that something should be done", ru: "советовать, что нужно сделать; рекомендовать", uz: "biror ishni qilish kerakligini aytmoq; tavsiya qilmoq" }, tr: { ru: "рекомендовать", uz: "tavsiya qilmoq" }, ex: "We recommend buying more bins.", exTr: { ru: "Мы рекомендуем купить больше контейнеров.", uz: "Ko‘proq quti sotib olishni tavsiya qilamiz." } },
          { w: "regularly", ipa: "/ˈreɡ.jə.lə.li/", pos: "adverb", def: { en: "often, at the same times", ru: "часто, через равные промежутки; регулярно", uz: "tez-tez, bir xil vaqtlarda; muntazam" }, tr: { ru: "регулярно", uz: "muntazam" }, ex: "Only a third of families recycle regularly.", exTr: { ru: "Только треть семей регулярно сортируют отходы.", uz: "Oilalarning faqat uchdan biri muntazam ravishda chiqindilarni ajratadi." } },
          { w: "significantly", ipa: "/sɪɡˈnɪf.ɪ.kənt.li/", pos: "adverb", def: { en: "by a large or important amount", ru: "на большую или важную величину; значительно", uz: "katta yoki muhim miqdorda; sezilarli darajada" }, tr: { ru: "значительно", uz: "sezilarli darajada" }, ex: "The amount of waste fell significantly.", exTr: { ru: "Количество отходов значительно сократилось.", uz: "Chiqindilar miqdori sezilarli darajada kamaydi." } },
        ],
      },
      {
        t: "mistakes",
        items: [
          { wrong: "I think the school should buy more bins.", right: "It is recommended that the school should buy more bins.", why: { en: "Reports prefer impersonal language. Save I for the end, if at all.", ru: "В отчётах предпочитают безличные конструкции. I — разве что в конце.", uz: "Hisobotlarda shaxssiz iboralar afzal. I ni faqat oxirida, zarur bo‘lsa ishlating." } },
          { wrong: "Students don't recycle at home.", right: "Students do not recycle at home.", why: { en: "No contractions in a formal report: do not, cannot, it is.", ru: "В официальном отчёте нет сокращений: do not, cannot, it is.", uz: "Rasmiy hisobotda qisqartmalar bo‘lmaydi: do not, cannot, it is." } },
          { wrong: "The most of students said yes.", right: "Most students said yes.", why: { en: "Say Most students or Most of the students, without \"The\" at the start.", ru: "Говорите Most students или Most of the students — без \"The\" в начале.", uz: "Most students yoki Most of the students deng — boshida \"The\" siz." } },
          { wrong: "Only 35 percents of students recycle.", right: "Only 35 per cent of students recycle.", why: { en: "per cent never takes -s, and in British English it is two words.", ru: "per cent никогда не получает -s, а в британском английском пишется двумя словами.", uz: "per cent hech qachon -s olmaydi, britancha inglizchada ikki so‘z bilan yoziladi." } },
          { wrong: "Lots of kids gave us informations.", right: "Many students gave us information.", why: { en: "lots of and kids are informal; information is uncountable (no -s).", ru: "lots of и kids — разговорные; information — неисчисляемое (без -s).", uz: "lots of va kids — so‘zlashuv so‘zlari; information sanalmaydi (-s olmaydi)." } },
          { wrong: "It is recommend that the school repeats the survey.", right: "It is recommended that the school should repeat the survey.", why: { en: "Passive: It is recommended (past participle -ed).", ru: "Пассив: It is recommended (третья форма с -ed).", uz: "Majhul nisbat: It is recommended (uchinchi shakl, -ed)." } },
        ],
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e1", kind: "match",
          instr: { en: "Match each part of a report to what it does.", ru: "Соедините каждую часть отчёта с её задачей.", uz: "Hisobotning har bir qismini vazifasi bilan moslang." },
          pairs: [
            { en: "Title", m: { en: "tells the reader the topic", ru: "называет тему", uz: "mavzuni aytadi" } },
            { en: "Introduction", m: { en: "gives the aim and the source of information", ru: "сообщает цель и источник данных", uz: "maqsad va ma’lumot manbasini beradi" } },
            { en: "Findings", m: { en: "present the facts and numbers under headings", ru: "излагают факты и цифры под подзаголовками", uz: "faktlar va raqamlarni sarlavhalar ostida beradi" } },
            { en: "Recommendations", m: { en: "say what should be done", ru: "говорят, что нужно сделать", uz: "nima qilish kerakligini aytadi" } },
            { en: "Conclusion", m: { en: "sums up the main point briefly", ru: "кратко подводит итог", uz: "asosiy fikrni qisqacha yakunlaydi" } },
          ],
          hint: { en: "Think of the order of the model report.", ru: "Вспомните порядок в образце отчёта.", uz: "Namuna hisobotdagi tartibni eslang." },
          why: { en: "Title = topic; Introduction = aim + source; Findings = facts; Recommendations = actions; Conclusion = short summary.", ru: "Title — тема; Introduction — цель + источник; Findings — факты; Recommendations — действия; Conclusion — краткий итог.", uz: "Title — mavzu; Introduction — maqsad + manba; Findings — faktlar; Recommendations — harakatlar; Conclusion — qisqa xulosa." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e2", kind: "mc",
          instr: { en: "Answer the question about the model report.", ru: "Ответьте на вопрос об образце отчёта.", uz: "Namuna hisobot haqidagi savolga javob bering." },
          prompt: "How many students took part in the survey?",
          options: ["200", "78", "35", "21"], answer: 0,
          wrong: { 1: { en: "78 is a percentage: 78 per cent said recycling was important.", ru: "78 — это проценты: 78 процентов сказали, что переработка важна.", uz: "78 — bu foiz: 78 foizi qayta ishlash muhim dedi." } },
          hint: { en: "Look at the introduction.", ru: "Посмотрите на введение.", uz: "Kirish qismiga qarang." },
          why: { en: "The report is based on a survey of 200 students.", ru: "Отчёт основан на опросе 200 учеников.", uz: "Hisobot 200 nafar o‘quvchi o‘rtasidagi so‘rovnomaga asoslangan." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e3", kind: "multi",
          instr: { en: "Choose all the problems that the model report mentions.", ru: "Выберите все проблемы, упомянутые в образце отчёта.", uz: "Namuna hisobotda tilga olingan barcha muammolarni tanlang." },
          prompt: "Which problems did the survey find?",
          options: [
            "There are no bins for plastic or glass.",
            "Many students do not know what can be recycled.",
            "The paper bins are often full.",
            "Students think recycling is not important.",
            "The local company refuses to collect paper.",
          ],
          answer: [0, 1, 2],
          hint: { en: "Read The current situation and Students' attitudes.", ru: "Прочитайте разделы The current situation и Students' attitudes.", uz: "The current situation va Students' attitudes bo‘limlarini o‘qing." },
          why: { en: "No plastic/glass bins, not knowing what to recycle and full paper bins are mentioned. In fact 78 per cent think recycling is important, and the company collects paper once a week.", ru: "Упомянуты: нет контейнеров для пластика/стекла, незнание, что перерабатывать, переполненные контейнеры. На деле 78 процентов считают переработку важной, а компания вывозит бумагу раз в неделю.", uz: "Plastik/shisha qutilari yo‘qligi, nimani qayta ishlashni bilmaslik va to‘lib qolgan qutilar tilga olingan. Aslida 78 foiz qayta ishlashni muhim deb biladi, kompaniya esa qog‘ozni haftada bir marta olib ketadi." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e4", kind: "mc",
          instr: { en: "Choose the best sentence for a formal report.", ru: "Выберите лучшее предложение для официального отчёта.", uz: "Rasmiy hisobot uchun eng yaxshi gapni tanlang." },
          prompt: "Which sentence is the best introduction?",
          options: [
            "The aim of this report is to describe how students travel to school.",
            "Hi! I'm going to tell you about how kids get to school.",
            "I really love walking to school, and here's why.",
          ], answer: 0,
          wrong: {
            1: { en: "Too informal: Hi!, kids, get, and a contraction.", ru: "Слишком разговорно: Hi!, kids, get и сокращение.", uz: "Juda norasmiy: Hi!, kids, get va qisqartma." },
            2: { en: "This is a personal opinion, not the aim of a report.", ru: "Это личное мнение, а не цель отчёта.", uz: "Bu shaxsiy fikr, hisobot maqsadi emas." },
          },
          hint: { en: "Start with the aim, in neutral language.", ru: "Начните с цели, нейтральным языком.", uz: "Maqsaddan, neytral tilda boshlang." },
          why: { en: "The aim of this report is to… is the standard, neutral opening.", ru: "The aim of this report is to… — стандартное нейтральное начало.", uz: "The aim of this report is to… — standart, neytral boshlanish." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e5", kind: "multi",
          instr: { en: "Choose all the sentences that are suitable for a formal report.", ru: "Выберите все предложения, подходящие для официального отчёта.", uz: "Rasmiy hisobotga mos keladigan barcha gaplarni tanlang." },
          prompt: "Which sentences have the right style?",
          options: [
            "It was found that most bottles are thrown away.",
            "Lots of kids don't care about rubbish.",
            "The survey was carried out in October.",
            "Around a third of students cycle to school.",
            "Honestly, the canteen is a total mess.",
          ],
          answer: [0, 2, 3],
          hint: { en: "Look for informal words and contractions.", ru: "Ищите разговорные слова и сокращения.", uz: "So‘zlashuv so‘zlari va qisqartmalarni qidiring." },
          why: { en: "Impersonal and neutral: It was found that…, was carried out, Around a third. \"Lots of kids don't\" and \"Honestly… a total mess\" are informal.", ru: "Безлично и нейтрально: It was found that…, was carried out, Around a third. \"Lots of kids don't\" и \"Honestly… a total mess\" — разговорные.", uz: "Shaxssiz va neytral: It was found that…, was carried out, Around a third. \"Lots of kids don't\" va \"Honestly… a total mess\" — norasmiy." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e6", kind: "fill",
          instr: { en: "Complete the report sentence with one word.", ru: "Дополните предложение из отчёта одним словом.", uz: "Hisobot gapini bitta so‘z bilan to‘ldiring." },
          prompt: "The ___ of this report is to suggest ways to save energy at school.",
          answer: ["aim", "purpose"],
          tr: { ru: "Цель этого отчёта — предложить способы экономии энергии в школе.", uz: "Ushbu hisobotning maqsadi — maktabda energiyani tejash yo‘llarini taklif qilish." },
          hint: { en: "A noun meaning \"what you want to achieve\".", ru: "Существительное со значением «то, чего хотите достичь».", uz: "«Erishmoqchi bo‘lgan narsa» ma’nosidagi ot." },
          why: { en: "The aim (or purpose) of this report is to…", ru: "The aim (или purpose) of this report is to…", uz: "The aim (yoki purpose) of this report is to…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e7", kind: "fill",
          instr: { en: "Complete the report sentence with one word.", ru: "Дополните предложение из отчёта одним словом.", uz: "Hisobot gapini bitta so‘z bilan to‘ldiring." },
          prompt: "This report is based on a ___ of 150 students and 20 teachers.",
          answer: ["survey", "questionnaire"],
          tr: { ru: "Этот отчёт основан на опросе 150 учеников и 20 учителей.", uz: "Ushbu hisobot 150 nafar o‘quvchi va 20 nafar o‘qituvchi o‘rtasidagi so‘rovnomaga asoslangan." },
          hint: { en: "A set of questions for many people.", ru: "Набор вопросов для многих людей.", uz: "Ko‘p odamlar uchun savollar to‘plami." },
          why: { en: "a survey of + number of people.", ru: "a survey of + число людей.", uz: "a survey of + odamlar soni." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e8", kind: "fill",
          instr: { en: "Write the correct form of the word in brackets.", ru: "Напишите правильную форму слова в скобках.", uz: "Qavs ichidagi so‘zning to‘g‘ri shaklini yozing." },
          prompt: "It is ___ (recommend) that the school should install more water fountains.",
          answer: ["recommended"],
          tr: { ru: "Рекомендуется, чтобы школа установила больше питьевых фонтанчиков.", uz: "Maktabga ko‘proq ichimlik suvi favvorachalarini o‘rnatish tavsiya etiladi." },
          hint: { en: "It is + past participle (passive).", ru: "It is + третья форма (пассив).", uz: "It is + uchinchi shakl (majhul)." },
          why: { en: "Passive: It is recommended that…", ru: "Пассив: It is recommended that…", uz: "Majhul nisbat: It is recommended that…" },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e9", kind: "mc", instr: CHOOSE,
          prompt: "Informal: \"Lots of kids walk to school.\" → Formal: \"___ walk to school.\"",
          options: ["Many students", "Loads of kids", "A lot of guys"], answer: 0,
          hint: { en: "Replace both informal words.", ru: "Замените оба разговорных слова.", uz: "Ikkala norasmiy so‘zni ham almashtiring." },
          why: { en: "lots of → many; kids → students.", ru: "lots of → many; kids → students.", uz: "lots of → many; kids → students." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e10", kind: "fix", instr: FIX,
          sentence: "The majority of students said that the bins was often full.", at: 8, answer: ["were"],
          hint: { en: "bins is plural.", ru: "bins — множественное число.", uz: "bins — ko‘plik." },
          why: { en: "the bins (plural) → were: the bins were often full.", ru: "the bins (мн. ч.) → were: the bins were often full.", uz: "the bins (ko‘plik) → were: the bins were often full." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e11", kind: "fix", instr: FIX,
          sentence: "The survey was carry out in October.", at: 3, answer: ["carried"],
          hint: { en: "Passive: was + past participle.", ru: "Пассив: was + третья форма.", uz: "Majhul: was + uchinchi shakl." },
          why: { en: "was + past participle: The survey was carried out in October.", ru: "was + третья форма: The survey was carried out in October.", uz: "was + uchinchi shakl: The survey was carried out in October." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e12", kind: "fix", instr: FIX,
          sentence: "Many students did not know which items could be recycle.", at: 9, answer: ["recycled"],
          hint: { en: "could be + past participle.", ru: "could be + третья форма.", uz: "could be + uchinchi shakl." },
          why: { en: "Passive with a modal: could be recycled.", ru: "Пассив с модальным глаголом: could be recycled.", uz: "Modal fe’l bilan majhul nisbat: could be recycled." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e13", kind: "order", instr: ORDER,
          words: ["This", "report", "describes", "how", "students", "deal", "with", "waste."],
          tr: { ru: "Этот отчёт описывает, как ученики обращаются с отходами.", uz: "Ushbu hisobot o‘quvchilar chiqindilar bilan qanday munosabatda bo‘lishini tasvirlaydi." },
          hint: { en: "This report + verb + how + subject + verb.", ru: "This report + глагол + how + подлежащее + глагол.", uz: "This report + fe’l + how + ega + fe’l." },
          why: { en: "After how, use statement word order: how students deal with waste.", ru: "После how — прямой порядок слов: how students deal with waste.", uz: "how dan keyin darak gap tartibi: how students deal with waste." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e14", kind: "mc",
          instr: { en: "Answer the question about the model report.", ru: "Ответьте на вопрос об образце отчёта.", uz: "Namuna hisobot haqidagi savolga javob bering." },
          prompt: "Which recommendation is NOT in the model report?",
          options: ["Ban plastic bottles at school", "Put plastic bins in the canteen and corridors", "Collect paper twice a week", "Organise an information campaign"], answer: 0,
          hint: { en: "Read the bullet points.", ru: "Прочитайте пункты списка.", uz: "Ro‘yxat bandlarini o‘qing." },
          why: { en: "The report recommends bins, more collections and a campaign — not a ban.", ru: "В отчёте рекомендованы контейнеры, более частый вывоз и кампания — но не запрет.", uz: "Hisobotda qutilar, tez-tez olib ketish va kampaniya tavsiya etilgan — taqiq emas." },
        },
      },
      {
        t: "ex", ex: {
          id: "b1-report-write-e15", kind: "dict", instr: DICT,
          say: "The majority of students said that recycling was important.",
          answer: ["The majority of students said that recycling was important."],
          hint: { en: "Nine words. Listen for majority.", ru: "Девять слов. Слушайте majority.", uz: "To‘qqizta so‘z. majority ga quloq soling." },
          why: { en: "The majority of students said that recycling was important.", ru: "Большинство учеников сказали, что переработка важна.", uz: "O‘quvchilarning ko‘pchiligi qayta ishlash muhim ekanini aytdi." },
        },
      },
      {
        t: "speak", mode: "shadow",
        prompt: {
          en: "Listen and repeat. Imagine you are presenting the findings of your survey to the head teacher. Speak clearly and slowly.",
          ru: "Послушайте и повторите. Представьте, что вы докладываете результаты опроса директору школы. Говорите чётко и медленно.",
          uz: "Tinglang va takrorlang. So‘rovnoma natijalarini maktab direktoriga taqdim etayotganingizni tasavvur qiling. Aniq va sekin gapiring.",
        },
        lines: [
          { voice: "f", text: "The aim of our survey was to find out how students deal with waste.", tr: { ru: "Цель нашего опроса — выяснить, как ученики обращаются с отходами.", uz: "So‘rovnomamizning maqsadi o‘quvchilar chiqindilar bilan qanday munosabatda bo‘lishini aniqlash edi." } },
          { voice: "m", text: "We asked two hundred students from Years seven to eleven.", tr: { ru: "Мы опросили двести учеников 7–11 классов.", uz: "Biz 7–11-sinflarning ikki yuz nafar o‘quvchisidan so‘radik." } },
          { voice: "f", text: "The majority said that recycling was important.", tr: { ru: "Большинство сказали, что переработка важна.", uz: "Ko‘pchilik qayta ishlash muhim ekanini aytdi." } },
          { voice: "m", text: "However, many students did not know what could be recycled.", tr: { ru: "Однако многие ученики не знали, что можно перерабатывать.", uz: "Biroq ko‘p o‘quvchilar nimani qayta ishlash mumkinligini bilmasdi." } },
          { voice: "f", text: "We recommend putting plastic bins in the canteen and the corridors.", tr: { ru: "Мы рекомендуем поставить контейнеры для пластика в столовой и коридорах.", uz: "Oshxona va yo‘laklarga plastik qutilarini qo‘yishni tavsiya qilamiz." } },
        ],
      },
      {
        t: "write", min: 150,
        prompt: {
          en: "Your college asked the student council to find out how students save energy. Write a report (at least 150 words) using these survey results (120 students): 85% think saving energy is important · 60% leave lights on in empty classrooms · 40% charge phones at college all day · 70% would like more information · computers in the IT room are never switched off at night. Use a title, headings, recommendations and a conclusion.",
          ru: "Колледж попросил студенческий совет выяснить, как студенты экономят энергию. Напишите отчёт (не меньше 150 слов) по этим результатам опроса (120 студентов): 85% считают экономию энергии важной · 60% оставляют свет в пустых аудиториях · 40% весь день заряжают телефоны в колледже · 70% хотели бы больше информации · компьютеры в IT-классе никогда не выключают на ночь. Используйте заголовок, подзаголовки, рекомендации и заключение.",
          uz: "Kollej talabalar kengashidan talabalar energiyani qanday tejashini aniqlashni so‘radi. Ushbu so‘rovnoma natijalari (120 talaba) asosida hisobot yozing (kamida 150 so‘z): 85% energiya tejashni muhim deb biladi · 60% bo‘sh xonalarda chiroqni yoqiq qoldiradi · 40% kun bo‘yi kollejda telefon quvvatlaydi · 70% ko‘proq ma’lumot olishni xohlaydi · IT xonasidagi kompyuterlar kechasi hech qachon o‘chirilmaydi. Sarlavha, kichik sarlavhalar, tavsiyalar va xulosadan foydalaning.",
        },
        tips: [
          { en: "Follow the model: Title → Introduction (aim, survey) → two findings sections with headings → Recommendations → Conclusion.", ru: "Следуйте образцу: Заголовок → Введение (цель, опрос) → два раздела с результатами под подзаголовками → Рекомендации → Заключение.", uz: "Namunaga amal qiling: Sarlavha → Kirish (maqsad, so‘rovnoma) → sarlavhali ikkita natija bo‘limi → Tavsiyalar → Xulosa." },
          { en: "Turn some percentages into words: 85% → the vast majority; 40% → almost half; 70% → most students.", ru: "Часть процентов передайте словами: 85% → the vast majority; 40% → almost half; 70% → most students.", uz: "Ba’zi foizlarni so‘z bilan ifodalang: 85% → the vast majority; 40% → almost half; 70% → most students." },
          { en: "Check your style: no contractions, no I think, use It was found that… and the passive.", ru: "Проверьте стиль: без сокращений, без I think; используйте It was found that… и пассив.", uz: "Uslubni tekshiring: qisqartmalarsiz, I think siz; It was found that… va majhul nisbatdan foydalaning." },
        ],
        model: "Report on saving energy at the college\n\nIntroduction\nThe aim of this report is to describe how students use energy at the college and to suggest ways to save it. The report is based on a survey of 120 students, which was carried out by the student council in November.\n\nStudents' attitudes\nThe vast majority of students (85 per cent) said that saving energy was important, and 70 per cent would like more information about it.\n\nWasting energy\nHowever, it was found that 60 per cent of students often leave the lights on in empty classrooms. Almost half charge their phones at the college all day. In addition, the computers in the IT room are never switched off at night.\n\nRecommendations\nBased on these findings, the college should:\n• put signs next to every light switch;\n• ask IT staff to switch off all computers every evening;\n• organise an energy-saving week with short talks.\n\nConclusion\nStudents clearly want to save energy, but their habits do not always match their attitudes. If these simple steps are taken, the college's electricity bills should fall significantly.",
        modelTr: {
          ru: "Отчёт об экономии энергии в колледже\n\nВведение\nЦель этого отчёта — описать, как студенты используют энергию в колледже, и предложить способы её экономии. Отчёт основан на опросе 120 студентов, который студенческий совет провёл в ноябре.\n\nОтношение студентов\nПодавляющее большинство студентов (85 процентов) сказали, что экономить энергию важно, а 70 процентов хотели бы получить об этом больше информации.\n\nПерерасход энергии\nОднако выяснилось, что 60 процентов студентов часто оставляют свет в пустых аудиториях. Почти половина весь день заряжает телефоны в колледже. Кроме того, компьютеры в IT-классе никогда не выключают на ночь.\n\nРекомендации\nНа основании этих результатов колледжу следует:\n• повесить таблички рядом с каждым выключателем;\n• попросить IT-сотрудников каждый вечер выключать все компьютеры;\n• провести неделю энергосбережения с короткими выступлениями.\n\nЗаключение\nСтуденты явно хотят экономить энергию, но их привычки не всегда соответствуют их взглядам. Если эти простые шаги будут сделаны, счета колледжа за электричество должны значительно уменьшиться.",
          uz: "Kollejda energiyani tejash bo‘yicha hisobot\n\nKirish\nUshbu hisobotning maqsadi — talabalar kollejda energiyadan qanday foydalanishini tasvirlash va uni tejash yo‘llarini taklif qilish. Hisobot talabalar kengashi noyabrda 120 nafar talaba o‘rtasida o‘tkazgan so‘rovnomaga asoslangan.\n\nTalabalarning munosabati\nTalabalarning mutlaq ko‘pchiligi (85 foiz) energiyani tejash muhim ekanini aytdi, 70 foizi esa bu haqda ko‘proq ma’lumot olishni xohlaydi.\n\nEnergiyaning isrof qilinishi\nBiroq talabalarning 60 foizi bo‘sh xonalarda chiroqni tez-tez yoqiq qoldirishi aniqlandi. Deyarli yarmi kun bo‘yi kollejda telefonini quvvatlaydi. Bundan tashqari, IT xonasidagi kompyuterlar kechasi hech qachon o‘chirilmaydi.\n\nTavsiyalar\nUshbu natijalarga asoslanib, kollej:\n• har bir chiroq o‘chirgichi yoniga eslatma qo‘yishi;\n• IT xodimlaridan har kuni kechqurun barcha kompyuterlarni o‘chirishni so‘rashi;\n• qisqa ma’ruzalar bilan energiya tejash haftaligini tashkil qilishi kerak.\n\nXulosa\nTalabalar energiyani tejashni xohlashi aniq, lekin ularning odatlari har doim ham qarashlariga mos kelmaydi. Agar ushbu oddiy qadamlar qo‘yilsa, kollejning elektr energiyasi uchun to‘lovlari sezilarli darajada kamayishi kerak.",
        },
      },
    ],
    quiz: [
      {
        id: "b1-report-write-q1", kind: "mc", instr: CHOOSE,
        prompt: "Which section of a report says what should be done?",
        options: ["Recommendations", "Introduction", "Title"], answer: 0,
        hint: { en: "recommend = say what should be done.", ru: "recommend — советовать, что сделать.", uz: "recommend — nima qilish kerakligini aytmoq." },
        why: { en: "The Recommendations section lists the actions the reader should take.", ru: "В разделе Recommendations перечислены действия, которые следует предпринять.", uz: "Recommendations bo‘limida o‘quvchi qilishi kerak bo‘lgan harakatlar sanab o‘tiladi." },
      },
      {
        id: "b1-report-write-q2", kind: "fill",
        instr: { en: "Complete the report sentence with one word.", ru: "Дополните предложение из отчёта одним словом.", uz: "Hisobot gapini bitta so‘z bilan to‘ldiring." },
        prompt: "It was ___ that most students walk to school.",
        answer: ["found", "discovered", "shown"],
        tr: { ru: "Было выяснено, что большинство учеников ходят в школу пешком.", uz: "O‘quvchilarning ko‘pchiligi maktabga piyoda borishi aniqlandi." },
        hint: { en: "Impersonal passive: It was … that…", ru: "Безличный пассив: It was … that…", uz: "Shaxssiz majhul: It was … that…" },
        why: { en: "It was found that… is a typical impersonal phrase in reports.", ru: "It was found that… — типичная безличная фраза в отчётах.", uz: "It was found that… — hisobotlardagi odatiy shaxssiz ibora." },
      },
      {
        id: "b1-report-write-q3", kind: "fix", instr: FIX,
        sentence: "Only 35 percents of students recycle regularly.", at: 2, answer: ["percent"],
        hint: { en: "Does per cent / percent take -s?", ru: "Получает ли per cent / percent окончание -s?", uz: "per cent / percent -s oladimi?" },
        why: { en: "No -s: 35 per cent (British) or 35 percent (American).", ru: "Без -s: 35 per cent (британский) или 35 percent (американский).", uz: "-s siz: 35 per cent (britancha) yoki 35 percent (amerikancha)." },
      },
      {
        id: "b1-report-write-q4", kind: "mc", instr: CHOOSE,
        prompt: "Which sentence is the most suitable for a report?",
        options: [
          "The majority of students would like more bins.",
          "Loads of students really want more bins!",
          "I think everyone wants bins, don't they?",
        ], answer: 0,
        hint: { en: "Neutral, no exclamation marks, no contractions.", ru: "Нейтрально, без восклицаний и сокращений.", uz: "Neytral, undov belgisi va qisqartmalarsiz." },
        why: { en: "The majority of… is neutral and formal.", ru: "The majority of… — нейтрально и официально.", uz: "The majority of… — neytral va rasmiy." },
      },
      {
        id: "b1-report-write-q5", kind: "order", instr: ORDER,
        words: ["Students", "need", "clearer", "information", "about", "recycling."],
        tr: { ru: "Ученикам нужна более понятная информация о переработке.", uz: "O‘quvchilarga qayta ishlash haqida aniqroq ma’lumot kerak." },
        hint: { en: "Subject + verb + adjective + noun + about…", ru: "Подлежащее + глагол + прилагательное + существительное + about…", uz: "Ega + fe’l + sifat + ot + about…" },
        why: { en: "Students need clearer information about recycling.", ru: "Students need clearer information about recycling.", uz: "Students need clearer information about recycling." },
      },
    ],
  },
];
