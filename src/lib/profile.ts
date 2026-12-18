export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  summary: string;
  highlights: readonly string[];
  stack: readonly string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  institutionUrl: string;
  period: string;
  location: string;
  detail: string;
}

export interface HonorItem {
  title: string;
  subtitle: string;
  period: string;
  detail: string;
}

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

export const experience: readonly ExperienceItem[] = [
  {
    id: "revelo-afterquery",
    role: "AI Software Engineer & Code Evaluator (Contract)",
    company: "Revelo & AfterQuery",
    period: "02/2026 – 09/2026",
    location: "Remote",
    summary:
      "Evaluated AI coding agents on real production GitHub issues across 20+ open-source Python repositories and authored technical code and reasoning benchmarks.",
    highlights: [
      "Reproduced pre-fix issues and audited agent-generated patches against merged pull requests and test suites across repositories including fastapi-events, kafka-python, mcp-atlassian, MONAI, pylint, and pypdf.",
      "Authored and verified technical AI training tasks covering code correctness, edge cases, and multi-step engineering reasoning at AfterQuery.",
    ],
    stack: ["Python", "pytest", "Git", "Code Review", "AI Evaluation"],
  },
  {
    id: "afridev",
    role: "Software Engineer",
    company: "Afridev",
    companyUrl: "https://www.linkedin.com/company/afrideve/",
    period: "10/2025 – 02/2026",
    location: "Adama, Ethiopia",
    summary:
      "Owned full-stack features end to end across three production AI document-automation repositories (Wequity / Nora Legal) used by law firms and legal teams.",
    highlights: [
      "Built a context-aware legal document anonymization pipeline with semantic/category filtering, custom terms, selective exclusions, and validation checks.",
      "Shipped TipTap smart-drafting clause and variable editors, DOCX export with AI-resolved values, async parallel guideline processing, and questionnaire auto-fill flows.",
    ],
    stack: [
      "TypeScript",
      "React",
      "TipTap",
      "shadcn/ui",
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
    ],
  },
  {
    id: "a2sv",
    role: "Web Development Lead",
    company: "Africa to Silicon Valley (A2SV)",
    companyUrl: "https://a2sv.org/",
    period: "10/2024 – 09/2025",
    location: "Adama, Ethiopia",
    summary:
      "Led a four-developer web team building the HakimHub healthcare platform and shipped core tooling on the A2SV student portal.",
    highlights: [
      "Coordinated Next.js, TypeScript, and RTK Query delivery across backend and mobile teams while enforcing code quality through sprint peer reviews.",
      "Merged 13 PRs on the A2SV student portal covering session authentication, attendance and problem-solving heatmaps, contest tables, progress stats, and GitHub Actions CI.",
    ],
    stack: ["Next.js", "TypeScript", "RTK Query", "Tailwind CSS", "GitHub Actions"],
  },
  {
    id: "eskalate",
    role: "Software Engineer Intern",
    company: "Eskalate",
    companyUrl: "https://www.eskalate.io/",
    period: "07/2024 – 09/2024",
    location: "Adama, Ethiopia",
    summary:
      "Built a responsive banking dashboard in a seven-developer team with typed client state and automated regression testing.",
    highlights: [
      "Implemented accounts, cards, and transaction interfaces backed by REST APIs using Next.js, TypeScript, RTK Query, and Tailwind CSS.",
      "Added unit and end-to-end regression coverage with Jest and Cypress alongside regular team code reviews.",
    ],
    stack: ["Next.js", "TypeScript", "RTK Query", "Tailwind CSS", "Jest", "Cypress"],
  },
];

export const capstone = {
  title: "CyberTrace Scan",
  subtitle: "Senior Capstone Project · 03/2026 – 05/2026",
  summary:
    "Full-stack AI-orchestrated vulnerability scanning platform built in a six-person team using TypeScript/React, Python/FastAPI, PLpgSQL, and Docker. Authored 7 PRs covering backend AI analysis, Gemini-to-DeepSeek migration, domain verification, and PDF report export.",
  stack: ["TypeScript", "React", "Python", "FastAPI", "PLpgSQL", "Docker"],
} as const;

export const education: readonly EducationItem[] = [
  {
    degree: "BSc in Computer Science and Engineering",
    institution: "Adama Science and Technology University",
    institutionUrl: "https://www.astu.edu.et/",
    period: "05/2022 – 06/2026",
    location: "Adama, Ethiopia",
    detail:
      "CGPA 3.88 / 4.0 · Distributed Systems, Operating Systems, Database Systems, Algorithms & Data Structures, AI, Machine Learning, Computer Networks, Web Programming.",
  },
  {
    degree: "Data Structures and Algorithms Program",
    institution: "Africa to Silicon Valley (A2SV)",
    institutionUrl: "https://a2sv.org/",
    period: "12/2023 – 12/2024",
    location: "Adama, Ethiopia",
    detail:
      "Intensive algorithmic problem solving, timed contests, and collaborative software engineering.",
  },
];

export const honors: readonly HonorItem[] = [
  {
    title: "4th Place, 2025 ICPC Ethiopian CPC",
    subtitle: "5th Place in 2024 (9/15 problems) · 2x ACPC Qualifier",
    period: "2024 – 2025",
    detail:
      "Placed top five nationally two years running, qualifying twice for the Africa and Arab Collegiate Programming Contest (ACPC).",
  },
  {
    title: "1st Place A2SVian of the Year",
    subtitle: "ASTU 2023/2024 · 1,300+ Algorithmic Problems Solved",
    period: "2024 – 2025",
    detail:
      "Recognized for top contest performance and consistency across LeetCode, Codeforces, and A2SV weekly evaluations.",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    label: "Frontend & Web",
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Astro",
      "Vite",
      "RTK Query",
      "Tailwind CSS",
      "TipTap",
    ],
  },
  {
    label: "Backend & Data",
    items: [
      "Python",
      "FastAPI",
      "Ruby on Rails",
      "PostgreSQL",
      "Supabase",
      "SQL / PLpgSQL",
      "Inertia.js",
      "Action Cable",
    ],
  },
  {
    label: "AI, Graphics & Systems",
    items: [
      "OpenAI / DeepSeek / Gemini APIs",
      "ONNX Runtime",
      "WebGL2 / GLSL",
      "Three.js",
      "IndexedDB / PWA",
      "Web Audio API",
    ],
  },
  {
    label: "Testing & Tooling",
    items: [
      "Jest",
      "Vitest",
      "Playwright",
      "Cypress",
      "pytest",
      "RSpec",
      "Docker",
      "GitHub Actions",
      "Linux",
    ],
  },
];
