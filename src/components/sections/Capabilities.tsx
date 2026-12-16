import { capabilities, principles } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Capabilities() {
  return (
    <section id="stack" className="border-t border-line bg-paper-2/60 py-24 sm:py-32" aria-labelledby="stack-title">
      <div className="container-x">
        <SectionHeader
          id="stack-title"
          index="03"
          label="Toolbelt"
          title={
            <>
              What I build <span className="font-serif font-normal italic">with.</span>
            </>
          }
          aside="TypeScript end to end, Next.js on the front, Firebase or Node behind it, and whatever hosting keeps the client's bill near zero."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 [&>*]:bg-paper">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 0.05} className="group p-6 transition-colors hover:!bg-paper-2 sm:p-7">
              <p className="eyebrow text-ink-2">{c.title}</p>
              <ul className="mt-5 space-y-2">
                {c.items.map((item) => (
                  <li key={item} className="text-[17px] font-medium tracking-[-0.01em]">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="mt-28">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-ink-2">
              <span className="text-ink">04</span>
              <span className="h-px w-8 bg-ink/25" aria-hidden />
              How I work
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal
                key={p.title}
                delay={(i % 2) * 0.06}
                className="group relative overflow-hidden rounded-[1.5rem] border border-line bg-paper p-7 transition-colors duration-300 hover:border-lime/50 sm:p-9"
              >
                <span
                  className="pointer-events-none absolute -top-6 right-4 font-serif text-[9rem] leading-none text-ink/[0.07] italic transition-colors duration-300 group-hover:text-lime"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative text-2xl font-semibold tracking-[-0.025em]">{p.title}</h3>
                <p className="relative mt-3 max-w-[52ch] text-[16px] leading-[1.7] text-ink-2">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
