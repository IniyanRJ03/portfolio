import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  url: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  dark?: boolean;
};

/** A screenshot wrapped in minimal browser chrome. */
export function BrowserFrame({ src, alt, url, className = "", priority, sizes, dark }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-[0_30px_60px_-25px_rgb(0_0_0/0.8)] ${
        dark ? "border-night-line bg-night-2" : "border-line bg-paper-2"
      } ${className}`}
    >
      <div className={`flex items-center gap-2 border-b px-3 py-2 ${dark ? "border-night-line" : "border-line"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </span>
        <span
          className={`mx-auto truncate rounded-md px-3 py-0.5 font-mono text-[10px] ${
            dark ? "bg-night text-white/50" : "bg-paper text-ink-3"
          }`}
        >
          {url}
        </span>
        <span className="w-[34px]" aria-hidden />
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
