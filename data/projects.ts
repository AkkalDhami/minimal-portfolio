import { GITHUB_URL } from "@/lib/constants";
export interface Technology {
  name: string;
}

export interface Project {
  slug: string;
  title: string;
  description?: string;
  technologies: Technology[];
  thumbnail: string;
  images: string[];
  liveUrl?: string;
  githubUrl: string;
  features: string[];
  status?: "completed" | "ongoing";
}

export const PROJECTS: Project[] = [
  {
    slug: "servercn",
    title: "Servercn",
    description:
      "Servercn is a component registry for building Node.js backends. Shadcn ecosystem for node.js backends. Open Source.",
    technologies: [
      { name: "Nextjs" },
      { name: "Nodejs" },
      { name: "Nestjs" },
      { name: "MongoDB" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Shadcn" }
    ],
    thumbnail: "/images/servercn.png",
    images: [
      "/images/servercn.png",
      "/images/servercn.png",
      "/images/servercn.png",
      "/images/servercn.png",
      "/images/servercn.png"
    ],
    liveUrl: "https://servercn.vercel.app",
    githubUrl: "https://github.com/akkaldhami/servercn",
    features: [
      "Built a component-first backend registry where features like auth, file upload, rate limiting, logging, and email are modular, reusable pieces you compose as your system grows.",
      "Developed a CLI-first workflow (`npx servercn-cli init`, then `add`) that sets up a project once and adds backend components through predictable commands.",
      "Designed architecture-aware components that adapt to MVC and feature-based project structures without forcing a framework.",
      "Shipped production-ready defaults with security-conscious implementations for JWT auth, password hashing, validation, error handling, and security headers.",
      "Added database-aware setup across MongoDB, PostgreSQL, and MySQL, with providers for Mongoose, Prisma, and Drizzle (including Neon).",
      "Documented every component with clear usage patterns and integration guidance, with a searchable docs site (⌘K) covering components, foundations, blueprints, providers, and schemas.",
      "Implemented dependency-safe installs that add packages only when needed and at the correct project scope, with non-destructive updates that never overwrite existing files silently."
    ]
  },
  {
    slug: "opennotes",
    title: "OpenNotes",
    description:
      "OpenNotes is a free, open-source platform for discovering, reading, downloading, and sharing educational notes. Students and educators can upload PDFs, build contributor profiles, and organize collections, while public browsing and downloads remain accessible without sign-up.",
    technologies: [
      { name: "Nextjs" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "shadcn/ui" },
      { name: "PostgreSQL" },
      { name: "Neon" },
      { name: "Drizzle ORM" },
      { name: "NextAuth" },
      { name: "Redis" },
      // { name: "ImageKit" },
      { name: "Zod" }
    ],
    thumbnail: "/assets/projects/op.png",
    images: [
      "/assets/projects/op.png",
      "/assets/projects/op2.png",
      "/assets/projects/op3.png",
      "/assets/projects/op4.png",
      "/assets/projects/op5.png",
      "/assets/projects/op6.png",
      "/assets/projects/op7.png",
      "/assets/projects/op8.png",
      "/assets/projects/op9.png",
      "/assets/projects/op10.png",
      "/assets/projects/op11.png",
      "/assets/projects/op12.png",
      "/assets/projects/op13.png",
      "/assets/projects/op14.png",
      "/assets/projects/op15.png"
    ],
    liveUrl: "https://opennotesbyme.vercel.app",
    githubUrl: `${GITHUB_URL}/opennotes`,
    features: [
      "Architected a relational data model using PostgreSQL and Drizzle ORM for notes, contributors, hierarchical collections, bookmarks, and engagement tracking.",
      "Implemented secure authentication with Google/GitHub OAuth, JWT-based sessions, Redis-backed session management, and multi-device session controls.",
      "Developed a PDF upload and processing pipeline with file validation, SHA-256 duplicate detection, cloud storage, and metadata extraction.",
      "Built public note discovery with search, filtering, pagination, PDF previews, and SEO-friendly URLs.",
      "Implemented nested public/private collections with ownership-based authorization, collection sharing, and QR code generation.",
      "Developed contributor profiles and ranking algorithms using aggregated engagement metrics, including downloads, views, and bookmarks.",
      "Implemented content moderation, reporting, role-based access control, and privacy-conscious analytics."
    ]
  },
  {
    slug: "nepui",
    title: "nepui",
    description:
      "nepui is a CSS-first design system and component library written in plain CSS. Every component ships in two flavours: a React version built on Base UI and a framework-free HTML version, so it works with or without Tailwind. It's accessible by default, needs no build step, and comes with its own CLI for adding components to a project.",
    technologies: [
      { name: "Nextjs" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "CSS" },
      { name: "HTML" },
      { name: "npm" },
      { name: "Base UI" },
      { name: "Fumadocs" }
    ],
    thumbnail: "/assets/projects/np.png",
    images: [
      "/assets/projects/np.png",
      "/assets/projects/np2.png",
      "/assets/projects/np3.png",
      "/assets/projects/np4.png",
      "/assets/projects/np5.png",
      "/assets/projects/np6.png",
      "/assets/projects/np7.png"
    ],
    liveUrl: "https://nepui.vercel.app",
    githubUrl: `${GITHUB_URL}/nepui`,
    features: [
      "Designed a CSS-first design system where each component is a plain class in HTML or a React component, with no Tailwind inside and nothing to compile.",
      "Built and published a custom CLI to npm (`nepui`) so developers can set up the library and add components to their projects from the terminal.",
      "Built dual-flavour components: React versions on top of Base UI primitives and framework-agnostic HTML versions that share the same styles.",
      "Developed a wide component set, including buttons, button groups, badges, alerts, dialogs, sheets, drawers, popovers, context menus, and dropdown menus.",
      "Implemented form and input components such as password-strength validation, sliders, rating, quantity and select fields, and drag-and-drop file uploads with progress, success, and error states.",
      "Created feedback and display components, including toasts (success, info, warning, error, action, and promise), timelines, chat conversations, attachments, and pricing cards.",
      "Made components accessible and keyboard-friendly, with light and dark theme support and a searchable docs site (Ctrl+K) with live previews."
    ]
  },
  {
    slug: "shadcn-ui-starter",
    title: "shadcn/ui starter",
    description:
      "A production-ready shadcn/ui and fumadocs starter for building documentation sites and shadcn-compatible component registries. It combines polished docs, accessible components, and a registry that works with the shadcn CLI in one focused template.",
    technologies: [
      { name: "Nextjs" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Shadcn/ui" },
      { name: "Fumadocs" },
      { name: "Base UI" }
    ],
    thumbnail: "/assets/projects/ss.png",
    images: [
      "/assets/projects/ss.png",
      "/assets/projects/ss2.png",
      "/assets/projects/ss3.png",
      "/assets/projects/ss4.png",
      "/assets/projects/ss5.png",
      "/assets/projects/ss6.png"
    ],
    liveUrl: "https://shadcnui-starter.vercel.app",
    githubUrl: `${GITHUB_URL}/shadcn-ui-starter`,
    features: [
      "Built a production-ready documentation site with fumadocs, including sidebar navigation, table of contents, and a searchable docs experience (Ctrl+K).",
      "Created a shadcn-compatible component registry so components can be installed directly with the shadcn CLI.",
      "Developed accessible, reusable UI components with live documentation pages and usage examples.",
      "Added installation guides and a 'Copy Page' feature to make the docs easy to reuse in AI tools and workflows.",
      "Optimized SEO with structured metadata, Open Graph and Twitter images, and canonical URLs.",
      "Designed a clean, responsive layout using Tailwind CSS and shadcn/ui primitives."
    ]
  }

  // {
  //   slug: "discord-clone",
  //   title: "Discord Clone",
  //   status: "ongoing",
  //   description:
  //     "A real-time Discord-inspired chat application with servers, channels, and instant messaging powered by Socket.io and a scalable backend architecture.",

  //   technologies: [
  //     { name: "Nextjs" },
  //     { name: "MongoDB" },
  //     { name: "Redis" },
  //     { name: "TypeScript" },
  //     { name: "Socket.io" },
  //     { name: "Tailwind CSS" },
  //     { name: "Shadcn" }
  //   ],

  //   thumbnail: "/assets/projects/discord6.png",

  //   images: [
  //     "/assets/projects/discord6.png",
  //     "/assets/projects/discord1.png",
  //     "/assets/projects/discord2.png",
  //     "/assets/projects/discord3.png",
  //     "/assets/projects/discord4.png",
  //     "/assets/projects/discord5.png"
  //   ],

  //   liveUrl: "https://discordbyakkal.vercel.app",
  //   githubUrl: `${GITHUB_URL}/discord-clone`,

  //   features: [
  //     "Real-time Messaging with Socket.io",
  //     "Server & Channel System",
  //     "Typing Indicators",
  //     "Online/Offline Presence",
  //     "Unread Message Tracking",
  //     "Optimistic UI Updates",
  //     "Scalable Backend Architecture",
  //     "Responsive Discord-like UI",
  //     "Authentication & User Sessions"
  //   ]
  // }
];
