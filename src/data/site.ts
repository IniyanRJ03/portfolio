export const site = {
  name: "Iniyan Manimaran",
  shortName: "Iniyan",
  role: "Software Engineer & Founder",
  url: "https://iniyanmanimaranportfolio.vercel.app",
  description:
    "Software engineer from Sri Lanka shipping production apps in TypeScript, React and Next.js. Founder of CueZone, builder behind ZoneDev, and director at 0b prod house.",
  email: "rejiiniyan081@gmail.com",
  phoneDisplay: "+94 76 978 4969",
  phoneHref: "tel:+94769784969",
  whatsappHref: "https://wa.me/94769784969?text=Hi%20Iniyan%2C%20I%20saw%20your%20portfolio",
  location: "Sri Lanka",
  timeZone: "Asia/Colombo",
  availability: "Open to remote roles & freelance builds",
  socials: {
    github: "https://github.com/IniyanRJ03",
    githubHandle: "IniyanRJ03",
    youtube: "https://www.youtube.com/@0BProdHouse",
    youtubeHandle: "@0BProdHouse",
    instagram: "https://www.instagram.com/reji_iniyan",
    instagramHandle: "@reji_iniyan",
  },
} as const;

export const stats = [
  { value: "2+", label: "years shipping production software" },
  { value: "10+", label: "clients delivered for, in-office and freelance" },
  { value: "5", label: "websites live for real businesses" },
  { value: "3", label: "ventures founded and run" },
] as const;

export const creativeStats = [
  { value: "40+", label: "clients as a video editor" },
  { value: "10+", label: "YouTube channels edited for" },
  { value: "4", label: "films directed with 0b prod house" },
] as const;

export const leadership = [
  {
    tag: "Operations · CueZone",
    title: "Running a business day to day",
    body: "I run CueZone end to end: staff, pricing, customer experience and events. For the GTA VI launch I designed the qualifying rules, the 8-seat allocation and the waitlist, then built the software that enforced them.",
  },
  {
    tag: "Client delivery · 10+ clients",
    title: "Owning the client relationship",
    body: "Across an office role and my own studio I've worked directly with 10+ clients: gathering requirements, scoping and quoting, setting timelines, presenting progress and handing over with training.",
  },
  {
    tag: "Team lead · 0b prod house",
    title: "Leading creative crews",
    body: "On every film I lead a cast and crew from script to final cut: scheduling shoots, giving direction and keeping the whole team moving towards one release date.",
  },
  {
    tag: "Self-managed",
    title: "Delivering without a manager",
    body: "As the only engineer on my own products, I plan the roadmap, prioritise ruthlessly and ship. I set the deadlines and I hit them.",
  },
] as const;

export const ventures = [
  {
    period: "Ongoing",
    org: "CueZone",
    role: "Founder & sole engineer",
    place: "Batticaloa",
    body: "Founded an indoor gaming lounge (billiards, PS5, chess) and built the software it runs on: staff auth, role-based access, booking, session timing and billing. I'm still the only engineer.",
  },
  {
    period: "Ongoing",
    org: "ZoneDev",
    role: "Founder & lead developer",
    place: "Batticaloa",
    body: "A small web and software studio. I design, build and ship websites, POS and inventory systems, and local SEO for hospitality, retail and service businesses in Sri Lanka.",
  },
  {
    period: "2022 — Present",
    org: "0b prod house",
    role: "Founder & director",
    place: "Sri Lanka",
    body: "A creative production house. Directed psychological-thriller short films and handled VFX, 3D motion graphics and compositing for the music video UKKAARU.",
  },
  {
    period: "Graduated",
    org: "University of Plymouth",
    role: "BSc (Hons) Software Engineering",
    place: "Degree",
    body: "Software architecture, data structures, algorithms, databases and web application development. The foundation under everything above.",
  },
] as const;

export const capabilities = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Dart", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js (App Router)", "Tailwind CSS", "Motion", "Responsive UI"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Firebase Auth & Firestore", "Security rules & RBAC", "MongoDB", "MySQL"],
  },
  {
    title: "Cloud & shipping",
    items: ["Vercel", "Cloudflare Pages & R2", "PWAs", "Technical SEO", "Structured data"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Cross-platform UI"],
  },
  {
    title: "AI tooling",
    items: ["Anthropic API", "Model Context Protocol (MCP)", "Agentic workflows"],
  },
  {
    title: "Quality & workflow",
    items: ["Git", "Code review", "Agile", "Postman", "Playwright"],
  },
  {
    title: "Creative",
    items: ["Direction", "Editing", "VFX & compositing", "3D motion graphics"],
  },
] as const;

export const principles = [
  {
    title: "I've been the whole team.",
    body: "Running CueZone solo means nobody else takes the architecture, the 11pm bug or the deploy. I own the full lifecycle by default, and I like it that way.",
  },
  {
    title: "Product first, code second.",
    body: "CueZone, ZoneDev and 0b prod house all started with wanting something to exist. The code is how it gets there, so I care about who uses it and what it changes for them.",
  },
  {
    title: "Production, not tutorials.",
    body: "The CueZone platform runs a working business: real staff, real sessions, real billing. TypeScript, auth rules and edge cases are things I maintain, not things I read about.",
  },
  {
    title: "I learn by shipping.",
    body: "Every project here was scoped, built and deployed without a team to fall back on. New stack or tight deadline, my default is to build, measure and iterate.",
  },
] as const;
