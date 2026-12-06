"use client";

/* What the taste is made of: real fruit, chocolate, caramel and flowers, cut out and set floating
   around the bag. They burst out when the taste changes, drift slowly, and lean with the pointer. */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { asset, cn } from "@/components/ui";
import type { Taste } from "@/lib/products";

const FILES: Record<Taste, number[]> = { berry: [0, 1, 2, 3, 4, 5], citrus: [0, 1, 2, 3, 4, 5], cocoa: [0, 1, 2, 3, 4, 5], caramel: [0, 1, 2, 3, 4, 5], floral: [0, 1, 2, 3, 4, 5] };
// x, y in % of the stage, size in px, depth for the parallax
const NEAR = [[8, 16, 84, 1.6], [88, 12, 64, 1.1], [93, 54, 92, 2], [5, 60, 60, .8], [16, 90, 72, 1.3], [80, 90, 54, .7], [50, 3, 46, .5]];
const WIDE = [[8, 30, 150, 1.8], [21, 12, 92, .9], [27, 58, 112, 1.3], [74, 14, 108, 1.1], [92, 34, 160, 2], [79, 62, 124, 1.5], [13, 56, 80, .8], [63, 6, 70, .6]];

export function Bits({ t, wide = false }: { t: Taste; wide?: boolean }) {
  const reduce = useReducedMotion();
  const spots = wide ? WIDE : NEAR, files = FILES[t];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <AnimatePresence initial={false}>
        {spots.map(([x, y, size, depth], i) => (
          <motion.div key={`${t}-${i}`} className={cn("absolute", wide ? "max-lg:scale-[.5]" : "max-lg:scale-[.62]", i > 4 && "max-lg:hidden")} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, translate: `calc(var(--px, 0px) * ${depth}) calc(var(--py, 0px) * ${depth})` }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0, x: `${(50 - x) * 4}%`, y: `${(50 - y) * 4}%`, rotate: -120 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: i * 37 - 40 }}
            exit={{ opacity: 0, scale: .2, transition: { duration: .22 } }}
            transition={{ type: "spring", stiffness: 170, damping: 15, delay: .1 + i * .04 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`/img/bits/${t}-${files[i % files.length]}.webp`)} alt="" draggable={false} className="h-full w-full object-contain lg:drop-shadow-[0_18px_14px_rgba(25,23,18,.28)] motion-safe:animate-[bitFloat_var(--d)_ease-in-out_infinite]" style={{ ["--d" as string]: `${4.5 + (i % 4)}s`, animationDelay: `${-i * .8}s` }} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
