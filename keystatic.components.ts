import { fields } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";
import type { Lang } from "./lib/i18n";
import { videoUrlPattern } from "./lib/video-embed";

/** Картинки кейсів лежать у public/images/<тека>/<slug>/, у тексті — адреса від кореня сайту. */
const imagesIn = (folder: "work" | `work-${Exclude<Lang, "uk">}`) => ({
  directory: `public/images/${folder}`,
  publicPath: `/images/${folder}/`,
});
export type CaseImages = ReturnType<typeof imagesIn>;

/**
 * У кожної мови своя тека: Keystatic, зберігаючи запис, прибирає з його теки картинки, яких у цьому записі немає,
 * тож спільна тека означала б, що переклад видаляє картинки українського кейсу.
 */
export const workImages: Record<Lang, CaseImages> = {
  uk: imagesIn("work"),
  en: imagesIn("work-en"),
  de: imagesIn("work-de"),
};

/** Відбиток вмісту файлу (FNV-1a), 8 знаків. */
const contentHash = (data: Uint8Array) => {
  let hash = 0x811c9dc5;
  for (const byte of data) hash = Math.imul(hash ^ byte, 0x01000193);
  return (hash >>> 0).toString(16).padStart(8, "0");
};

type FileValue = { data: Uint8Array; extension: string; filename: string } | null;

/**
 * Файл усередині тексту Keystatic зберігає під назвою завантаженого файлу, тож два різні
 * `screen.png` в одному кейсі затирали б один одного. Додаємо до назви відбиток вмісту:
 * `screen-1a2b3c4d.png`. Повторне збереження назву не змінює.
 */
