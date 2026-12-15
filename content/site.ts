// Identity, links and hero copy. Facts come from LinkedIn (checked 2026-12-15).

export const site = {
  name: "Lahiru Shiran",
  url: "https://www.lahirushiran.dev",
  role: "Forward-deployed software engineer",
  tagline:
    "I learn how a business really runs, then build, ship and support the system that removes the manual work.",
  description:
    "Lahiru Shiran is a forward-deployed, full-stack software engineer (Go, NestJS, Next.js, React) who builds and runs production systems for hotels, clinics and restaurants.",
  proof: [
    { label: "Software Engineer", detail: "x4 Digital Labs" },
    { label: "Founder", detail: "Zenvixz Hotel PMS" },
    { label: "Reservation SaaS", detail: "74+ restaurants, UAE & KSA" },
    { label: "Clinic system", detail: "live 2 yrs · 5 branches" },
  ],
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
