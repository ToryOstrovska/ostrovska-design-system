import { FEEDBACK_MAX_LENGTH, FEEDBACK_MIN_LENGTH, POSITION_MAX_LENGTH } from "../../lib/feedback-form";

export const feedback = {
  meta: {
    title: "Feedback geben – Viktoriia Ostrovska",
    description:
      "Haben wir zusammengearbeitet? Schreiben Sie ein paar Sätze darüber. Ihr Feedback erscheint auf der Website, sobald ich es freigegeben habe.",
  },
  title: "Feedback geben",
  lead: "Ihr Feedback erscheint auf der Website, sobald ich es freigegeben habe. Danke für Ihre Zeit!",
  name: { label: "Vor- und Nachname", placeholder: "Olena Koval" },
  position: {
    label: "Position und Unternehmen",
    placeholder: "Product Manager, Shop.ua",
    hint: `Bis zu ${POSITION_MAX_LENGTH} Zeichen`,
  },
  email: {
    label: "Ihre E-Mail",
    placeholder: "name@company.com",
    hint: "Wird auf der Website nicht gezeigt. Ich brauche sie, falls ich eine Rückfrage habe oder das Feedback entfernen soll.",
  },
  relation: "Woher wir uns kennen",
  relations: {
    client: "Kundenprojekt",
    colleague: "Im selben Team",
    mentor: "Mentoring",
    lecturer: "Kurs",
    other: "Anders",
  },
  relationOther: { label: "Bitte schreiben Sie, woher", placeholder: "Zum Beispiel: zusammen gelernt" },
  message: {
    label: "Feedback",
    placeholder: "Was war in der Zusammenarbeit hilfreich?",
    hint: `${FEEDBACK_MIN_LENGTH} bis ${FEEDBACK_MAX_LENGTH} Zeichen`,
  },
  consent:
    "Ich bin damit einverstanden, dass mein Feedback, mein Name, meine Position, mein Unternehmen und die Art unserer Zusammenarbeit auf dieser Website veröffentlicht werden. Ich kann meine Einwilligung jederzeit widerrufen.",
  submit: "Feedback senden",
  cancel: "Abbrechen",
  failureTitle: "Ihr Feedback wurde nicht gesendet",
  successTitle: "Danke für Ihr Feedback!",
  successText:
    "Ich lese es und veröffentliche es in den nächsten Tagen auf der Website. Falls ich eine Rückfrage habe, schreibe ich Ihnen eine E-Mail.",
  successHome: "Zur Startseite",
  stickerAlt: "Ein Fuchs hält ein Herz, gezeichnet von Tosha",
  errors: {
    nameEmpty: "Bitte geben Sie Vor- und Nachnamen ein",
    positionEmpty: "Bitte geben Sie Position und Unternehmen ein",
    positionTooLong: `Position und Unternehmen dürfen zusammen höchstens ${POSITION_MAX_LENGTH} Zeichen lang sein`,
    relationEmpty: "Bitte wählen Sie, woher wir uns kennen",
    relationOtherEmpty: "Bitte schreiben Sie, woher wir uns kennen",
    messageEmpty: "Bitte schreiben Sie Ihr Feedback",
    messageTooShort: `Das Feedback muss mindestens ${FEEDBACK_MIN_LENGTH} Zeichen lang sein`,
    messageTooLong: `Das Feedback darf höchstens ${FEEDBACK_MAX_LENGTH} Zeichen lang sein`,
    consentEmpty: "Bitte stimmen Sie der Veröffentlichung zu",
  },
};
