/*
  Заготовка перекладу кейсу: node scripts/translate-case.mjs <slug> <en|de>
  Створює чернетку src/content/work-<мова>/<slug>/index.mdoc з українським текстом і копіює картинки з тексту
  в public/images/work-<мова>/<slug>/. Відео, теги й посилання сайт бере з українського кейсу (lib/work.ts), обкладинку теж, доки в перекладі немає своєї.
  Український кейс лише читає, готовий переклад не затирає.
*/
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const [slug, lang] = process.argv.slice(2);
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? "") || !["en", "de"].includes(lang)) {
  console.error("Напишіть так: node scripts/translate-case.mjs new-dawn en");
  process.exit(1);
}

/** Поля, які перекладаються; ті самі, що в `translatedWork` (keystatic.config.ts). Решта — з українського кейсу. */
const translated = ["title", "summary", "role", "team", "duration", "coverDesktopAlt", "coverPhoneAlt", "disclaimer"];

const source = (await readFile(`src/content/work/${slug}/index.mdoc`, "utf8")).replace(/\r\n/g, "\n");
const [, head, body] = source.match(/^---\n([\s\S]*?\n)---\n([\s\S]*)$/);

// Поле — рядок із назвою без відступу й усі рядки з відступом після нього.
const fields = head.split(/^(?=\S)/m).filter((field) => translated.includes(field.split(":")[0]));

const from = `/images/work/${slug}/`;
const to = `/images/work-${lang}/${slug}/`;
const images = [...new Set([...body.matchAll(new RegExp(`${from}([^"]+)`, "g"))].map(([, name]) => name))];

const target = `src/content/work-${lang}/${slug}`;
await mkdir(target, { recursive: true });
await writeFile(`${target}/index.mdoc`, `---\n${fields.join("")}draft: true\n---\n${body.replaceAll(from, to)}`, { flag: "wx" }).catch((error) => {
  if (error.code !== "EEXIST") throw error;
  console.error(`Переклад уже є: ${target}/index.mdoc`);
  process.exit(1);
});
for (const name of images) {
  await mkdir(path.dirname(`public${to}${name}`), { recursive: true });
  await copyFile(`public${from}${name}`, `public${to}${name}`);
}
console.log(`Чернетка: ${target}/index.mdoc, картинок скопійовано: ${images.length}`);
