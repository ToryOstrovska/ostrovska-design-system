"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { useHref, useLang, useSitePages, useText } from "@/i18n/client";
import { showLanguageSwitch } from "@/lib/language-switch";
import { FoxLogoLink } from "./FoxLogo";
import { LandingLayer } from "./Landing";
import { finishLanding } from "./landing-run";
import { MobileMenu } from "./MobileMenu";
import "./Navigation.css";
import { finishPekmen, usePekmenRun } from "./pekmen-run";
import { PekmenLayer } from "./Pekmen";
import { barClass, focusRing, iconButtonClass, itemClass, MenuIcon, nameClass, navigationItems, NavigationLink } from "./shared";
import { ThemeButton } from "./ThemeButton";

export { navigationItems } from "./shared";
export type { NavigationItem, NavigationItemId } from "./shared";

export interface NavigationProps {
  /** Чи є в мобільному меню «Автоматизації». За замовчуванням — чи є сторінка /automation мовою сайту (`readSitePages`); проп — для Storybook. */
  automation?: boolean;
  /** Додаткові класи на `<header>`. */
  className?: string;
  /** Перемикач мов. За замовчуванням — як вирішено для всього сайту (lib/language-switch.ts); проп — для Storybook. */
  languages?: boolean;
}

/**
 * Шапка сайту з головним меню, одна на всі сторінки — в app/SiteShell.tsx: лисичка й імʼя (посилання на головну),
 * пункти меню і кнопка теми. Поточну сторінку визначає сама за адресою (`usePathname`). `<header id="nav">` — одна шапка на сторінку, закріплена вгорі (`sticky top-0`).
 * Вгорі сторінки фон прозорий: крізь шапку видно клітинку першої зони (`under-header`) або однотонний `canvas`.
 * Коли сторінку прокручено (`data-scrolled`), фон — суцільний `canvas`, знизу зʼявляються лінія `line` і тінь `shadow-header`.
 * До `lg` замість пунктів — бургер, який відкриває `MobileMenu` (`<dialog>`).
 * Будується лише з токенів `@theme`.
 */
export function Navigation({ automation, className, languages = showLanguageSwitch }: NavigationProps) {
  const lang = useLang();
  const pages = useSitePages();
  // Для ботів (PageSpeed, прев’ю посилань) Vercel рендерить головну за внутрішньою адресою /index, а в браузері це «/»:
  // без заміни підписи шапки й меню різнилися б, і React давав би помилку #418.
  const path = usePathname();
  const pathname = path === "/index" ? "/" : path;
  const { name, navigation: text } = useText("common");
  const localize = useHref();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Поки біжить «Пекмен», шапка лишається в старій темі: нову їй дає «ніч», що накриває її слідом за лисичкою.
  const pekmen = usePekmenRun();

  // «Сторож» 1 px на початку сторінки: видно не повністю — отже, сторінку прокручено.
  // Саме intersectionRatio: isIntersecting лишається true, коли сторож лише торкається краю (scrollY = 1).
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => setScrolled(entries[entries.length - 1].intersectionRatio < 1),
      { threshold: 1 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Шапка в layout лишається між сторінками: нова сторінка (пункт меню, «назад» у браузері) — закриваємо меню.
  // Зміну самого якоря (/#services → /) ловить MobileMenu.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  function openMenu() {
    finishLanding();
    // Відкрите меню — без бігу: «Пекмен», що ще тривав, одразу доходить до кінця.
    finishPekmen();
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function onMenuClose() {
    setOpen(false);
    // Явно, бо Safari не фокусує кнопку після кліку й сам фокус на неї не поверне.
    // preventScroll — щоб не збити прокрутку до секції.
    burgerRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 size-px" />
      {/* Шапка закріплена (sticky top-0) на всіх ширинах, фон — у Navigation.css: вгорі прозорий, прокручено — canvas.
          Висота 76 (до md) / 80 (з md) — від логотипа; на неї ж відступає прокрутка (scroll-padding-top у globals.css).
          Лінія — ::after одразу під шапкою (top-full), а не border-b: висота не змінюється. Тінь — ::before.
          Обидва псевдоелементи є завжди, data-scrolled змінює лише їхню opacity; перехід — у Navigation.css.
          data-theme під час «Пекмена» закріплює стару тему шапки (див. вище); сам шар «Пекмена» — останній нащадок. */}
      <header
        id="nav"
        // Сюди переходить фокус після «Нагору» (components/BackToTop).
        tabIndex={-1}
        data-scrolled={scrolled || undefined}
        data-theme={pekmen?.from}
        style={pekmen ? ({ "--header-grid-y": `${pekmen.gridY ?? 0}px` } as CSSProperties) : undefined}
        className={[
          `site-header sticky top-0 z-20 outline-none ${barClass}`,
          // Під час «Пекмена» шапка непрозора: сторінка під нею вже міняє тему.
          pekmen && (pekmen.gridY === null ? "bg-canvas" : "header-grid bg-grid"),
          "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:shadow-header data-scrolled:before:opacity-100",
          "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:border-b after:border-line after:opacity-0 data-scrolled:after:opacity-100",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex min-w-0 items-center gap-6">
          <FoxLogoLink pathname={pathname} />
          {/* До md імені немає (макет 375), там на головну веде імʼя в мобільному меню. На самій головній — на початок сторінки. */}
          <NavigationLink
            href="/"
            pathname={pathname}
            aria-label={`${name} – ${pathname === localize("/") ? text.toStart : text.toHome}`}
            className={`${nameClass} decoration-2 underline-offset-8 underline-reveal hover:decoration-current ${focusRing}`}
          >
            {name}
          </NavigationLink>
        </div>

        <nav aria-label={text.label} className="flex items-center gap-3 lg:gap-8">
          {/* Широкий екран: пункти в рядок. py-3 на рядковому посиланні: зона натискання 45 px, а розкладка шапки та сама
              (копія в Pekmen.tsx обходиться без нього). */}
          <ul className="hidden items-center gap-8 whitespace-nowrap lg:flex">
            {navigationItems
              .filter((item) => !item.mobileOnly)
              .map((item) => (
                <li key={item.id}>
                  <NavigationLink
                    href={item.href}
                    pathname={pathname}
                    className={`rounded-control py-3 ${itemClass(localize(item.href) === pathname)}`}
                  >
                    {text.items[item.id]}
                  </NavigationLink>
                </li>
              ))}
          </ul>

          {/* До lg перемикач мов — у мобільному меню. */}
          {languages && (
            <>
              <div className="hidden lg:block">
                <LanguageSwitch place="header" pathname={pathname} />
              </div>
              {/* Без JavaScript бургер меню не відкриє, тож до lg кнопка мов стоїть у шапці. */}
              <noscript className="lg:hidden">
                <LanguageSwitch place="noscript" pathname={pathname} />
              </noscript>
            </>
          )}

          <ThemeButton />

          {/* Вузький екран: бургер. Хрестик — у самому меню. */}
          <button
            ref={burgerRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={text.openMenu}
            onClick={openMenu}
            className={`${iconButtonClass} lg:hidden`}
          >
            <MenuIcon name="burger" />
          </button>
        </nav>
        <LandingLayer />
        <PekmenLayer pathname={pathname} languages={languages} />
      </header>
      <MobileMenu
        id={menuId}
        dialogRef={dialogRef}
        pathname={pathname}
        automation={automation ?? Boolean(pages["/automation"]?.includes(lang))}
        languages={languages}
        onClose={onMenuClose}
      />
    </>
  );
}
