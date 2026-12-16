import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6">
      <div className="text-center">
        <p className="eyebrow text-ink-2">Error 404</p>
        <h1 className="display mt-4 text-[clamp(3rem,10vw,7rem)] leading-[0.9]">
          Nothing <span className="font-serif font-normal italic">shipped</span> here.
        </h1>
        <p className="mx-auto mt-5 max-w-[40ch] text-[17px] text-ink-2">
          This page doesn&apos;t exist. The work does, though.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[15px] font-medium text-onlime hover:bg-lime/85"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back home
        </Link>
      </div>
    </main>
  );
}
