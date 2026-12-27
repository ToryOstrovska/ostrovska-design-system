"use client";

import { useEffect, type CSSProperties } from "react";
import foxPuff from "@/assets/fox-puff.svg";
import foxRun from "@/assets/fox-run.svg";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { useHref, useText } from "@/i18n/client";
import type { LanguageSwitchVariant } from "@/lib/language-switch";
import { pixelPath } from "@/lib/pixel-path";
import { FoxLogo } from "./FoxLogo";
import "./Pekmen.css";
import { registerPekmenHost, usePekmenRun } from "./pekmen-run";
import { barClass, iconButtonClass, itemClass, MenuIcon, nameClass, navigationItems } from "./shared";
import { ThemeIcons } from "./ThemeButton";

interface PekmenLayerProps {
  pathname: string | null;
  /** Перемикач мов у копії шапки: такий самий, як у справжній, інакше пункти меню зсунулися б. */
  languages: LanguageSwitchVariant | null;
}

/**
 * Шар «Пекмена» — анімація зміни теми (Figma 439:149699; таймінг, правила й токени — Pekmen.css, docs/homepage.md).
 * Останній нащадок `<header>`, поверх нього: `aria-hidden`, `pointer-events: none`, рухаються лише `transform` і `opacity`.
 * Кнопки шапки під шаром лишаються справжніми: фокус не чіпаємо, повторний клік проходить крізь шар.
 * Шар є, лише поки йде анімація; без неї (reduced-motion, відкрите меню) його не монтуємо взагалі.
 *
 * Знизу вгору: крапки → «ніч» (копія шапки в новій темі, що біжить слідом за лисичкою й закриває крапки) →
 * плита зі старої теми (порожня) → лисичка-біжунка → «ніч» на всю шапку (докриває й плиту) → «пуф» → лисичка в плиті.
 */
export function PekmenLayer({ pathname, languages }: PekmenLayerProps) {
  useEffect(() => registerPekmenHost(), []);
  const run = usePekmenRun();
  if (!run) return null;

  const style = {
    "--pekmen-run": `${run.run}px`,
    "--pekmen-w": `${run.width}px`,
    "--pekmen-btn-x": `${run.buttonX}px`,
    "--pekmen-btn-y": `${run.buttonY}px`,
    "--header-grid-y": `${run.gridY ?? 0}px`,
  } as CSSProperties;
  // Крапки з кроком 15 px, від лисички до кнопки теми (макет: перша на 2 px правіше місця приземлення, остання за 10 px до кінця).
  const dotCount = Math.floor((run.run - 10) / DOT_STEP) + 1;

  return (
    <div aria-hidden="true" inert className="pekmen-layer" style={style}>
      <svg
        className="pekmen-dots"
        width={(dotCount - 1) * DOT_STEP + DOT_SIZE}
        height={DOT_SIZE}
        viewBox={`0 0 ${(dotCount - 1) * DOT_STEP + DOT_SIZE} ${DOT_SIZE}`}
        shapeRendering="crispEdges"
        fill="currentColor"
      >
        <path d={Array.from({ length: dotCount }, (_, index) => `M${index * DOT_STEP} 0h${DOT_SIZE}v${DOT_SIZE}h-${DOT_SIZE}z`).join("")} />
      </svg>

      <div className="pekmen-night" data-theme={run.to}>
        <div className="pekmen-night__clip">
          <div className="pekmen-night__ghost">
            <HeaderCopy pathname={pathname} languages={languages} grid={run.gridY !== null} />
          </div>
        </div>
        <svg className="pekmen-night__edge pekmen-night__edge--sm" viewBox="0 0 12 76" shapeRendering="crispEdges" fill="currentColor">
          <path d={nightEdgePath(2)} />
        </svg>
        <svg className="pekmen-night__edge pekmen-night__edge--md" viewBox="0 0 12 80" shapeRendering="crispEdges" fill="currentColor">
          <path d={nightEdgePath(4)} />
        </svg>
      </div>

      <div className="pekmen-plate">
        <FoxLogo empty />
      </div>

      <Fox className="pekmen-fox pekmen-fox--run" />

      <div className="pekmen-cap" data-theme={run.to}>
        <HeaderCopy pathname={pathname} languages={languages} grid={run.gridY !== null} />
      </div>

      <svg className="pekmen-puff" viewBox="0 0 20 38" shapeRendering="crispEdges">
        <use href={`${foxPuff.src}#puff`} />
      </svg>

      <Fox className="pekmen-fox pekmen-fox--home" />
    </div>
  );
}

