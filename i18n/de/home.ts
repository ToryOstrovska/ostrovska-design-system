import { tuple } from "../tuple";

export const home = {
  meta: {
    title: "Viktoriia Ostrovska – UX/UI-Designerin",
    description:
      "UX/UI-Designerin. Ich gestalte Websites und Apps für E-Commerce-Teams, damit niemand den Warenkorb auf halbem Weg stehen lässt.",
  },

  hero: {
    kicker: "UX/UI-Designerin · Deutschland",
    title: { before: "Ich gestalte Websites und Apps für ", nowrap: "E-Commerce-", after: "Teams" },
    lead: "Damit niemand den Warenkorb auf halbem Weg stehen lässt.",
    discuss: "Projekt besprechen",
    cv: "Lebenslauf herunterladen",
    bubble: "Hallo! Ich bin Viktoriia,\nschön, dass Sie da sind",
    photoAlt: "Viktoriia Ostrovska",
    photoCaption: "ich in echt :)",
    stickerCaption: "ich als Anime :)",
    stickerAlt: "Der Fuchs, mein Maskottchen, gezeichnet von Tosha",
  },

  services: {
    title: "Wobei ich helfe",
    main: {
      title: "Website oder App für Ihren Shop",
      text: "Vom Katalog bis zur Bezahlung. Zuerst finde ich heraus, was Ihre Kundschaft beim Einkauf stört. Dann gestalte ich die Screens und baue einen Prototyp zum Durchklicken.",
    },
    items: tuple(
      {
        title: "Redesign",
        text: "Ich finde die Stellen, an denen Menschen nicht weiterkommen, und mache diese Screens einfacher und barriereärmer.",
      },
      {
        title: "Landingpage",
        text: "Eine Seite für Ihr Produkt, Ihre Dienstleistung oder Ihr Event. Sie bekommen den Entwurf oder gleich die fertige Website.",
      },
      {
        title: "Automatisierung",
        text: "Anfragen, Benachrichtigungen und Tabellen laufen von selbst, und Sie haben mehr Zeit für Gespräche mit Ihrer Kundschaft.",
      },
    ),
    cta: { before: "Sie wissen nicht genau, was Sie brauchen?", link: "Schreiben Sie mir", after: ", wir finden es zusammen heraus." },
  },

  about: {
    title: "Über mich",
    photoAlt: "Viktoriia Ostrovska mit einer Mütze mit Ohren",
    text: tuple(
      "Ich bin Viktoriia, UX/UI-Designerin, und lebe in Deutschland. Europäische Vorgaben für Websites (DSGVO) plane ich von Anfang an im Design mit ein.",
      "8 Jahre lang habe ich im Kundenservice erklärt, wie alles funktioniert. Heute gestalte ich Websites, von der Recherche bis zur mobilen Version.",
    ),
    mascot: "Der Fuchs ist mein Maskottchen. Gezeichnet hat ihn die Künstlerin Tosha (",
    more: "Mehr über mich",
    behance: "Meine Case Studies auf Behance",
  },

  process: {
    title: "So arbeite ich",
    steps: {
      title: "Schritt für Schritt",
      items: tuple(
        {
          title: "Zuerst kläre ich das Warum",
          text: "Ich zeichne keinen Screen, bevor ich weiß, für wen er ist, welche Aufgabe er löst und was man darauf tun soll.",
        },
        {
          title: "Ich denke an alle Zustände",
          text: "Fehler beim Bezahlen, leere Suche, mobile Version, Farbkontrast.",
        },
        {
          title: "Ich übergebe ohne offene Fragen",
          text: "Ich beschreibe Komponenten, Zustände und Verhalten für\u00a0alle\u00a0Breiten.",
        },
      ),
    },
    always: {
      title: "Während des ganzen Projekts",
      items: tuple(
        {
          title: "Ich schütze die Daten Ihrer Kunden",
          text: "In Formularen frage ich nur das Nötige ab und beachte die europäischen Regeln zum Datenschutz\u00a0(DSGVO).",
        },
        {
          title: "Ich erkläre in einfachen Worten",
          text: "Sie verstehen, was ich mache und warum. Das habe ich in 8\u00a0Jahren Kundenservice gelernt.",
        },
      ),
    },
  },

  tools: {
    title: "Womit ich arbeite",
    items: tuple(
      { name: "FigJam", title: "Ich finde heraus, was Kunden brauchen", text: "Bewertungen und Ideen auf einem Board." },
      { name: "Figma", title: "Ich zeichne den Plan des Shops", text: "Die Screens lassen sich schon vor der Entwicklung durchklicken." },
      { name: "Claude Code", title: "Ich baue und öffne die Türen", text: "Aus dem Entwurf wird eine echte Website." },
      { name: "n8n", title: "Ich richte einen Helfer ein", text: "Anfragen landen von selbst dort, wo sie hingehören." },
    ),
  },

  reviews: {
    title: "Feedback",
    linkedin: "Empfehlungen auf LinkedIn",
    leave: "Feedback geben",
    listLabel: "Feedback",
    expand: "Mehr lesen",
    expandHint: (name: string) => `: Feedback von ${name}`,
    dialogLabel: (name: string) => `Feedback von ${name}`,
    textLabel: "Text des Feedbacks",
    previous: "Vorheriges Feedback",
    next: "Nächstes Feedback",
    controls: "Feedback durchblättern",
    relations: { client: "Kundenprojekt", colleague: "Im selben Team", mentor: "Mentoring", lecturer: "Kurs" },
    sources: { site: "Über diese Website", linkedin: "Empfehlung auf LinkedIn" },
    months: tuple(
      "Januar",
      "Februar",
      "März",
      "April",
      "Mai",
      "Juni",
      "Juli",
      "August",
      "September",
      "Oktober",
      "November",
      "Dezember",
    ),
    date: (month: string, year: number) => `${month} ${year}`,
    translation: {
      uk: "aus dem\u00a0Ukrainischen übersetzt",
      en: "aus dem\u00a0Englischen übersetzt",
      de: "aus dem\u00a0Deutschen übersetzt",
      other: (from: string) => `${from} übersetzt`,
    },
    position: (first: number, last: number, count: number) =>
      first === last ? `Feedback ${first + 1} von ${count}` : `Feedback ${first + 1}–${last + 1} von ${count}`,
  },

  contact: {
    title: "Erzählen Sie mir von Ihrem Projekt",
    other: "Weitere Kontaktwege finden Sie",
    otherLink: "auf der Seite „Kontakt“",
  },
};
