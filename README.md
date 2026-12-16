# Iniyan Manimaran — portfolio

Next.js 16 (App Router) + Tailwind CSS 4 + Motion. Dark theme, lime accent.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (deploys to Vercel as-is)
```

## Pages

| Route | What |
| --- | --- |
| `/` | Hero, selected work, about, toolbelt, leadership, films & editing, contact |
| `/services` | Services with included / not-included scope per service |
| `/work/[slug]` | Case studies (any project in `projects.ts` with a `study`) |

## Where to edit content

| What | File |
| --- | --- |
| Name, email, phone, WhatsApp, socials, hero stats, ventures, leadership, toolbelt | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Films (YouTube IDs) | `src/data/films.ts` |
| Services page content | `src/data/services.ts` |
| Project screenshots / film thumbnails | `public/work/`, `public/films/` |

The old single-file site is kept in `legacy/index.html` for reference.
