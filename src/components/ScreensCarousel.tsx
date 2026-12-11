import { useEffect, useState } from "react";

const SCREENS = [
  {
    src: "/screens/presets-overview.png",
    alt: "Lightly showing the Front room's brightness slider and saved scene presets, with Bright active",
  },
  {
    src: "/screens/presets-favorites.png",
    alt: "Lightly's preset list for a room, with several colour presets starred as favourites",
  },
  {
    src: "/screens/lights-controls.png",
    alt: "Lightly's Lights tab, with individual bulb toggles and brightness sliders",
  },
  {
    src: "/screens/save-preset.png",
    alt: "Lightly saving the current light levels as a new preset",
  },
  {
    src: "/screens/settings-panel.png",
    alt: "Lightly's Settings panel showing the room list, accent colors, and bridge connection status",
  },
  {
    src: "/screens/settings-links.png",
    alt: "Lightly's Settings panel scrolled down to the Help, Terms, and Privacy links",
  },
];

const AUTO_INTERVAL_MS = 4000;

export function ScreensCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % SCREENS.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative aspect-[812/1212] w-[380px] shrink-0 sm:w-[460px]">
      {SCREENS.map(({ src, alt }, i) => (
        <img
          key={src}
          src={src}
          alt={alt}
          aria-hidden={i !== active}
          // Slide 0 is the page's LCP element (preloaded in index.html's
          // <head> too, so the fetch starts before React even hydrates);
          // the rest are just the carousel's other frames, so they
          // shouldn't compete with it for bandwidth.
          fetchPriority={i === 0 ? "high" : "low"}
          decoding={i === 0 ? "sync" : "async"}
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
