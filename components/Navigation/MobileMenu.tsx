"use client";

import { useEffect, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { PixelFooterStrip } from "@/components/PixelFooterStrip/PixelFooterStrip";
import { SocialLinks } from "@/components/SocialLinks/SocialLinks";
import { FoxLogoButton } from "./FoxLogo";
import { iconButtonClass, itemClass, itemHref, MenuIcon, navigationItems, type NavigationItemId } from "./shared";
import { ThemeButton } from "./ThemeButton";

interface MobileMenuProps {
  id: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  current?: NavigationItemId;
  /** Чи це головна: від цього залежать адреси пунктів. */
  onHome: boolean;
  /** Меню закрилося будь-яким способом (подія `close` діалогу). */
  onClose: () => void;
}

/** Перший пункт отримує фокус, коли showModal() відкриває діалог. Проп `autoFocus` React такого атрибута не ставить. */
function markAutofocus(node: HTMLElement | null) {
  node?.setAttribute("autofocus", "");
}

/** Tab по колу: без цього після останнього елемента фокус іде в панель браузера. Лисичка (tabindex -1) не рахується. */
function loopTab(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const focusable = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([tabindex='-1'])");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const from = event.shiftKey ? first : last;
  if (document.activeElement !== from) return;
  event.preventDefault();
  (event.shiftKey ? last : first).focus();
}

/** Клік по затемненню там, де браузер ще не знає closedby (Safari). */
function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if ("closedBy" in HTMLDialogElement.prototype || event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) dialog.close();
}

/**
 * Мобільне меню (до `lg`): `<dialog>`, який Navigation відкриває через `showModal()`.
 * До `md` — на весь екран, з `md` до `lg` — шухляда 390 px справа із затемненням.
 * Решту сторінки браузер робить недоступною (inert), прокрутку блокує `html:has(dialog:modal)` у globals.css.
 */
export function MobileMenu({ id, dialogRef, current, onHome, onClose }: MobileMenuProps) {
  const close = () => dialogRef.current?.close();

  // Екран став широким (lg) — пункти вже в шапці, меню закриваємо.
  useEffect(() => {
    const wide = window.matchMedia("(width >= 64rem)");
    const onChange = () => {
      if (wide.matches) dialogRef.current?.close();
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label="Меню"
      closedby="any"
      onClose={onClose}
      onClick={closeOnBackdrop}
      onKeyDown={loopTab}
      // open:flex, а не flex: інакше закритий діалог став би видимим.
      className="fixed inset-y-0 right-0 left-auto h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain bg-canvas text-ink open:flex md:w-drawer lg:hidden backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-scrim/45 theme-dark:backdrop:bg-scrim/60"
    >
      {/* Рядок шапки: ті самі розміри й відступи, що в Navigation, тож хрестик стоїть на місці бургера.
          Закріплений: на низькому екрані хрестик видно й після прокрутки меню. */}
      <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-4 bg-canvas pr-4">
        <FoxLogoButton />
        <div className="flex items-center gap-3">
          <ThemeButton />
          <button type="button" aria-label="Закрити меню" onClick={close} className={iconButtonClass}>
            <MenuIcon name="close" />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 flex-col px-6 pt-6 pb-8">
        <div className="px-4">
          <p className="font-hand text-hand">Вікторія Островська</p>
          <p className="text-small text-ink-muted">UX/UI і AI-продуктовий дизайн</p>
        </div>
        <nav aria-label="Мобільне меню" className="mt-3">
          <ul className="flex flex-col">
            {navigationItems.map((item, index) => (
              <li key={item.id}>
                <a
                  ref={index === 0 ? markAutofocus : undefined}
                  href={itemHref(item, onHome)}
                  aria-current={item.id === current ? "page" : undefined}
                  // Спершу закриваємо меню (сторінка знову прокручується), далі браузер сам їде до якоря.
                  onClick={close}
                  className={`flex min-h-12 items-center rounded-field px-4 ${itemClass(item.id === current)}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks variant="menu" className="mt-8 px-4" />
      </div>

      <div className="mt-auto shrink-0">
        <PixelFooterStrip variant="compact" />
        <div className="bg-ink px-6 pt-6 pb-8 text-canvas">
          <p className="px-4 text-small">© 2026 Вікторія Островська</p>
        </div>
      </div>
    </dialog>
  );
}
