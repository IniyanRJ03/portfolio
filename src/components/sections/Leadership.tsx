import { leadership } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Leadership() {
  return (
    <section id="leadership" className="border-t border-line py-24 sm:py-32" aria-labelledby="leadership-title">
      <div className="container-x">
        <SectionHeader
          id="leadership-title"
          index="05"
          label="Leadership & management"
          title={
            <>
              More than code. <span className="font-serif font-normal italic">I run things.</span>
            </>
          }
          aside="Running a venue, a studio and film sets taught me the parts of engineering that aren't on a ticket: people, priorities, clients and deadlines."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2 lg:mt-20">
          {leadership.map((l, i) => (
            <Reveal as="li" key={l.title} delay={(i % 2) * 0.06} className="group bg-paper p-7 transition-colors hover:bg-paper-2 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-lime">{l.tag}</p>
                <span className="font-mono text-[12px] text-ink-3" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.03em]">
                {l.title}
              </h3>
              <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.7] text-ink-2">{l.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
