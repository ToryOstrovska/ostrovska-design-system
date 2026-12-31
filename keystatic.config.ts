import { collection, config, fields } from "@keystatic/core";
import { workComponents, workImages } from "./keystatic.components";
import { dictionaries } from "./i18n";
import { uk } from "./i18n/uk";
import { POSITION_MAX_LENGTH } from "./lib/feedback-form";
import { localePath, type Lang } from "./lib/i18n";
import { isGitHubMode } from "./lib/keystatic-mode";

/** Адреса запису: латиницею, бо з неї складається назва файлу й посилання з кейсів. */
const slugOptions = {
  label: "Адреса (slug)",
  validation: {
    pattern: {
      regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
      message: "Лише малі латинські літери, цифри й дефіс.",
    },
  },
};

/** Назва в довіднику (теги, інструменти). Кейс зберігає адресу, а не назву. */
const dictionaryName = fields.slug({
  name: {
    label: "Назва",
    description: "Можна перейменовувати: кейси памʼятають адресу, а не назву.",
    validation: { isRequired: true },
  },
  slug: {
    ...slugOptions,
    description: "Не змінюйте після створення: кейси загублять звʼязок.",
  },
});

/** Відео на початку кейсу для одного пристрою й однієї теми: файл і два його кадри. */
const introVideo = (label: string) =>
  fields.object(
    {
      file: fields.file({
        label: "Відео (mp4)",
        description: "1280×720, без звуку, до 10 МБ.",
        ...workImages.uk,
      }),
      start: fields.image({
        label: "Перший кадр",
        description: "Видно, поки відео завантажується. Той самий розмір, що й відео.",
        ...workImages.uk,
      }),
      still: fields.image({
        label: "Кадр з увімкненим екраном",
        description: "Видно замість відео, якщо людина вимкнула анімації. Той самий розмір, що й відео.",
        ...workImages.uk,
      }),
    },
    { label },
  );

/** Варіанти списку зі словника: на сайті й в адмінці ті самі слова. */
const options = <Value extends string>(labels: Record<Value, string>) =>
  (Object.entries(labels) as [Value, string][]).map(([value, label]) => ({ label, value }));

/** Місяці в підписі відгуку: «грудень 2026». Значення — «01»…«12». */
const months = uk.home.reviews.months.map((label, i) => ({ label, value: String(i + 1).padStart(2, "0") }));

/** Вставні блоки тексту кейсу: картинки — у теці своєї мови, підписи повзунка — її словами, коли є переклад. */
const caseBlocks = (lang: Lang) => workComponents(workImages[lang], (dictionaries[lang].work ?? uk.work).beforeAfter);

/** Кнопка превʼю біля кейсу (app/preview/start). Дані читаються з гілки на GitHub, тож у режимі local кнопки немає. */
const previewUrl = (lang: Lang) =>
  isGitHubMode ? `/preview/start?branch={branch}&to=${localePath(lang, "/work/{slug}")}` : undefined;

/**
 * Переклад кейсу: лише те, що залежить від мови. Решту (напрям, тип, рік, теги, обкладинку-сцену, відео, посилання, порядок)
 * сайт бере з українського кейсу з тією самою адресою (lib/work.ts). Звідти ж обкладинка й картинка для шерингу, якщо своїх немає. Чернетка чи немає перекладу — сторінки цією мовою немає.
 */
