"use client";

/* The first screen is one full-bleed poster per taste and nothing else: the taste word set huge,
   three real bags in front of it, what it tastes of floating around, the headline split into the two
   bottom corners. Every three seconds the next taste washes over the screen from the middle. The bag
   in front opens its page; the round sticker on it puts it in the cart. */
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Plus } from "lucide-react";
import { CoffeeBag } from "@/components/bag";
import { useStore } from "@/components/store";
import { cn, isShot } from "@/components/ui";
import { Bits } from "./bits";
import { TASTES, Taste, byTaste, taste as tasteOf } from "@/lib/products";

const STEP = 3000;   // how long one taste stays on screen
// fan poses: the one in front, the one to its right, the one to its left
const FAN = [{ x: "0%", y: 0, r: 0, s: 1, z: 3 }, { x: "84%", y: 34, r: 6, s: .72, z: 2 }, { x: "-84%", y: 34, r: -6, s: .72, z: 1 }];
const BIG = "font-display text-[clamp(34px,4.6vw,76px)] font-extrabold leading-[.92] tracking-[-0.045em]";

export function Hero() {
  const [t, setT] = useState<Taste>("citrus");
  const [under, setUnder] = useState(tasteOf("citrus").color);   // the colour the next one washes over
  const [front, setFront] = useState(0);
  const [hold, setHold] = useState(false);
  const [added, setAdded] = useState(false);
  const reduce = useReducedMotion();
  const router = useRouter();
  const { add } = useStore();
  const stage = useRef<HTMLElement>(null);
  const seen = useInView(stage, { amount: .35 });
  // long tastes ("caramel") are wider than the screen at this size: shrink the word until it fits
  const [fit, setFit] = useState(1);
  useEffect(() => {
    const f = () => { const el = stage.current?.querySelector(`[data-word="${t}"]`); if (!el) return; const w = [...el.children].reduce((a, c) => a + (c as HTMLElement).offsetWidth, 0); setFit(w ? Math.min(1, (innerWidth * .95) / w) : 1); };
    f(); addEventListener("resize", f); return () => removeEventListener("resize", f);
  }, [t]);
  const T = tasteOf(t), top = byTaste(t).slice(0, 3), cur = top[front];

  // the page's accent is whatever taste is in view
  useEffect(() => { const s = document.documentElement.style; s.setProperty("--taste", T.color); s.setProperty("--taste-soft", T.soft); s.setProperty("--taste-ink", T.ink); }, [T]);
  // the posters turn by themselves while the hero is on screen and nobody is about to buy
  useEffect(() => {
    if (!seen || hold || reduce || isShot()) return;
    const id = setTimeout(() => { setFront(0); setT(v => TASTES[(TASTES.findIndex(x => x.id === v) + 1) % TASTES.length].id); }, STEP);
    return () => clearTimeout(id);
  }, [t, front, seen, hold, reduce]);
  const lean = (e: React.PointerEvent) => {
    const el = stage.current; if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty("--px", `${(x * -34).toFixed(1)}px`); el.style.setProperty("--py", `${(y * -22).toFixed(1)}px`);
  };
  const buy = () => { add(cur.slug, 1, stage.current?.querySelector('[aria-current="true"] [data-bag]')); setAdded(true); setTimeout(() => setAdded(false), 1400); };

  return (
    <section ref={stage} onPointerMove={lean} className="relative -mt-[72px] flex min-h-[100svh] flex-col overflow-hidden pt-[72px] text-taste-ink [--bw:min(19vw,38svh)] max-lg:[--bw:min(42vw,30svh)] max-sm:[--bw:min(42vw,24svh)]" style={{ background: under }}>
      {/* the next taste washes in from the middle */}
      <motion.div key={t} className="absolute inset-0" style={{ background: T.color }} initial={reduce || isShot() ? false : { clipPath: "circle(0% at 50% 48%)" }} animate={{ clipPath: "circle(125% at 50% 48%)" }} transition={{ duration: .75, ease: [.6, 0, .2, 1] }} onAnimationComplete={() => setUnder(T.color)} aria-hidden />

      {/* the taste, set as big as the screen allows */}
      <div className="pointer-events-none absolute inset-x-0 top-[46%] -translate-y-1/2 select-none text-center max-lg:top-[22%]" style={{ scale: fit }} aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p key={t} data-word={t} className="flex justify-center whitespace-nowrap font-display font-extrabold leading-[.8] tracking-[-0.06em]" style={{ fontSize: `min(${(2.62 / t.length * 100).toFixed(1)}vw, 96svh)` }} exit={{ opacity: 0, transition: { duration: .18 } }}>
            {[...t].map((ch, i) => <motion.span key={i} className="inline-block" initial={reduce ? { opacity: 0 } : { y: "70%", opacity: 0, rotate: i % 2 ? 8 : -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 210, damping: 17, delay: .12 + i * .035 }}>{ch}</motion.span>)}
          </motion.p>
        </AnimatePresence>
      </div>

      <Bits t={t} wide />

      {/* the coffees that have it */}
      <div className="relative z-[2] min-h-[460px] flex-1 max-lg:min-h-[420px]">
        <div className="absolute inset-0 transition-[translate] duration-300 ease-out [translate:calc(var(--px,0px)*-.5)_calc(var(--py,0px)*-.5)]">
          <AnimatePresence mode="popLayout" initial={false}>
            {top.map((c, i) => {
              const f = FAN[(i - front + 3) % 3], isFront = i === front;
              return (
                <motion.button key={`${t}-${c.slug}`} onClick={() => (isFront ? router.push(`/shop/${c.slug}/`) : setFront(i))} aria-label={isFront ? `${c.name}, $${c.price}. Open its page` : `Show ${c.name}`} aria-current={isFront}
                  className="absolute left-1/2 top-[49%] w-[var(--bw)] rounded-[12px] outline-offset-8" style={{ zIndex: f.z }}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: `calc(-50% + ${f.x})`, y: "60%", rotate: f.r * 3, scale: f.s * .6 }}
                  animate={{ opacity: 1, x: `calc(-50% + ${f.x})`, y: `calc(-50% + ${f.y}px)`, rotate: f.r, scale: f.s }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-130%", rotate: -f.r * 2, scale: f.s * .8, transition: { duration: .3, ease: [.5, 0, .8, .3] } }}
                  whileHover={isFront ? { scale: 1.03 } : { scale: f.s * 1.07, y: `calc(-50% + ${f.y - 12}px)` }}
                  transition={{ type: "spring", stiffness: 200, damping: 19, delay: isFront ? .1 : .2 }}>
                  <div className={cn(isFront && "motion-safe:animate-[bagBob_5s_ease-in-out_infinite]")}><CoffeeBag c={c} className="w-full" /></div>
                </motion.button>
              );
            })}
          </AnimatePresence>
          {/* buy it: a round sticker on the front bag */}
          <motion.button onClick={buy} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)} aria-label={`Add ${cur.name} to cart, $${cur.price}`}
            initial={false} animate={{ scale: 1, rotate: -10 }} whileHover={{ scale: 1.1, rotate: 0 }} whileTap={{ scale: .92 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="absolute left-1/2 top-[49%] z-[5] grid aspect-square w-[calc(var(--bw)*.5)] min-w-[92px] place-items-center rounded-full bg-ink text-paper shadow-[0_18px_30px_-12px_rgba(25,23,18,.6)] [translate:calc(var(--bw)*-.86)_calc(var(--bw)*.36)]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full motion-safe:animate-[stickerSpin_12s_linear_infinite]" aria-hidden><defs><path id="buy-ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs><text fontFamily="var(--font-display)" fontWeight="800" fontSize="11.6" fill="currentColor"><textPath href="#buy-ring">add to cart ✶ add to cart ✶ add to cart ✶</textPath></text></svg>
            <span className="grid h-[42%] w-[42%] place-items-center rounded-full bg-taste text-taste-ink transition-colors duration-300">{added ? <Check className="h-1/2 w-1/2" strokeWidth={3.5} /> : <Plus className="h-[58%] w-[58%]" strokeWidth={3.2} />}</span>
          </motion.button>
        </div>
      </div>

      {/* the headline in the two bottom corners, the tastes named between them */}
      <div className="relative z-[3] mx-auto grid w-full max-w-[1680px] grid-cols-2 items-end gap-x-6 gap-y-3 px-[clamp(18px,3vw,56px)] pb-[clamp(18px,2.6vw,40px)] lg:grid-cols-[1fr_auto_1fr]">
        <h1 className="contents">
          <span className={cn(BIG, "max-w-[6ch]")}>Pick a taste.</span>
          <span className={cn(BIG, "max-w-[9ch] justify-self-end text-right lg:order-3")}>We find the coffee.</span>
        </h1>
        <div role="tablist" aria-label="Tastes" className="col-span-2 flex justify-center gap-[clamp(10px,1.6vw,28px)] pb-1 font-display text-[clamp(15px,1.25vw,20px)] font-extrabold max-lg:order-first lg:col-span-1 lg:order-2">
          {TASTES.map(x => <button key={x.id} role="tab" aria-selected={t === x.id} onClick={() => { setFront(0); setT(x.id); }} className={cn("relative rounded-sm py-1 outline-none transition-opacity duration-300 focus-visible:opacity-100 focus-visible:underline", t === x.id ? "opacity-100" : "opacity-45 hover:opacity-80")}>{x.id}{t === x.id && <motion.i layoutId="taste-line" className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-current" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}</button>)}
        </div>
      </div>
    </section>
  );
}
