"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { films, upcomingFilm, type Film } from "@/data/films";
import { Reveal } from "./Reveal";

export function FilmGrid() {
  const [active, setActive] = useState<Film | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (active && !d.open) d.showModal();
    if (!active && d.open) d.close();
  }, [active]);

  return (
    <>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {films.map((f, i) => {
          const lead = i === 0;
          return (
            <Reveal key={f.slug} delay={(i % 3) * 0.06} className={lead ? "md:col-span-3" : ""}>
              <button
                type="button"
                onClick={() => setActive(f)}
                className={`group block h-full w-full overflow-hidden rounded-[1.5rem] border border-night-line bg-night-2 text-left transition-colors hover:border-white/25 ${
                  lead ? "md:grid md:grid-cols-[1.55fr_1fr]" : ""
                }`}
                aria-label={`Play ${f.title} (${f.year})`}
              >
                <div className="relative aspect-video overflow-hidden">
                  {f.image && (
                    <Image
                      src={f.image}
                      alt=""
                      fill
                      sizes={lead ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 30vw, 100vw"}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute inset-0 bg-night/25 transition-colors duration-300 group-hover:bg-night/45" aria-hidden />
                  <span
                    className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-lime text-onlime shadow-[0_0_40px_rgb(212_255_63/0.45)] transition-transform duration-300 group-hover:scale-110"
                    aria-hidden
                  >
                    <Play className="ml-0.5 size-6 fill-current" />
                  </span>
                </div>
                <div className={`flex flex-col p-5 sm:p-6 ${lead ? "md:justify-end md:p-10" : ""}`}>
                  <p className="font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
                    {f.year} · {f.format}
                  </p>
                  <p
                    className={`mt-2 font-serif leading-none italic transition-colors group-hover:text-lime ${
                      lead ? "text-[clamp(3rem,6vw,5.5rem)]" : "text-[2.4rem]"
                    }`}
                  >
                    {f.title}
                  </p>
                  <p className="mt-3 text-[14px] text-white/70">{f.role}</p>
                  {lead && <p className="mt-1 text-[14px] text-white/45">{f.note}</p>}
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-dashed border-night-line px-6 py-6 sm:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-lime uppercase">Next · {upcomingFilm.status}</p>
            <p className="mt-1 font-serif text-3xl italic">{upcomingFilm.title}</p>
          </div>
          <p className="text-[14px] text-white/60">{upcomingFilm.format}</p>
        </div>
      </Reveal>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && setActive(null)}
        className="m-auto w-[min(1100px,94vw)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        aria-label={active ? `${active.title} video` : "Film video"}
      >
        {active?.youtubeId && (
          <div>
            <div className="mb-3 flex items-center justify-between text-ink">
              <p className="font-serif text-2xl italic">
                {active.title} <span className="font-sans text-[14px] text-white/50 not-italic">{active.year}</span>
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="grid size-10 place-items-center rounded-full border border-white/20 hover:border-lime hover:text-lime"
                aria-label="Close video"
                autoFocus
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${active.title}, ${active.format}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
