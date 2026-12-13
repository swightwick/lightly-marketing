import type { ReactNode } from "react";
import roomGrid from "../assets/widgets/room-grid.png";
import roomGridHover from "../assets/widgets/room-grid-hover.png";
import allLights from "../assets/widgets/all-lights.png";
import allLightsHover from "../assets/widgets/all-lights-hover.png";
import singleTarget from "../assets/widgets/single-target.png";
import singleTargetHover from "../assets/widgets/single-target-hover.png";
import roomBulbGrid from "../assets/widgets/room-bulb-grid.png";
import roomBulbGridHover from "../assets/widgets/room-bulb-grid-hover.png";

function HoverSwapWidget({
  base,
  hover,
  alt,
  className,
}: {
  base: string;
  hover: string;
  alt: string;
  className: string;
}): ReactNode {
  return (
    <div className={`group relative ${className}`}>
      <img src={base} alt={alt} className="absolute inset-0 h-full w-full rounded-[24px]" />
      <img
        src={hover}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full rounded-[24px] opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
      />
    </div>
  );
}

export function RoomGridWidget() {
  return (
    <HoverSwapWidget
      base={roomGrid}
      hover={roomGridHover}
      alt="Room grid widget"
      className="h-[155px] w-[155px]"
    />
  );
}

export function AllLightsWidget() {
  return (
    <HoverSwapWidget
      base={allLights}
      hover={allLightsHover}
      alt="All lights widget"
      className="h-[155px] w-[155px]"
    />
  );
}

export function SingleTargetWidget() {
  return (
    <HoverSwapWidget
      base={singleTarget}
      hover={singleTargetHover}
      alt="Individual room or light widget"
      className="h-[155px] w-[155px]"
    />
  );
}

export function RoomBulbGridWidget() {
  return (
    <HoverSwapWidget
      base={roomBulbGrid}
      hover={roomBulbGridHover}
      alt="Room and bulb grid widget"
      className="h-[155px] w-[310px]"
    />
  );
}
