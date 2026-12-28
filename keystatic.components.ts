import { fields } from "@keystatic/core";
import { block, wrapper } from "@keystatic/core/content-components";
import { videoUrlPattern } from "./lib/video-embed";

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

type FileValue = { data: Uint8Array; extension: string; filename: string } | null;

/**
 * Файл усередині тексту Keystatic зберігає під назвою завантаженого файлу, тож два різні
 * `screen.png` в одному кейсі затирали б один одного. Додаємо до назви відбиток вмісту:
 * `screen-1a2b3c4d.png`. Повторне збереження назву не змінює.
 */
const withHash = (value: FileValue) => {
  if (!value) return value;
  const name = value.filename.replace(/\.[^.]*$/, "").replace(/-[0-9a-f]{8}$/, "");
  return { ...value, filename: `${name}-${contentHash(value.data)}.${value.extension}` };
};

const image = (label: string, description: string, isRequired = true) => {
  const field = fields.image({ label, description, validation: { isRequired }, ...workImages });
  const serialize: typeof field.serialize = (value, args) =>
    field.serialize(withHash(value) as typeof value, args);
  return { ...field, serialize };
};

const file = (label: string, description: string) => {
  const field = fields.file({ label, description, ...workImages });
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
 * Вставні блоки тексту кейсу: поля адмінки. Вигляд на сайті — src/components/sections/CaseBlocks.tsx.
 * Назви ключів = назви тегів Markdoc у .mdoc і ключі `tags` у CaseBody.tsx.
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
        description: "Чим обрамити картинку. У кейсі з обкладинкою-сценою рамки не показуємо: лише скрін.",
        options: [
          { label: "Без рамки", value: "none" },
          { label: "Монітор", value: "monitor" },
          { label: "Телефон", value: "phone" },
        ],
        defaultValue: "none",
      }),
      phoneCrop: image(
        "Кадр для телефона",
        "Необовʼязково: ближчий кадр замість картинки на екранах до 768 px, коли на вузькому екрані вона надто дрібна. Лише без рамки пристрою.",
        false,
      ),
      full: image("Картинка для повного екрана", "Необовʼязково: повна або чіткіша версія. Порожньо — відкривається основна.", false),
      phone: image("Екран телефона поруч", "Необовʼязково: лише з рамкою «Монітор».", false),
      phoneAlt: fields.text({
        label: "Опис екрана телефона (alt)",
        description: "Заповніть, якщо додали екран телефона.",
      }),
    },
  }),
  screens: block({
    label: "Екрани",
    description: "Скріни по два в ряд із назвою й поясненням. Клік відкриває скрін на весь екран.",
    schema: {
      title: fields.text({ label: "Заголовок", description: "Над скрінами, необовʼязково. Напр. «Ті самі кроки на справжніх екранах»." }),
      linkLabel: fields.text({ label: "Напис на кнопці", description: "Необовʼязково, напр. «Відкрити сайт студії». Стрілку ↗ сайт додасть сам." }),
      linkUrl: fields.url({ label: "Посилання кнопки", description: "Відкриється в новій вкладці. Кнопка є, лише коли заповнені і напис, і посилання." }),
      items: fields.array(
        fields.object({
          image: image("Картинка", "PNG, JPG або WebP. Для скрінів в одному ряду беріть однакові пропорції, напр. 882×552."),
          alt: alt(),
          title: fields.text({ label: "Назва", description: "Під картинкою, напр. «Telegram»." }),
          text: fields.text({ label: "Пояснення", description: "Одне коротке речення.", multiline: true }),
          wide: fields.checkbox({ label: "На всю ширину", description: "Займає цілий ряд: для широких скрінів." }),
          phoneCrop: image("Кадр для телефона", "Необовʼязково: ближчий кадр для екранів до 768 px.", false),
          full: image("Картинка для повного екрана", "Необовʼязково: повна або чіткіша версія. Порожньо — відкривається основна.", false),
        }),
        {
          label: "Скріни",
          description: "По порядку, по два в ряд.",
          validation: { length: { min: 1 } },
          itemLabel: (props) => props.fields.title.value || "Скрін",
        },
      ),
      caption: fields.text({ label: "Підпис під блоком", description: "Необовʼязково, напр. «Натисніть на екран, щоб збільшити»." }),
      phoneCaption: fields.text({ label: "Підпис на телефоні", description: "Необовʼязково: замість звичайного підпису на екранах до 768 px." }),
    },
  }),
  scheme: block({
    label: "Схема з малюнками",
    description: "Шлях крок за кроком із намальованими картинками й підписами.",
    schema: {
      steps: fields.array(
        fields.object({
          title: fields.text({ label: "Назва кроку", description: "Напр. «Зйомка: клієнт пише». Номер сайт поставить сам." }),
          text: fields.text({ label: "Пояснення", description: "Одне-два речення, необовʼязково.", multiline: true }),
          image: image("Малюнок кроку", "Один малюнок SVG або PNG, необовʼязково. Два предмети поруч — в одному файлі.", false),
          items: fields.array(
            fields.object({
              image: image("Малюнок", "SVG або PNG. Це декор, опис не потрібен: зміст пишіть у підписах.", false),
              handLabel: fields.text({ label: "Напис від руки", description: "Лише для фотокартки: коротке слово на її нижньому білому полі, напр. «холодна»." }),
              label: fields.text({ label: "Підпис", description: "Жирним, напр. «Позитивний»." }),
              note: fields.text({ label: "Пояснення", description: "Під підписом, напр. «білий кекс».", multiline: true }),
              phoneNote: fields.text({ label: "Пояснення лише на телефоні", description: "Необовʼязково, напр. «2 дзвінки»: видно до 768 px." }),
            }),
            {
              label: "Малюнки в ряд",
              description: "Необовʼязково, найкраще три. Крок із ними займає цілий ряд, без них — половину.",
              itemLabel: (props) => props.fields.label.value || props.fields.handLabel.value || "Малюнок",
            },
          ),
          rope: fields.checkbox({ label: "Мотузка", description: "Намалювати мотузку за малюнками, ніби фото сушаться." }),
        }),
        {
          label: "Кроки",
          description: "По порядку.",
          validation: { length: { min: 1 } },
          itemLabel: (props) => props.fields.title.value || "Крок",
        },
      ),
      panelTitle: fields.text({ label: "Заголовок панелі", description: "Світла панель під кроками, необовʼязково." }),
      panelItems: fields.array(
        fields.object({
          title: fields.text({ label: "Заголовок", description: "Напр. «Google Sheets»." }),
          text: fields.text({ label: "Текст", description: "Напр. «новий рядок у таблиці».", multiline: true }),
        }),
        {
          label: "Колонки панелі",
          description: "Дві або три, необовʼязково.",
          validation: { length: { max: 3 } },
          itemLabel: (props) => props.fields.title.value || "Колонка",
        },
      ),
      caption: fields.text({ label: "Підпис під схемою", description: "Необовʼязково." }),
      phoneCaption: fields.text({ label: "Підпис на телефоні", description: "Необовʼязково: замість звичайного підпису на екранах до 768 px." }),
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
      phonePoster: image("Заставка для телефона", "Необовʼязково: ближчий кадр тих самих пропорцій для екранів до 768 px.", false),
      alt: alt("Опис відео"),
      caption: fields.text({ label: "Підпис", description: "Під відео, необовʼязково." }),
    },
  }),
};
