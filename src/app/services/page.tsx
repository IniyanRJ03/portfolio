import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { engagements, promises, services, steps } from "@/data/services";
import { site } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceIcon } from "@/components/ServiceIcon";
import { WhatsappIcon } from "@/components/icons";
import { Contact } from "@/components/sections/Contact";

const description =
  "Website design and development, campaign landing pages, Next.js and React frontend work, redesigns, technical SEO, care plans and custom POS, inventory and booking systems, from a developer in Sri Lanka working worldwide.";

export const metadata: Metadata = {
  title: "Services: websites, web apps & SEO",
  description,
  alternates: { canonical: "/services" },
  keywords: [
    "web developer Sri Lanka",
    "website design Batticaloa",
    "Next.js developer for hire",
    "React frontend developer",
    "landing page design",
    "website redesign",
    "technical SEO",
    "Core Web Vitals optimisation",
    "website maintenance",
    "POS system developer",
    "inventory management software",
    "freelance web developer",
  ],
  openGraph: { title: `Services | ${site.name}`, description, url: "/services" },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name}, web development`,
  url: `${site.url}/services`,
  email: site.email,
  telephone: site.phoneDisplay,
  areaServed: ["Sri Lanka", "Worldwide (remote)"],
  provider: { "@type": "Person", name: site.name, url: site.url },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web development services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.pitch },
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        {/* ---------- intro ---------- */}
        <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36" aria-labelledby="services-title">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-48 right-[-10%] h-[520px] w-[720px] rounded-full bg-lime/[0.07] blur-[110px]"
          />
          <div className="relative container-x grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal y={12}>
                <p className="eyebrow flex items-center gap-3 text-ink-2">
                  <span className="size-1.5 rounded-full bg-lime" aria-hidden />
                  Services
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1
                  id="services-title"
                  className="display mt-6 max-w-[15ch] text-[clamp(2.7rem,6.6vw,5.8rem)] leading-[0.94]"
                >
                  Web work that <span className="font-serif font-normal italic">pays for</span>{" "}
                  <span className="mark">itself.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-7 max-w-[54ch] text-[17px] leading-[1.65] text-ink-2 sm:text-lg">
                  I design, build and look after websites and web software for businesses and product teams. Clean
                  code, quick pages and a clear scope, from the same person who&apos;ll answer your WhatsApp.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[15px] font-medium text-onlime transition-colors hover:bg-lime/85"
                  >
                    <WhatsappIcon className="size-4" /> Start a project
                    <span className="sr-only">(opens WhatsApp in a new tab)</span>
                  </a>
                  <Link
                    href="/#work"
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper-2/60 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-lime hover:text-lime"
                  >
                    See the work
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <ul className="mt-10 flex flex-wrap gap-2">
                  {promises.map((p) => (
                    <li
                      key={p}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2/70 px-3.5 py-2 text-[13px] text-ink-2"
                    >
                      <Check className="size-3.5 text-lime" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* process "ticket" */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative rounded-[1.75rem] border border-line bg-paper-2 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-ink-2">How a project runs</p>
                  <span className="font-mono text-[11px] text-lime">4 steps</span>
                </div>
                <ol className="mt-6">
                  {steps.map((s, i) => (
                    <li key={s.title} className="relative grid grid-cols-[2.25rem_1fr] gap-4 pb-6 last:pb-0">
                      {i < steps.length - 1 && (
                        <span className="absolute top-9 bottom-1 left-[1.05rem] w-px bg-line" aria-hidden />
                      )}
                      <span className="grid size-9 place-items-center rounded-full border border-line bg-paper font-mono text-[12px] text-lime">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-[17px] font-semibold tracking-[-0.01em]">{s.title}</p>
                        <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{s.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- engagement models ---------- */}
        <section className="border-t border-line py-20 sm:py-28" aria-labelledby="ways-title">
          <div className="container-x">
            <SectionHeader
              id="ways-title"
              index="01"
              label="Ways to work together"
              title={
                <>
                  Pick the shape <span className="font-serif font-normal italic">that fits.</span>
                </>
              }
              aside="Most projects start as one of these. Plenty turn into two."
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {engagements.map((e, i) => (
                <Reveal
                  as="li"
                  key={e.title}
                  delay={(i % 3) * 0.05}
                  className="group rounded-[1.5rem] border border-line bg-paper-2/50 p-6 transition-colors duration-300 hover:border-lime/50 hover:bg-paper-2 sm:p-7"
                >
                  <span className="grid size-11 place-items-center rounded-xl border border-line bg-paper text-lime transition-colors group-hover:bg-lime group-hover:text-onlime">
                    <ServiceIcon name={e.icon} className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{e.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{e.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- detailed services ---------- */}
        <section className="border-t border-line bg-night py-20 sm:py-28" aria-labelledby="detail-title">
          <div className="container-x">
            <SectionHeader
              id="detail-title"
              index="02"
              label="What's in each service"
              title={
                <>
                  Clear scope, <span className="font-serif font-normal italic">no surprises.</span>
                </>
              }
              aside="Every service lists what's included and what isn't, so we agree on the finish line before I start."
            />

            <nav aria-label="Jump to a service" className="mt-10 flex flex-wrap gap-2">
              {services.map((s) => (
                <a
                  key={s.slug}
                  href={`#${s.slug}`}
                  className="rounded-full border border-line px-3.5 py-2 text-[13px] text-ink-2 transition-colors hover:border-lime hover:text-lime"
                >
                  {s.name}
                </a>
              ))}
            </nav>

            <div className="mt-10 space-y-5">
              {services.map((s, i) => (
                <Reveal key={s.slug}>
                  <article
                    id={s.slug}
                    className="scroll-mt-24 rounded-[1.75rem] border border-line bg-paper-2/60 p-6 sm:p-8 lg:p-10"
                    aria-labelledby={`${s.slug}-title`}
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <div className="flex items-center gap-4">
                          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-onlime">
                            <ServiceIcon name={s.icon} className="size-5" />
                          </span>
                          <div>
                            <p className="font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</p>
                            <h3 id={`${s.slug}-title`} className="text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
                              {s.name}
                            </h3>
                          </div>
                        </div>
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Focus">
                          {s.tags.map((t) => (
                            <li key={t} className="rounded-full border border-lime/30 bg-lime/[0.06] px-2.5 py-1 font-mono text-[11px] text-lime">
                              {t}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-5 text-[16px] leading-[1.7] text-ink-2">{s.pitch}</p>
                        <dl className="mt-6 space-y-4 border-t border-line pt-6">
                          <div>
                            <dt className="eyebrow text-ink-3">Ideal for</dt>
                            <dd className="mt-1.5 text-[15px] font-medium">{s.idealFor}</dd>
                          </div>
                          <div>
                            <dt className="eyebrow text-ink-3">What it fixes</dt>
                            <dd className="mt-1.5 text-[15px] text-ink-2">{s.fixes}</dd>
                          </div>
                          {s.proof && (
                            <div>
                              <dt className="eyebrow text-ink-3">See it in action</dt>
                              <dd className="mt-2 flex flex-wrap gap-2">
                                {s.proof.map((p) => (
                                  <Link
                                    key={p.label}
                                    href={p.href}
                                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-lime underline decoration-lime/30 underline-offset-4 hover:decoration-lime"
                                  >
                                    {p.label} <ArrowRight className="size-3.5" aria-hidden />
                                  </Link>
                                ))}
                              </dd>
                            </div>
                          )}
                        </dl>
                      </div>

                      <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr] lg:col-span-7 lg:border-l lg:border-line lg:pl-10">
                        <div>
                          <h4 className="eyebrow text-ink-3">Included</h4>
                          <ul className="mt-4 space-y-2.5">
                            {s.includes.map((x) => (
                              <li key={x} className="flex gap-3 text-[15px] leading-snug">
                                <Check className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                                {x}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-col">
                          <h4 className="eyebrow text-ink-3">Not included</h4>
                          <ul className="mt-4 space-y-2.5">
                            {s.excludes.map((x) => (
                              <li key={x} className="flex gap-3 text-[14.5px] leading-snug text-ink-2">
                                <Minus className="mt-0.5 size-4 shrink-0 text-ink-3" aria-hidden />
                                {x}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={`${site.whatsappHref.split("?")[0]}?text=${encodeURIComponent(
                              `Hi Iniyan, I'd like to ask about ${s.name.toLowerCase()}.`,
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-lime/40 px-4 py-2.5 text-[14px] font-medium text-lime transition-colors hover:bg-lime hover:text-onlime sm:mt-auto"
                          >
                            Ask about this
                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                            <span className="sr-only">(opens WhatsApp in a new tab)</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Contact
          index="03"
          title={
            <>
              Have a project in mind? <span className="font-serif font-normal italic">Let&apos;s build it.</span>
            </>
          }
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
    </>
  );
}
