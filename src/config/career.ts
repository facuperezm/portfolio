import type {
  ExperienceEntry,
  FeaturedProject,
  ProofTheme,
  ResumeExperienceEntry,
} from "@/types";

export const proofThemes: ProofTheme[] = [
  {
    title: "AI product interfaces",
    description:
      "Built the frontend for AI-assisted story creation, a conversational assistant, and image generation: streaming chat, generate-and-revise flows, and clear AI disclaimers.",
  },
  {
    title: "Authentication across brands",
    description:
      "Owned the shared login used across several brands and the mobile apps, with its own CI, deploy pipeline, and tests.",
  },
  {
    title: "Checkout and payments",
    description:
      "Shipped checkout work with Apple Pay, Google Pay and PayPal, referral discounts, and pricing campaigns for sales events.",
  },
  {
    title: "Modernization and review culture",
    description:
      "Moved legacy admin and public pages to Next.js with server rendering, kept the stack current, and is one of the main frontend code reviewers.",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Cartaonline",
    description:
      "Restaurant SaaS for digital menus, product management, and QR-ready storefronts.",
    role:
      "End-to-end build across UX, frontend architecture, forms, auth, and backend integrations.",
    liveUrl: "https://cartaonline.facupm.dev",
    repoUrl: "https://github.com/facuperezm/cartaonline",
    image: "/work/cartaonline.webp",
    imageAlt: "Cartaonline dashboard showing digital menu management and QR storefront features",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Zod",
      "Vercel AI SDK",
    ],
    bullets: [
      "Built flows for store setup, menu management, QR sharing, and AI-assisted menu imports.",
      "Used App Router patterns and typed validation to keep a broad product surface maintainable.",
    ],
    note: "Live demo language: Spanish, aligned with the target market in Argentina.",
  },
  {
    title: "Barbershop Management",
    description:
      "Booking product for service businesses with scheduling, team management, and reservations.",
    role:
      "Full-stack implementation focused on branded UI, booking flows, and predictable scheduling.",
    liveUrl: "https://barbershop.facupm.dev",
    repoUrl: "https://github.com/facuperezm/barberia",
    image: "/work/barbershop.webp",
    imageAlt: "Barbershop management app with scheduling interface and booking flow",
    stack: [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "TanStack Query",
      "shadcn/ui",
      "Zod",
    ],
    bullets: [
      "Created a polished marketing and booking surface that balances branding with practical scheduling needs.",
      "Structured the app around reusable UI patterns, typed validation, and predictable admin flows.",
    ],
  },
  {
    title: "Real Estate Platform",
    description:
      "Content-driven property browsing built for speed, SEO, and easy CMS updates.",
    role:
      "Frontend architecture and CMS integration focused on fast browsing and clear information hierarchy.",
    liveUrl: "https://inmobiliaria.facupm.dev",
    repoUrl: "https://github.com/facuperezm/real-state",
    image: "/work/inmobiliaria.webp",
    imageAlt: "Real estate platform displaying property listings with CMS-powered content",
    stack: ["Astro", "TypeScript", "Tailwind CSS", "Contentful", "SEO"],
    bullets: [
      "Built a CMS-backed property site that stays fast while allowing non-technical content updates.",
      "Prioritized search visibility, responsive browsing, and clean editorial presentation.",
    ],
    note: "Live demo language: Spanish, aligned with the intended customer market.",
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    company: "Svitla Systems",
    url: "https://svitla.com",
    role: "Senior Frontend Developer",
    timeframe: "2024 — Now",
    summary:
      "Frontend developer on a family history platform. Joined as a Middle Frontend Developer and was promoted to Senior in January 2025.",
    highlights: [
      "Built the frontend for the platform's AI features: story creation from historical records, a conversational assistant, and image generation.",
      "Owned the revenue-critical flows around the product: the shared login used across several brands and the mobile apps, and the checkout with Apple Pay, Google Pay, and PayPal.",
      "Drove the move of legacy admin and public pages to Next.js with server rendering, and kept the stack current through Next.js 16, separating the marketing site from the app ahead of a major launch.",
    ],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    timeframe: "2022 — Now",
    summary:
      "Web apps for local businesses in hospitality, services, and real estate, from requirements to deployment.",
  },
  {
    company: "SupportYourApp",
    url: "https://supportyourapp.com",
    role: "Technical Support & Frontend",
    timeframe: "2023 — 2024",
    summary:
      "Debugged customer-facing product issues with a 95% satisfaction score, bridging users and product teams.",
  },
];

