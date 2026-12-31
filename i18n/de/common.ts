import { MESSAGE_MAX_LENGTH } from "../../lib/contact-form";
import { tuple } from "../tuple";

export const common = {
  name: "Viktoriia Ostrovska",
  cv: "/Viktoriia-Ostrovska-CV.pdf",
  shareImageAlt: "Viktoriia Ostrovska, UX/UI-Designerin, neben einem Pixel-Fuchs",
  newTab: " (öffnet in neuem Tab)",
  close: "Schließen",
  readCase: "Case Study lesen",
  toTop: "Nach oben",

  navigation: {
    label: "Hauptmenü",
    mobileLabel: "Mobiles Menü",
    dialogLabel: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    darkTheme: "Dunkles Design",
    languages: "Sprache der Website",
    role: "UX/UI- und KI-Produktdesign",
    toStart: "zum Seitenanfang",
    toHome: "zur Startseite",
    logo: "Zur Startseite",
    items: {
      work: "Projekte",
      automation: "Automatisierungen",
      services: "Leistungen",
      about: "Über mich",
      process: "So arbeite ich",
      contact: "Kontakt",
    },
  },

  footer: {
    game: {
      title: "Fuchs-Runner",
      text: "Das Spiel kommt bald",
      play: "Spielen",
      playHint: ": Fuchs-Runner, das Spiel ist noch in Arbeit",
    },
    pagesLabel: "Seiten der Website",
    impressum: { before: "", german: "Impressum", after: "" },
    privacy: "Datenschutzerklärung",
    copyright: "© 2026 Viktoriia Ostrovska",
    stickers: "Sticker:",
  },

  work: {
    title: "Meine Projekte",
    all: (count?: number) => (count ? `Alle Projekte (${count})` : "Alle Projekte"),
  },

  automation: {
    title: "Meine Automatisierungen",
    note: "Ich automatisiere auch Routineaufgaben mit n8n und KI.",
  },

  field: {
    error: "Fehler: ",
    characters: "Eingegebene Zeichen: ",
  },

  polaroid: {
    flip: (caption: string) => `${caption} – Foto umdrehen`,
  },

  form: {
    sending: "Wird gesendet …",
    summaryTitle: "Bitte prüfen Sie das Formular",
    privacyPolicy: "Datenschutzerklärung",
    failure: { before: "Bitte versuchen Sie es noch einmal oder schreiben Sie mir an", after: ". Ihre Eingaben stehen noch im Formular." },
    noScript: { before: "Das Formular funktioniert nur mit aktiviertem JavaScript. Ohne JavaScript schreiben Sie mir bitte an", after: "." },
    trap: "Bitte leer lassen",
    emailErrors: {
      empty: "Bitte geben Sie Ihre E-Mail ein",
      format: "Bitte geben Sie die E-Mail im Format name@example.com ein",
    },
  },

  contactForm: {
    lead: "Beschreiben Sie die Aufgabe und den Zeitrahmen. Sie suchen eine Designerin fürs Team? Schreiben Sie auch hier, ich antworte mit meinem Lebenslauf.",
    labels: { name: "Name", email: "Ihre E-Mail", message: "Nachricht" },
    placeholders: {
      name: "Wie darf ich Sie ansprechen?",
      email: "name@company.com",
      message: "Was für ein Produkt, was ist zu tun, bis wann …",
    },
    messageHint: `bis zu ${MESSAGE_MAX_LENGTH} Zeichen`,
    submit: "Anfrage senden",
    replyTime: "Ich antworte innerhalb von zwei Werktagen.",
    privacy: "Die Daten aus dem Formular nutze ich nur für meine Antwort. Sie mögen keine Formulare? Schreiben Sie an",
    successTitle: "Danke, Ihre Anfrage ist da",
    successText: "Ich antworte Ihnen per E-Mail innerhalb von zwei Werktagen.",
    successLink: tuple("Schauen Sie sich in der Zwischenzeit gern meine Projekte", "an"),
    failureTitle: "Ihre Anfrage wurde nicht gesendet",
    errors: {
      nameEmpty: "Bitte geben Sie Ihren Namen ein",
      messageEmpty: "Bitte schreiben Sie, wobei ich helfen kann",
      messageTooLong: `Die Nachricht darf höchstens ${MESSAGE_MAX_LENGTH} Zeichen lang sein`,
    },
  },

  notFound: {
    meta: {
      title: "Seite nicht gefunden – Viktoriia Ostrovska",
      description: "Diese Seite gibt es nicht oder sie ist umgezogen.",
    },
    stickerAlt: "Ein Fuchs hält sich erschrocken den Kopf, gezeichnet von Tosha",
    bubble: "Oh! Diese Seite hat\njemand im Wald versteckt",
    title: "404",
    text: "Diese Seite gibt es nicht oder sie ist umgezogen.",
    home: "Zur Startseite",
  },
};
