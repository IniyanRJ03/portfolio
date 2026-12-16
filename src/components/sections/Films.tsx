import { creativeStats, site } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { FilmGrid } from "@/components/FilmGrid";
import { YoutubeIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function Films() {
  return (
    <section
      id="films"
      className="dark-section grain relative overflow-hidden border-t border-line bg-night py-24 text-ink sm:py-32"
      aria-labelledby="films-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-lime/10 blur-[120px]"
      />
      <div className="relative container-x">
        <SectionHeader
          dark
          id="films-title"
          index="06"
          label="Beyond the code · Video & film"
          title={
            <>
              I also edit and <span className="font-serif font-normal text-lime italic">make films.</span>
            </>
          }
          aside={
            <>
              Alongside engineering I work as a video editor for creators and businesses, and in 2022 I founded 0b
              prod house to direct psychological-thriller shorts, handling VFX, 3D motion graphics and compositing
              myself. Same instinct as software: make the thing exist, then sweat the details.
            </>
          }
        />

        <Reveal>
          <dl className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-[1.5rem] border border-night-line bg-night-line">
            {creativeStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end bg-night-2 p-4 sm:p-7">
                <dt className="mt-2 text-[13px] leading-snug text-ink-2 sm:text-[14px]">{s.label}</dt>
                <dd className="display text-4xl leading-none text-lime sm:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <FilmGrid />

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-8">
          <p className="text-[15px] text-ink-2">
            Every film streams free on YouTube, with English subtitles where noted.
          </p>
          <a
            href={site.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 text-[14px] font-medium transition-colors hover:border-lime hover:text-lime"
          >
            <YoutubeIcon className="size-4" />
            {site.socials.youtubeHandle}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
