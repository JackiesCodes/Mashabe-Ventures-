/**
 * Everything the website says lives in this file.
 * Edit a value here and the page updates; leave `email` or `phone` as ""
 * to hide it from the site.
 */

export interface SiteInfo {
  name: string;
  legalName: string;
  description: string;
  url: string;
  email: string;
  phone: string;
}

export const site: SiteInfo = {
  name: "Mashabe Ventures",
  legalName: "Mashabe Ventures Proprietary Limited",
  description:
    "Mashabe Ventures is a software company that builds and runs web applications, mobile apps and SaaS products.",
  /** Public address of the site once it has a domain, e.g. "https://mashabeventures.com". */
  url: "",
  email: "", // e.g. "hello@mashabeventures.com"
  phone: "", // e.g. "+267 71 234 567"
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Our work", href: "#work" },
  { label: "How we build", href: "#engineering" },
] as const;

export const focusAreas = [
  "Web applications",
  "Mobile apps",
  "SaaS",
  "Subscriptions",
  "Payment gateways",
  "App marketplaces",
] as const;

export type IconName = "monitor" | "phone" | "growth";

export const revenueStreams: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "monitor",
    title: "Software & app subscriptions",
    body: "Paid software licences, digital tools and subscription plans for users everywhere.",
  },
  {
    icon: "phone",
    title: "Digital platforms & integrations",
    body: "Web and mobile platforms monetised through direct payments, payment gateways and app marketplaces.",
  },
  {
    icon: "growth",
    title: "Future ventures & digital projects",
    body: "Retained earnings are reinvested into new software products and digital ventures.",
  },
];

export type ProjectStatus = "live" | "in-development" | "client";

export interface Project {
  name: string;
  category: string;
  description: string;
  stack: string[];
  /** Path under /public */
  icon: string;
  status: ProjectStatus;
  /** Public address, shown as a link when set. */
  href?: string;
}

export const projects: Project[] = [
  {
    name: "oBetile",
    category: "Sports · Web app",
    description:
      "Live football scores, fixtures, standings and stats, with community match predictions.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    icon: "/work/obetile.svg",
    status: "live",
    href: "https://obetile.com",
  },
  {
    name: "binaryTrades",
    category: "Fintech · SaaS",
    description:
      "A control room for running, monitoring and risk-managing trading bots across MT5, Deriv and TradingView.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    icon: "/work/binarytrades.png",
    status: "live",
    href: "https://binarytrades.trading",
  },
  {
    name: "RevVisual",
    category: "Design · AI tool",
    description:
      "Turns any poster, banner or flyer into an editable, layered design, breaking out text, logos, colours and layout.",
    stack: ["Next.js", "TypeScript", "Computer vision"],
    icon: "/work/revvisual.svg",
    status: "in-development",
  },
  {
    name: "BolemiRui",
    category: "Agritech · SaaS",
    description:
      "Whole-farm management for cattle, goats, sheep and chickens: records, health, breeding, feed and finances.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    icon: "/work/bolemirui.svg",
    status: "in-development",
  },
  {
    name: "TAIMER",
    category: "Productivity · Web app",
    description:
      "A digital employee time card that works out hours, overtime and pay, with public holidays built in.",
    stack: ["JavaScript", "PWA", "Works offline"],
    icon: "/work/taimer.png",
    status: "live",
    href: "https://taimer.cards",
  },
  {
    name: "Vaggex Group",
    category: "Client · Website",
    description:
      "Company website for a construction, civil works and infrastructure firm, showcasing its projects and capabilities.",
    stack: ["Next.js", "TypeScript", "Responsive"],
    icon: "/work/vaggex.png",
    status: "client",
  },
];

export const steps = [
  {
    title: "Build",
    body: "We design and develop web, mobile and SaaS products, with the IP and domains held by the parent company.",
  },
  {
    title: "Launch",
    body: "Each product goes live under its own trading name, with its own brand and audience.",
  },
  {
    title: "Operate",
    body: "Products earn through subscriptions, licences, payment gateways and app marketplaces.",
  },
  {
    title: "Reinvest",
    body: "Retained earnings fund the next generation of software products and digital ventures.",
  },
] as const;

export const principles = [
  {
    title: "Type-safe by default",
    body: "Our products are written in TypeScript in strict mode, so whole classes of bugs are caught before code ships.",
  },
  {
    title: "Secure by design",
    body: "Row-level security on user data, API keys kept on the server, and untrusted code run in isolated sandboxes.",
  },
  {
    title: "Tested before release",
    body: "Automated tests cover the logic that matters most, such as risk limits, sign-in and data rules.",
  },
  {
    title: "Private where it counts",
    body: "We process data on the user's device where we can, and our products ship with a clear privacy policy and terms.",
  },
  {
    title: "Fast on any connection",
    body: "Installable, offline-ready web apps and cached data keep products quick on slow networks and older phones.",
  },
  {
    title: "Built to be maintained",
    body: "Small, readable codebases on a modern stack, deployed automatically, so products keep improving after launch.",
  },
] as const;

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Vercel",
] as const;
