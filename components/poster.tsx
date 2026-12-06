"use client";

/* The inner pages open the way the home page does: the top of the page, edge to edge and up under
   the menu, is one taste's colour. The title is set big, what the taste is made of floats around it,
   and a slanted band of moving words closes it off. No box, no frame. Reveal brings the parts below
   in on scroll. */
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Bits } from "@/components/home/bits";
import { cn } from "@/components/ui";
import { Taste, taste } from "@/lib/products";

export function Poster({ t, title, text, children, art, compact = false, crumb, tape }: { t: Taste; title: string; text?: React.ReactNode; children?: React.ReactNode; art?: React.ReactNode; compact?: boolean; crumb?: React.ReactNode; tape?: string[] }) {
  const T = taste(t), reduce = useReducedMotion();
  // the whole page takes this taste as its accent, the menu included
  useEffect(() => { const s = document.documentElement.style; s.setProperty("--taste", T.color); s.setProperty("--taste-soft", T.soft); s.setProperty("--taste-ink", T.ink); }, [T]);
  const words = tape ?? T.words.split(", "), row = [...words, ...words, ...words];
  return (
    <section className="relative -mt-[72px] overflow-x-clip pb-[clamp(30px,4vw,56px)]">
      <div className="relative pt-[72px]" style={{ background: T.color, color: T.ink }}>
        <div className={cn("absolute inset-x-0 bottom-0 top-[72px]", !!art && "lg:right-[36%]")}><Bits t={t} /></div>
        <div className={cn("relative z-[1] mx-auto grid max-w-[1440px] items-end gap-x-10 gap-y-8 px-[clamp(18px,4vw,56px)]", art ? "lg:grid-cols-[1.25fr_1fr]" : "", compact ? "pb-[clamp(44px,5vw,76px)] pt-[clamp(18px,2.4vw,36px)]" : "min-h-[clamp(360px,58svh,600px)] pb-[clamp(52px,7vw,104px)] pt-[clamp(22px,3vw,44px)]")}>
          <div>
            {crumb && <div className="mb-4 text-[14.5px] font-semibold opacity-80">{crumb}</div>}
            <h1 className={cn("font-display font-extrabold leading-[.86] tracking-[-0.05em]", compact ? "text-[clamp(48px,7.4vw,116px)]" : "text-[clamp(56px,10vw,168px)]")}>
              {title.split(" ").map((w, i) => <span key={i} className="inline-block overflow-hidden pb-[.14em] align-bottom"><motion.span className="inline-block" initial={reduce ? false : { y: "105%", rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 190, damping: 20, delay: .05 + i * .07 }}>{w}&nbsp;</motion.span></span>)}
            </h1>
            {text && <motion.p className="mt-3 max-w-[46ch] text-[clamp(17px,1.5vw,21px)] leading-relaxed" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: .88, y: 0 }} transition={{ delay: .3, duration: .5 }}>{text}</motion.p>}
            {children && <motion.div className="mt-7 flex flex-wrap gap-3" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4, duration: .5 }}>{children}</motion.div>}
          </div>
          {art && <motion.div className="relative" initial={reduce ? false : { opacity: 0, y: 60, rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 140, damping: 18, delay: .2 }}>{art}</motion.div>}
        </div>
      </div>
      {/* the colour ends in a slanted band of moving words */}
      <div className="absolute inset-x-[-4%] bottom-[clamp(8px,1.4vw,22px)] z-[2] -rotate-[1.4deg] overflow-hidden bg-ink py-[clamp(9px,1vw,15px)]" style={{ color: t === "cocoa" ? T.soft : T.color }} aria-hidden>
        <ul className="flex w-max gap-[clamp(20px,2.4vw,40px)] motion-safe:animate-[tape_30s_linear_infinite]">
          {[...row, ...row].map((w, i) => <li key={i} className="flex items-center gap-[clamp(20px,2.4vw,40px)] whitespace-nowrap font-display text-[clamp(20px,2.2vw,34px)] font-extrabold leading-none tracking-[-0.03em]">{w}<i className="h-[.42em] w-[.42em] rounded-full bg-current" /></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Reveal({ children, className, i = 0, as = "div" }: { children: React.ReactNode; className?: string; i?: number; as?: "div" | "li" }) {
  const M = as === "li" ? motion.li : motion.div;
  return <M className={className} initial={{ opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ type: "spring", stiffness: 150, damping: 21, delay: i * .08 }}>{children}</M>;
}
