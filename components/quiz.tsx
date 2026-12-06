"use client";

/* Find your coffee: four questions, each one nudges the score of every coffee. Every answer is a
   tile with a photo of the thing itself, so you can choose by looking: point at a tile and it takes
   its colour while the picture comes forward. */
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { ProductCard } from "@/components/card";
import { asset, cn } from "@/components/ui";
import { COFFEES, Coffee, TASTES, Taste, taste } from "@/lib/products";

type Score = (c: Coffee) => number;
interface Answer { l: string; sub: string; t: Taste; img: string[]; s: Score; k?: number; sides?: boolean }   // k: picture scale; sides: two half-hidden heaps left and right
const has = (c: Coffee, t: Taste) => +c.tastes.includes(t);
const Q: { q: string; hint: string; a: Answer[] }[] = [
  { q: "How do you brew?", hint: "The method decides how much of the roast you taste.", a: [
    { l: "Pour-over or drip", sub: "Clean and clear", t: "citrus", img: ["tools/v60"], k: .8, s: c => (c.roast === "light" ? 3 : c.roast === "medium" ? 2 : 0) },
    { l: "Espresso machine", sub: "Short and strong", t: "cocoa", img: ["quiz/espresso"], k: .7, s: c => (c.roast === "dark" ? 3 : c.roast === "medium" ? 2.5 : .5) },
    { l: "French press", sub: "Heavy and rich", t: "caramel", img: ["quiz/frenchpress"], k: .8, s: c => (c.roast === "dark" ? 3 : c.roast === "medium" ? 2 : 1) + (c.process === "natural" ? .5 : 0) },
    { l: "Whatever is nearby", sub: "No fuss", t: "berry", img: ["quiz/mug"], k: .84, s: c => (c.roast === "medium" ? 3 : 1.5) }] },
  { q: "Milk or black?", hint: "Milk hides fruit and loves chocolate and caramel.", a: [
    { l: "Black", sub: "Nothing added", t: "cocoa", img: ["quiz/black"], k: .9, s: c => has(c, "citrus") + has(c, "floral") + has(c, "berry") + 1 },
    { l: "A splash of milk", sub: "Just a little", t: "caramel", img: ["quiz/splash"], k: .9, s: c => has(c, "caramel") * 1.5 + has(c, "cocoa") + 1 },
    { l: "Lots of milk", sub: "Latte, flat white", t: "floral", img: ["quiz/latte"], k: .9, s: c => has(c, "cocoa") * 2 + has(c, "caramel") * 1.5 + (c.roast === "light" ? -1 : .5) }] },
  { q: "Which taste pulls you in?", hint: "Go with the one that makes you hungry.", a: TASTES.map(t => ({ l: t.id, sub: t.words, t: t.id, img: [`bits/${t.id}-0`, `bits/${t.id}-1`, `bits/${t.id}-2`], s: (c: Coffee) => (c.tastes[0] === t.id ? 4 : has(c, t.id) * 2.5) })) },
  { q: "How strong do you like it?", hint: "Strength here means roast, not caffeine.", a: [
    { l: "Light and bright", sub: "Tea-like", t: "citrus", img: ["quiz/beans-light"], sides: true, s: c => (c.roast === "light" ? 3 : c.roast === "medium" ? 1 : -1) },
    { l: "Somewhere in the middle", sub: "Balanced", t: "caramel", img: ["quiz/beans-medium"], sides: true, s: c => (c.roast === "medium" ? 3 : 1) },
    { l: "Dark and bold", sub: "Bittersweet", t: "cocoa", img: ["quiz/beans-dark"], sides: true, s: c => (c.roast === "dark" ? 3 : c.roast === "medium" ? 1 : -1) }] },
];
const MAX = 3.5 + 3 + 4 + 3;
const src = (p: string) => asset(`/img/${p}.webp`);

/* One answer. The words sit dead centre and every tile is the same size. Point at a tile (or tap
   it) and it takes its colour while the thing itself flies in from all four corners, around the
   words, never over them. Photos of tools and cups are tinted into the tile's colour. */
