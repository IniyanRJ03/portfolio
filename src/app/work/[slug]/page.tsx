import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BrowserFrame } from "@/components/BrowserFrame";
import { Reveal } from "@/components/Reveal";

const studies = projects.filter((p) => p.study);

export function generateStaticParams() {
  return studies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.study) return {};
  return {
    title: `${p.name} case study`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.name} case study | ${site.name}`, description: p.summary, url: `/work/${p.slug}` },
  };
}

export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <>
      <Navbar />
      <main id="main">
        <Suspense fallback={<div className="min-h-dvh" />}>
          <CaseStudy params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.study) notFound();
  const study = p.study;

  const idx = studies.findIndex((s) => s.slug === p.slug);
  const next = studies[(idx + 1) % studies.length];

  return (
    <>
        <header
          className="relative overflow-hidden pt-28 pb-14 sm:pt-36"
          style={{ background: `radial-gradient(ellipse 80% 60% at 70% 0%, color-mix(in oklab, ${p.tint} 22%, transparent), transparent 70%), var(--paper)` }}
        >
          <div className="container-x">
            <Reveal y={10}>
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-2/60 px-4 py-2 text-[14px] text-ink-2 transition-colors hover:border-lime hover:text-lime"
              >
                <ArrowLeft className="size-4" aria-hidden /> All work
              </Link>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="eyebrow mt-10 text-ink-2">{p.kind}</p>
              <h1 className="display mt-4 text-[clamp(3.2rem,10vw,9rem)] leading-[0.9]">{p.name}</h1>
              <p className="mt-6 max-w-[40ch] text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.45] tracking-[-0.01em] text-ink-2">
                {p.summary}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 md:grid-cols-4">
                <Meta label="Role" value={p.role} />
                <Meta label="Client" value={p.client} />
                <Meta label="Where" value={p.location} />
                <div>
                  <dt className="eyebrow text-ink-2">Status</dt>
                  <dd className="mt-2 text-[15px] font-medium">
                    {p.live ? (
                      <a
                        href={p.live.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-lime/50 underline-offset-4 hover:decoration-lime"
                      >
                        {p.status} · {p.live.label} <ArrowUpRight className="size-4" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      p.status
                    )}
                  </dd>
                </div>
              </dl>
            </Reveal>

            {p.image && p.live && (
              <Reveal delay={0.15} className="mt-14">
                <BrowserFrame src={p.image} alt={`${p.name} homepage`} url={p.live.label} priority sizes="(min-width: 1344px) 1250px, 94vw" />
              </Reveal>
            )}
          </div>
        </header>

        <section className="py-20 sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow text-ink-2">Overview</p>
            </Reveal>
            <div className="space-y-10 lg:col-span-8">
              <Reveal>
                <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] leading-[1.4] tracking-[-0.015em]">{study.intro}</p>
              </Reveal>
              <Reveal>
                <h2 className="eyebrow text-ink-2">The problem</h2>
                <p className="mt-4 text-[17px] leading-[1.75] text-ink-2">{study.problem}</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-paper-2/60 py-20 sm:py-28" aria-labelledby="built-title">
          <div className="container-x">
            <Reveal>
              <h2 id="built-title" className="display text-[clamp(2.2rem,5vw,4rem)] leading-none">
                What I <span className="font-serif font-normal italic">built.</span>
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-4 md:grid-cols-2">
              {study.built.map((b, i) => (
                <Reveal as="li" key={b.title} delay={(i % 2) * 0.06} className="rounded-[1.5rem] border border-line bg-paper p-7 sm:p-9">
                  <span className="font-mono text-[12px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.025em]">{b.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-ink-2">{b.body}</p>
                </Reveal>
              ))}
            </ol>

            <div className="mt-16 grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <h2 className="eyebrow text-ink-2">Stack</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-[14px]">
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.06} className="lg:col-span-8">
                <h2 className="eyebrow text-ink-2">Outcome</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {study.notes.map((n) => (
                    <li key={n} className="flex items-center gap-4 py-4 text-[18px] font-medium tracking-[-0.01em]">
                      <span className="size-2 shrink-0 rounded-full" style={{ background: p.tint }} aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-x">
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-wrap items-end justify-between gap-6 rounded-[1.75rem] border border-line bg-paper-2 p-8 text-ink transition-colors hover:border-lime/50 sm:p-12"
            >
              <span>
                <span className="eyebrow text-ink-2">Next case study</span>
                <span className="display mt-3 block text-[clamp(2.5rem,7vw,5.5rem)] leading-none">{next.name}</span>
              </span>
              <span className="grid size-16 place-items-center rounded-full bg-lime text-onlime transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="size-6" aria-hidden />
              </span>
            </Link>
          </div>
        </section>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow text-ink-2">{label}</dt>
      <dd className="mt-2 text-[15px] font-medium">{value}</dd>
    </div>
  );
}
