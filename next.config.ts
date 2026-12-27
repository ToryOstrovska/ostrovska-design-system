import type { NextConfig } from "next";
import { getWorkList, sectionPath } from "./lib/work";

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
  // Чернетка й неіснуючий кейс — справжній 404. Сама сторінка з cacheComponents віддала б код 200:
  // Next починає відповідь ще до notFound(). Список адрес — на момент збірки; у dev вистачає notFound().
  // «.» після адреси — службові запити Next (/work/<slug>.rsc).
  // Режим превʼю (cookie `case-preview` ставить app/preview/start): та сама адреса показує сторінку превʼю,
  // а вона вже сама перевіряє доступ. Без cookie діють лише звичайні правила.
  async rewrites() {
    const preview = Object.values(sectionPath).map((path) => ({
      source: `${path}/:slug`,
      has: [{ type: "cookie" as const, key: "case-preview" }],
      destination: `/preview${path}/:slug`,
    }));
    if (process.env.NODE_ENV === "development") return { beforeFiles: preview, afterFiles: [], fallback: [] };
    // Кожен розділ знає лише кейси свого напряму, тож кейс автоматизації за адресою /work/<slug> — теж 404.
    const missing = async (direction: keyof typeof sectionPath) => {
      const slugs = (await getWorkList(direction)).map(({ slug }) => slug);
      const published = slugs.length > 0 ? `(?!(?:${slugs.join("|")})(?:$|\\.))` : "";
      const sources = [`${sectionPath[direction]}/:slug(${published}[^/]+)`];
      // Немає кейсів автоматизації — немає й самої сторінки.
      if (direction === "automation" && slugs.length === 0) sources.push(sectionPath.automation);
      return sources.map((source) => ({ source, destination: "/nemaie-takoho-keisu" }));
    };
    return {
      beforeFiles: [...preview, ...(await missing("design")), ...(await missing("automation"))],
      afterFiles: [],
      fallback: [],
    };
  },
  // Кейси читаються з файлів і після збірки, коли Next оновлює кеш сторінки. Картинки — заради їхніх розмірів.
  outputFileTracingIncludes: {
    "/": ["./src/content/**/*"],
    "/about": ["./src/content/**/*"],
    "/work": ["./src/content/**/*"],
    "/work/*": ["./src/content/**/*", "./public/images/work/**/*.{png,jpg,jpeg,webp}"],
    "/automation": ["./src/content/**/*"],
    "/automation/*": ["./src/content/**/*", "./public/images/work/**/*.{png,jpg,jpeg,webp}"],
    "/sitemap.xml": ["./src/content/**/*"],
  },
  // Захисні заголовки для всіх шляхів. SAMEORIGIN, а не DENY: Storybook
  // на /storybook/ відкривається в iframe того самого сайту.
  // CSP поки не додаємо.
  headers() {
    return [
      { source: "/preview/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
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
