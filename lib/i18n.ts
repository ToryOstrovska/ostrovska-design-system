/** Мови сайту. Українська — головна: її адреси без префікса, решта — `/en/…` і `/de/…`. */
export const langs = ["uk", "de", "en"] as const;
export type Lang = (typeof langs)[number];

export const defaultLang: Lang = "uk";

/** Назва мови нею самою: для перемикача й чипів на юридичних сторінках. */
export const langNames: Record<Lang, string> = { uk: "Українська", de: "Deutsch", en: "English" };

/** Мова для Open Graph. */
export const ogLocales: Record<Lang, string> = { uk: "uk_UA", de: "de_DE", en: "en_US" };

/** Адреса сторінки певною мовою: `/about` → `/about`, `/en/about`, `/de/about`. `path` — завжди українська адреса, можна з якорем. */
export function localePath(lang: Lang, path: string) {
  if (lang === defaultLang) return path;
  return `/${lang}${path.replace(/^\/(?=#|$)/, "")}`;
}

/** Навпаки: `/en/about` → мова `en` і українська адреса `/about`. `/index` — так Vercel рендерить головну для ботів. */
export function splitLocale(pathname: string): { lang: Lang; path: string } {
  const [, lang, rest] = pathname.match(/^\/(en|de)(\/.*)?$/) ?? [];
  const path = lang ? (rest ?? "/") : pathname;
  return { lang: (lang as Lang) ?? defaultLang, path: path === "/index" ? "/" : path };
}

/** Коротка назва мови в перемикачі. `UA`, а не код мови `UK`: його сплутали б із Великою Британією. */
export const langCodes: Record<Lang, string> = { uk: "UA", en: "EN", de: "DE" };

/** Чи це одна з мов сайту: для значень, які прийшли ззовні. */
export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);

/** Українська адреса сторінки → мови, якими ця сторінка є. Рахує `readSitePages` (lib/site-pages.ts). */
export type SitePages = Record<string, Lang[]>;
