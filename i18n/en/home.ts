import { tuple } from "../tuple";

export const home = {
  meta: {
    title: "Viktoriia Ostrovska – UX/UI Designer",
    description:
      "UX/UI Designer. I design websites and apps for e-commerce teams, so shoppers don’t abandon their cart halfway.",
  },

  hero: {
    kicker: "UX/UI Designer · Germany",
    title: { before: "I design websites and apps for ", nowrap: "e-commerce", after: " teams" },
    lead: "So shoppers don’t abandon their cart halfway.",
    discuss: "Discuss a project",
    cv: "Download CV",
    bubble: "Hi! I’m Viktoriia,\nglad you’re here",
    photoAlt: "Viktoriia Ostrovska",
    photoCaption: "me in real life :)",
    stickerCaption: "me as anime :)",
    stickerAlt: "The fox, my mascot, drawn by Tosha",
  },

  services: {
    title: "How I can help",
    main: {
      title: "A website or app for your store",
      text: "From catalog to checkout. First I find out what gets in your shoppers’ way, then I design the screens and build a prototype you can click through.",
    },
    items: tuple(
      {
        title: "Redesign",
        text: "I find where customers get confused and stop, and make those screens easier to use and more accessible.",
      },
      {
        title: "Landing page",
        text: "One page for your product, service or event. You get a design or a finished website.",
      },
      {
        title: "Automation",
        text: "Leads, notifications and spreadsheets take care of themselves, and you have more time to talk to customers.",
      },
    ),
    cta: { before: "Not sure what you need?", link: "Write to me", after: " and we’ll figure it out together." },
  },

  about: {
    title: "About me",
    photoAlt: "Viktoriia Ostrovska in a hat with ears",
    text: tuple(
      "I’m Viktoriia, a UX/UI designer based in Germany. I build European website requirements (GDPR) into the design from the very start.",
      "I spent 8 years in customer support explaining how things work. Now I design websites, from research to the mobile version.",
    ),
    mascot: "The fox is my mascot. She was drawn by the artist Tosha (",
    more: "More about me",
    behance: "My case studies on Behance",
  },

  process: {
    title: "How I work",
    steps: {
      title: "Step by step",
      items: tuple(
        {
          title: "I start with why",
          text: "I don’t draw a screen until I understand who it’s for, what problem it solves and what people need to do on it.",
        },
        {
          title: "I think through every state",
          text: "Payment errors, empty search results, the mobile version, color contrast.",
        },
        {
          title: "I hand over without guesswork",
          text: "I describe the components, states and behavior at\u00a0every\u00a0screen\u00a0width.",
        },
      ),
    },
    always: {
      title: "Throughout the project",
      items: tuple(
        {
          title: "I protect your customers’ data",
          text: "My forms ask only for what’s needed, and I follow European data protection rules\u00a0(GDPR).",
        },
        {
          title: "I explain things in plain words",
          text: "You understand what I’m doing and why. 8\u00a0years in customer support taught me that.",
        },
      ),
    },
  },

  tools: {
    title: "What I work with",
    items: tuple(
      { name: "FigJam", title: "I find out what shoppers need", text: "Reviews and ideas on one board." },
      { name: "Figma", title: "I draw the store plan", text: "You can click through the screens before development." },
      { name: "Claude Code", title: "I build it and open the doors", text: "The design becomes a real website." },
      { name: "n8n", title: "I set up a helper", text: "Leads get where they need to go on their own." },
    ),
  },

  reviews: {
    title: "Testimonials",
    linkedin: "Recommendations on LinkedIn",
    leave: "Leave a testimonial",
    listLabel: "Testimonials",
    expand: "Read more",
    expandHint: (name: string) => `: testimonial by ${name}`,
    dialogLabel: (name: string) => `Testimonial by ${name}`,
    textLabel: "Testimonial text",
    previous: "Previous testimonial",
    next: "Next testimonial",
    controls: "Browse testimonials",
    relations: { client: "Client", colleague: "Colleague", mentor: "Mentor", lecturer: "Lecturer" },
    sources: { site: "Submitted on this site", linkedin: "LinkedIn recommendation" },
    months: tuple(
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ),
    date: (month: string, year: number) => `${month} ${year}`,
    translation: {
      uk: "translated from\u00a0Ukrainian",
      en: "translated from\u00a0English",
      de: "translated from\u00a0German",
      other: (from: string) => `translated ${from}`,
    },
    position: (first: number, last: number, count: number) =>
      first === last ? `Testimonial ${first + 1} of ${count}` : `Testimonials ${first + 1}–${last + 1} of ${count}`,
  },

  contact: {
    title: "Tell me about your project",
    other: "Other ways to reach me are",
    otherLink: "on the Contact page",
  },
};
