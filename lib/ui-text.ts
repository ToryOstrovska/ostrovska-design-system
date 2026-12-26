/**
 * Написи інтерфейсу на /work і сторінці кейсу: видимі підписи й тексти для скрінрідера.
 * Тексти самих кейсів — у Keystatic; назви типу, статусу й платформи — у схемі `keystatic.config.ts`.
 * Нові написи додавай сюди, а не в компонент: згодом поруч стануть EN і DE.
 */

const plural = new Intl.PluralRules("uk");

export const uiText = {
  common: {
    /** Для скрінрідера, після тексту посилання: пробіл на початку потрібен. */
    newTab: " (відкривається в новій вкладці)",
    close: "Закрити",
    readCase: "Читати кейс",
    nextCase: "Наступний кейс",
  },

  /** Список робіт, /work. */
  work: {
    title: "Мої роботи",
    empty: "Перші кейси вже готуються. Скоро вони зʼявляться тут.",
    /** Лічильник «1 з 2»; `counterPrefix` чує лише скрінрідер. */
    counterPrefix: "Кейс ",
    counter: (current: number, total: number) => `${current} з ${total}`,
    listLabel: "Кейси",
    tagsLabel: "Теги",
    previousCase: "Попередній кейс",
    controlsLabel: "Гортання кейсів",
    /** Підпис лапки. */
    showCase: (number: number) => `Показати кейс ${number}`,
  },

  /** Сторінка кейсу, /work/[slug]. */
  case: {
    breadcrumbsLabel: "Хлібні крихти",
    breadcrumbsWork: "Роботи",
    kicker: "Кейс",
    facts: {
      role: "Роль",
      team: "Команда",
      platform: "Платформа",
      duration: "Період",
      status: "Статус",
    },
    decision: (number: number) => `Рішення ${String(number).padStart(2, "0")}`,
    mainStep: " (головний крок)",
  },

  toc: {
    label: "Зміст кейсу",
    /** «Зміст · 9 розділів», «… 2 розділи», «… 1 розділ». */
    summary: (count: number) =>
      `Зміст · ${count} ${{ one: "розділ", few: "розділи" }[plural.select(count) as "one" | "few"] ?? "розділів"}`,
    heading: "зміст",
    /** Два рядки від руки під змістом. */
    note: ["гортайте,", "тут недовго :)"],
  },

  links: {
    prototype: "Відкрити прототип",
    prototypeFigma: "Figma · можна поклацати",
    prototypeOther: "Можна поклацати",
    behance: "Повний кейс",
    behanceNote: "Behance · усі екрани",
  },

  fullscreen: {
    open: "На весь екран",
  },

  beforeAfter: {
    before: "Було",
    after: "Стало",
    sliderLabel: (before: string, after: string) => `Порівняння: ${before} і ${after}`,
    sliderValue: (before: string, after: string, value: number) => `${before}: ${value} %, ${after}: ${100 - value} %`,
    /** Після «На весь екран: ». */
    fullscreenLabel: (before: string, after: string) => `порівняння «${before}» і «${after}»`,
  },

  video: {
    description: (alt: string) => `Відео: ${alt}`,
    play: "Відтворити",
    pause: "Пауза",
    watch: "Дивитися відео",
    privacy: (service: string) =>
      `Плеєр ${service} завантажиться лише після натискання. Тоді ${service} отримає вашу IP-адресу.`,
  },
};
