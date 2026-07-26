export default function BookingConfirmationModal({
  open,
  movie,
  seats,
  totalPrice,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="booking-modal">

        <h2>Confirm Booking</h2>

        <p className="modal-subtitle">
          Please review your booking details.
        </p>

        <div className="booking-info">

          <div className="booking-row">
            <span>Movie</span>
            <strong>{movie.title}</strong>
          </div>

          <div className="booking-row">
            <span>Screen</span>
            <strong>{movie.screen}</strong>
          </div>

          <div className="booking-row">
            <span>Date</span>
            <strong>{movie.date}</strong>
          </div>

          <div className="booking-row">
            <span>Time</span>
            <strong>{movie.time}</strong>
          </div>

          <div className="booking-row">
            <span>Seats</span>

            <div className="seat-chip-wrapper">
              {seats.map((seat) => (
                <span
                  key={seat}
                  className="seat-chip"
                >
                  {seat}
                </span>
              ))}
            </div>

          </div>

          <div className="booking-row total-row">
            <span>Total</span>
            <strong>${totalPrice}</strong>
          </div>

        </div>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={onConfirm}
          >
            Confirm Booking
          </button>

        </div>

      </div>
    </div>
  );
}