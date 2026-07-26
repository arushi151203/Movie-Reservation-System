import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import movie from "../data/movie";
import seatsData from "../data/seats";

import SeatGrid from "../components/seatSelection/SeatGrid";
import SeatLegend from "../components/seatSelection/SeatLegend";
import SeatSummary from "../components/seatSelection/SeatSummary";
import CountdownTimer from "../components/seatSelection/CountdownTimer";
import BookingConfirmationModal from "../components/seatSelection/BookingConfirmationModal";

import "../styles/SeatSelection.css";

export default function SeatSelectionPage() {
  const navigate = useNavigate();

  const seats = useMemo(() => seatsData, []);

  const [selectedSeats, setSelectedSeats] = useState([
    "D5",
    "D6",
    "C7",
  ]);

  const [showModal, setShowModal] = useState(false);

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

  const handleExpire = useCallback(() => {
    setSelectedSeats([]);
  }, []);

  const totalPrice = selectedSeats.length * movie.price;

  // Open Confirmation Popup
  const handleContinue = () => {
    if (selectedSeats.length === 0) return;
    setShowModal(true);
  };

  // Close Popup
  const handleCancel = () => {
    setShowModal(false);
  };

  // Confirm Booking
  const handleConfirm = () => {
    const booking = {
      id: Date.now(),
      movie,
      seats: selectedSeats,
      totalPrice,
      bookedAt: new Date().toLocaleString(),
      status: "Confirmed",
    };

    // Save booking
    localStorage.setItem("booking", JSON.stringify(booking));

    setShowModal(false);

    // Navigate
    navigate("/my-bookings");
  };

  return (
    <div className="seat-page">

      <button
        className="back-link"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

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

      <div className="timer-wrapper">
        <CountdownTimer
          selectedSeats={selectedSeats}
          onExpire={handleExpire}
        />
      </div>

      <div className="screen-container">
        <div className="screen-line"></div>

        <p className="screen-label">
          SCREEN
        </p>
      </div>

      <SeatGrid
        seats={seats}
        selectedSeats={selectedSeats}
        onSeatSelect={handleSeatSelect}
      />

      <SeatLegend />

      <SeatSummary
        selectedSeats={selectedSeats}
        totalPrice={totalPrice}
        onContinue={handleContinue}
      />

      <BookingConfirmationModal
        open={showModal}
        movie={movie}
        seats={selectedSeats}
        totalPrice={totalPrice}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />

    </div>
  );
}