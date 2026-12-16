const items = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Firebase",
  "Tailwind CSS",
  "Cloudflare",
  "Flutter",
  "MongoDB",
  "MySQL",
  "Playwright",
  "Anthropic API",
  "MCP",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="dark-section overflow-hidden border-y border-line bg-paper-2 py-5 text-ink" aria-label="Technologies I use">
      <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row.map((item, i) => (
          <li
            key={`${item}-${i}`}
            className="flex items-center gap-10 text-2xl font-medium tracking-[-0.02em] whitespace-nowrap sm:text-3xl"
            aria-hidden={i >= items.length}
          >
            {item}
            <span className="font-serif text-lime italic" aria-hidden>
              ✶
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
