import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/data/site";
import { CopyEmail } from "@/components/CopyEmail";
import { GithubIcon, InstagramIcon, WhatsappIcon, YoutubeIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

const channels = [
  {
    label: "WhatsApp",
    value: "Chat with me",
    href: site.whatsappHref,
    icon: WhatsappIcon,
    external: true,
  },
  {
    label: "Phone",
    value: site.phoneDisplay,
    href: site.phoneHref,
    icon: Phone,
  },
  {
    label: "Instagram",
    value: site.socials.instagramHandle,
    href: site.socials.instagram,
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: site.socials.githubHandle,
    href: site.socials.github,
    icon: GithubIcon,
    external: true,
  },
  {
    label: "Films",
    value: site.socials.youtubeHandle,
    href: site.socials.youtube,
    icon: YoutubeIcon,
    external: true,
  },
];

export function Contact({ index = "07", title }: { index?: string; title?: React.ReactNode }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-lime py-24 text-onlime sm:py-32"
      aria-labelledby="contact-title"
    >
      <div className="container-x">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span>{index}</span>
            <span className="h-px w-8 bg-onlime/40" aria-hidden />
            Contact
          </p>
          <h2 id="contact-title" className="display mt-6 max-w-[14ch] text-[clamp(2.8rem,9vw,8.5rem)] leading-[0.9]">
            {title ?? (
              <>
                Got a role or a product? <span className="font-serif font-normal italic">Let&apos;s talk.</span>
              </>
            )}
          </h2>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex max-w-full items-center gap-3 rounded-full bg-onlime py-3 pr-3 pl-5 text-[clamp(0.95rem,2.2vw,1.35rem)] font-medium text-ink transition-transform hover:-translate-y-0.5 sm:py-4 sm:pr-5 sm:pl-7"
          >
            <span className="truncate">{site.email}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-onlime transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-5" aria-hidden />
            </span>
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-onlime/25 px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-onlime hover:bg-onlime hover:text-lime"
          >
            <WhatsappIcon className="size-4" />
            WhatsApp me
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <CopyEmail email={site.email} />
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-onlime/15 bg-onlime/15 sm:grid-cols-2 lg:grid-cols-5">
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label} className="bg-lime">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-start justify-between gap-4 p-5 transition-colors hover:bg-onlime hover:text-ink sm:p-6"
                  >
                    <span className="min-w-0">
                      <span className="eyebrow block text-onlime/60 group-hover:text-lime">{c.label}</span>
                      <span className="mt-2 block truncate text-[17px] font-medium">{c.value}</span>
                      {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </span>
                    <Icon className="size-5 shrink-0" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <p className="mt-8 text-[15px] text-onlime/70">
          Based in {site.location} (GMT+5:30) and set up for remote work across time zones.
        </p>
      </div>
    </section>
  );
}
