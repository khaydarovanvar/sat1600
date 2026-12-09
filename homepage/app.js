/* SAT1600 shared script: translations (EN / RU / UZ Latin), icons, language menu, local setup storage. */
(function(){
"use strict";

/* ---------- Translations ---------- */
const D = {
en:{
 nav_home:"Home",nav_learn:"Learn",nav_practice:"Practice",nav_mock:"Mock Tests",nav_bank:"Question Bank",nav_pricing:"Pricing",
 signin:"Sign In",start:"Start Preparing",back:"Back",cont:"Continue",lang:"Language",menu:"Menu",notif:"Notifications",profile:"Profile",
 notif_empty:"No notifications yet.",profile_t:"Preview account",profile_d:"Accounts are not connected yet. Your setup is saved on this device only.",
 preview:"Preview only: this page is not connected to a server yet.",
 /* W-S01 */
 h1_1:"Your <em>SAT</em> goal.",h1_2:"Your plan.",h1_3:"Your progress.",
 hero_sub:"Personalized SAT preparation in Math and Reading & Writing.",explore:"Explore the platform",
 math:"Math",math_sub:"Algebra • Problem Solving • Advanced Math",rw:"Reading & Writing",rw_sub:"Reading • Grammar • Rhetoric • Expression",
 path_t:"A simple path to a higher SAT score",learn:"Learn",learn_d:"Build a strong foundation with clear lessons.",
 practice:"Practice",practice_d:"Apply your knowledge with real-style questions.",improve:"Improve",improve_d:"Track progress, find gaps and get personalized next steps.",
 feat_t:"Everything you need to prepare",f_mock:"Realistic Mock Tests",f_mock_d:"Full-length, Bluebook-style tests with a real exam experience.",
 f_bank:"Question Bank",f_bank_d:"SAT-style questions with powerful filters.",f_ai:"AI Tutor",f_ai_d:"Get hints, explanations and step-by-step solutions.",
 plan_t:"Choose a plan that fits you",plan_d:"Flexible and affordable plans to reach your SAT goal.",view_pricing:"View Pricing",
 pricing_soon:"The Pricing page is part of a later batch of screens.",
 faq_t:"Frequently Asked Questions",
 q1:"What is SAT1600?",a1:"SAT1600 is a Digital SAT preparation platform with lessons, a question bank, timed mock tests and an AI tutor, in English, Russian and Uzbek.",
 q2:"Does it cover both Math and Reading & Writing?",a2:"Yes. Before every practice set, diagnostic or mock test you choose Math, Reading & Writing, or Both.",
 q3:"Can I try it before subscribing?",a3:"You can create an account, set your goal and take the diagnostic first. Plan details will be shown on the Pricing page.",
 tm:"SAT is a registered trademark of the College Board, which is not affiliated with SAT1600.",privacy:"Privacy",terms:"Terms",support:"Support",
 /* W-S02 */
 st_lang:"Language",st_acc:"Account",st_prof:"Profile",
 lang_t:"Choose your language",lang_s1:"Select the interface language for the platform.",lang_s2:"You can also choose a different language for learning content.",
 ui_lang:"Interface language",ui_lang_i:"Menus, buttons and messages.",ct_lang:"Learning content language",
 ct_lang_i:"Lessons and explanations. SAT questions stay in English, like the real exam.",
 lang_tip:"You can use one language for the interface and another for the learning content (lessons, questions and explanations).",
 step_1_3:"Step 1 of 3",
 /* W-S03 */
 reg_side:"Create an account and start your SAT journey",
 b1:"Build your study plan",b1d:"Get a personalized learning path.",b2:"Practice by skill",b2d:"Master key topics with real-style SAT questions.",
 b3:"Track your progress",b3d:"See improvement and focus on your gaps.",
 reg_t:"Create your account",reg_s:"Start preparing with SAT1600.",
 name:"Full name",name_ph:"Enter your full name",email:"Email address",email_ph:"Enter your email address",
 pw:"Password",pw_new_ph:"Create a password",pw_ph:"Enter your password",show_pw:"Show password",hide_pw:"Hide password",
 r1:"At least 8 characters",r2:"Includes a letter and a number",r3:"No spaces",
 agree:"I agree to the <a href=\"#terms\">Terms of Service</a> and <a href=\"#privacy\">Privacy Policy</a>.",
 create:"Create account",or:"or continue with",google:"Continue with Google",apple:"Continue with Apple",
 sso_soon:"Google and Apple sign-in will work once accounts are live.",have:"Already have an account?",
 e_name:"Enter your full name.",e_email:"Enter a valid email address.",e_pw:"Your password does not meet the requirements.",
 e_pw0:"Enter your password.",e_terms:"Please accept the Terms of Service and Privacy Policy.",
 reg_ok:"Your details look good. Accounts are not connected yet, so nothing was saved. You can continue the setup in preview mode.",
 cont_setup:"Continue setup",
 /* W-S04 */
 login_side:"Welcome back to SAT1600",login_side_s:"Continue your SAT preparation and get closer to your goal.",
 secure:"Secure sign in",secure_d:"Your data is safe and private.",
 login_t:"Welcome back",login_s:"Continue your SAT preparation.",remember:"Remember me",forgot:"Forgot password?",
 new_q:"New to SAT1600?",create_link:"Create an account",
 login_ok:"Sign-in is not connected yet. In this preview you can continue to your setup.",
 /* W-S05 */
 fp_side:"Reset your password",fp_side_s:"We'll help you get back into your account.",
 fp_t:"Reset your password",fp_s:"Enter the email address associated with your account. If an account exists, we'll send you a secure reset link.",
 send:"Send reset link",fp_ok:"If an account matches this address, you'll receive an email with next steps. The link is single-use and will expire after a short time.",
 fp_prev:"Preview: no email is sent yet.",back_login:"Back to sign in",
 /* Onboarding stepper */
 s_goal:"Goal",s_date:"Exam Date",s_routine:"Study Routine",s_diag:"Diagnostic",skip:"Skip for now",
 /* W-S06 */
 tg_t:"What is your target SAT score?",tg_s:"Set a goal for your SAT preparation. This is your personal target score, not a prediction or a guaranteed result.",
 tg_lbl:"Target Score",cur:"Current / baseline score (optional)",cur_i:"From a past SAT, PSAT or practice test. Leave it empty if you don't know.",
 cur_ph:"e.g. 1200",cur_e:"Enter a score from 400 to 1600.",your_goal:"Your Goal:",
 gap_up:"{n} points above your current score",gap_ok:"Your current score already meets this goal. You can aim higher.",
 tg_aria:"Target score, from 400 to 1600",
 /* W-S07 */
 dt_t:"When are you taking the SAT?",dt_s:"Select your planned test date. We'll build a personalized study plan based on the time you have.",
 your_date:"Your SAT Date",pick_date:"Pick a date",remaining:"Time Remaining",days_n:"{n} days",day_1:"1 day",today:"Today",
 weeks_n:"(about {n} weeks)",week_1:"(about 1 week)",not_sched:"I haven't scheduled my exam yet",
 not_sched_n:"No problem. Your plan will use a flexible timeline, and you can add the date later.",
 rem_t:"Study Reminders",rem_d:"Get reminders to keep your study plan on track.",rem_time:"Reminder time:",
 prev_month:"Previous month",next_month:"Next month",dt_need:"Pick a date or tick “I haven't scheduled my exam yet”.",
 /* W-S08 */
 rt_t:"Build your study routine",rt_s:"Choose your study days and daily study time. You can also set rest days to avoid burnout and stay consistent.",
 days_t:"Select your study days",days_i:"Rest days are part of a healthy plan. You can change these any time.",
 leg_study:"Study day ({n} days)",leg_study1:"Study day (1 day)",leg_rest:"Rest day ({n} days)",leg_rest1:"Rest day (1 day)",
 time_t:"Study time per day",time_i:"Pick what you can keep up on busy days too.",min:"min",
 pref_rem:"Preferred reminder time",weekly:"Weekly Study Plan",weekly_f:"{d} days × {m} minutes = ",weekly_f1:"1 day × {m} minutes = ",
 per_week:"{n} minutes/week",need_day:"Pick at least one study day.",
 /* W-S09 */
 dg_t:"Find your starting point",dg_s:"Take an initial diagnostic test to see your current level, identify your strengths and areas to improve, and get a personalized study plan.",
 scope_t:"Choose diagnostic scope",both:"Both",covers:"Covers:",
 math_cov:"Algebra, Advanced Math, Problem Solving & Data Analysis, Geometry & Trigonometry",
 rw_cov:"Reading (Information, Ideas, Craft & Structure) and Writing (Grammar, Expression, Rhetoric)",
 mins_n:"~{n} minutes",qs_n:"~{n} questions",timed:"Timed (configurable)",
 get_t:"What you'll get",g1:"A baseline of your current level",g2:"Your strengths by topic",g3:"Areas to improve",g4:"A personalized study plan with next steps",
 dg_note:"This is an initial diagnostic assessment, not an official SAT score and not a full SAT mock test.",
 rules_t:"Test rules",rule1:"You can pause and resume later.",rule2:"Your answers are automatically saved.",rule3:"Results are for learning and planning only.",
 start_diag:"Start Diagnostic",resume_diag:"Resume Diagnostic",
 /* W-S10 */
 diag:"Diagnostic",diag_m:"Diagnostic · Math",diag_r:"Diagnostic · Reading & Writing",diag_b:"Diagnostic · Math & Reading & Writing",
 questions:"Questions",f_all:"All ({n})",f_ans:"Answered ({n})",f_un:"Not answered ({n})",f_mk:"Marked for review ({n})",
 l_ans:"Answered ({n})",l_cur:"Current ({n})",l_un:"Not answered ({n})",l_mk:"Marked for review ({n})",
 q_of:"Question {n} of {t}",mark:"Mark for Review",marked:"Marked for Review",prev:"Previous",next:"Next",finish:"Finish",
 saved:"All answers saved",saving:"Saving…",timer_l:"(Diagnostic)",time_left:"Time remaining",pause:"Pause",
 paused_t:"Diagnostic paused",paused_d:"Your answers and remaining time are saved on this device. Resume whenever you're ready.",resume:"Resume",
 exit:"Save and exit",
 sub_t:"Submit your diagnostic?",sub_d:"You answered {a} of {t} questions. {m} marked for review. After submitting you can't change your answers.",
 sub_btn:"Submit",keep:"Keep working",timeup_t:"Time is up",timeup_d:"Your answers were saved and submitted.",
 done_t:"Diagnostic submitted",done_d:"Your answers are saved on this device. See your unofficial estimate, strengths and next steps.",see_res:"See my results",to_dash:"Go to dashboard",
 done_ans:"Answered",done_mk:"Marked",done_time:"Time used",home:"Back to home",restart:"Start over",
 jump:"Go to question",choice:"Answer choices",
 d_alg:"Algebra",d_adv:"Advanced Math",d_psda:"Problem Solving & Data",d_geo:"Geometry & Trig",
 d_ii:"Information & Ideas",d_cs:"Craft & Structure",d_eoi:"Expression of Ideas",d_sec:"Standard English Conventions",
 rw_short:"R&W"
},
ru:{
 nav_home:"Главная",nav_learn:"Обучение",nav_practice:"Практика",nav_mock:"Пробные тесты",nav_bank:"Банк вопросов",nav_pricing:"Тарифы",
 signin:"Войти",start:"Начать подготовку",back:"Назад",cont:"Продолжить",lang:"Язык",menu:"Меню",notif:"Уведомления",profile:"Профиль",
 notif_empty:"Уведомлений пока нет.",profile_t:"Демо-аккаунт",profile_d:"Аккаунты пока не подключены. Настройки сохраняются только на этом устройстве.",
 preview:"Только предпросмотр: страница пока не подключена к серверу.",
 h1_1:"Ваша цель на <em>SAT</em>.",h1_2:"Ваш план.",h1_3:"Ваш прогресс.",
 hero_sub:"Персональная подготовка к SAT по математике и Reading & Writing.",explore:"Узнать о платформе",
 math:"Математика",math_sub:"Алгебра • Решение задач • Продвинутая математика",rw:"Reading & Writing",rw_sub:"Чтение • Грамматика • Риторика • Выражение идей",
 path_t:"Простой путь к более высокому баллу SAT",learn:"Учитесь",learn_d:"Заложите прочную базу с понятными уроками.",
 practice:"Практикуйтесь",practice_d:"Применяйте знания на вопросах в формате экзамена.",improve:"Растите",improve_d:"Следите за прогрессом, находите пробелы и получайте персональные шаги.",
 feat_t:"Всё для подготовки",f_mock:"Реалистичные пробные тесты",f_mock_d:"Полные тесты в стиле Bluebook, как на настоящем экзамене.",
 f_bank:"Банк вопросов",f_bank_d:"Вопросы в стиле SAT с удобными фильтрами.",f_ai:"ИИ-репетитор",f_ai_d:"Подсказки, объяснения и пошаговые решения.",
 plan_t:"Выберите подходящий тариф",plan_d:"Гибкие и доступные тарифы для вашей цели на SAT.",view_pricing:"Смотреть тарифы",
 pricing_soon:"Страница тарифов войдёт в один из следующих наборов экранов.",
 faq_t:"Частые вопросы",
 q1:"Что такое SAT1600?",a1:"SAT1600 — платформа подготовки к Digital SAT: уроки, банк вопросов, пробные тесты на время и ИИ-репетитор на английском, русском и узбекском.",
 q2:"Есть ли и математика, и Reading & Writing?",a2:"Да. Перед каждым набором, диагностикой или тестом вы выбираете: математика, Reading & Writing или оба раздела.",
 q3:"Можно ли попробовать до подписки?",a3:"Сначала можно создать аккаунт, поставить цель и пройти диагностику. Условия тарифов будут на странице тарифов.",
 tm:"SAT — зарегистрированная торговая марка College Board, которая не связана с SAT1600.",privacy:"Конфиденциальность",terms:"Условия",support:"Поддержка",
 st_lang:"Язык",st_acc:"Аккаунт",st_prof:"Профиль",
 lang_t:"Выберите язык",lang_s1:"Выберите язык интерфейса платформы.",lang_s2:"Для учебных материалов можно выбрать другой язык.",
 ui_lang:"Язык интерфейса",ui_lang_i:"Меню, кнопки и сообщения.",ct_lang:"Язык учебных материалов",
 ct_lang_i:"Уроки и объяснения. Вопросы SAT остаются на английском, как на настоящем экзамене.",
 lang_tip:"Интерфейс может быть на одном языке, а учебные материалы (уроки, вопросы и объяснения) — на другом.",
 step_1_3:"Шаг 1 из 3",
 reg_side:"Создайте аккаунт и начните путь к SAT",
 b1:"Составьте учебный план",b1d:"Получите персональный маршрут обучения.",b2:"Практика по навыкам",b2d:"Осваивайте ключевые темы на вопросах в стиле SAT.",
 b3:"Следите за прогрессом",b3d:"Видите рост и работайте над пробелами.",
 reg_t:"Создайте аккаунт",reg_s:"Начните подготовку с SAT1600.",
 name:"Полное имя",name_ph:"Введите полное имя",email:"Электронная почта",email_ph:"Введите адрес почты",
 pw:"Пароль",pw_new_ph:"Придумайте пароль",pw_ph:"Введите пароль",show_pw:"Показать пароль",hide_pw:"Скрыть пароль",
 r1:"Не менее 8 символов",r2:"Есть буква и цифра",r3:"Без пробелов",
 agree:"Я принимаю <a href=\"#terms\">Условия использования</a> и <a href=\"#privacy\">Политику конфиденциальности</a>.",
 create:"Создать аккаунт",or:"или продолжить через",google:"Продолжить с Google",apple:"Продолжить с Apple",
 sso_soon:"Вход через Google и Apple заработает после запуска аккаунтов.",have:"Уже есть аккаунт?",
 e_name:"Введите полное имя.",e_email:"Введите корректный адрес почты.",e_pw:"Пароль не соответствует требованиям.",
 e_pw0:"Введите пароль.",e_terms:"Примите Условия использования и Политику конфиденциальности.",
 reg_ok:"Данные заполнены верно. Аккаунты пока не подключены, поэтому ничего не сохранено. Можно продолжить настройку в режиме предпросмотра.",
 cont_setup:"Продолжить настройку",
 login_side:"С возвращением в SAT1600",login_side_s:"Продолжайте подготовку к SAT и приближайтесь к цели.",
 secure:"Безопасный вход",secure_d:"Ваши данные защищены.",
 login_t:"С возвращением",login_s:"Продолжайте подготовку к SAT.",remember:"Запомнить меня",forgot:"Забыли пароль?",
 new_q:"Впервые в SAT1600?",create_link:"Создать аккаунт",
 login_ok:"Вход пока не подключён. В предпросмотре можно перейти к настройке.",
 fp_side:"Сброс пароля",fp_side_s:"Мы поможем вернуть доступ к аккаунту.",
 fp_t:"Сброс пароля",fp_s:"Введите почту, привязанную к аккаунту. Если аккаунт существует, мы отправим безопасную ссылку для сброса.",
 send:"Отправить ссылку",fp_ok:"Если аккаунт с таким адресом существует, вы получите письмо с дальнейшими шагами. Ссылка одноразовая и вскоре истечёт.",
 fp_prev:"Предпросмотр: письмо пока не отправляется.",back_login:"Назад ко входу",
 s_goal:"Цель",s_date:"Дата экзамена",s_routine:"Режим занятий",s_diag:"Диагностика",skip:"Пропустить",
 tg_t:"Какой балл SAT вы хотите получить?",tg_s:"Поставьте цель подготовки. Это ваш личный целевой балл, а не прогноз и не гарантированный результат.",
 tg_lbl:"Целевой балл",cur:"Текущий / исходный балл (необязательно)",cur_i:"Из прошлого SAT, PSAT или пробного теста. Оставьте пустым, если не знаете.",
 cur_ph:"например, 1200",cur_e:"Введите балл от 400 до 1600.",your_goal:"Ваша цель:",
 gap_up:"на {n} баллов выше текущего",gap_ok:"Текущий балл уже достигает этой цели. Можно поставить цель выше.",
 tg_aria:"Целевой балл, от 400 до 1600",
 dt_t:"Когда вы сдаёте SAT?",dt_s:"Выберите планируемую дату экзамена. Мы составим персональный план с учётом оставшегося времени.",
 your_date:"Дата вашего SAT",pick_date:"Выберите дату",remaining:"Осталось времени",days_n:"{n} дн.",day_1:"1 день",today:"Сегодня",
 weeks_n:"(около {n} нед.)",week_1:"(около 1 недели)",not_sched:"Я ещё не записался(-ась) на экзамен",
 not_sched_n:"Ничего страшного. План будет гибким, а дату можно добавить позже.",
 rem_t:"Напоминания о занятиях",rem_d:"Получайте напоминания, чтобы не сбиваться с плана.",rem_time:"Время напоминания:",
 prev_month:"Предыдущий месяц",next_month:"Следующий месяц",dt_need:"Выберите дату или отметьте «Я ещё не записался(-ась) на экзамен».",
 rt_t:"Составьте режим занятий",rt_s:"Выберите дни и время занятий. Можно добавить дни отдыха, чтобы не выгорать и заниматься регулярно.",
 days_t:"Выберите дни занятий",days_i:"Дни отдыха — часть здорового плана. Их можно изменить в любое время.",
 leg_study:"Дни занятий ({n})",leg_study1:"День занятий (1)",leg_rest:"Дни отдыха ({n})",leg_rest1:"День отдыха (1)",
 time_t:"Время занятий в день",time_i:"Выберите время, которое реально выдержать и в загруженные дни.",min:"мин",
 pref_rem:"Удобное время напоминания",weekly:"Недельный план",weekly_f:"{d} дн. × {m} мин = ",weekly_f1:"1 день × {m} мин = ",
 per_week:"{n} мин в неделю",need_day:"Выберите хотя бы один день.",
 dg_t:"Определите стартовый уровень",dg_s:"Пройдите вводную диагностику, чтобы узнать текущий уровень, сильные стороны и зоны роста и получить персональный план.",
 scope_t:"Выберите объём диагностики",both:"Оба раздела",covers:"Охватывает:",
 math_cov:"алгебру, продвинутую математику, решение задач и анализ данных, геометрию и тригонометрию",
 rw_cov:"чтение (информация и идеи, структура текста) и письмо (грамматика, выражение идей, риторика)",
 mins_n:"~{n} минут",qs_n:"~{n} вопросов",timed:"С таймером (настраивается)",
 get_t:"Что вы получите",g1:"Оценку текущего уровня",g2:"Сильные стороны по темам",g3:"Зоны роста",g4:"Персональный план со следующими шагами",
 dg_note:"Это вводная диагностика, а не официальный балл SAT и не полный пробный тест SAT.",
 rules_t:"Правила теста",rule1:"Можно поставить на паузу и продолжить позже.",rule2:"Ответы сохраняются автоматически.",rule3:"Результаты нужны только для обучения и планирования.",
 start_diag:"Начать диагностику",resume_diag:"Продолжить диагностику",
 diag:"Диагностика",diag_m:"Диагностика · Математика",diag_r:"Диагностика · Reading & Writing",diag_b:"Диагностика · Математика и Reading & Writing",
 questions:"Вопросы",f_all:"Все ({n})",f_ans:"Отвеченные ({n})",f_un:"Без ответа ({n})",f_mk:"Отмеченные ({n})",
 l_ans:"Отвечено ({n})",l_cur:"Текущий ({n})",l_un:"Без ответа ({n})",l_mk:"Отмечено для проверки ({n})",
 q_of:"Вопрос {n} из {t}",mark:"Отметить для проверки",marked:"Отмечено для проверки",prev:"Назад",next:"Далее",finish:"Завершить",
 saved:"Все ответы сохранены",saving:"Сохранение…",timer_l:"(диагностика)",time_left:"Осталось времени",pause:"Пауза",
 paused_t:"Диагностика на паузе",paused_d:"Ответы и оставшееся время сохранены на этом устройстве. Продолжайте, когда будете готовы.",resume:"Продолжить",
 exit:"Сохранить и выйти",
 sub_t:"Отправить диагностику?",sub_d:"Вы ответили на {a} из {t} вопросов. Отмечено для проверки: {m}. После отправки ответы изменить нельзя.",
 sub_btn:"Отправить",keep:"Продолжить работу",timeup_t:"Время вышло",timeup_d:"Ваши ответы сохранены и отправлены.",
 done_t:"Диагностика отправлена",done_d:"Ответы сохранены на этом устройстве. Посмотрите неофициальную оценку, сильные стороны и следующие шаги.",see_res:"Мои результаты",to_dash:"Перейти в кабинет",
 done_ans:"Отвечено",done_mk:"Отмечено",done_time:"Затрачено",home:"На главную",restart:"Начать заново",
 jump:"Перейти к вопросу",choice:"Варианты ответа",
 d_alg:"Алгебра",d_adv:"Продвинутая математика",d_psda:"Задачи и данные",d_geo:"Геометрия и тригонометрия",
 d_ii:"Информация и идеи",d_cs:"Структура текста",d_eoi:"Выражение идей",d_sec:"Нормы английского языка",
 rw_short:"R&W"
},
uz:{
 nav_home:"Bosh sahifa",nav_learn:"Oʻrganish",nav_practice:"Mashq",nav_mock:"Sinov testlari",nav_bank:"Savollar banki",nav_pricing:"Narxlar",
 signin:"Kirish",start:"Tayyorlanishni boshlash",back:"Orqaga",cont:"Davom etish",lang:"Til",menu:"Menyu",notif:"Bildirishnomalar",profile:"Profil",
 notif_empty:"Hozircha bildirishnomalar yoʻq.",profile_t:"Namuna hisob",profile_d:"Hisoblar hali ulanmagan. Sozlamalaringiz faqat shu qurilmada saqlanadi.",
 preview:"Faqat koʻrib chiqish uchun: bu sahifa hali serverga ulanmagan.",
 h1_1:"<em>SAT</em> maqsadingiz.",h1_2:"Rejangiz.",h1_3:"Natijangiz.",
 hero_sub:"Matematika va Reading & Writing boʻyicha shaxsiy SAT tayyorgarligi.",explore:"Platforma bilan tanishish",
 math:"Matematika",math_sub:"Algebra • Masalalar yechish • Ilgʻor matematika",rw:"Reading & Writing",rw_sub:"Oʻqish • Grammatika • Ritorika • Fikr ifodasi",
 path_t:"Yuqori SAT ballga oddiy yoʻl",learn:"Oʻrganing",learn_d:"Tushunarli darslar bilan mustahkam poydevor quring.",
 practice:"Mashq qiling",practice_d:"Bilimingizni imtihon uslubidagi savollarda qoʻllang.",improve:"Oʻsing",improve_d:"Natijani kuzating, kamchiliklarni toping va shaxsiy keyingi qadamlarni oling.",
 feat_t:"Tayyorgarlik uchun hamma narsa",f_mock:"Haqiqiy sinov testlari",f_mock_d:"Bluebook uslubidagi toʻliq testlar, xuddi haqiqiy imtihondagidek.",
 f_bank:"Savollar banki",f_bank_d:"Qulay filtrlarga ega SAT uslubidagi savollar.",f_ai:"AI repetitor",f_ai_d:"Maslahatlar, tushuntirishlar va bosqichma-bosqich yechimlar.",
 plan_t:"Sizga mos tarifni tanlang",plan_d:"SAT maqsadingiz uchun moslashuvchan va hamyonbop tariflar.",view_pricing:"Narxlarni koʻrish",
 pricing_soon:"Narxlar sahifasi keyingi ekranlar toʻplamiga kiradi.",
 faq_t:"Koʻp beriladigan savollar",
 q1:"SAT1600 nima?",a1:"SAT1600 — Digital SAT ga tayyorlov platformasi: darslar, savollar banki, vaqtli sinov testlari va AI repetitor, ingliz, rus va oʻzbek tillarida.",
 q2:"Matematika ham, Reading & Writing ham bormi?",a2:"Ha. Har bir mashq, diagnostika yoki test oldidan matematika, Reading & Writing yoki ikkalasini tanlaysiz.",
 q3:"Obuna boʻlishdan oldin sinab koʻrsa boʻladimi?",a3:"Avval hisob yaratib, maqsad qoʻyib, diagnostikadan oʻtishingiz mumkin. Tarif shartlari narxlar sahifasida koʻrsatiladi.",
 tm:"SAT — College Board ning roʻyxatdan oʻtgan savdo belgisi, u SAT1600 bilan bogʻliq emas.",privacy:"Maxfiylik",terms:"Shartlar",support:"Yordam",
 st_lang:"Til",st_acc:"Hisob",st_prof:"Profil",
 lang_t:"Tilni tanlang",lang_s1:"Platforma interfeysi tilini tanlang.",lang_s2:"Oʻquv materiallari uchun boshqa tilni ham tanlashingiz mumkin.",
 ui_lang:"Interfeys tili",ui_lang_i:"Menyular, tugmalar va xabarlar.",ct_lang:"Oʻquv materiallari tili",
 ct_lang_i:"Darslar va tushuntirishlar. SAT savollari haqiqiy imtihondagidek ingliz tilida qoladi.",
 lang_tip:"Interfeys uchun bir tilni, oʻquv materiallari (darslar, savollar va tushuntirishlar) uchun boshqa tilni ishlatishingiz mumkin.",
 step_1_3:"1-qadam, jami 3",
 reg_side:"Hisob yarating va SAT sari yoʻlingizni boshlang",
 b1:"Oʻquv rejangizni tuzing",b1d:"Shaxsiy oʻquv yoʻnalishini oling.",b2:"Koʻnikmalar boʻyicha mashq",b2d:"Asosiy mavzularni SAT uslubidagi savollarda oʻzlashtiring.",
 b3:"Natijangizni kuzating",b3d:"Oʻsishni koʻring va kamchiliklarga eʼtibor bering.",
 reg_t:"Hisob yarating",reg_s:"SAT1600 bilan tayyorlanishni boshlang.",
 name:"Toʻliq ism",name_ph:"Toʻliq ismingizni kiriting",email:"Elektron pochta",email_ph:"Pochta manzilingizni kiriting",
 pw:"Parol",pw_new_ph:"Parol yarating",pw_ph:"Parolingizni kiriting",show_pw:"Parolni koʻrsatish",hide_pw:"Parolni yashirish",
 r1:"Kamida 8 ta belgi",r2:"Harf va raqam bor",r3:"Boʻsh joysiz",
 agree:"<a href=\"#terms\">Foydalanish shartlari</a> va <a href=\"#privacy\">Maxfiylik siyosati</a>ga roziman.",
 create:"Hisob yaratish",or:"yoki quyidagilar orqali",google:"Google orqali davom etish",apple:"Apple orqali davom etish",
 sso_soon:"Google va Apple orqali kirish hisoblar ishga tushgach ishlaydi.",have:"Hisobingiz bormi?",
 e_name:"Toʻliq ismingizni kiriting.",e_email:"Toʻgʻri pochta manzilini kiriting.",e_pw:"Parol talablarga mos emas.",
 e_pw0:"Parolingizni kiriting.",e_terms:"Foydalanish shartlari va Maxfiylik siyosatini qabul qiling.",
 reg_ok:"Maʼlumotlar toʻgʻri. Hisoblar hali ulanmagan, shuning uchun hech narsa saqlanmadi. Sozlashni koʻrib chiqish rejimida davom ettirishingiz mumkin.",
 cont_setup:"Sozlashni davom ettirish",
 login_side:"SAT1600 ga qaytganingizdan xursandmiz",login_side_s:"SAT tayyorgarligini davom ettiring va maqsadingizga yaqinlashing.",
 secure:"Xavfsiz kirish",secure_d:"Maʼlumotlaringiz xavfsiz va maxfiy.",
 login_t:"Xush kelibsiz",login_s:"SAT tayyorgarligini davom ettiring.",remember:"Meni eslab qol",forgot:"Parolni unutdingizmi?",
 new_q:"SAT1600 da yangimisiz?",create_link:"Hisob yaratish",
 login_ok:"Kirish hali ulanmagan. Koʻrib chiqish rejimida sozlashga oʻtishingiz mumkin.",
 fp_side:"Parolni tiklash",fp_side_s:"Hisobingizga qaytishga yordam beramiz.",
 fp_t:"Parolni tiklash",fp_s:"Hisobingizga bogʻlangan pochta manzilini kiriting. Hisob mavjud boʻlsa, xavfsiz tiklash havolasini yuboramiz.",
 send:"Havolani yuborish",fp_ok:"Bu manzilga mos hisob boʻlsa, keyingi qadamlar bilan xat olasiz. Havola bir martalik va tez orada eskiradi.",
 fp_prev:"Koʻrib chiqish: xat hali yuborilmaydi.",back_login:"Kirishga qaytish",
 s_goal:"Maqsad",s_date:"Imtihon sanasi",s_routine:"Oʻqish tartibi",s_diag:"Diagnostika",skip:"Hozircha oʻtkazib yuborish",
 tg_t:"Qaysi SAT ballni maqsad qilgansiz?",tg_s:"Tayyorgarlik uchun maqsad qoʻying. Bu shaxsiy maqsad ballingiz, bashorat yoki kafolatlangan natija emas.",
 tg_lbl:"Maqsad ball",cur:"Hozirgi / boshlangʻich ball (ixtiyoriy)",cur_i:"Oldingi SAT, PSAT yoki sinov testidan. Bilmasangiz, boʻsh qoldiring.",
 cur_ph:"masalan, 1200",cur_e:"400 dan 1600 gacha ball kiriting.",your_goal:"Maqsadingiz:",
 gap_up:"hozirgi balldan {n} ball yuqori",gap_ok:"Hozirgi ballingiz bu maqsadga yetadi. Yuqoriroq maqsad qoʻyishingiz mumkin.",
 tg_aria:"Maqsad ball, 400 dan 1600 gacha",
 dt_t:"SAT ni qachon topshirasiz?",dt_s:"Rejalashtirilgan imtihon sanasini tanlang. Qolgan vaqtga qarab shaxsiy oʻquv reja tuzamiz.",
 your_date:"SAT sanangiz",pick_date:"Sanani tanlang",remaining:"Qolgan vaqt",days_n:"{n} kun",day_1:"1 kun",today:"Bugun",
 weeks_n:"(taxminan {n} hafta)",week_1:"(taxminan 1 hafta)",not_sched:"Hali imtihonga yozilmaganman",
 not_sched_n:"Muammo yoʻq. Reja moslashuvchan boʻladi, sanani keyinroq qoʻshishingiz mumkin.",
 rem_t:"Oʻqish eslatmalari",rem_d:"Reja boʻyicha borish uchun eslatmalar oling.",rem_time:"Eslatma vaqti:",
 prev_month:"Oldingi oy",next_month:"Keyingi oy",dt_need:"Sanani tanlang yoki «Hali imtihonga yozilmaganman» belgisini qoʻying.",
 rt_t:"Oʻqish tartibingizni tuzing",rt_s:"Oʻqish kunlari va kunlik vaqtni tanlang. Charchamaslik va muntazam boʻlish uchun dam olish kunlarini ham belgilang.",
 days_t:"Oʻqish kunlarini tanlang",days_i:"Dam olish kunlari sogʻlom rejaning bir qismi. Ularni istalgan vaqtda oʻzgartirish mumkin.",
 leg_study:"Oʻqish kuni ({n} kun)",leg_study1:"Oʻqish kuni (1 kun)",leg_rest:"Dam olish kuni ({n} kun)",leg_rest1:"Dam olish kuni (1 kun)",
 time_t:"Kunlik oʻqish vaqti",time_i:"Band kunlarda ham bajara oladigan vaqtni tanlang.",min:"daq",
 pref_rem:"Qulay eslatma vaqti",weekly:"Haftalik oʻquv reja",weekly_f:"{d} kun × {m} daqiqa = ",weekly_f1:"1 kun × {m} daqiqa = ",
 per_week:"haftasiga {n} daqiqa",need_day:"Kamida bitta oʻqish kunini tanlang.",
 dg_t:"Boshlangʻich darajangizni aniqlang",dg_s:"Hozirgi darajangizni, kuchli tomonlaringiz va oʻsish joylarini bilish hamda shaxsiy reja olish uchun boshlangʻich diagnostikadan oʻting.",
 scope_t:"Diagnostika hajmini tanlang",both:"Ikkalasi",covers:"Qamrab oladi:",
 math_cov:"algebra, ilgʻor matematika, masala yechish va maʼlumotlar tahlili, geometriya va trigonometriya",
 rw_cov:"oʻqish (maʼlumot va gʻoyalar, matn tuzilishi) va yozish (grammatika, fikr ifodasi, ritorika)",
 mins_n:"~{n} daqiqa",qs_n:"~{n} ta savol",timed:"Vaqtli (sozlanadi)",
 get_t:"Nimalarga ega boʻlasiz",g1:"Hozirgi darajangiz bahosi",g2:"Mavzular boʻyicha kuchli tomonlaringiz",g3:"Yaxshilash kerak boʻlgan joylar",g4:"Keyingi qadamlar bilan shaxsiy reja",
 dg_note:"Bu boshlangʻich diagnostika, rasmiy SAT bali emas va toʻliq SAT sinov testi emas.",
 rules_t:"Test qoidalari",rule1:"Toʻxtatib, keyinroq davom ettirishingiz mumkin.",rule2:"Javoblaringiz avtomatik saqlanadi.",rule3:"Natijalar faqat oʻqish va rejalashtirish uchun.",
 start_diag:"Diagnostikani boshlash",resume_diag:"Diagnostikani davom ettirish",
 diag:"Diagnostika",diag_m:"Diagnostika · Matematika",diag_r:"Diagnostika · Reading & Writing",diag_b:"Diagnostika · Matematika va Reading & Writing",
 questions:"Savollar",f_all:"Hammasi ({n})",f_ans:"Javob berilgan ({n})",f_un:"Javob berilmagan ({n})",f_mk:"Belgilangan ({n})",
 l_ans:"Javob berilgan ({n})",l_cur:"Joriy ({n})",l_un:"Javob berilmagan ({n})",l_mk:"Tekshirish uchun belgilangan ({n})",
 q_of:"{n}-savol, jami {t}",mark:"Tekshirish uchun belgilash",marked:"Belgilangan",prev:"Oldingi",next:"Keyingi",finish:"Yakunlash",
 saved:"Barcha javoblar saqlandi",saving:"Saqlanmoqda…",timer_l:"(diagnostika)",time_left:"Qolgan vaqt",pause:"Toʻxtatish",
 paused_t:"Diagnostika toʻxtatildi",paused_d:"Javoblaringiz va qolgan vaqt shu qurilmada saqlandi. Tayyor boʻlganingizda davom eting.",resume:"Davom ettirish",
 exit:"Saqlash va chiqish",
 sub_t:"Diagnostikani yuborasizmi?",sub_d:"{t} ta savoldan {a} tasiga javob berdingiz. Tekshirish uchun belgilangan: {m}. Yuborgandan keyin javoblarni oʻzgartirib boʻlmaydi.",
 sub_btn:"Yuborish",keep:"Ishlashda davom etish",timeup_t:"Vaqt tugadi",timeup_d:"Javoblaringiz saqlandi va yuborildi.",
 done_t:"Diagnostika yuborildi",done_d:"Javoblaringiz shu qurilmada saqlandi. Norasmiy bahoingiz, kuchli tomonlaringiz va keyingi qadamlarni koʻring.",see_res:"Natijalarimni koʻrish",to_dash:"Kabinetga oʻtish",
 done_ans:"Javob berilgan",done_mk:"Belgilangan",done_time:"Sarflangan vaqt",home:"Bosh sahifaga",restart:"Boshidan boshlash",
 jump:"Savolga oʻtish",choice:"Javob variantlari",
 d_alg:"Algebra",d_adv:"Ilgʻor matematika",d_psda:"Masalalar va maʼlumotlar",d_geo:"Geometriya va trigonometriya",
 d_ii:"Maʼlumot va gʻoyalar",d_cs:"Matn tuzilishi",d_eoi:"Fikr ifodasi",d_sec:"Ingliz tili meʼyorlari",
 rw_short:"R&W"
}};

const LANGS=[["en","English","EN"],["ru","Русский","RU"],["uz","Oʻzbekcha","UZ"]];
const LOCALE={en:"en-US",ru:"ru-RU",uz:"uz-Latn-UZ"};

function store(k,v){try{if(v===undefined){return JSON.parse(localStorage.getItem(k)||"null")}localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
let L=(store("sat1600_lang")||"en");if(!D[L])L="en";

function t(k,vars){let s=(D[L]&&D[L][k]!=null)?D[L][k]:(D.en[k]!=null?D.en[k]:k);if(vars)for(const v in vars)s=s.split("{"+v+"}").join(vars[v]);return s}

/* ---------- Icons ---------- */
const P={
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
 book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 bars:'<path d="M6 20v-6M12 20V9M18 20V4" stroke-width="3.2"/>',
 clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',
 layers:'<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 spark:'<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z" fill="currentColor"/><path d="M19 15v4M17 17h4M5 3v3M3.5 4.5h3"/>',
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>',
 chevR:'<path d="M9 6l6 6-6 6"/>',chevD:'<path d="M6 9l6 6 6-6"/>',chevU:'<path d="M6 15l6-6 6 6"/>',chevL:'<path d="M15 6l-6 6 6 6"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 userF:'<circle cx="12" cy="8" r="4.5" fill="currentColor" stroke="none"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z" fill="currentColor" stroke="none"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeOff:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>',
 check:'<path d="M5 12l5 5L20 7"/>',
 checkC:'<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff" stroke-width="2.4"/>',
 checkO:'<circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
 hour:'<path d="M6 2h12M6 22h12M7 2v4a5 5 0 0 0 10 0V2M7 22v-4a5 5 0 0 1 10 0v4"/>',
 bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
 arrowL:'<path d="M19 12H5M12 19l-7-7 7-7"/>',arrowR:'<path d="M5 12h14M12 5l7 7-7 7"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
 pause:'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M10 2h4M19 6l1.5-1.5"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 rules:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 8v8M15 8v8"/>',
 apple:'<path fill="currentColor" stroke="none" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.1zM14 5.1c.7-.9 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z"/>'
};
const GOOGLE='<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function icon(n,cls){if(n==="google")return GOOGLE;return '<svg class="ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||"")+'</svg>'}
function paintIcons(root){(root||document).querySelectorAll("i[data-ic]").forEach(el=>{const w=document.createElement("span");w.innerHTML=icon(el.dataset.ic,el.className);const s=w.firstChild;el.replaceWith(s)})}

/* ---------- Apply language ---------- */
function apply(){
 document.documentElement.lang=L==="uz"?"uz-Latn":L;
 document.querySelectorAll("[data-t]").forEach(e=>{e.textContent=t(e.dataset.t)});
 document.querySelectorAll("[data-th]").forEach(e=>{e.innerHTML=t(e.dataset.th)});
 document.querySelectorAll("[data-tp]").forEach(e=>{e.placeholder=t(e.dataset.tp)});
 document.querySelectorAll("[data-ta]").forEach(e=>{e.setAttribute("aria-label",t(e.dataset.ta))});
 document.querySelectorAll("[data-tt]").forEach(e=>{e.title=t(e.dataset.tt)});
 document.querySelectorAll(".lang").forEach(m=>{const b=m.querySelector("button");if(b)b.querySelector("b").textContent=L.toUpperCase();
  m.querySelectorAll("li button").forEach(x=>x.setAttribute("aria-selected",x.dataset.l===L))});
 document.dispatchEvent(new CustomEvent("langchange",{detail:L}));
}
function setLang(l){if(!D[l])return;L=l;store("sat1600_lang",l);apply()}

/* ---------- Language menu ---------- */
function buildLangMenus(){
 document.querySelectorAll("[data-langmenu]").forEach(host=>{
  host.classList.add("lang");
  host.innerHTML='<button type="button" aria-haspopup="listbox" aria-expanded="false" data-ta="lang">'+icon("globe")+'<b>EN</b>'+icon("chevD")+'</button><ul role="listbox" hidden>'+
   LANGS.map(([c,n,s])=>'<li role="none"><button type="button" role="option" data-l="'+c+'">'+n+' <small>'+s+'</small></button></li>').join("")+'</ul>';
  const btn=host.querySelector("button"),ul=host.querySelector("ul");
  btn.addEventListener("click",e=>{e.stopPropagation();const open=ul.hidden;closePops();ul.hidden=!open;btn.setAttribute("aria-expanded",open);if(open)ul.querySelector("[aria-selected=true]")?.focus()});
  ul.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{setLang(b.dataset.l);ul.hidden=true;btn.setAttribute("aria-expanded","false");btn.focus()}));
  ul.addEventListener("keydown",e=>{const items=[...ul.querySelectorAll("button")];const i=items.indexOf(document.activeElement);
   if(e.key==="ArrowDown"){e.preventDefault();items[(i+1)%items.length].focus()}if(e.key==="ArrowUp"){e.preventDefault();items[(i-1+items.length)%items.length].focus()}});
 });
}
function closePops(){document.querySelectorAll(".lang ul,.pop[data-pop]").forEach(u=>u.hidden=true);document.querySelectorAll("[aria-expanded=true]").forEach(b=>{if(!b.matches(".menu-btn"))b.setAttribute("aria-expanded","false")})}
document.addEventListener("click",e=>{if(!e.target.closest(".lang,.pop,[data-popbtn]"))closePops()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closePops();const n=document.querySelector(".topnav.open");if(n){n.classList.remove("open");document.querySelector(".menu-btn")?.setAttribute("aria-expanded","false")}}});

/* ---------- Popovers (notifications, profile) ---------- */
function wirePops(){
 document.querySelectorAll("[data-popbtn]").forEach(b=>{const p=document.getElementById(b.dataset.popbtn);if(!p)return;p.dataset.pop="1";
  b.addEventListener("click",e=>{e.stopPropagation();const open=p.hidden;closePops();p.hidden=!open;b.setAttribute("aria-expanded",open)})});
 const mb=document.querySelector(".menu-btn"),nav=document.querySelector(".topnav");
 if(mb&&nav){mb.addEventListener("click",()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");mb.setAttribute("aria-expanded","false")}))}
}

/* ---------- Password visibility ---------- */
function wireEyes(){document.querySelectorAll("[data-eye]").forEach(b=>{const inp=document.getElementById(b.dataset.eye);
 const upd=()=>{const shown=inp.type==="text";b.innerHTML=icon(shown?"eyeOff":"eye");b.setAttribute("aria-label",t(shown?"hide_pw":"show_pw"));b.setAttribute("aria-pressed",shown)};
 b.addEventListener("click",()=>{inp.type=inp.type==="password"?"text":"password";upd()});document.addEventListener("langchange",upd);upd()})}

/* ---------- Setup storage ---------- */
function setup(patch){const s=store("sat1600_setup")||{};if(patch){Object.assign(s,patch);store("sat1600_setup",s)}return s}

/* ---------- Validation helpers ---------- */
const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const pwRules=v=>[v.length>=8,/[A-Za-zЀ-ӿ]/.test(v)&&/\d/.test(v),v.length>0&&!/\s/.test(v)];
function fieldErr(inp,msg){const w=inp.closest(".inp");if(w)w.classList.toggle("bad",!!msg);inp.setAttribute("aria-invalid",msg?"true":"false");
 const e=document.getElementById(inp.id+"-e");if(e)e.textContent=msg||""}

window.SAT={P,D,t,icon,setLang,get lang(){return L},locale:()=>LOCALE[L],store,setup,okEmail,pwRules,fieldErr,paintIcons,apply};

document.addEventListener("DOMContentLoaded",()=>{paintIcons();buildLangMenus();wirePops();wireEyes();apply()});
})();
