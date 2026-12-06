import type { Metadata } from "next";
import Link from "next/link";
import { CoffeeBag } from "@/components/bag";
import { Poster, Reveal } from "@/components/poster";
import { Rhythm } from "@/components/home/rest";
import { COFFEES, TASTES } from "@/lib/products";

export const metadata: Metadata = { title: "Subscriptions", description: "Fresh coffee every 2, 3 or 4 weeks, 15% off. Pause, skip or cancel any time." };
const STEPS = [["Pick a coffee", "Any of the sixteen. Choose the size and the grind on its page."], ["Pick a rhythm", "Every two, three or four weeks. It ships the Tuesday it is roasted."], ["Change it any time", "Pause, skip the next bag or cancel from your account, in one tap."]];
export default function Subs() {
  const bags = COFFEES.filter(c => c.fresh);
  const cols = [TASTES[2], TASTES[0], TASTES[4]];
  return (
    <>
      <Poster t="caramel" title="Never run out" tape={["every 2 weeks", "15% off", "roasted Tuesday", "pause any time", "no contract"]} text="Fresh coffee on a rhythm you set, 15% off every bag. No contract."
        art={<div className="relative mx-auto aspect-[5/4] w-full max-w-[560px]">{bags.slice(0, 3).map((c, i) => <div key={c.slug} className="absolute top-1/2 w-[36%]" style={{ left: `${[4, 32, 60][i]}%`, transform: `translateY(-50%) rotate(${[-10, 2, 11][i]}deg) scale(${[.86, 1.08, .82][i]})`, zIndex: i === 1 ? 2 : 1 }}><div className="motion-safe:animate-[bagBob_5s_ease-in-out_infinite]" style={{ animationDelay: `${-i * 1.4}s` }}><CoffeeBag c={c} className="w-full" /></div></div>)}</div>}>
        <Link href="/shop/" className="btn btn-ink">Choose a coffee</Link><Link href="/account/" className="btn bg-card text-ink">Manage mine</Link>
      </Poster>
      <ol className="mx-auto grid max-w-[1440px] gap-x-[clamp(20px,3vw,56px)] px-[clamp(18px,4vw,56px)] py-[clamp(36px,5vw,80px)] md:grid-cols-3">
        {STEPS.map(([t, d], i) => <Reveal as="li" key={t} i={i} className="border-t-[3px] border-ink py-[clamp(18px,2vw,28px)]">
          <span className="block font-display text-[clamp(120px,15vw,240px)] font-extrabold leading-[.74] tracking-[-0.07em]" style={{ color: cols[i].color }}>{i + 1}</span>
          <b className="mt-6 block font-display text-[clamp(28px,2.8vw,44px)] font-extrabold leading-[.95] tracking-[-0.04em]">{t}</b><p className="mt-3 max-w-[30ch] text-[17.5px] leading-relaxed text-muted">{d}</p></Reveal>)}
      </ol>
      <Rhythm />
    </>
  );
}
