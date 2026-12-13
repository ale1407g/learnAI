import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import { SearchButton } from "@/components/Finder";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-body" });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: { default: "Downhill: understand AI by trying it", template: "%s | Downhill" },
  description: "Artificial intelligence explained from zero, with something to try on every page.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top">
          <Link href="/" className="brand">
            <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 3C10 3 12 20 21 20S31 11 38 11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><circle cx="21" cy="14.5" r="4" fill="var(--ball)" /></svg>
            Downhill
          </Link>
          <nav aria-label="Main"><Link href="/#chapters">Chapters</Link><SearchButton /></nav>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <p>On Downhill, a ball rolls towards the lowest error. That is how machines learn.</p>
        </footer>
      </body>
    </html>
  );
}
