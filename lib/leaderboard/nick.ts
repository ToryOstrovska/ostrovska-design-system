/*
  Перевірка ніка без списку образливих слів: той самий код працює в браузері й на сервері. Слова знає лише сервер
  (bad-words.ts).
*/

export const NICK_MAX = 16;

export const cleanNick = (value: unknown) => (typeof value === "string" ? value.normalize("NFC").trim() : "");

/** Однакові ніки: без різниці, великі чи малі літери. */
export const nickKey = (nick: string) => cleanNick(nick).toLowerCase();

/** Довжина в символах, а не в UTF-16: емодзі рахується як один. */
export const nickLength = (nick: string) => Array.from(nick).length;

// Керівні й невидимі знаки: ними можна зламати рядок або вдати чужий нік. U+FE0F – звичайна частина емодзі.
const HIDDEN = /[\p{C}\p{Zl}\p{Zp}]|(?!\uFE0F)\p{Default_Ignorable_Code_Point}/u;
/** Купа значків над однією літерою вилазить за рядок. */
const STACKED = /\p{M}{3,}/u;
const LINK = /:\/\/|www\.|[\p{L}\p{N}-]\.\p{L}{2,}/iu;
const EMAIL = /\S@\S/u;

export function nickProblem(nick: string): "empty" | "bad" | null {
  if (nickLength(nick) > NICK_MAX || HIDDEN.test(nick) || STACKED.test(nick) || LINK.test(nick) || EMAIL.test(nick)) return "bad";
  return /[\p{L}\p{N}]/u.test(nick) ? null : "empty";
}
