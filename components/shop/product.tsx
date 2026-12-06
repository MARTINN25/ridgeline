"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Heart, Minus, Plus, Star } from "lucide-react";
import { ProductCard, Thumb, tint } from "@/components/card";
import { useStore } from "@/components/store";
import { cn } from "@/components/ui";
import { Bits } from "@/components/home/bits";
import { COFFEES, GRINDS, RECIPES, SIZES, TOOLS, inStock, isCoffee, item, money, reviewsFor, taste, unitPrice, wheel } from "@/lib/products";

const Stars = ({ n, size = 15 }: { n: number; size?: number }) => <span className="flex" aria-label={`${n} out of 5`}>{[1, 2, 3, 4, 5].map(i => <Star key={i} size={size} className={i <= Math.round(n) ? "fill-ink text-ink" : "text-ink/25"} />)}</span>;

function Wheel({ data }: { data: [string, number][] }) {
  const P = (i: number, v: number) => { const a = (-90 + i * 72) * Math.PI / 180; return [150 + Math.cos(a) * v * 10.5, 150 + Math.sin(a) * v * 10.5]; };
  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[360px]" role="img" aria-label={`Flavour wheel: ${data.map(([k, v]) => `${k} ${v} of 10`).join(", ")}`}>
      {[10, 7.5, 5, 2.5].map(r => <polygon key={r} points={data.map((_, i) => P(i, r).join(",")).join(" ")} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />)}
      {data.map((_, i) => <line key={i} x1="150" y1="150" x2={P(i, 10)[0]} y2={P(i, 10)[1]} stroke="var(--color-line)" strokeWidth="1.5" />)}
      <motion.polygon initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: .5 }} transition={{ type: "spring", stiffness: 120, damping: 14 }} style={{ transformOrigin: "150px 150px" }}
        points={data.map(([, v], i) => P(i, v).join(",")).join(" ")} fill="var(--color-taste)" fillOpacity=".75" stroke="var(--color-ink)" strokeWidth="2.5" strokeLinejoin="round" />
      {data.map(([k, v], i) => { const [x, y] = P(i, 12.4); return <text key={k} x={x} y={y + 4} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="var(--color-ink)">{k} {v}</text>; })}
    </svg>
  );
}

