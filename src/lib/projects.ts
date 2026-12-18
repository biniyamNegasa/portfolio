export type ProjectCategory =
  | "Full-Stack"
  | "AI & Graphics"
  | "Web & Interactive"
  | "CLI & Ruby";

export type ProjectPreview =
  | { kind: "image"; src: string; alt: string }
  | { kind: "diagram"; id: "photo-translate"; alt: string };

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  year: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  tech: readonly string[];
  github?: string;
  demo?: string;
  preview: ProjectPreview;
}

export const projects: readonly Project[] = [
  {
    id: "photo-translate",
    title: "Photo Translate",
    year: "2026",
    category: "AI & Graphics",
    featured: true,
    description:
      "Translate manga, comics, and photos while keeping every non-text pixel bit-for-bit untouched. Chains ONNX speech-bubble detection, quantized manga-ocr and RapidOCR, full-resolution LaMa inpainting, HarfBuzz multi-script typesetting, and an 800% zoomable before-and-after proofing desk in React 19 and FastAPI.",
    tech: ["Python", "FastAPI", "TypeScript", "React 19", "ONNX", "LaMa"],
    github: "https://github.com/biniyamNegasa/photo-translate",
    preview: {
      kind: "diagram",
      id: "photo-translate",
      alt: "Photo Translate pipeline diagram from ONNX detection and OCR through LaMa inpainting to HarfBuzz typesetting",
    },
  },
  {
    id: "seleda",
    title: "Seleda",
    subtitle: "ሰሌዳ",
    year: "2026",
    category: "Web & Interactive",
    featured: true,
    description:
      "Toss matte paper notes across an infinite desk and watch them glide, snap into magnetic clusters, and pull toward pinned color anchors. Runs local-first in IndexedDB with Markdown, Mermaid diagrams, freehand ink, Polaroid photo cards, cross-board spotlight search, and procedural paper-and-pin Web Audio foley.",
    tech: [
      "React 19",
      "TypeScript",
      "Farm.js",
      "IndexedDB",
      "Web Audio API",
      "PWA",
    ],
    github: "https://github.com/biniyamNegasa/seleda",
    demo: "https://seleda.biniyamnegasa.com/",
    preview: {
      kind: "image",
      src: "/seleda.webp",
      alt: "Seleda spatial desk with tactile matte paper notes, magnetic clusters, and floating toolbar",
    },
  },
  {
    id: "werewere",
    title: "Werewere",
    year: "2025",
    category: "Full-Stack",
    featured: true,
    description:
      "Real-time chat and contact manager with live presence, read receipts, and instant WebSocket delivery. Built on Ruby on Rails 8, Inertia.js, Action Cable, and PostgreSQL so server-driven architecture feels like a single-page app.",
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
    preview: {
      kind: "image",
      src: "/werewere.png",
      alt: "Werewere real-time chat and contact management interface",
    },
  },
  {
    id: "bereha",
    title: "Bereha",
    subtitle: "በረሃ",
    year: "2026",
    category: "AI & Graphics",
    featured: true,
    description:
      "Drag across living dunes to sweep wind gusts, carve ripples, and shift the sun from golden hour to crescent moonlight. Built on mass-conserving WebGL2 heightfield sand physics with five desert presets, a five-chapter Danakil salt-caravan story mode, autonomous wildlife, and procedural Web Audio wind.",
    tech: [
      "Next.js",
      "TypeScript",
      "WebGL2 / GLSL",
      "Three.js",
      "Web Audio API",
    ],
    demo: "https://bereha.biniyamnegasa.com/",
    preview: {
      kind: "image",
      src: "/bereha.webp",
      alt: "Bereha WebGL2 desert dunes at golden hour with wind and story controls",
    },
  },
  {
    id: "qusaqus",
    title: "Qusaqus",
    subtitle: "ቁሳቁስ",
    year: "2026",
    category: "Web & Interactive",
    description:
      "Hover to take apart a clay jebena, trace a coiled-grass mesob step by step, and read the physics behind nine traditional Ethiopian handmade objects. Bilingual in Amharic and English with custom isometric vector diagrams, material filtering across clay, grass, cotton, wood, and leather, and a searchable craft glossary.",
    tech: ["Astro", "TypeScript", "CSS", "i18n", "SVG"],
    demo: "https://qusaqus.biniyamnegasa.com/",
    preview: {
      kind: "image",
      src: "/qusaqus.webp",
      alt: "Qusaqus bilingual monograph showing the isometric woven Mesob illustration and craft guide",
    },
  },
  {
    id: "odinbook",
    title: "OdinBook",
    year: "2025",
    category: "Full-Stack",
    description:
      "Full-stack social network built with Ruby on Rails and Hotwire. Handles user authentication, follow graphs, posts, comments, likes, and a personalized feed without a separate frontend SPA.",
    tech: ["Ruby on Rails", "Hotwire", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/biniyamNegasa/odin-odinbook",
    demo: "https://odinbook.koyeb.app/",
    preview: {
      kind: "image",
      src: "/odinbook.png",
      alt: "OdinBook social activity feed interface",
    },
  },
  {
    id: "odin-wheres-waldo",
    title: "Odin Where’s Waldo",
    year: "2025",
    category: "Full-Stack",
    description:
      "Race the clock across five crowded illustrated scenes to spot Waldo, Wenda, Wizard, and Odlaw. Click coordinates validate server-side on a Ruby on Rails API with instant hit feedback and timed leaderboards.",
    tech: ["React", "Ruby on Rails", "Tailwind CSS", "JavaScript", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-where-s-waldo-frontend",
    demo: "https://odinwhereswaldo.netlify.app/",
    preview: {
      kind: "image",
      src: "/odin-where-s-waldo.webp",
      alt: "Odin Where's Waldo puzzle selector with five themed scenes",
    },
  },
  {
    id: "bank-dashboard",
    title: "Bank Dashboard",
    year: "2025",
    category: "Full-Stack",
    description:
      "Responsive banking dashboard built with a seven-developer team at Eskalate for tracking accounts, credit cards, transactions, and spending breakdowns with Next.js, RTK Query, Jest, and Cypress.",
    tech: ["Next.js", "TypeScript", "RTK Query", "Tailwind CSS", "Jest", "Cypress"],
    github:
      "https://github.com/RealEskalate/a2sv-g5-project-phase-starter-project/tree/astu.web.g2.main/web/ASTU-web-group-2/banking-dashboard",
    preview: {
      kind: "image",
      src: "/bank-dashboard.webp",
      alt: "Bank Dashboard desktop and mobile accounts and card expense views",
    },
  },
  {
    id: "odin-memory-card",
    title: "Odin Memory Card",
    year: "2025",
    category: "Web & Interactive",
    description:
      "Click through 20 Frieren character cards fetched live from the AniList GraphQL API without picking the same card twice as the grid reshuffles after every turn.",
    tech: ["React", "JavaScript", "CSS", "AniList API", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-memory-card",
    demo: "https://odin-memorycard-game.netlify.app/",
    preview: {
      kind: "image",
      src: "/odin-memory-card.webp",
      alt: "Odin Memory Card game grid featuring Frieren characters from AniList",
    },
  },
  {
    id: "odin-chess",
    title: "Odin Chess",
    year: "2025",
    category: "CLI & Ruby",
    description:
      "Two-player terminal chess engine in Ruby with full legal move validation, check and checkmate detection, and save-and-resume game serialization.",
    tech: ["Ruby"],
    github: "https://github.com/biniyamNegasa/odin-chess",
    preview: {
      kind: "image",
      src: "/odin-chess.png",
      alt: "Odin Chess terminal board rendered in Ruby",
    },
  },
];

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "AI & Graphics",
  "Web & Interactive",
  "CLI & Ruby",
];

export function isProjectCategory(value: string): value is ProjectCategory {
  return (
    value === "Full-Stack" ||
    value === "AI & Graphics" ||
    value === "Web & Interactive" ||
    value === "CLI & Ruby"
  );
}
