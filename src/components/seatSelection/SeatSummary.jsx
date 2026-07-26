import React from "react";

const PRICE_PER_SEAT = 16;

export default function SeatSummary({
  selectedSeats,
  onContinue,
}) {
  const totalPrice = selectedSeats.length * PRICE_PER_SEAT;

  return (
    <div className="seat-summary">
      <div className="summary-left">
        <p className="summary-heading">
          Selected Seats
        </p>

        {selectedSeats.length === 0 ? (
          <p className="summary-empty">
            No seats selected
          </p>
        ) : (
          <>
            <div className="selected-seat-list">
              {selectedSeats.map((seat) => (
                <span
                  key={seat}
                  className="selected-seat-chip"
                >
                  {seat}
                </span>
              ))}
            </div>

            <p className="summary-count">
              {selectedSeats.length}{" "}
              {selectedSeats.length === 1 ? "Seat" : "Seats"}
            </p>
          </>
        )}
      </div>

      <div className="summary-right">
        <div className="price-box">
          <span className="price-label">
            Total
          </span>

          <span className="price-value">
            ${totalPrice}
          </span>
        </div>

        <button
          className="continue-btn"
          disabled={selectedSeats.length === 0}
          onClick={onContinue}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}