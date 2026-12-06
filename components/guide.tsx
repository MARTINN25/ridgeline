"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import { ToolArt } from "./art";
import { cn } from "./ui";
import { Poster } from "./poster";
import { GUIDES, Taste } from "@/lib/products";

const COL: Record<string, Taste> = { "pour-over": "citrus", press: "caramel", "french-press": "berry", espresso: "cocoa" };

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function GuideView({ slug }: { slug: string }) {
  const g = GUIDES.find(x => x.slug === slug)!;
  const [grams, setGrams] = useState(g.slug === "espresso" ? 18 : 15);
  const [i, setI] = useState(0), [left, setLeft] = useState(g.steps[0].s), [run, setRun] = useState(false);
  const done = i >= g.steps.length;
  // one timer walks through the steps
  useEffect(() => {
    if (!run || done) return;
    const t = setInterval(() => setLeft(v => {
      if (v > 1) return v - 1;
      setI(k => { const n = k + 1; if (n < g.steps.length) setLeft(g.steps[n].s); else setRun(false); return n; });
      return 0;
    }), 1000);
    return () => clearInterval(t);
  }, [run, done, g]);
  const reset = () => { setRun(false); setI(0); setLeft(g.steps[0].s); };
  const jump = (k: number) => { setI(k); setLeft(g.steps[k].s); };
  const water = Math.round(grams * g.ratio), lo = g.slug === "espresso" ? 14 : 8, hi = g.slug === "espresso" ? 22 : 60;
  return (
    <>
    <Poster t={COL[g.slug] ?? "citrus"} title={g.name} tape={[g.time, `1 to ${g.ratio}`, g.grind.toLowerCase(), `${g.steps.length} steps`]} text={<>{g.intro} Grind: {g.grind.toLowerCase()}.</>} crumb={<nav aria-label="Breadcrumb"><Link href="/guides/" className="underline underline-offset-4">Brew guides</Link> / {g.name}</nav>}
      art={<div className="relative mx-auto w-[min(70%,340px)]"><p className="absolute -left-[18%] top-0 font-display text-[clamp(72px,9vw,140px)] font-extrabold leading-[.8] tracking-[-0.06em] opacity-25">{g.time.split(" ")[0]}<span className="text-[.3em]">{g.time.split(" ")[1]}</span></p><div className="motion-safe:animate-[bagBob_5s_ease-in-out_infinite]"><ToolArt art={g.art} className="relative w-full" /></div></div>} />
    <div className="mx-auto max-w-[1280px] px-[clamp(18px,4vw,56px)] pb-24">
      <div className="mt-[clamp(28px,4vw,56px)] grid gap-[clamp(16px,3vw,40px)] lg:grid-cols-[380px_1fr]">
        <section className="h-fit rounded-[24px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)]" aria-label="Ratio calculator">
          <h2 className="font-display text-[24px] font-extrabold">How much water?</h2>
          <label htmlFor="grams" className="mt-4 flex items-baseline justify-between text-[15.5px]"><span>Coffee</span><b className="font-display text-[34px] font-extrabold tabular-nums">{grams} g</b></label>
          <input id="grams" type="range" min={lo} max={hi} value={grams} onChange={e => setGrams(+e.target.value)} className="range mt-2 w-full" style={{ ["--p" as string]: `${((grams - lo) / (hi - lo)) * 100}%` }} />
          <p className="mt-5 flex items-baseline justify-between border-t border-line pt-4 text-[15.5px]"><span>{g.slug === "espresso" ? "Espresso out" : "Water"}</span><b className="font-display text-[34px] font-extrabold tabular-nums">{water} {g.slug === "espresso" ? "g" : "ml"}</b></p>
          <p className="mt-1 text-[14px] text-muted">Ratio 1 to {g.ratio}{g.slug !== "espresso" && `, about ${Math.max(1, Math.round(water / 240))} ${water < 360 ? "cup" : "cups"}`}</p>
        </section>
        <section aria-label="Steps">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-display text-[clamp(56px,9vw,104px)] font-extrabold leading-none tracking-[-0.04em] tabular-nums" aria-live="off">{done ? "Done" : mmss(left)}</p>
            <div className="ml-auto flex gap-2"><button onClick={() => (done ? reset() : setRun(r => !r))} className="btn bg-taste text-taste-ink">{done ? <><RotateCcw size={18} />Again</> : run ? <><Pause size={18} />Pause</> : <><Play size={18} />{i || left < g.steps[0].s ? "Resume" : "Start timer"}</>}</button>{!done && <button onClick={reset} aria-label="Reset timer" className="btn btn-line w-[52px] px-0"><RotateCcw size={18} /></button>}</div>
          </div>
          <ol className="mt-6 grid gap-2.5">{g.steps.map((s, k) => { const cur = k === i && !done, past = k < i; return (
            <li key={s.t}><button onClick={() => jump(k)} aria-current={cur ? "step" : undefined} className={cn("relative flex w-full items-center gap-4 overflow-hidden rounded-[18px] p-4 text-left transition-[box-shadow,opacity]", cur ? "bg-card shadow-[0_0_0_2px_var(--color-ink)]" : "bg-card shadow-[0_0_0_1px_var(--color-line)]", past && "opacity-55")}>
              {cur && <motion.i className="absolute inset-y-0 left-0 w-full origin-left bg-taste-soft" animate={{ scaleX: 1 - left / s.s }} transition={{ duration: run ? 1 : .2, ease: "linear" }} />}
              <b className={cn("relative grid h-9 w-9 shrink-0 place-items-center rounded-full text-[15px]", past ? "bg-ink text-paper" : "bg-taste text-taste-ink")}>{past ? <Check size={16} strokeWidth={3.5} /> : k + 1}</b>
              <span className="relative flex-1 text-[17px]">{s.t}</span><span className="relative text-[15px] font-semibold tabular-nums text-muted">{mmss(s.s)}</span>
            </button></li>); })}</ol>
        </section>
      </div>
    </div>
    </>
  );
}
