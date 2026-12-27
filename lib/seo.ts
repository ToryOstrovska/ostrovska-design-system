import type { Metadata } from "next";

export const siteUrl = "https://ostrovska-design-system.vercel.app";

const siteName = "Вікторія Островська";

/** Спільна картинка для шерингу, 1200×630: для всіх сторінок і кейсів без власної `ogImage`. */
const defaultImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Вікторія Островська, UX/UI дизайнерка. Поруч піксельна лисичка",
};

export interface PageSeo {
  title: string;
  description: string;
  /** Адреса від кореня сайту: єдина правильна для пошуку й шерингу (`canonical`, `og:url`). */
  path?: string;
  /** Мова для Open Graph, якщо сторінка не українською: `de_DE`. */
  locale?: string;
  /** Та сама сторінка іншими мовами, `hreflang` → адреса, разом із самою собою. Потребує `path`. */
  languages?: Record<string, string>;
  /** Власна картинка сторінки: адреса від кореня сайту. */
  image?: { url: string; width: number; height: number; alt: string };
}

/**
 * Title, description і Open Graph однієї сторінки. Кожна сторінка викликає його сама:
 * Next зливає metadata поверхнево, і без власного `openGraph` сторінка взяла б заголовок головної.
 * Повні адреси картинок Next складає з `metadataBase` (app/layout.tsx).
 */
export function pageMetadata({ title, description, path, locale = "uk_UA", languages, image = defaultImage }: PageSeo): Metadata {
  return {
    title,
    description,
    ...(path && { alternates: { canonical: path, languages } }),
    openGraph: { type: "website", locale, siteName, title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
