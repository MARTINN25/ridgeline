"use client";

import Link from "next/link";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState(""), [msg, setMsg] = useState<[boolean, string]>([true, ""]);
  const COLS: [string, [string, string][]][] = [["Shop", [["All coffee", "/shop/?kind=coffee"], ["Brewing tools", "/shop/?kind=tools"], ["Subscriptions", "/subscriptions/"], ["Take the quiz", "/quiz/"]]], ["Learn", [["Brew guides", "/guides/"], ["Our story", "/story/"]]], ["You", [["Account", "/account/"], ["Cart", "/cart/"]]]];
  return (
    <footer className="mt-10 bg-ink text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-[clamp(18px,4vw,56px)] py-[clamp(40px,6vw,80px)] lg:grid-cols-[1.3fr_1fr]">
        <form noValidate onSubmit={e => { e.preventDefault(); const ok = /^\S+@\S+\.\S+$/.test(email); setMsg([ok, ok ? "Noted. This is a demo, so no email is stored or sent." : "Enter an email like name@example.com."]); if (ok) setEmail(""); }}>
          <p className="max-w-[14ch] font-display text-[clamp(36px,5vw,72px)] font-extrabold leading-[.92] tracking-[-0.04em]">Know when Tuesday comes</p>
          <label htmlFor="news" className="mt-5 block text-[15px] text-paper/70">One email a week: what came out of the roaster.</label>
          <div className="mt-2.5 flex max-w-[460px] gap-2"><input id="news" type="email" value={email} onChange={e => { setEmail(e.target.value); setMsg([true, ""]); }} placeholder="name@example.com" autoComplete="email" aria-invalid={!msg[0]} className="h-[52px] min-w-0 flex-1 rounded-full bg-paper/10 px-5 text-[16px] outline-none placeholder:text-paper/45 focus:shadow-[0_0_0_2px_var(--color-taste)]" /><button className="btn bg-taste text-taste-ink">Sign up</button></div>
          <p className="mt-2 min-h-[1.4em] text-[14px] font-semibold" style={{ color: msg[0] ? "var(--color-taste)" : "#FF8C99" }} role="status">{msg[1]}</p>
        </form>
        <nav aria-label="Footer" className="grid grid-cols-3 gap-6">{COLS.map(([h, links]) => <div key={h}><p className="font-display text-[19px] font-extrabold">{h}</p><ul className="mt-3 grid gap-2 text-[15.5px] text-paper/75">{links.map(([l, href]) => <li key={l}><Link href={href} className="hover:text-paper hover:underline">{l}</Link></li>)}</ul></div>)}</nav>
      </div>
      <p className="mx-auto max-w-[1440px] border-t border-paper/15 px-[clamp(18px,4vw,56px)] py-5 text-[14px] text-paper/60">Ridgeline Coffee, 2026. Demo shop. Nothing is charged or shipped.</p>
    </footer>
  );
}
