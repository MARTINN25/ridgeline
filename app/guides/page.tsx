import type { Metadata } from "next";
import Link from "next/link";
import { ToolArt } from "@/components/art";
import { Poster } from "@/components/poster";
import { GuidesTiles } from "@/components/home/rest";

export const metadata: Metadata = { title: "Brew guides", description: "Four ways to brew, with timers and a ratio calculator." };
export default function Guides() {
  return (
    <>
      <Poster t="citrus" title="Brew guides" tape={["pour-over", "press brewer", "french press", "espresso", "step timers", "water ratio"]} text="Four ways to make a good cup. Each guide has a timer for every step and works out the water for you."
        art={<div className="relative mx-auto aspect-[5/4] w-full max-w-[520px]">{(["kettle", "v60", "grinder"] as const).map((a, i) => <div key={a} className="absolute bottom-0 w-[46%]" style={{ left: `${[0, 28, 58][i]}%`, zIndex: i === 1 ? 2 : 1, transform: `scale(${[.8, 1.1, .78][i]})`, transformOrigin: "bottom" }}><div className="motion-safe:animate-[bagBob_5s_ease-in-out_infinite]" style={{ animationDelay: `${-i * 1.3}s` }}><ToolArt art={a} className="w-full" /></div></div>)}</div>}>
        <Link href="/guides/pour-over/" className="btn btn-ink">Start with pour-over</Link>
      </Poster>
      <GuidesTiles bare />
    </>
  );
}
