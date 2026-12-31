import { defaultLang, type Lang } from "./i18n";

/** Перше речення: до крапки, після якої починається нове. «напр. так» і «3.5» не рвуться. */
export const firstSentence = (text: string) => text.match(/^[\s\S]+?[.!?…]+(?=\s+[\p{Lu}\d«„“"]|\s*$)/u)?.[0] ?? text;

/** Лапки й місце крапки: українською й німецькою вона після лапок, англійською (США) — перед ними. */
const quotes: Record<Lang, (body: string, dot: string) => string> = {
  uk: (body, dot) => `«${body}»${dot}`,
  de: (body, dot) => `„${body}“${dot}`,
  en: (body, dot) => `“${body}${dot}”`,
};

/**
 * Цитата в лапках за правописом мови сторінки: «Текст». / „Text“. / “Text.” Знаки ? ! … лишаються всередині.
 * Крапку, яку автор поставив у кінці, прибираємо; три крапки – це не крапка, вони лишаються.
 */
export function quoted(text: string, lang: Lang = defaultLang) {
  const body = text.trim().replace(/(?<!\.)\.$/, "");
  return quotes[lang](body, /[?!…]$|\.{3}$/.test(body) ? "" : ".");
}

/** Короткі слова, які не лишаємо в кінці рядка: прийменники, сполучники, частки. */
const shortWords =
  "а|і|й|та|о|об|у|в|з|із|зі|до|на|не|ні|за|по|під|над|від|для|без|при|про|або|чи|що|як|це";

const afterShortWord = new RegExp(`(?<![\\p{L}\\p{N}’ʼ'-])(${shortWords}) (?=\\S)`, "giu");

/** Кінець тексту: дві останні групи слів між звичайними пробілами, перед ними ще хоча б слово. */
const lastTwoGroups = /^([\s\S]*\S[ \n])([^\s\u00a0][^ \n]*) ([^\s\u00a0]+)$/u;

/** Скільки знаків разом можна тримати в останньому рядку. */
const inNarrow = 18;
const inWide = 30;
/** Назва кейсу: на 360 більше в рядок не влазить, і довші слова рвалися б посередині («Evaluation A-gent»). */
const inTitle = 14;

/**
 * Українська типографіка для текстів із Keystatic: нерозривний пробіл після коротких слів
 * і перед тире, а також між двома останніми словами, щоб в останньому рядку не лишалося одне.
 * `wide` — для тексту на всю колонку: там склеюємо й довші слова. У вузьких картках вони вилізли б за край.
 * `title` — для великої назви кейсу: склеюємо лише короткі. Коли перед ними саме коротке слово, воно не лишається
 * саме в першому рядку: «AI Lead» / «Funnel», а не «AI» / «Lead Funnel».
 * «е-книга» в усіх формах не рветься на дефісі.
 */
export function typeset(text: string, { wide = false, title = false } = {}) {
  return text
    .replace(afterShortWord, "$1\u00a0")
    .replace(/ (?=[—–] )/g, "\u00a0")
    // Число не рветься: «2 000», «24 %».
    .replace(/(\d) (?=\d{3}(?!\d)|%)/g, "$1\u00a0")
    .replace(lastTwoGroups, (all, start: string, first: string, last: string) => {
      if (title && start.length <= 3) return `${start.trim()}\u00a0${first} ${last}`;
      return first.length + last.length < (title ? inTitle : wide ? inWide : inNarrow) ? `${start}${first}\u00a0${last}` : all;
    })
    // Після дефіса браузер переносить рядок: U+2060 це забороняє (U+2011 у шрифтах сайту немає). «е» буває й латинська.
    .replace(/(?<!\p{L})([еe]-)(?=книг|книж)/giu, "$1\u2060")
    // Після середнього тире браузер переносить рядок навіть перед нерозривним пробілом: U+2060 це забороняє.
    .replace(/–\u00a0/g, "–\u2060\u00a0");
}
