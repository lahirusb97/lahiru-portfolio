# Site Structure Plan

How the new site is organised: pages, sections, content and code.
Based on [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md) and the brief's Section 4. Nothing is built yet.

---

## 1. Principles

1. **The homepage is short; details live on other pages.** A recruiter should get *who · what · proof* in 7 seconds on `/`. Case studies and articles hold the details.
2. **Every important thing has a URL.** No pop-ups for projects. A case study must be something you can link to, share and search for.
3. **Content is separate from layout.** Projects, experience and posts live in `content/`. Updating the site means editing data, not JSX.
4. **Server components by default.** Only the character's motion, the contact form and the (later) theme switcher run in the browser.
5. **Built around the forward-deployed engineer story:** *learn the business → integrate → ship → support*. The same story shows up in the hero, the case-study template and the character.

---

## 2. Sitemap

```
/                         Home (single scroll page)
│  #work                  Selected work
│  #experience            Experience timeline
│  #writing               Latest writing
│  #contact               Contact
│
├─ /work                  All projects: 3 featured + "More work" list
│  ├─ /work/zenvixz       Case study (flagship)
│  ├─ /work/vision-plus   Case study
│  └─ /work/eyevixa       Case study
│
├─ /writing               All posts, newest first
│  └─ /writing/[slug]     Article
│      e.g. ota-duplicate-bookings · hotel-business-date · one-server-per-hotel
│
├─ /resume                → redirects to /lahiru-shiran-resume.pdf
├─ 404                    Custom page (character cameo)
└─ sitemap.xml · robots.txt · OG images (generated)
```

