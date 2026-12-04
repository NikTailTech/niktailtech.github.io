import type {
  CertificationItem,
  CvDocument,
  EducationItem,
  ExperienceItem,
  FocusArea,
  Person,
  Project,
  Seo,
  SkillTier,
  SocialLink,
} from "@/types";

/**
 * Single source of truth for everything that also appears on the CV.
 * Names, companies, dates, education, languages and skills must stay identical
 * to the CV PDF. Never add employers, metrics or tools that are not on the CV
 * or backed by a linked project.
 */

export const person: Person = {
  name: "Nicholas Codazzi",
  givenName: "Nicholas",
  familyName: "Codazzi",
  jobTitle: "Full Stack Engineer",
  githubUsername: "NikTailTech",
  email: "codazzi.nicholas03@gmail.com",
  location: {
    region: "Ticino",
    country: "Switzerland",
    countryCode: "CH",
  },
  languages: [
    { name: "Italian", code: "it", level: "Native" },
    { name: "English", code: "en", level: "C1" },
  ],
};

export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", href: `https://github.com/${person.githubUsername}` },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/nicholas-codazzi/" },
];

export const cvDocument: CvDocument = {
  // TODO(user): export a phone-free PDF to this path, then set available: true.
  path: "/Nicholas-Codazzi-CV.pdf",
  available: false,
};

export const hero = {
  stack: "TypeScript, React and Testing",
  valueProposition:
    "Software engineer with 4+ years shipping production web systems end to end, from Figma to deploy, with tests and CI to keep them reliable.",
  workAuthorization: "Swiss permit B, no sponsorship needed",
  openTo: "Open to Full Stack roles in Switzerland or remote from Switzerland",
};

export const glance: { areas: FocusArea[]; also?: string } = {
  areas: [
    {
      title: "Full Stack web",
      description:
        "Next.js, React and TypeScript front ends, plus React Native; Node.js, PHP 8 and headless Drupal back ends.",
    },
    {
      title: "Databases and APIs",
      description:
        "PostgreSQL, MySQL and SQL Server with Prisma and Zod; REST and SOAP integrations, CRM integrations (Slate).",
    },
    {
      title: "DevOps and self-hosting",
      description:
        "Docker, Kubernetes (k3s) and Linux; GitHub Actions CI/CD; unit, integration and E2E testing (Vitest, Playwright); a Proxmox homelab.",
    },
  ],
};

export const about = {
  title: "From Figma to deploy",
  subtitle: "Production web systems with tests, CI and infrastructure — not only localhost demos.",
  paragraphs: [
    "I'm a Full Stack Engineer based in Ticino with 4+ years of building production web systems. I like owning a feature end to end: the layout in Figma, the React or Next.js interface, the API and database behind it, the tests, and the deploy that puts it in front of users.",
    "At Franklin Switzerland I designed and built the company's new website (Next.js on headless Drupal 11), choosing the stack and owning architecture, SEO and lead generation — paused before launch due to company restructuring. I also cut page loads on the existing 1,400+ page site from 40+ seconds to under 1 second. Before that, at SL Technology, I delivered 5+ ERP and MES web applications for manufacturing, construction and reselling clients, including a real-time production monitoring system fed by 24+ devices.",
    "I care about how software behaves once it's live. My own projects ship with unit, integration and end-to-end tests in GitHub Actions CI and run in Docker on a Proxmox and Kubernetes homelab. I work daily with Claude Code and Cursor.",
    "Outside work I do graphic design, 3D modeling and 3D printing.",
  ],
};

