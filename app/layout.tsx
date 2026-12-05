import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "./home-enhancements.css";
import "./conversation.css";
import "./business-case.css";

export const metadata: Metadata = {
  title: "iEscrow — Buy with confidence. Sell with clarity.",
  description: "Explore iEscrow's proposed trust platform for Ghana's online transactions. This prototype documents demo agreements only; payment protection is not live."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="prototype-banner">Prototype preview · No real funds are accepted, held, or transferred</div>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="iEscrow home"><span className="brand-mark">i</span> escrow</Link>
          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/learn">Learn &amp; play</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/disputes">Disputes</Link>
          </nav>
          <Link className="button button-small" href="/deals/new">Try demo <span aria-hidden="true">↗</span></Link>
        </header>
        <main>{children}</main>
        <footer className="site-footer"><span>© 2026 iEscrow prototype</span><span>Supported by Elnux Solutions · MyBigMove · Quansco Limited</span></footer>
      </body>
    </html>
  );
}
