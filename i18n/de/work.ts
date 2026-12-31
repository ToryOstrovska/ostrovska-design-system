export const work = {
  meta: {
    title: "Meine Projekte – Viktoriia Ostrovska",
    description:
      "Case Studies der UX/UI-Designerin Viktoriia Ostrovska: was nicht funktioniert hat, was ich geändert habe und warum.",
  },
  automationMeta: {
    title: "Meine Automatisierungen – Viktoriia Ostrovska",
    description: "Case Studies von Viktoriia Ostrovska zur Automatisierung von Routineaufgaben mit n8n und KI.",
  },
  caseMeta: {
    title: (title: string) => `${title} – Viktoriia Ostrovska`,
    imageAlt: (title: string) => `Case Study „${title}“`,
  },

  labels: {
    type: {
      concept: "Website-Konzept",
      study: "Übungsprojekt",
      brief: "Echtes Briefing",
      commercial: "Kundenprojekt",
      own: "Eigenes Projekt",
    },
    platform: {
      "responsive-web": "Responsives Web",
      desktop: "Desktop",
      ios: "iOS",
      android: "Android",
    },
    status: {
      concept: "Konzept",
      study: "Übungsprojekt",
      "in-progress": "In Arbeit",
      launched: "Online",
      done: "Fertig",
    },
  },

  list: {
    empty: "Die ersten Case Studies sind in Arbeit. Bald finden Sie sie hier.",
    listLabel: "Case Studies",
    openHint: "Enter öffnet die Case Study",
    role: (role: string) => `Meine Rolle: ${role}`,
  },

  case: {
    breadcrumbsLabel: "Brotkrümelnavigation",
    breadcrumbs: { design: "Projekte", automation: "Automatisierungen" },
    facts: {
      role: "Rolle",
      team: "Team",
      platform: "Plattform",
      duration: "Zeitraum",
      status: "Status",
    },
    decision: (number: number) => `Entscheidung ${String(number).padStart(2, "0")}`,
    mainStep: " (Hauptschritt)",
    checklist: { done: "Schon erledigt", todo: "Noch offen" },
    otherWork: "Weitere Projekte",
    otherWorkPrevious: "Vorherige Case Study",
    otherWorkNext: "Nächste Case Study",
    otherWorkControls: "Case Studies durchblättern",
    otherWorkPosition: (first: number, last: number, count: number) =>
      first === last ? `Case Study ${first + 1} von ${count}` : `Case Studies ${first + 1}–${last + 1} von ${count}`,
  },

  toc: {
    label: "Inhalt der Case Study",
    summary: (count: number) => `Inhalt · ${count} ${count === 1 ? "Abschnitt" : "Abschnitte"}`,
    heading: "Inhalt",
    open: "Inhalt",
    note: ["scrollen Sie ruhig,", "es dauert nicht lang :)"],
  },

  links: {
    prototype: "Prototyp öffnen",
    prototypeFigma: "Figma · zum Durchklicken",
    prototypeOther: "Zum Durchklicken",
    behance: "Ganze Case Study",
    behanceNote: "Behance · alle Screens",
  },

  fullscreen: {
    open: "Vollbild",
  },

  beforeAfter: {
    before: "Vorher",
    after: "Nachher",
    sliderLabel: (before: string, after: string) => `Vergleich: ${before} und ${after}`,
    sliderValue: (before: string, after: string, value: number) => `${before}: ${value} %, ${after}: ${100 - value} %`,
    fullscreenLabel: (before: string, after: string) => `Vergleich von „${before}“ und „${after}“`,
  },

  video: {
    description: (alt: string) => `Video: ${alt}`,
    play: "Abspielen",
    pause: "Pause",
    introLabel: "Video zum Projekt",
    playVideo: "Video abspielen",
    replay: "Noch einmal ansehen",
    watch: "Video ansehen",
    watchDemo: "Demo ansehen",
    privacy: (service: string) => `Video von ${service}`,
    info: "Mehr zum Video",
    ipNote: (service: string) => `Das Video wird erst nach dem Klick geladen. ${service} erhält dann Ihre IP-Adresse und kann Cookies speichern.`,
    policy: "Datenschutzerklärung",
  },
};
