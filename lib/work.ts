import { createReader } from "@keystatic/core/reader";
import type { CaseCardData } from "@/src/components/sections/CaseCover";
import keystaticConfig from "../keystatic.config";
import { typeset } from "./typography";

/** Читає src/content/ під час збірки (сторінки кейсів статичні). */
const reader = createReader(process.cwd(), keystaticConfig);

/** Звідки читати кейси: файли збірки або гілка на GitHub (превʼю, lib/preview.ts). */
type WorkSource = Pick<typeof reader, "collections">;

/**
 * Опубліковані кейси за полем «Порядок»; без порядку — в кінці. Чернетки сюди не потрапляють,
 * крім однієї, `previewSlug`, — у її власному превʼю.
 */
export async function getPublishedWork(source: WorkSource = reader, previewSlug?: string) {
  const all = await source.collections.work.all();
  return all
    .filter(({ slug, entry }) => !entry.draft || slug === previewSlug)
    .sort(
      (a, b) =>
        (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || a.slug.localeCompare(b.slug),
    );
}

/** Розділ сайту за полем «Напрям». Кейс відкривається лише за адресою свого розділу. */
export const sectionPath: Record<Work["direction"], string> = { design: "/work", automation: "/automation" };

export const workHref = (direction: Work["direction"], slug: string) => `${sectionPath[direction]}/${slug}`;

/** Опубліковані кейси одного напряму, за «Порядком»: списки на /work і /automation. */
export async function getWorkList(direction: Work["direction"]) {
  return (await getPublishedWork()).filter(({ entry }) => entry.direction === direction);
}

/** Назви тегів за адресою: кейс зберігає лише адресу. */
export async function getTagNames(): Promise<Record<string, string>> {
  const tags = await reader.collections.tags.all();
  return Object.fromEntries(tags.map(({ slug, entry }) => [slug, entry.name]));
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

const readWork = (slug: string) => reader.collections.work.read(slug, { resolveLinkedFiles: true });

/** Кейс за адресою, або `null`: такого немає, це чернетка або інший напрям. */
export async function getWork(slug: string, direction: Work["direction"]) {
  const entry = await readWork(slug);
  return entry && !entry.draft && entry.direction === direction ? entry : null;
}

export type Work = NonNullable<Awaited<ReturnType<typeof readWork>>>;

/** «Інші роботи» в кінці кейсу: усі опубліковані кейси того самого напряму за «Порядком», починаючи з наступного; після останнього — перший. */
export async function getOtherWork(slug: string, source?: WorkSource, previewSlug?: string) {
  const published = await getPublishedWork(source, previewSlug);
  const current = published.find((work) => work.slug === slug);
  if (!current) return [];
  const siblings = published.filter(({ entry }) => entry.direction === current.entry.direction);
  const index = siblings.indexOf(current);
  return [...siblings.slice(index + 1), ...siblings.slice(0, index)];
}

export type OtherWorkEntry = Awaited<ReturnType<typeof getOtherWork>>[number];

/** Екрани обкладинки: компʼютер обовʼязковий, телефон — якщо доданий. */
export const workCover = (work: Pick<Work, "coverDesktop" | "coverDesktopAlt" | "coverPhone" | "coverPhoneAlt">) => ({
  desktop: { src: work.coverDesktop, alt: work.coverDesktopAlt },
  phone: work.coverPhone ? { src: work.coverPhone, alt: work.coverPhoneAlt } : undefined,
});

/**
 * Обкладинка-сцена: готовий мокап для обох тем і, якщо є, кадр телефона для вузького екрана.
 * `undefined` — полів немає, тоді екрани кейсу стоять у рамках пристроїв (`workCover`).
 */
export const workScene = ({ coverScene, introVideo }: Pick<Work, "coverScene" | "introVideo">) => {
  const day = coverScene.day ?? coverScene.night;
  if (!day) return undefined;
  const phoneDay = introVideo.phoneDay.still ?? introVideo.phoneNight.still ?? undefined;
  return {
    day: { wide: day, phone: phoneDay },
    night: { wide: coverScene.night ?? day, phone: introVideo.phoneNight.still ?? phoneDay },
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
  tint: tintClass[entry.tint],
  coverColor: coverColorClass[entry.tint],
  automation: entry.direction === "automation",
});

/** Рядок «2026 · Лендинг · UX-дослідження»: рік і теги. */
export const workDetails = ({ entry }: OtherWorkEntry, tagNames: Record<string, string>) =>
  [entry.year ? String(entry.year) : "", ...cardTags(entry.tags, tagNames)].filter(Boolean);

/** Підписи полів-списків беремо з самої схеми Keystatic: вони записані лише там. */
const { schema } = keystaticConfig.collections.work;

const labelOf = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value;

export const typeLabel = (value: Work["type"]) => labelOf(schema.type.options, value);
export const statusLabel = (value: Work["status"]) => labelOf(schema.status.options, value);
export const platformLabel = (values: Work["platform"]) =>
  values.map((value) => labelOf(schema.platform.options, value)).join(", ");
