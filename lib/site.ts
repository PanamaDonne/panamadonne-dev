/**
 * Public copy for the site. Change the words here.
 * Claims are limited to work that is already public.
 */

export const site = {
  name: "Daniel Hansson",
  role: "Developer",
  city: "Malmö",
  email: "createdbydaniel@gmail.com",
  phone: "+46 735 134 953",
  phoneHref: "tel:+46735134953",
  linkedin: "https://www.linkedin.com/in/hanssondaniel",
  github: "https://github.com/PanamaDonne",
  available: "January 2027",
  title: "Daniel Hansson — Developer in Malmö",
  description:
    "Independent developer in Malmö. Native iOS, React Native, and TypeScript products on the web. Available from January 2027.",
} as const;

export const hero = {
  kicker: "Developer · Malmö",
  title: "I build the app, then I stay until it ships.",
  lede: "Native iOS, React Native, and TypeScript products on the web. Eighteen years of building things people open. The last five were at Shinner, on the apps and on client work under Shinlab. I take independent work from January 2027.",
  offersLine:
    "Build a release. Join a team a few days a week. Or unstick an app that has stalled.",
} as const;

export const facts = [
  {
    label: "Since 2008",
    text: "Product work across iOS, Android, and the server.",
  },
  {
    label: "Malmö",
    text: "On site in Sweden. Remote for everyone else.",
  },
  {
    label: "Three languages",
    text: "Swedish, English, and Portuguese.",
  },
  {
    label: "January 2027",
    text: "Free to start. Conversations are open now.",
  },
] as const;

export type StudySlug =
  | "shinner"
  | "shineye"
  | "prapp"
  | "tattoo"
  | "vivame"
  | "soop"
  | "brainrot";

export type StudySection = {
  heading: string;
  paragraphs: string[];
};

export type Study = {
  slug: StudySlug;
  title: string;
  years: string;
  role: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
  sections: StudySection[];
};

