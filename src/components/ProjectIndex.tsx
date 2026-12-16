"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const statusStyle: Record<Project["status"], string> = {
  Live: "bg-green-500",
  "In use": "bg-green-500",
  Shipped: "bg-ink",
  Demo: "bg-amber-500",
  Offline: "bg-ink-3",
};

/** Project list with a screenshot that follows the pointer on hover. */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ul>
        {projects.map((p) => {
          const href = p.study ? `/work/${p.slug}` : p.live?.href;
          const external = !p.study && !!p.live;
          const content = (
            <div className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="text-xl font-semibold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                  {p.name}
                </p>
                <p className="mt-1 text-[14px] text-ink-2 md:hidden">{p.kind}</p>
              </div>
              <p className="hidden text-[15px] leading-snug text-ink-2 md:col-span-5 md:block">{p.summary}</p>
              <div className="hidden items-center gap-2 md:col-span-2 md:flex">
                <span className={`size-1.5 rounded-full ${statusStyle[p.status]}`} aria-hidden />
                <span className="text-[13px] text-ink-2">
                  {p.status}
                  {p.status === "Offline" && <span className="sr-only">: no longer online</span>}
                </span>
              </div>
              <div className="row-span-2 flex justify-end md:col-span-1 md:row-span-1">
                {href ? (
                  <span className="grid size-10 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-onlime">
                    {external ? <ArrowUpRight className="size-4" aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
                  </span>
                ) : (
                  <span className="text-[12px] text-ink-3 md:hidden">{p.status}</span>
                )}
              </div>
            </div>
          );
          return (
            <li
              key={p.slug}
              className="group border-b border-line"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p.image ? p : null)}
            >
              {href ? (
                <Link
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="block"
                >
                  {content}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </Link>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {hovered?.image && (
          <motion.div
            key={hovered.slug}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 hidden w-[300px] overflow-hidden rounded-xl border border-white/10 bg-paper-2 shadow-2xl lg:block"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-115%" }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <div className="relative aspect-[16/10]">
              <Image src={hovered.image} alt="" fill sizes="300px" className="object-cover object-top" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
