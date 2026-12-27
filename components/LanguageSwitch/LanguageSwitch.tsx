"use client";

import { useId, type FocusEvent } from "react";
import iconCheck from "@/assets/icon-check.svg";
import iconChevron from "@/assets/icon-chevron-down.svg";
import { focusRing, itemClass } from "@/components/Navigation/shared";
import { chipShape } from "@/components/RadioChips/chip";
import { useSitePages, useText } from "@/i18n/client";
import { langCodes, langNames, langs, localePath, splitLocale } from "@/lib/i18n";

export interface LanguageSwitchProps {
  /**
   * Де стоїть: `header` — шапка з `lg`, кнопка з поточною мовою і списком; `drawer` — мобільне меню, чипи;
   * `noscript` — та сама кнопка в шапці до `lg`, лише без JavaScript: мобільне меню тоді не відкривається.
   */
  place: "header" | "drawer" | "noscript";
  /** Адреса поточної сторінки (`usePathname`). */
  pathname: string | null;
}

/** Мови, якими є ця сама сторінка, і їхні адреси. Поточну мову дає адреса, а не тексти шапки: на /de/impressum шапка може бути українською. */
function usePageLanguages(pathname: string | null) {
  const { lang: current, path } = splitLocale(pathname ?? "/");
  const pages = useSitePages();
  const available = langs.filter((lang) => pages[path]?.includes(lang));
  return available.map((lang) => ({ lang, href: localePath(lang, path), active: lang === current }));
}

type LanguageLink = ReturnType<typeof usePageLanguages>[number];

/** Спільне для всіх посилань: `lang` — щоб скрінрідер прочитав назву її мовою. Звичайний `<a>`: у кожної мови свій `<html>`, тож сторінка однаково завантажується заново. */
const linkProps = ({ lang, href, active }: LanguageLink) => ({
  href,
  lang,
  hrefLang: lang,
  "aria-current": active ? ("page" as const) : undefined,
});

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
      <use href={`${iconCheck.src}#icon`} />
    </svg>
  );
}

/**
 * Місце списку: під шапкою (76 / 80), правим краєм під кнопкою. Шапка закріплена, тож воно стале.
 * З `lg` — поле 32 + кнопка теми 44 + проміжок 32; до `lg` — поле 16 + бургер 44 + 12 + кнопка теми 44 + 12.
 */
const listPosition = { header: "top-20 right-27", noscript: "top-19 right-32 md:top-20" };

/** Фокус пішов далі за Tab — список закриваємо, щоб він не закривав сторінку. Escape і клік повз нього `popover` обробляє сам. */
function closeOnLeave(event: FocusEvent<HTMLDivElement>) {
  const next = event.relatedTarget;
  if (next && !event.currentTarget.contains(next)) event.currentTarget.querySelector<HTMLElement>("[popover]")?.hidePopover();
}

/** Кнопка й список повних назв. Відкриває їх браузер (`popover`), тож працює й без JavaScript. */
function Menu({ links, label, place }: { links: LanguageLink[]; label: string; place: keyof typeof listPosition }) {
  const id = useId();
  const current = links.find(({ active }) => active) ?? links[0];

  return (
    <div role="group" aria-label={label} onBlur={closeOnLeave}>
      <button
        type="button"
        popoverTarget={id}
        aria-controls={id}
        aria-label={`${langCodes[current.lang]} – ${label}`}
        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-field border-2 border-ink px-3 text-button text-ink transition-tint hover:bg-ink/5 active:bg-ink/10 ${focusRing}`}
      >
        {langCodes[current.lang]}
        <svg viewBox="0 0 18 18" aria-hidden="true" className="size-4 shrink-0">
          <use href={`${iconChevron.src}#icon`} />
        </svg>
      </button>
      <ul
        id={id}
        popover="auto"
        className={`fixed inset-auto m-0 min-w-44 rounded-field border border-line bg-surface p-2 text-ink shadow-header ${listPosition[place]}`}
      >
        {links.map((link) => (
          <li key={link.lang}>
            <a {...linkProps(link)} className={`flex min-h-11 items-center justify-between gap-4 rounded-field px-4 ${itemClass(link.active)}`}>
              {langNames[link.lang]}
              {link.active && <Check />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Мобільне меню: короткі чипи в один рядок, скрінрідер чує повну назву. */
function Chips({ links, label }: { links: LanguageLink[]; label: string }) {
  return (
    <ul aria-label={label} className="flex gap-2">
      {links.map((link) => (
        <li key={link.lang} className="flex">
          <a
            {...linkProps(link)}
            className={`${chipShape} min-h-11 min-w-11 justify-center ${focusRing} ${
              link.active ? "border-action bg-action text-canvas" : "border-ink-muted bg-surface text-ink hover:border-ink hover:bg-ink/5"
            }`}
          >
            {link.active && <Check />}
            <span aria-hidden="true">{langCodes[link.lang]}</span>
            <span className="sr-only">{langNames[link.lang]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Перемикач мов: справжні посилання на цю саму сторінку іншою мовою. Лише мови, якими вона вже є (`getSitePages`);
 * одна мова або 404 — перемикача немає. Сам мову не вгадує й нічого не запамʼятовує (без cookies).
 */
export function LanguageSwitch({ place, pathname }: LanguageSwitchProps) {
  const { languages: label } = useText("common").navigation;
  const links = usePageLanguages(pathname);
  // Немає сторінки поточною мовою — це 404: її збирають без адреси, і перемикач, що зʼявився лише в браузері, дав би помилку #418.
  if (links.length < 2 || !links.some(({ active }) => active)) return null;
  return place === "drawer" ? <Chips links={links} label={label} /> : <Menu links={links} label={label} place={place} />;
}
