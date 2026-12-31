import Link from "next/link";
import type { ComponentProps } from "react";
import { useHref } from "@/i18n/client";

export type NavigationItemId = "work" | "automation" | "services" | "about" | "process" | "contact";

export interface NavigationItem {
  /** Він же — ключ назви у словнику: `common.navigation.items`. */
  id: NavigationItemId;
  href: string;
  /** Лише в мобільному меню (до `lg`), у рядку на широкому екрані не показується. */
  mobileOnly?: boolean;
  /** Лише коли опубліковано хоч один кейс автоматизації (проп `automation` шапки). */
  automationOnly?: boolean;
}

/** Пункти меню: секції головної (`/#…`) і окремі сторінки. «Автоматизації» і «Як я працюю» — лише в мобільному меню. */
export const navigationItems: NavigationItem[] = [
  { id: "work", href: "/work" },
  { id: "automation", href: "/automation", mobileOnly: true, automationOnly: true },
  { id: "services", href: "/#services" },
  { id: "about", href: "/about" },
  { id: "process", href: "/#process", mobileOnly: true },
  { id: "contact", href: "/contact" },
];

interface NavigationLinkProps extends Omit<ComponentProps<"a">, "href"> {
  /** Українська адреса: мову додає `useHref`. */
  href: string;
  /** Адреса поточної сторінки (`usePathname`). Збігається з `href` — посилання отримує `aria-current="page"`. */
  pathname: string | null;
}

/**
 * Посилання шапки й мобільного меню: перехід між сторінками — `next/link`.
 * Якір на тій самій сторінці (`/#services` на головній) — звичайний `<a>`: браузер прокручує щоразу,
 * а `next/link` не прокручує, якщо роутер уже «на» цьому якорі (так само в Button).
 * Імʼя (`/`) на самій головній — `/#top`, початок сторінки: `next/link` на ту саму адресу не прокручує взагалі.
 */
export function NavigationLink({ href, pathname, ...rest }: NavigationLinkProps) {
  const localize = useHref();
  const address = localize(href);
  const active = address === pathname;
  const target = active && href === "/" ? localize("/#top") : address;
  const props = { ...rest, href: target, "aria-current": active ? ("page" as const) : undefined };
  return target.startsWith(`${pathname}#`) ? <a {...props} /> : <Link {...props} />;
}

/** Рядок шапки: розкладка `<header>` і її копії в шарі «Пекмена» (Pekmen.tsx) — одні й ті самі класи, щоб копія лягала точно. */
export const barClass = "flex items-center justify-between gap-4 pr-4 lg:gap-6 lg:pr-8";

/** Імʼя поруч із логотипом: з `md`, `font-hand`. Посилання й копія в «Пекмені» мають однаковий розмір. */
export const nameClass = "hidden font-hand text-hand whitespace-nowrap text-ink md:inline";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Текст пункту меню: активний — `accent` з підкресленням, решта — `ink`, підкреслення при hover. */
export function itemClass(active: boolean) {
  return `text-button underline-offset-8 decoration-2 ${focusRing} ${active ? "text-accent underline" : "text-ink underline-reveal hover:decoration-current"}`;
}

/** Кнопка теми, бургер і хрестик: 44×44, `rounded-field`, межа `ink` (Figma: border/strong, radius/field). */
export const iconButtonClass = `flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-field border-2 border-ink text-ink transition-tint hover:bg-ink/5 active:bg-ink/10 ${focusRing}`;

/** Іконка бургера або хрестика, `size-5`. */
export function MenuIcon({ name }: { name: "burger" | "close" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={name === "close" ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}
