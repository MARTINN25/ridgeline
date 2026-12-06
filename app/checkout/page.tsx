"use client";

/* Checkout in three steps. Nothing leaves the browser: the "order" is saved to localStorage. */
import Link from "next/link";
import { Poster } from "@/components/poster";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Lock } from "lucide-react";
import { CartLines, EmptyCart, Totals } from "@/components/cart";
import { Order, useStore } from "@/components/store";
import { cn } from "@/components/ui";
import { money } from "@/lib/products";

const STEPS = ["Contact", "Shipping", "Payment"];
type F = Record<string, string>;
const Field = ({ id, label, f, set, err, ...p }: { id: string; label: string; f: F; set: (k: string, v: string) => void; err: F } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <label className="block text-[14.5px] font-semibold">{label}
    <input {...p} id={id} className="field mt-1.5" value={f[id] ?? ""} onChange={e => set(id, e.target.value)} aria-invalid={!!err[id]} aria-describedby={`${id}-e`} />
    <span id={`${id}-e`} className="mt-1 block min-h-[1.2em] text-[13.5px] text-[#C8303F]" role="alert">{err[id]}</span>
  </label>
);

export default function Checkout() {
  const { cart, ready, subtotal, discount, shipping, placeOrder, account } = useStore();
  const [step, setStep] = useState(0), [f, setF] = useState<F>({ method: "standard" }), [err, setErr] = useState<F>({}), [order, setOrder] = useState<Order | null>(null), [openSum, setOpenSum] = useState(false);
  const METHODS = [{ id: "standard", name: "Standard", time: "3 to 5 working days", cost: shipping, eta: "Dec 10 to 12" }, { id: "express", name: "Express", time: "1 to 2 working days", cost: 12, eta: "Dec 8 to 9" }, { id: "pickup", name: "Pick up at the roastery", time: "Ready on Tuesday", cost: 0, eta: "Tuesday, Dec 8" }];
  const M = METHODS.find(m => m.id === f.method)!;
  const set = (k: string, v: string) => {
    if (k === "card") v = v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (k === "exp") { v = v.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = `${v.slice(0, 2)}/${v.slice(2)}`; }
    if (k === "cvc") v = v.replace(/\D/g, "").slice(0, 4);
    setF(x => ({ ...x, [k]: v })); setErr(e => ({ ...e, [k]: "" }));
  };
  const check = () => {
    const e: F = {}, need = (k: string, ok: boolean, m: string) => { if (!ok) e[k] = m; };
    if (step === 0) { need("email", /^\S+@\S+\.\S+$/.test(f.email ?? account?.email ?? ""), "Enter an email like name@example.com."); need("name", (f.name ?? "").trim().length > 1, "Enter your name."); }
    if (step === 1 && f.method !== "pickup") { need("address", (f.address ?? "").trim().length > 4, "Enter a street address."); need("city", (f.city ?? "").trim().length > 1, "Enter a city."); need("zip", /^[\w -]{3,10}$/.test(f.zip ?? ""), "Enter a postal code."); }
    if (step === 2) {
      need("card", (f.card ?? "").replace(/\s/g, "").length >= 15, "Enter the 16 digits on the card.");
      const [mm, yy] = (f.exp ?? "").split("/").map(Number); need("exp", !!mm && mm <= 12 && !!yy && (yy > 26 || (yy === 26 && mm >= 12)), "Use a date in the future, as MM/YY.");
      need("cvc", (f.cvc ?? "").length >= 3, "3 or 4 digits."); need("holder", (f.holder ?? "").trim().length > 2, "Enter the name on the card.");
    }
    setErr(e); return !Object.keys(e).length;
  };
  const next = (ev: React.FormEvent) => { ev.preventDefault(); if (!check()) return; if (step < 2) { setStep(step + 1); scrollTo({ top: 0, behavior: "smooth" }); } else { setOrder(placeOrder(M.name, M.cost)); scrollTo({ top: 0 }); } };

  if (order) return (
    <>
    <Poster t="caramel" title="Thank you, it is roasting" tape={["order placed", "roasting Tuesday", "on its way", "enjoy"]} text={<>Order <b>{order.id}</b>, {money(order.total)}. {M.id === "pickup" ? "Ready for pick-up" : "Expected"} {M.eta}. This is a demo, so nothing was charged and nothing will ship.</>}
      art={<motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: .4 }} className="ml-auto grid aspect-square w-[min(60%,240px)] place-items-center rounded-full bg-ink text-paper max-lg:hidden"><Check className="h-1/2 w-1/2" strokeWidth={3.2} /></motion.span>} />
    <div className="mx-auto max-w-[860px] px-[clamp(18px,4vw,56px)] pb-24">
      <ol className="mt-10 grid gap-0" aria-label="Order tracking">
        {[["Order placed", "Today"], ["Roasting", "Tuesday, Dec 8"], [M.id === "pickup" ? "Ready at the roastery" : "Shipped", M.id === "standard" ? "Dec 9" : "Dec 8"], [M.id === "pickup" ? "Picked up" : "Delivered", M.id === "pickup" ? "Whenever you come by" : M.eta]].map(([t, d], i) => (
          <motion.li key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3 + i * .15 }} className="relative flex gap-4 pb-7 last:pb-0">
            {i < 3 && <i className="absolute left-[13px] top-7 h-full w-0.5 bg-ink/15" />}
            <span className={cn("relative z-[1] grid h-7 w-7 shrink-0 place-items-center rounded-full", i === 0 ? "bg-ink text-paper" : "bg-paper shadow-[inset_0_0_0_2px_color-mix(in_oklab,var(--color-ink)_25%,transparent)]")}>{i === 0 && <Check size={14} strokeWidth={3.5} />}</span>
            <p className="text-[17px] font-bold leading-7">{t}<span className="ml-2 font-normal text-muted">{d}</span></p>
          </motion.li>))}
      </ol>
      <div className="mt-10 flex flex-wrap gap-3"><Link href="/account/" className="btn btn-ink">See it in your account</Link><Link href="/shop/" className="btn btn-line">Keep shopping</Link></div>
    </div>
    </>
  );

  if (ready && !cart.length) return <><Poster compact t="floral" title="Checkout" /><div className="mx-auto max-w-[860px] px-5"><EmptyCart /></div></>;
  const summary = (<><CartLines compact /><div className="mt-5"><Totals ship={M.cost} /></div></>);
  return (
    <>
    <Poster compact t="floral" title="Checkout" tape={["demo checkout", "nothing is charged", "nothing ships", "three short steps"]}>
      <ol className="flex flex-wrap gap-2" aria-label="Steps">{STEPS.map((s, i) => <li key={s}><button type="button" disabled={i > step} onClick={() => setStep(i)} aria-current={i === step ? "step" : undefined} className={cn("flex items-center gap-2 rounded-full py-2 pl-2 pr-4 text-[15px] font-semibold", i === step ? "bg-ink text-paper" : i < step ? "bg-card text-ink" : "bg-ink/10 text-ink/60")}><span className={cn("grid h-7 w-7 place-items-center rounded-full text-[13px] tabular-nums", i === step ? "bg-paper/25" : "bg-ink/10")}>{i < step ? <Check size={13} strokeWidth={3.5} /> : i + 1}</span>{s}</button></li>)}</ol>
    </Poster>
    <div className="mx-auto max-w-[1280px] px-[clamp(18px,4vw,56px)] pb-24">
      <div className="mt-8 grid gap-[clamp(24px,4vw,64px)] lg:grid-cols-[1fr_400px]">
        <div className="lg:order-2">
          <button type="button" onClick={() => setOpenSum(o => !o)} aria-expanded={openSum} className="flex w-full items-center justify-between rounded-[18px] bg-card px-5 py-4 text-[16px] font-bold shadow-[0_0_0_1px_var(--color-line)] lg:hidden">Order summary<span className="flex items-center gap-2 tabular-nums">{money(subtotal - discount + M.cost)}<ChevronDown size={18} className={cn("transition-transform", openSum && "rotate-180")} /></span></button>
          <AnimatePresence initial={false}>{openSum && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden"><div className="pt-3">{summary}</div></motion.div>}</AnimatePresence>
          <aside className="h-fit rounded-[24px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)] max-lg:hidden lg:sticky lg:top-[96px]"><p className="font-display text-[22px] font-extrabold">Order summary</p>{summary}</aside>
        </div>
        <form onSubmit={next} noValidate className="lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20, transition: { duration: .12 } }} transition={{ duration: .3, ease: [.23, 1, .32, 1] }} className="grid gap-1">
              {step === 0 && <><Field id="email" label="Email" type="email" autoComplete="email" placeholder="name@example.com" f={{ ...f, email: f.email ?? account?.email ?? "" }} set={set} err={err} /><Field id="name" label="Full name" autoComplete="name" f={f} set={set} err={err} /><Field id="phone" label="Phone, optional" type="tel" autoComplete="tel" f={f} set={set} err={err} /></>}
              {step === 1 && <>
                <fieldset><legend className="mb-2 text-[14.5px] font-semibold">Delivery method</legend><div role="radiogroup" className="grid gap-2">{METHODS.map(m => <button type="button" key={m.id} role="radio" aria-checked={f.method === m.id} onClick={() => set("method", m.id)} className={cn("flex items-center gap-4 rounded-[16px] p-4 text-left", f.method === m.id ? "bg-card shadow-[0_0_0_2px_var(--color-ink)]" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_18%,transparent)]")}><span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full", f.method === m.id ? "bg-ink" : "shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-ink)_35%,transparent)]")}>{f.method === m.id && <i className="h-2 w-2 rounded-full bg-paper" />}</span><span className="flex-1"><b className="block text-[16px]">{m.name}</b><span className="text-[14px] text-muted">{m.time}</span></span><b className="tabular-nums">{m.cost ? money(m.cost) : "Free"}</b></button>)}</div></fieldset>
                {f.method !== "pickup" ? <div className="mt-5 grid gap-1"><Field id="address" label="Street address" autoComplete="street-address" f={f} set={set} err={err} /><div className="grid grid-cols-[1fr_140px] gap-3"><Field id="city" label="City" autoComplete="address-level2" f={f} set={set} err={err} /><Field id="zip" label="Postal code" autoComplete="postal-code" f={f} set={set} err={err} /></div></div> : <p className="mt-5 rounded-[16px] bg-card p-4 text-[15.5px] shadow-[0_0_0_1px_var(--color-line)]">Ridgeline roastery, 14 Ridge Road, Aspen Vale. Open Tuesday to Saturday, 8 to 4.</p>}
              </>}
              {step === 2 && <>
                <p className="mb-3 flex items-center gap-2 rounded-[14px] bg-taste-soft px-4 py-3 text-[14.5px] font-semibold"><Lock size={16} />Demo checkout. Type any made-up card: nothing is sent or charged.</p>
                <Field id="card" label="Card number" inputMode="numeric" autoComplete="off" placeholder="1234 5678 9012 3456" f={f} set={set} err={err} />
                <div className="grid grid-cols-2 gap-3"><Field id="exp" label="Expiry" inputMode="numeric" autoComplete="off" placeholder="MM/YY" f={f} set={set} err={err} /><Field id="cvc" label="Security code" inputMode="numeric" autoComplete="off" placeholder="123" f={f} set={set} err={err} /></div>
                <Field id="holder" label="Name on card" autoComplete="off" f={f} set={set} err={err} />
              </>}
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex gap-3">{step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="btn btn-line">Back</button>}<button className="btn btn-ink flex-1">{step < 2 ? `Continue to ${STEPS[step + 1].toLowerCase()}` : `Place order, ${money(subtotal - discount + M.cost)}`}</button></div>
        </form>
      </div>
    </div>
    </>
  );
}
