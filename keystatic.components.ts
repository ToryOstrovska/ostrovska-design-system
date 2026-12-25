import { fields } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";

/** Картинки кейсу лежать у public/images/work/<slug>/, у тексті — адреса від кореня сайту. */
export const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
};

/** Відбиток вмісту файлу (FNV-1a), 8 знаків. */
const contentHash = (data: Uint8Array) => {
  let hash = 0x811c9dc5;
  for (const byte of data) hash = Math.imul(hash ^ byte, 0x01000193);
  return (hash >>> 0).toString(16).padStart(8, "0");
};

/**
 * Картинку всередині тексту Keystatic зберігає під назвою завантаженого файлу, тож два різні
 * `screen.png` в одному кейсі затирали б один одного. Додаємо до назви відбиток вмісту:
 * `screen-1a2b3c4d.png`. Повторне збереження назву не змінює.
 */
const image = (label: string, description: string) => {
  const field = fields.image({
    label,
    description,
    validation: { isRequired: true },
    ...workImages,
  });
  const serialize: typeof field.serialize = (value, args) => {
    if (!value) return field.serialize(value, args);
    const name = value.filename.replace(/\.[^.]*$/, "").replace(/-[0-9a-f]{8}$/, "");
    const filename = `${name}-${contentHash(value.data)}.${value.extension}`;
    return field.serialize({ ...value, filename }, args);
  };
  return { ...field, serialize };
};

const alt = (label = "Опис картинки (alt)") =>
  fields.text({
    label,
    description: "Що зображено: для скрінрідерів. Обовʼязково.",
    validation: { isRequired: true },
  });

const rows = fields.array(
  fields.object({
    label: fields.text({ label: "Підпис", description: "Коротка назва рядка." }),
    text: fields.text({ label: "Текст", description: "Зміст рядка.", multiline: true }),
  }),
  {
    label: "Рядки",
    description: "Пари «підпис + текст».",
    itemLabel: (props) => props.fields.label.value || "Рядок",
  },
);

/**
 * Вставні блоки тексту кейсу. Поки лише поля адмінки: вигляд на сайті — пізніше.
 * Назви ключів = назви тегів Markdoc у .mdoc.
 */
export const workComponents = {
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
      rows,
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
        description: "Чим обрамити картинку.",
        options: [
          { label: "Без рамки", value: "none" },
          { label: "Монітор", value: "monitor" },
          { label: "Телефон", value: "phone" },
        ],
        defaultValue: "none",
      }),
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
        defaultValue: "Було",
      }),
      afterLabel: fields.text({
        label: "Підпис справа",
        description: "Мітка на другій картинці.",
        defaultValue: "Стало",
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
    },
  }),
};
