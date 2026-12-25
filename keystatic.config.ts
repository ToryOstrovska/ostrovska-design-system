import { collection, config, fields } from "@keystatic/core";
import { workComponents, workImages } from "./keystatic.components";

export default config({
  storage: { kind: "local" },
  collections: {
    work: collection({
      label: "Кейси",
      slugField: "title",
      path: "src/content/work/*/",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "status", "order"],
      // Порядок ключів = порядок полів збоку в адмінці.
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Назва кейсу, як вона буде на сайті.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Адреса (slug)",
            description: "Лише латиниця, цифри й дефіс, напр. fox-shop.",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message: "Лише малі латинські літери, цифри й дефіс.",
              },
            },
          },
        }),
        summary: fields.text({
          label: "Короткий опис",
          description: "1–2 речення: для картки, вступу й пошуковиків.",
          multiline: true,
          validation: { isRequired: true },
        }),
        type: fields.select({
          label: "Тип",
          description: "Що це за робота.",
          options: [
            { label: "Концепція сайту", value: "concept" },
            { label: "Навчальний проєкт", value: "study" },
            { label: "Реальний бриф", value: "brief" },
            { label: "Комерційний проєкт", value: "commercial" },
          ],
          defaultValue: "concept",
        }),
        role: fields.text({
          label: "Роль",
          description: "Що саме ви робили, напр. UX/UI дизайнерка.",
        }),
        team: fields.text({
          label: "Команда",
          description: "Хто ще брав участь, напр. самостійно.",
        }),
        platform: fields.text({
          label: "Платформа",
          description: "Напр. вебсайт або iOS та Android.",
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
          ],
          defaultValue: "concept",
        }),
        year: fields.integer({
          label: "Рік",
          description: "Чотири цифри, напр. 2026.",
          validation: { min: 2000, max: 2100 },
        }),
        tags: fields.multiselect({
          label: "Теги",
          description: "Позначте все, що підходить.",
          options: [
            { label: "Лендинг", value: "landing" },
            { label: "Інтернет-магазин", value: "shop" },
            { label: "Застосунок", value: "app" },
            { label: "UX-дослідження", value: "ux-research" },
            { label: "UX/UI", value: "ux-ui" },
          ],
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
        cover: fields.image({
          label: "Обкладинка",
          description: "Головна картинка кейсу, найкраще 16:9.",
          validation: { isRequired: true },
          ...workImages,
        }),
        coverAlt: fields.text({
          label: "Опис обкладинки (alt)",
          description: "Що зображено: для скрінрідерів і пошуковиків.",
          validation: { isRequired: true },
        }),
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
  },
});
