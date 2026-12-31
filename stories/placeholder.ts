import css from "../app/globals.css?raw";

/**
 * Нейтральні заглушки для історій: простий SVG з написом, потрібного розміру.
 * Кольори — токени з app/globals.css. Як справжній скрін, заглушка сама не міняється в темній темі:
 * для неї є окрема версія `night`.
 */
function readTokens(block: string) {
  const read = (name: string) => {
    const value = block.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1];
    if (!value) throw new Error(`Токена --color-${name} немає в app/globals.css`);
    return value;
  };
  return {
    surface: read("surface"),
    cream: read("tint-cream"),
    blue: read("tint-blue"),
    line: read("cabinet-line"),
    ink: read("ink"),
    action: read("action"),
  };
}

const light = readTokens(css.slice(css.indexOf("@theme")));
const dark = readTokens(css.slice(css.search(/^\[data-theme="dark"\]\s*\{/m)));

type Tokens = typeof light;

const toImage = (width: number, height: number, body: string) => ({
  src: `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`,
  )}`,
  width,
  height,
});

const rect = (x: number, y: number, width: number, height: number, fill: string, rest = "") =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" ${rest}/>`;

const label = (text: string, x: number, y: number, size: number, { ink }: Tokens) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-weight="600" font-size="${size}" fill="${ink}" text-anchor="middle" dominant-baseline="middle">${text}</text>`;

/** «Малюнок»: картка 160×204 з вільним нижнім полем під напис від руки. */
export function drawing() {
  const { surface, blue, ink } = light;
  return toImage(
    160,
    204,
    rect(2, 2, 156, 200, surface, `stroke="${ink}" stroke-width="3" rx="4"`) +
      rect(14, 14, 132, 138, blue) +
      label("Малюнок", 80, 83, 24, light),
  );
}

/**
 * «Скріншот» будь-якого розміру. `before` — інший колір і розкладка (стовпчик, без кнопки):
 * у повзунку видно, де «було», а де «стало». `night` — та сама розкладка кольорами темної теми.
 */
export function screenshot(width = 1200, height = 750, variant: "before" | "after" | "night" = "after") {
  const tokens = variant === "night" ? dark : light;
  const { surface, cream, blue, line, action } = tokens;
  const unit = Math.min(width, height) / 20;
  const inner = width - unit * 2;
  const bar = rect(0, 0, width, unit * 2, line) + rect(unit, unit * 0.6, unit * 3, unit * 0.8, surface);
  // Вище за середину: там стоїть кнопка відеоплеєра.
  const text = label("Скріншот", width / 2, height * 0.25, unit * 2, tokens);

  if (variant === "before") {
    const rows = [0.62, 0.72, 0.82].map((top, index) => rect(unit, height * top, inner * (1 - index * 0.2), unit, line));
    return toImage(width, height, rect(0, 0, width, height, cream) + bar + rect(unit, unit * 3, inner, height * 0.2, line) + rows.join("") + text);
  }

  const column = (inner - unit * 2) / 3;
  const cards = [0, 1, 2].map((index) => rect(unit + index * (column + unit), height * 0.66, column, height * 0.26, surface, `rx="${unit / 2}"`));
  const button = rect(width / 2 - unit * 3, height * 0.36, unit * 6, unit * 1.6, action, `rx="${unit * 0.8}"`);
  return toImage(width, height, rect(0, 0, width, height, blue) + bar + button + cards.join("") + text);
}

/** Екрани обкладинки кейсу: компʼютер 16:10 і телефон. */
export const screens = {
  desktop: { src: screenshot().src, alt: "Приклад екрана компʼютера" },
  phone: { src: screenshot(390, 844).src, alt: "Приклад екрана телефона" },
};

/** Обкладинка-сцена 16:9: день і ніч. */
export const scene = {
  day: { wide: screenshot(1920, 1080).src },
  night: { wide: screenshot(1920, 1080, "night").src },
};
