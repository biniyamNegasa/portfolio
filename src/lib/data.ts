import { User, Code2, Trophy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiCodeforces, SiLeetcode } from "react-icons/si";
import { Atcoder } from "@/components/Atcoder";

export const sections = [
  { id: "introduction", label: "Introduction", icon: User },
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "extras", label: "Competitive Programming", icon: Trophy },
];

export const socialLinks = [
  { icon: FaGithub, href: "https://github.com/biniyamNegasa", label: "GitHub" },
  {
    icon: FaLinkedin,
    href: "https://linkedin.com/in/biniyamnegasa",
    label: "LinkedIn",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/biniyamnegasa",
    label: "Twitter",
  },
  {
    icon: FaTelegram,
    href: "https://t.me/biniyamnegasa",
    label: "Telegram",
  },
  { icon: Mail, href: "mailto:biniyamnegasa17@gmail.com", label: "Email" },
];

export const projects = [
  {
    title: "OdinBook",
    description:
      "A Facebook-inspired social media app built with Ruby on Rails. Features user authentication, following, posting, and a personalized feed.",
    tech: ["Ruby on Rails", "Hotwire", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/biniyamNegasa/odin-odinbook",
    demo: "https://odinbook.koyeb.app/",
    image: "/odinbook.png",
  },
  {
    title: "Odin Where's Waldo",
    description:
      "A modern, responsive web app for playing 'Where's Waldo'. Users search for hidden characters in large images, get instant feedback, and compete on leaderboards. Features a React frontend and a Ruby backend.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Ruby on Rails", "vite"],
    github: "https://github.com/biniyamNegasa/odin-where-s-waldo-frontend",
    demo: "https://odinwhereswaldo.netlify.app/",
    image: "/odin-where-s-waldo.png",
  },
  {
    title: "Bank Dashboard",
    description: "A responsive web app for managing bank accounts.",
    tech: [
      "Nextjs",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "JavaScript",
    ],
    github:
      "https://github.com/RealEskalate/a2sv-g5-project-phase-starter-project/tree/astu.web.g2.main/web/ASTU-web-group-2/banking-dashboard",
    demo: "",
    image: "/bank-dashboard.png",
  },
  {
    title: "Werewere",
    description:
      "A modern web application for chat and contact management, featuring real-time communication, user authentication, and a rich frontend experience.",
    tech: [
      "Ruby on Rails",
      "Vite",
      "JavaScript",
      "Inertia.js",
      "Docker",
      "Action Cable",
      "RSpec",
      "PostgreSQL",
    ],
    github: "https://github.com/biniyamNegasa/werewere",
    demo: "https://werewere.biniyam.tech",
    image: "/werewere.png",
  },
  {
    title: "Odin Memory Card",
    description:
      "A memory card game built with React and the AniList API, created as part of The Odin Project.",
    tech: ["React", "JavaScript", "CSS", "AniList API", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-memory-card",
    demo: "https://odin-memorycard-game.netlify.app/",
    image: "/odin-memory-card.png",
  },
  {
    title: "Odin Battleship",
    description:
      "A classic Battleship game built with JavaScript as part of The Odin Project.",
    tech: ["JavaScript", "HTML", "CSS", "Webpack"],
    github: "https://github.com/biniyamNegasa/odin-battleship",
    demo: "https://biniyamnegasa.github.io/odin-battleship/",
    image: "/odin-battleship.png",
  },
  {
    title: "Odin Weather App",
    description:
      "A weather app that displays current conditions using the Visual Crossing API, built with JavaScript, HTML, and CSS.",
    tech: ["JavaScript", "HTML", "CSS", "Visual Crossing API"],
    github: "https://github.com/biniyamNegasa/odin-weather-app",
    demo: "https://biniyamnegasa.github.io/odin-weather-app/",
    image: "/odin-weather-app.png",
  },
  {
    title: "Odin CV Application",
    description:
      "A simple web app to create and display your CV, built as part of The Odin Project.",
    tech: ["React", "JavaScript", "CSS", "Vite"],
    github: "https://github.com/biniyamNegasa/odin-cv-application",
    demo: "https://odincvgen.netlify.app/",
    image: "/odincvgen.png",
  },
  {
    title: "Odin Homepage",
    description:
      "A single-page website built with HTML and CSS, created as part of The Odin Project.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/biniyamNegasa/odin-homepage",
    demo: "https://biniyamnegasa.github.io/odin-homepage/",
    image: "/odin-homepage.png",
  },
  {
    title: "Odin Chess",
    description:
      "A terminal-based chess game for two players, built with Ruby.",
    tech: ["Ruby"],
    github: "https://github.com/biniyamNegasa/odin-chess",
    demo: "",
    image: "/odin-chess.png",
  },
  {
    title: "Odin Connect Four",
    description:
      "A terminal-based Connect Four game for two players, built with Ruby.",
    tech: ["Ruby"],
    github: "https://github.com/biniyamNegasa/odin-connect_four",
    demo: "",
    image: "/odin-connect-four.png",
  },
];

export const achievements = [
  {
    icon: SiLeetcode,
    platform: "LeetCode",
    rank: "Knight",
    stats: process.env.NEXT_PUBLIC_LEETCODE_STATS || "1851",
    url: "https://leetcode.com/u/biniyamnegasa17/",
  },
  {
    icon: SiCodeforces,
    platform: "Codeforces",
    rank: "Specialist",
    stats: process.env.NEXT_PUBLIC_CODEFORCES_STATS || "1554",
    url: "https://codeforces.com/profile/biniyamnegasa",
  },
  {
    icon: Atcoder,
    platform: "AtCoder",
    rank: "Green",
    stats: process.env.NEXT_PUBLIC_ATCODER_STATS || "1116",
    url: "https://atcoder.jp/users/biniyam",
  },
];
