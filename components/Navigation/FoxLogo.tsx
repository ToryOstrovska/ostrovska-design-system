import logo from "@/assets/logo-fox.svg";
import { focusRing } from "./shared";
import { toggleTheme } from "./useTheme";

/** Логотип з assets через <use>: плита бере колір від `text-ink`, кольори лисички задані в самому SVG. */
function FoxLogo() {
  return (
    <svg viewBox="0 0 128 80" width="128" height="80" aria-hidden="true" className="h-19 w-auto shrink-0 text-ink md:h-20">
      <use href={`${logo.src}#logo`} />
    </svg>
  );
}

/**
 * Лисичка-пасхалка: клік по логотипу перемикає тему, як `ThemeButton`.
 * Поза порядком Tab (`tabIndex={-1}`): з клавіатури тему змінює основна кнопка, двох однакових зупинок не треба.
 */
export function FoxLogoButton() {
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label="Змінити тему"
      onClick={toggleTheme}
      className={`shrink-0 cursor-pointer ${focusRing}`}
    >
      <FoxLogo />
    </button>
  );
}
