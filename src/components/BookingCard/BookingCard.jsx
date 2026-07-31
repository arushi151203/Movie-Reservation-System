import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaChair,
} from "react-icons/fa";

import "./BookingCard.css";

export default function BookingCard({ booking, onCancel }) {
  const isCancelled = booking.status === "CANCELLED";

  return (
    <div className={`booking-card ${isCancelled ? "cancelled-card" : ""}`}>
      <img
        className="poster"
       src={booking.movie?.poster || "/placeholder.jpg"}
        alt={booking.movie?.title}
      />

      <div className="booking-details">

        <div className="booking-header">

          <div>

            <h2>{booking.movie?.title}</h2>

            <div className="movie-meta">

              {booking.movie?.rating && (
                <span className="rating">
                  ⭐ {booking.movie.rating}
                </span>
              )}

              {booking.movie?.format && (
                <span className="format">
                  {booking.movie.format}
                </span>
              )}

            </div>

          </div>

          <div className="price-status">

            <h3>£{booking.totalPrice?.toFixed(2) || "0.00"}</h3>

            <span
              className={`status-badge ${
                isCancelled
                  ? "cancelled"
                  : "confirmed"
              }`}
            >
              {booking.status}
            </span>

          </div>

        </div>

        <div className="info-row">
          <FaMapMarkerAlt />
          <span>{booking.theatre}</span>
        </div>

        <div className="info-row">

          <FaCalendarAlt />

          <span>
            {new Date(
              booking.showDate
            ).toLocaleDateString()}
          </span>

          <FaClock className="icon-space" />

          <span>{booking.showTime}</span>

        </div>

        <div className="seat-section">

          <FaChair />

          <div className="seat-list">

            {booking.seats?.map((seat) => (
              <span key={seat} className="seat-chip">
                {seat}
              </span>
            ))}

          </div>

        </div>

        <div className="booking-footer">

          <small>
            Booking ID : {booking.bookingCode}
          </small>

          {!isCancelled && (
            <button
              className="cancel-btn"
              onClick={onCancel}
            >
              Cancel Booking
            </button>
          )}

        </div>

      </div>

    </div>
  );
}