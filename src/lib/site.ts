import { FaGithub, FaLinkedin, FaTelegram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiCodeforces, SiLeetcode } from "react-icons/si";
import { Mail } from "lucide-react";
import { Atcoder } from "@/components/Atcoder";

export const SITE_URL = "https://biniyamnegasa.com";
export const SITE_NAME = "Biniyam Negasa";
export const SITE_TITLE = "Biniyam Negasa — Software Engineer & Computer Scientist";
export const SITE_DESCRIPTION =
  "Full-stack software engineer, web developer, and computer scientist building production web applications, AI tooling, and interactive software.";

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
] as const;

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
] as const;
