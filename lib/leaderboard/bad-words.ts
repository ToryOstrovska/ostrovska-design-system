/*
  Короткий список образливих слів для ніків: українською, російською, англійською й німецькою. Лише для сервера.
  Додаєш слово: `roots` – корінь, образливий усередині будь-якого слова; `words` – лише як окреме слово, бо той самий
  набір літер є у звичайних словах (class, команда, дебати, стебло). Пиши малими літерами.
  Подвоєння («fuuuck»), цифри замість літер («sh1t»), латинські двійники в кирилиці («xуй») код розпізнає сам.
  Усе не зловить жоден список: решту видаляють із бази вручну.
*/

const cyrillic = {
  roots: [
    "хуй", "хуя", "хує", "хуе", "хуї", "пизд", "пізд", "заеб", "заєб", "наеб", "уеб", "уйоб", "довбойоб", "долбоеб", "йобан", "їбан", "їбат",
    "бляд", "блят", "мудак", "мудил", "гандон", "гондон", "підар", "підор", "пидор", "пидар", "залуп", "шлюх", "курва", "сучка", "сучара",
    "жоп", "срак", "гівн", "говно", "дрочи", "хохол", "хохл", "нігер", "гітлер", "гитлер", "русня",
  ],
  words: [
    "сука", "суки", "негр", "негри", "бля", "лох", "хер", "підр", "манда", "їбу", "ебу", "єбу", "ебать", "єбать", "ебал", "ебло", "єбло", "ебаный", "єбаний", "ебанат",
    "жид", "жиди", "жиды", "чурка", "чурки", "москаль", "москалі", "кацап", "кацапи", "нацист", "нацик",
  ],
};

const latin = {
  roots: [
    "fuck", "shit", "bitch", "nigger", "nigga", "faggot", "asshole", "whore", "bastard", "pussy", "retard", "hitler",
    "arschloch", "scheiss", "scheiß", "fotze", "hurensohn", "wichser", "schlampe", "missgeburt", "kanake", "schwuchtel", "ficken", "gefickt", "siegheil",
    "pizda", "pizdec", "blyat", "mudak", "pidor", "pidar", "zalupa", "gandon", "huesos",
  ],
  words: [
    "ass", "cunt", "cock", "dick", "slut", "fag", "cum", "rape", "rapist", "nazi", "nazis", "porn", "sex", "penis", "vagina", "kkk",
    "fick", "arsch", "hure", "nutte", "neger", "spast", "huy", "xuy", "suka", "blya", "kurwa", "kurva",
  ],
};

/** Без значків над літерами: «ё» → «е», «й» → «и», «ü» → «u». Слова зі списку проходять те саме. */
const plain = (text: string) => text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/ß/g, "ss");

/** Вираз, у якому кожну літеру можна повторити: «fuck» ловить «fuuuck», а «ass» – не «as». */
const pattern = (word: string) => plain(word).replace(/(.)\1*/gu, (run, letter) => `${letter}{${run.length},}`);

const digits: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", $: "s", "!": "i" };
/** Літери-двійники: «xуй» з латинською x і навпаки. */
const toCyrillic: Record<string, string> = { a: "а", b: "в", c: "с", e: "е", i: "і", k: "к", m: "м", h: "н", o: "о", p: "р", t: "т", x: "х", y: "у", z: "з" };
const toLatin = Object.fromEntries(Object.entries(toCyrillic).map(([lat, cyr]) => [cyr, lat]));

const swap = (text: string, map: Record<string, string>) => Array.from(text, (letter) => map[letter] ?? letter).join("");

const lists = [
  { ...cyrillic, twins: toCyrillic },
  { ...latin, twins: toLatin },
].map(({ roots, words, twins }) => ({
  twins,
  bad: new RegExp(`${roots.map(pattern).join("|")}|^(?:${words.map(pattern).join("|")})$`, "u"),
}));

export function hasBadWord(nick: string) {
  const lower = nick.toLowerCase();
  return [lower, swap(lower, digits)].some((variant) =>
    lists.some(({ bad, twins }) => {
      const parts = plain(swap(variant, twins)).split(/[^\p{L}]+/u).filter(Boolean);
      // Розбите на шматочки («f u c k», «ху й») перевіряємо ще й разом. Довгі слова – ні: «wish it» – не лайка.
      const whole = parts.every((part) => part.length <= 2) ? [parts.join("")] : [];
      return [...parts, ...whole].some((part) => bad.test(part));
    }),
  );
}
