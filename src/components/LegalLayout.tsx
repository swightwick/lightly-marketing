import type { ReactNode } from "react";
import { CookieBanner } from "./CookieBanner";
import { resetConsent } from "../lib/consent";
import { SITE_URL } from "../siteConfig";
import bulbLogo from "../assets/logo/bulb.svg";
import wordLogo from "../assets/logo/word.svg";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalLayout({ title, lastUpdated, children }: LegalLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center gap-16 bg-[var(--color-paper)] px-6 py-20">
      <main className="contents">
        <div className="flex w-full max-w-2xl flex-col items-center gap-5">
          <a href="/" className="flex flex-col items-center gap-5">
            <img src={bulbLogo} alt="" className="h-16 w-auto drop-shadow-sm" />
            <img src={wordLogo} alt="Lightly" className="h-7 w-auto" />
          </a>
          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <h1 className="font-heading text-3xl font-bold text-neutral-900">{title}</h1>
            <p className="text-sm text-neutral-400">Last updated {lastUpdated}</p>
          </div>
        </div>

        <article className="flex w-full max-w-2xl flex-col gap-8 text-left">{children}</article>
      </main>

      <footer className="flex flex-col items-center gap-2 text-xs text-neutral-400">
        <span>© {new Date().getFullYear()} Lightly</span>
        <nav className="flex items-center gap-4">
          <a href="/help/" className="hover:text-neutral-600">
            Help &amp; support
          </a>
          <a href="/privacy/" className="hover:text-neutral-600">
            Privacy
          </a>
          <a href="/terms/" className="hover:text-neutral-600">
            Terms
          </a>
          <button type="button" onClick={resetConsent} className="hover:text-neutral-600">
            Cookie settings
          </button>
        </nav>
        <a href={SITE_URL} className="hover:text-neutral-600">
          {SITE_URL.replace("https://", "")}
        </a>
      </footer>

      <CookieBanner />
    </div>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-heading text-lg font-semibold text-neutral-900">{heading}</h2>
      <div className="flex flex-col gap-3 text-sm leading-relaxed text-neutral-600">
        {children}
      </div>
    </section>
  );
}