export const studies: Record<StudySlug, Study> = {
  shinner: {
    slug: "shinner",
    title: "Shinner",
    years: "2021–2026",
    role: "App and backend",
    summary:
      "The community app for skateboarding. I owned the React Native client and the backend through five years of releases.",
    stack: [
      "React Native",
      "TypeScript",
      "Next.js",
      "GraphQL",
      "Firebase",
      "GitLab CI",
    ],
    links: [{ label: "shinner.app", href: "https://www.shinner.app" }],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "Shinner is a community app for skateboarding. It holds events and challenges, city guides, a magazine, a spot map people add to, and Shins, an in-app currency you can earn and spend. The company presents the app as live in more than 120 countries. It had to work on both stores, for years, as a real product.",
        ],
      },
      {
        heading: "What I owned",
        paragraphs: [
          "From 2021 I was responsible for the engineering of the app and the server behind it. The client is React Native, so iOS and Android ship from one codebase. The backend is Next.js and GraphQL on Firebase. The work was feature direction, the UX of those features, React Native upgrades, GitLab CI, and staging and production deploys.",
          "Shinner is a small company. The brand, the community, and the partnerships belong to the people who built those. My part was the software that had to keep going out.",
        ],
      },
      {
        heading: "What the years were made of",
        paragraphs: [
          "A map only matters if adding a spot is reliable. An event only matters if it exists on the day. A currency only matters if the numbers stay correct. Those problems, and the upgrades you cannot skip if you want the app to build next year, are what the five years were.",
        ],
      },
    ],
  },
  shineye: {
    slug: "shineye",
    title: "Shineye",
    years: "2025",
    role: "iOS, project lead",
    summary:
      "A fisheye camcorder that never leaves the iPhone. I built the native app and carried it through the App Store.",
    stack: ["Swift", "SwiftUI", "AVFoundation", "Metal"],
    links: [
      { label: "shineye.app", href: "https://shineye.app" },
      {
        label: "App Store",
        href: "https://apps.apple.com/app/shineye/id6502704088",
      },
    ],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "Shineye is an iPhone camcorder that applies a fisheye in software. No lens, no adapter, no account. Clips go to the photo library on the phone. It shoots landscape and portrait, locks rotation so a clip is not upside down, and stabilises the fisheye. Shinner AB is the seller on the App Store.",
        ],
      },
      {
        heading: "The engineering",
        paragraphs: [
          "I built the iOS app. It is Swift and SwiftUI. Capture runs through AVFoundation. The fisheye is a Metal treatment on a full-sensor readout, and the footage stays on the device. The capture path includes an external microphone, Bluetooth, and framing that stays correct when you move between 30 and 60 frames a second.",
        ],
      },
      {
        heading: "The path to the store",
        paragraphs: [
          "The idea began as a prototype, then paused. When the team picked it up again, design, filming, and testing were shared. I was in the code. App Store review sent it back: subscriptions had to be labeled, screenshots and metadata redone. A public note from the team counted eight submissions. It was approved in July 2025.",
          "Releases continued after approval, including fixes for newer iPhones. The store listing says the app collects no data.",
        ],
      },
    ],
  },
  prapp: {
    slug: "prapp",
    title: "Präpp",
    years: "Shinlab",
    role: "Product",
    summary:
      "An AI colleague for the working day. Forward a mail, or connect a calendar and an inbox. I built it for Shinlab. The client keeps the product.",
    stack: ["TypeScript", "Vercel", "Supabase", "Anthropic", "Mailgun"],
    links: [{ label: "prapp.me", href: "https://prapp.me" }],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "Präpp reads a working day and writes the draft. You can forward a mail to magic@prapp.me. When the dates are clear it returns calendar events. Otherwise it returns a short summary and a draft. In the pilot it also sends Monday and Friday briefs. The logged-in workspace is prapp.me/yta.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "Inbox and calendar connect for Gmail, Outlook through Microsoft Graph, and Apple through IMAP and iCloud CalDAV. Connections are read-only. They can be removed from the workspace, and they honour a list of senders Präpp never reads.",
          "Briefs skip empty days, remember earlier weeks, and list unanswered threads under “väntar på dig”. Offert-vakten watches sent quotes and drafts a follow-up when a thread has gone quiet. Präpp writes the draft. The send stays with the person.",
          "There is a shared workspace for a team: invites, todos, shared briefs, and a monthly pack of receipts and invoices pulled from the inbox. I also did the pilot onboarding, the public data-handling page, and the Google OAuth approval for production calendar access.",
        ],
      },
    ],
  },
  tattoo: {
    slug: "tattoo",
    title: "Tattoo",
    years: "2026",
    role: "Shipped",
    summary:
      "A studio tool for tattoo artists. Pipeline, calendar, and bookings, shipped in 2026.",
    stack: [
      "React 19",
      "TypeScript",
      "Supabase",
      "Tailwind",
      "TanStack Query",
      "Resend",
    ],
    links: [],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "A CRM for tattoo artists and studios. It runs the pipeline, the calendar, and the bookings.",
        ],
      },
      {
        heading: "What shipped",
        paragraphs: [
          "In 2026 it gained in-app booking, several proposed dates on one request, sketch images in the mail, colour profiles, public booking links, and a progressive web app. The stack is React 19, TypeScript, Supabase, Tailwind, TanStack Query, and Resend through Edge Functions.",
        ],
      },
    ],
  },
  vivame: {
    slug: "vivame",
    title: "Vivame",
    years: "Shinlab",
    role: "Web, then handoff",
    summary:
      "A web app for daily self-assessment through peri- and menopause. I built it, including the B2B onboarding, and handed it to the client.",
    stack: ["React 19", "Supabase", "Vercel"],
    links: [
      {
        label: "Demo repo",
        href: "https://github.com/PanamaDonne/vivame-demo",
      },
    ],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "Vivame is a web app for people going through peri- and menopause. The daily loop is a self-assessment and guidance that fits that person.",
        ],
      },
      {
        heading: "What I owned",
        paragraphs: [
          "I built the web app. AI summaries and tips run in Supabase Edge Functions. The work included B2B onboarding and the handoff, so the client could run it. React 19, Supabase, and Vercel.",
        ],
      },
    ],
  },
  soop: {
    slug: "soop",
    title: "Soop POS",
    years: "Shinlab",
    role: "Mobile app",
    summary:
      "Mobile app work for Soop, a point of sale for recommerce. A Shinlab client. Soop System AB sells the app.",
    stack: [],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/app/soop-pos/id6741508978",
      },
    ],
    sections: [
      {
        heading: "The product",
        paragraphs: [
          "Soop POS is a point of sale for resale and consignment stores. Soop System AB is the developer on the App Store. The app is built for iPhone and iPad.",
        ],
      },
      {
        heading: "My part",
        paragraphs: [
          "This was Shinlab client work. I helped on the mobile app. The product, the store, and the roadmap belong to Soop.",
        ],
      },
    ],
  },
  brainrot: {
    slug: "brainrot",
    title: "Brainrot",
    years: "Shinner",
    role: "SDK and client",
    summary:
      "An on-chain grid betting game. I built the TypeScript SDK and the React client that talks to the contracts.",
    stack: ["TypeScript", "React 19", "Pyth"],
    links: [],
    sections: [
      {
        heading: "What I built",
        paragraphs: [
          "Brainrot is an on-chain grid betting game. I built the TypeScript SDK and the React 19 client: wallet connect, session keys, deposits, live prices from Pyth, bet placement, and a canvas trading chart, against the contracts and a relayer.",
        ],
      },
    ],
  },
};

