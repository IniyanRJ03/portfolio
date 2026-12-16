import { ventures } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32" aria-labelledby="about-title">
      <div className="container-x">
        <SectionHeader
          id="about-title"
          index="02"
          label="About"
          title={
            <>
              Engineer by degree. <span className="font-serif font-normal italic">Founder by habit.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[clamp(1.35rem,2.2vw,1.7rem)] leading-[1.4] tracking-[-0.015em]">
                Most engineers hand their work to someone else to run. I usually{" "}
                <span className="mark">am</span> the someone else.
              </p>
              <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-ink-2">
                <p>
                  I started CueZone, an indoor gaming lounge, and wrote the system that runs it: staff accounts,
                  role-based access, bookings, session timers and billing. That taught me more about production
                  software than any course: when the code is wrong, the till is wrong.
                </p>
                <p>
                  Through ZoneDev I build the same kind of thing for other people: tourism, hospitality and retail
                  sites that rank locally, plus POS and inventory tools for shops and workshops. Away from the
                  keyboard I direct short films with 0b prod house, which is where my eye for pacing, detail and
                  polish comes from.
                </p>
                <p>
                  I&apos;m looking for a remote engineering role on a product team that ships often, and I take on a
                  few freelance builds alongside.
                </p>
              </div>
            </div>
          </Reveal>

          <ol className="lg:col-span-7" aria-label="Ventures and education">
            {ventures.map((v, i) => (
              <Reveal as="li" key={v.org} delay={i * 0.05} className="group border-t border-line py-8 last:border-b">
                <div className="grid gap-4 sm:grid-cols-[150px_1fr]">
                  <div>
                    <p className="font-mono text-[12px] text-ink-2">{v.period}</p>
                    <p className="mt-1 font-mono text-[12px] text-ink-3">{v.place}</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-[-0.025em]">
                      {v.org}
                      <span className="ml-2 font-serif text-[1.35rem] font-normal tracking-normal text-ink-2 italic">
                        {v.role}
                      </span>
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-[15.5px] leading-[1.7] text-ink-2">{v.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
