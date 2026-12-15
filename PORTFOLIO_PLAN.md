# Portfolio Plan: Audit + Roadmap (v2)

Sources: `../portfolio-enhancement-brief.md`, the current code, the live site (lahirushiran.dev), your LinkedIn and GitHub (read on 2026-12-15), and 2026 hiring guidance.
No code has been changed yet.

---

## 0. The main finding

**Your LinkedIn is strong and current. The live portfolio is out of date and contradicts it.**
LinkedIn's Featured section sends recruiters to lahirushiran.dev, and that site:

- has the browser-tab title **"Create Next App"**
- calls you a generic "Software Engineer helping businesses…", not the forward-deployed engineer your LinkedIn describes
- leaves out **x4 Digital Labs, RestroEngage (74+ restaurants, UAE/KSA), Uparima and Zenvixz**: your current job and your own product
- contradicts LinkedIn on facts (table below)

A recruiter who opens both will see the mismatch. **Fixing this matters more than the redesign or the character.**

### Site vs LinkedIn mismatches
| Topic | Live site | LinkedIn | Action |
|---|---|---|---|
| Vision Plus size | "15 branches" | 5 locations (Horana, Mathugama, Aluthgama, Kalutara) + mobile unit | TODO: confirm. Use LinkedIn's number. |
| Vision Plus stack | Django · React · **MySQL** · Hostinger | Django REST · React · **PostgreSQL** | TODO: confirm |
| Eye Care SaaS | **.NET ASP** + EF Core multi-tenant, DigitalOcean | Eyevixa: **Django → Go**, deployed per client on VPS | TODO: is the .NET version real and shipped, or a prototype? |
| POS app | Featured project | Not mentioned | Make it secondary or move it to an archive |
| Current role | Not shown | SE at x4 Digital Labs + Founder of Zenvixz | Add to hero and timeline |
| About | "contributing to open-source" | Not claimed | Remove |

---

## 1. Profile facts (from LinkedIn / GitHub)

**Positioning (your own words):** "Forward deployed, customer-facing software engineer. Most of my work happens after the demo."
**Open to:** remote engineering and forward-deployed roles (UK + 4 more regions), freelance builds, and founders looking for a technical partner.
**Stack:** Go · NestJS · Next.js · React · TypeScript · Flutter · Django/Python · PostgreSQL · Linux/VPS · LLM APIs
**Public contact:** lahirushiranit@gmail.com · lahirushiran.dev · zenvixz.com

### Timeline
| Dates | Role | Proof points |
|---|---|---|
| Oct 2026 – now | **Founder, Zenvixz** | Hotel PMS: reservations, front desk, housekeeping, billing, OTA sync (Booking.com / Agoda / Airbnb / Expedia), AI WhatsApp booking assistant, one private server per hotel |
| Jun 2026 – now | **Software Engineer, x4 Digital Labs (Uparima)** | MCP server so AI assistants can work with Uparima · Node.js WebSocket live tracking + rider matching · AI/ML document verification · Kanban hiring board + AI résumé screening · Flutter delivery |
| Oct 2025 – 2026 | **Associate SE, x4 Digital Labs (RestroEngage)** | Reservation and loyalty SaaS, **74+ restaurants, UAE + Saudi Arabia** · Next.js + NestJS · payment gateways · timezone service layer fixing cross-country booking errors · JSONB per-user access control · API docs site |
| May – Oct 2025 | SE Intern, RestroEngage | Promoted after 6 months |
| Jan 2025 – now | **Freelance SE** | Vision Plus (5 locations + mobile unit, ~2 yrs live, AOMC lens-order webhook) · Eyevixa SaaS (multiple clinics, Go backend) · Dhanura Channel Center (Go + React + Electron) |
| Apr 2024 – Jan 2025 | Freelance Frontend Dev | Figma → React, MUI, Framer Motion |
| 2019 – 2024 | Hospitality (Trinco Blu by Cinnamon), graphic design, video editing | **Useful story:** hotel experience → building hotel software; design background → the character and visual polish |

**Education:** BSc (Hons) Software Engineering top-up, Kingston University (via ESOFT), 2025–26 · Pearson BTEC Level 5 HND, Merit.