**Left out on purpose:** `/about` (it's a short homepage section), `/uses` and `/now` (would need upkeep; add later if you want). There are no pages for the employer work (RestroEngage/Uparima) because of confidentiality. That work goes in the timeline.

---

## 3. Navigation

```
Desktop
┌──────────────────────────────────────────────────────────────────────┐
│ Lahiru Shiran          Work   Experience   Writing   Contact  [Résumé]│
└──────────────────────────────────────────────────────────────────────┘
Mobile (5 items fit, so no hamburger menu)
┌──────────────────────────────┐
│ Lahiru Shiran      [Résumé]  │
│ Work · Experience · Writing · Contact │
└──────────────────────────────┘
```
- Real `<a href>` links: `/#work` etc. from sub-pages, plain `#work` on the homepage.
- Sticky header with a `--color-surface` background; the active section is underlined in `--color-accent`.
- A "Skip to content" link comes first in the tab order.

---

## 4. Homepage layout

Order: **Hero → Work → Experience → Writing → About → Contact**. Proof comes first and the personal story comes last.

```
┌──────────────────────────────────────────────────────────────────────┐
│ HERO (fits in the first screen)                                     │
│  Lahiru Shiran                                  ┌────────────────┐  │
│  Forward-deployed software engineer             │                │  │
│  I learn how a business really runs, then       │   SVG          │  │
│  build, ship and support the system that        │   character    │  │
│  removes the manual work.                       │   at laptop →  │  │
│                                                 │   client box   │  │
│  [x4 Digital Labs] [Founder · Zenvixz]          │                │  │
│  [74+ restaurants] [Live 2 yrs · 5 branches]    └────────────────┘  │
│  [View work] [Résumé]  GitHub · LinkedIn · Email                    │
├──────────────────────────────────────────────────────────────────────┤
│ SELECTED WORK                                          All work →   │
│ ┌───────────────────────┐ ┌───────────────────────┐                 │
│ │ [thumbnail]           │ │ [thumbnail]           │  Flagship card  │
│ │ Zenvixz Hotel PMS     │ │ Vision Plus           │  spans 2 cols,  │
│ │ one-line outcome      │ │ one-line outcome      │  others are 1   │
│ │ ▲ proof metric        │ │ ▲ 2 yrs live, 5 sites │                 │
│ │ Go · React · Postgres │ │ Django · React · PG   │                 │
│ │ Case study → · Live ↗ │ │ Case study →          │                 │
│ └───────────────────────┘ └───────────────────────┘                 │
│ ┌───────────────────────┐                                           │
│ │ Eyevixa SaaS …        │                                           │
│ └───────────────────────┘                                           │
├──────────────────────────────────────────────────────────────────────┤
│ EXPERIENCE                                                          │
│ 2026 — now   Founder · Zenvixz                    ↗                 │
│              • one impact line   tags                               │
│ 2026 — now   Software Engineer · x4 Digital Labs (Uparima)          │
│              • MCP server … • WebSocket live tracking …             │
│ 2025 — 2026  Associate SE · x4 Digital Labs (RestroEngage)          │
│              • 74+ restaurants UAE/KSA … • timezone service layer   │
│ 2025 — now   Freelance SE · Vision Plus, Eyevixa, Dhanura           │
│ ▸ Earlier: hospitality, design, video (one line, folded)            │
├──────────────────────────────────────────────────────────────────────┤
│ WRITING                                                All posts →  │
│ Dec 2026  A guest books one room. The PMS receives it twice.        │
│ Dec 2026  At 11:59 PM, a hotel's day is not over.                   │
│ Dec 2026  One server per hotel: why I didn't build a shared PMS     │
├──────────────────────────────────────────────────────────────────────┤
│ ABOUT (3 short lines + "How I work" strip)                           │
│ From hotel front desk to hotel software …                           │
│  1 Learn the business → 2 Integrate → 3 Ship → 4 Support            │
├──────────────────────────────────────────────────────────────────────┤
│ CONTACT                                    character waves goodbye  │
│ Open to remote FDE / full-stack roles, freelance builds, founders.  │
│ lahirushiranit@gmail.com (copy)  LinkedIn  GitHub  Résumé           │
│ ▸ Or send a message (short form, folded)                            │
├──────────────────────────────────────────────────────────────────────┤
│ footer: © 2026 · built with Next.js · source on GitHub              │
└──────────────────────────────────────────────────────────────────────┘
```

**Mobile:** one column. The hero **text comes first** and the character goes below it, smaller (today the photo comes first, which pushes the text down). Proof chips wrap onto new lines.

**Widths:** hero and work grid up to `max-w-6xl`. Experience, writing and about are limited to about 720 px so they are easy to read.

---

## 5. Case study template (`/work/[slug]`)

The brief's sections, plus the FDE parts (*how the business ran*, *integration*, *rollout & support*).

```
┌─────────────────────────────────────────────────────────────┬──────────────┐
│ ← All work                                                  │ FACTS        │
│ Zenvixz Hotel PMS                                           │ Role         │
│ One-line summary                                            │ Timeline     │
│ [hero screenshot / short video]                             │ Status: Live │
│                                                             │ Stack tags   │
│ 1. Context: the client and how the business really ran      │ Links ↗      │
│ 2. Problem: what was manual, slow or broken (with numbers)  │ (sticky on   │
│ 3. My role: what I owned                                    │  desktop,    │
│ 4. Architecture: diagram + 3–4 lines                        │  top block   │
│ 5. Key decisions & trade-offs: 2–3 "chose X over Y because" │  on mobile)  │
│ 6. Integration: the client's existing tools/APIs it plugs into │           │
│ 7. Hardest challenge: one story, with code if it helps      │              │
│ 8. Rollout & support: go-live, training, running it         │              │
│ 9. Outcome: metric cards (verified numbers only)            │              │
│ 10. What I'd change                                         │              │
│ 11. How I used AI: generated / rejected / how I checked it  │              │
│                                                             │              │
│ ← Previous project            Next project →                │              │
└─────────────────────────────────────────────────────────────┴──────────────┘
```
Sections with no content yet show a `TODO:` while drafting and are **hidden in production**, so no "coming soon" text goes live.

---

## 6. Content model

```ts
// content/site.ts: one place for identity and links
export const site = {
  name: "Lahiru Shiran",
  role: "Forward-deployed software engineer",
  tagline: "I learn how a business really runs, then build, ship and support the system that removes the manual work.",
  proof: ["Software Engineer @ x4 Digital Labs", "Founder · Zenvixz", "74+ restaurants", "Live 2 yrs · 5 branches"],
  email: "lahirushiranit@gmail.com",
  links: { github: "...", linkedin: "...", resume: "/resume", zenvixz: "https://www.zenvixz.com" },
  availability: "Open to remote FDE / full-stack roles, freelance builds, founder partnerships",
};

// content/projects.ts
type Project = {
  slug: string;              // matches content/work/<slug>.mdx
  title: string;
  summary: string;           // one-line outcome for the card
  metric?: { value: string; label: string };   // only verified numbers
  tags: string[];
  status: "live" | "shipped" | "archived";
  since?: string;            // "2024-12"
  links: { live?: string; code?: string };
  thumbnail: string;         // /images/work/<slug>/cover.webp
  featured: boolean;         // featured → homepage; otherwise "More work" on /work
  hasCaseStudy: boolean;
  order: number;
};

// content/experience.ts
type Role = {
  company: string; companyUrl?: string;
  title: string; start: string; end?: string;   // ISO months; no end = "now"
  location?: string;
  bullets: string[];         // 1–3 impact lines
  tags: string[];
  earlier?: boolean;         // folded into "Earlier" line
};
```

**Case studies and posts: MDX** (`@next/mdx`, compiled when the site is built, no runtime cost). Each file exports `metadata` (title, date, summary, tags). Article pages are built from this data at build time through `generateStaticParams`.

---

## 7. File tree

```
app/
  layout.tsx              fonts, <html data-theme="midnight">, SkipLink, Header, Footer
  page.tsx                Home (server): Hero, SelectedWork, Experience, Writing, About, Contact
  work/page.tsx           all projects
  work/[slug]/page.tsx    case study shell → imports MDX
  writing/page.tsx
  writing/[slug]/page.tsx
  resume/route.ts         redirect to PDF
  not-found.tsx
  sitemap.ts · robots.ts · opengraph-image.tsx
  globals.css             theme tokens (Section 8) + @theme mapping
components/
  layout/   SiteHeader · SiteFooter · SkipLink
  home/     Hero · ProofChips · SelectedWork · ProjectCard · ExperienceTimeline
            · WritingList · About · HowIWork · ContactSection
  character/Character.tsx (inline SVG, static) · CharacterMotion.tsx (client, small)
  case-study/CaseStudyLayout · FactsSidebar · Figure · MetricCard · Decision · PrevNext
  ui/       Button · Tag · Chip · ContactForm (client) · CopyEmail (client)
content/
  site.ts · projects.ts · experience.ts
  work/zenvixz.mdx · vision-plus.mdx · eyevixa.mdx
  writing/ota-duplicate-bookings.mdx · hotel-business-date.mdx · one-server-per-hotel.mdx
public/
  images/work/<slug>/*.webp · lahiru-shiran-resume.pdf
mdx-components.tsx        maps MDX elements to themed components
```

### What happens to the current code
| Current | Becomes |
|---|---|
| `VisionPlusShowcase.tsx`, `EyeCareSaaSShowcase.tsx`, `POSSaaSShowcase.tsx` | Copy moves into `content/work/*.mdx` (facts corrected); the components are deleted |
| `FeatureDialog.tsx`, `utils/pdf-export.ts`, `PDF_EXPORT_ANALYSIS.md` | Deleted |
| `ContactModal.tsx` + `FooterContactForm.tsx` | One `ContactForm.tsx` with labels and an `aria-live` status |
| `components/ui/meteors`, `comet-card`, `dotted-map` | Deleted (also removes `motion`, `dotted-map`, `webgl-fluid`, `react-photo-view`, `html2canvas`, `jspdf`) |
| Hero photo `lahiru-shiran.png` | Reference for drawing the character; also used for the OG image |
| POS app | "More work" list on `/work` (no case study) |

---

## 8. Build order for the structure

1. `content/` files + types, filled from LinkedIn (TODOs where facts are unconfirmed)
2. Layout shell: tokens, header, footer, skip link
3. Homepage sections, with a **static placeholder** where the character will go
4. `/work/[slug]` with MDX: Zenvixz first, then move the Vision Plus copy over
5. `/writing` + 3 posts drafted from your LinkedIn posts
6. Remove old components and packages; add metadata, sitemap, OG image, 404
7. Then the character (phases E–F in the plan)

---

## 9. Decisions (recommended defaults; tell me if you disagree)

| Decision | Default |
|---|---|
| Homepage section order | Work before Experience (proof first) |
| "How I work" 4-step strip | Yes. It is the FDE differentiator, and it's small |
| Contact form | Folded under the email link (email first) |
| Theme switcher | Later. Midnight only at launch |
| Content format | TS data + MDX (`@next/mdx`) |
| `/work` index page | Yes. It gives the POS and Dhanura projects a place to go |

---

## 10. Typography (implemented)

Measured on reference sites (Dec 2026): Brittany Chiang uses Inter 48px/700 at −0.025em with 16px/1.5 body; Josh Comeau uses 18px/1.5 body in a ~65-character column, 24px/700 subheads, uppercase labels with 2px tracking and a separate code font; Rauno Freiberg uses very large display type.

**Rules**
- One family: **Geist Sans**. **Geist Mono** only for labels, dates, tags and code.
- Four weights: 400 body · 500 UI · 600 titles · 700 display.
- Large text gets tighter tracking (to −0.045em) and line height (0.95–1.05); small uppercase labels get +0.14em.
- Reading width: about 38ch for the hero lead, 48–60ch for intros, 68ch for articles.
- `text-wrap: balance` on headings, `pretty` on paragraphs, tabular numbers for dates and metrics.

**Scale** (tokens in `app/globals.css`, used as Tailwind classes)

| Token | Size (mobile → desktop) | Line height | Tracking | Weight | Used for |
|---|---|---|---|---|---|
| `text-display` | 52 → 100px | 0.95 | −0.045em | 700 | Hero name |
| `text-h1` | 40 → 72px | 1.02 | −0.04em | 700 | Page titles (Work, case studies) |
| `text-h2` | 36 → 64px | 1.04 | −0.035em | 650 | Section headings, article titles |
| `text-h3` | 22 → 28px | 1.25 | −0.025em | 600 | Card titles, hero role |
| `text-h4` | 18px | 1.4 | −0.012em | 600 | Job titles, list titles, header name |
| `text-lead` | 18 → 22px | 1.55 | −0.011em | 400 | Intros, about text |
| `text-body` | 17px (articles 18px) | 1.7 | 0 | 400 | Default text |
| `text-small` | 15px | 1.6 | 0 | 400 | Meta text, nav, buttons |
| `text-label` | 12px mono, uppercase | 1.4 | +0.14em | 500 | Eyebrows, status, fact labels |
