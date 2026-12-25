import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../keystatic.config";

/** Читає src/content/ під час збірки (сторінки кейсів статичні). */
const reader = createReader(process.cwd(), keystaticConfig);

/** Опубліковані кейси за полем «Порядок»; без порядку — в кінці. Чернетки сюди не потрапляють. */
export async function getPublishedWork() {
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .sort(
      (a, b) =>
        (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || a.slug.localeCompare(b.slug),
    );
}

/** Опубліковані кейси одного напряму, за «Порядком»: список на /work. */
export async function getWorkList(direction: Work["direction"]) {
  return (await getPublishedWork()).filter(({ entry }) => entry.direction === direction);
}

/** Назви тегів за адресою: кейс зберігає лише адресу. */
export async function getTagNames(): Promise<Record<string, string>> {
  const tags = await reader.collections.tags.all();
  return Object.fromEntries(tags.map(({ slug, entry }) => [slug, entry.name]));
}

/** Кейс за адресою, або `null`: такого немає чи це чернетка. */
export async function getWork(slug: string) {
  const entry = await reader.collections.work.read(slug, { resolveLinkedFiles: true });
  return entry && !entry.draft ? entry : null;
}

export type Work = NonNullable<Awaited<ReturnType<typeof getWork>>>;

/**
 * Наступний опублікований кейс того самого напряму за полем «Порядок»; після останнього — перший.
 * `null`, якщо кейс у напрямі один.
 */
export async function getNextWork(slug: string) {
  const current = (await getPublishedWork()).find((work) => work.slug === slug);
  if (!current) return null;
  const siblings = await getWorkList(current.entry.direction);
  return siblings.length > 1 ? siblings[(siblings.findIndex((work) => work.slug === slug) + 1) % siblings.length] : null;
}

/** Екрани обкладинки: компʼютер обовʼязковий, телефон — якщо доданий. */
export const workCover = (work: Pick<Work, "coverDesktop" | "coverDesktopAlt" | "coverPhone" | "coverPhoneAlt">) => ({
  desktop: { src: work.coverDesktop, alt: work.coverDesktopAlt },
  phone: work.coverPhone ? { src: work.coverPhone, alt: work.coverPhoneAlt } : undefined,
});

/** Клас підкладки за полем `tint`. */
export const tintClass: Record<Work["tint"], string> = {
  blue: "bg-tint-blue",
  green: "bg-tint-green",
  cream: "bg-tint-cream",
};

/** Підписи полів-списків беремо з самої схеми Keystatic: вони записані лише там. */
const { schema } = keystaticConfig.collections.work;

const labelOf = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value;

export const typeLabel = (value: Work["type"]) => labelOf(schema.type.options, value);
export const statusLabel = (value: Work["status"]) => labelOf(schema.status.options, value);
export const platformLabel = (values: Work["platform"]) =>
  values.map((value) => labelOf(schema.platform.options, value)).join(", ");
