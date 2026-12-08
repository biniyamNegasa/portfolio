import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiCodeforces, SiLeetcode } from "react-icons/si";
import { Mail } from "lucide-react";
import { Atcoder } from "@/components/Atcoder";

export type ProjectCategory =
  | "Graphics & AI"
  | "Full-Stack"
  | "Web & Interactive"
  | "CLI & Ruby";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  year: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  image: string;
}

export const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/biniyamNegasa",
    label: "GitHub",
    handle: "@biniyamNegasa",
  },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/biniyamnegasa",
    label: "LinkedIn",
    handle: "biniyamnegasa",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/biniyamnegasa",
    label: "X (Twitter)",
    handle: "@biniyamnegasa",
  },
  {
    icon: FaTelegram,
    href: "https://t.me/biniyamnegasa",
    label: "Telegram",
    handle: "@biniyamnegasa",
  },
  {
    icon: Mail,
    href: "mailto:biniyamnegasa17@gmail.com",
    label: "Email",
    handle: "biniyamnegasa17@gmail.com",
  },
];

export const projects: Project[] = [
  {
    id: "bereha",
    title: "Bereha",
    subtitle: "በረሃ",
    year: "2026",
    category: "Graphics & AI",
    featured: true,
    description:
      "Interactive WebGL2 desert expanse where living winds sculpt fine dry sand across dunes beneath natural sunlight and crescent moonlight. Features mass-conserving heightfield sand physics, a 3D Danakil salt-caravan story mode, autonomous desert life, and a procedural Web Audio wind soundscape.",
    tech: [
      "Next.js",
      "TypeScript",
      "WebGL2 / GLSL",
      "Three.js",
      "Web Audio API",
    ],
    github: "",
    demo: "https://bereha.biniyamnegasa.com/",
    image: "/bereha.jpg",
  },
  {
    id: "seleda",
    title: "Seleda",
    subtitle: "ሰሌዳ",
    year: "2026",
    category: "Web & Interactive",
    featured: true,
    description:
      "Local-first infinite spatial thinking board where matte paper notes glide with paper-in-air physics and magnetically snap into organic clusters. Supports Markdown, Mermaid diagrams, Polaroid image cards in IndexedDB, cross-board spotlight search, procedural Web Audio foley, and offline PWA support.",
    tech: ["React 19", "TypeScript", "Farm.js", "IndexedDB", "Web Audio API", "PWA"],
    github: "https://github.com/biniyamNegasa/seleda",
    demo: "https://seleda.biniyamnegasa.com/",
    image: "/seleda.png",
  },
  {
    id: "qusaqus",
    title: "Qusaqus",
    subtitle: "ቁሳቁስ",
    year: "2026",
    category: "Web & Interactive",
    featured: true,
    description:
      "Bilingual editorial monograph documenting nine traditional Ethiopian handmade objects — how they are crafted, how they work, and how they are used — in Amharic and English, complete with custom vector art, material filtering, and a searchable craft glossary.",
    tech: ["Astro", "TypeScript", "CSS", "i18n", "SVG"],
    github: "",
    demo: "https://qusaqus.biniyamnegasa.com/",
    image: "/qusaqus.png",
  },
  {
    id: "photo-translate",
    title: "Photo Translate",
    year: "2026",
    category: "Graphics & AI",
    featured: true,
    description:
      "Open-source manga, comic, and photo translation workbench that replaces text while leaving non-text artwork bit-for-bit intact. Combines ONNX bubble detection, quantized manga-ocr and RapidOCR, LaMa inpainting, pluggable translation APIs, and a zoomable React 19 proofing desk.",
    tech: ["Python", "TypeScript", "React 19", "ONNX", "LaMa", "Farm.js"],
    github: "https://github.com/biniyamNegasa/photo-translate",
    demo: "",
    image: "",
  },
  {
    id: "werewere",
    title: "Werewere",
    year: "2025",
    category: "Full-Stack",
    description:
      "Real-time chat and contact management application built with Ruby on Rails, Inertia.js, and Action Cable, pairing live WebSocket messaging with a fast single-page frontend and PostgreSQL persistence.",
    tech: [
      "Ruby on Rails",
      "Inertia.js",
      "Action Cable",
      "PostgreSQL",
      "Vite",
      "Docker",
      "RSpec",
    ],
    github: "https://github.com/biniyamNegasa/werewere",
    demo: "https://werewere.biniyamnegasa.com/",
    image: "/werewere.png",
  },
  {
    id: "odinbook",
    title: "OdinBook",
    year: "2025",
    category: "Full-Stack",
    description:
      "Full-stack social platform built with Ruby on Rails and Hotwire. Supports authentication, following graphs, posts, comments, likes, and a personalized activity feed.",
    tech: ["Ruby on Rails", "Hotwire", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/biniyamNegasa/odin-odinbook",
    demo: "https://odinbook.koyeb.app/",
    image: "/odinbook.png",
  },
  {
    id: "odin-wheres-waldo",
    title: "Odin Where’s Waldo",
    year: "2025",
    category: "Full-Stack",
    description:
      "Interactive photo-tagging game where players hunt for hidden characters in dense illustrations with instant hit validation and timed leaderboards, backed by a Ruby on Rails API and React frontend.",
    tech: ["React", "Ruby on Rails", "Tailwind CSS", "JavaScript", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-where-s-waldo-frontend",
    demo: "https://odinwhereswaldo.netlify.app/",
    image: "/odin-where-s-waldo.png",
  },
  {
    id: "bank-dashboard",
    title: "Bank Dashboard",
    year: "2025",
    category: "Full-Stack",
    description:
      "Responsive banking dashboard for inspecting accounts, transactions, cards, and balances with predictable client state management.",
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"],
    github:
      "https://github.com/RealEskalate/a2sv-g5-project-phase-starter-project/tree/astu.web.g2.main/web/ASTU-web-group-2/banking-dashboard",
    demo: "",
    image: "/bank-dashboard.png",
  },
  {
    id: "odin-memory-card",
    title: "Odin Memory Card",
    year: "2025",
    category: "Web & Interactive",
    description:
      "Fast-paced memory card game powered by the AniList GraphQL API, built with React and Vite as part of The Odin Project.",
    tech: ["React", "JavaScript", "CSS", "AniList API", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-memory-card",
    demo: "https://odin-memorycard-game.netlify.app/",
    image: "/odin-memory-card.png",
  },
  {
    id: "odin-chess",
    title: "Odin Chess",
    year: "2025",
    category: "CLI & Ruby",
    description:
      "Full two-player terminal chess engine in Ruby with move validation, check/checkmate detection, and game serialization.",
    tech: ["Ruby"],
    github: "https://github.com/biniyamNegasa/odin-chess",
    demo: "",
    image: "/odin-chess.png",
  },
];

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Graphics & AI",
  "Full-Stack",
  "Web & Interactive",
  "CLI & Ruby",
];

export const achievements = [
  {
    icon: SiLeetcode,
    platform: "LeetCode",
    rank: "Knight",
    handle: "biniyamnegasa",
    stats: process.env.NEXT_PUBLIC_LEETCODE_STATS || "1851",
    url: "https://leetcode.com/u/biniyamnegasa/",
  },
  {
    icon: SiCodeforces,
    platform: "Codeforces",
    rank: "Specialist",
    handle: "biniyamnegasa",
    stats: process.env.NEXT_PUBLIC_CODEFORCES_STATS || "1554",
    url: "https://codeforces.com/profile/biniyamnegasa",
  },
  {
    icon: Atcoder,
    platform: "AtCoder",
    rank: "Green",
    handle: "biniyam",
    stats: process.env.NEXT_PUBLIC_ATCODER_STATS || "1116",
    url: "https://atcoder.jp/users/biniyam",
  },
];
