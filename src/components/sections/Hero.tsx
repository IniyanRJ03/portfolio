import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site, stats } from "@/data/site";
import { HeroStack } from "@/components/HeroStack";
import { LocalTime } from "@/components/LocalTime";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36" aria-labelledby="hero-title">
      {/* soft background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative container-x">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <Reveal y={12} className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2/70 px-3 py-1.5 text-[13px] text-ink-2">
                <span className="size-2 animate-pulse-dot rounded-full bg-green-500" aria-hidden />
                {site.availability}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2/70 px-3 py-1.5 text-[13px] text-ink-2">
                {site.location} · <LocalTime />
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1
                id="hero-title"
                className="display mt-7 max-w-[14ch] text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[0.94]"
              >
                I build software <span className="font-serif font-normal tracking-[-0.02em] italic">and the</span>{" "}
                <span className="mark">businesses</span> that run on it.
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.65] text-ink-2 sm:text-lg">
                I&apos;m <strong className="font-semibold text-ink">Iniyan Manimaran</strong>, a Software Engineering
                graduate from the University of Plymouth with 2+ years shipping production apps in{" "}
                <strong className="font-semibold text-ink">TypeScript, React and Next.js</strong>. I run my own lounge,
                CueZone, on software I wrote, and build websites and systems for businesses across Sri Lanka.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[15px] font-medium text-onlime transition-colors hover:bg-lime/85"
                >
                  See selected work
                  <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper-2/60 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-lime hover:text-lime"
                >
                  Email me
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <HeroStack />
          </div>
        </div>

        <Reveal delay={0.1}>
          <dl className="mt-16 grid grid-cols-2 border-t border-line lg:mt-20 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end py-6 pr-4 ${i % 2 === 1 ? "border-l border-line pl-5" : ""} ${
                  i >= 2 ? "border-t border-line lg:border-t-0" : ""
                } ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}
              >
                <dt className="mt-2 max-w-[22ch] text-[14px] leading-snug text-ink-2">{s.label}</dt>
                <dd className="display text-5xl leading-none sm:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
