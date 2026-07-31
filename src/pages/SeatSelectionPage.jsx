import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import movies from "../data/movies";
import seatsData from "../data/seats";

import SeatGrid from "../components/seatSelection/SeatGrid";
import SeatLegend from "../components/seatSelection/SeatLegend";
import SeatSummary from "../components/seatSelection/SeatSummary";

import "../styles/SeatSelection.css";

export default function SeatSelectionPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const movie = movies.find((m) => m.id === Number(id)) || movies[0];

  // Future: Replace with API response
  const seats = useMemo(() => seatsData, []);

  const [selectedSeats, setSelectedSeats] = useState([
    "D5",
    "D6",
    "C7",
  ]);

  const handleSeatSelect = (seatId) => {
    const seat = seats.find((s) => s.id === seatId);

    if (!seat) return;

    if (
      seat.status === "reserved" ||
      seat.status === "blocked"
    ) {
      return;
    }

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  // Dynamic Total Price
  const totalPrice = selectedSeats.length * movie.price;

  // Navigate to Checkout (Order Summary)
  const handleContinue = () => {
    if (selectedSeats.length === 0) return;

    navigate("/checkout", {
      state: {
        movie,
        selectedSeats,
        totalPrice,
      },
    });
  };

  return (
    <div className="seat-page">

      {/* Back Button */}
      <button
        className="back-link"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      {/* Movie Details */}
      <div className="movie-header">
        <h1 className="movie-title">
          {movie.title}
        </h1>

        <p className="movie-details">
          {movie.screen}
          {" • "}
          {movie.date}
          {" • "}
          {movie.time}
          {" • "}
          {movie.duration}
          {" • "}
          {movie.language}
          {" • "}
          {movie.format}

          <span className="price">
            {" • "}
            ${movie.price} / seat
          </span>
        </p>
      </div>

      {/* Seat Grid */}
      <SeatGrid
        seats={seats}
        selectedSeats={selectedSeats}
        onSeatSelect={handleSeatSelect}
      />

      {/* Legend */}
      <SeatLegend />

      {/* Booking Summary */}
      <SeatSummary
        selectedSeats={selectedSeats}
        totalPrice={totalPrice}
        onContinue={handleContinue}
      />

    </div>
  );
}