const DOT_SIZE = 4;
const DOT_STEP = 15;

/** Лисичка-спрайт: вікно 44×44 над смужкою з двома кадрами ніжок (assets/fox-run.svg), CSS зсуває смужку. */
function Fox({ className }: { className: string }) {
  return (
    <div className={className}>
      <div className="pekmen-fox__clip">
        <svg className="pekmen-fox__sheet" viewBox="0 0 36 18" shapeRendering="crispEdges">
          <use href={`${foxRun.src}#sheet`} />
        </svg>
      </div>
    </div>
  );
}

/**
 * Піксельний край «ночі» (Figma 181:34104): 12 рядків по 6 px у двох стовпчиках, 72 px заввишки.
 * Шапка вища (76 / 80), тож перший і останній ряди подовжено до країв, `padding` — це 2 або 4 px з кожного боку.
 * Малюємо сіткою по 2 px, як `pixelPath` для плити: одна межа, без швів між пікселями.
 */
function nightEdgePath(padding: number) {
  const rows = ["#.", "##", "#.", "#.", "#.", "##", "#.", "##", "#.", ".#", ".#", "#."];
  const cells = 3; // 6 px = 3 клітинки по 2 px
  const grid = rows.flatMap((row) => {
    const wide = [...row].map((cell) => cell.repeat(cells)).join("");
    return Array.from({ length: cells }, () => wide);
  });
  const extra = padding / 2;
  const padded = [...Array(extra).fill(grid[0]), ...grid, ...Array(extra).fill(grid[grid.length - 1])];
  return pixelPath(padded, 2);
}

/**
 * Копія шапки без жодної інтерактивності: так «ніч» показує шапку в новій темі.
 * Розкладка бере ті самі класи, що й справжня шапка (`barClass`, `nameClass`, `itemClass`, `iconButtonClass`),
 * плита порожня: лисичка повертається в неї наприкінці. `grid` — вгорі сторінки фон у клітинку, як під шапкою.
 */
function HeaderCopy({ pathname, languages, grid }: PekmenLayerProps & { grid: boolean }) {
  const { name, navigation: text } = useText("common");
  const localize = useHref();
  return (
    <div className={`${barClass} h-full ${grid ? "header-grid bg-grid" : "bg-canvas"}`}>
      <div className="flex min-w-0 items-center gap-6">
        <FoxLogo empty />
        <span className={nameClass}>{name}</span>
      </div>
      <div className="flex items-center gap-3 lg:gap-8">
        <ul className="hidden items-center gap-8 whitespace-nowrap lg:flex">
          {navigationItems
            .filter((item) => !item.mobileOnly)
            .map((item) => (
              <li key={item.id}>
                <span className={`rounded-control ${itemClass(localize(item.href) === pathname)}`}>{text.items[item.id]}</span>
              </li>
            ))}
        </ul>
        {languages && (
          <div className="hidden lg:block">
            <LanguageSwitch variant={languages} place="header" pathname={pathname} />
          </div>
        )}
        <span className={iconButtonClass}>
          <ThemeIcons />
        </span>
        <span className={`${iconButtonClass} lg:hidden`}>
          <MenuIcon name="burger" />
        </span>
      </div>
    </div>
  );
}
