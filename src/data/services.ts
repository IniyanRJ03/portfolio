export type IconName =
  | "globe"
  | "refresh"
  | "code"
  | "rocket"
  | "wrench"
  | "compass"
  | "gauge"
  | "boxes";

/** Short "ways to work together" cards near the top of the page. */
export const engagements: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "globe",
    title: "Full website build",
    body: "Blank page to live site: structure, design, build, launch. One person accountable for all of it.",
  },
  {
    icon: "refresh",
    title: "Refresh or rebuild",
    body: "Your current site, modernised: faster, clearer and easier to use on a phone.",
  },
  {
    icon: "code",
    title: "Frontend for teams",
    body: "Extra senior hands for agencies, designers and product teams shipping in React and Next.js.",
  },
  {
    icon: "rocket",
    title: "Campaign pages",
    body: "One page, one goal. Built for launches, offers and ads that need people to act.",
  },
  {
    icon: "wrench",
    title: "Care plans",
    body: "Updates, fixes, content changes and check-ups after launch, so the site never goes stale.",
  },
  {
    icon: "compass",
    title: "Technical advice",
    body: "A second opinion on stack, hosting, SEO or a quote you've been given, before you commit.",
  },
];

export type Service = {
  slug: string;
  icon: IconName;
  name: string;
  tags: string[];
  pitch: string;
  idealFor: string;
  fixes: string;
  includes: string[];
  excludes: string[];
  proof?: { label: string; href: string }[];
};

