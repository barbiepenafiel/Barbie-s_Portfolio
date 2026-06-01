import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Image,
  LayoutGrid,
  Globe,
  PenTool,
  Layers,
  Share2,
  Smartphone,
  Mail,
  Users,
  Code,
  Briefcase,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  live: string;
  repo: string;
};

export type Skill = {
  name: string;
  level: number;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  feedback: string;
  rating: number;
  avatar: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const profile = {
  name: "Barbie Penafiel",
  headline: "IT Student | Web Designer | Creative Developer",
  email: "barbiepenafiel2019@gmail.com",
  image:
    "https://drive.google.com/uc?export=view&id=1bUqPBZqtDGDLxuXlF3Wjnmo7PWInJLDP",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const skillBadges = [
  "Next.js",
  "Tailwind CSS",
  "JavaScript",
  "HTML",
  "CSS",
  "Figma",
  "Canva",
  "Photoshop",
];

export const services: Service[] = [
  {
    title: "Brochure Design",
    description: "Print-ready layouts that tell a clear brand story in seconds.",
    icon: BookOpen,
  },
  {
    title: "Poster Design",
    description: "Bold typography and visuals that stand out on any wall.",
    icon: Image,
  },
  {
    title: "Web Design",
    description: "Modern UI systems with strong hierarchy and rhythm.",
    icon: LayoutGrid,
  },
  {
    title: "Portfolio Websites",
    description: "Clean, fast personal sites built to convert and impress.",
    icon: Globe,
  },
  {
    title: "UI/UX Design",
    description: "Intuitive user flows, wireframes, and clickable prototypes.",
    icon: PenTool,
  },
  {
    title: "Branding Materials",
    description: "Logos, style guides, and consistent visual systems.",
    icon: Layers,
  },
  {
    title: "Social Media Graphics",
    description: "Campaign-ready assets that feel cohesive and polished.",
    icon: Share2,
  },
  {
    title: "App Interface Design",
    description: "Mobile-first interfaces with thoughtful interaction design.",
    icon: Smartphone,
  },
];

export const projects: Project[] = [
  {
    title: "Campedals App",
    category: "App",
    description:
      "Campaign visuals for the Campedals bike-sharing system, including poster and brochure designs.",
    tech: ["Photoshop", "Canva", "Figma"],
    image: "/projects/campedals.png",
    live: "https://campedals-promotionalwebsite.vercel.app/promotional.html",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Web Design (ZARA Redesign)",
    category: "Web Design",
    description: "Figma redesign concept focused on premium fashion ecommerce.",
    tech: ["Figma", "UI/UX", "Prototyping"],
    image: "/projects/web-design.png",
    live: "https://www.figma.com/design/ns3cav3diTdjNUk7ZNrXxk/HCIM-ZARA-REDESIGN?node-id=0-1&t=tmj3eLXdKrsmF4Bh-1",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Dusty Saddle Publishing",
    category: "Web Design",
    description: "Western publishing house website showcasing books and trailers with elegant UI design.",
    tech: ["Next.js", "Tailwind CSS", "UI/UX Design"],
    image: "/projects/DSP.png",
    live: "https://dusty-saddle-publishing.vercel.app/",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "CipherSphere",
    category: "Web App",
    description: "Secure encryption platform with multiple cipher algorithms and QR code generation.",
    tech: ["Next.js", "React", "TypeScript", "Encryption"],
    image: "/projects/ciphersphere.jpg",
    live: "https://cipher-sphere.vercel.app/",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Invoice Automation",
    category: "Web App",
    description: "Invoice management dashboard with automated creation, tracking, and Google Sheets/Excel export.",
    tech: ["React", "TypeScript", "Dashboard", "Automation"],
    image: "/projects/invoice-automation.jpg",
    live: "https://invoice-ten-lime.vercel.app/?view=dashboard",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Budget Tracker",
    category: "Web App",
    description: "Personal finance management app with income tracking, expense monitoring, and savings goals.",
    tech: ["React", "TypeScript", "Finance", "Dashboard"],
    image: "/projects/budget-tracker.jpg",
    live: "https://budget-tracker-one-plum.vercel.app/",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Brochure Designs",
    category: "Brochure",
    description: "Series of modern brochure layouts for local businesses.",
    tech: ["Photoshop", "Canva", "Figma"],
    image: "/projects/brochure-front.png",
    live: "https://canva.link/q3zzpcj9ex8zf4s",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Promotional Posters",
    category: "Poster",
    description: "Event posters with bold typography and high-impact visuals.",
    tech: ["Photoshop", "Figma", "Branding"],
    image: "/projects/poster.png",
    live: "https://canva.link/dlhlm6yhquhps9p",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "DSC Cover Poster",
    category: "Poster",
    description: "Cover poster spotlighting the DSP team and announcement.",
    tech: ["Photoshop", "Canva", "Branding"],
    image: "/projects/DSC Cover Poster.png",
    live: "https://drive.google.com/file/d/1MhH9EK2l19gdOlPotBwnliaTc_YN1c4l/view?usp=drive_link",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "DSP Poster",
    category: "Poster",
    description: "DSP recognition poster celebrating authors and achievements.",
    tech: ["Photoshop", "Canva", "Branding"],
    image: "/projects/DSP Poster.png",
    live: "https://drive.google.com/file/d/1IKe5TQ749eOFHRUGQwGjsQd8z3T2bVVB/view?usp=drive_link",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "School Brochure",
    category: "Brochure",
    description: "Informational brochure layout for school community programs.",
    tech: ["Photoshop", "Canva", "Layout"],
    image: "/projects/School Brochure.png",
    live: "https://drive.google.com/file/d/1LzdlE-RWxYkgbbdNpEOUt4KViFFvRdgQ/view?usp=drive_link",
    repo: "https://github.com/barbiepenafiel",
  },
  {
    title: "Tempura Brochure",
    category: "Brochure",
    description: "Food brochure highlighting tempura offerings and contact info.",
    tech: ["Photoshop", "Canva", "Layout"],
    image: "/projects/Tempura Brochure.png",
    live: "https://drive.google.com/file/d/1kNfaqQigweT5PYF-g5MRUreYpHkXD3Zi/view?usp=drive_link",
    repo: "https://github.com/barbiepenafiel",
  },
];

export const skills: Skill[] = [
  {
    name: "Frontend Development",
    level: 88,
    description: "Modern UI with Next.js, performance focus, and clean code.",
  },
  {
    name: "UI/UX Design",
    level: 92,
    description: "User-centered layouts, wireframes, and interactive prototypes.",
  },
  {
    name: "Graphic Design",
    level: 90,
    description: "Posters, brochures, and brand assets with strong visual impact.",
  },
  {
    name: "Responsive Design",
    level: 86,
    description: "Mobile-first experiences that adapt smoothly across screens.",
  },
  {
    name: "Branding Design",
    level: 82,
    description: "Consistent identity systems and presentation-ready graphics.",
  },
  {
    name: "Presentation Design",
    level: 80,
    description: "Clear storytelling and elegant visual hierarchy for decks.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Aisha Rahman",
    role: "Startup Founder",
    feedback:
      "Clear design direction and fast delivery. The landing page looks premium and performs great.",
    rating: 5,
    avatar: "/avatar.svg",
  },
  {
    name: "Liam Chen",
    role: "Class Project Lead",
    feedback:
      "Great collaborator with strong UI instincts. Helped us ship a clean and usable interface.",
    rating: 5,
    avatar: "/avatar.svg",
  },
  {
    name: "Sofia Patel",
    role: "Local Business Owner",
    feedback:
      "The brochure and posters felt modern and on-brand. Communication was easy.",
    rating: 5,
    avatar: "/avatar.svg",
  },
];

export const socialLinks: SocialLink[] = [
  { label: "Email", href: "mailto:barbiepenafiel2019@gmail.com", icon: Mail },
  { label: "Facebook", href: "https://facebook.com/", icon: Users },
  { label: "GitHub", href: "https://github.com/barbiepenafiel", icon: Code },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/barbie-penafiel-675765376/",
    icon: Briefcase,
  },
];
