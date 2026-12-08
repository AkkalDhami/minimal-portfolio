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
      "Component-First Backend",
      "CLI-First Workflow",
      "Architecture-Aware",
      "Production-Ready by Default",
      "Database-Aware Setup",
      "Transparent & Documented",
      "Dependency-Safe Installs"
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
    thumbnail: "/assets/projects/op1.png",
    images: [
      "/assets/projects/op1.png",
      "/assets/projects/op2.png",
      "/assets/projects/op3.png",
      "/assets/projects/op4.png",
      "/assets/projects/op5.png",
      "/assets/projects/op6.png",
      "/assets/projects/op7.png",
      "/assets/projects/op8.png",
      "/assets/projects/op9.png",
      "/assets/projects/op10.png"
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
    slug: "discord-clone",
    title: "Discord Clone",
    status: "ongoing",
    description:
      "A real-time Discord-inspired chat application with servers, channels, and instant messaging powered by Socket.io and a scalable backend architecture.",

    technologies: [
      { name: "Nextjs" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "TypeScript" },
      { name: "Socket.io" },
      { name: "Tailwind CSS" },
      { name: "Shadcn" }
    ],

    thumbnail: "/assets/projects/discord6.png",

    images: [
      "/assets/projects/discord6.png",
      "/assets/projects/discord1.png",
      "/assets/projects/discord2.png",
      "/assets/projects/discord3.png",
      "/assets/projects/discord4.png",
      "/assets/projects/discord5.png"
    ],

    liveUrl: "https://discordbyakkal.vercel.app",
    githubUrl: `${GITHUB_URL}/discord-clone`,

    features: [
      "Real-time Messaging with Socket.io",
      "Server & Channel System",
      "Typing Indicators",
      "Online/Offline Presence",
      "Unread Message Tracking",
      "Optimistic UI Updates",
      "Scalable Backend Architecture",
      "Responsive Discord-like UI",
      "Authentication & User Sessions"
    ]
  }
];
