import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/data/site";
import { MotionProvider } from "@/components/MotionProvider";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software Engineer & Founder`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Iniyan Manimaran",
    "software engineer Sri Lanka",
    "full-stack developer",
    "Next.js developer",
    "React developer",
    "TypeScript",
    "Firebase",
    "remote developer",
    "CueZone",
    "ZoneDev",
    "0b prod house",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Software Engineer & Founder`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Software Engineer & Founder`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Software Engineer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Plymouth" },
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "Firebase", "Flutter", "Technical SEO"],
  sameAs: [site.socials.github, site.socials.youtube, site.socials.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrument.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-onlime"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppFab />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
