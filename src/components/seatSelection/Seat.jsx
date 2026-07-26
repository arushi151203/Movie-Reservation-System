export default function Seat({
  seat,
  isSelected,
  onSelect,
}) {
  let className = "seat";

  if (seat.status === "reserved") {
    className += " reserved";
  } else if (seat.status === "blocked") {
    className += " blocked";
  } else if (isSelected) {
    className += " selected";
  } else {
    className += " available";
  }

  return (
    <button
      className={className}
      onClick={() => onSelect(seat.id)}
      disabled={
        seat.status === "reserved" ||
        seat.status === "blocked"
      }
    />
  );
}