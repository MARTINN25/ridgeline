import type { Metadata } from "next";
import Link from "next/link";
import { CoffeeBag } from "@/components/bag";
import { Poster, Reveal } from "@/components/poster";
import { COFFEES, TASTES } from "@/lib/products";

export const metadata: Metadata = { title: "Our story", description: "A small roastery in a mountain town that roasts once a week, on Tuesdays." };
const YEARS = [["2016", "A second-hand roaster", "Two friends buy a one-kilo roaster and set it up in a garage in Aspen Vale."], ["2018", "The Tuesday habit", "Roasting moves to one day a week, so every bag in a batch is the same age."], ["2020", "Direct from farms", "The first coffee bought straight from a grower: El Paraíso in Huila."], ["2023", "Sorted by taste", "The shelves stop being arranged by country and start being arranged by what is in the cup."], ["2026", "Sixteen coffees", "A fifteen-kilo roaster, five tastes, and the same Tuesday."]];
const FACTS = [["16", "coffees, from farms we can name"], ["5", "tastes to shop by"], ["2", "days from roaster to post"]];
export default function Story() {
  const bag = COFFEES.find(c => c.slug === "tuesday-blend")!;
  return (
    <>
      <Poster t="berry" title="We roast on Tuesdays" tape={["since 2016", "one roast day a week", "farms we can name", "sorted by taste", "Aspen Vale"]} text="Ridgeline is a small roastery in a mountain town. We buy coffee from farms we can name, roast it once a week, and send it out within two days."
        art={<div className="mx-auto w-[min(58%,280px)] rotate-6 motion-safe:animate-[bagBob_5s_ease-in-out_infinite]"><CoffeeBag c={bag} className="w-full" /></div>} />
      <div className="mx-auto max-w-[1440px] px-[clamp(18px,4vw,56px)] pb-24">
        <ul className="grid gap-x-[clamp(20px,3vw,56px)] py-[clamp(28px,4vw,64px)] sm:grid-cols-3">{FACTS.map(([n, d], i) => <Reveal as="li" key={d} i={i} className="border-t-[3px] border-ink py-[clamp(16px,2vw,26px)]"><b className="block font-display text-[clamp(120px,15vw,240px)] font-extrabold leading-[.74] tracking-[-0.07em]" style={{ color: TASTES[[2, 3, 4][i]].color }}>{n}</b><p className="mt-5 max-w-[18ch] font-display text-[clamp(22px,2vw,30px)] font-extrabold leading-[1.02] tracking-[-0.03em]">{d}</p></Reveal>)}</ul>
        <p className="max-w-[24ch] font-display text-[clamp(32px,4.4vw,68px)] font-extrabold leading-[.95] tracking-[-0.04em]">Then we do the one thing most roasters skip: we tell you what it tastes like before you buy it.</p>
        <ol className="mt-[clamp(36px,5vw,72px)] grid">{YEARS.map(([y, t, d], i) => (
          <Reveal as="li" key={y} className="group grid items-baseline gap-x-10 gap-y-1 border-t border-line py-[clamp(20px,2.4vw,34px)] md:grid-cols-[minmax(220px,.8fr)_1fr_1.2fr]">
            <span className="font-display text-[clamp(64px,8vw,128px)] font-extrabold leading-[.8] tracking-[-0.06em] tabular-nums transition-colors duration-500" style={{ color: TASTES[i % TASTES.length].color }}>{y}</span>
            <b className="font-display text-[clamp(24px,2.2vw,34px)] font-extrabold leading-tight tracking-[-0.03em]">{t}</b><p className="text-[17.5px] leading-relaxed text-muted">{d}</p>
          </Reveal>))}</ol>
        <Reveal className="mt-[clamp(28px,4vw,56px)] flex flex-wrap items-end justify-between gap-6 border-t-[3px] border-ink pt-[clamp(20px,2.4vw,34px)]"><p className="max-w-[14ch] font-display text-[clamp(44px,7vw,112px)] font-extrabold leading-[.88] tracking-[-0.05em]">Taste what Tuesday made</p><Link href="/shop/" className="btn bg-taste text-taste-ink">Go to the shop</Link></Reveal>
      </div>
    </>
  );
}
