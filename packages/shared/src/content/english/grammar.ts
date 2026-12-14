/* Grammar Lab topics. Ready topics point at a written lesson, whose explanation blocks,
   examples, common mistakes and exercises they reuse. RU/UZ are drafts for native review. */
import type { Cefr } from "../../english";
import type { L3 } from "../../types";

export interface GramTopic {
  id: string; level: Cefr; title: string; blurb: L3;
  /** Lesson that holds the theory and exercises; absent while the topic is still being written. */
  lesson?: string;
}

export const GRAMMAR: GramTopic[] = [
  { id: "be", level: "a1", lesson: "a1-be", title: "The verb be: am, is, are",
    blurb: { en: "Saying who people are and how things are.", ru: "Как сказать, кто это и каково что-то.", uz: "Kim ekanini va narsalar qandayligini aytish." } },
  { id: "ps", level: "a1", lesson: "a1-ps-routines", title: "Present Simple: daily routines",
    blurb: { en: "Habits, routines and general facts.", ru: "Привычки, распорядок дня и общие факты.", uz: "Odatlar, kun tartibi va umumiy faktlar." } },
  { id: "ps-do", level: "a1", lesson: "a1-ps-do", title: "Present Simple: questions and negatives",
    blurb: { en: "Questions and negatives with do and does.", ru: "Вопросы и отрицания с do и does.", uz: "Do va does bilan savol va inkor gaplar." } },
  { id: "past", level: "a2", lesson: "a2-past", title: "Past Simple",
    blurb: { en: "Finished actions in the past: -ed and irregular verbs.", ru: "Завершённые действия в прошлом: -ed и неправильные глаголы.", uz: "O‘tmishda tugagan harakatlar: -ed va noto‘g‘ri fe’llar." } },
  { id: "pp", level: "b1", lesson: "b1-pp", title: "Present Perfect",
    blurb: { en: "Past actions connected to now: have/has + V3.", ru: "Прошлые действия, связанные с настоящим: have/has + V3.", uz: "Hozirgi bilan bog‘liq o‘tmishdagi harakatlar: have/has + V3." } },
  { id: "comp", level: "a2", title: "Comparatives and superlatives",
    blurb: { en: "Bigger, better, the best: comparing things.", ru: "Сравнение: bigger, better, the best.", uz: "Taqqoslash: bigger, better, the best." } },
  { id: "fut", level: "b1", title: "Future forms: will and going to",
    blurb: { en: "Plans, predictions and promises.", ru: "Планы, прогнозы и обещания.", uz: "Rejalar, bashoratlar va va’dalar." } },
  { id: "cond", level: "b2", title: "Conditionals",
    blurb: { en: "If-sentences: real and unreal situations.", ru: "Условные предложения: реальные и нереальные ситуации.", uz: "Shartli gaplar: real va noreal vaziyatlar." } },
  { id: "pass", level: "b2", title: "Passive voice",
    blurb: { en: "When the action matters more than the doer.", ru: "Когда действие важнее того, кто его делает.", uz: "Harakat bajaruvchidan muhimroq bo‘lganda." } },
  { id: "rep", level: "c1", title: "Reported speech",
    blurb: { en: "Telling people what others said.", ru: "Передача чужих слов.", uz: "Boshqalarning gaplarini yetkazish." } },
];
export const GRAM_TOPIC: Record<string, GramTopic> = Object.fromEntries(GRAMMAR.map((g) => [g.id, g]));
