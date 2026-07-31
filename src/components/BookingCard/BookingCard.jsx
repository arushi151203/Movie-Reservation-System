import "./BookingCard.css";

const BookingCard = ({ booking, onCancel }) => {
  return (
    <div className="booking-card">

      <div className="booking-left">

        <img
          src={booking.poster}
          alt={booking.movie}
          className="movie-poster"
        />

        <div className="booking-content">

          <h2 className="movie-title">
            {booking.movie}
          </h2>

          <p className="movie-info">
            {booking.theatre} · {booking.date} · {booking.time}
          </p>

          <p className="seat-info">
            {booking.seats.join(", ")}
          </p>

          <div className="booking-footer">

         <span
  className={
    booking.status === "Confirmed"
      ? "status confirmed"
      : "status cancelled"
  }
>
  {booking.status}
</span>

            <span className="booking-code">
              {booking.bookingCode}
            </span>

          </div>

        </div>

      </div>

      <div className="booking-right">

        <h2 className="price">
          ${booking.amount}
        </h2>
<button
  className="cancel-link"
  onClick={onCancel}
  disabled={booking.status === "Cancelled"}
>
  {booking.status === "Cancelled" ? "Cancelled" : "Cancel"}
</button>

      </div>

    </div>
  );
}

export default BookingCard;