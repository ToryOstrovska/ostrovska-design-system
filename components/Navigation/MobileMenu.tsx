"use client";

import { useEffect, useEffectEvent, useRef, type KeyboardEvent, type MouseEvent, type RefObject, type SyntheticEvent, type TransitionEvent } from "react";
import { PixelFooterStrip } from "@/components/PixelFooterStrip/PixelFooterStrip";
import { LanguageSwitch } from "@/components/LanguageSwitch/LanguageSwitch";
import { useHref, useText } from "@/i18n/client";
import { SocialLinks } from "@/components/SocialLinks/SocialLinks";
import type { LanguageSwitchVariant } from "@/lib/language-switch";
import { FoxLogoButton } from "./FoxLogo";
import "./MobileMenu.css";
import { focusRing, iconButtonClass, itemClass, MenuIcon, navigationItems, NavigationLink } from "./shared";
import { ThemeButton } from "./ThemeButton";

interface MobileMenuProps {
  id: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  /** Адреса поточної сторінки: її пункт активний. */
  pathname: string | null;
  /** Перемикач мов під пунктами; `null` — схований. */
  languages: LanguageSwitchVariant | null;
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

/** Чи це клік по затемненню там, де браузер ще не знає closedby (Safari). */
function isBackdropClick(event: MouseEvent<HTMLDialogElement>) {
  const dialog = event.currentTarget;
  if ("closedBy" in HTMLDialogElement.prototype || event.target !== dialog) return false;
  const box = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  return !inside;
}

/** Запас (мс) до тривалості переходу, якщо transitionend не прийде. */
const CLOSE_TIMEOUT_MARGIN = 50;

/**
 * Мобільне меню (до `lg`): `<dialog>`, який Navigation відкриває через `showModal()`.
 * До `md` — на весь екран, з `md` до `lg` — шухляда 390 px справа із затемненням.
 * Решту сторінки браузер робить недоступною (inert), прокрутку блокує `html:has(dialog:modal)` у globals.css.
 * Рух — у `MobileMenu.css`; закриття: `data-closing` → кінець переходу → `dialog.close()`.
 */
export function MobileMenu({ id, dialogRef, pathname, languages, onClose }: MobileMenuProps) {
  const { name, navigation: text, footer } = useText("common");
  const localize = useHref();
  const closeTimer = useRef<number | undefined>(undefined);

  /** Анімоване закриття. Переходу немає (prefers-reduced-motion) — закриває одразу. */
  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open || "closing" in dialog.dataset) return;
    dialog.dataset.closing = "";
    // Без subtree: лише переходи самої панелі, без затемнення й кнопок усередині.
    const ends = dialog.getAnimations().map((animation) => Number(animation.effect?.getComputedTiming().endTime ?? 0));
    if (ends.length === 0) dialog.close();
    else closeTimer.current = window.setTimeout(() => dialog.close(), Math.max(...ends) + CLOSE_TIMEOUT_MARGIN);
  }

  /** Escape, «назад» на Android і клік по затемненню (closedby): замість миттєвого закриття — анімоване. */
  function onCancel(event: SyntheticEvent<HTMLDialogElement>) {
    // Повторний Escape браузер може не дати скасувати: тоді меню закриється саме, без анімації.
    if (!event.nativeEvent.cancelable) return;
    event.preventDefault();
    close();
  }

  function onTransitionEnd(event: TransitionEvent<HTMLDialogElement>) {
    const dialog = event.currentTarget;
    // Події спливають від кнопок усередині, а затемнення (::backdrop) закінчує раніше за панель.
    if (event.target !== dialog || event.pseudoElement || !("closing" in dialog.dataset)) return;
    dialog.close();
  }

  /** Подія close приходить за будь-якого закриття, тож прибираємо тут. */
  function onDialogClose() {
    window.clearTimeout(closeTimer.current);
    delete dialogRef.current?.dataset.closing;
    onClose();
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Змінився лише якір («назад» з /#services на /): сторінка та сама, тож pathname у Navigation цього не помітить.
  // Після вибору пункту меню вже закривається, і повторний close() нічого не робить.
  const onHashChange = useEffectEvent(close);
  useEffect(() => {
    const listener = () => onHashChange();
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, []);

  // Екран став широким (lg) — пункти вже в шапці, меню закриваємо одразу, без анімації.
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
      aria-label={text.dialogLabel}
      closedby="any"
      onCancel={onCancel}
      onClose={onDialogClose}
      onClick={(event) => {
        if (isBackdropClick(event)) close();
      }}
      onTransitionEnd={onTransitionEnd}
      onKeyDown={loopTab}
      // open:flex, а не flex: інакше закритий діалог став би видимим.
      className="mobile-menu fixed inset-y-0 right-0 left-auto h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain bg-canvas text-ink open:flex md:w-drawer lg:hidden backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-scrim/45 theme-dark:backdrop:bg-scrim/60"
    >
      {/* Рядок шапки: ті самі розміри й відступи, що в Navigation, тож хрестик стоїть на місці бургера.
          Закріплений: на низькому екрані хрестик видно й після прокрутки меню. */}
      <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-4 bg-canvas pr-4">
        <FoxLogoButton />
        <div className="flex items-center gap-3">
          <ThemeButton />
          <button type="button" aria-label={text.closeMenu} onClick={close} className={iconButtonClass}>
            <MenuIcon name="close" />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 flex-col px-6 pt-6 pb-8">
        {/* Імʼя й роль — одне посилання на головну (48 px): на 375 у шапці імені немає. */}
        <NavigationLink href="/" pathname={pathname} onClick={close} className={`group rounded-field px-4 ${focusRing}`}>
          <span className="mb-1 block font-hand text-hand decoration-2 underline-offset-4 underline-reveal group-hover:decoration-current">{name}</span>
          <span className="block text-small text-ink-muted">{text.role}</span>
          <span className="sr-only"> – {pathname === localize("/") ? text.toStart : text.toHome}</span>
        </NavigationLink>
        <nav aria-label={text.mobileLabel} className="mt-3">
          <ul className="flex flex-col">
            {navigationItems.map((item, index) => (
              <li key={item.id}>
                <NavigationLink
                  ref={index === 0 ? markAutofocus : undefined}
                  href={item.href}
                  pathname={pathname}
                  // Будь-який пункт, зокрема поточної сторінки, закриває меню; перехід за посиланням працює і під відкритим діалогом.
                  onClick={close}
                  className={`flex min-h-12 items-center rounded-field px-4 ${itemClass(localize(item.href) === pathname)}`}
                >
                  {text.items[item.id]}
                </NavigationLink>
              </li>
            ))}
          </ul>
        </nav>
        {languages && (
          <div className={`mt-6 ${languages === "menu" ? "px-4" : ""}`}>
            <LanguageSwitch variant={languages} place="drawer" pathname={pathname} />
          </div>
        )}
        <SocialLinks variant="menu" className="mt-8 px-4" />
      </div>

      <div className="mt-auto shrink-0">
        <PixelFooterStrip variant="compact" />
        <div className="bg-ink px-6 pt-6 pb-8 text-canvas">
          <p className="px-4 text-small">{footer.copyright}</p>
        </div>
      </div>
    </dialog>
  );
}
