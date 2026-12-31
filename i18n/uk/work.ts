const plural = new Intl.PluralRules("uk");

/**
 * /work, /automation і сторінка кейсу: видимі підписи й тексти для скрінрідера.
 * Тексти самих кейсів — у Keystatic.
 */
export const work = {
  /** Title й description для пошуку. */
  meta: {
    title: "Мої роботи – Вікторія Островська",
    description:
      "Кейси UX/UI-дизайнерки Вікторії Островської: що не працювало, що я змінила і чому.",
  },
  automationMeta: {
    title: "Мої автоматизації – Вікторія Островська",
    description: "Кейси Вікторії Островської з автоматизації рутини: n8n і AI.",
  },
  caseMeta: {
    title: (title: string) => `${title} – Вікторія Островська`,
    imageAlt: (title: string) => `Кейс «${title}»`,
  },

  /** Підписи полів-списків кейсу; ключі — значення в Keystatic. Адмінка показує ці самі слова. */
  labels: {
    type: {
      concept: "Концепція сайту",
      study: "Навчальний проєкт",
      brief: "Реальний бриф",
      commercial: "Комерційний проєкт",
      own: "Власний проєкт",
    },
    platform: {
      "responsive-web": "Адаптивний веб",
      desktop: "Десктоп",
      ios: "iOS",
      android: "Android",
    },
    status: {
      concept: "Концепція",
      study: "Навчальний проєкт",
      "in-progress": "У розробці",
      launched: "Запущено",
      done: "Готово",
    },
  },

  /** Список робіт. */
  list: {
    empty: "Перші кейси вже готуються. Скоро вони з’являться тут.",
    listLabel: "Кейси",
    /** Скрінрідер чує після назви вибраного кейсу. */
    openHint: "Enter відкриває кейс",
    role: (role: string) => `Моя роль: ${role}`,
  },

  /** Сторінка кейсу, /work/[slug] і /automation/[slug]. */
  case: {
    breadcrumbsLabel: "Хлібні крихти",
    /** Ключі — поле «Напрям». */
    breadcrumbs: { design: "Роботи", automation: "Автоматизації" },
    facts: {
      role: "Роль",
      team: "Команда",
      platform: "Платформа",
      duration: "Період",
      status: "Статус",
    },
    decision: (number: number) => `Рішення ${String(number).padStart(2, "0")}`,
    mainStep: " (головний крок)",
    /** Стан картки в чек-листі: ключі — поле «Стан» в адмінці. */
    checklist: { done: "Вже зроблено", todo: "Ще не зроблено" },
    /** Заголовок блоку в кінці кейсу. */
    otherWork: "Інші роботи",
    /** Гортання ряду «Інші роботи»: стрілки, лапки. */
    otherWorkPrevious: "Попередній кейс",
    otherWorkNext: "Наступний кейс",
    otherWorkControls: "Гортання кейсів",
    /** Підпис лапки: «Кейс 2 з 4» або «Кейси 2–3 з 4», якщо видно кілька карток. */
    otherWorkPosition: (first: number, last: number, count: number) =>
      first === last ? `Кейс ${first + 1} з ${count}` : `Кейси ${first + 1}–${last + 1} з ${count}`,
  },

  toc: {
    label: "Зміст кейсу",
    /** «Зміст · 9 розділів», «… 2 розділи», «… 1 розділ». */
    summary: (count: number) =>
      `Зміст · ${count} ${{ one: "розділ", few: "розділи" }[plural.select(count) as "one" | "few"] ?? "розділів"}`,
    heading: "зміст",
    /** Плаваюча кнопка до `lg`. */
    open: "Зміст",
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
    /** Відео на початку кейсу. */
    introLabel: "Відео проєкту",
    playVideo: "Відтворити відео",
    replay: "Переглянути ще раз",
    watch: "Дивитися відео",
    /** Те саме в кейсі автоматизації. */
    watchDemo: "Дивитися демо",
    /** Рядок під відео з Vimeo чи Loom, поруч — кнопка «i». */
    privacy: (service: string) => `Відео з ${service}`,
    /** Назва кнопки «i» для скрінрідера. */
    info: "Докладніше про відео",
    /** У віконці кнопки «i». */
    ipNote: (service: string) => `Відео завантажиться лише після натискання. Тоді ${service} отримає вашу IP-адресу й може зберегти cookies.`,
    policy: "Політика конфіденційності",
  },
};