export const skillTiers: SkillTier[] = [
  {
    id: "languages",
    title: "Languages",
    description: "What I write day to day.",
    skills: ["TypeScript", "JavaScript", "PHP", "Python (scripting)"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces, design systems and delivery to users.",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "shadcn/ui",
      "jQuery",
      "Bootstrap",
      "i18n",
      "SEO",
      "Figma",
    ],
  },
  {
    id: "backend",
    title: "Backend and APIs",
    description: "Services, integrations and application security.",
    skills: [
      "Node.js",
      "PHP 8",
      "REST APIs",
      "SOAP APIs",
      "Prisma",
      "Zod",
      "Drupal (headless, custom modules)",
      "Slate CRM integrations",
      "Authentication and application security",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational design and performance.",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Azure SQL",
      "Relational design",
      "Query optimization",
      "Indexing",
    ],
  },
  {
    id: "testing",
    title: "Testing",
    description: "Unit, integration and end-to-end coverage.",
    skills: ["Vitest", "Playwright", "Unit, integration and end-to-end testing"],
  },
  {
    id: "devops",
    title: "DevOps and Infrastructure",
    description: "Containers, CI/CD and self-hosted infrastructure.",
    skills: [
      "Docker",
      "Kubernetes (k3s)",
      "Linux",
      "Git",
      "GitHub Actions (CI/CD)",
      "Proxmox",
      "Tailscale",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Daily development and API tooling.",
    skills: ["Claude Code", "Cursor", "Postman", "SoapUI"],
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "franklin-switzerland",
    company: "Franklin Switzerland",
    title: "Full Stack Developer",
    start: "2025-06",
    end: null,
    location: "Sorengo, Switzerland",
    context: "International team, working primarily in English.",
    bullets: [
      "Designed the new company website in Figma, presented it to the Directors for approval, and built it (Next.js, React, TypeScript, Tailwind CSS) on headless Drupal 11, choosing the stack and owning architecture, SEO and lead generation; paused before launch due to company restructuring.",
      "Cut page load times from 40+ seconds to under 1 second across a 1,400+ page Drupal 9 site by compressing and resizing images and video.",
      "Built internal web tools used by 50+ staff (email and QR code generators), saving 400–500 CHF per year.",
      "Replaced a malfunctioning AI search with a custom Drupal module using regex queries on an indexed database: first results in under 1 second, the rest load progressively.",
      "Built 5+ landing pages with redesigned Slate CRM forms (lead generation +100% year over year), plus 3 custom Drupal modules, PHP/SQL automation scripts and security patches.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Drupal",
      "PHP",
      "SQL",
      "Slate CRM",
      "Figma",
    ],
  },
  {
    id: "sl-technology",
    company: "SL Technology SRL",
    title: "Full Stack Web Developer",
    start: "2023-02",
    end: "2025-05",
    location: "Crema, Italy",
    bullets: [
      "Delivered 5+ ERP and MES web applications for manufacturing, construction and reselling clients; built 2 React Native apps; mentored 2 client developers through a 3-month maintenance handover.",
      "Architected a real-time production monitoring system: 24+ Raspberry Pi devices via REST into SQL Server, live operator dashboards (PHP 8, JavaScript, jQuery, Bootstrap); cut data delay from days to hours.",
      "Built a shift-management portal (PHP, JavaScript, jQuery, Bootstrap 5, FullCalendar.io) for 70+ staff across 15+ companies' sites; cut shift assignment from nearly a full day to about 15 minutes.",
      "Built a 30,000+ product catalog portal, recommending NoSQL over tables with 100+ fields; secured it with hashed passwords, brute-force protection and parameterized queries.",
    ],
    technologies: [
      "PHP 8",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "SQL Server",
      "REST APIs",
      "React Native",
      "NoSQL",
    ],
  },
  {
    id: "zucchetti",
    company: "Zucchetti",
    title: "Full Stack Developer",
    start: "2022-10",
    end: "2023-02",
    location: "Lodi, Italy",
    bullets: [
      "Joined a Research and Development team after a two-month technical training (Java, SQL, Linux).",
      "Built enterprise portal interfaces (mainly forms) in JavaScript with the company's internal interface tool; wrote database queries for data extraction and indexing.",
      "Followed the full develop, test and release cycle under ISO/IEC 27001 and ISO 9001 processes.",
    ],
    technologies: ["JavaScript", "SQL", "Linux", "ISO 27001 / 9001"],
  },
];

export const education: EducationItem[] = [
  {
    id: "iis-galilei",
    qualification: "Diploma in Information Technology",
    institution: "IIS Galileo Galilei",
    location: "Crema, Italy",
    startYear: 2017,
    endYear: 2022,
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "devops-labs",
    name: "DevOps Engineer full course and certification",
    issuer: "DevOpsLabs",
    status: "In progress",
  },
  {
    id: "claude-academy",
    name: "Claude Code 101 and Use Claude in your codebase",
    issuer: "Claude Academy",
    status: "In progress",
  },
];

export const projects: Project[] = [
  {
    id: "crypto-tracker",
    name: "Crypto Tracker",
    outcome:
      "Self-hosted portfolio tracker that turns raw crypto transactions into cost basis, profit and loss, and a yearly tax report.",
    role: "Personal project",
    year: "2026",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "decimal.js",
      "Recharts",
      "Vitest",
      "Playwright",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
    problem:
      "Working out cost basis by hand breaks down once swaps, transfers, staking rewards and fees paid in other assets pile up, and the answer depends on the accounting method.",
    approach:
      "A cost-basis engine replays transactions in date order and builds lots under FIFO, LIFO or average cost, fed by Kraken CSV imports and Kraken's public price ticker.",
    result:
      "Side-by-side strategy comparison, realized and unrealized profit and loss, and a yearly tax report exported to CSV or JSON. Unit tests (Vitest), integration tests against real PostgreSQL and end-to-end tests (Playwright), all running in GitHub Actions CI. Ships as a multi-stage Docker image on GitHub Container Registry, with Kubernetes manifests validated in CI. Scoped to Kraken CSV today; not a substitute for professional tax advice.",
    decisions: [
      "Cost-basis engine with FIFO, LIFO and average cost, fees included in the basis",
      "decimal.js for every amount, so money math never uses floating point",
      "PostgreSQL as the source of truth; JSON backups are only an interchange format",
      "Prices stored in CHF, EUR and USD; portfolio valued in CHF",
      "Three test layers in CI: Vitest unit, real-Postgres integration, Playwright E2E",
      "Multi-stage Docker image published to GHCR; K8s manifests validated in CI",
    ],
    dataModel:
      "Transactions feed a lot ledger. The engine opens and closes lots under FIFO, LIFO or average cost (fees in the basis). Prisma maps the PostgreSQL schema; Zod validates imports; amounts use decimal.js. Prices are stored in CHF, EUR and USD; portfolio equity is valued in CHF.",
    improvements: [
      "Import adapters for exchange CSV formats beyond Kraken.",
      "More Vitest cases around fees paid in a different asset than the trade.",
    ],
    image: {
      src: "/images/projects/crypto-tracker",
      width: 1280,
      height: 800,
      alt: "Crypto Tracker dashboard showing total equity, profit, ROI, realized and unrealized profit and loss, and holdings in CHF",
    },
    repoUrl: "https://github.com/NikTailTech/crypto-tracker",
    ciUrl: "https://github.com/NikTailTech/crypto-tracker/actions",
  },
  {
    id: "arischiogatti",
    name: "Arischiogatti",
    outcome:
      "Public website for a cat-rescue association in Crema, designed and built end to end, donated, and handed over with training.",
    role: "Design and full stack development",
    year: "2025",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Drupal (headless)", "PHP", "Figma"],
    problem:
      "The Arischiogatti di Crema association shelters cats in need and finds them homes. It needed a public website with content the team can edit themselves.",
    approach:
      "Got the design approved in Figma, built the front end in Next.js and TypeScript with Tailwind CSS, and set up Drupal as a headless CMS so the team can edit content themselves.",
    result:
      "Live in production at arischiogatti.it, donated to the association; deployed on their hosting and trained a junior developer on editing and the codebase.",
    architecture: "Next.js front end (React, TypeScript) → content from headless Drupal (PHP)",
    image: {
      src: "/images/projects/arischiogatti",
      width: 1280,
      height: 800,
      alt: "Arischiogatti home page: a tabby cat photo behind the headline “Ogni zampa merita una seconda occasione” and a button to meet the cats",
    },
    liveUrl: "https://arischiogatti.it/",
  },
  {
    id: "finance-tracker",
    name: "Finance Tracker",
    outcome:
      "Self-hosted finance app for an Italian–Swiss setup, with EUR and CHF accounts and balances derived from a ledger.",
    role: "Personal project",
    year: "2026",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod", "decimal.js", "Docker", "Kubernetes"],
    problem:
      "With EUR and CHF accounts split into budget envelopes, money moves between accounts, envelopes and currencies every month. Counting those moves as income or spending distorts the numbers.",
    approach:
      "A ledger model where every balance is computed from transactions and transfers, never stored. Transfers and EUR–CHF conversions are their own entity, separate from income and expenses.",
    result:
      "A dashboard with FX-aware net worth and balances per account and envelope, deployable with Docker Compose or on self-hosted Kubernetes with health checks and persistent PostgreSQL. Personal project; not a bank-grade ledger.",
    decisions: [
      "Ledger-based balances: no stored totals that can drift out of sync",
      "Amounts stored as Decimal(19,4) and handled with decimal.js",
      "EUR–CHF conversions use a configurable rate and never count as income or expense",
      "Standalone Next.js build with Docker Compose and Kubernetes manifests, probed on /api/health",
    ],
    dataModel:
      "Accounts hold envelopes. Income and expense transactions post to an envelope. Transfers and EUR–CHF conversions are a separate entity and never count as income or expense. Balances are derived from the ledger, never stored as totals.",
    diagram: `Account (EUR | CHF)
  └── Envelope (Needs | Play | Investment | Savings)

Income / expense  →  posts to an envelope
Transfer / FX     →  separate entity (not income or expense)
Balance           =  sum(ledger entries)  // never stored`,
    improvements: [
      "Richer reporting beyond the dashboard balances per account and envelope.",
      "Clearer operator docs for the Docker Compose and Kubernetes manifests outside this homelab.",
    ],
    image: {
      src: "/images/projects/finance-tracker",
      width: 1280,
      height: 800,
      alt: "Finance Tracker dashboard showing EUR and CHF account totals, each account split into Needs, Play, Investment and Savings",
    },
    repoUrl: "https://github.com/NikTailTech/finance-tracker",
  },
];

export const contact = {
  heading: "Let’s talk",
  body: "Hiring for a Full Stack role in Switzerland, or remote from Switzerland? Email is the fastest way to reach me; LinkedIn works too.",
  mailtoSubject: "Professional inquiry — portfolio",
  mailtoBody: `Hi Nicholas,

I came across your portfolio and would like to get in touch.

Role / opportunity:
Company / context:
Timeline:

Best regards,
`,
};

export const seo: Seo = {
  siteUrl: "https://niktailtech.github.io",
  // Prefer full stack + TypeScript in ≤60 chars; React/Next.js/testing live in the description.
  title: "Nicholas Codazzi – Full Stack Engineer (TypeScript)",
  description:
    "Full Stack Engineer in Ticino, Switzerland. TypeScript, React, Next.js and testing; open to roles in Switzerland or remote from Switzerland.",
  keywords: [
    "Nicholas Codazzi",
    "Full Stack Engineer",
    "Full Stack Engineer Ticino",
    "TypeScript",
    "React",
    "Next.js",
    "Testing",
    "PostgreSQL",
    "Drupal",
    "React Native",
    "Lugano",
    "Zurich",
  ],
  ogImage: {
    src: "/images/og-image.png",
    width: 1200,
    height: 630,
    alt: "Nicholas Codazzi, Full Stack Engineer: TypeScript, React, Next.js and Testing. Ticino, Switzerland.",
  },
  locale: "en_US",
};