export const resumeExperienceEntries: ResumeExperienceEntry[] = [
  {
    company: "Svitla Systems Inc.",
    location: "Working remotely",
    roles: [
      {
        title: "Senior Frontend Developer",
        timeframe: "January 2025 — Present",
        bullets: [
          "Built the frontend of the AI features on a family history platform: story creation from historical records (OCR plus generated drafts, Zustand store, two user flows), a streaming conversational assistant with record cards and family-tree links, and an image generation flow with revise, add-to-story, and paywall.",
          "Owned the revenue-critical flows around the product: the shared login used across several brands and the mobile apps, and the checkout with Apple Pay, Google Pay, and PayPal.",
          "Drove the move of legacy admin and public pages to Next.js with server rendering, and kept the stack current through Next.js 16, separating the marketing site from the app ahead of a major launch.",
          "One of the main frontend code reviewers, working async with backend, mobile, and QA teams across time zones.",
        ],
      },
      {
        title: "Middle Frontend Developer",
        timeframe: "August 2024 — January 2025",
        bullets: [
          "Led the migration of a legacy course platform to a modern React stack, keeping content, functionality, and UX intact.",
          "Worked with QA on design accuracy and audio quality, and built internal developer tools.",
        ],
      },
    ],
  },
  {
    company: "SupportYourApp",
    location: "Working remotely",
    roles: [
      {
        title: "Technical Support Consultant & Frontend Developer",
        timeframe: "August 2023 — August 2024",
        bullets: [
          "Resolved complex technical issues with a 95% customer satisfaction score across email and phone support.",
          "Debugged customer-facing issues in HTML, CSS, and JavaScript and fed user pain points back to product teams.",
        ],
      },
    ],
  },
  {
    company: "Freelance Activity",
    location: "Argentina",
    roles: [
      {
        title: "Frontend React Developer",
        timeframe: "March 2022 — Present",
        bullets: [
          "Built web apps for local businesses in hospitality, services, and real estate, from requirements to production.",
          "Shipped Cartaonline, a restaurant SaaS with AI-assisted menu import (Vercel AI SDK), auth, and QR storefronts.",
        ],
      },
    ],
  },
];

export const resumeSummary =
  "Frontend Developer who ships AI-powered product interfaces in React, Next.js, and TypeScript. I built the frontend for AI story creation, a conversational assistant, and image generation on a family history platform, plus the login and checkout flows around them. I own features end to end and work async with distributed teams.";

export const resumeStack = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Astro",
  ],
  product: ["SSR and SEO", "Accessibility"],
  data: ["TanStack Query", "Zustand", "Zod", "React Hook Form", "Prisma", "Drizzle ORM"],
  testing: ["Vitest", "Playwright", "React Testing Library", "Storybook"],
  ai: ["Claude Code", "Cursor", "ChatGPT", "Vercel AI SDK"],
};

export const resumeEducation = [
  "Bachelor's in Business Administration and Management, Universidad Siglo 21 (2017 - 2020)",
  "English: fluent · Spanish: native",
];

export const linkedinDraft = {
  headline:
    "Frontend Developer | React, Next.js, TypeScript | AI-powered product UIs | Remote",
  about:
    "I build product frontends in React, Next.js, and TypeScript, and lately most of it has been AI-powered: story creation from historical records, a conversational assistant with streaming chat, and image generation, all on a family history platform.\n\nAround those features I own the parts that have to be dependable: the shared login used across several brands and the mobile apps, and the checkout with Apple Pay, Google Pay, and PayPal. I work async with backend, mobile, and QA teams across time zones.\n\nI use Claude Code and Cursor every day. Based in Argentina, working remotely in English.",
};

export const githubProfileDraft = [
  "Frontend Developer building AI-powered product UIs with React, Next.js, and TypeScript.",
  "I care about product taste, maintainable code, and interfaces that feel intentional in production.",
];
