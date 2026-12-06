"use client";

/* The shop: every filter lives in the URL, so a filtered view can be shared or reloaded */
import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/card";
import { Select } from "@/components/select";
import { cn } from "@/components/ui";
import { COFFEES, ITEMS, TASTES, Taste, inStock, isCoffee } from "@/lib/products";

const ROASTS = ["light", "medium", "dark"], PROCESSES = ["washed", "natural", "honey"];
const ORIGINS = [...new Set(COFFEES.map(c => c.origin))].sort();
const SORTS = [["featured", "Featured"], ["low", "Price, low to high"], ["high", "Price, high to low"], ["rated", "Best rated"], ["new", "Newest roast"]];
const MAXP = 90;

export function Shop() {
  const sp = useSearchParams(), router = useRouter(), path = usePathname();
  const list = (k: string) => (sp.get(k) ?? "").split(",").filter(Boolean);
  const f = { taste: list("taste"), roast: list("roast"), origin: list("origin"), process: list("process"), q: sp.get("q") ?? "", max: +(sp.get("max") ?? MAXP), stock: sp.get("stock") === "1", kind: sp.get("kind") ?? "", sort: sp.get("sort") ?? "featured", view: sp.get("view") ?? "grid" };
  const [panel, setPanel] = useState(false);
  const [q, setQ] = useState(f.q);
  const set = (k: string, v: string) => { const p = new URLSearchParams(sp.toString()); if (v) p.set(k, v); else p.delete(k); router.replace(`${path}${p.size ? `?${p}` : ""}`, { scroll: false }); };
  const toggle = (k: "taste" | "roast" | "origin" | "process", v: string) => set(k, (f[k].includes(v) ? f[k].filter(x => x !== v) : [...f[k], v]).join(","));
  useEffect(() => { const t = setTimeout(() => { if (q !== f.q) set("q", q); }, 250); return () => clearTimeout(t); }, [q]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setQ(f.q); }, [f.q]);

  // the page takes the colour of the taste you are shopping
  useEffect(() => {
    const T = TASTES.find(t => t.id === f.taste[0]) ?? TASTES[2], s = document.documentElement.style;
    s.setProperty("--taste", T.color); s.setProperty("--taste-soft", T.soft); s.setProperty("--taste-ink", T.ink);
  }, [f.taste.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  const items = useMemo(() => {
    const coffeeOnly = f.taste.length || f.roast.length || f.origin.length || f.process.length;
    let r = ITEMS.filter(it => {
      if (f.kind === "coffee" && !isCoffee(it)) return false;
      if (f.kind === "tools" && isCoffee(it)) return false;
      if (!isCoffee(it)) return !coffeeOnly && it.price <= f.max && (!f.q || it.name.toLowerCase().includes(f.q.toLowerCase())) && (!f.stock || inStock(it.slug));
      return (!f.taste.length || f.taste.some(t => it.tastes.includes(t as Taste))) && (!f.roast.length || f.roast.includes(it.roast)) && (!f.origin.length || f.origin.includes(it.origin)) && (!f.process.length || f.process.includes(it.process))
        && it.price <= f.max && (!f.stock || inStock(it.slug)) && (!f.q || `${it.name} ${it.origin} ${it.notes.join(" ")}`.toLowerCase().includes(f.q.toLowerCase()));
    });
    if (f.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (f.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (f.sort === "rated") r = [...r].sort((a, b) => b.rating - a.rating);
    if (f.sort === "new") r = [...r].sort((a, b) => +(isCoffee(b) && !!b.fresh) - +(isCoffee(a) && !!a.fresh));
    return r;
  }, [sp]); // eslint-disable-line react-hooks/exhaustive-deps

  const chips: [string, () => void][] = [
    ...f.taste.map(v => [v, () => toggle("taste", v)] as [string, () => void]), ...f.roast.map(v => [`${v} roast`, () => toggle("roast", v)] as [string, () => void]),
    ...f.origin.map(v => [v, () => toggle("origin", v)] as [string, () => void]), ...f.process.map(v => [v, () => toggle("process", v)] as [string, () => void]),
    ...(f.max < MAXP ? [[`up to $${f.max}`, () => set("max", "")] as [string, () => void]] : []), ...(f.stock ? [["in stock", () => set("stock", "")] as [string, () => void]] : []),
    ...(f.kind ? [[f.kind === "tools" ? "brewing tools" : "coffee only", () => set("kind", "")] as [string, () => void]] : []), ...(f.q ? [[`“${f.q}”`, () => { setQ(""); set("q", ""); }] as [string, () => void]] : []),
  ];
  const clear = () => { setQ(""); router.replace(`${path}${f.view === "list" ? "?view=list" : ""}`, { scroll: false }); };

  const Check = ({ on, label, onClick, dot }: { on: boolean; label: string; onClick: () => void; dot?: string }) => (
    <button role="checkbox" aria-checked={on} onClick={onClick} className="flex w-full items-center gap-2.5 rounded-lg py-1.5 text-left text-[15px] capitalize">
      <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-md transition-colors", on ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_30%,transparent)]")}>{on && <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4.5 4 7.5 10 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
      {dot && <i className="h-2.5 w-2.5 rounded-full" style={{ background: dot }} />}{label}
    </button>
  );
  const Group = ({ title, children }: { title: string; children: React.ReactNode }) => <fieldset className="border-t border-line py-4"><legend className="float-left mb-2 w-full font-display text-[17px] font-extrabold">{title}</legend><div className="clear-both">{children}</div></fieldset>;
  const filters = (
    <>
      <Group title="Taste"><div className="flex flex-wrap gap-1.5">{TASTES.map(t => { const on = f.taste.includes(t.id); return <button key={t.id} aria-pressed={on} onClick={() => toggle("taste", t.id)} className="rounded-full px-3.5 py-1.5 text-[14.5px] font-semibold transition-[background-color,box-shadow]" style={on ? { background: t.color, color: t.ink } : { boxShadow: "inset 0 0 0 1.5px color-mix(in oklab, var(--color-ink) 18%, transparent)" }}>{t.id}</button>; })}</div></Group>
      <Group title="Roast">{ROASTS.map(v => <Check key={v} on={f.roast.includes(v)} label={v} onClick={() => toggle("roast", v)} />)}</Group>
      <Group title="Origin">{ORIGINS.map(v => <Check key={v} on={f.origin.includes(v)} label={v} onClick={() => toggle("origin", v)} />)}</Group>
      <Group title="Process">{PROCESSES.map(v => <Check key={v} on={f.process.includes(v)} label={v} onClick={() => toggle("process", v)} />)}</Group>
      <Group title="Price"><label htmlFor="maxp" className="flex justify-between text-[15px]"><span>Up to</span><b className="tabular-nums">${f.max}</b></label><input id="maxp" type="range" min={9} max={MAXP} value={f.max} onChange={e => set("max", +e.target.value >= MAXP ? "" : e.target.value)} className="range mt-2 w-full" style={{ ["--p" as string]: `${((f.max - 9) / (MAXP - 9)) * 100}%` }} /></Group>
      <Group title="Show"><Check on={f.stock} label="In stock only" onClick={() => set("stock", f.stock ? "" : "1")} /><Check on={f.kind === "coffee"} label="Coffee only" onClick={() => set("kind", f.kind === "coffee" ? "" : "coffee")} /><Check on={f.kind === "tools"} label="Brewing tools" onClick={() => set("kind", f.kind === "tools" ? "" : "tools")} /></Group>
    </>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)] pb-24 pt-[clamp(16px,3vw,40px)]">
      <h1 className="font-display text-[clamp(52px,9vw,128px)] font-extrabold leading-[.9] tracking-[-0.045em]">{f.taste.length === 1 ? <><span className="relative inline-block"><span className="absolute -inset-x-[.08em] bottom-[.04em] top-[.14em] -rotate-1 rounded-[.1em] bg-taste" aria-hidden /><span className="relative text-taste-ink">{f.taste[0]}</span></span> coffee</> : "The shop"}</h1>
      <div className="mt-8 grid gap-x-10 lg:grid-cols-[250px_1fr]">
        <aside className="max-lg:hidden" aria-label="Filters">{filters}</aside>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative min-w-[180px] flex-1"><span className="sr-only">Search the shop</span><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search coffee, origin or a note" className="h-12 w-full rounded-full bg-card pl-11 pr-4 text-[15.5px] shadow-[0_0_0_1px_var(--color-line)] outline-none focus:shadow-[0_0_0_2px_var(--color-ink)]" /></label>
            <button onClick={() => setPanel(true)} className="btn btn-line btn-sm h-12 lg:hidden"><SlidersHorizontal size={16} />Filters{chips.length > 0 && <b className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11.5px] text-paper">{chips.length}</b>}</button>
            <Select label="Sort by" value={f.sort} options={SORTS as [string, string][]} onChange={v => set("sort", v === "featured" ? "" : v)} className="min-w-[210px] max-sm:flex-1" />
            <div className="flex rounded-full bg-card p-1 shadow-[0_0_0_1px_var(--color-line)]" role="group" aria-label="View">{[["grid", LayoutGrid], ["list", List]].map(([v, I]) => { const Icon = I as typeof List; return <button key={v as string} aria-pressed={f.view === v} aria-label={`${v} view`} onClick={() => set("view", v === "grid" ? "" : "list")} className={cn("grid h-10 w-10 place-items-center rounded-full", f.view === v && "bg-ink text-paper")}><Icon size={17} /></button>; })}</div>
          </div>
          <div className="mt-4 flex min-h-9 flex-wrap items-center gap-2 text-[14.5px]">
            <p className="mr-1 font-semibold tabular-nums" aria-live="polite">{items.length} {items.length === 1 ? "product" : "products"}</p>
            <AnimatePresence initial={false}>{chips.map(([l, off]) => <motion.button layout key={l} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .8 }} onClick={off} aria-label={`Remove filter ${l}`} className="flex items-center gap-1.5 rounded-full bg-ink py-1 pl-3 pr-2 capitalize text-paper">{l}<X size={14} /></motion.button>)}</AnimatePresence>
            {chips.length > 0 && <button onClick={clear} className="ml-1 font-semibold underline underline-offset-4">Clear all</button>}
          </div>
          {items.length ? (
            <ul className={cn("mt-5 grid gap-[clamp(10px,1.2vw,18px)]", f.view === "list" ? "grid-cols-1" : "grid-cols-2 xl:grid-cols-3")}>
              <AnimatePresence mode="popLayout" initial={false}>
                {items.map(it => <motion.li layout key={it.slug} initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .92 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}><ProductCard it={it} row={f.view === "list"} /></motion.li>)}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="mt-10 rounded-[22px] bg-card px-6 py-16 text-center shadow-[0_0_0_1px_var(--color-line)]"><p className="font-display text-[32px] font-extrabold tracking-[-0.03em]">Nothing tastes like that yet</p><p className="mx-auto mt-2 max-w-[40ch] text-muted">No product matches every filter you picked. Loosen one, or start again.</p><button onClick={clear} className="btn btn-ink mt-6">Reset filters</button></div>
          )}
        </div>
      </div>
      <AnimatePresence>
        {panel && (
          <motion.div className="fixed inset-0 z-[80] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-ink/40" aria-label="Close filters" onClick={() => setPanel(false)} />
            <motion.div role="dialog" aria-label="Filters" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} className="absolute inset-x-0 bottom-0 max-h-[86svh] overflow-y-auto rounded-t-[26px] bg-paper px-5 pb-6">
              <div className="sticky top-0 z-[1] flex items-center justify-between bg-paper py-4"><b className="font-display text-[22px] font-extrabold">Filters</b><button onClick={() => setPanel(false)} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-ink/8"><X size={20} /></button></div>
              {filters}
              <button onClick={() => setPanel(false)} className="btn btn-ink sticky bottom-3 mt-3 w-full">Show {items.length} products</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
