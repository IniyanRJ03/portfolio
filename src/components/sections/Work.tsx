import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, type Project } from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";
import { ProjectIndex } from "@/components/ProjectIndex";

export function Work() {
  return (
    <section id="work" className="py-24 sm:py-32" aria-labelledby="work-title">
      <div className="container-x">
        <SectionHeader
          id="work-title"
          index="01"
          label="Selected work"
          title={
            <>
              Shipped, live and <span className="font-serif font-normal italic">earning its keep.</span>
            </>
          }
          aside="Real products for real businesses, including two of my own. Each one was scoped, designed, built and deployed by me."
        />

        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-20">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <FeaturedCard project={p} />
            </Reveal>
          ))}
        </div>

        <div className="mt-28">
          <Reveal>
            <div className="flex items-end justify-between gap-6 border-b border-ink pb-4">
              <h3 className="display text-3xl sm:text-4xl">More builds</h3>
              <p className="eyebrow text-ink-2">{otherProjects.length} projects</p>
            </div>
          </Reveal>
          <ProjectIndex projects={otherProjects} />
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project: p }: { project: Project }) {
  return (
    <article className="group relative">
      <div
        className="relative overflow-hidden rounded-[1.75rem] p-5 pb-0 transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:p-8 sm:pb-0"
        style={{ background: `color-mix(in oklab, ${p.tint} 16%, var(--paper-2))` }}
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow rounded-full bg-black/45 px-2.5 py-1 text-white/80 backdrop-blur">{p.kind}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            <span className="size-1.5 rounded-full bg-green-400" aria-hidden /> {p.status}
          </span>
        </div>
        <div className="relative mt-6 aspect-[16/10.4] overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-paper-2 shadow-[0_-10px_40px_-15px_rgb(0_0_0/0.7)]">
          {p.image && (
            <Image
              src={p.image}
              alt={`${p.name} website homepage`}
              fill
              sizes="(min-width: 768px) 45vw, 92vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          )}
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h3 className="display text-3xl sm:text-[2.1rem]">
            <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[1.75rem]">
              {p.name}
            </Link>
          </h3>
          <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2">{p.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
            {p.stack.slice(0, 4).map((s) => (
              <li key={s} className="rounded-full border border-line px-2.5 py-1 text-[12px] text-ink-2">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <span
          className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-onlime"
          aria-hidden
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
    </article>
  );
}
