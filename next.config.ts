import type { NextConfig } from "next";
import { langs, localePath, type Lang } from "./lib/i18n";
import { readSitePages, staticPaths } from "./lib/site-pages";
import { sectionPath } from "./lib/work";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 404 з власною основою (app/global-not-found.tsx): кореневих layout кілька, по одному на мову.
  experimental: { globalNotFound: true },
  // Keystatic у режимі GitHub відкриває локальну адмінку на 127.0.0.1, а не на localhost. Діє лише в `next dev`.
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook лежить у public/storybook. Next.js прибирає скісну риску
  // (/storybook/ → /storybook), і тоді відносні шляхи Storybook ведуть
  // у корінь сайту. Тому ведемо одразу на index.html.
  redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
      // Колишні адреси юридичних сторінок. Якір із посилання браузер переносить сам.
      { source: "/:page(impressum|datenschutz)/:lang(de|en)", destination: "/:lang/:page", permanent: true },
    ];
  },
  // Чернетка, неіснуючий кейс і сторінка без перекладу — справжній 404. Сама сторінка з cacheComponents віддала б код 200:
  // Next починає відповідь ще до notFound(). Список адрес — на момент збірки; у dev вистачає notFound().
  // «.» після адреси — службові запити Next (/work/<slug>.rsc).
  // Режим превʼю (cookie `case-preview` ставить app/preview/start): та сама адреса показує сторінку превʼю,
  // а вона вже сама перевіряє доступ. Без cookie діють лише звичайні правила.
  async rewrites() {
    const preview = langs.flatMap((lang) =>
      Object.values(sectionPath).map((path) => ({
        source: localePath(lang, `${path}/:slug`),
        has: [{ type: "cookie" as const, key: "case-preview" }],
        destination: localePath(lang, `/preview${path}/:slug`),
      })),
    );
    if (process.env.NODE_ENV === "development") return { beforeFiles: preview, afterFiles: [], fallback: [] };
    const pages = await readSitePages();
    // Кожен розділ знає лише кейси свого напряму й мови, тож кейс автоматизації за адресою /work/<slug> — теж 404.
    const missing = (lang: Lang) => {
      const isReady = (path: string) => Boolean(pages[path]?.includes(lang));
      const cases = Object.values(sectionPath).map((section) => {
        const slugs = Object.keys(pages)
          .filter((path) => path.startsWith(`${section}/`) && isReady(path))
          .map((path) => path.slice(section.length + 1));
        const published = slugs.length > 0 ? `(?!(?:${slugs.join("|")})(?:$|\\.))` : "";
        return `${localePath(lang, section)}/:slug(${published}[^/]+)`;
      });
      return [...staticPaths.filter((path) => !isReady(path)).map((path) => localePath(lang, path)), ...cases];
    };
    return {
      beforeFiles: [
        ...preview,
        ...langs.flatMap(missing).map((source) => ({ source, destination: "/nemaie-takoho-keisu" })),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // Кейси читаються з файлів і після збірки, коли Next оновлює кеш сторінки. Картинки — заради їхніх розмірів.
  // Шапка кожної сторінки знає, які кейси є (`getSitePages`), тож тексти потрібні всім.
  outputFileTracingIncludes: {
    "/*": ["./src/content/**/*"],
    ...Object.fromEntries(
      langs.flatMap((lang) =>
        Object.values(sectionPath).map((path) => [localePath(lang, `${path}/*`), ["./public/images/work*/**/*.{png,jpg,jpeg,webp,svg}"]]),
      ),
    ),
  },
  // Захисні заголовки для всіх шляхів. SAMEORIGIN, а не DENY: Storybook
  // на /storybook/ відкривається в iframe того самого сайту.
  // CSP поки не додаємо.
  headers() {
    return [
      ...langs.map((lang) => ({
        source: localePath(lang, "/preview/:path*"),
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
