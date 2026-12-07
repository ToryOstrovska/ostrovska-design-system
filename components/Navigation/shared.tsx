export type NavigationItemId = "services" | "about" | "process" | "contact";

export interface NavigationItem {
  id: NavigationItemId;
  label: string;
  href: string;
  /** Лише в мобільному меню (до `lg`), у рядку на широкому екрані не показується. */
  mobileOnly?: boolean;
}

/** Пункти меню: якорі на секції головної сторінки. «Як я працюю» — лише в мобільному меню. */
export const navigationItems: NavigationItem[] = [
  { id: "services", label: "Послуги", href: "#services" },
  { id: "about", label: "Про мене", href: "#about" },
  { id: "process", label: "Як я працюю", href: "#process", mobileOnly: true },
  { id: "contact", label: "Контакти", href: "#contact" },
];

/** Якорі меню: на головній — `#services`, на інших сторінках — `/#services`. */
export function itemHref(item: NavigationItem, onHome: boolean) {
  return onHome ? item.href : `/${item.href}`;
}

/** Рядок шапки: розкладка `<header>` і її копії в шарі «Пекмена» (Pekmen.tsx) — одні й ті самі класи, щоб копія лягала точно. */
export const barClass = "flex items-center justify-between gap-4 pr-4 lg:gap-6 lg:pr-8";

/** Імʼя поруч із логотипом: з `md`, `font-hand`. Посилання й копія в «Пекмені» мають однаковий розмір. */
export const nameClass = "hidden font-hand text-hand whitespace-nowrap text-ink md:inline";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Текст пункту меню: активний — `accent` з підкресленням, решта — `ink`, підкреслення при hover. */
export function itemClass(active: boolean) {
  return `text-button underline-offset-8 decoration-2 ${focusRing} ${active ? "text-accent underline" : "text-ink hover:underline"}`;
}

/** Кнопка теми, бургер і хрестик: 44×44, `rounded-field`, межа `ink` (Figma: border/strong, radius/field). */
export const iconButtonClass = `flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-field border-2 border-ink text-ink hover:bg-ink/5 ${focusRing}`;

/** Іконка бургера або хрестика, `size-5`. */
export function MenuIcon({ name }: { name: "burger" | "close" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d={name === "close" ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
    </svg>
  );
}
