"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionValue, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { CoffeeBag } from "@/components/bag";
import { ToolArt } from "@/components/art";
import { QuizFlow } from "@/components/quiz";
import { useStore } from "@/components/store";
import { cn } from "@/components/ui";
import { Bits } from "./bits";
import { COFFEES, GUIDES, REVIEWS, TASTES, money, taste, unitPrice } from "@/lib/products";

const H2 = "font-display text-[clamp(40px,6vw,88px)] font-extrabold leading-[.92] tracking-[-0.04em]";
const WRAP = "mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)]";

/* every taste as a moving band of words: a second way into the shop */
export function TasteTape() {
  const row = TASTES.flatMap(t => [t, t]);
  return (
    <div className="overflow-hidden border-y border-line py-5" aria-label="Shop by taste">
      <ul className="flex w-max gap-10 motion-safe:animate-[tape_26s_linear_infinite] hover:[animation-play-state:paused]">
        {[...row, ...row].map((t, i) => <li key={i} aria-hidden={i >= row.length}><Link tabIndex={i >= row.length ? -1 : 0} href={`/shop/?taste=${t.id}`} className="flex items-center gap-4 font-display text-[clamp(30px,4vw,56px)] font-extrabold leading-none tracking-[-0.03em]"><i className="h-[.5em] w-[.5em] rounded-full" style={{ background: t.color }} />{t.id}</Link></li>)}
      </ul>
    </div>
  );
}

/* the quiz itself, not a banner about it: answer here, get three bags here */
export function QuizBand() {
  return (
    <section id="quiz" className="scroll-mt-24 px-[clamp(12px,4vw,56px)] py-[clamp(36px,5vw,72px)]">
      <div className="mx-auto max-w-[1440px] rounded-[clamp(24px,2.6vw,38px)] bg-taste-soft px-[clamp(16px,2.6vw,44px)] py-[clamp(20px,2.4vw,40px)] transition-colors duration-700"><QuizFlow inline /></div>
    </section>
  );
}

