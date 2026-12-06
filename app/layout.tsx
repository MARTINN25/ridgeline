import type { Metadata } from "next";
import { DM_Sans, Gabarito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/store";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const display = Gabarito({ subsets: ["latin"], variable: "--font-display", weight: ["500", "700", "800"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Ridgeline Coffee: pick a taste", template: "%s | Ridgeline Coffee" },
  description: "Small-batch coffee, roasted on Tuesdays. Pick a taste and we find the coffee.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* ?shot = screenshot mode: intros start in their final state */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');if(/[?&]shot/.test(location.search))document.documentElement.setAttribute('data-shot','')" }} />
      </head>
      <body className="font-sans antialiased">
        <StoreProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
          <Header />
          <main id="main" className="min-h-[70svh]">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
