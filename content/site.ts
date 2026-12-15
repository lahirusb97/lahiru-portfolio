type ProofItem = { kind: string; label: string; role: string; stat: string; detail: string; about: string; href?: string };

// Identity, links and hero copy. Facts come from LinkedIn (checked 2026-12-15).

export const site = {
  name: "Lahiru Shiran",
  url: "https://www.lahirushiran.dev",
  role: "Forward-deployed software engineer",
  tagline:
    "For hotels, clinics and restaurants: I learn how the business really runs, then build, ship and support the system that removes the manual work.",
  description:
    "Lahiru Shiran is a forward-deployed, full-stack software engineer (Go, NestJS, Next.js, React) who builds and runs production systems for hotels, clinics and restaurants.",
  headline: "I build software and AI solutions that simplify operations and help businesses grow.",
  // The four systems the hero character is "wired" to. Facts from LinkedIn.
  proof: [
    {
      kind: "Hotels",
      label: "Zenvixz Hotel PMS",
      role: "Founder · built and run it",
      stat: "Hotel software",
      detail: "Founder · hotel booking software with an AI WhatsApp assistant",
      about: "Runs a hotel's bookings, rooms and billing, plus an AI that books guests on WhatsApp.",
      href: "/work/zenvixz",
    },
    {
      kind: "Restaurants",
      label: "RestroEngage · x4 Digital Labs",
      role: "Associate Software Engineer",
      stat: "Restaurant software",
      detail: "Table booking and rewards for 74+ restaurants",
      about: "Online table booking and rewards used by 74+ restaurants across the Middle East.",
    },
    {
      kind: "Clinics",
      label: "Vision Plus Opticians",
      role: "Freelance · built it end to end",
      stat: "Clinic software",
      detail: "Clinic system live for 2 years across 5 branches",
      about: "Clinic system for an optician's 5 branches. Live and running for 2 years.",
      href: "/work/vision-plus",
    },
    {
      kind: "AI",
      label: "Uparima · x4 Digital Labs",
      role: "Software Engineer",
      stat: "AI + delivery",
      detail: "Delivery and hiring platform connected to AI assistants",
      about: "Delivery and hiring app. I linked it to AI assistants like Claude and built live tracking.",
    },
  ] as ProofItem[],
  // TODO: LinkedIn shows "lahirushiranit@gmail.com". Confirm the spelling before launch.
  email: "lahirushiranit@gmail.com",
  links: {
    github: "https://github.com/lahirusb97",
    linkedin: "https://www.linkedin.com/in/lahirushiran/",
    zenvixz: "https://www.zenvixz.com",
  },
  // TODO: add public/lahiru-shiran-resume.pdf and set this to "/lahiru-shiran-resume.pdf".
  // While it is null, every Résumé button is hidden (no dead links).
  resume: null as string | null,
  availability:
    "Open to remote forward-deployed and full-stack engineering roles, freelance builds, and founders looking for a technical partner.",
  stack: ["Go", "NestJS", "Next.js", "React", "TypeScript", "Flutter", "Django", "PostgreSQL", "Linux / VPS", "LLM APIs"],
} as const;

export const howIWork = [
  { step: "Learn the business", text: "Sit with the people who do the work and map how it really runs, not how the demo assumes it runs." },
  { step: "Integrate", text: "Connect to the tools they already use: OTAs, manufacturers, WhatsApp, payment gateways." },
  { step: "Ship", text: "Build the smallest system that removes the manual work, and take it live." },
  { step: "Support", text: "Deploy it, run it and keep improving it with the team that uses it every day." },
] as const;

// Grouped skills. Only list what you'd be comfortable being interviewed on.
export const skills = [
  { group: "Languages", items: [{ name: "Go" }, { name: "TypeScript" }, { name: "JavaScript" }, { name: "Python" }, { name: "Dart" }] },
  { group: "Back end", items: [{ name: "Go net/http" }, { name: "chi router" }, { name: "NestJS" }, { name: "Node.js" }, { name: "WebSockets" }, { name: "Django" }, { name: "REST APIs" }] },
  { group: "Front end & mobile", items: [{ name: "React" }, { name: "Next.js" }, { name: "Flutter" }, { name: "Electron" }] },
  { group: "Data & infrastructure", items: [{ name: "PostgreSQL" }, { name: "Linux / VPS" }, { name: "Payment gateways" }] },
  { group: "AI", items: [{ name: "LLM APIs" }, { name: "MCP servers" }, { name: "WhatsApp assistants" }] },
] as const;