/* a subscription shown as what it is: a bag landing on your doorstep on a rhythm you choose */
export function Rhythm() {
  const c = COFFEES.find(x => x.slug === "tuesday-blend")!;
  const [every, setEvery] = useState(2);
  const weeks = Array.from({ length: 9 }, (_, i) => i), dates = ["Dec 8", "Dec 15", "Dec 22", "Dec 29", "Jan 5", "Jan 12", "Jan 19", "Jan 26", "Feb 2"];
  const A = taste(c.tastes[0]);   // this block keeps the blend's own colour, whatever the hero is showing
  const n = weeks.filter(w => w % every === 0).length, sub = unitPrice(c.slug, 250, every), full = c.price;
  // the calendar plays: a marker walks from Tuesday to Tuesday, and a bag hops when its day comes
  const ref = useRef<HTMLElement>(null), seen = useInView(ref, { amount: .4 }), reduce = useReducedMotion();
  const [now, setNow] = useState(0);
  // on narrow screens the row is wider than the screen: it follows the marker, unless a finger is on it
  const strip = useRef<HTMLDivElement>(null), touched = useRef(0);
  useEffect(() => {
    const el = strip.current, li = el?.querySelectorAll("li")[now];
    if (!el || !li || el.scrollWidth <= el.clientWidth + 4 || Date.now() - touched.current < 4000) return;
    el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [now, reduce]);
  useEffect(() => { if (!seen || reduce) return; const id = setTimeout(() => setNow(v => (v + 1) % 9), now === 8 ? 1700 : 800); return () => clearTimeout(id); }, [now, seen, reduce]);
  return (
    <section ref={ref} className="overflow-hidden bg-ink text-paper">
      <div className={cn(WRAP, "py-[clamp(56px,8vw,112px)]")}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 className={H2}>Never run out</h2><p className="mt-4 max-w-[40ch] text-[18px] leading-relaxed text-paper/70">A fresh bag at your door the week it is roasted, 15% off. Pick how often.</p></div>
          <div role="radiogroup" aria-label="Delivery rhythm" className="flex rounded-full bg-paper/10 p-1.5">
            {[2, 3, 4].map(w => <button key={w} role="radio" aria-checked={every === w} onClick={() => setEvery(w)} className="relative rounded-full px-[clamp(14px,1.4vw,20px)] py-3 font-display text-[clamp(16px,1.2vw,18px)] font-extrabold">{every === w && <motion.span layoutId="rhythm" className="absolute inset-0 rounded-full" style={{ background: A.color }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />}<span className="relative whitespace-nowrap" style={every === w ? { color: A.ink } : undefined}><span className="max-sm:hidden">Every </span>{w} weeks</span></button>)}
          </div>
        </div>
        {/* nine Tuesdays in a row; a bag drops on the ones you get */}
        <div ref={strip} onPointerDown={() => { touched.current = Date.now(); }} onTouchMove={() => { touched.current = Date.now(); }} className="-mx-[clamp(18px,4vw,56px)] mt-10 overflow-x-auto overscroll-x-contain px-[clamp(18px,4vw,56px)] [scrollbar-width:none]">
          <ol className="grid min-w-[980px] grid-cols-9 gap-2 max-sm:min-w-[1040px] lg:min-w-0">
            {weeks.map(w => { const on = w % every === 0, here = w === now; return (
              <li key={w} className="flex flex-col items-center">
                <div className="relative flex h-[clamp(210px,23vw,320px)] w-full items-end justify-center">
                  <span className={cn("absolute bottom-0 aspect-[553/989] w-[74%] rounded-[14px] border-2 border-dashed transition-colors duration-300", here && !on ? "border-paper/40" : "border-paper/[.13]")} aria-hidden />
                  <AnimatePresence initial={false}>
                    {on && <motion.div key={every} className="relative w-[74%]" initial={{ y: -280, opacity: 0, rotate: w % 2 ? 14 : -14 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: 40, opacity: 0, scale: .8, transition: { duration: .18 } }} transition={{ type: "spring", stiffness: 240, damping: 17, delay: (w / every) * .07 }}>
                      <motion.div animate={here ? { y: [0, -34, 0], rotate: [0, w % 2 ? 5 : -5, 0], scale: [1, 1.06, 1] } : { y: 0, rotate: 0, scale: 1 }} transition={{ duration: .62, ease: [.3, 0, .2, 1] }}><CoffeeBag c={c} className="w-full" shadow={false} /></motion.div>
                    </motion.div>}
                  </AnimatePresence>
                  <AnimatePresence>
                    {on && here && <motion.b key="door" className="absolute top-0 z-[2] whitespace-nowrap rounded-full px-3 py-1.5 font-display text-[14px] font-extrabold" style={{ background: A.color, color: A.ink }} initial={{ opacity: 0, y: 14, scale: .6 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: .7, transition: { duration: .15 } }} transition={{ type: "spring", stiffness: 420, damping: 20 }}>At your door</motion.b>}
                  </AnimatePresence>
                </div>
                <span className="relative mt-4 h-2 w-full rounded-full transition-colors duration-300" style={{ background: on ? A.color : "rgb(244 240 230 / .15)" }}>
                  {here && <motion.i layoutId="rhythm-now" className="absolute -inset-x-0.5 -inset-y-1.5 rounded-full shadow-[0_0_0_2.5px_var(--color-paper)]" transition={{ type: "spring", stiffness: 300, damping: 28 }} />}
                </span>
                <span className={cn("mt-3 text-[14px] font-semibold tabular-nums transition-opacity duration-300", on || here ? "opacity-100" : "opacity-40")}>Tue, {dates[w]}</span>
              </li>); })}
          </ol>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-5">
          <p className="font-display text-[clamp(22px,2.4vw,34px)] font-extrabold leading-tight tracking-[-0.02em]"><motion.span key={n} className="inline-block" style={{ color: A.color }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>{n} bags</motion.span> in two months for {money(n * sub)} <span className="text-paper/50 line-through">{money(n * full)}</span></p>
          <Link href={`/shop/${c.slug}/`} className="btn" style={{ background: A.color, color: A.ink }}>Start with {c.name}</Link>
        </div>
      </div>
    </section>
  );
}

/* Reviews you scroll through. The section pins; each step of the scroll deals the next card on top
   of the last, and the whole screen takes the colour of the coffee the review is about. */
const PICK = [0, 3, 2, 5, 4].map(i => REVIEWS[i]);
function Card({ k, n, p }: { k: number; n: number; p: MotionValue<number> }) {
  const r = PICK[k], c = COFFEES.find(x => x.slug === r.slug)!, T = taste(c.tastes[0]);
  const local = useTransform(p, v => v * n - k);            // <0 waiting below, 0..1 on top, >1 buried
  const y = useTransform(local, v => (v < 0 ? `${Math.min(1.7, -v * 2.4) * 100}%` : `${-Math.min(3, Math.max(0, v - .55)) * 14}px`));
  const scale = useTransform(local, v => (v < .55 ? 1 : 1 - Math.min(3, v - .55) * .045));
  const rotate = useTransform(local, v => (v < 0 ? Math.min(1, -v * 1.6) * (k % 2 ? 7 : -7) : 0));
  return (
    <motion.figure style={{ y, scale, rotate, zIndex: k }} className="absolute inset-0 flex flex-col rounded-[30px] bg-card p-[clamp(20px,3vw,48px)] text-ink shadow-[0_-10px_40px_-20px_rgba(25,23,18,.45)]">
      <span className="flex gap-1" aria-label={`${r.stars} out of 5`}>{[1, 2, 3, 4, 5].map(i => <Star key={i} size={22} className={i <= r.stars ? "fill-ink text-ink" : "text-ink/20"} />)}</span>
      <blockquote className="mt-5 font-display text-[clamp(26px,3.4vw,54px)] font-extrabold leading-[1.02] tracking-[-0.035em]">{r.text}</blockquote>
      <figcaption className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-[16px]"><span><b>{r.who}</b> about <Link href={`/shop/${c.slug}/`} className="font-bold underline underline-offset-4">{c.name}</Link></span><span className="rounded-full px-3.5 py-1.5 text-[14.5px] font-bold" style={{ background: T.color, color: T.ink }}>{c.tastes[0]}</span></figcaption>
    </motion.figure>
  );
}
export function ReviewsScroll() {
  const ref = useRef<HTMLElement>(null), n = PICK.length;
  const { add } = useStore();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [i, setI] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", v => setI(Math.min(n - 1, Math.max(0, Math.floor(v * n + .25)))));
  const c = COFFEES.find(x => x.slug === PICK[i].slug)!, T = taste(c.tastes[0]);
  return (
    <section ref={ref} className="relative" style={{ height: `${n * 62 + 100}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden transition-colors duration-700" style={{ background: T.color, color: T.ink }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p key={c.tastes[0]} aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-[.14em] select-none whitespace-nowrap text-center font-display text-[25vw] font-extrabold leading-[.8] tracking-[-0.06em] opacity-[.1]" initial={reduce ? { opacity: 0 } : { opacity: 0, y: "40%" }} animate={{ opacity: .1, y: 0 }} exit={{ opacity: 0, transition: { duration: .2 } }} transition={{ type: "spring", stiffness: 120, damping: 20 }}>{c.tastes[0]}</motion.p>
        </AnimatePresence>
        <Bits t={c.tastes[0]} />
        <div className={cn(WRAP, "relative z-[1] grid w-full items-center gap-x-12 gap-y-6 lg:grid-cols-[1fr_auto]")}>
          <div className="min-w-0">
            <div className="flex items-end justify-between gap-4"><h2 className={H2}>People taste it too</h2><p className="whitespace-nowrap font-display text-[clamp(28px,3vw,44px)] font-extrabold leading-none tabular-nums">{i + 1}<span className="opacity-50"> / {n}</span></p></div>
            <div className="relative mt-7 h-[clamp(280px,44svh,400px)]">{PICK.map((_, k) => <Card key={k} k={k} n={n} p={scrollYProgress} />)}</div>
          </div>
          <div className="relative mx-auto w-[clamp(160px,18vw,260px)] max-lg:hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={c.slug} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 80, rotate: 12 }} animate={{ opacity: 1, y: 0, rotate: 4 }} exit={{ opacity: 0, y: -80, rotate: -10, transition: { duration: .25 } }} transition={{ type: "spring", stiffness: 180, damping: 18 }}><div className="motion-safe:animate-[bagBob_5s_ease-in-out_infinite]"><CoffeeBag c={c} className="w-full" /></div></motion.div>
            </AnimatePresence>
            <button onClick={e => add(c.slug, 1, e.currentTarget.parentElement?.querySelector("[data-bag]"))} className="btn relative z-[1] mt-4 w-full bg-ink text-paper">Add to cart</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Four ways to brew as four colour panels. One is open: its tool stands large, and its recipe plays
   step by step with the real timings. Point at another (or tap it) and it opens in its place. */
const dur = (sec: number) => (sec >= 60 ? `${Math.round(sec / 60)} min` : `${sec} sec`);
const PLAY = 2400;
export function GuidesTiles({ bare = false }: { bare?: boolean }) {
  const colours = [TASTES[2], TASTES[3], TASTES[0], TASTES[1]];
  const [on, setOn] = useState(0), [st, setSt] = useState(0);
  const ref = useRef<HTMLUListElement>(null), seen = useInView(ref, { amount: .3 }), reduce = useReducedMotion();
  const len = GUIDES[on].steps.length;
  const open = (i: number) => { if (i !== on) { setOn(i); setSt(0); } };
  useEffect(() => { if (!seen || reduce) return; const id = setTimeout(() => setSt(v => (v + 1) % len), PLAY); return () => clearTimeout(id); }, [st, on, seen, reduce, len]);
  return (
    <section className={cn(WRAP, bare ? "py-[clamp(28px,4vw,56px)]" : "py-[clamp(56px,8vw,120px)]")}>
      {!bare && <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><h2 className={H2}>Brew it right</h2><p className="max-w-[34ch] text-[17px] leading-relaxed text-muted">Four methods. Each guide times every step and works out the water for you.</p></div>}
      <ul ref={ref} className="flex h-[800px] flex-col gap-2.5 lg:h-[clamp(480px,40vw,600px)] lg:flex-row lg:gap-3.5">
        {GUIDES.map((g, i) => { const T = colours[i], [num, unit] = g.time.split(" "), act = i === on, step = g.steps[act ? st : 0]; return (
          <motion.li key={g.slug} onPointerEnter={e => e.pointerType === "mouse" && open(i)} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ type: "spring", stiffness: 140, damping: 20, delay: i * .08 }}
            className="relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-[28px] transition-[flex-grow] duration-700 ease-[cubic-bezier(.23,1,.32,1)]" style={{ background: T.color, color: T.ink, flexGrow: act ? 3.6 : 1 }}>
            <div className={cn("pointer-events-none absolute right-[4%] aspect-square transition-[width,rotate] duration-700 ease-[cubic-bezier(.23,1,.32,1)] max-lg:top-3 lg:bottom-[5%]", act ? "w-[34%] rotate-[-5deg] lg:w-[54%]" : "w-[88px] lg:w-[92%]")}><div className={cn(act && "motion-safe:animate-[bagBob_5s_ease-in-out_infinite]")}><ToolArt art={g.art} className="w-full" /></div></div>
            {/* closed: just the name and how long it takes */}
            <div className={cn("absolute inset-0 p-[clamp(14px,1.6vw,24px)] transition-opacity duration-300", act ? "opacity-0" : "opacity-100 delay-200")} aria-hidden={act}>
              <p className="font-display text-[clamp(52px,5.4vw,84px)] font-extrabold leading-[.8] tracking-[-0.06em] tabular-nums">{num}<span className="ml-1.5 text-[.3em] tracking-[-0.02em]">{unit}</span></p>
              <p className="mt-3 font-display text-[clamp(19px,1.7vw,26px)] font-extrabold leading-none tracking-[-0.03em]">{g.name}</p>
            </div>
            {!act && <button onClick={() => open(i)} aria-label={`Show the ${g.name} recipe`} className="absolute inset-0 rounded-[28px]" />}
            {/* open: the recipe plays */}
            <div className={cn("absolute inset-0 flex flex-col p-[clamp(16px,2.2vw,36px)] transition-opacity duration-300", act ? "opacity-100 delay-300" : "pointer-events-none opacity-0")} aria-hidden={!act}>
              <p className="font-display text-[clamp(84px,11.5vw,184px)] font-extrabold leading-[.78] tracking-[-0.065em] tabular-nums">{num}<span className="ml-2 text-[.26em] tracking-[-0.02em]">{unit}</span></p>
              <p className="mt-3 font-display text-[clamp(24px,2.5vw,38px)] font-extrabold leading-none tracking-[-0.035em]">{g.name}</p>
              <p className="mt-2.5 max-w-[34ch] text-[16px] leading-snug opacity-80 lg:max-w-[min(34ch,46%)]">{g.intro}</p>
              <div className="mt-auto lg:max-w-[46%]">
                <p className="text-[14.5px] font-bold tabular-nums">Step {(act ? st : 0) + 1} of {g.steps.length}<span className="opacity-60"> · {dur(step.s)}</span></p>
                <div className="relative mt-1.5 h-[4.2em] font-display text-[clamp(19px,1.7vw,25px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
                  <AnimatePresence mode="popLayout" initial={false}><motion.p key={`${g.slug}-${act ? st : 0}`} className="absolute inset-x-0 top-0" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12, transition: { duration: .16 } }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>{step.t}</motion.p></AnimatePresence>
                </div>
                <div className="mt-2 flex gap-1.5" aria-hidden>
                  {g.steps.map((x, k) => <span key={k} className="relative h-2 overflow-hidden rounded-full bg-current/20" style={{ flexGrow: Math.min(4, Math.max(1, x.s / 20)), flexBasis: 0 }}>
                    {act && k < st && <i className="absolute inset-0 bg-current" />}
                    {act && k === st && <motion.i key={`${on}-${st}`} className="absolute inset-0 origin-left bg-current" initial={{ scaleX: reduce ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: PLAY / 1000, ease: "linear" }} />}
                  </span>)}
                </div>
                <Link href={`/guides/${g.slug}/`} tabIndex={act ? 0 : -1} className="btn mt-5 bg-ink text-paper">Brew with the timer<ArrowUpRight size={18} strokeWidth={2.6} /></Link>
              </div>
            </div>
          </motion.li>); })}
      </ul>
    </section>
  );
}
