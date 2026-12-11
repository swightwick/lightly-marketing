import { AppStoreBadge } from "./AppStoreBadge";
import {
  AllLightsWidget,
  RoomBulbGridWidget,
  RoomGridWidget,
  SingleTargetWidget,
} from "./WidgetMockup";

const WIDGETS = [
  {
    widget: RoomGridWidget,
    title: "Room grid",
    desc: "See your four favourite rooms at a glance, with brightness shown as a ring around each one.",
  },
  {
    widget: AllLightsWidget,
    title: "All lights",
    desc: "One tap to turn every light in your home on or off, right from your desktop.",
  },
  {
    widget: SingleTargetWidget,
    title: "Individual room or light",
    desc: "Keep it simple with just one room or light to glance at and toggle.",
  },
];

// Everything below the hero: not needed for the initial paint (the LCP
// screenshot and feature list are above the fold), so it's split into its
// own chunk and loaded after the hero renders instead of blocking it.
export default function BelowFold() {
  return (
    <>
      <section className="flex w-full max-w-7xl flex-col items-center gap-10">
        <h2 className="font-heading text-2xl font-semibold text-neutral-900">
          Widgets
        </h2>
        <div className="flex w-full flex-wrap items-start justify-center gap-12">
          {WIDGETS.map(({ widget: Widget, title, desc }) => (
            <div key={title} className="flex flex-col items-center gap-6 text-center">
              <Widget />
              <div className="flex max-w-[260px] flex-col items-center gap-1.5">
                <h3 className="font-heading text-base font-semibold text-neutral-900">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-500">{desc}</p>
              </div>
            </div>
          ))}

          <div className="flex flex-col items-center gap-6 text-center">
            <RoomBulbGridWidget />
            <div className="flex max-w-[260px] flex-col items-center gap-1.5">
              <h3 className="font-heading text-base font-semibold text-neutral-900">
                Room &amp; bulb grid
              </h3>
              <p className="text-sm leading-relaxed text-neutral-500">
                See up to eight rooms or individual bulbs at once, in a wider desktop widget.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AppStoreBadge />
    </>
  );
}
