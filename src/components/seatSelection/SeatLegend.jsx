import React from "react";

const legendItems = [
  {
    label: "Available",
    className: "legend-box available",
  },
  {
    label: "Selected",
    className: "legend-box selected",
  },
  {
    label: "Reserved",
    className: "legend-box reserved",
  },
  {
    label: "Blocked",
    className: "legend-box blocked",
  },
];

export default function SeatLegend() {
  return (
    <div className="seat-legend">
      {legendItems.map((item) => (
        <div key={item.label} className="legend-item">
          <div className={item.className}></div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}