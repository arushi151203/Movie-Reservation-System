import Seat from "./Seat";

const rows = ["A", "B", "C", "D", "E", "F"];

export default function SeatGrid({
  seats,
  selectedSeats,
  onSeatSelect,
}) {
  return (
    <div className="cinema-seats">
      {rows.map((row) => {
        const rowSeats = seats.filter((seat) => seat.row === row);

        return (
          <div
            className="seat-row"
            key={row}
          >
            {/* Left Label */}

            <div className="row-name">
              {row}
            </div>

            {/* Seats */}

            <div className="seat-group">
              {rowSeats.map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={selectedSeats.includes(
                    seat.id
                  )}
                  onSelect={onSeatSelect}
                />
              ))}
            </div>

            {/* Right Label */}

            <div className="row-name">
              {row}
            </div>
          </div>
        );
      })}
    </div>
  );
}