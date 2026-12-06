"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "./ui";

/* a custom dropdown: opens on click, arrows move, Enter picks, Esc closes */
export function Select({ value, options, onChange, label, className }: { value: string; options: [string, string][]; onChange: (v: string) => void; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const cur = options.find(o => o[0] === value) ?? options[0];
  useEffect(() => {
    if (!open) return;
    setHi(Math.max(0, options.findIndex(o => o[0] === value)));
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("pointerdown", out); return () => removeEventListener("pointerdown", out);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) e.preventDefault();
    if (!open) { if (["ArrowDown", "Enter", " "].includes(e.key)) setOpen(true); return; }
    if (e.key === "ArrowDown") setHi(h => (h + 1) % options.length);
    if (e.key === "ArrowUp") setHi(h => (h - 1 + options.length) % options.length);
    if (e.key === "Enter" || e.key === " ") { onChange(options[hi][0]); setOpen(false); }
  };
  return (
    <div ref={box} className={cn("relative", className)}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${cur[1]}`} onClick={() => setOpen(o => !o)} onKeyDown={key}
        className="flex h-12 w-full items-center justify-between gap-3 rounded-full bg-card pl-5 pr-4 text-[15px] font-medium shadow-[0_0_0_1px_var(--color-line)]">
        <span className="truncate">{cur[1]}</span><ChevronDown size={17} className={cn("shrink-0 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul role="listbox" aria-label={label} initial={{ opacity: 0, y: -6, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, transition: { duration: .12 } }} transition={{ duration: .18, ease: [.23, 1, .32, 1] }}
            className="absolute right-0 top-[56px] z-30 min-w-full origin-top overflow-hidden rounded-[18px] bg-card p-1.5 shadow-[0_0_0_1px_var(--color-line),0_24px_40px_-20px_rgba(25,23,18,.4)]">
            {options.map(([v, l], i) => (
              <li key={v} role="option" aria-selected={v === value} onPointerEnter={() => setHi(i)} onClick={() => { onChange(v); setOpen(false); }}
                className={cn("flex cursor-pointer items-center justify-between gap-6 whitespace-nowrap rounded-[12px] px-3.5 py-2.5 text-[15px]", i === hi && "bg-ink/7", v === value && "font-bold")}>{l}{v === value && <Check size={16} strokeWidth={3} />}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
