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
  /** Власна картинка сторінки: адреса від кореня сайту. */
  image?: { url: string; width: number; height: number; alt: string };
}

/**
 * Title, description і Open Graph однієї сторінки. Кожна сторінка викликає його сама:
 * Next зливає metadata поверхнево, і без власного `openGraph` сторінка взяла б заголовок головної.
 * Повні адреси картинок Next складає з `metadataBase` (app/layout.tsx).
 */
export function pageMetadata({ title, description, image = defaultImage }: PageSeo): Metadata {
  return {
    title,
    description,
    openGraph: { type: "website", locale: "uk_UA", siteName, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
