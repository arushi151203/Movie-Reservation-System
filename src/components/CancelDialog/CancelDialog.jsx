import "./CancelDialog.css";

function CancelDialog({ open, booking, onClose, onConfirm }) {
  if (!open || !booking) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">

        <h2>Cancel Booking</h2>

        <p className="dialog-text">
          Are you sure you want to cancel your booking for
        </p>

        <h3 className="movie-name">
          {booking.movie}
        </h3>

        <p className="warning-text">
          This action cannot be undone.
        </p>

        <div className="dialog-buttons">

          <button
            className="keep-btn"
            onClick={onClose}
          >
            Keep Booking
          </button>

          <button
            className="danger"
            onClick={onConfirm}
          >
            Cancel Booking
          </button>

        </div>

      </div>
    </div>
  );
}

export default CancelDialog;
