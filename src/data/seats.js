const rows = ["A", "B", "C", "D", "E", "F"];
const seatsPerRow = 10;

// Seats matching the Figma-like layout
const reservedSeats = [
  "A3",
  "B4",
  "B5",
  "C6",
  "D8",
  "E1",
  "E2",
  "F9",
];

const blockedSeats = [];

const seats = rows.flatMap((row) =>
  Array.from({ length: seatsPerRow }, (_, index) => {
    const seatId = `${row}${index + 1}`;

    let status = "available";

    if (reservedSeats.includes(seatId)) {
      status = "reserved";
    }

    if (blockedSeats.includes(seatId)) {
      status = "blocked";
    }

    return {
      id: seatId,
      row,
      number: index + 1,
      status,
    };
  })
);

export default seats;