export type Film = {
  slug: string;
  title: string;
  year: string;
  format: string;
  role: string;
  note: string;
  youtubeId?: string;
  image?: string;
};

export const films: Film[] = [
  {
    slug: "insider",
    title: "Insider",
    year: "2025",
    format: "Short film · Psychological thriller",
    role: "Director · Editor · Actor",
    note: "English subtitles",
    youtubeId: "wS0sNUv5Axk",
    image: "/films/insider.webp",
  },
  {
    slug: "lucidar",
    title: "Lucidar",
    year: "2024",
    format: "Short film · Psychological thriller",
    role: "Director · Editor",
    note: "0b prod house",
    youtubeId: "rzmQpiz4mOE",
    image: "/films/lucidar.webp",
  },
  {
    slug: "ukkaaru",
    title: "UKKAARU",
    year: "2023",
    format: "Original music video",
    role: "Director · VFX & 3D motion graphics",
    note: "Full post-production pipeline",
    youtubeId: "iwPzDtqPleE",
    image: "/films/ukkaaru.webp",
  },
  {
    slug: "yaar-oruvan",
    title: "Yaar Oruvan",
    year: "2022",
    format: "Short film · Tamil",
    role: "Writer · Director · Editor",
    note: "The first one",
    youtubeId: "I6T0SIP2TY0",
    image: "/films/yaar-oruvan.webp",
  },
];

export const upcomingFilm = {
  title: "Untitled 30-minute film",
  format: "Psychological thriller",
  status: "In development",
};
