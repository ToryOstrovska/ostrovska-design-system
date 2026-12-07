"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FoxLogoButton } from "./FoxLogo";
import { MobileMenu } from "./MobileMenu";
import "./Navigation.css";
import { focusRing, iconButtonClass, itemClass, itemHref, MenuIcon, navigationItems, type NavigationItemId } from "./shared";
import { ThemeButton } from "./ThemeButton";

export { navigationItems } from "./shared";
export type { NavigationItem, NavigationItemId } from "./shared";

export interface NavigationProps {
  /** Активний пункт меню (секція, де зараз людина). Без значення — жоден. */
  current?: NavigationItemId;
  /** `false` поза головною (404, /play): пункти ведуть на `/#…`, імʼя — на `/`. За замовчуванням `true`. */
  onHome?: boolean;
  /** Додаткові класи на `<header>`. */
  className?: string;
}

/**
 * Шапка сайту з головним меню: лисичка (клік перемикає тему), імʼя (посилання на початок сторінки),
 * пункти меню і кнопка теми. `<header id="nav">` — одна шапка на сторінку, закріплена вгорі (`sticky top-0`).
 * Коли сторінку прокручено (`data-scrolled`), знизу зʼявляються лінія `line` і тінь `shadow-header`.
 * До `lg` замість пунктів — бургер, який відкриває `MobileMenu` (`<dialog>`).
 * Будується лише з токенів `@theme`.
 */
export function Navigation({ current, onHome = true, className }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  function openMenu() {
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
      {/* Шапка закріплена (sticky top-0) на всіх ширинах, фон canvas — контент під нею не просвічує.
          Висота 76 (до md) / 80 (з md) — від логотипа; на неї ж відступають секції (scroll-mt) у Section.
          Лінія — ::after одразу під шапкою (top-full), а не border-b: висота не змінюється. Тінь — ::before.
          Обидва псевдоелементи є завжди, data-scrolled змінює лише їхню opacity; перехід — у Navigation.css. */}
      <header
        id="nav"
        data-scrolled={scrolled || undefined}
        className={[
          "site-header sticky top-0 z-20 flex items-center justify-between gap-4 bg-canvas pr-4 lg:gap-6 lg:pr-8",
          "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:shadow-header data-scrolled:before:opacity-100",
          "after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:border-b after:border-line after:opacity-0 data-scrolled:after:opacity-100",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex min-w-0 items-center gap-6">
          <FoxLogoButton />
          {/* До md імені немає (макет 375). Імʼя веде на початок сторінки: href="#top" (за HTML без елемента id="top" — прокрутка
              на самий верх). Якір на саму шапку (#nav) не працює: закріплена шапка вже «на місці».
              Поза головною — на головну. */}
          <a
            href={onHome ? "#top" : "/"}
            aria-label={`Вікторія Островська — ${onHome ? "на початок сторінки" : "на головну"}`}
            className={`hidden font-hand text-hand whitespace-nowrap text-ink decoration-2 underline-offset-8 hover:underline md:inline ${focusRing}`}
          >
            Вікторія Островська
          </a>
        </div>

        <nav aria-label="Головне меню" className="flex items-center gap-3 lg:gap-8">
          {/* Широкий екран: пункти в рядок. */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navigationItems
              .filter((item) => !item.mobileOnly)
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={itemHref(item, onHome)}
                    aria-current={item.id === current ? "page" : undefined}
                    className={`rounded-control ${itemClass(item.id === current)}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>

          <ThemeButton />

          {/* Вузький екран: бургер. Хрестик — у самому меню. */}
          <button
            ref={burgerRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label="Відкрити меню"
            onClick={openMenu}
            className={`${iconButtonClass} lg:hidden`}
          >
            <MenuIcon name="burger" />
          </button>
        </nav>
      </header>
      <MobileMenu id={menuId} dialogRef={dialogRef} current={current} onHome={onHome} onClose={onMenuClose} />
    </>
  );
}
