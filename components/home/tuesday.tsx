"use client";

import { motion } from "motion/react";
import { ProductCard } from "@/components/card";
import { COFFEES } from "@/lib/products";

/* This week's roast: four bags you can put in the cart right here */
export function Tuesday() {
  const fresh = COFFEES.filter(c => c.fresh);
  return (
    <section className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)] py-[clamp(56px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-[clamp(40px,6vw,88px)] font-extrabold leading-[.92] tracking-[-0.04em]">Roasted this Tuesday</h2>
        <p className="max-w-[34ch] text-[17px] leading-relaxed text-muted">Four coffees came out of the roaster this week. They ship within two days of roasting.</p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-[clamp(10px,1.4vw,20px)] gap-y-8 lg:grid-cols-4">
        {fresh.map((c, i) => (
          <motion.li key={c.slug} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ type: "spring", stiffness: 140, damping: 20, delay: i * .08 }}><ProductCard it={c} /></motion.li>
        ))}
      </ul>
    </section>
  );
}
