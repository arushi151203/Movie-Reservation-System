import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { createBooking, getBooking } from "../services/bookingService";
import PaymentTimer from "../components/payment/PaymentTimer";
import OrderSummaryCard from "../components/payment/OrderSummaryCard";

const OrderSummaryPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingId } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionStorage.getItem("bookingExpiry")) {
      const expiry = Date.now() + 10 * 60 * 1000;
      sessionStorage.setItem("bookingExpiry", expiry);
    }
  }, []);

  /* We fetch the existing booking from MongoDB.*/

  useEffect(() => {
    const handleBooking = async () => {
      try {
        setLoading(true);
        setError("");

        /* CASE 1:
         * No bookingId means we came directly
         * from Seat Selection. */
        if (!bookingId) {
          const state = location.state;

          if (!state) {
            throw new Error("No booking information received.");
          }

          const { movie, selectedSeats, totalPrice } = state;

          if (!movie || !selectedSeats || selectedSeats.length === 0) {
            throw new Error("Missing seat selection information.");
          }

          /* Prevent duplicate booking creation
             when React StrictMode runs useEffect twice.*/
          const existingBookingId = sessionStorage.getItem("bookingId");

          if (existingBookingId) {
            console.log(
              "Existing booking found:",
              existingBookingId
            );

            navigate(
              `/order-summary/${existingBookingId}`,
              { replace: true }
            );
            return;
          }

          const bookingData = {
            movieTitle: movie.title,

            theatre: movie.theatre || movie.screen || "CineVault IMAX",

            poster: movie.poster,

            showDate: movie.showDate || movie.date || "30 Jul 2026",

            showTime: movie.showTime || movie.time || "7:30 PM",

            seats: selectedSeats,

            pricePerSeat: movie.price,

            subtotal: totalPrice,

            serviceFee: Number((totalPrice * 0.05).toFixed(2)),

            total: Number((totalPrice + totalPrice * 0.05).toFixed(2)),

            paymentStatus: "Pending",

            bookingStatus: "Reserved",
          };

          console.log("Creating booking:", bookingData);
          const createdBooking = await createBooking(bookingData);

          console.log("Booking created:", createdBooking);
          sessionStorage.setItem("bookingId", createdBooking._id);

          navigate(
            `/order-summary/${createdBooking._id}`,
            {
              replace: true,
            }
          );
          return;
        }

        /* CASE 2:
         * We already have a bookingId.
         * Fetch the booking from MongoDB. */
        console.log("Fetching booking:", bookingId);

        const response = await getBooking(bookingId);

        console.log("Booking loaded:", response);

        setBooking(response.booking || response);
      } catch (error) {
        console.error("Failed to load/create booking:", error);
        setError(error.message || "Unable to load booking.");
      } finally {
        setLoading(false);
      }
    };

    handleBooking();
  }, [bookingId, location.state, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090910] text-white flex items-center justify-center">
        Loading booking...
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-[#090910] text-white flex items-center justify-center">
        {error || "Booking not found."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090910] text-white">

      <div className="mx-auto max-w-[650px] pt-16 pb-24">

        {/* Back / Edit Seats */}

        <button
          onClick={() =>
            navigate("/films/:id/seats")
          }
          className="text-[#8E93B5] hover:text-white transition"
        >
          ← Edit Seats
        </button>

        {/* Heading */}

        <div className="mt-8 flex items-center justify-between">
          <h1
            className="text-[40px]"
            style={{
              fontFamily:
                "var(--font-display)",
            }}
          >
            Order Summary
          </h1>

          <PaymentTimer />
        </div>

        {/* Order Summary */}
        <OrderSummaryCard
          booking={booking}
        />

        {/* Proceed to Payment */}
        <button
          onClick={() =>
            navigate(
              `/payment/${booking._id}`
            )
          }
          className="
            mt-8
            h-16
            w-full
            rounded-2xl
            bg-[#D4A12A]
            text-[18px]
            font-semibold
            text-black
            transition
            hover:bg-[#E0AF38]
            active:scale-[0.99]
          "
        >
          Proceed to Payment →
        </button>
      </div>
    </div>
  );
};

export default OrderSummaryPage;