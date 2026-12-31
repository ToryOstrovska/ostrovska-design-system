import { MESSAGE_MAX_LENGTH } from "../../lib/contact-form";
import { tuple } from "../tuple";

export const common = {
  name: "Viktoriia Ostrovska",
  cv: "/Viktoriia-Ostrovska-CV.pdf",
  shareImageAlt: "Viktoriia Ostrovska, UX/UI Designer, next to a pixel fox",
  newTab: " (opens in a new tab)",
  close: "Close",
  readCase: "Read case study",
  toTop: "Back to top",

  navigation: {
    label: "Main menu",
    mobileLabel: "Mobile menu",
    dialogLabel: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    darkTheme: "Dark theme",
    languages: "Site language",
    role: "UX/UI and AI product design",
    toStart: "to the top of the page",
    toHome: "to the homepage",
    logo: "Go to homepage",
    items: {
      work: "Work",
      automation: "Automations",
      services: "Services",
      about: "About",
      process: "How I work",
      contact: "Contact",
    },
  },

  footer: {
    game: {
      title: "Fox Runner",
      text: "The game is coming soon",
      play: "Play",
      playHint: " Fox Runner, the game is still in progress",
    },
    pagesLabel: "Site pages",
    impressum: { before: "Legal notice (", german: "Impressum", after: ")" },
    privacy: "Privacy policy",
    copyright: "© 2026 Viktoriia Ostrovska",
    stickers: "Stickers:",
  },

  work: {
    title: "My work",
    all: (count?: number) => (count ? `All work (${count})` : "All work"),
  },

  automation: {
    title: "My automations",
    note: "I also automate routine work with n8n and AI.",
  },

  field: {
    error: "Error: ",
    characters: "Characters entered: ",
  },

  polaroid: {
    flip: (caption: string) => `${caption} – flip the photo`,
  },

  form: {
    sending: "Sending…",
    summaryTitle: "Please check the form",
    privacyPolicy: "Privacy policy",
    failure: { before: "Please try again or write to me at", after: ". Everything you entered is still in the form." },
    noScript: { before: "The form only works with JavaScript turned on. Without it, write to me at", after: "." },
    trap: "Leave this empty",
    emailErrors: {
      empty: "Enter your email",
      format: "Enter your email in the format name@example.com",
    },
  },

  contactForm: {
    lead: "Describe the task and the timeline. Looking for a designer to join your team? Write here too, and I’ll reply with my CV.",
    labels: { name: "Name", email: "Your email", message: "Message" },
    placeholders: {
      name: "What should I call you?",
      email: "name@company.com",
      message: "What the product is, what needs to be done, deadlines…",
    },
    messageHint: `up to ${MESSAGE_MAX_LENGTH} characters`,
    submit: "Send message",
    replyTime: "I’ll reply within two business days.",
    privacy: "I’ll use the data from this form only to reply to you. Don’t like forms? Write to",
    successTitle: "Thank you, I got your message",
    successText: "I’ll reply to your email within two business days.",
    successLink: tuple("While you wait, take a look at my", "work"),
    failureTitle: "Your message wasn’t sent",
    errors: {
      nameEmpty: "Enter your name",
      messageEmpty: "Tell me what you need help with",
      messageTooLong: `The message must be no longer than ${MESSAGE_MAX_LENGTH} characters`,
    },
  },

  notFound: {
    meta: {
      title: "Page not found – Viktoriia Ostrovska",
      description: "This page doesn’t exist or has moved.",
    },
    stickerAlt: "A fox holding her head in her paws, drawn by Tosha",
    bubble: "Oops! Someone hid\nthis page in the forest",
    title: "404",
    text: "This page doesn’t exist or has moved.",
    home: "Go to homepage",
  },
};
