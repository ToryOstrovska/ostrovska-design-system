import { collection, config, fields } from "@keystatic/core";
import { workComponents, workImages } from "./keystatic.components";
import { POSITION_MAX_LENGTH } from "./lib/feedback-form";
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

/** Довідник з однією назвою (теги, інструменти). Кейс зберігає адресу, а не назву. */
const dictionary = (label: string, path: `${string}/*`) =>
  collection({
    label,
    slugField: "name",
    path,
    schema: {
      name: fields.slug({
        name: {
          label: "Назва",
          description: "Можна перейменовувати: кейси памʼятають адресу, а не назву.",
          validation: { isRequired: true },
        },
        slug: {
          ...slugOptions,
          description: "Не змінюйте після створення: кейси загублять звʼязок.",
        },
      }),
    },
  });

/** Відео на початку кейсу для одного пристрою й однієї теми: файл і два його кадри. */
const introVideo = (label: string) =>
  fields.object(
    {
      file: fields.file({
        label: "Відео (mp4)",
        description: "1280×720, без звуку, до 10 МБ.",
        ...workImages,
      }),
      start: fields.image({
        label: "Перший кадр",
        description: "Видно, поки відео завантажується. Той самий розмір, що й відео.",
        ...workImages,
      }),
      still: fields.image({
        label: "Кадр з увімкненим екраном",
        description: "Видно замість відео, якщо людина вимкнула анімації. Той самий розмір, що й відео.",
        ...workImages,
      }),
    },
    { label },
  );

/** Місяці в підписі відгуку: «грудень 2026». */
const months = [
  "січень",
  "лютий",
  "березень",
  "квітень",
  "травень",
  "червень",
  "липень",
  "серпень",
  "вересень",
  "жовтень",
  "листопад",
  "грудень",
].map((label, i) => ({ label, value: String(i + 1).padStart(2, "0") }));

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
      // Кнопка превʼю біля кейсу (app/preview/start). Дані читаються з гілки на GitHub, тож у режимі local кнопки немає.
      previewUrl: isGitHubMode ? "/preview/start?branch={branch}&to=/work/{slug}" : undefined,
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
          options: [
            { label: "Концепція сайту", value: "concept" },
            { label: "Навчальний проєкт", value: "study" },
            { label: "Реальний бриф", value: "brief" },
            { label: "Комерційний проєкт", value: "commercial" },
            { label: "Власний проєкт", value: "own" },
          ],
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
          options: [
            { label: "Адаптивний веб", value: "responsive-web" },
            { label: "Десктоп", value: "desktop" },
            { label: "iOS", value: "ios" },
            { label: "Android", value: "android" },
          ],
        }),
        duration: fields.text({
          label: "Тривалість",
          description: "Напр. 4 тижні.",
        }),
        status: fields.select({
          label: "Статус",
          description: "На якому етапі проєкт.",
          options: [
            { label: "Концепція", value: "concept" },
            { label: "Навчальний проєкт", value: "study" },
            { label: "У розробці", value: "in-progress" },
            { label: "Запущено", value: "launched" },
            { label: "Готово", value: "done" },
          ],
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
          ...workImages,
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
          ...workImages,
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
              ...workImages,
            }),
            night: fields.image({
              label: "Обкладинка, темна тема",
              description: "Мокап 1920×1080. Якщо порожньо, в обох темах буде світла.",
              ...workImages,
            }),
            phoneDay: fields.image({
              label: "Обкладинка для телефона, світла тема",
              description:
                "Необовʼязково, 1280×720. Видно на екранах, вужчих за 640 px; краї зліва і справа обрізаються, тож головне тримайте посередині. Якщо порожньо, там кадр телефона з «Відео на початку» або звичайна обкладинка.",
              ...workImages,
            }),
            phoneNight: fields.image({
              label: "Обкладинка для телефона, темна тема",
              description: "Необовʼязково, 1280×720. Якщо порожньо, в обох темах буде світла.",
              ...workImages,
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
          ...workImages,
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
          components: workComponents,
        }),
      },
    }),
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
        original: fields.text({
          label: "Оригінал",
          description: "Необов’язково. Текст мовою автора. На сайті поки не показується.",
          multiline: true,
        }),
        source: fields.select({
          label: "Джерело",
          description: "Звідки відгук.",
          options: [
            { label: "Відгук із сайту", value: "site" },
            { label: "Рекомендація в LinkedIn", value: "linkedin" },
          ],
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
    tags: dictionary("Теги", "src/content/tags/*"),
    tools: dictionary("Інструменти", "src/content/tools/*"),
  },
});
