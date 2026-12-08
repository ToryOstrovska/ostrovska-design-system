import foxPixel from "@/assets/fox-pixel.svg";
import { pixelPath } from "@/lib/pixel-path";
import { toggleTheme } from "./useTheme";

/**
 * Піксельний край плити (Figma 180:38228): сітка 6×6 px, перший ряд на y = 2, рамка 36×76.
 * Перша смужка (`M-1…`) заходить на 1 px під плиту: між нею і краєм немає щілини.
 */
const edgePath = `M-1 2h4v72h-4z${pixelPath(
  [
    "####.", //
    "##..#",
    "###..",
    "###..",
    "#####",
    "###..",
    "#.#..",
    "##...",
    "####.",
    "####.",
    "#..#.",
    "##.##",
  ],
  6,
  0,
  2,
)}`;

/**
 * Логотип: плита `ink`, піксельний край одним `<path>` і лисичка. Нічого не масштабується:
 * до `md` плита 76×76, з `md` — 92×80, край завжди 36×76, тож піксель — рівно 6 px.
 * Кольори лисички задані в її SVG. `empty` — порожня плита без лисички: так «Пекмен» (Pekmen.tsx)
 * малює плиту, з якої лисичка зістрибнула, і копію шапки в новій темі.
 * Клас `fox-logo` — за ним лисичку ховає «приземлення» (Landing.css).
 * `data-pekmen-plate` — за ним «Пекмен» міряє, де закінчується плита.
 */
export function FoxLogo({ empty = false }: { empty?: boolean }) {
  return (
    <span aria-hidden="true" className="flex h-19 items-center text-ink md:h-20">
      <span data-pekmen-plate className="flex h-full w-19 items-center justify-center bg-ink md:w-23">
        {!empty && (
          <svg viewBox="0 0 18 18" shapeRendering="crispEdges" className="fox-logo size-11">
            <use href={`${foxPixel.src}#fox`} />
          </svg>
        )}
      </span>
      <svg viewBox="0 0 36 76" shapeRendering="crispEdges" fill="currentColor" overflow="visible" className="h-19 w-9">
        <path d={edgePath} />
      </svg>
    </span>
  );
}

/**
 * Лисичка-пасхалка: клік по логотипу перемикає тему, як `ThemeButton`.
 * Лише для миші й дотику: `aria-hidden` і `tabIndex={-1}`, бо для клавіатури й скрінрідера є основна кнопка.
 * `preventDefault` на mousedown не дає кліку поставити фокус на схований від скрінрідера елемент.
 */
export function FoxLogoButton() {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onMouseDown={(event) => event.preventDefault()}
      onClick={toggleTheme}
      className="shrink-0 cursor-pointer"
    >
      <FoxLogo />
    </button>
  );
}
