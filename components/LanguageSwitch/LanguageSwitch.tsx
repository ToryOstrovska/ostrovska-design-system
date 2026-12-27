"use client";

import { useId } from "react";
import iconCheck from "@/assets/icon-check.svg";
import iconChevron from "@/assets/icon-chevron-down.svg";
import { focusRing, itemClass } from "@/components/Navigation/shared";
import { chipShape } from "@/components/RadioChips/chip";
import { useSitePages, useText } from "@/i18n/client";
import { langCodes, langNames, langs, localePath, splitLocale, type Lang } from "@/lib/i18n";
import type { LanguageSwitchVariant } from "@/lib/language-switch";

export interface LanguageSwitchProps {
  /** `row` — коди мов у рядок, `menu` — кнопка з поточною мовою, під нею список повних назв. */
  variant: LanguageSwitchVariant;
  /** Де стоїть: у рядку шапки (з `lg`) чи в мобільному меню. */
  place: "header" | "drawer";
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

/** «EN», для скрінрідера — «EN English». */
function Code({ lang }: { lang: Lang }) {
  return (
    <span>
      {langCodes[lang]}
      <span className="sr-only"> {langNames[lang]}</span>
    </span>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
      <use href={`${iconCheck.src}#icon`} />
    </svg>
  );
}

/** Варіант «рядок»: коди поруч, поточна — `accent` з підкресленням, як активний пункт меню. */
function Row({ links, place }: { links: LanguageLink[]; place: LanguageSwitchProps["place"] }) {
  return (
    <ul className={`flex items-center ${place === "header" ? "" : "gap-2"}`}>
      {links.map((link) => (
        <li key={link.lang}>
          <a
            {...linkProps(link)}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-control ${place === "header" ? "" : "px-4"} ${itemClass(link.active)}`}
          >
            <Code lang={link.lang} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Варіант «меню» в шапці: список відкриває `popover`, тож Escape і клік поза ним закривають його самі. */
function Menu({ links, label }: { links: LanguageLink[]; label: string }) {
  const id = useId();
  const current = links.find(({ active }) => active) ?? links[0];

  return (
    <>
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
      {/* Шапка закріплена вгорі, тож місце списку стале: під нею, правим краєм під кнопкою (поле 32 + кнопка теми 44 + проміжок 32). */}
      <ul
        id={id}
        popover="auto"
        className="fixed inset-auto top-20 right-27 m-0 min-w-44 rounded-field border border-line bg-surface p-2 text-ink shadow-header"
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
    </>
  );
}

/** Варіант «меню» в шухляді: місце є, тож повні назви одразу, чипами, як на юридичних сторінках. */
function Chips({ links }: { links: LanguageLink[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={link.lang} className="flex">
          <a
            {...linkProps(link)}
            className={`${chipShape} min-h-11 ${focusRing} ${
              link.active ? "border-action bg-action text-canvas" : "border-ink-muted bg-surface text-ink hover:border-ink hover:bg-ink/5"
            }`}
          >
            {link.active && <Check />}
            {langNames[link.lang]}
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
export function LanguageSwitch({ variant, place, pathname }: LanguageSwitchProps) {
  const { languages: label } = useText("common").navigation;
  const links = usePageLanguages(pathname);
  // Немає сторінки поточною мовою — це 404: її збирають без адреси, і перемикач, що зʼявився лише в браузері, дав би помилку #418.
  if (links.length < 2 || !links.some(({ active }) => active)) return null;

  return (
    <div role="group" aria-label={label}>
      {variant === "row" ? <Row links={links} place={place} /> : place === "header" ? <Menu links={links} label={label} /> : <Chips links={links} />}
    </div>
  );
}
