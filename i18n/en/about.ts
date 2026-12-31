import { tuple } from "../tuple";

export const about = {
  meta: {
    title: "About – Viktoriia Ostrovska",
    description:
      "UX/UI Designer with 8 years of experience in customer support. My path to design, languages, experience and the work I’m looking for.",
  },

  intro: {
    title: "About me",
    lead: "I’m Viktoriia, Tori to my friends. As a UX/UI designer, I create websites and apps for e-commerce teams: from research and user flows to Figma designs, a design system and a mobile version with every state.",
    text: "Before design, I worked in customer support for 8 years, and right now I also work in cleaning. That’s a service job too, only now I see customers from the other side, in person. So when I look at a design, I can already hear the questions people will ask support later 😅 Now I try to answer them in the design itself. I live and work in Germany, so I know the European requirements for websites (GDPR) and build them into the design from the very start.",
    cv: "Download CV",
    linkedin: "Message me on LinkedIn",
    photoAlt: "Viktoriia Ostrovska in a straw hat",
  },

  path: {
    title: "My path",
    label: "My path by year",
    steps: tuple(
      {
        label: "Before 2022",
        note: "support",
        title: "Before design: biology and 8 years in support",
        text: "I studied biology for 2.5 years and realized it wasn’t for me. Then came 8 years in customer support at Yves Rocher Ukraine and Kyivstar. I explained to people how things work: first in person, then by phone, in chats and on social media.",
      },
      {
        label: "2022",
        note: "moving",
        title: "First designs and moving to Germany",
        text: "In 2022 I moved to Germany with A0.5-level German. I got a job in cleaning, and elderly clients and neighbors taught me small talk. From 2022 to 2025 I did design work for the localization of my favorite game: I worked in Photoshop and built guide websites in WordPress.",
      },
      {
        label: "2026",
        note: "design",
        title: "Getting serious about design and a first win",
        text: "In 2026 I completed the UI/UX design course at GoIT and presented my final project at its demo day. The New Dawn charity chose my website concept from the work of 17 participants.",
      },
    ),
  },

  experience: {
    title: "What I’ve worked on",
    items: tuple(
      {
        title: "New Dawn charity",
        text: "A website concept with a full mobile version and every state of the donation form. I checked each number against the charity’s annual report.",
      },
      {
        title: "The Old Lion Publishing House",
        text: "MVP design for an app where you can listen to audiobooks and read e-books.",
      },
      {
        title: "Family Flowers, study project",
        text: "I redesigned the website of a flower shop in Lviv and worked out a separate way to order for Ukrainians abroad.",
      },
      {
        title: "AI automations, study projects",
        text: "One sorts a photo studio’s leads into hot, warm and cold. The other transcribes and evaluates calls to a pastry shop.",
      },
      {
        title: "Localization of my favorite game",
        text: "I went from design assistant to owner of a Discord community of about 800 members.",
      },
    ),
  },

  tools: {
    title: "Tools",
    groups: tuple(
      {
        title: "Design",
        tools: tuple(
          { name: "Figma", note: "Designs, prototypes and design systems" },
          { name: "FigJam", note: "Research, user flows, structure" },
          { name: "Photoshop", note: "Photo and image editing" },
          { name: "Notion", note: "Case studies and notes" },
          { name: "Claude and Gemini", note: "Research and notes" },
        ),
      },
      {
        title: "Websites",
        tools: tuple(
          { name: "Claude Code", note: "I build the site from my own design" },
          { name: "GitHub", note: "I store the code" },
          { name: "Vercel", note: "I publish the site" },
          { name: "Storybook", note: "Component library" },
          { name: "Webflow and WordPress", note: "Websites without code" },
        ),
      },
      {
        title: "AI automation",
        tools: tuple(
          { name: "n8n", note: "I connect services and AI agents" },
          { name: "OpenAI", note: "Scores leads, creates images" },
          { name: "AssemblyAI", note: "Transcribes calls" },
          { name: "Google AI Studio", note: "Voices test calls" },
          { name: "Zoho CRM and Klaviyo", note: "Customer records and mailings" },
        ),
      },
    ),
    also: "I also work with ChatGPT, NotebookLM, the Telegram Bot API, Google Sheets and OpenRouter.",
    listLabel: "Tool groups",
    previous: "Previous group",
    next: "Next group",
    controls: "Browse groups",
    position: (first: number, last: number, count: number) =>
      first === last ? `Group ${first + 1} of ${count}` : `Groups ${first + 1}–${last + 1} of ${count}`,
  },

  languages: {
    title: "Languages",
    items: tuple(
      { name: "Ukrainian", level: "native", note: "work and everyday language" },
      { name: "English", level: "A2", note: "improving" },
      { name: "German", level: "A2", note: "improving" },
    ),
  },

  dou: {
    title: "I write on DOU",
    posts: tuple(
      {
        title: "AI made it, AI checked it, AI praised it: what I learned about studying UX/UI",
        kind: "article in Ukrainian",
        date: "October 2026",
      },
      { title: "How one piece of feedback can change a school’s approach to teaching", kind: "post in Ukrainian", date: "November 2026" },
    ),
  },

  looking: {
    title: "What I’m looking for",
    text: "I take on projects and part-time work. I’m also open to Junior Product Designer or UI/UX Designer roles: remote or hybrid near Nordhausen (Thuringia). I have a permit to work in Germany.",
  },

  outside: {
    title: "Outside of work",
    text: "I collect vinyl records: albums by bands and artists I love. I live with my husband and our cat Loki, and we have a small garden. I like baking treats, and I love anime, fantasy books and TV series.",
    photos: tuple(
      "My vinyl collection",
      "My husband and me in vyshyvankas, embroidered Ukrainian shirts",
      "Our cat Loki in the garden",
      "Cheesecake with nuts – I baked it myself",
      "My small figurine collection",
      "My bookshelf: fantasy and more",
      "A shelf of Harry Potter in Ukrainian and German",
      "Me as an elf",
    ),
    listLabel: "Photos outside of work",
    hint: "tap the stack",
    position: (number: number, count: number) => `Photo ${number} of ${count}`,
    openNext: "Open the next photo",
    previous: "Previous photo",
    next: "Next photo",
    controls: "Browse photos",
    gather: "Stack them again",
    gathered: (count: number) => `Photos stacked. 0 of ${count} open`,
    opened: (opened: number, count: number) => `${opened} of ${count} open`,
    fullscreen: (photo: string) => `${photo} – open full screen`,
    viewerLabel: "Photo viewer",
  },

  cta: {
    title: "Let’s get to know each other",
    text: "Tell me about your project or task, and I’ll reply within two business days. I write about design, learning and life on LinkedIn.",
    contact: "Write to me",
    linkedin: "My LinkedIn",
  },
};
