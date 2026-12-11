import { lazy, Suspense } from "react";
import { ScreensCarousel } from "./components/ScreensCarousel";
import { CookieBanner } from "./components/CookieBanner";
import { resetConsent } from "./lib/consent";
import { SITE_URL } from "./siteConfig";
import bulbLogo from "./assets/logo/bulb.svg";
import wordLogo from "./assets/logo/word.svg";

// Below-the-fold content (Widgets section + App Store badge) isn't needed
// for the initial paint, so it's a separate chunk loaded after the hero
// renders rather than part of the critical bundle blocking it.
const BelowFold = lazy(() => import("./components/BelowFold"));

const FEATURES = [
  {
    title: "Quick access",
    desc: "Your rooms and lights are one click away, right from the menu bar and desktop widgets.",
  },
  {
    title: "Super simple & lightweight",
    desc: "No bloat and no clutter. Just your Hue lights and presets, instantly. Does not support multiple bridges or routines.",
  },
  {
    title: "Private by default",
    desc: "No accounts, no analytics, no third-party services. Lightly talks straight to your Hue bridge and nowhere else.",
  },
  {
    title: "Customisable colors & icons",
    desc: "Pick an accent color that fits your setup, light or dark. Set the room icon from the library or upload your own.",
  },
  {
    title: "Quick setup",
    desc: "Pair with your Hue bridge in a few seconds and you're ready to go.",
  },
];

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center gap-20 bg-[var(--color-paper)] px-6 py-20">
      <main className="contents">
        <div className="flex flex-col items-center gap-5">
          <img src={bulbLogo} alt="" className="h-16 w-auto drop-shadow-sm" />
          <img src={wordLogo} alt="Lightly" className="h-7 w-auto" />
        </div>

        <div className="flex w-full max-w-4xl flex-col items-center gap-12 lg:flex-row lg:items-center">
          <ScreensCarousel />

          <div className="flex w-full max-w-sm flex-col items-start gap-10 text-left">
            <h1 className="text-balance text-lg font-normal leading-relaxed text-neutral-500">
              A simple and lightweight Mac app for Philips Hue. Quick access to your rooms and
              lights, with desktop widgets.
            </h1>

            <div className="flex flex-col gap-8">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="flex cursor-default flex-col items-start gap-1.5"
                >
                  <h2 className="font-heading text-base font-semibold text-neutral-900">
                    {f.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-500">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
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

export default App;