const SLOTS: { pos: React.CSSProperties; r: number; fx: string; fy: string; s: number }[] = [
  { pos: { left: "-3%", top: "-9%" }, r: -16, fx: "-80%", fy: "-80%", s: 1 },
  { pos: { right: "-3%", bottom: "-10%" }, r: -12, fx: "80%", fy: "80%", s: 1.06 },
  { pos: { right: "0%", top: "-12%" }, r: 18, fx: "80%", fy: "-80%", s: .82 },
  { pos: { left: "2%", bottom: "-13%" }, r: 12, fx: "-80%", fy: "80%", s: .86 },
];
// beans: one heap pushed in from each side, turned so its round top faces the words
const SIDES: typeof SLOTS = [
  { pos: { left: "calc(var(--w) * -.45)", top: "calc(50% - var(--w) / 2)" }, r: 90, fx: "-60%", fy: "0%", s: 1.55 },
  { pos: { right: "calc(var(--w) * -.45)", top: "calc(50% - var(--w) / 2)" }, r: -90, fx: "60%", fy: "0%", s: 1.55 },
];
function Tile({ a, i, n, on, sel, inline, onPick }: { a: Answer; i: number; n: number; on: boolean; sel: boolean; inline: boolean; onPick: () => void }) {
  const T = taste(a.t), photo = !a.img[0].startsWith("bits/");
  return (
    <motion.button role="radio" aria-checked={sel} data-on={on} onClick={onPick} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .06 + i * .055, type: "spring", stiffness: 230, damping: 23 }} whileTap={{ scale: .97 }}
      className={cn("qt relative flex flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[var(--s)] px-3 text-center text-ink transition-colors duration-300 [container-type:size] data-[on=true]:bg-[var(--c)] data-[on=true]:text-[var(--i)] [@media(hover:hover)]:hover:bg-[var(--c)] [@media(hover:hover)]:hover:text-[var(--i)]",
        n === 5 && "max-sm:last:col-span-2", inline ? "h-[118px] sm:h-[clamp(150px,12.5vw,196px)]" : "h-[124px] sm:h-[clamp(180px,17vw,260px)]")}
      style={{ ["--s" as string]: inline ? "var(--color-card)" : T.soft, ["--c" as string]: T.color, ["--i" as string]: T.ink, ["--o" as string]: a.sides ? .95 : photo ? .7 : .78 }}>
      {(a.sides ? SIDES : SLOTS).map((sl, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={k} src={src(a.img[k % a.img.length])} alt="" aria-hidden draggable={false} className={cn("qt-bit", photo && "mix-blend-luminosity", k > 1 && "max-sm:hidden")} style={{ ...sl.pos, ["--r" as string]: `${sl.r}deg`, ["--fx" as string]: sl.fx, ["--fy" as string]: sl.fy, ["--z" as string]: sl.s * (a.k ?? 1), ["--d" as string]: `${k * 55}ms`, ...(a.sides ? { ["--r0" as string]: `${sl.r}deg` } : {}) }} />
      ))}
      <span className={cn("relative z-[1] max-w-[11ch] font-display font-extrabold capitalize leading-[.95] tracking-[-0.04em]", inline ? "text-[clamp(21px,1.9vw,30px)]" : "text-[clamp(22px,2.5vw,42px)]")}>{a.l}</span>
      <span className={cn("relative z-[1] mt-1.5 max-w-[20ch] leading-snug opacity-70", inline ? "text-[14.5px]" : "text-[clamp(14.5px,1.05vw,17px)]")}>{a.sub}</span>
    </motion.button>
  );
}

