import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { selfHostedFonts } from "./self-hosted-fonts";

const config: StorybookConfig = {
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../components/**/*.mdx",
    "../components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs"],
  framework: "@storybook/nextjs-vite",
  // staticDirs навмисно немає: Storybook збирається в public/storybook,
  // і з ../public збірка падає з ERR_FS_CP_EINVAL.
  // Next.js підключає Tailwind своїм збирачем, а Storybook працює на Vite,
  // тому додаємо Tailwind окремим плагіном.
  viteFinal: async (config) => {
    config.plugins = [...(config.plugins ?? []), tailwindcss(), selfHostedFonts()];
    // Серверні функції форм (Resend, ключ) у Storybook не потрібні і не мають туди потрапляти:
    // підміняємо їх заглушками без листа.
    const aliases = config.resolve?.alias;
    const actionAliases = ["contact-action", "feedback-action"].map((name) => ({
      find: new RegExp(`^(@/lib|\\.)/${name}$`),
      replacement: fileURLToPath(new URL(`./mocks/${name}.ts`, import.meta.url)),
    }));
    config.resolve = {
      ...config.resolve,
      alias: Array.isArray(aliases)
        ? [...actionAliases, ...aliases]
        : [...actionAliases, ...Object.entries(aliases ?? {}).map(([find, replacement]) => ({ find, replacement }))],
    };
    // Маленькі SVG Vite вбудовує як data:-адресу, а <svg><use href="…#icon"> такої не відкриває
    // (браузер блокує). Тому SVG завжди лишаються окремими файлами, решта — як за замовчуванням.
    config.build = {
      ...config.build,
      assetsInlineLimit: (filePath) => (filePath.endsWith(".svg") ? false : undefined),
    };
    return config;
  },
};

export default config;
