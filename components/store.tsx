"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { CoffeeBag } from "./bag";
import { Review, isCoffee, item, unitPrice } from "@/lib/products";

/* Everything a shopper changes lives here and in localStorage, so the demo survives a reload */
export interface Line { id: string; slug: string; size: number; grind: string; every: number; qty: number }
export interface Order { id: string; date: string; lines: Line[]; total: number; status: "Roasting" | "Shipped" | "Delivered"; method: string }
export interface Sub { id: string; slug: string; size: number; grind: string; every: number; paused: boolean; skip: boolean }
export interface Account { name: string; email: string; addresses: string[] }
interface Saved { cart: Line[]; wish: string[]; promo: string; orders: Order[]; subs: Sub[]; account: Account | null; reviews: Review[] }
const EMPTY: Saved = { cart: [], wish: [], promo: "", orders: [], subs: [], account: null, reviews: [] };
interface Flight { id: number; slug: string; x: number; y: number; dx: number; dy: number }
type Opts = { size?: number; grind?: string; every?: number };

interface Store extends Saved {
  ready: boolean; count: number; subtotal: number; discount: number; shipping: number; total: number;
  drawer: boolean; setDrawer: (v: boolean) => void;
  add: (slug: string, qty?: number, from?: Element | null, o?: Opts) => void;
  setQty: (id: string, qty: number) => void; remove: (id: string) => void;
  toggleWish: (slug: string) => void; applyPromo: (code: string) => boolean;
  placeOrder: (method: string, shipCost: number) => Order;
  signIn: (email: string) => void; signOut: () => void; addAddress: (a: string) => void; removeAddress: (i: number) => void;
  updateSub: (id: string, p: Partial<Sub>) => void; cancelSub: (id: string) => void;
  addReview: (r: Review) => void; reset: () => void;
}
const Ctx = createContext<Store | null>(null);
const KEY = "ridgeline:v1";
export const FREE_SHIP = 40;
const day = (n: number) => new Date(Date.UTC(2026, 11, 5 + n)).toISOString().slice(0, 10);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<Saved>(EMPTY);
  const [ready, setReady] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [flights, setFlights] = useState<Flight[]>([]);
  useEffect(() => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); setS({ ...EMPTY, ...v, cart: (v.cart ?? []).filter((l: Line) => l.id) }); } catch { /* fresh start */ } setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } }, [s, ready]);
  const up = (p: (v: Saved) => Partial<Saved>) => setS(v => ({ ...v, ...p(v) }));

  const value = useMemo<Store>(() => {
    const subtotal = s.cart.reduce((a, l) => a + unitPrice(l.slug, l.size, l.every) * l.qty, 0);
    const discount = s.promo === "RIDGE10" ? Math.round(subtotal * 10) / 100 : 0;
    const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIP ? 0 : 5;
    return {
      ...s, ready, drawer, setDrawer, subtotal, discount, shipping, total: subtotal - discount + shipping,
      count: s.cart.reduce((a, l) => a + l.qty, 0),
      add: (slug, qty = 1, from, o = {}) => {
        const it = item(slug); if (!it) return;
        const size = isCoffee(it) ? o.size ?? 250 : 0, grind = isCoffee(it) ? o.grind ?? "Whole bean" : "", every = isCoffee(it) ? o.every ?? 0 : 0;
        const id = `${slug}-${size}-${grind}-${every}`;
        const put = () => up(v => ({ cart: v.cart.some(l => l.id === id) ? v.cart.map(l => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...v.cart, { id, slug, size, grind, every, qty }] }));
        // a little bag flies from the button to the cart, and the count changes when it lands
        const to = document.getElementById("cart-target")?.getBoundingClientRect(), a = from?.getBoundingClientRect();
        if (!a || !to || !isCoffee(it) || matchMedia("(prefers-reduced-motion: reduce)").matches) { put(); return; }
        const x = a.left + a.width / 2, y = a.top + a.height / 2;
        setFlights(f => [...f, { id: Date.now() + Math.random(), slug, x, y, dx: to.left + to.width / 2 - x, dy: to.top + to.height / 2 - y }]);
        setTimeout(put, 620);
      },
      setQty: (id, qty) => up(v => ({ cart: qty < 1 ? v.cart.filter(l => l.id !== id) : v.cart.map(l => (l.id === id ? { ...l, qty: Math.min(20, qty) } : l)) })),
      remove: id => up(v => ({ cart: v.cart.filter(l => l.id !== id) })),
      toggleWish: slug => up(v => ({ wish: v.wish.includes(slug) ? v.wish.filter(x => x !== slug) : [...v.wish, slug] })),
      applyPromo: code => { const ok = code.trim().toUpperCase() === "RIDGE10"; up(() => ({ promo: ok ? "RIDGE10" : "" })); return ok; },
      placeOrder: (method, shipCost) => {
        const order: Order = { id: `RC-${1042 + s.orders.length}`, date: day(0), lines: s.cart, total: Math.round((subtotal - discount + shipCost) * 100) / 100, status: "Roasting", method };
        const subs = s.cart.filter(l => l.every).map((l, i) => ({ id: `SUB-${s.subs.length + i + 1}`, slug: l.slug, size: l.size, grind: l.grind, every: l.every, paused: false, skip: false }));
        up(v => ({ orders: [order, ...v.orders], subs: [...v.subs, ...subs], cart: [], promo: "" }));
        return order;
      },
      signIn: email => up(v => ({
        account: { name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()) || "Guest", email, addresses: v.account?.addresses ?? ["14 Ridge Road, Flat 2, Aspen Vale, CO 81611"] },
        // a first sign-in gets some history, so the account has something to show
        orders: v.orders.length ? v.orders : [
          { id: "RC-1038", date: day(-9), lines: [{ id: "a", slug: "tuesday-blend", size: 500, grind: "Filter", every: 0, qty: 1 }, { id: "b", slug: "paper-filters", size: 0, grind: "", every: 0, qty: 1 }], total: 36.75, status: "Delivered", method: "Standard" },
          { id: "RC-1041", date: day(-2), lines: [{ id: "c", slug: "el-paraiso", size: 250, grind: "Whole bean", every: 2, qty: 1 }], total: 21.15, status: "Shipped", method: "Standard" },
        ],
        subs: v.subs.length ? v.subs : [{ id: "SUB-1", slug: "el-paraiso", size: 250, grind: "Whole bean", every: 2, paused: false, skip: false }],
      })),
      signOut: () => up(() => ({ account: null })),
      addAddress: a => up(v => (v.account ? { account: { ...v.account, addresses: [...v.account.addresses, a] } } : {})),
      removeAddress: i => up(v => (v.account ? { account: { ...v.account, addresses: v.account.addresses.filter((_, k) => k !== i) } } : {})),
      updateSub: (id, p) => up(v => ({ subs: v.subs.map(x => (x.id === id ? { ...x, ...p } : x)) })),
      cancelSub: id => up(v => ({ subs: v.subs.filter(x => x.id !== id) })),
      addReview: r => up(v => ({ reviews: [r, ...v.reviews] })),
      reset: () => setS(EMPTY),
    };
  }, [s, ready, drawer]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden>
        {flights.map(f => {
          const c = item(f.slug); if (!c || !isCoffee(c)) return null;
          return (
            <motion.div key={f.id} className="absolute w-[72px]" style={{ left: f.x - 36, top: f.y - 52 }}
              initial={{ x: 0, y: 0, scale: .9, rotate: -8, opacity: 1 }}
              animate={{ x: f.dx, y: [0, Math.min(-90, f.dy * .2), f.dy], scale: [.9, 1, .22], rotate: 24, opacity: [1, 1, .7] }}
              transition={{ duration: .68, x: { duration: .68, ease: "linear" }, y: { duration: .68, ease: [.3, 0, .7, 1], times: [0, .38, 1] }, scale: { duration: .68, times: [0, .3, 1] } }}
              onAnimationComplete={() => setFlights(v => v.filter(k => k.id !== f.id))}>
              <CoffeeBag c={c} className="w-full" />
            </motion.div>
          );
        })}
      </div>
    </Ctx.Provider>
  );
}
export const useStore = () => { const s = useContext(Ctx); if (!s) throw new Error("StoreProvider is missing"); return s; };
