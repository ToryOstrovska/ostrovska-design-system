"use client";

import { useText } from "@/i18n/client";
import { iconButtonClass } from "./shared";
import { toggleTheme, useIsDark } from "./useTheme";

/**
 * Кнопка теми 44×44, як бургер. Іконка показує тему, яку кнопка увімкне: у світлій — місяць, у темній — сонце.
 * Підпис незмінний — «Темна тема», а стан каже `aria-pressed` (true — темна ввімкнена): змінний підпис разом з
 * `aria-pressed` озвучувався б двічі («Увімкнути світлу тему, натиснуто»).
 * Клік запускає «Пекмена» (`toggleTheme`, pekmen-run.ts): `aria-pressed` і збереження теми
 * оновлюються одразу, а не після анімації, фокус лишається на кнопці.
 * Іконку обирає CSS (`theme-dark:`), а не React: у збереженій темній темі місяць не блимає до гідратації.
 * `data-pekmen-target` — до цієї кнопки (в шапці) біжить лисичка.
 */
export function ThemeButton() {
  const text = useText("common").navigation;
  const dark = useIsDark();
  return (
    <button
      type="button"
      aria-label={text.darkTheme}
      aria-pressed={dark}
      data-pekmen-target
      onClick={toggleTheme}
      className={iconButtonClass}
    >
      <ThemeIcons />
    </button>
  );
}

/** Місяць і сонце; видно одну з двох, залежно від `data-theme` предка. Копія кнопки в «Пекмені» бере ті самі іконки. */
export function ThemeIcons() {
  return (
    <>
      {/* Tabler Icons (outline): moon, sun — 24 px, лінія 1.75, як у макеті. */}
      <svg {...iconProps} className="size-6 theme-dark:hidden">
        <path d="M12 3h.393a7.5 7.5 0 0 0 7.92 12.446A9 9 0 1 1 12 2.992z" />
      </svg>
      <svg {...iconProps} className="hidden size-6 theme-dark:block">
        <path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M3 12h1M12 3v1M20 12h1M12 20v1M5.6 5.6l.7 .7M18.4 5.6l-.7 .7M17.7 17.7l.7 .7M6.3 17.7l-.7 .7" />
      </svg>
    </>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;
