import {
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

export const BADGES = ["React", "Node.js", "MongoDB", "Express", "Socket.io", "DSA"];

export const SOCIALS = [
  {
    icon: FaGithub,
    full: "GitHub",
    href: "https://github.com/Guru54",
  },
  {
    icon: FaLinkedin,
    full: "LinkedIn",
    href: "YOUR_LINKEDIN",
  },
  {
    icon: SiLeetcode,
    full: "LeetCode",
    href: "YOUR_LEETCODE",
  },
  {
    icon: FaYoutube,
    full: "YouTube",
    href: "YOUR_YOUTUBE",
  },
];

export const CONTACT_LINKS = [
  { icon: FaEnvelope, label: "Email",    href: "mailto:gurudasbhardwaj455@gmail.com" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/gurudas-bhardwaj-5a428b277/" },
  { icon: FaGithub,   label: "GitHub",   href: "https://github.com/Guru54" },
];

export const STEPS = [
  { n: 1, title: "Understand",  body: "the problem deeply before writing a single line of code." },
  { n: 2, title: "Break",       body: "it into smaller, manageable components and sub-problems." },
  { n: 3, title: "Build",       body: "scalable, clean, and readable solutions step by step." },
  { n: 4, title: "Optimize",    body: "continuously — refactor, test, and improve iteratively." },
];

export const CODE_LINES = [
  { text: `const developer = {`,               color: "text-sky-400" },
  { text: `  name: "Gurudas Bhardwaj",`,       color: "text-emerald-400" },
  { text: `  role: "Full-Stack Dev",`,          color: "text-emerald-400" },
  { text: `  stack: ["React","Node","Mongo"],`, color: "text-amber-400" },
  { text: `  location: "India 🇮🇳",`,            color: "text-emerald-400" },
  { text: `  openTo: "Internships",`,           color: "text-pink-400" },
  { text: `  status: "Building cool stuff",`,   color: "text-emerald-400" },
  { text: `};`,                                 color: "text-sky-400" },
  { text: ``,                                   color: "" },
  { text: `function hire(dev) {`,               color: "text-purple-400" },
  { text: `  return dev.passion`,               color: "text-slate-300" },
  { text: `    + dev.consistency`,              color: "text-slate-300" },
  { text: `    + dev.curiosity;`,               color: "text-slate-300" },
  { text: `}`,                                  color: "text-purple-400" },
  { text: ``,                                   color: "" },
  { text: `// Output → 🚀 Great Developer`,    color: "text-slate-500 italic" },
];