**GitHub:** 1,460 contributions in the past year (a good signal). Almost all real work is in private repos. No profile README. Pinned repos are `pos_system` and `ecommerce`, which are weak and unrelated to your positioning. Public repos are mostly coursework (`esoft-sdp`, `Programming-III-SmartStay`), plus `ai-booking`, `min-saas` and `rust-web3-app`.

**Writing you already have (LinkedIn posts), ready to expand into articles:**
1. *A guest books one room; the PMS receives it twice*: OTA webhooks, room-type mapping, idempotency keys
2. *At 11:59 PM a hotel's day is not over*: business date vs calendar date, night audit
3. *Shared PMS vs one isolated system per hotel*: single-tenant per hotel on Go to keep cost low

These are exactly the "technical write-ups about real problems" the brief asks for.

---

## 2. Positioning: checked against 2026 trends

"Forward-deployed engineer" is the strongest label you can use right now, and it fits your actual history:
- FDE job postings grew more than 1,000% year on year (Lightcast via Fortune, Jan–Aug 2026). Indeed counted 5,330 postings in April 2026 vs 643 a year earlier. LinkedIn reports FDE roles grew 42× from 2023 to 2025.
- The role is described as the bridge between software or AI and a working production outcome at a customer. Your About section, client systems, OTA integrations, MCP server and AI WhatsApp assistant all match that.
- Caveat: commentators question whether the title will last, and about a third of matching jobs use other titles. So say **"Forward-deployed / full-stack software engineer"**, not only FDE.
- Remote UK roles: lead with timezone and country-agnostic integration work (UAE/KSA restaurants, OTAs), and show that you communicate clearly in writing.

General 2026 guidance (from the first version of this plan) still holds: the portfolio backs up a decision rather than making it; GitHub is often checked first; case studies beat screenshots; show how you use and check AI.

---

## 3. Recommended content

### Hero (draft, short and in plain words)
> **Lahiru Shiran**
> Forward-deployed software engineer
> I learn how a business really runs, then build, ship and support the system that removes the manual work.
>
> Chips: Software Engineer @ x4 Digital Labs · Founder of Zenvixz · Reservation SaaS for 74+ restaurants · Clinic system live 2 years across 5 branches
>
> [View work] [Résumé PDF] [GitHub] [LinkedIn] [Email]

### Selected work (4 projects; depth goes on case-study pages)
| # | Project | Why it's in | Case study? |
|---|---|---|---|
| 1 | **Zenvixz Hotel PMS** (zenvixz.com) | Your own product, so you can show the most. Go + React, isolated server per hotel, OTA sync, AI WhatsApp booking, hotel domain knowledge | **Yes: flagship** |
| 2 | **Vision Plus Opticians** | 2 years in production, 5 locations + mobile unit, AOMC webhook. Real client outcome | Yes (reuse the current showcase copy with corrected facts) |
| 3 | **Eyevixa SaaS** | Productised for several clinics; Django → Go to cut running costs | Yes, short, or merge with #2 as "from one client to a SaaS" |
| 4 | **x4 Digital Labs work** (RestroEngage + Uparima) | Biggest scale (74+ restaurants), MCP server, real-time WebSockets, AI screening | No. Show as experience bullets only (employer confidentiality) |

POS Electron app and Dhanura → small "More work" list (one line each).

### Writing section
Expand the 3 LinkedIn posts above into dated articles at `/writing/...`, with diagrams and code snippets.

### Contact
Email link + LinkedIn + GitHub + résumé, plus one short form. Add one line at the end: "Also open to freelance builds and founder partnerships."

---

## 4. Code / quality gaps (from the first audit, still valid)

