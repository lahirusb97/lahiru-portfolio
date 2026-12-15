// Projects. Only facts confirmed on LinkedIn are used; unconfirmed numbers are TODOs.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  metric?: { value: string; label: string };
  tags: string[];
  status: "live" | "shipped" | "in-development";
  since?: string;
  links: { live?: string; code?: string };
  thumbnail?: string;
  featured: boolean;
  hasCaseStudy: boolean;
};

export const projects: Project[] = [
  {
    slug: "zenvixz",
    title: "Zenvixz Hotel PMS",
    summary:
      "All-in-one property management system for small hotels: reservations, front desk, housekeeping, billing, OTA channel sync and an AI WhatsApp booking assistant.",
    // TODO: metric, e.g. number of hotels live or bookings synced.
    tags: ["Go", "React", "Channel manager API", "WhatsApp", "LLM APIs"],
    status: "in-development",
    since: "2026-10",
    links: { live: "https://www.zenvixz.com" },
    // TODO: add a screenshot at public/images/work/zenvixz/cover.webp
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "vision-plus",
    title: "Vision Plus Opticians",
    summary:
      "Clinic and retail system for an optical chain: patients and prescriptions at every branch, multi-branch inventory, 5 invoice types, and lens orders sent straight to the manufacturer.",
    metric: { value: "2 yrs", label: "in production across 5 branches + a mobile unit" },
    tags: ["Django REST", "React", "PostgreSQL", "Webhooks"],
    status: "live",
    thumbnail: "/visionplus/visionplusfront.jpeg",
    links: {},
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "eyevixa",
    title: "Eyevixa",
    summary:
      "Practice management SaaS for optical shops and eye clinics, deployed per client. The backend moved from Django to Go to keep running costs very low.",
    metric: { value: "Multiple", label: "optical clinics across Sri Lanka" },
    tags: ["Go", "Django", "React", "Nginx", "VPS"],
    status: "live",
    // TODO: confirm these screenshots are Eyevixa (they came from the old "Eye Care SaaS" showcase).
    thumbnail: "/eyecare/prescriptionform.png",
    links: { live: "https://app.eyevixa.com" },
    featured: true,
    hasCaseStudy: true,
  },
  {
    slug: "dhanura",
    title: "Dhanura Channel Center",
    summary:
      "Clinic management for a medical channelling centre: doctor channelling, appointments and patient records. Electron desktop app for the front desk on a Go API.",
    tags: ["Go", "React", "Electron", "PostgreSQL"],
    status: "shipped",
    links: {},
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: "pos",
    title: "Offline-first POS",
    summary:
      "Electron point-of-sale for small retail: keyboard-first checkout, works offline on local SQLite, backs up to the owner's Google Drive, and auto-updates from GitHub Releases.",
    // TODO: confirm "10+ shops" before adding it as a metric.
    tags: ["Electron", "Node.js", "SQLite", "Google Drive API"],
    status: "shipped",
    thumbnail: "/pos/posui.png",
    links: {},
    featured: false,
    hasCaseStudy: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const caseStudySlugs = projects.filter((p) => p.hasCaseStudy).map((p) => p.slug);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  shipped: "Shipped",
  "in-development": "In development",
};
