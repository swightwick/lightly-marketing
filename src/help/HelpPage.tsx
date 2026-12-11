import { useState } from "react";
import {
  ChevronDown,
  Compass,
  Link2,
  WifiOff,
  RefreshCw,
  Eraser,
  KeyRound,
  LayoutGrid,
} from "lucide-react";
import { CookieBanner } from "../components/CookieBanner";
import { resetConsent } from "../lib/consent";
import { SITE_URL } from "../siteConfig";
import bulbLogo from "../assets/logo/bulb.svg";
import wordLogo from "../assets/logo/word.svg";

const HOW_TO_STEPS = [
  {
    title: "Open from the menu bar",
    desc: "Click the bulb icon in your menu bar to open Lightly. It stays out of the way until you need it.",
  },
  {
    title: "Pick a room",
    desc: "Use the icons down the left side to switch rooms, or choose \"All rooms\" at the top to control everything at once.",
  },
  {
    title: "Toggle & dim",
    desc: "Flip a room or an individual light on or off, and drag the brightness slider to adjust how bright it is.",
  },
  {
    title: "Use presets",
    desc: "Tap a preset to recall a saved scene instantly. Changed your mind? Set the lights how you like them and \"Save current as preset\" to add a new one.",
  },
  {
    title: "Switch to Lights",
    desc: "Use the Lights tab to fine-tune individual bulbs — brightness and color — rather than the whole room at once.",
  },
  {
    title: "Add a desktop widget",
    desc: "Add any of Lightly's widgets to your desktop or Notification Center for one-tap control without even opening the app.",
  },
  {
    title: "Customize it",
    desc: "Open Settings (the gear icon) to set an accent color, choose a default room, reorder rooms, and manage your bridge connection.",
  },
];

const FAQS = [
  {
    q: "Does Lightly work with my Hue Bridge?",
    a: "Lightly supports the modern square Hue Bridge (2nd generation) over Philips Hue's CLIP v2 API. The original round first-generation bridge isn't supported.",
  },
  {
    q: "Do I need a Hue account or the official Hue app?",
    a: "No account is required. Lightly talks directly to your bridge over your home network — you just need the bridge set up and your lights already added to it (using the Hue app, if you haven't already).",
  },
  {
    q: "Is any of my data sent to a server?",
    a: "No. There's no cloud account and no analytics — Lightly only ever talks to your Hue Bridge, over your own local network.",
  },
  {
    q: "Can I control my lights when I'm away from home?",
    a: "Not currently. Lightly only works while your Mac is on the same local network as your bridge, by design — it keeps things simple, fast, and private.",
  },
  {
    q: "Can I connect more than one bridge?",
    a: "Not yet — Lightly currently supports one paired bridge at a time.",
  },
  {
    q: "Will changing Lightly's accent color affect the official Hue app?",
    a: "No. The accent and secondary colors in Settings are purely cosmetic, just for Lightly's own interface.",
  },
];

const ISSUES = [
  {
    icon: Compass,
    title: "Setup can't find my bridge",
    body: "Quick setup looks up your bridge automatically, which needs a brief internet lookup to Philips' discovery service. If that fails — a restrictive network, a brand new bridge, or no internet access — open the official Hue app, go to Settings → Hue Bridges, and enter that IP address into Lightly manually instead.",
  },
  {
    icon: Link2,
    title: "Pairing keeps failing or times out",
    body: "After you start pairing in Lightly, you have about 30 seconds to press the physical link button on top of your bridge. If it times out, just start the pairing step again and press the button right away this time.",
  },
  {
    icon: WifiOff,
    title: "\"Could not reach bridge\"",
    body: "This shows up whenever Lightly can't reach your bridge over the network — Wi-Fi dropped, the bridge lost power, or your Mac roamed onto a different network. Reconnect to the same network as your bridge and Lightly reconnects automatically; there's no need to re-pair.",
  },
  {
    icon: RefreshCw,
    title: "A toggle or preset didn't seem to apply",
    body: "Lightly updates its own display immediately and sends the change to the bridge in the background. If that specific request drops mid-flight, the screen can be a step ahead of the real bulb until the next refresh. Toggling it again, or just waiting a moment, reconciles the two.",
  },
  {
    icon: Eraser,
    title: "Need to fully reset and re-pair",
    body: "In Settings, press \"Forget\" next to your bridge. This clears the saved bridge, its access key, and your favorited presets from Lightly, so you can walk through Quick setup again from scratch.",
  },
  {
    icon: KeyRound,
    title: "Lightly asks to pair again after reinstalling",
    body: "Your bridge's access key is stored securely in the macOS Keychain, not in a plain settings file, so a normal reinstall keeps it. If you've switched macOS user accounts or cleared Keychain items, Lightly won't find it and will ask you to pair again — that's expected.",
  },
  {
    icon: LayoutGrid,
    title: "A desktop widget looks out of date",
    body: "Widgets read from a snapshot that Lightly updates whenever the main app is open and running. If a widget looks stale, open Lightly once to refresh it.",
  },
];

