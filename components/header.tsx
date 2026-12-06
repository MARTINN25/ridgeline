"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useStore } from "./store";
import { Mark } from "./art";
import { CartLines, EmptyCart, ShipBar, Totals } from "./cart";
import { cn } from "./ui";

const LINKS = [["Shop", "/shop/"], ["Subscriptions", "/subscriptions/"], ["Brew guides", "/guides/"], ["Our story", "/story/"], ["Account", "/account/"]];

export function Header() {
  const { count, ready, drawer, setDrawer, cart } = useStore();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const onPoster = /^(|\/(guides|story|subscriptions|account|cart|checkout)(\/.*)?)$/.test((usePathname() ?? "/").replace(/\/$/, "")) && !solid;   // over the coloured home poster
  useEffect(() => { const f = () => setSolid(scrollY > 24); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { document.documentElement.style.overflow = open || drawer ? "hidden" : ""; }, [open, drawer]);
  useEffect(() => { if (!drawer) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [drawer, setDrawer]);
  return (
    <>
    <header className={cn("sticky top-0 z-50 transition-[background-color,box-shadow] duration-300", solid ? "bg-paper/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent", onPoster && "text-taste-ink")}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-9 px-[clamp(18px,4vw,56px)]">
        <Link href="/" className="flex items-center gap-2 font-display text-[23px] font-extrabold tracking-[-0.03em]" aria-label="Ridgeline Coffee home"><Mark className="w-8" />Ridgeline</Link>
        <nav aria-label="Main" className="hidden lg:block"><ul className="flex gap-7 text-[15.5px] font-medium">{LINKS.map(([l, h]) => <li key={l}><Link href={h} className="underline-offset-[6px] hover:underline">{l}</Link></li>)}</ul></nav>
        <span className="flex-1" />
        <button onClick={() => setDrawer(true)} className="flex items-center gap-2 text-[15.5px] font-medium" aria-haspopup="dialog" aria-label={`Open cart, ${count} items`}>
          <ShoppingBag size={19} />
          <span className="max-sm:hidden">Cart</span>
          <motion.span id="cart-target" key={count} initial={ready && count ? { scale: 1.5 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 16 }}
            className={cn("grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-[12.5px] font-bold tabular-nums", onPoster ? "bg-taste-ink text-taste" : count ? "bg-taste text-taste-ink" : "bg-ink/10")}>{count}</motion.span>
        </button>
        <Link href="/quiz/" className={cn("btn btn-sm hidden lg:inline-flex", onPoster ? "bg-taste-ink text-taste" : "btn-ink")}>Take the quiz</Link>
        <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full lg:hidden"><Menu size={22} /></button>
      </div>
    </header>
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[95]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
            <button className="absolute inset-0 bg-ink/40" aria-label="Close cart" onClick={() => setDrawer(false)} />
            <motion.aside role="dialog" aria-label="Cart" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }} className="absolute inset-y-0 right-0 flex w-[min(440px,100vw)] flex-col bg-paper">
              <div className="flex h-[72px] shrink-0 items-center justify-between px-5"><b className="font-display text-[26px] font-extrabold tracking-[-0.03em]">Cart <span className="text-muted">{count}</span></b><button onClick={() => setDrawer(false)} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full bg-ink/8"><X size={20} /></button></div>
              {cart.length ? (<>
                <div className="flex-1 overflow-y-auto px-5"><ShipBar /><div className="mt-2"><CartLines compact onNav={() => setDrawer(false)} /></div></div>
                <div className="grid shrink-0 gap-3 border-t border-line p-5"><Totals /><Link href="/checkout/" onClick={() => setDrawer(false)} className="btn btn-ink w-full">Checkout</Link><Link href="/cart/" onClick={() => setDrawer(false)} className="text-center text-[14.5px] font-semibold underline underline-offset-4">View the full cart</Link></div>
              </>) : <div className="px-5"><EmptyCart onNav={() => setDrawer(false)} /></div>}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }} className="fixed inset-0 z-[90] flex flex-col bg-taste px-[clamp(18px,4vw,56px)] pb-8 text-taste-ink lg:hidden" role="dialog" aria-label="Menu">
            <div className="flex h-[72px] items-center justify-between"><span className="font-display text-[23px] font-extrabold tracking-[-0.03em]">Ridgeline</span><button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full"><X size={24} /></button></div>
            <ul className="mt-6 grid">{LINKS.map(([l, h], i) => (
              <motion.li key={l} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .05 + i * .05, duration: .4, ease: [.23, 1, .32, 1] }}>
                <Link href={h} onClick={() => setOpen(false)} className="block py-2 font-display text-[clamp(40px,12vw,64px)] font-extrabold leading-none tracking-[-0.04em]">{l}</Link>
              </motion.li>))}
            </ul>
            <Link href="/quiz/" onClick={() => setOpen(false)} className="btn btn-ink mt-auto w-full">Take the quiz</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