export const services: Service[] = [
  {
    slug: "company-websites",
    icon: "globe",
    name: "Company websites",
    tags: ["Plan", "Design", "Build", "Launch"],
    pitch:
      "A professional website that explains what you do, earns trust in the first few seconds and turns visitors into calls, messages and bookings.",
    idealFor: "Service businesses, hospitality, tourism and local brands",
    fixes: "No real web presence, a dated site nobody trusts, enquiries going to competitors",
    includes: [
      "Bespoke design around your brand, not a theme",
      "Looks right on every phone, tablet and desktop",
      "Up to 10 pages, planned around what customers ask",
      "Content you can edit yourself, via CMS or admin",
      "Enquiry forms plus WhatsApp and call buttons",
      "On-page SEO, speed tuning and Google Business Profile link-up",
      "Domain, hosting and launch handled for you",
    ],
    excludes: ["Complex web apps (see Business systems)", "Large online-store catalogues", "Running paid ad campaigns"],
    proof: [
      { label: "Lord of Beach Resort", href: "/work/lord-of-beach" },
      { label: "Chriz Travels", href: "/work/chriz-travels" },
    ],
  },
  {
    slug: "campaign-pages",
    icon: "rocket",
    name: "Campaign & launch pages",
    tags: ["One goal", "Fast", "Measurable"],
    pitch:
      "A focused single page for a product launch, an event or an ad campaign: one message, one action, nothing in the way.",
    idealFor: "Launches, events, seasonal offers and paid campaigns",
    fixes: "Ads sending people to a busy homepage, low sign-ups, a message that gets lost",
    includes: [
      "Copy structure and layout built around a single action",
      "Mobile-first, because that's where ad traffic lands",
      "Lead form delivered to your email or WhatsApp",
      "Thank-you page and hooks for conversion tracking",
      "Share previews and meta tags that look right on social",
      "Lightweight build for fast first load",
      "Live on your domain or a subdomain",
    ],
    excludes: ["Multi-page websites", "Custom backend features", "Email marketing automation"],
  },
  {
    slug: "frontend-engineering",
    icon: "code",
    name: "Frontend engineering",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    pitch:
      "Production-grade interfaces built from your designs: typed, accessible and fast, in code your team will be happy to inherit.",
    idealFor: "Agencies, startups and product teams",
    fixes: "Designs stuck in Figma, inconsistent UI, slow screens, a frontend nobody wants to touch",
    includes: [
      "Faithful build from Figma or your design system",
      "Reusable, typed component architecture",
      "Accessible, keyboard-friendly interactions",
      "Motion and micro-interaction polish",
      "API, CMS and auth integration",
      "Core Web Vitals and performance budgets",
      "Readable pull requests and code review",
    ],
    excludes: ["UX research from scratch", "Backend and database design (see Business systems)", "Infrastructure and DevOps"],
  },
  {
    slug: "redesigns",
    icon: "refresh",
    name: "Redesigns & rebuilds",
    tags: ["Modernise", "Restructure", "Speed up"],
    pitch:
      "Keep what already works, fix what doesn't. A new look and a clean rebuild without losing the search rankings you've earned.",
    idealFor: "Established businesses with an ageing website",
    fixes: "Dated design, awkward on mobile, slow pages, falling enquiries",
    includes: [
      "Review of what your current site does well and badly",
      "Fresh visual design that still feels like you",
      "Clearer page structure and navigation",
      "Mobile-first rebuild on a modern stack",
      "Speed and image optimisation",
      "Redirects so existing links and rankings survive",
      "Careful switch-over with no downtime",
    ],
    excludes: ["New features beyond the agreed scope", "Large platform migrations", "Backend system overhauls"],
  },
  {
    slug: "speed-and-search",
    icon: "gauge",
    name: "Speed & search visibility",
    tags: ["Core Web Vitals", "Technical SEO", "Local search"],
    pitch:
      "Make the site you already have load faster and show up more often, especially for searches near you.",
    idealFor: "Any website that should be getting more traffic",
    fixes: "Slow loading, poor Core Web Vitals, pages Google ignores, invisible in local search",
    includes: [
      "Core Web Vitals diagnosis and fixes",
      "Technical SEO audit: crawl errors, canonicals, indexing",
      "Titles, descriptions and heading structure",
      "Structured data (schema) for rich results",
      "Image compression and modern formats",
      "Sitemap, robots and Search Console setup",
      "Google Business Profile tune-up",
    ],
    excludes: ["Ongoing blog writing", "Link building", "Paid search management"],
    proof: [{ label: "CueZone", href: "/work/cuezone" }],
  },
  {
    slug: "business-systems",
    icon: "boxes",
    name: "Business systems & dashboards",
    tags: ["POS", "Inventory", "Bookings"],
    pitch:
      "Custom web software for the way your business actually runs: billing, stock, bookings and staff, on the phones and tablets you already own.",
    idealFor: "Shops, workshops, venues and growing teams",
    fixes: "Paper records, stock you can't trust, billing mistakes, no idea what happened yesterday",
    includes: [
      "Staff accounts with role-based permissions",
      "Billing, inventory or booking flows built around you",
      "Works on phone, tablet and desktop",
      "Offline support where the connection is patchy",
      "Daily reports and data exports",
      "Firebase or Node.js backend with secure rules",
      "Training and handover for your staff",
    ],
    excludes: ["Hardware supply (printers, scanners)", "Accounting and payroll software", "App Store / Play Store releases"],
    proof: [
      { label: "CueZone platform", href: "/work/cuezone" },
      { label: "GarageStock", href: "/work/garagestock" },
    ],
  },
  {
    slug: "care-plans",
    icon: "wrench",
    name: "Care & support plans",
    tags: ["Secure", "Up to date", "Looked after"],
    pitch:
      "Ongoing upkeep after launch, so your site stays fast, secure and current without you having to think about it.",
    idealFor: "Businesses, online shops and anyone without an in-house developer",
    fixes: "Broken pages nobody noticed, outdated content, no one to call when something goes wrong",
    includes: [
      "Regular updates and backups",
      "Uptime and security checks",
      "Text, image and price changes on request",
      "Bug fixes and small improvements",
      "Periodic speed check-ups",
      "Direct line to me on WhatsApp",
    ],
    excludes: ["Full redesigns", "Large new features", "Third-party subscription costs"],
  },
];

export const steps = [
  {
    title: "Talk",
    body: "A short call or WhatsApp chat about what you need, who it's for and what success looks like.",
  },
  {
    title: "Scope & quote",
    body: "A written scope that spells out what's included and what isn't, with a clear price before any work starts.",
  },
  {
    title: "Build in the open",
    body: "You follow progress on a live preview link and give feedback as it takes shape, not at the very end.",
  },
  {
    title: "Launch & handover",
    body: "I deploy, connect your domain, check everything on real devices and show you how to run it.",
  },
];

export const promises = ["Business-first", "Fast by default", "Talk to the builder", "Launch included"];