function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex w-full flex-col gap-3">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60"
          >
            <button
              type="button"
              onClick={() => setOpen(expanded ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={expanded}
            >
              <span className="font-heading text-base font-semibold text-neutral-900">
                {item.q}
              </span>
              <ChevronDown
                className={`size-4 shrink-0 text-neutral-400 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            {expanded && (
              <p className="px-5 pb-4 text-sm leading-relaxed text-neutral-500">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center gap-20 bg-[var(--color-paper)] px-6 py-20">
      <main className="contents">
        <div className="flex w-full max-w-3xl flex-col items-center gap-5">
          <a href="/" className="flex flex-col items-center gap-5">
            <img src={bulbLogo} alt="" className="h-16 w-auto drop-shadow-sm" />
            <img src={wordLogo} alt="Lightly" className="h-7 w-auto" />
          </a>
          <div className="flex flex-col items-center gap-2 text-center mt-12">
            <h1 className="font-heading text-3xl font-bold text-neutral-900">
              Help &amp; support
            </h1>
            <p className="max-w-md text-balance text-base leading-relaxed text-neutral-500">
              How to use Lightly, answers to common questions, and fixes for the
              issues people run into most.
            </p>
          </div>
        </div>

        <section className="flex w-full max-w-3xl flex-col items-center gap-10">
          <h2 className="font-heading text-2xl font-semibold text-neutral-900">
            How to use Lightly
          </h2>
          <ol className="flex w-full flex-col gap-6">
            {HOW_TO_STEPS.map((step, i) => (
              <li key={step.title} className="flex items-start gap-4 text-left">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-900 font-heading text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-base font-semibold text-neutral-900">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-500">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex w-full max-w-3xl flex-col items-center gap-10">
          <h2 className="font-heading text-2xl font-semibold text-neutral-900">
            Frequently asked questions
          </h2>
          <Accordion items={FAQS} />
        </section>

        <section className="flex w-full max-w-3xl flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <h2 className="font-heading text-2xl font-semibold text-neutral-900">
              Common issues
            </h2>
            <p className="max-w-md text-balance text-sm leading-relaxed text-neutral-500">
              Most problems come down to the bridge connection — here's how to
              spot and fix them.
            </p>
          </div>
          <div className="flex w-full flex-col gap-4">
            {ISSUES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex flex-col items-start gap-2.5 rounded-2xl border border-neutral-200 bg-white/60 p-5 text-left"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                    <Icon className="size-4" />
                  </span>
                  <h3 className="font-heading text-sm font-semibold text-neutral-900">
                    {title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-neutral-500">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-heading text-xl font-semibold text-neutral-900">
            Still need help?
          </h2>
          <a
            href="mailto:help@lightlyapp.dev"
            className="text-sm text-neutral-500 hover:text-neutral-700"
          >
            help@lightlyapp.dev
          </a>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-2 text-xs text-neutral-400">
        <span>© {new Date().getFullYear()} Lightly</span>
        <nav className="flex items-center gap-4">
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

export default HelpPage;
