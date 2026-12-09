export const okEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
/** Password rules: at least 8 characters; a letter and a number; no spaces. */
export const pwRules = (v: string): [boolean, boolean, boolean] => [
  v.length >= 8,
  /[A-Za-zЀ-ӿ]/.test(v) && /\d/.test(v),
  v.length > 0 && !/\s/.test(v),
];
export const okNick = (v: string) => /^[A-Za-z0-9_]{3,20}$/.test(v);
