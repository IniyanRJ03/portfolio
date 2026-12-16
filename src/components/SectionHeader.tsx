import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  dark?: boolean;
  id?: string;
};

export function SectionHeader({ index, label, title, aside, dark, id }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-8">
        <p className={`eyebrow flex items-center gap-3 ${dark ? "text-white/55" : "text-ink-2"}`}>
          <span className={dark ? "text-lime" : "text-ink"}>{index}</span>
          <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-ink/25"}`} aria-hidden />
          {label}
        </p>
        <h2 id={id} className="display mt-5 text-[clamp(2.4rem,5.6vw,4.75rem)] leading-[0.98]">
          {title}
        </h2>
      </Reveal>
      {aside && (
        <Reveal delay={0.08} className="lg:col-span-4 lg:pb-2">
          <div className={`max-w-[42ch] text-[16px] leading-relaxed ${dark ? "text-white/65" : "text-ink-2"}`}>
            {aside}
          </div>
        </Reveal>
      )}
    </div>
  );
}
