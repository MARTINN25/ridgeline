import type { Coffee } from "@/lib/products";
import { Mark } from "./art";
import { asset, cn } from "./ui";

/* One real pouch, photographed blank and white. Each coffee tints it with its own colour (multiply
   keeps the paper's folds), and the design is printed straight on the paper, with no sticker: the
   Ridgeline mark, the coffee's name set large, and a still life of what it tastes of. Everything is
   live type and cut-out photos sized in container units, so it stays sharp at any size; the small
   print drops away when the bag is shown small. */
const lum = (hex: string) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };

export function CoffeeBag({ c, className, title = false, style, shadow = true }: { c: Coffee; className?: string; title?: boolean; style?: React.CSSProperties; shadow?: boolean }) {
  const src = asset("/img/bag.webp"), light = lum(c.bag) > 0.55, print = light ? "#191712" : "#FBF7EC";
  const h = c.slug.length + c.name.length, t = c.tastes[0], pic = (k: number) => asset(`/img/bits/${t}-${(h + k * 2) % 6}.webp`);
  const words = c.name.split(" "), long = Math.max(...words.map(w => w.length)) > 7;
  return (
    <div data-bag className={cn("@container relative aspect-[553/989] select-none", className)} style={style} role={title ? "img" : undefined} aria-label={title ? `${c.name} coffee bag` : undefined} aria-hidden={title ? undefined : true}>
      <div className="absolute inset-0 isolate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" draggable={false} className={cn("absolute inset-0 h-full w-full", shadow && "drop-shadow-[0_5cqw_5cqw_rgba(25,23,18,.32)]")} />
        <span className="absolute inset-0 mix-blend-multiply" style={{ background: c.bag, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }} />
      </div>
      <div className="absolute inset-0 flex flex-col items-center text-center" style={{ color: print }}>
        <Mark className="mt-[20.5cqw] w-[12cqw]" />
        <b className="mt-[.6cqw] font-display text-[6.8cqw] font-extrabold leading-none tracking-[-0.03em]">Ridgeline</b>
        <b className={cn("mt-[23cqw] block px-[7cqw] font-display font-extrabold leading-[.86] tracking-[-0.045em]", long ? "text-[17cqw]" : "text-[21cqw]")}>{words.map(w => <span key={w} className="block">{w}</span>)}</b>
        <span className="mt-[4cqw] block font-display text-[6.4cqw] font-bold leading-none @max-[110px]:hidden">{c.notes.slice(0, 2).join(" + ")}</span>
        {/* what is inside, as a still life */}
        <span className="relative mt-[5cqw] block h-[46cqw] w-[76cqw]">
          {/* eslint-disable @next/next/no-img-element */}
          <img src={pic(1)} alt="" draggable={false} className="absolute left-[2%] top-[14%] h-[60%] w-[38%] -rotate-12 object-contain" />
          <img src={pic(2)} alt="" draggable={false} className="absolute right-[1%] top-[20%] h-[58%] w-[38%] rotate-[14deg] object-contain" />
          <img src={pic(0)} alt="" draggable={false} className="absolute left-[24%] top-0 h-full w-[52%] object-contain drop-shadow-[0_1.4cqw_1.4cqw_rgba(0,0,0,.25)]" />
          {/* eslint-enable @next/next/no-img-element */}
        </span>
        <span className="mt-[5cqw] block text-[5cqw] font-semibold leading-none @max-[170px]:hidden">{c.origin}, {c.roast} roast</span>
        <span className="mt-[2cqw] block text-[4.6cqw] font-medium leading-none opacity-80 @max-[170px]:hidden">whole bean, 250 g</span>
      </div>
      {/* the shop's price tag */}
      <b className="absolute -right-[5%] bottom-[9%] grid h-[27cqw] w-[27cqw] -rotate-[9deg] place-items-center rounded-full bg-[#FBF7EC] font-display text-[10.5cqw] font-extrabold leading-none tabular-nums text-[#191712] shadow-[0_1cqw_2.4cqw_rgba(0,0,0,.3)] @max-[110px]:hidden">${c.price}</b>
    </div>
  );
}