export function QuizFlow({ inline = false }: { inline?: boolean }) {
  const H = inline ? "h3" : "h1";
  const [step, setStep] = useState(0), [pick, setPick] = useState<number[]>([]), [dir, setDir] = useState(1), [flash, setFlash] = useState(-1);
  const lock = useRef(false);
  const done = step >= Q.length, n = Q.length;
  // the chosen tile keeps its colour for a beat, then the next question slides in
  const choose = (i: number) => { if (lock.current) return; lock.current = true; setDir(1); setPick(p => [...p.slice(0, step), i]); setFlash(i); setTimeout(() => { setStep(s => s + 1); setFlash(-1); lock.current = false; }, 460); };
  const back = () => { setDir(-1); setStep(s => Math.max(0, s - 1)); };
  const again = () => { setDir(-1); setPick([]); setStep(0); };
  const ranked = done ? COFFEES.map(c => ({ c, s: pick.reduce((a, k, qi) => a + Q[qi].a[k].s(c), 0) })).sort((a, b) => b.s - a.s).slice(0, 3) : [];
  const cols = done ? "" : Q[step].a.length > 4 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : Q[step].a.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  const TITLE = cn("font-display font-extrabold leading-[.9] tracking-[-0.045em]", inline ? "text-[clamp(28px,2.8vw,44px)]" : "text-[clamp(44px,6.4vw,108px)]");

  const progress = (
    <div className="flex items-center gap-3">
      <button onClick={back} disabled={step === 0} aria-label="Previous question" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition-[opacity,scale] duration-200 active:scale-90 disabled:opacity-20"><ArrowLeft size={18} /></button>
      <div className="flex flex-1 gap-1.5" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={n} aria-valuenow={Math.min(step, n)}>
        {Q.map((_, k) => <span key={k} className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink/10"><i className={cn("block h-full origin-left rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)]", k < step ? "scale-x-100" : "scale-x-0")} /></span>)}
      </div>
      <span className="font-display text-[22px] font-extrabold leading-none tabular-nums">{done ? "Done" : <>{step + 1}<span className="opacity-40"> / {n}</span></>}</span>
    </div>
  );
  const body = (
    <AnimatePresence mode="wait" custom={dir}>
      {!done ? (
        <motion.section key={step} initial={{ opacity: 0, x: dir * 70 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -70, transition: { duration: .16 } }} transition={{ type: "spring", stiffness: 260, damping: 28 }} className="min-w-0 flex-1">
          <H className={TITLE}>{Q[step].q}</H>
          <p className={cn("text-muted", inline ? "mt-2.5 text-[16.5px]" : "mt-4 text-[clamp(17px,1.4vw,21px)]")}>{Q[step].hint}</p>
          <div role="radiogroup" aria-label={Q[step].q} className={cn("grid content-start gap-[clamp(8px,.9vw,14px)]", cols, inline ? "mt-5" : "mt-[clamp(24px,3vw,44px)]")}>
            {Q[step].a.map((a, i) => <Tile key={a.l} a={a} i={i} n={Q[step].a.length} on={flash === i} sel={pick[step] === i} inline={inline} onPick={() => choose(i)} />)}
          </div>
        </motion.section>
      ) : (
        <motion.section key="result" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 26 }} className="min-w-0 flex-1">
          <H className={TITLE}>Your three coffees</H>
          <p className="mt-4 max-w-[52ch] text-[18px] text-muted">You brew with {Q[0].a[pick[0]].l.toLowerCase()}, drink it {Q[1].a[pick[1]].l.toLowerCase()}, and like {Q[2].a[pick[2]].l}. These fit best.</p>
          <ul className="mt-8 grid gap-[clamp(10px,1.2vw,18px)] sm:grid-cols-2 lg:grid-cols-3">
            {ranked.map(({ c, s }, i) => (
              <motion.li key={c.slug} initial={{ opacity: 0, y: 40, rotate: (i - 1) * 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .15 + i * .12, type: "spring", stiffness: 180, damping: 20 }} className="relative">
                <span className="absolute -top-3 left-4 z-10 rounded-full bg-ink px-3.5 py-1.5 text-[14px] font-bold text-paper tabular-nums">{Math.max(60, Math.min(99, Math.round((s / MAX) * 100)))}% match</span>
                <ProductCard it={c} />
              </motion.li>))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3"><button onClick={again} className="btn btn-line"><RotateCcw size={17} />Start again</button><Link href="/shop/" className="btn btn-ink">See the whole shop</Link></div>
        </motion.section>
      )}
    </AnimatePresence>
  );

  // on the home page: the pitch on the left, the question beside it
  if (inline) return (
    <div className="grid items-center gap-x-[clamp(24px,3.4vw,64px)] gap-y-6 lg:grid-cols-[minmax(230px,.5fr)_2fr]">
      <div className="flex flex-col">
        <h2 className="font-display text-[clamp(36px,3.7vw,62px)] font-extrabold leading-[.9] tracking-[-0.045em]">Not sure? Four taps.</h2>
        <p className="mt-3 max-w-[30ch] text-[16.5px] leading-relaxed opacity-75">Answer right here. You get three coffees and how well each one fits you.</p>
        <div className="mt-6">{progress}</div>
      </div>
      <div className="flex min-w-0">{body}</div>
    </div>
  );
  // its own page: the whole screen is the question
  return (
    <div className="mx-auto flex min-h-[calc(100svh-72px)] max-w-[1560px] flex-col px-[clamp(18px,3vw,56px)] pb-[clamp(28px,5vw,72px)] pt-[clamp(14px,2vw,28px)]">
      <div className="mx-auto w-full max-w-[720px]">{progress}</div>
      <div className="flex flex-1 items-center py-[clamp(22px,3vw,44px)]">{body}</div>
    </div>
  );
}
