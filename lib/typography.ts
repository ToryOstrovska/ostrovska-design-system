/** Короткі слова, які не лишаємо в кінці рядка: прийменники, сполучники, частки. */
const shortWords =
  "а|і|й|та|о|об|у|в|з|із|зі|до|на|не|ні|за|по|під|над|від|для|без|при|про|або|чи|що|як|це";

const afterShortWord = new RegExp(`(?<![\\p{L}\\p{N}’ʼ'-])(${shortWords}) (?=\\S)`, "giu");

/** Останні два слова довгого тексту: разом до 18 знаків (вужчі за найвужчу картку), перед ними ще хоча б слово. */
const lastTwoWords = /^([\s\S]*\S\s)(\S+) (\S+)$/u;
const keepTogether = 18;

/**
 * Українська типографіка для текстів із Keystatic: нерозривний пробіл після коротких слів
 * і перед тире, а також між двома останніми словами, щоб в останньому рядку не лишалося одне.
 * Довгі рядки браузер однаково переносить між рештою слів.
 */
export function typeset(text: string) {
  return text
    .replace(lastTwoWords, (all, start: string, first: string, last: string) =>
      first.length + last.length < keepTogether ? `${start}${first}\u00a0${last}` : all,
    )
    .replace(afterShortWord, "$1\u00a0")
    .replace(/ (?=[—–] )/g, "\u00a0");
}
