"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Plus, Star } from "lucide-react";
import { CoffeeBag } from "./bag";
import { ToolArt } from "./art";
import { useStore } from "./store";
import { asset, cn } from "./ui";
import { Item, inStock, isCoffee, money, taste } from "@/lib/products";

export function Thumb({ it, className }: { it: Item; className?: string }) {
  return isCoffee(it) ? <CoffeeBag c={it} className={className} shadow={false} /> : <ToolArt art={it.art} className={className} />;
}
export const tint = (it: Item) => (isCoffee(it) ? taste(it.tastes[0]).soft : "#EFE9DB");

/* One product. The tile wears the coffee's taste: a soft tint at rest, the full colour on hover,
   when the bag rises out of the tile and two pieces of what it tastes of pop out from behind it. */
export function ProductCard({ it, row = false }: { it: Item; row?: boolean }) {
  const { add, wish, toggleWish } = useStore();
  const [just, setJust] = useState(false);
  const stock = inStock(it.slug), liked = wish.includes(it.slug), coffee = isCoffee(it) ? it : null;
  const T = coffee ? taste(coffee.tastes[0]) : null;
  const blurb = isCoffee(it) ? it.notes.join(", ") : it.blurb;
  const put = (e: React.MouseEvent<HTMLButtonElement>) => { add(it.slug, 1, e.currentTarget.closest("article")?.querySelector("[data-bag]")); setJust(true); setTimeout(() => setJust(false), 1400); };
  const vars = { ["--c" as string]: T?.color ?? "#191712", ["--s" as string]: T?.soft ?? "#EFE9DB", ["--i" as string]: T?.ink ?? "#FBF7EC" };
  const addBtn = stock
    ? <button onClick={put} aria-label={`Add ${it.name} to cart`} className="relative z-[2] grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-200 ease-[cubic-bezier(.23,1,.32,1)] active:scale-90 [@media(hover:hover)]:hover:scale-110">{just ? <Check size={20} strokeWidth={3} /> : <Plus size={22} strokeWidth={2.6} />}</button>
    : <span className="relative z-[2] rounded-full bg-ink/10 px-3 py-2 text-[13px] font-semibold">Back Tuesday</span>;

  if (row) return (
    <article className="group relative flex items-center gap-4 rounded-[22px] p-3 transition-colors duration-300 [@media(hover:hover)]:hover:bg-[var(--c)] [@media(hover:hover)]:hover:text-[var(--i)]" style={{ ...vars, background: undefined }}>
      <span className="absolute inset-0 -z-[1] rounded-[22px] bg-[var(--s)] transition-colors duration-300 [@media(hover:hover)]:group-hover:bg-[var(--c)]" />
      <Link href={`/shop/${it.slug}/`} aria-label={it.name} className="grid h-[120px] w-[84px] shrink-0 place-items-center"><Thumb it={it} className={coffee ? "w-[62px]" : "w-[80px]"} /></Link>
      <div className="min-w-0 flex-1"><h3 className="font-display text-[22px] font-extrabold leading-none tracking-[-0.03em]"><Link href={`/shop/${it.slug}/`} className="hover:underline">{it.name}</Link></h3><p className="mt-1.5 truncate text-[14.5px] opacity-75">{coffee ? `${coffee.origin}, ${coffee.roast} roast. ${blurb}` : blurb}</p></div>
      <p className="font-display text-[24px] font-extrabold tabular-nums">{money(it.price)}</p>{addBtn}
    </article>
  );

  return (
    <article className="group relative flex h-full flex-col rounded-[26px] px-[clamp(12px,1.3vw,20px)] pb-[clamp(12px,1.3vw,18px)] pt-[clamp(12px,1.3vw,18px)] text-ink transition-colors duration-300 [@media(hover:hover)]:hover:text-[var(--i)]" style={vars}>
      <span className={cn("absolute inset-x-0 bottom-0 -z-[1] rounded-[26px] bg-[var(--s)] transition-[background-color,top] duration-500 ease-[cubic-bezier(.23,1,.32,1)] [@media(hover:hover)]:group-hover:bg-[var(--c)]", coffee ? "top-[14%] [@media(hover:hover)]:group-hover:top-[8%]" : "top-0")} />
      <Link href={`/shop/${it.slug}/`} aria-label={it.name} className="relative mx-auto grid w-full place-items-center" tabIndex={-1}>
        {coffee && [0, 1].map(k => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={k} src={asset(`/img/bits/${coffee.tastes[0]}-${(coffee.slug.length + k * 2) % 4}.webp`)} alt="" aria-hidden className={cn("pointer-events-none absolute w-[26%] scale-0 opacity-0 transition-[scale,opacity,rotate] duration-500 ease-[cubic-bezier(.23,1.4,.32,1)] [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100", k ? "right-[4%] top-[34%] delay-75 group-hover:rotate-[24deg]" : "left-[5%] top-[12%] group-hover:-rotate-[18deg]")} />
        ))}
        <Thumb it={it} className={cn("relative transition-transform duration-500 ease-[cubic-bezier(.23,1,.32,1)] [@media(hover:hover)]:group-hover:-translate-y-3 [@media(hover:hover)]:group-hover:-rotate-3", coffee ? "w-[46%]" : "my-[7%] h-[clamp(150px,17vw,250px)] w-[80%] [@media(hover:hover)]:group-hover:scale-105")} />
      </Link>
      <button onClick={() => toggleWish(it.slug)} aria-pressed={liked} aria-label={liked ? `Remove ${it.name} from wishlist` : `Save ${it.name} to wishlist`} className={cn("absolute right-3 z-[2] grid h-10 w-10 place-items-center rounded-full bg-card text-ink transition-transform active:scale-90", coffee ? "top-[17%]" : "top-3")}><Heart size={18} className={liked ? "fill-[#E23D6D] text-[#E23D6D]" : ""} /></button>
      <h3 className="mt-4 font-display text-[clamp(22px,2vw,30px)] font-extrabold leading-[.95] tracking-[-0.035em]"><Link href={`/shop/${it.slug}/`} className="after:absolute after:inset-0 after:z-[1] after:rounded-[26px]">{it.name}</Link></h3>
      <p className="mt-2 text-[14.5px] leading-snug opacity-75">{blurb}</p>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <p className="leading-none"><span className="flex items-center gap-1 text-[13px] font-semibold opacity-75"><Star size={13} className="fill-current" />{it.rating}{coffee && `, ${coffee.origin}`}</span><b className="mt-1.5 block font-display text-[clamp(26px,2.2vw,34px)] font-extrabold tabular-nums tracking-[-0.03em]">{money(it.price)}</b></p>
        {addBtn}
      </div>
    </article>
  );
}
