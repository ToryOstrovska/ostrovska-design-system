import { FEEDBACK_MAX_LENGTH, FEEDBACK_MIN_LENGTH, POSITION_MAX_LENGTH } from "../../lib/feedback-form";

/** Сторінка /feedback. Опис — docs/feedback.md. */
export const feedback = {
  meta: {
    title: "Залишити відгук – Вікторія Островська",
    description:
      "Працювали разом зі мною? Напишіть кілька речень про нашу співпрацю. Відгук з’явиться на сайті після мого підтвердження.",
  },
  title: "Залишити відгук",
  lead: "Відгук з’явиться на сайті після мого підтвердження. Дякую за ваш час!",
  name: { label: "Ім’я та прізвище", placeholder: "Олена Коваль" },
  position: {
    label: "Посада і компанія",
    placeholder: "Product Manager, Shop.ua",
    hint: `До ${POSITION_MAX_LENGTH} символів`,
  },
  email: {
    label: "Ваша пошта",
    placeholder: "name@company.com",
    hint: "На сайті не показую. Потрібна, щоб уточнити щось або прибрати відгук.",
  },
  relation: "Ми працювали разом як",
  /** Ключі — `RELATIONS` у lib/feedback-form.ts. */
  relations: {
    client: "Клієнт",
    colleague: "Колега",
    mentor: "Ментор",
    lecturer: "Лектор",
    other: "Інше",
  },
  relationOther: { label: "Напишіть, як саме", placeholder: "Наприклад: разом навчались" },
  message: {
    label: "Відгук",
    placeholder: "Що було корисним у спільній роботі?",
    hint: `Від ${FEEDBACK_MIN_LENGTH} до ${FEEDBACK_MAX_LENGTH} символів`,
  },
  /** Текст згоди біля галочки. Він же стоїть у листі: видно, на що саме погодилася людина. */
  consent:
    "Погоджуюсь, що на сайті опублікують мій відгук, ім’я, посаду, компанію і те, як ми працювали разом. Згоду можна відкликати будь-коли.",
  submit: "Надіслати відгук",
  cancel: "Скасувати",
  failureTitle: "Відгук не надіслався",
  successTitle: "Дякую за відгук!",
  successText:
    "Я перегляну його й опублікую на сайті протягом кількох днів. Якщо треба буде щось уточнити, напишу на вашу пошту.",
  successHome: "На головну",
  stickerAlt: "Лисичка тримає серце, малюнок Тоші",
  errors: {
    nameEmpty: "Введіть ім’я та прізвище",
    positionEmpty: "Введіть посаду й компанію",
    positionTooLong: `Посада й компанія мають бути не довшими за ${POSITION_MAX_LENGTH} символів`,
    relationEmpty: "Виберіть, як ми працювали разом",
    relationOtherEmpty: "Напишіть, як саме ми працювали разом",
    messageEmpty: "Напишіть відгук",
    messageTooShort: `Відгук має бути не коротшим за ${FEEDBACK_MIN_LENGTH} символів`,
    messageTooLong: `Відгук має бути не довшим за ${FEEDBACK_MAX_LENGTH} символів`,
    consentEmpty: "Підтвердьте згоду на публікацію відгуку",
  },
};