const translatedWork = (lang: Exclude<Lang, "uk">, label: string) =>
  collection({
    label,
    slugField: "title",
    path: `src/content/work-${lang}/*/`,
    format: { contentField: "content" },
    entryLayout: "content",
    previewUrl: previewUrl(lang),
    columns: ["title", "draft"],
    schema: {
      title: fields.slug({
        name: { label: "Назва", description: "Назва кейсу цією мовою.", validation: { isRequired: true } },
        slug: {
          ...slugOptions,
          description: "Точно така сама, як в українського кейсу, напр. new-dawn: за нею сайт поєднує переклад з оригіналом.",
        },
      }),
      summary: fields.text({
        label: "Короткий опис",
        description: "1–2 речення: картка, вступ кейсу й Google.",
        multiline: true,
        validation: { isRequired: true },
      }),
      role: fields.text({ label: "Роль", description: "Порожньо — рядка немає." }),
      team: fields.text({ label: "Команда", description: "Порожньо — рядка немає." }),
      duration: fields.text({ label: "Тривалість", description: "Порожньо — рядка немає." }),
      coverDesktop: fields.image({
        label: "Екран компʼютера",
        description: "Необовʼязково: обкладинка цією мовою, того самого розміру, що й українська. Порожньо — та сама, що в українського кейсу.",
        ...workImages[lang],
      }),
      coverDesktopAlt: fields.text({
        label: "Опис обкладинки (alt)",
        description: "Що видно на обкладинці цією мовою.",
        validation: { isRequired: true },
      }),
      coverPhoneAlt: fields.text({
        label: "Опис екрана телефона (alt)",
        description: "Заповніть, якщо в українського кейсу є екран телефона.",
      }),
      ogImage: fields.image({
        label: "Картинка для шерингу",
        description: "1200×630, JPG або PNG. Порожньо — та сама, що в українського кейсу.",
        ...workImages[lang],
      }),
      disclaimer: fields.text({
        label: "Дрібний рядок (застереження)",
        description: "Необовʼязково. Переклад застереження з українського кейсу.",
        multiline: true,
      }),
      draft: fields.checkbox({
        label: "Чернетка",
        description: "Увімкнено — сторінки цією мовою на сайті немає.",
        defaultValue: true,
      }),
      content: fields.markdoc({
        label: "Текст кейсу",
        description: "Заголовки, абзаци, списки, картинки та вставні блоки.",
        options: { image: false },
        components: caseBlocks(lang),
      }),
    },
  });

/** Переклад відгуку в тій самій картці. Порожня «Головна думка» — цією мовою відгуку на сайті немає. */
const translatedReview = (label: string) =>
  fields.object(
    {
      headline: fields.text({
        label: "Головна думка",
        description: "Без лапок і крапки в кінці. Порожньо — на сайті цією мовою відгуку немає.",
        multiline: true,
      }),
      rest: fields.text({
        label: "Решта відгуку",
        description: "Порожній рядок починає новий абзац.",
        multiline: true,
      }),
      name: fields.text({ label: "Імʼя", description: "Латинкою. Порожньо — як в українській версії." }),
      position: fields.text({
        label: "Посада і компанія",
        description: `До ${POSITION_MAX_LENGTH} символів. Порожньо — як в українській версії.`,
        validation: { length: { max: POSITION_MAX_LENGTH } },
      }),
      relation: fields.text({
        label: "Зв’язок",
        description: "Лише якщо вище вибрано «Інше»: той самий текст цією мовою. Порожньо — на картці звʼязку немає.",
      }),
      language: fields.text({
        label: "З якої мови",
        description: "Лише якщо мова оригіналу «Інша»: той самий текст цією мовою.",
      }),
    },
    { label },
  );