export const featuredOrder = ["shinner", "shineye"] as const satisfies readonly StudySlug[];

export const moreOrder = ["prapp", "tattoo", "vivame", "soop", "brainrot"] as const satisfies readonly StudySlug[];

export const studyOrder: StudySlug[] = [...featuredOrder, ...moreOrder];

export function isStudySlug(value: string): value is StudySlug {
  return (studyOrder as readonly string[]).includes(value);
}

export const offers = [
  {
    index: "01",
    title: "Build",
    summary: "A defined slice of a product, taken through to a release.",
    detail:
      "You might have a prototype, a spec, or an app that stalled. I take one agreed piece through the build and the store or the deploy. You leave with the code, the accounts, and something people can open.",
  },
  {
    index: "02",
    title: "Embedded",
    summary: "A senior developer inside your team, a few days a week.",
    detail:
      "Useful when the product already has people on it and the missing piece is mobile judgment: architecture, the risky feature, reviews, and the release. I join the work you already have. Your team can run it when I step back.",
  },
  {
    index: "03",
    title: "Rescue",
    summary: "The app is stuck. First we name what to fix.",
    detail:
      "Review keeps coming back. A React Native upgrade is being avoided. Capture, sync, or the release pipeline is flaky. I start with a short look at the code and write down what matters. Then I fix that, if you want me to.",
  },
] as const;

export const steps = [
  {
    index: "01",
    title: "You write",
    text: "What you are trying to ship, where it is now, and when you need it. A budget helps if you have one.",
  },
  {
    index: "02",
    title: "We talk",
    text: "If the work fits, we take half an hour. I will say so if I am the wrong person.",
  },
  {
    index: "03",
    title: "I propose",
    text: "A short note: scope, price, and what done means. You can stop there.",
  },
  {
    index: "04",
    title: "We ship",
    text: "You see the work as it moves. You keep the repository and the accounts.",
  },
] as const;

export const earlier = [
  {
    years: "2018–2020",
    place: "Engaging Care / Kind",
    text: "React Native for Kind, a healthcare app for secure chat between caregivers and clients. Malmö.",
  },
  {
    years: "2013–2018",
    place: "Mobenga / Playtech Sports",
    text: "Native iOS and Android, in Swift, Objective-C, and Java. Real-time betting, live odds, and casino on the Playtech Sports platform.",
  },
  {
    years: "2013",
    place: "Pinion",
    text: "iOS and Android for a social app in São Paulo, built with Titanium. Missions and community.",
  },
  {
    years: "2008–2012",
    place: "Freelance",
    text: "iOS, Android, and mobile web from Malmö and São Paulo. Clients included Pinion, Cityfellaz Brasil, and Sofisto.",
  },
  {
    years: "2002–2006",
    place: "Lund University",
    text: "Studies in Lund.",
  },
] as const;

export const about = [
  "I live in Malmö. In skateboarding I am Panama: a skate shop, years in Brazil, then back to software. The last five years I have been the developer at Shinner, on the community app, on Shineye, and on the other products below.",
  "Client work at Shinner shipped under the name Shinlab, and the client kept the product. That includes Präpp, Vivame, and the Soop mobile app. That is how I work on my own too: you keep the repository, the store accounts, and a product you can run without me.",
  "I am at Shinner through 31 December 2026. I am lining up independent work for January. If you want to start then, the useful time to write is now.",
  "I work in Swedish, English, and Portuguese. Jag tar nya uppdrag från januari 2027.",
] as const;

export const pricing =
  "I price the engagement in writing before it starts. A build has a scope. Embedded time has a weekly shape. A rescue starts small enough that you can stop after the plan.";
