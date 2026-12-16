export type Project = {
  slug: string;
  name: string;
  kind: string;
  year?: string;
  summary: string;
  role: string;
  client: string;
  location: string;
  stack: string[];
  image?: string;
  /** Tailwind-friendly CSS colour used for the case-study accent. */
  tint: string;
  live?: { href: string; label: string };
  status: "Live" | "In use" | "Demo" | "Shipped" | "Offline";
  featured?: boolean;
  /** Case-study content. Projects without it link straight out. */
  study?: {
    intro: string;
    problem: string;
    built: { title: string; body: string }[];
    notes: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "cuezone",
    name: "CueZone",
    kind: "Venture · Platform · Website",
    summary:
      "The software behind my own gaming lounge: staff platform with role-based access, session timing and billing, plus the public site that brings people in.",
    role: "Founder, product owner, sole engineer",
    client: "My own business",
    location: "Batticaloa, Sri Lanka",
    stack: ["React", "TypeScript", "Firebase", "RBAC", "Next.js", "Local SEO"],
    image: "/work/cuezone.webp",
    tint: "#ff2d9b",
    live: { href: "https://www.cuezone.site", label: "cuezone.site" },
    status: "Live",
    featured: true,
    study: {
      intro:
        "CueZone is an indoor gaming lounge I founded: two pool tables, PS5 multiplayer and chess under one roof. I didn't buy software to run it. I wrote it.",
      problem:
        "A lounge that bills by time needs to know, at every moment, which table or console is running, who started it, what the rate is and what's owed. Paper and memory don't survive a busy Saturday, and staff shouldn't be able to change the numbers after the fact.",
      built: [
        {
          title: "Management platform",
          body: "Staff sign in with their own accounts. Role-based access decides who can open sessions, apply discounts or see revenue. Bookings, live session timers and billing all live in one place.",
        },
        {
          title: "Public website",
          body: "cuezone.site is the front door: games, PS5 line-up, reviews, FAQ and directions, built for local search with structured data so the lounge shows up when people nearby look for things to do.",
        },
        {
          title: "Event tooling",
          body: "For the GTA VI launch event I built a counter app: it tracks qualifying hours on pool and PS5, hands out 8 seats first come first served, and keeps a waitlist that reshuffles itself when an entry drops below target.",
        },
      ],
      notes: [
        "Live in production at a working business",
        "Built, deployed and maintained solo",
        "Real customers and real billing, so edge cases matter",
      ],
    },
  },
  {
    slug: "chriz-travels",
    name: "Chriz Travels",
    kind: "Client · Tourism website",
    summary:
      "Tour operator site for private Sri Lanka holidays, with a password-protected gallery admin that publishes albums with no redeploy.",
    role: "Design, build, SEO and deployment",
    client: "Chriz Travels, Negombo & Singapore",
    location: "Sri Lanka",
    stack: ["Next.js 16", "Tailwind CSS 4", "Cloudflare Pages", "Cloudflare R2", "Pages Functions"],
    image: "/work/chriztravels.webp",
    tint: "#e8b84a",
    live: { href: "https://chriztravels.com", label: "chriztravels.com" },
    status: "Live",
    featured: true,
    study: {
      intro:
        "Chriz Travels plans private, tailor-made Sri Lanka holidays with local chauffeur guides. They needed a site that sells the trips and that they can keep fresh themselves.",
      problem:
        "Tour photos arrive every week, but a static site normally needs a developer and a redeploy for every new album. Hosting also had to stay free, and the site had to rank for the many ways travellers search for Sri Lanka tours.",
      built: [
        {
          title: "Static site, fast everywhere",
          body: "Next.js 16 exported as plain HTML, CSS and JS and served from Cloudflare Pages: no server to pay for or patch, with packages, gallery, about and contact pages.",
        },
        {
          title: "Gallery admin without redeploys",
          body: "A /admin screen backed by Cloudflare Pages Functions and an R2 bucket. The client drags in 100+ photos at once; albums appear on the live site within about a minute.",
        },
        {
          title: "Uploads resized in the browser",
          body: "Photos are converted to WebP (around 250 KB, plus a 640 px thumbnail) before they leave the browser, so the free 10 GB tier holds roughly 40,000 photos.",
        },
        {
          title: "Search landing pages",
          body: "Dedicated pages for airport transfers, wildlife, cultural, beach and family tours, private drivers and more, each with its own metadata and FAQs. A currency switcher shows prices in the visitor's currency.",
        },
      ],
      notes: [
        "Zero hosting cost for the client",
        "Client publishes content without a developer",
        "Built for search intent, not just looks",
      ],
    },
  },
  {
    slug: "lord-of-beach",
    name: "Lord of Beach Resort",
    kind: "Client · Hospitality website",
    summary:
      "Website for a beachside guest house and meditation centre near Kallady Beach, built to turn local searches into Booking.com stays.",
    role: "Design, build and local SEO",
    client: "Lord of Beach Resort & Meditation Centre",
    location: "Navalady, Batticaloa",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Local SEO", "Structured data"],
    image: "/work/lordofbeach.webp",
    tint: "#4f6b3a",
    live: { href: "https://lordofbeachresort.site", label: "lordofbeachresort.site" },
    status: "Live",
    featured: true,
    study: {
      intro:
        "A calm guest house on the eastern coast with a yoga and meditation hall. Most guests find it by searching for somewhere to stay in Batticaloa, so the site had to be found first and look good second.",
      problem:
        "Small guest houses depend on Booking.com and word of mouth. A website only earns its keep if it ranks for the phrases travellers actually use (Kallady, Navalady, rooms for rent, beach resort) and makes booking one tap away.",
      built: [
        {
          title: "Editorial design that fits the place",
          body: "Quiet serif typography, real photos of the rooms and the beach, and clear paths to Rooms, Experiences, Meditation & Yoga and Gallery.",
        },
        {
          title: "Local-search landing pages",
          body: "Guest-house pages targeting the specific searches around Kallady and Navalady, each with its own metadata, sitemap entries and structured data.",
        },
        {
          title: "Straight to booking",
          body: "Booking.com calls to action in the header and hero, so ready-to-book visitors never hunt for the button.",
        },
      ],
      notes: [
        "Live in production",
        "Built around how guests actually search",
        "Owner-friendly content structure",
      ],
    },
  },
  {
    slug: "zonedev",
    name: "ZoneDev",
    kind: "Venture · Studio website",
    summary:
      "My web and software studio. The site sells websites, POS and inventory systems, and includes live demos prospects can try themselves.",
    role: "Founder, design and engineering",
    client: "My own studio",
    location: "Batticaloa, Sri Lanka",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Local SEO", "Interactive demos"],
    image: "/work/zonedev.webp",
    tint: "#185adb",
    live: { href: "https://zonedev.site", label: "zonedev.site" },
    status: "Live",
    featured: true,
    study: {
      intro:
        "ZoneDev is how I build for other businesses: websites, retail POS and billing, inventory systems, local SEO and Google Business Profile setup for companies in the Eastern Province and beyond.",
      problem:
        "Small business owners don't buy software from a feature list. They need to see it working with their own name on it before they believe it's for them.",
      built: [
        {
          title: "Interactive POS demo",
          body: "An in-browser point-of-sale simulator with offline-ready checkout, barcode scanning and a thermal receipt preview, so shop owners can try it at the counter.",
        },
        {
          title: "Instant website preview",
          body: "Prospects type their company name and see four tailored industry layouts on the spot.",
        },
        {
          title: "A full editorial design system",
          body: "Documented colour tokens, type scale and layout rules, plus a library of service and location landing pages for search.",
        },
      ],
      notes: [
        "Studio brand, site and sales tooling built in-house",
        "Real client case studies: CueZone and Lord of Beach",
        "Ranks for local software and web searches",
      ],
    },
  },
  {
    slug: "garagestock",
    name: "GarageStock",
    kind: "Product · Inventory PWA",
    summary:
      "Mobile-first inventory system for auto workshops and spare-parts stores, installable as an app and usable offline.",
    role: "Product design and engineering",
    client: "ZoneDev product",
    location: "Batticaloa, Sri Lanka",
    stack: ["Next.js", "TypeScript", "Firebase Auth", "Firestore offline", "PWA"],
    tint: "#0f1b3d",
    status: "Shipped",
    study: {
      intro:
        "Workshops lose money on parts they think they have. GarageStock keeps stock counts on the phone already in the mechanic's pocket.",
      problem:
        "Workshops have patchy internet, a counter phone rather than a PC, and an owner who wants control over who can change stock.",
      built: [
        {
          title: "Works offline",
          body: "Firestore offline persistence keeps the app usable when the connection drops, and syncs when it comes back.",
        },
        {
          title: "Owner and staff roles",
          body: "The first account becomes the owner, who creates staff accounts. Firestore rules enforce what each role can change.",
        },
        {
          title: "Installable and local",
          body: "A PWA with home-screen icons, LKR currency formatting and DD/MM/YYYY dates, served as a static export with no server to run.",
        },
      ],
      notes: ["Static export plus Firebase, so near-zero running cost", "Designed phone-first", "Built under ZoneDev"],
    },
  },
  {
    slug: "corset-and-cravat",
    name: "Corset & Cravat",
    kind: "Client · Coffee house website",
    summary:
      "Atmospheric single-deployment site for a Victorian-styled coffee house. Copy, design and animation handled solo.",
    role: "Copy, design and build",
    client: "Corset & Cravat Coffee House",
    location: "Batticaloa, Sri Lanka",
    stack: ["Next.js", "React", "TypeScript", "Responsive UI"],
    image: "/work/corset.webp",
    tint: "#c9a45c",
    status: "Shipped",
  },
  {
    slug: "ember-and-oak",
    name: "Ember & Oak",
    kind: "Concept · Restaurant website",
    summary:
      "Restaurant landing page that shows hospitality clients what a clean reservation and contact flow looks like.",
    role: "Design and build",
    client: "Demo for hospitality clients",
    location: "Concept",
    stack: ["React", "UI/UX", "Reservation flow"],
    image: "/work/ember.webp",
    tint: "#c4561f",
    live: { href: "https://ember-restaurant-demo-five.vercel.app", label: "ember-restaurant-demo-five.vercel.app" },
    status: "Demo",
  },
  {
    slug: "e-com-md",
    name: "E-Com-MD",
    kind: "Mobile · E-commerce app",
    summary: "Cross-platform shopping app built end to end in Flutter: product catalogue, cart and checkout flow.",
    role: "Design and build",
    client: "Personal project",
    location: "iOS & Android",
    stack: ["Flutter", "Dart"],
    tint: "#6d5bd0",
    status: "Shipped",
  },
  {
    slug: "huntsman-optics",
    name: "Huntsman Optics",
    kind: "Client · Product catalogue",
    summary:
      "Catalogue site for an optics retailer, with structured product detail pages for thermal scopes such as the HikMicro Lynx range.",
    role: "Build",
    client: "Optics retailer",
    location: "Catalogue",
    stack: ["React", "Product catalogue"],
    tint: "#3c6e57",
    status: "Offline",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