const withHash = (value: FileValue) => {
  if (!value) return value;
  const name = value.filename.replace(/\.[^.]*$/, "").replace(/-[0-9a-f]{8}$/, "");
  return {   ...value, filename: `${name}-${contentHash(value.data)}.${value.extension}` };
  };

  const imageField = (images: CaseImages) => (label: string, description: string, isRequired = true) => {
    const field = fields.image({ label, description, validation: { isRequired }, ...images });
    const serialize: typeof field.serialize = (value, args) =>
      field.serialize(withHash(value) as typeof value, args);
    return { ...field, serialize };
  };

  const fileField = (images: CaseImages) => (label: string, description: string) => {
    const field = fields.file({ label, description, ...images });
    const serialize: typeof field.serialize = (value, args) => field.serialize(withHash(value), args);
    return { ...field, serialize };
  };

  const alt = (label = "Опис картинки (alt)") =>
    fields.text({
      label,
      description: "Що зображено: для скрінрідерів. Обовʼязково.",
      validation: { isRequired: true },
    });

  const color = (label: string) =>
    fields.text({
      label,
      description: "Колір із макета кейсу, напр. #9DB59A.",
      validation: { pattern: { regex: /^#[0-9a-f]{6}$/i, message: "Решітка й 6 знаків, напр. #9DB59A." } },
    });

  const row = {
    label: fields.text({ label: "Підпис", description: "Коротка назва рядка." }),
    text: fields.text({ label: "Текст", description: "Зміст рядка.", multiline: true }),
  };

  const rowList = {
    label: "Рядки",
    description: "Пари «підпис + текст».",
    itemLabel: (props: { fields: { label: { value: string } } }) => props.fields.label.value || "Рядок",
  };

  const rows = fields.array(fields.object(row), rowList);

  /** У «Рішенні» один рядок головний: на телефоні його видно одразу, решта згорнута. */
  const decisionRows = fields.array(
    fields.object({
      ...row,
      main: fields.checkbox({
        label: "Головний",
        description:
          "Необовʼязково. Рядок, який на телефоні видно одразу. Без галочки це «Що я зробила» чи «Що обрала», а якщо такого немає – перший.",
      }),
    }),
    rowList,
  );

  /**
   * Вставні блоки тексту кейсу: поля адмінки. Вигляд на сайті — src/components/sections/CaseBlocks.tsx.
   * Назви ключів = назви тегів Markdoc у .mdoc і ключі `tags` у CaseBody.tsx.
   */
  export const workComponents = (images: CaseImages, labels: { before: string; after: string }) => {
    const image = imageField(images);
    const file = fileField(images);

    return {
    rows: block({
      label: "Рядки",
      description: "Список «підпис + текст».",
      schema: { items: rows },
    }),
    cards: block({
      label: "Картки",
      description: "2–3 картки «заголовок + текст».",
      schema: {
        items: fields.array(
          fields.object({
            title: fields.text({ label: "Заголовок", description: "Коротко, або число." }),
            text: fields.text({ label: "Текст", description: "Пояснення.", multiline: true }),
          }),
          {
            label: "Картки",
            description: "Дві або три.",
            validation: { length: { min: 2, max: 3 } },
            itemLabel: (props) => props.fields.title.value || "Картка",
          },
        ),
        bigNumbers: fields.checkbox({
          label: "Великі цифри",
          description: "Заголовки карток — великі числа.",
        }),
      },
    }),
    decision: wrapper({
      label: "Рішення",
      description: "Номер, назва, рядки; усередині можна вставити картинку, повзунок або акордеон.",
      schema: {
        number: fields.integer({ label: "Номер", description: "Порядковий номер рішення." }),
        title: fields.text({
          label: "Назва",
          description: "Що вирішили.",
          validation: { isRequired: true },
        }),
        rows: decisionRows,
      },
    }),
    picture: block({
      label: "Картинка",
      description: "Картинка з описом, підписом і рамкою.",
      schema: {
        src: image("Файл", "PNG, JPG або WebP."),
        alt: alt(),
        caption: fields.text({ label: "Підпис", description: "Під картинкою, необовʼязково." }),
        frame: fields.select({
          label: "Рамка",
          description: "Чим обрамити картинку. У кейсі з обкладинкою-сценою рамки не показуємо: лише скрін.",
          options: [
            { label: "Без рамки", value: "none" },
            { label: "Монітор", value: "monitor" },
            { label: "Телефон", value: "phone" },
          ],
          defaultValue: "none",
        }),
        phone: image("Екран телефона поруч", "Необовʼязково: лише з рамкою «Монітор».", false),
        phoneAlt: fields.text({
          label: "Опис екрана телефона (alt)",
          description: "Заповніть, якщо додали екран телефона.",
        }),
      },
    }),
    contrast: block({
      label: "Контраст «було і стало»",
      description: "Той самий текст двома кольорами на одному тлі.",
      schema: {
        sample: fields.text({ label: "Текст", description: "Зразок, однаковий в обох." }),
        background: color("Тло"),
        before: color("Колір тексту «було»"),
        beforeLabel: fields.text({ label: "Підпис «було»", description: "Напр. «Було · 2,21 : 1»." }),
        after: color("Колір тексту «стало»"),
        afterLabel: fields.text({ label: "Підпис «стало»", description: "Напр. «Стало · 5,16 : 1»." }),
      },
    }),
    beforeAfter: block({
      label: "Повзунок «було → стало»",
      description: "Дві картинки для порівняння.",
      schema: {
        before: image("Картинка «було»", "Той самий розмір, що й «стало»."),
        beforeAlt: alt("Опис картинки «було» (alt)"),
        after: image("Картинка «стало»", "Той самий розмір, що й «було»."),
        afterAlt: alt("Опис картинки «стало» (alt)"),
        beforeLabel: fields.text({
          label: "Підпис зліва",
          description: "Мітка на першій картинці.",
          defaultValue: labels.before,
        }),
        afterLabel: fields.text({
          label: "Підпис справа",
          description: "Мітка на другій картинці.",
          defaultValue: labels.after,
        }),
        caption: fields.text({ label: "Підпис під блоком", description: "Необовʼязково." }),
      },
    }),
    accordion: wrapper({
      label: "Акордеон",
      description: "Згорнутий блок; усередині текст і картинки.",
      schema: {
        title: fields.text({
          label: "Заголовок",
          description: "Видно завжди.",
          validation: { isRequired: true },
        }),
        open: fields.checkbox({
          label: "Відкритий",
          description: "Показувати розгорнутим одразу.",
        }),
      },
    }),
    steps: block({
      label: "Кроки",
      description: "Шлях користувача крок за кроком.",
      schema: {
        pathName: fields.text({
          label: "Назва шляху",
          description: "Напр. «Купівля з телефона».",
          validation: { isRequired: true },
        }),
        items: fields.array(
          fields.object({
            step: fields.text({ label: "Крок", description: "Коротка назва кроку." }),
            text: fields.text({
              label: "Пояснення",
              description: "Що відбувається.",
              multiline: true,
            }),
            main: fields.checkbox({
              label: "Головний крок",
              description: "Виділити серед інших.",
            }),
          }),
          {
            label: "Кроки",
            description: "По порядку.",
            itemLabel: (props) => props.fields.step.value || "Крок",
          },
        ),
        caption: fields.text({ label: "Підпис під блоком", description: "Необовʼязково." }),
      },
    }),
    video: block({
      label: "Відео",
      description: "Файл mp4 або посилання Vimeo чи Loom.",
      schema: {
        file: file("Файл mp4", "Коротке відео без звуку, до 10 МБ. Або залиште порожнім і вставте посилання."),
        url: fields.text({
          label: "Посилання Vimeo або Loom",
          description: "Замість файлу. Плеєр завантажиться лише після натискання (GDPR).",
          validation: {
            pattern: { regex: videoUrlPattern, message: "Лише посилання Vimeo або Loom, з https://." },
          },
        }),
        poster: image("Заставка", "Кадр із відео того самого розміру: видно, поки відео не грає."),
        alt: alt("Опис відео"),
        caption: fields.text({ label: "Підпис", description: "Під відео, необовʼязково." }),
      },
    }),
  };
};
