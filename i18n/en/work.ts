export const work = {
  meta: {
    title: "My work – Viktoriia Ostrovska",
    description: "Case studies by UX/UI Designer Viktoriia Ostrovska: what didn’t work, what I changed and why.",
  },
  automationMeta: {
    title: "My automations – Viktoriia Ostrovska",
    description: "Case studies by Viktoriia Ostrovska on automating routine work with n8n and AI.",
  },
  caseMeta: {
    title: (title: string) => `${title} – Viktoriia Ostrovska`,
    imageAlt: (title: string) => `Case study “${title}”`,
  },

  labels: {
    type: {
      concept: "Website concept",
      study: "Study project",
      brief: "Real brief",
      commercial: "Client project",
      own: "Personal project",
    },
    platform: {
      "responsive-web": "Responsive web",
      desktop: "Desktop",
      ios: "iOS",
      android: "Android",
    },
    status: {
      concept: "Concept",
      study: "Study project",
      "in-progress": "In progress",
      launched: "Live",
      done: "Done",
    },
  },

  list: {
    empty: "The first case studies are on their way. They’ll be here soon.",
    listLabel: "Case studies",
    openHint: "Press Enter to open the case study",
    role: (role: string) => `My role: ${role}`,
  },

  case: {
    breadcrumbsLabel: "Breadcrumbs",
    breadcrumbs: { design: "Work", automation: "Automations" },
    facts: {
      role: "Role",
      team: "Team",
      platform: "Platform",
      duration: "Timeline",
      status: "Status",
    },
    decision: (number: number) => `Decision ${String(number).padStart(2, "0")}`,
    mainStep: " (main step)",
    checklist: { done: "Done", todo: "Not done yet" },
    otherWork: "Other work",
    otherWorkPrevious: "Previous case study",
    otherWorkNext: "Next case study",
    otherWorkControls: "Browse case studies",
    otherWorkPosition: (first: number, last: number, count: number) =>
      first === last ? `Case study ${first + 1} of ${count}` : `Case studies ${first + 1}–${last + 1} of ${count}`,
  },

  toc: {
    label: "Case study contents",
    summary: (count: number) => `Contents · ${count} ${count === 1 ? "section" : "sections"}`,
    heading: "contents",
    open: "Contents",
    note: ["scroll on,", "it’s a short read :)"],
  },

  links: {
    prototype: "Open prototype",
    prototypeFigma: "Figma · clickable",
    prototypeOther: "Clickable",
    behance: "Full case study",
    behanceNote: "Behance · all screens",
  },

  fullscreen: {
    open: "Full screen",
  },

  beforeAfter: {
    before: "Before",
    after: "After",
    sliderLabel: (before: string, after: string) => `Comparison: ${before} and ${after}`,
    sliderValue: (before: string, after: string, value: number) => `${before}: ${value}%, ${after}: ${100 - value}%`,
    fullscreenLabel: (before: string, after: string) => `comparison of “${before}” and “${after}”`,
  },

  video: {
    description: (alt: string) => `Video: ${alt}`,
    play: "Play",
    pause: "Pause",
    introLabel: "Project video",
    playVideo: "Play video",
    replay: "Watch again",
    watch: "Watch video",
    watchDemo: "Watch demo",
    privacy: (service: string) => `Video from ${service}`,
    info: "More about the video",
    ipNote: (service: string) => `The video only loads after you click. ${service} will then receive your IP address and may store cookies.`,
    policy: "Privacy policy",
  },
};
