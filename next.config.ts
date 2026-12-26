import type { NextConfig } from "next";
import { getPublishedWork } from "./lib/work";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
    ];
  },
  // Чернетка й неіснуючий кейс — справжній 404. Сама сторінка з cacheComponents віддала б код 200:
  // Next починає відповідь ще до notFound(). Список адрес — на момент збірки; у dev вистачає notFound().
  // «.» після адреси — службові запити Next (/work/<slug>.rsc).
  async rewrites() {
    if (process.env.NODE_ENV === "development") return [];
    const slugs = (await getPublishedWork()).map(({ slug }) => slug);
    const published = slugs.length > 0 ? `(?!(?:${slugs.join("|")})(?:$|\\.))` : "";
    return {
      beforeFiles: [{ source: `/work/:slug(${published}[^/]+)`, destination: "/nemaie-takoho-keisu" }],
      afterFiles: [],
      fallback: [],
    };
  },
  // Кейси читаються з файлів і після збірки, коли Next оновлює кеш сторінки. Картинки — заради їхніх розмірів.
  outputFileTracingIncludes: {
    "/work": ["./src/content/**/*"],
    "/work/*": ["./src/content/**/*", "./public/images/work/**/*.{png,jpg,jpeg,webp}"],
  },
  // Захисні заголовки для всіх шляхів. SAMEORIGIN, а не DENY: Storybook
  // на /storybook/ відкривається в iframe того самого сайту.
  // CSP поки не додаємо.
  headers() {
    return [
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
