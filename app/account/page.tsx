"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, SkipForward, Trash2 } from "lucide-react";
import { ProductCard, Thumb, tint } from "@/components/card";
import { Poster } from "@/components/poster";
import { Select } from "@/components/select";
import { useStore } from "@/components/store";
import { cn } from "@/components/ui";
import { item, money, unitPrice } from "@/lib/products";

const TABS = ["Orders", "Subscriptions", "Addresses", "Wishlist"] as const;
const STATUS = { Roasting: "bg-taste text-taste-ink", Shipped: "bg-ink text-paper", Delivered: "bg-ink/10" } as const;

export default function AccountPage() {
  const s = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Orders");
  const [email, setEmail] = useState(""), [pw, setPw] = useState(""), [err, setErr] = useState(""), [addr, setAddr] = useState("");
  if (!s.ready) return <Poster compact t="cocoa" title="Your account" />;
  if (!s.account) return (
    <div className="pb-24">
      <Poster t="cocoa" title="Your account" tape={["orders", "subscriptions", "addresses", "wishlist"]} text="Orders, subscriptions and saved coffees in one place. This is a demo: any email and password will sign you in." art={
      <form noValidate onSubmit={e => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Enter an email like name@example.com."); return; } if (pw.length < 4) { setErr("Use at least 4 characters for the password."); return; } s.signIn(email); }} className="h-fit rounded-[28px] bg-card p-[clamp(20px,2.2vw,32px)] text-ink shadow-[0_30px_60px_-30px_rgba(25,23,18,.5)]">
        <label className="block text-[14.5px] font-semibold">Email<input type="email" autoComplete="email" className="field mt-1.5" value={email} onChange={e => { setEmail(e.target.value); setErr(""); }} placeholder="name@example.com" /></label>
        <label className="mt-3 block text-[14.5px] font-semibold">Password<input type="password" autoComplete="off" className="field mt-1.5" value={pw} onChange={e => { setPw(e.target.value); setErr(""); }} placeholder="Any made-up password" /></label>
        <p className="mt-2 min-h-[1.3em] text-[14px] font-semibold text-[#C8303F]" role="alert">{err}</p>
        <button className="btn btn-ink mt-1 w-full">Sign in</button>
      </form>} />
    </div>
  );
  return (
    <>
    <Poster compact tape={["orders", "subscriptions", "addresses", "wishlist"]} t="cocoa" title={`Hello, ${s.account.name.split(" ")[0]}`} text={`${s.orders.length} orders, ${s.subs.length} subscriptions, ${s.wish.length} saved.`}><button onClick={s.signOut} className="btn btn-sm bg-card text-ink">Sign out</button></Poster>
    <div className="mx-auto max-w-[1280px] px-[clamp(18px,4vw,56px)] pb-24">
      <div role="tablist" aria-label="Account" className="mt-7 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">{TABS.map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("relative shrink-0 rounded-full px-4 py-2.5 text-[15.5px] font-semibold", tab === t ? "text-paper" : "text-ink")}>{tab === t && <motion.span layoutId="acc-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}<span className="relative">{t}</span></button>)}</div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: .1 } }} transition={{ duration: .25 }} className="mt-6">
          {tab === "Orders" && <ul className="grid gap-3">{s.orders.map(o => (
            <li key={o.id} className="rounded-[22px] bg-card p-5 shadow-[0_0_0_1px_var(--color-line)]">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1"><b className="font-display text-[20px] font-extrabold">{o.id}</b><span className="text-muted">{o.date}</span><span className={cn("rounded-full px-3 py-1 text-[13px] font-bold", STATUS[o.status])}>{o.status}</span><b className="ml-auto tabular-nums">{money(o.total)}</b></p>
              <ul className="mt-3 flex flex-wrap gap-2">{o.lines.map(l => { const it = item(l.slug); return it ? <li key={l.id} className="flex items-center gap-2 rounded-full bg-paper py-1 pl-1 pr-3 text-[14px]"><span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: tint(it) }}><Thumb it={it} className="h-6" /></span>{l.qty} × {it.name}</li> : null; })}</ul>
            </li>))}{!s.orders.length && <li className="text-muted">No orders yet.</li>}</ul>}
          {tab === "Subscriptions" && <ul className="grid gap-3"><AnimatePresence initial={false}>{s.subs.map(u => { const it = item(u.slug); if (!it) return null; return (
            <motion.li layout key={u.id} exit={{ opacity: 0, height: 0 }} className="overflow-hidden rounded-[22px] bg-card shadow-[0_0_0_1px_var(--color-line)]"><div className="flex flex-wrap items-center gap-4 p-5">
              <span className="grid h-[84px] w-[70px] shrink-0 place-items-center rounded-[12px]" style={{ background: tint(it) }}><Thumb it={it} className="w-[62%]" /></span>
              <div className="min-w-[180px] flex-1"><p className="font-display text-[20px] font-extrabold">{it.name}</p><p className="text-[14.5px] text-muted">{u.size === 1000 ? "1 kg" : `${u.size} g`}, {u.grind.toLowerCase()}, {money(unitPrice(u.slug, u.size, u.every))} each</p>
                <p className="mt-1 text-[14.5px] font-semibold">{u.paused ? "Paused. Nothing will ship." : u.skip ? `Next delivery skipped. After that: Dec ${8 + u.every * 7 > 31 ? 8 + u.every * 7 - 31 : 8 + u.every * 7}${8 + u.every * 7 > 31 ? " (Jan)" : ""}` : "Next delivery: Tuesday, Dec 8"}</p></div>
              <Select label="Delivery frequency" value={String(u.every)} options={[["2", "Every 2 weeks"], ["3", "Every 3 weeks"], ["4", "Every 4 weeks"]]} onChange={v => s.updateSub(u.id, { every: +v })} className="w-[190px] max-sm:w-full" />
              <div className="flex gap-2"><button onClick={() => s.updateSub(u.id, { paused: !u.paused, skip: false })} className="btn btn-line btn-sm">{u.paused ? <><Play size={15} />Resume</> : <><Pause size={15} />Pause</>}</button><button onClick={() => s.updateSub(u.id, { skip: !u.skip })} disabled={u.paused} className="btn btn-line btn-sm disabled:opacity-40"><SkipForward size={15} />{u.skip ? "Unskip" : "Skip next"}</button><button onClick={() => s.cancelSub(u.id)} aria-label={`Cancel ${it.name} subscription`} className="grid h-10 w-10 place-items-center rounded-full text-muted hover:bg-ink/8 hover:text-ink"><Trash2 size={17} /></button></div>
            </div></motion.li>); })}</AnimatePresence>{!s.subs.length && <li className="rounded-[22px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)]">No subscriptions. <Link href="/subscriptions/" className="font-semibold underline underline-offset-4">See how they work</Link></li>}</ul>}
          {tab === "Addresses" && <div className="grid gap-3 lg:grid-cols-2"><ul className="grid content-start gap-3">{s.account.addresses.map((a, i) => <li key={a + i} className="flex items-center justify-between gap-4 rounded-[18px] bg-card p-4 pl-5 shadow-[0_0_0_1px_var(--color-line)]">{a}<button onClick={() => s.removeAddress(i)} aria-label="Remove address" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted hover:bg-ink/8 hover:text-ink"><Trash2 size={16} /></button></li>)}{!s.account.addresses.length && <li className="text-muted">No saved addresses.</li>}</ul>
            <form onSubmit={e => { e.preventDefault(); if (addr.trim().length > 7) { s.addAddress(addr.trim()); setAddr(""); } }} className="h-fit rounded-[22px] bg-card p-5 shadow-[0_0_0_1px_var(--color-line)]"><label className="block text-[14.5px] font-semibold">New address<input className="field mt-1.5" value={addr} onChange={e => setAddr(e.target.value)} placeholder="Street, city, postal code" /></label><button className="btn btn-ink mt-3 w-full" disabled={addr.trim().length < 8}>Save address</button></form></div>}
          {tab === "Wishlist" && (s.wish.length ? <ul className="grid grid-cols-2 gap-[clamp(10px,1.2vw,18px)] lg:grid-cols-4">{s.wish.map(w => { const it = item(w); return it ? <li key={w}><ProductCard it={it} /></li> : null; })}</ul> : <p className="text-muted">Nothing saved yet. Tap the heart on any coffee. <Link href="/shop/" className="font-semibold text-ink underline underline-offset-4">Go to the shop</Link></p>)}
        </motion.div>
      </AnimatePresence>
    </div>
    </>
  );
}
