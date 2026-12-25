/** Короткі слова, які не лишаємо в кінці рядка: прийменники, сполучники, частки. */
const shortWords =
  "а|і|й|та|о|об|у|в|з|із|зі|до|на|не|ні|за|по|під|над|від|для|без|при|про|або|чи|що|як|це";

const afterShortWord = new RegExp(`(?<![\\p{L}\\p{N}’ʼ'-])(${shortWords}) (?=\\S)`, "giu");

/** Кінець тексту: дві останні групи слів між звичайними пробілами, перед ними ще хоча б слово. */
const lastTwoGroups = /^([\s\S]*\S[ \n])([^\s\u00a0][^ \n]*) ([^\s\u00a0]+)$/u;

/** Скільки знаків разом можна тримати в останньому рядку. */
const inNarrow = 18;
const inWide = 30;

/**
 * Українська типографіка для текстів із Keystatic: нерозривний пробіл після коротких слів
 * і перед тире, а також між двома останніми словами, щоб в останньому рядку не лишалося одне.
 * `wide` — для тексту на всю колонку: там склеюємо й довші слова. У вузьких картках вони вилізли б за край.
 */
export function typeset(text: string, { wide = false } = {}) {
  return text
    .replace(afterShortWord, "$1\u00a0")
    .replace(/ (?=[—–] )/g, "\u00a0")
    .replace(lastTwoGroups, (all, start: string, first: string, last: string) =>
      first.length + last.length < (wide ? inWide : inNarrow) ? `${start}${first}\u00a0${last}` : all,
    );
}
