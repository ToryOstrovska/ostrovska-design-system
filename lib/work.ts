import { createReader } from "@keystatic/core/reader";
import type { CaseCardData } from "@/src/components/sections/CaseCover";
import keystaticConfig from "../keystatic.config";
import type { Lang } from "./i18n";
import { typeset } from "./typography";

/** Читає src/content/ під час збірки (сторінки кейсів статичні). */
const reader = createReader(process.cwd(), keystaticConfig);

/** Звідки читати кейси: файли збірки або гілка на GitHub (превʼю, lib/preview.ts). */
type WorkSource = Pick<typeof reader, "collections">;

/** Колекції перекладів у Keystatic. */
const translations = { en: "workEn", de: "workDe" } as const;

type OwnFields = { draft: boolean; coverDesktop: string | null; ogImage: string | null };

/**
 * Кейс іншою мовою: переклад поверх українського з тією самою адресою. Відео, теги й посилання — з українського;
 * обкладинка (`coverDesktop`) і картинка для шерингу — теж, якщо переклад не має своїх.
 * Чернетка будь-якого з двох — чернетка й тут.
 */
const translate = <Original extends OwnFields, Text extends OwnFields>(original: Original, text: Text) => ({
  ...original,
  ...text,
  draft: original.draft || text.draft,
  coverDesktop: text.coverDesktop ?? original.coverDesktop,
  ogImage: text.ogImage ?? original.ogImage,
});

type Originals = Awaited<ReturnType<typeof reader.collections.work.all>>;

async function translateAll(originals: Originals, source: WorkSource["collections"][(typeof translations)["en" | "de"]]): Promise<Originals> {
  const texts = new Map((await source.all()).map(({ slug, entry }) => [slug, entry]));
  return originals.flatMap(({ slug, entry }) => {
    const text = texts.get(slug);
    return text ? [{ slug, entry: translate(entry, text) }] : [];
  });
}

/**
 * Опубліковані кейси за полем «Порядок»; без порядку — в кінці. Чернетки сюди не потрапляють,
 * крім однієї, `previewSlug`, — у її власному превʼю.
 */
