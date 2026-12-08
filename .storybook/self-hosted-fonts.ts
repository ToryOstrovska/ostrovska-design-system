import type { Plugin } from "vite";

const GOOGLE_FONT_URL = /https:\/\/fonts\.gstatic\.com\/[^\s)"'`]+/g;

async function download(url: string) {
  const response = await fetch(url);
  // Без запасного варіанта: краще збірка з помилкою, ніж опублікований Storybook, що звертається до Google.
  if (!response.ok) throw new Error(`Шрифт не завантажено (${response.status}): ${url}`);
  return new Uint8Array(await response.arrayBuffer());
}

/**
 * Шрифти зібраного Storybook — зі свого сервера, як і на сайті.
 * На сайті файли шрифтів завантажує під час збірки сам next/font. Storybook підміняє next/font своїм плагіном,
 * а той лишає в @font-face адреси fonts.gstatic.com, і браузер відвідувача йшов би до Google (docs/legal.md).
 * Тут ці файли завантажуються під час збірки й лягають у public/storybook/assets.
 * Лише для збірки: `npm run storybook` працює локально, його не публікуємо.
 */
export function selfHostedFonts(): Plugin {
  return {
    name: "self-hosted-fonts",
    apply: "build",
    enforce: "post",
    async transform(code) {
      const urls = [...new Set(code.match(GOOGLE_FONT_URL))];
      if (urls.length === 0) return;

      const references = new Map(
        await Promise.all(
          urls.map(async (url) => {
            const source = await download(url);
            const name = new URL(url).pathname.split("/").at(-1);
            return [url, this.emitFile({ type: "asset", name, source })] as const;
          }),
        ),
      );
      // CSS шрифту лежить у шаблонному рядку JS, тож адресу файлу можна підставити через ${…}.
      return {
        code: code.replace(GOOGLE_FONT_URL, (url) => `\${import.meta.ROLLUP_FILE_URL_${references.get(url)}}`),
        map: null,
      };
    },
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        const text = file.type === "chunk" ? file.code : typeof file.source === "string" ? file.source : "";
        if (/fonts\.(gstatic|googleapis)\.com/.test(text)) {
          this.error(`У збірці Storybook лишилася адреса Google Fonts: ${file.fileName}`);
        }
      }
    },
  };
}
