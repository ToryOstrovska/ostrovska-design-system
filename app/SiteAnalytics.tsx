"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { splitLocale } from "@/lib/i18n";

/** Адмінка й превʼю чернеток у статистику не йдуть, жодною мовою. */
const isPrivate = (pathname: string) => /^\/(keystatic|preview)(\/|$)/.test(splitLocale(pathname).path);

/** Що бачить Vercel: лише адреса сторінки, без параметрів після «?» і якоря. */
const beforeSend: BeforeSend = (event) => {
  const url = new URL(event.url);
  if (isPrivate(url.pathname)) return null;
  return { ...event, url: url.origin + url.pathname };
};

/**
 * Vercel Web Analytics: загальна статистика відвідувань, без cookies і без власних подій. Описана в /datenschutz, розділ 3.
 * Стоїть у `Shell` (сторінки всіма мовами й 404), а не в RootDocument: той спільний і для адмінки.
 */
export function SiteAnalytics() {
  return <Analytics beforeSend={beforeSend} />;
}