export async function getPublishedWork(lang: Lang, source: WorkSource = reader, previewSlug?: string) {
  const originals = await source.collections.work.all();
  const all = lang === "uk" ? originals : await translateAll(originals, source.collections[translations[lang]]);
  const published = all.filter(({ slug, entry }) => !entry.draft || slug === previewSlug);
  for (const { slug, entry } of published) assertCover(slug, entry);
  return published
    .sort(
      (a, b) =>
        (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || a.slug.localeCompare(b.slug),
    );
}

/**
 * «Екран компʼютера» в адмінці необовʼязковий, бо в автоматизації його немає. Але без екрана й без сцени
 * обкладинки не буде зовсім: збірка (і превʼю) спиняється з поясненням, що заповнити.
 */
export function assertCover(slug: string, { title, coverDesktop, coverScene }: Pick<Work, "title" | "coverDesktop" | "coverScene">) {
  if (coverDesktop || coverScene.day || coverScene.night) return;
  throw new Error(
    `Кейс «${title}» (src/content/work/${slug}) не має обкладинки. Додайте в адмінці «Екран компʼютера» або «Обкладинка-сцена → Обкладинка, світла тема», або поверніть галочку «Чернетка».`,
  );
}

/** Розділ сайту за полем «Напрям». Кейс відкривається лише за адресою свого розділу. */
export const sectionPath: Record<Work["direction"], string> = { design: "/work", automation: "/automation" };

export const workHref = (direction: Work["direction"], slug: string) => `${sectionPath[direction]}/${slug}`;

/** Опубліковані кейси одного напряму, за «Порядком»: списки на /work і /automation. */
export async function getWorkList(direction: Work["direction"], lang: Lang) {
  return (await getPublishedWork(lang)).filter(({ entry }) => entry.direction === direction);
}

/** Назви тегів за адресою: кейс зберігає лише адресу. Тегу без перекладу в списку немає, тож на картці його не видно. */
export async function getTagNames(lang: Lang): Promise<Record<string, string>> {
  const tags = await reader.collections.tags.all();
  return Object.fromEntries(tags.map(({ slug, entry }) => [slug, { uk: entry.name, en: entry.nameEn, de: entry.nameDe }[lang]]));
}

/** Тег, який повторює роль: на картці /work його не показуємо. */
const ROLE_TAG = "ux-ui";

/** Теги для карток на /work і в «Інших роботах»: перші два за порядком в адмінці, без «UX/UI». */
export const cardTags = (tags: Work["tags"], names: Record<string, string>) =>
  tags
    .filter((tag) => tag !== ROLE_TAG)
    .map((tag) => names[tag ?? ""])
    .filter(Boolean)
    .slice(0, 2);

const readOriginal = (slug: string, source: WorkSource) => source.collections.work.read(slug, { resolveLinkedFiles: true });

/** Кейс із текстом потрібною мовою, разом із чернетками; `null` — немає його або перекладу. */
export async function readWork(slug: string, lang: Lang, source: WorkSource = reader): Promise<Work | null> {
  const original = await readOriginal(slug, source);
  if (!original || lang === "uk") return original;
  const text = await source.collections[translations[lang]].read(slug, { resolveLinkedFiles: true });
  return text && translate(original, text);
}

/** Кейс за адресою, або `null`: такого немає, це чернетка або інший напрям. */
export async function getWork(slug: string, direction: Work["direction"], lang: Lang) {
  const entry = await readWork(slug, lang);
  return entry && !entry.draft && entry.direction === direction ? entry : null;
}

export type Work = NonNullable<Awaited<ReturnType<typeof readOriginal>>>;

/** «Інші роботи» в кінці кейсу: усі опубліковані кейси того самого напряму за «Порядком», починаючи з наступного; після останнього — перший. */
export async function getOtherWork(slug: string, lang: Lang, source?: WorkSource, previewSlug?: string) {
  const published = await getPublishedWork(lang, source, previewSlug);
  const current = published.find((work) => work.slug === slug);
  if (!current) return [];
  const siblings = published.filter(({ entry }) => entry.direction === current.entry.direction);
  const index = siblings.indexOf(current);
  return [...siblings.slice(index + 1), ...siblings.slice(0, index)];
}

export type OtherWorkEntry = Awaited<ReturnType<typeof getOtherWork>>[number];

/** Екрани обкладинки: компʼютер і телефон, якщо доданий. `undefined` — екрана компʼютера немає, тоді є сцена (`assertCover`). */
export const workCover = (work: Pick<Work, "coverDesktop" | "coverDesktopAlt" | "coverPhone" | "coverPhoneAlt">) =>
  work.coverDesktop
    ? {
        desktop: { src: work.coverDesktop, alt: work.coverDesktopAlt },
        phone: work.coverPhone ? { src: work.coverPhone, alt: work.coverPhoneAlt } : undefined,
      }
    : undefined;

/**
 * Обкладинка-сцена: готовий мокап для обох тем і, якщо є, кадр телефона для вузького екрана:
 * власний (`coverScene.phoneDay`, `phoneNight`), а без нього — з відео на початку кейсу.
 * `undefined` — полів немає, тоді екрани кейсу стоять у рамках пристроїв (`workCover`).
 */
export const workScene = ({ coverScene, introVideo }: Pick<Work, "coverScene" | "introVideo">) => {
  const day = coverScene.day ?? coverScene.night;
  if (!day) return undefined;
  const own = coverScene.phoneDay ?? coverScene.phoneNight;
  const [phoneDay, phoneNight] = own
    ? [own, coverScene.phoneNight ?? own]
    : [introVideo.phoneDay.still ?? introVideo.phoneNight.still, introVideo.phoneNight.still ?? introVideo.phoneDay.still];
  return {
    day: { wide: day, phone: phoneDay ?? undefined },
    night: { wide: coverScene.night ?? day, phone: phoneNight ?? undefined },
  };
};

/**
 * Відео на початку кейсу. Бракує версії — беремо ту саму для іншої теми, далі для іншого пристрою.
 * `undefined` — жодної повної версії (файл і перший кадр), тоді на початку обкладинка-сцена.
 */
export const workIntro = ({ introVideo }: Pick<Work, "introVideo">) => {
  const { laptopDay, laptopNight, phoneDay, phoneNight } = introVideo;
  const pick = (...versions: (typeof laptopDay)[]) => {
    for (const { file, start, still } of versions) if (file && start) return { file, start, still: still ?? start };
  };
  const wideDay = pick(laptopDay, laptopNight, phoneDay, phoneNight);
  if (!wideDay) return undefined;
  const day = { wide: wideDay, phone: pick(phoneDay, phoneNight) ?? wideDay };
  const night = {
    wide: pick(laptopNight, laptopDay, phoneNight, phoneDay) ?? wideDay,
    phone: pick(phoneNight, phoneDay, laptopNight) ?? wideDay,
  };
  const only = (key: "file" | "start" | "still") => ({
    day: { wide: day.wide[key], phone: day.phone[key] },
    night: { wide: night.wide[key], phone: night.phone[key] },
  });
  return { files: only("file"), start: only("start"), still: only("still") };
};

/** Клас підкладки за полем `tint`. */
export const tintClass: Record<Work["tint"], string> = {
  blue: "bg-tint-blue",
  green: "bg-tint-green",
  cream: "bg-tint-cream",
};

/** Колір проєкту на обкладинці без тексту, за тим самим полем `tint`. */
const coverColorClass: Record<Work["tint"], string> = {
  blue: "bg-cover-blue",
  green: "bg-cover-green",
  cream: "bg-cover-cream",
};

/** Кейс для картки: головна, /work, /automation, «Інші роботи». */
export const workCard = ({ slug, entry }: OtherWorkEntry): CaseCardData => ({
  title: typeset(entry.title),
  summary: typeset(entry.summary),
  href: workHref(entry.direction, slug),
  scene: workScene(entry),
  cover: workCover(entry),
  alt: entry.coverDesktopAlt,
  tint: tintClass[entry.tint],
  coverColor: coverColorClass[entry.tint],
  coverReady: entry.coverReady,
  automation: entry.direction === "automation",
});

/** Рядок «2026 · Лендинг · UX-дослідження»: рік і теги. */
export const workDetails = ({ entry }: OtherWorkEntry, tagNames: Record<string, string>) =>
  [entry.year ? String(entry.year) : "", ...cardTags(entry.tags, tagNames)].filter(Boolean);
