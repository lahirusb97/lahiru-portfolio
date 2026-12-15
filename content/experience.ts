// Experience timeline, from LinkedIn (checked 2026-12-15). Years only, to avoid month disputes.

export type Role = {
  company: string;
  companyUrl?: string;
  title: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "Zenvixz",
    companyUrl: "https://www.zenvixz.com",
    title: "Founder",
    period: "2026 — Now",
    bullets: [
      "Building a hotel PMS for small and mid-size hotels, with one private server per hotel.",
      "Channel sync with Booking.com, Agoda, Airbnb and Expedia, plus an AI WhatsApp assistant that creates bookings in the PMS.",
      "I lead product, engineering, deployment and customer onboarding.",
    ],
    tags: ["Go", "React", "LLM APIs"],
  },
  {
    company: "x4 Digital Labs · Uparima",
    title: "Software Engineer",
    period: "2026 — Now",
    bullets: [
      "Built an MCP (Model Context Protocol) server so AI assistants like Claude can work with Uparima.",
      "Node.js WebSocket back end for real-time rider tracking and matching under heavy load, with payment gateways.",
      "AI/ML pipeline that verifies users and documents automatically; AI résumé screening for the hiring platform.",
    ],
    tags: ["Node.js", "WebSockets", "MCP", "Next.js", "Flutter"],
  },
  {
    company: "x4 Digital Labs · RestroEngage",
    title: "Associate Software Engineer",
    period: "2025 — 2026",
    bullets: [
      "Reservation and loyalty SaaS used by 74+ restaurants across the UAE and Saudi Arabia.",
      "Timezone service layer that fixed cross-country booking errors without breaking live reservations.",
      "Per-user access control (JSONB) across NestJS and Next.js; payment gateway integrations.",
    ],
    tags: ["Next.js", "NestJS", "PostgreSQL"],
  },
  {
    company: "RestroEngage",
    title: "Software Engineer Intern",
    period: "2025",
    bullets: ["Built production features in React, Next.js and Node.js. Promoted after six months."],
    tags: ["React", "Next.js"],
  },
  {
    company: "Self-employed",
    title: "Freelance Software Engineer",
    period: "2024 — Now",
    bullets: [
      "Requirements, architecture, development, deployment and support for clients in Sri Lanka.",
      "Vision Plus Opticians, Eyevixa SaaS and Dhanura Channel Center (see Work).",
    ],
    tags: ["Go", "Django", "React", "Electron"],
  },
];

export const earlierCareer =
  "Before software: guest service at Trinco Blu by Cinnamon (where I learned how hotels really run), graphic design at Smart Offset Printers, and freelance video editing.";

export const education = [
  { title: "BSc (Hons) Software Engineering (top-up)", school: "Kingston University, via ESOFT Metro Campus", period: "2025 — 2026" },
  { title: "Pearson BTEC Level 5 HND in Computing, Merit", school: "ESOFT Metro Campus", period: "2023 — 2025" },
];