- Metadata: `<title>` "Create Next App" ([layout.tsx:16](app/layout.tsx#L16)); no description, OG image, sitemap or robots
- Nav uses `<button>`s instead of `<a href>` links; project pop-ups have no `role="dialog"`, focus trap or Esc key
- Form labels aren't linked to inputs; the footer form has no labels; there are two forms where one is enough
- Broken "Export PDF" (html2canvas) → remove it and link the résumé PDF instead
- `projectMedia` in [page.tsx:20-72](app/page.tsx#L20-L72) references missing files (`/vision-1.jpg`, `*.mp4`)
- About 84 hard-coded Tailwind colours + 17 hex values → use the brief's Section 8 tokens (Midnight + Teal)
- Gradient text, a constantly pulsing CTA, meteors, orbs and comet tilt → remove
- Whole page is `"use client"`; unused packages: `webgl-fluid`, `react-photo-view`, `dotted-map`, `html2canvas`, `jspdf`; leftover boilerplate SVGs and README
- About 4.5 MB of raw screenshots → convert to WebP; check the Vision Plus photos for real patient data
- No 404 page; `blender/` and `public/models/` are empty (recommendation: SVG character, not 3D)

---

## 5. Build plan

| Phase | What | Needs your input? |
|---|---|---|
| **A. Quick fixes** | Metadata, remove PDF export and dead data, nav links, email link, remove unused packages | No |
| **B. Content** | New hero, corrected project facts, experience timeline from LinkedIn, About rewrite | Answers in §6 |
| **C. Structure** | `/work/zenvixz`, `/work/vision-plus`, `/work/eyevixa`, `/writing/[slug]`, custom 404; server components | No |
| **D. Theme** | Midnight + Teal tokens, remove decorative noise, contrast check | No |
| **E. Character (static)** | Illustrated you with a laptop, plugged into a small "client system" box (the FDE idea). Optional: a hotel bell prop to nod to your hospitality past. Inline SVG under 50 KB, named layers | Concept OK? |
| **F. Character (motion)** | Blink, breathing, eyes follow the cursor, wave on hover, reaction when Projects comes into view; reduced-motion static pose | No |
| **G. Launch** | Lighthouse ≥ 90, keyboard and screen reader pass, OG image, sitemap, link scan | No |

**Outside the site:**
- GitHub: add a profile README; pin the portfolio plus 1–2 public repos that show FDE work. One idea: a small public Go example of an idempotent OTA webhook receiver, or a minimal MCP server. Unpin `pos_system` and `ecommerce`.
- LinkedIn small fixes:
  - About still says "By day I'm at RestroEngage", but Experience says you moved to Uparima in Jun 2026.
  - The Associate SE role ends "Dec 2026" while the SE role starts Jun 2026. Check that these dates are what you intend.

---

## 6. Still needed from you

1. **Vision Plus:** 5 or 15 branches? MySQL or PostgreSQL? Are the showcase numbers real and measured (Rs. 5.76M/yr recovered, Rs. 675K locked, 60% / 95%)?
2. **Eye Care SaaS (.NET):** a real shipped product, the same thing as Eyevixa, or a prototype? (This decides whether the multi-tenant .NET content stays.)
3. **Employer work:** what may you show publicly about RestroEngage and Uparima (names, numbers, screenshots)?
4. **Résumé PDF:** latest version for `/public/`.
5. **Zenvixz:** screenshots, number of hotels live (if any), and permission to show the AI WhatsApp flow.
6. **AI usage:** which AI tools you use, and how you check their output (for the "How I used AI" case-study sections).
7. **Character concept** in Phase E: OK, or a different idea?

---

### Sources
- [TechCrunch: FDEs are the AI industry's latest talent obsession](https://techcrunch.com/2026/07/30/forward-deployed-engineers-are-the-ai-industrys-latest-talent-obsession/)
- [Fortune: FDE fast-growing six-figure job](https://www.fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/)
- [The New Stack: why the FDE is tech's hottest job](https://thenewstack.io/why-the-forward-deployed-engineer-is-techs-hottest-job/)
- [LeadDev: the rise of the FDE](https://leaddev.com/hiring/the-rise-of-the-forward-deployed-engineer)
- [KDnuggets: FDE, hottest career or consulting with a better title?](https://kdnuggets.com/forward-deployed-engineer-ais-hottest-new-career-or-consulting-with-a-better-title)
- [Profy.dev hiring-manager survey, via DEV Community](https://dev.to/getcraftly/how-to-build-a-developer-portfolio-that-gets-you-hired-in-2026-4oih)
- [CoderPad State of Tech Hiring 2026](https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026/)
- [Underdog.io: portfolio that proves you can ship](https://underdog.io/blog/software-engineer-portfolio)
