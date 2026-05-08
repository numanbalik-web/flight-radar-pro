import { divIcon } from "leaflet";

export const getIcon = (flight, isOpen) => {
  return divIcon({
    html: `<img src="/plane.png" alt="plane" style="width:30px;height:30px;transform:rotate(${flight.track}deg)" />`,
    iconSize: [30, 30],
    className: `${isOpen && "passive-marker"} ${isOpen === flight.id && "active-marker"}`,
  });
};

export const formatDate = (time) => {
  if (!time || time === 0) return null;

  const formatted = new Date(time * 1000);

  return formatted.toLocaleTimeString("tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
