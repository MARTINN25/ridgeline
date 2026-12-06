"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, RefreshCw, Trash2 } from "lucide-react";
import { Thumb, tint } from "./card";
import { FREE_SHIP, useStore } from "./store";
import { cn } from "./ui";
import { CoffeeBag } from "./bag";
import { COFFEES, TOOLS, item, money, unitPrice } from "@/lib/products";

export function CartLines({ compact = false, onNav }: { compact?: boolean; onNav?: () => void }) {
  const { cart, setQty, remove } = useStore();
  return (
    <ul className="grid">
      <AnimatePresence initial={false}>
        {cart.map(l => { const it = item(l.slug); if (!it) return null; return (
          <motion.li layout key={l.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .28, ease: [.23, 1, .32, 1] }} className="overflow-hidden">
            <div className="flex gap-3.5 border-b border-line py-4">
              <Link href={`/shop/${l.slug}/`} onClick={onNav} className={cn("grid shrink-0 place-items-center rounded-[12px]", compact ? "h-[84px] w-[70px]" : "h-[108px] w-[90px]")} style={{ background: tint(it) }} aria-label={it.name}><Thumb it={it} className="w-[62%]" /></Link>
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-3 font-display text-[18px] font-extrabold leading-tight"><Link href={`/shop/${l.slug}/`} onClick={onNav} className="truncate hover:underline">{it.name}</Link><span className="tabular-nums">{money(unitPrice(l.slug, l.size, l.every) * l.qty)}</span></p>
                {l.size > 0 && <p className="mt-0.5 text-[14px] text-muted">{l.size === 1000 ? "1 kg" : `${l.size} g`}, {l.grind.toLowerCase()}</p>}
                {l.every > 0 && <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-taste px-2.5 py-0.5 text-[12.5px] font-bold text-taste-ink"><RefreshCw size={12} strokeWidth={3} />Every {l.every} weeks, 15% off</p>}
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-9 items-center rounded-full shadow-[inset_0_0_0_1px_var(--color-line)]" role="group" aria-label={`Quantity of ${it.name}`}><button onClick={() => setQty(l.id, l.qty - 1)} aria-label="One less" className="grid h-9 w-9 place-items-center rounded-full"><Minus size={14} /></button><b className="w-5 text-center text-[14.5px] tabular-nums">{l.qty}</b><button onClick={() => setQty(l.id, l.qty + 1)} aria-label="One more" className="grid h-9 w-9 place-items-center rounded-full"><Plus size={14} /></button></div>
                  <button onClick={() => remove(l.id)} aria-label={`Remove ${it.name}`} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-ink/8 hover:text-ink"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          </motion.li>); })}
      </AnimatePresence>
    </ul>
  );
}

export function ShipBar() {
  const { subtotal, discount } = useStore();
  const left = Math.max(0, FREE_SHIP - (subtotal - discount));
  return (
    <div><p className="text-[14.5px] font-semibold">{left ? <>Add {money(left)} more for free shipping</> : "You have free shipping"}</p>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/10"><motion.i className="block h-full origin-left rounded-full bg-taste" animate={{ scaleX: Math.min(1, (subtotal - discount) / FREE_SHIP) }} transition={{ type: "spring", stiffness: 140, damping: 22 }} /></div></div>
  );
}

export function Totals({ ship }: { ship?: number }) {
  const { subtotal, discount, shipping } = useStore(); const s = ship ?? shipping;
  return (
    <dl className="grid gap-2 text-[15.5px]">
      <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{money(subtotal)}</dd></div>
      {discount > 0 && <div className="flex justify-between"><dt className="text-muted">RIDGE10, 10% off</dt><dd className="tabular-nums">−{money(discount)}</dd></div>}
      <div className="flex justify-between"><dt className="text-muted">Shipping</dt><dd className="tabular-nums">{s ? money(s) : "Free"}</dd></div>
      <div className="mt-1 flex justify-between border-t border-line pt-3 font-display text-[22px] font-extrabold"><dt>Total</dt><dd className="tabular-nums">{money(subtotal - discount + s)}</dd></div>
    </dl>
  );
}

export function Promo() {
  const { promo, applyPromo } = useStore();
  const [code, setCode] = useState(""), [msg, setMsg] = useState("");
  return (
    <form onSubmit={e => { e.preventDefault(); setMsg(applyPromo(code) ? "" : "That code is not valid. Try RIDGE10."); }} noValidate>
      <label htmlFor="promo" className="text-[14.5px] font-semibold">Promo code</label>
      <div className="mt-1.5 flex gap-2"><input id="promo" className="field h-12" value={promo || code} disabled={!!promo} onChange={e => { setCode(e.target.value); setMsg(""); }} placeholder="RIDGE10" aria-invalid={!!msg} /><button className="btn btn-line btn-sm h-12" disabled={!!promo}>{promo ? "Applied" : "Apply"}</button></div>
      <p className="mt-1.5 min-h-[1.3em] text-[13.5px] font-semibold text-[#C8303F]" role="alert">{msg}</p>
    </form>
  );
}

export function Upsell() {
  const { cart, add } = useStore();
  const pick = TOOLS.filter(t => !cart.some(l => l.slug === t.slug)).slice(0, 2);
  if (!pick.length) return null;
  return (
    <div><p className="text-[14.5px] font-semibold">Goes with your order</p>
      <ul className="mt-2 grid gap-2">{pick.map(t => <li key={t.slug} className="flex items-center gap-3 rounded-[14px] bg-card p-2 pr-3 shadow-[0_0_0_1px_var(--color-line)]"><span className="grid h-12 w-12 place-items-center rounded-[10px]" style={{ background: tint(t) }}><Thumb it={t} className="w-[76%]" /></span><span className="min-w-0 flex-1 text-[14.5px]"><b className="block truncate">{t.name}</b><span className="text-muted">{money(t.price)}</span></span><button onClick={() => add(t.slug)} className="btn btn-line btn-sm h-9 px-3.5 text-[13.5px]">Add</button></li>)}</ul></div>
  );
}

export function EmptyCart({ onNav }: { onNav?: () => void }) {
  return <div className="py-12 text-center"><div className="mx-auto mb-6 w-[120px] -rotate-6 motion-safe:animate-[bagBob_5s_ease-in-out_infinite]"><CoffeeBag c={COFFEES.find(c => c.slug === "tuesday-blend")!} className="w-full" /></div><p className="font-display text-[clamp(30px,3vw,44px)] font-extrabold tracking-[-0.03em]">Your cart is empty</p><p className="mt-2 text-muted">Pick a taste and we will find the coffee.</p><Link href="/shop/" onClick={onNav} className="btn btn-ink mt-6">Go to the shop</Link></div>;
}
