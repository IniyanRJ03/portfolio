import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, InstagramIcon, WhatsappIcon } from "./icons";
import { LocalTime } from "./LocalTime";

const socials = [
  { label: "WhatsApp", href: site.whatsappHref, icon: WhatsappIcon },
  { label: "Instagram", href: site.socials.instagram, icon: InstagramIcon },
  { label: "GitHub", href: site.socials.github, icon: GithubIcon },
];

export function Footer() {
  return (
    <footer className="dark-section border-t border-line bg-night text-ink">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-5xl leading-none italic sm:text-6xl">{site.name}</p>
            <p className="mt-3 text-[14px] text-ink-2">Software engineer, founder, filmmaker.</p>
          </div>
          <div className="flex flex-col gap-5 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-2">
              <Link href="/#work" className="hover:text-lime">Work</Link>
              <Link href="/services" className="hover:text-lime">Services</Link>
              <Link href="/#about" className="hover:text-lime">About</Link>
              <Link href="/#films" className="hover:text-lime">Films</Link>
              <Link href="/#contact" className="hover:text-lime">Contact</Link>
            </nav>
            <ul className="flex gap-2" aria-label="Social links">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      className="grid size-10 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-lime hover:text-lime"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email"
                  className="grid size-10 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-lime hover:text-lime"
                >
                  <Mail className="size-4" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-[12px] text-ink-3">
          <p>© 2026 {site.name}. Designed and built by me in Next.js.</p>
          <p>
            Local time · <LocalTime />
          </p>
        </div>
      </div>
    </footer>
  );
}
