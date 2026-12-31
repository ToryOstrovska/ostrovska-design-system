import { tuple } from "../tuple";

export const about = {
  meta: {
    title: "Über mich – Viktoriia Ostrovska",
    description:
      "UX/UI-Designerin mit 8 Jahren Erfahrung im Kundenservice. Mein Weg zum Design, Sprachen, Erfahrung und die Arbeit, die ich suche.",
  },

  intro: {
    title: "Über mich",
    lead: "Ich bin Viktoriia, für Freunde Tori. Als UX/UI-Designerin gestalte ich Websites und Apps für E-Commerce-Teams: von Recherche und User Flow bis zu Entwürfen in Figma, Designsystem und mobiler Version mit allen Zuständen.",
    text: "Vor dem Design habe ich 8 Jahre im Kundenservice gearbeitet, und zurzeit arbeite ich nebenbei in der Reinigung. Auch das ist Service, nur sehe ich die Kundschaft jetzt von der anderen Seite, ganz direkt. Wenn ich mir einen Entwurf ansehe, höre ich deshalb schon die Fragen, die später beim Support landen 😅 Heute versuche ich, sie gleich im Design zu beantworten. Ich lebe und arbeite in Deutschland, kenne die europäischen Vorgaben für Websites (DSGVO) und plane sie von Anfang an mit ein.",
    cv: "Lebenslauf herunterladen",
    linkedin: "Auf LinkedIn schreiben",
    photoAlt: "Viktoriia Ostrovska mit Strohhut",
  },

  path: {
    title: "Mein Weg",
    label: "Mein Weg nach Jahren",
    steps: tuple(
      {
        label: "Vor 2022",
        note: "Service",
        title: "Vor dem Design: Biologie und 8 Jahre Kundenservice",
        text: "Ich habe 2,5 Jahre Biologie studiert und gemerkt, dass es nicht das Richtige für mich ist. Danach kamen 8 Jahre im Kundenservice bei Yves Rocher Ukraine und Kyivstar. Ich habe Menschen erklärt, wie alles funktioniert: erst persönlich, dann am Telefon, in Chats und in sozialen Netzwerken.",
      },
      {
        label: "2022",
        note: "Umzug",
        title: "Erste Entwürfe und Umzug nach Deutschland",
        text: "2022 bin ich mit Deutsch auf dem Niveau A0.5 nach Deutschland gezogen. Ich fand Arbeit in der Reinigung, und Smalltalk haben mir ältere Kundinnen und die Nachbarn beigebracht. Von 2022 bis 2025 habe ich Designs für die Lokalisierung meines Lieblingsspiels gemacht: Ich arbeitete in Photoshop und baute Websites mit Guides in WordPress.",
      },
      {
        label: "2026",
        note: "Design",
        title: "Design wird ernst und ein erster Erfolg",
        text: "2026 habe ich den UI/UX-Design-Kurs bei GoIT abgeschlossen und mein Abschlussprojekt am Demo Day vorgestellt. Die Hilfsorganisation New Dawn hat mein Website-Konzept aus den Arbeiten von 17 Teilnehmenden ausgewählt.",
      },
    ),
  },

  experience: {
    title: "Woran ich gearbeitet habe",
    items: tuple(
      {
        title: "Hilfsorganisation New Dawn",
        text: "Website-Konzept mit vollständiger mobiler Version und allen Zuständen des Spendenformulars. Jede Zahl habe ich mit dem Jahresbericht der Organisation abgeglichen.",
      },
      {
        title: "The Old Lion Publishing House",
        text: "MVP-Design für eine App, in der man Hörbücher hören und E-Books lesen kann.",
      },
      {
        title: "Family Flowers, Übungsprojekt",
        text: "Ich habe die Website eines Blumenladens in Lwiw überarbeitet und einen eigenen Bestellweg für Ukrainerinnen und Ukrainer im Ausland entwickelt.",
      },
      {
        title: "KI-Automatisierungen, Übungsprojekte",
        text: "Die eine sortiert Anfragen eines Fotostudios in heiß, warm und kalt. Die andere transkribiert und bewertet Anrufe einer Konditorei.",
      },
      {
        title: "Lokalisierung meines Lieblingsspiels",
        text: "Von der Design-Assistentin zur Inhaberin einer Discord-Community mit rund 800 Mitgliedern.",
      },
    ),
  },

  tools: {
    title: "Tools",
    groups: tuple(
      {
        title: "Design",
        tools: tuple(
          { name: "Figma", note: "Entwürfe, Prototypen und Designsysteme" },
          { name: "FigJam", note: "Recherche, User Flow, Struktur" },
          { name: "Photoshop", note: "Foto- und Bildbearbeitung" },
          { name: "Notion", note: "Case Studies und Notizen" },
          { name: "Claude und Gemini", note: "Recherche und Notizen" },
        ),
      },
      {
        title: "Websites",
        tools: tuple(
          { name: "Claude Code", note: "Damit baue ich die Website nach meinem Entwurf" },
          { name: "GitHub", note: "Hier liegt der Code" },
          { name: "Vercel", note: "Damit geht die Website online" },
          { name: "Storybook", note: "Komponentenbibliothek" },
          { name: "Webflow und WordPress", note: "Websites ohne Code" },
        ),
      },
      {
        title: "KI-Automatisierung",
        tools: tuple(
          { name: "n8n", note: "Verbindet Dienste und KI-Agenten" },
          { name: "OpenAI", note: "Bewertet Anfragen, erstellt Bilder" },
          { name: "AssemblyAI", note: "Transkribiert Anrufe" },
          { name: "Google AI Studio", note: "Vertont Testanrufe" },
          { name: "Zoho CRM und Klaviyo", note: "Kundendaten und Mailings" },
        ),
      },
    ),
    also: "Außerdem arbeite ich mit ChatGPT, NotebookLM, der Telegram Bot API, Google Sheets und OpenRouter.",
    listLabel: "Tool-Gruppen",
    previous: "Vorherige Gruppe",
    next: "Nächste Gruppe",
    controls: "Gruppen durchblättern",
    position: (first: number, last: number, count: number) =>
      first === last ? `Gruppe ${first + 1} von ${count}` : `Gruppen ${first + 1}–${last + 1} von ${count}`,
  },

  languages: {
    title: "Sprachen",
    items: tuple(
      { name: "Ukrainisch", level: "Muttersprache", note: "Arbeits- und Alltagssprache" },
      { name: "Englisch", level: "A2", note: "lerne weiter" },
      { name: "Deutsch", level: "A2", note: "lerne weiter" },
    ),
  },

  dou: {
    title: "Ich schreibe auf DOU",
    posts: tuple(
      {
        title: "KI hat es gemacht, KI hat es geprüft, KI hat es gelobt: was ich über das UX/UI-Lernen verstanden habe",
        kind: "Artikel auf Ukrainisch",
        date: "Oktober 2026",
      },
      { title: "Wie ein einziges Feedback den Unterricht einer Schule verändern kann", kind: "Beitrag auf Ukrainisch", date: "November 2026" },
    ),
  },

  looking: {
    title: "Was ich suche",
    text: "Ich übernehme Projekte und arbeite gern in Teilzeit. Auch Stellen als Junior Product Designerin oder UI/UX-Designerin kommen infrage: remote oder hybrid in der Nähe von Nordhausen (Thüringen). Eine Arbeitserlaubnis für Deutschland habe ich.",
  },

  outside: {
    title: "Neben der Arbeit",
    text: "Ich sammle Schallplatten: Alben von Bands und Künstlern, die ich liebe. Ich lebe mit meinem Mann und unserem Kater Loki zusammen, und wir haben einen kleinen Garten. Ich backe gern und liebe Anime, Fantasybücher und Serien.",
    photos: tuple(
      "Meine Schallplattensammlung",
      "Mein Mann und ich in Wyschywankas, bestickten ukrainischen Hemden",
      "Unser Kater Loki im Garten",
      "Käsekuchen mit Nüssen – selbst gebacken",
      "Meine kleine Figurensammlung",
      "Mein Bücherregal: Fantasy und mehr",
      "Ein Regal mit Harry Potter auf Ukrainisch und Deutsch",
      "Ich als Elfe",
    ),
    listLabel: "Fotos neben der Arbeit",
    hint: "tippen Sie auf den Stapel",
    position: (number: number, count: number) => `Foto ${number} von ${count}`,
    openNext: "Nächstes Foto öffnen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    controls: "Fotos durchblättern",
    gather: "Wieder stapeln",
    gathered: (count: number) => `Fotos gestapelt. 0 von ${count} geöffnet`,
    opened: (opened: number, count: number) => `${opened} von ${count} geöffnet`,
    fullscreen: (photo: string) => `${photo} – im Vollbild öffnen`,
    viewerLabel: "Fotoansicht",
  },

  cta: {
    title: "Lernen wir uns kennen",
    text: "Erzählen Sie mir von Ihrem Projekt oder Ihrer Aufgabe. Ich antworte innerhalb von zwei Werktagen. Über Design, Lernen und Alltag schreibe ich auf LinkedIn.",
    contact: "Schreiben Sie mir",
    linkedin: "Mein LinkedIn",
  },
};
