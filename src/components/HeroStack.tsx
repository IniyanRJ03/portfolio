"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { BrowserFrame } from "./BrowserFrame";

const cards = [
  { src: "/work/lordofbeach.webp", url: "lordofbeachresort.site", alt: "Lord of Beach Resort website", rotate: -7, x: "-12%", y: "10%", depth: 10 },
  { src: "/work/chriztravels.webp", url: "chriztravels.com", alt: "Chriz Travels website", rotate: 5, x: "11%", y: "4%", depth: 18 },
  { src: "/work/cuezone.webp", url: "cuezone.site", alt: "CueZone website", rotate: -1.5, x: "0%", y: "-6%", depth: 28 },
];

/** Three live-site screenshots that tilt gently with the pointer. */
export function HeroStack() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });

  return (
    <div
      className="relative mx-auto aspect-[5/4] w-full max-w-[620px] [perspective:1400px]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {cards.map((c, i) => (
        <Card key={c.src} card={c} index={i} sx={sx} sy={sy} />
      ))}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 200, damping: 16 }}
        className="absolute right-[2%] bottom-[4%] z-40 flex items-center gap-2 rounded-full border border-line bg-paper-2/90 py-2 pr-4 pl-3 text-[12px] font-medium text-ink shadow-xl backdrop-blur"
      >
        <span className="size-2 animate-pulse-dot rounded-full bg-green-400" aria-hidden />
        All three live in production
      </motion.div>
    </div>
  );
}

type CardProps = {
  card: (typeof cards)[number];
  index: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
};

function Card({ card, index, sx, sy }: CardProps) {
  const tx = useTransform(sx, (v) => v * card.depth);
  const ty = useTransform(sy, (v) => v * card.depth);
  const rotY = useTransform(sx, (v) => v * 6);
  const rotX = useTransform(sy, (v) => v * -6);

  return (
    <motion.div
      className="absolute inset-x-[8%] top-[12%]"
      style={{ zIndex: 10 + index * 10, x: tx, y: ty, rotateX: rotX, rotateY: rotY }}
    >
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate: card.rotate }}
        transition={{ delay: 0.35 + index * 0.14, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ translateX: card.x, translateY: card.y }}
      >
        <BrowserFrame
          src={card.src}
          url={card.url}
          alt={card.alt}
          priority
          sizes="(min-width: 1024px) 520px, 85vw"
        />
      </motion.div>
    </motion.div>
  );
}