export function Product({ slug }: { slug: string }) {
  const it = item(slug)!, coffee = isCoffee(it) ? it : null;
  const { add, wish, toggleWish, reviews, addReview } = useStore();
  const reduce = useReducedMotion();
  const [size, setSize] = useState<number>(250), [grind, setGrind] = useState<string>(GRINDS[0]), [every, setEvery] = useState(0), [qty, setQty] = useState(1);
  const [just, setJust] = useState(false), [recipe, setRecipe] = useState(0), [star, setStar] = useState(0);
  const [form, setForm] = useState({ who: "", text: "", stars: 5, err: "" });
  const stage = useRef<HTMLDivElement>(null);
  const T = coffee ? taste(coffee.tastes[0]) : null;
  useEffect(() => { if (!T) return; const s = document.documentElement.style; s.setProperty("--taste", T.color); s.setProperty("--taste-soft", T.soft); s.setProperty("--taste-ink", T.ink); }, [T]);
  const lean = (e: React.PointerEvent) => {
    const el = stage.current; if (!el || reduce || e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`); el.style.setProperty("--rx", `${(-y * 12).toFixed(2)}deg`); el.style.setProperty("--px", `${(x * -22).toFixed(1)}px`); el.style.setProperty("--py", `${(y * -16).toFixed(1)}px`);
  };
  const price = unitPrice(slug, coffee ? size : 0, every), stock = inStock(slug), liked = wish.includes(slug);
  const put = () => { add(slug, qty, stage.current?.querySelector("[data-bag]"), { size, grind, every }); setJust(true); setTimeout(() => setJust(false), 1500); };
  const all = [...reviews.filter(r => r.slug === slug), ...reviewsFor(slug)], shown = star ? all.filter(r => r.stars === star) : all;
  const send = (e: React.FormEvent) => { e.preventDefault(); if (form.who.trim().length < 2 || form.text.trim().length < 10) { setForm(f => ({ ...f, err: "Add your name and at least a sentence." })); return; } addReview({ who: form.who.trim(), text: form.text.trim(), stars: form.stars, slug }); setForm({ who: "", text: "", stars: 5, err: "" }); setStar(0); };
  const Pick = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => <button role="radio" aria-checked={on} onClick={onClick} className={cn("rounded-full px-4 py-2.5 text-[15px] font-semibold transition-[background-color,box-shadow,color]", on ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_20%,transparent)] hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]")}>{children}</button>;
  const pairs = coffee ? TOOLS.slice(0, 3) : COFFEES.filter(c => c.fresh).slice(0, 3);

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)] pb-24 pt-4">
      <nav aria-label="Breadcrumb" className="text-[14.5px] text-muted"><Link href="/shop/" className="underline underline-offset-4">Shop</Link> / {it.name}</nav>
      <div className="mt-5 grid gap-[clamp(24px,4vw,64px)] lg:grid-cols-[1.05fr_1fr]">
        <div ref={stage} onPointerMove={lean} className="relative grid aspect-square place-items-center overflow-hidden rounded-[28px] [perspective:1200px] lg:sticky lg:top-[92px] lg:aspect-auto lg:h-[calc(100svh-124px)] lg:max-h-[760px]" style={{ background: tint(it) }}>
          {coffee && <Bits t={coffee.tastes[0]} />}
          <motion.div initial={reduce ? false : { y: 60, opacity: 0, rotate: -8 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 160, damping: 18 }} className={coffee ? "w-[40%] max-w-[300px]" : "w-[46%] max-w-[330px]"}>
            <div className="transition-[translate] duration-300 ease-out [translate:calc(var(--px,0px)*-.6)_calc(var(--py,0px)*-.6)]"><Thumb it={it} className="thumb w-full" /></div>
          </motion.div>
          <button onClick={() => toggleWish(slug)} aria-pressed={liked} aria-label={liked ? "Remove from wishlist" : "Save to wishlist"} className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-card transition-transform active:scale-90"><Heart size={21} className={liked ? "fill-[#E23D6D] text-[#E23D6D]" : ""} /></button>
        </div>

        <div>
          <h1 className="font-display text-[clamp(44px,6vw,88px)] font-extrabold leading-[.92] tracking-[-0.04em]">{it.name}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[15px] text-muted"><Stars n={it.rating} /><b className="text-ink">{it.rating}</b>{all.length} reviews</p>
          {coffee ? (
            <>
              <ul className="mt-5 flex flex-wrap gap-2">{coffee.notes.map(n => <li key={n} className="rounded-full bg-taste px-3.5 py-1.5 text-[15px] font-semibold text-taste-ink">{n}</li>)}</ul>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-line py-5 text-[15px] sm:grid-cols-4">{[["Origin", coffee.origin], ["Altitude", `${coffee.altitude.toLocaleString("en-US")} m`], ["Process", coffee.process], ["Roast", coffee.roast]].map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold capitalize">{v}</dd></div>)}</dl>
              <p className="mt-4 text-[15.5px] text-muted">Grown at {coffee.farm}.</p>
              <div className="mt-7 grid gap-6">
                <div role="radiogroup" aria-label="Size"><p className="mb-2 font-display text-[17px] font-extrabold">Size</p><div className="flex flex-wrap gap-2">{SIZES.map(s => <Pick key={s} on={size === s} onClick={() => setSize(s)}>{s === 1000 ? "1 kg" : `${s} g`}</Pick>)}</div></div>
                <div role="radiogroup" aria-label="Grind"><p className="mb-2 font-display text-[17px] font-extrabold">Grind</p><div className="flex flex-wrap gap-2">{GRINDS.map(g => <Pick key={g} on={grind === g} onClick={() => setGrind(g)}>{g}</Pick>)}</div></div>
                <div role="radiogroup" aria-label="How often" className="grid gap-2 sm:grid-cols-2">
                  {[[0, "One time", money(unitPrice(slug, size, 0))], [2, "Subscribe, save 15%", money(unitPrice(slug, size, 2))]].map(([v, l, p]) => { const on = v === 0 ? every === 0 : every > 0; return (
                    <button key={l as string} role="radio" aria-checked={on} onClick={() => setEvery(v === 0 ? 0 : every || 2)} className={cn("rounded-[18px] p-4 text-left transition-[box-shadow,background-color]", on ? "bg-card shadow-[0_0_0_2px_var(--color-ink)]" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_18%,transparent)]")}>
                      <span className="flex items-center justify-between text-[16px] font-bold">{l}<span className="tabular-nums">{p}</span></span><span className="mt-0.5 block text-[14px] text-muted">{v === 0 ? "Ships within two days of roasting" : "Pause, skip or cancel any time"}</span>
                    </button>); })}
                </div>
                <AnimatePresence initial={false}>{every > 0 && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="-mt-2 overflow-hidden"><div role="radiogroup" aria-label="Delivery every" className="flex flex-wrap items-center gap-2 pb-1 pt-1"><span className="mr-1 text-[15px] text-muted">Deliver every</span>{[2, 3, 4].map(w => <Pick key={w} on={every === w} onClick={() => setEvery(w)}>{w} weeks</Pick>)}</div></motion.div>}</AnimatePresence>
              </div>
            </>
          ) : <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-muted">{isCoffee(it) ? "" : it.blurb}</p>}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex h-14 items-center rounded-full bg-card shadow-[0_0_0_1px_var(--color-line)]" role="group" aria-label="Quantity"><button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="One less" className="grid h-14 w-12 place-items-center rounded-full"><Minus size={17} /></button><b className="w-7 text-center tabular-nums" aria-live="polite">{qty}</b><button onClick={() => setQty(q => Math.min(20, q + 1))} aria-label="One more" className="grid h-14 w-12 place-items-center rounded-full"><Plus size={17} /></button></div>
            {stock ? <button onClick={put} className="btn h-14 flex-1 bg-taste text-[17px] text-taste-ink">{just ? <><Check size={19} strokeWidth={3} />Added to cart</> : <>Add to cart, {money(price * qty)}</>}</button> : <span className="btn h-14 flex-1 bg-ink/8 text-muted">Sold out, back on Tuesday</span>}
          </div>
          <p className="mt-3 text-[14px] text-muted">Free shipping over $40. Demo shop: nothing is charged or shipped.</p>
        </div>
      </div>

      {coffee && (
        <section className="mt-[clamp(56px,8vw,112px)] grid gap-[clamp(24px,4vw,64px)] lg:grid-cols-2">
          <div><h2 className="font-display text-[clamp(32px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">How it tastes</h2><div className="mt-6 grid place-items-center rounded-[26px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)]"><Wheel data={wheel(coffee)} /></div></div>
          <div>
            <h2 className="font-display text-[clamp(32px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">How to brew it</h2>
            <div role="tablist" aria-label="Brew method" className="mt-6 flex gap-2">{RECIPES.map((r, i) => <button key={r.id} role="tab" aria-selected={recipe === i} onClick={() => setRecipe(i)} className={cn("rounded-full px-4 py-2.5 text-[15px] font-semibold", recipe === i ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_20%,transparent)]")}>{r.id}</button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={recipe} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: .1 } }} transition={{ duration: .25 }} className="mt-4 rounded-[26px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)]">
              <dl className="grid grid-cols-3 gap-4 border-b border-line pb-4 text-[15px]">{[["Coffee", RECIPES[recipe].dose], ["Water", RECIPES[recipe].water], ["Time", RECIPES[recipe].time]].map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
              <ol className="mt-4 grid gap-3">{RECIPES[recipe].steps.map((s, i) => <li key={s} className="flex gap-3 text-[16px]"><b className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-taste text-[13.5px] text-taste-ink">{i + 1}</b>{s}</li>)}</ol>
            </motion.div></AnimatePresence>
          </div>
        </section>
      )}

      <section className="mt-[clamp(56px,8vw,112px)]">
        <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="font-display text-[clamp(32px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">Reviews</h2>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter reviews by stars">{[0, 5, 4, 3].map(n => <button key={n} aria-pressed={star === n} onClick={() => setStar(n)} className={cn("flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] font-semibold", star === n ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_20%,transparent)]")}>{n ? <>{n}<Star size={13} className="fill-current" /></> : "All"}</button>)}</div></div>
        <div className="mt-6 grid gap-[clamp(16px,3vw,40px)] lg:grid-cols-[1fr_380px]">
          <ul className="grid content-start gap-3 sm:grid-cols-2"><AnimatePresence mode="popLayout" initial={false}>{shown.map((r, i) => <motion.li layout key={r.who + r.text + i} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }} className="rounded-[20px] bg-card p-5 shadow-[0_0_0_1px_var(--color-line)]"><Stars n={r.stars} /><p className="mt-2.5 text-[16px] leading-relaxed">{r.text}</p><p className="mt-3 text-[14px] font-semibold text-muted">{r.who}</p></motion.li>)}</AnimatePresence>{!shown.length && <li className="text-muted">No reviews with {star} stars yet.</li>}</ul>
          <form onSubmit={send} noValidate className="h-fit rounded-[22px] bg-card p-5 shadow-[0_0_0_1px_var(--color-line)]">
            <p className="font-display text-[22px] font-extrabold">Write a review</p>
            <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Your rating">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} role="radio" aria-checked={form.stars === n} aria-label={`${n} stars`} onClick={() => setForm(f => ({ ...f, stars: n }))} className="p-0.5"><Star size={26} className={n <= form.stars ? "fill-ink text-ink" : "text-ink/25"} /></button>)}</div>
            <label className="mt-3 block text-[14.5px] font-semibold">Your name<input className="field mt-1.5" value={form.who} onChange={e => setForm(f => ({ ...f, who: e.target.value, err: "" }))} aria-invalid={!!form.err && form.who.trim().length < 2} /></label>
            <label className="mt-3 block text-[14.5px] font-semibold">How was it?<textarea className="field mt-1.5 h-28 resize-none py-3" value={form.text} onChange={e => setForm(f => ({ ...f, text: e.target.value, err: "" }))} aria-invalid={!!form.err && form.text.trim().length < 10} /></label>
            <p className="mt-2 min-h-[1.3em] text-[14px] font-semibold text-[#C8303F]" role="alert">{form.err}</p>
            <button className="btn btn-ink mt-1 w-full">Post review</button>
          </form>
        </div>
      </section>

      <section className="mt-[clamp(56px,8vw,112px)]"><h2 className="font-display text-[clamp(32px,4vw,56px)] font-extrabold leading-none tracking-[-0.035em]">{coffee ? "Pairs well with" : "Fresh this week"}</h2><ul className="mt-6 grid grid-cols-2 gap-[clamp(10px,1.2vw,18px)] lg:grid-cols-3">{pairs.map(p => <li key={p.slug}><ProductCard it={p} /></li>)}</ul></section>
    </div>
  );
}
