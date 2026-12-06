"use client";

import Link from "next/link";
import { CartLines, EmptyCart, Promo, ShipBar, Totals, Upsell } from "@/components/cart";
import { Poster } from "@/components/poster";
import { useStore } from "@/components/store";

export default function CartPage() {
  const { cart, ready } = useStore();
  return (
    <>
    <Poster compact t="citrus" title="Your cart" tape={["free shipping over $40", "RIDGE10 takes 10% off", "roasted Tuesday", "posted in two days"]} text={ready && cart.length ? "Roasted on Tuesday, posted within two days." : undefined} />
    <div className="mx-auto max-w-[1280px] px-[clamp(18px,4vw,56px)] pb-24">
      {!ready ? null : !cart.length ? <EmptyCart /> : (
        <div className="mt-8 grid gap-[clamp(24px,4vw,64px)] lg:grid-cols-[1fr_380px]">
          <div><ShipBar /><div className="mt-4"><CartLines /></div></div>
          <aside className="grid h-fit gap-6 rounded-[24px] bg-card p-6 shadow-[0_0_0_1px_var(--color-line)] lg:sticky lg:top-[96px]"><Promo /><Totals /><Link href="/checkout/" className="btn btn-ink w-full">Checkout</Link><Upsell /></aside>
        </div>
      )}
    </div>
    </>
  );
}
