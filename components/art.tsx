import type { Tool } from "@/lib/products";
import { asset, cn } from "./ui";

/* the brewing tools, photographed and cut out */
export function ToolArt({ art, className }: { art: Tool["art"]; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`/img/tools/${art}.webp`)} alt="" draggable={false} className={cn("aspect-square object-contain drop-shadow-[0_14px_12px_rgba(25,23,18,.22)]", className)} />;
}

/* the Ridgeline mark: a ridge line under a small sun */
export function Mark({ className }: { className?: string }) {
  return <svg viewBox="0 0 40 28" className={className} aria-hidden><circle cx="29" cy="7" r="4.4" fill="currentColor" /><path d="M2 25 L13 9 L20 18 L25 12 L38 25" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