export default config({
  storage: isGitHubMode
    ? { kind: "github", repo: "ToryOstrovska/ostrovska-design-system" }
    : { kind: "local" },
  collections: {
    work: collection({
      label: "Кейси",
      slugField: "title",
      path: "src/content/work/*/",
      format: { contentField: "content" },
      entryLayout: "content",
      previewUrl: previewUrl("uk"),
      columns: ["title", "status", "order"],
      // Порядок ключів = порядок полів збоку в адмінці.
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Назва кейсу, як вона буде на сайті.",
            validation: { isRequired: true },
          },
          slug: { ...slugOptions, description: "Лише латиниця, цифри й дефіс, напр. fox-shop." },
        }),
        summary: fields.text({
          label: "Короткий опис",
          description: "1–2 речення. Показується на картці, у вступі кейсу й у Google.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cardNote: fields.text({
          label: "Примітка на картці",
          description: "Необовʼязково. Короткий рядок від руки. Зараз на сайті не показується.",
        }),
        direction: fields.select({
          label: "Напрям",
          description: "Дизайн — на «Моїх роботах» (/work), автоматизація — на окремій сторінці /automation.",
          options: [
            { label: "Дизайн", value: "design" },
            { label: "AI-автоматизація", value: "automation" },
          ],
          defaultValue: "design",
        }),
        type: fields.select({
          label: "Тип",
          description: "Що це за робота.",
          options: options(uk.work.labels.type),
          defaultValue: "concept",
        }),
        role: fields.text({
          label: "Роль",
          description: "Що саме ви робили, напр. UX/UI-дизайнерка.",
          defaultValue: "UX/UI-дизайнерка",
        }),
        team: fields.text({
          label: "Команда",
          description: "Хто ще брав участь, напр. соло або з розробником.",
          defaultValue: "Соло",
        }),
        platform: fields.multiselect({
          label: "Платформа",
          description: "Необовʼязково: в автоматизації платформи немає.",
          options: options(uk.work.labels.platform),
        }),
        duration: fields.text({
          label: "Тривалість",
          description: "Напр. 4 тижні.",
        }),
        status: fields.select({
          label: "Статус",
          description: "На якому етапі проєкт.",
          options: options(uk.work.labels.status),
          defaultValue: "concept",
        }),
        year: fields.integer({
          label: "Рік",
          description: "Чотири цифри, напр. 2026.",
          validation: { min: 2000, max: 2100 },
          defaultValue: 2026,
        }),
        tags: fields.multiRelationship({
          label: "Теги",
          description: "Виберіть кілька. На картці в /work видно лише перші два за порядком, без «UX/UI» (він повторює роль), тож найважливіші ставте першими. Новий тег створюється в колекції «Теги».",
          collection: "tags",
        }),
        tools: fields.multiRelationship({
          label: "Інструменти",
          description: "Необовʼязково. Новий додається в колекції «Інструменти».",
          collection: "tools",
        }),
        tint: fields.select({
          label: "Колір підкладки",
          description: "Тло за обкладинкою кейсу.",
          options: [
            { label: "Блакитна #E3EBFF", value: "blue" },
            { label: "Зелена #E3ECDF", value: "green" },
            { label: "Кремова #F3EDE2", value: "cream" },
          ],
          defaultValue: "blue",
        }),
        // Обкладинка: рамки монітора й телефона малює components/DeviceFrame.
        coverDesktop: fields.image({
          label: "Екран компʼютера",
          description:
            "Для обкладинки: звичайний скрін без рамки, близько 5:3, напр. 1504×904. Можна не додавати, якщо є «Обкладинка-сцена», напр. в автоматизації. Без екрана й без сцени кейс не опублікується.",
          ...workImages.uk,
        }),
        coverReady: fields.checkbox({
          label: "Готова обкладинка",
          description: "Картинка вже має мокапи. На картках стоятиме сама, на всю рамку, без телефона поверх.",
          defaultValue: false,
        }),
        coverDesktopAlt: fields.text({
          label: "Опис обкладинки (alt)",
          description: "Що зображено на екрані компʼютера, а без нього – на обкладинці-сцені: для скрінрідерів і пошуковиків.",
          validation: { isRequired: true },
        }),
        coverPhone: fields.image({
          label: "Екран телефона",
          description: "Необовʼязково: скрін без рамки, напр. 780×1688.",
          ...workImages.uk,
        }),
        coverPhoneAlt: fields.text({
          label: "Опис екрана телефона (alt)",
          description: "Заповніть, якщо додали екран телефона.",
        }),
        // Файли груп лежать у теках із назвою ключа: public/images/work/<slug>/coverScene/day.webp.
        coverScene: fields.object(
          {
            day: fields.image({
              label: "Обкладинка, світла тема",
              description: "Мокап 1920×1080.",
              ...workImages.uk,
            }),
            night: fields.image({
              label: "Обкладинка, темна тема",
              description: "Мокап 1920×1080. Якщо порожньо, в обох темах буде світла.",
              ...workImages.uk,
            }),
            phoneDay: fields.image({
              label: "Обкладинка для телефона, світла тема",
              description:
                "Необовʼязково, 1280×720. Видно на екранах, вужчих за 640 px; краї зліва і справа обрізаються, тож головне тримайте посередині. Якщо порожньо, там кадр телефона з «Відео на початку» або звичайна обкладинка.",
              ...workImages.uk,
            }),
            phoneNight: fields.image({
              label: "Обкладинка для телефона, темна тема",
              description: "Необовʼязково, 1280×720. Якщо порожньо, в обох темах буде світла.",
              ...workImages.uk,
            }),
          },
          {
            label: "Обкладинка-сцена",
            description: "Необовʼязково. Готовий мокап або малюнок для «Моїх робіт», «Моїх автоматизацій» і початку кейсу. Без нього там екран компʼютера в рамці.",
          },
        ),
        introVideo: fields.object(
          {
            laptopDay: introVideo("Ноутбук, світла тема"),
            laptopNight: introVideo("Ноутбук, темна тема"),
            phoneDay: introVideo("Телефон, світла тема"),
            phoneNight: introVideo("Телефон, темна тема"),
          },
          {
            label: "Відео на початку",
            description:
              "Необовʼязково. Кадр телефона з увімкненим екраном також видно на «Моїх роботах», якщо відкрити їх на телефоні.",
          },
        ),
        ogImage: fields.image({
          label: "Картинка для шерингу",
          description: "1200×630, JPG або PNG: видно, коли діляться посиланням.",
          ...workImages.uk,
        }),
        prototypeUrl: fields.url({
          label: "Посилання на прототип",
          description: "Необовʼязково, напр. прототип у Figma.",
        }),
        behanceUrl: fields.url({
          label: "Посилання на Behance",
          description: "Необовʼязково.",
        }),
        disclaimer: fields.text({
          label: "Дрібний рядок (застереження)",
          description:
            "Необовʼязково, напр. «Навчальний проєкт, не повʼязаний із…». У дизайн-кейсі стоїть у кінці, після кнопок, в автоматизації – одразу під обкладинкою.",
          multiline: true,
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Ціле число: менше — вище в списку.",
        }),
        draft: fields.checkbox({
          label: "Чернетка",
          description: "Увімкнено — кейс ще не готовий до публікації.",
          defaultValue: true,
        }),
        content: fields.markdoc({
          label: "Текст кейсу",
          description: "Заголовки, абзаци, списки, картинки та вставні блоки.",
          // Стандартну картинку редактора вимкнено: вона затирає файли з однаковою назвою
          // й не вимагає alt. Картинки — лише блоками «Картинка» й «Повзунок».
          options: { image: false },
          components: caseBlocks("uk"),
        }),
      },
    }),
    workEn: translatedWork("en", "Кейси EN"),
    workDe: translatedWork("de", "Кейси DE"),
    // Секція «Відгуки» на головній (lib/reviews.ts, docs/homepage.md, `reviews`).
    reviews: collection({
      label: "Відгуки",
      slugField: "name",
      path: "src/content/reviews/*",
      columns: ["name", "draft", "order"],
      schema: {
        name: fields.slug({
          name: {
            label: "Ім’я та прізвище",
            description: "Як підписати відгук на сайті.",
            validation: { isRequired: true },
          },
          slug: { ...slugOptions, description: "Назва файлу, на сайті її не видно. Напр. olena-koval." },
        }),
        position: fields.text({
          label: "Посада і компанія",
          description: `До ${POSITION_MAX_LENGTH} символів. На картці видно три рядки, повністю – у вікні відгуку.`,
          validation: { isRequired: true, length: { max: POSITION_MAX_LENGTH } },
        }),
        relation: fields.conditional(
          fields.select({
            label: "Зв’язок",
            description: "Ким ця людина була у спільній роботі. На картці стоїть під імʼям.",
            options: [
              { label: "Клієнт", value: "client" },
              { label: "Колега", value: "colleague" },
              { label: "Ментор", value: "mentor" },
              { label: "Лектор", value: "lecturer" },
              { label: "Інше", value: "other" },
            ],
            defaultValue: "client",
          }),
          {
            client: fields.empty(),
            colleague: fields.empty(),
            mentor: fields.empty(),
            lecturer: fields.empty(),
            other: fields.text({
              label: "Напишіть, як саме",
              description: "Напр. разом навчались. На картці буде цей текст замість «інше».",
              validation: { isRequired: true },
            }),
          },
        ),
        headline: fields.text({
          label: "Головна думка",
          description:
            "До 160 символів, без лапок і крапки в кінці: сайт додасть їх сам. На картці видно чотири рядки, довше відкриває «Показати повністю».",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        rest: fields.text({
          label: "Решта відгуку",
          description: "Необов’язково. Видно після «Показати повністю». Порожній рядок починає новий абзац.",
          multiline: true,
        }),
        language: fields.conditional(
          fields.select({
            label: "Мова оригіналу",
            description: "Якою мовою написав автор. Якщо не українською, на картці після дати стоїть «переклад з …».",
            options: [
              { label: "Українська", value: "uk" },
              { label: "Англійська", value: "en" },
              { label: "Німецька", value: "de" },
              { label: "Інша", value: "other" },
            ],
            defaultValue: "uk",
          }),
          {
            uk: fields.empty(),
            en: fields.empty(),
            de: fields.empty(),
            other: fields.text({
              label: "З якої мови",
              description: "Напр. з польської. На картці буде «переклад з польської».",
              validation: { isRequired: true },
            }),
          },
        ),
        en: translatedReview("Англійською"),
        de: translatedReview("Німецькою"),
        original: fields.text({
          label: "Оригінал",
          description: "Необов’язково. Текст мовою автора. На сайті поки не показується.",
          multiline: true,
        }),
        source: fields.select({
          label: "Джерело",
          description: "Звідки відгук.",
          options: options(uk.home.reviews.sources),
          defaultValue: "site",
        }),
        originalUrl: fields.url({
          label: "Посилання на оригінал",
          description: "Необов’язково. На сайті посилання не показується, воно лише для вас.",
        }),
        month: fields.select({
          label: "Місяць",
          description: "Коли написано відгук.",
          options: months,
          defaultValue: "01",
        }),
        year: fields.integer({
          label: "Рік",
          description: "Чотири цифри, напр. 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
          defaultValue: 2026,
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Ціле число: менше – ближче до початку. Без числа – у кінці, новіші перші.",
        }),
        draft: fields.checkbox({
          label: "Чернетка",
          description: "Увімкнено – відгуку на сайті немає.",
          defaultValue: true,
        }),
        consent: fields.checkbox({
          label: "Автор дав згоду на публікацію",
          description: "Без цієї галочки відгук на сайті не з’явиться, навіть якщо це не чернетка.",
          defaultValue: false,
        }),
      },
    }),
    tags: collection({
      label: "Теги",
      slugField: "name",
      path: "src/content/tags/*",
      schema: {
        name: dictionaryName,
        nameEn: fields.text({ label: "Назва англійською", description: "Порожньо — на англійських картках цього тегу немає." }),
        nameDe: fields.text({ label: "Назва німецькою", description: "Порожньо — на німецьких картках цього тегу немає." }),
      },
    }),
    tools: collection({
      label: "Інструменти",
      slugField: "name",
      path: "src/content/tools/*",
      schema: { name: dictionaryName },
    }),
  },
});
