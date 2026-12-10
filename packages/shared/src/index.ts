export * from "./types";
export * from "./storage";
export * from "./validate";
export * from "./engine";
export * from "./extras";
export { HELP, COACH } from "./content/support";
export type { HelpArticle, CoachProblem } from "./content/support";
export { BANK, DIAGNOSTIC } from "./content/questions";
export { DOMAINS, LESSONS, OBJECTIVES } from "./content/curriculum";
export { VOCAB } from "./content/vocabulary";
import en from "./i18n/en.json";
import ru from "./i18n/ru.json";
import uz from "./i18n/uz.json";
/** UI text in English, Russian and Uzbek (Latin). Placeholders use {name}. */
export const MESSAGES = { en, ru, uz } as const;
export type MessageKey = keyof typeof en;
export * from "./learner";
export * from "./admin";
export * from "./admincontent";
