import roomGrid from "../assets/widgets/room-grid.png";
import allLights from "../assets/widgets/all-lights.png";
import singleTarget from "../assets/widgets/single-target.png";
import roomBulbGrid from "../assets/widgets/room-bulb-grid.png";

export function RoomGridWidget() {
  return <img src={roomGrid} alt="Room grid widget" className="h-[155px] w-[155px] rounded-[24px]" />;
}

export function AllLightsWidget() {
  return <img src={allLights} alt="All lights widget" className="h-[155px] w-[155px] rounded-[24px]" />;
}

export function SingleTargetWidget() {
  return <img src={singleTarget} alt="Individual room or light widget" className="h-[155px] w-[155px] rounded-[24px]" />;
}

export function RoomBulbGridWidget() {
  return <img src={roomBulbGrid} alt="Room and bulb grid widget" className="h-[155px] w-[310px] rounded-[24px]" />;
}
