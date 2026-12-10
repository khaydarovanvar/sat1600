import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { MESSAGES, approvedUi, type Engine, type Lang } from "@sat1600/shared";
import { kv } from "./store";

export const LANGS: { code: Lang; short: string; name: string }[] = [
  { code: "en", short: "EN", name: "English" },
  { code: "ru", short: "RU", name: "Русский" },
  { code: "uz", short: "UZ", name: "Oʻzbekcha" },
];

const saved = kv.get<Lang | null>("lang", null);
const initial: Lang = saved && saved in MESSAGES ? saved : "en";

void i18n.use(initReactI18next).init({
  resources: { en: { translation: MESSAGES.en }, ru: { translation: MESSAGES.ru }, uz: { translation: MESSAGES.uz } },
  lng: initial,
  fallbackLng: "en",
  interpolation: { escapeValue: false, prefix: "{", suffix: "}" },
  returnNull: false,
});

/** Interface text approved in Translation Management (W-A08) replaces the built-in text in this browser. */
export function applyApproved(E: Pick<Engine, "get">) {
  for (const a of approvedUi(E as Engine)) i18n.addResource(a.l, "translation", a.key, a.text);
}
applyApproved({ get: kv.get } as Pick<Engine, "get">);

function applyHtmlLang(l: string) {
  document.documentElement.lang = l === "uz" ? "uz-Latn" : l;
}
applyHtmlLang(initial);

/** Changes the interface language. Progress is stored separately and is never reset. */
export function setLang(l: Lang) {
  kv.set("lang", l);
  void i18n.changeLanguage(l);
  applyHtmlLang(l);
}
export const currentLang = () => (i18n.language as Lang) || "en";

export default i18n;
