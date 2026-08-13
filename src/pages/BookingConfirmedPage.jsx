import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBooking } from "../services/bookingService";

import BookingReferenceCard from "../components/payment/BookingReferenceCard";
import BookingSuccessSection from "../components/payment/BookingSuccessSection";

const BookingConfirmedPage = () => {
  const navigate = useNavigate();
  const { bookingId } = useParams();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getBooking(bookingId);

        console.log("Confirmed booking:", data);

        setBooking(data.booking);
      } catch (error) {
        console.error("Failed to load booking:", error);

        setError(error.message || "Failed to load booking.");
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#090B13] flex items-center justify-center text-white">
        <p className="text-[#8F95B2]">Loading booking...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#090B13] flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-red-400">{error}</p>

          <button
            onClick={() => navigate("/films")}
            className="mt-6 rounded-2xl bg-[#D4A12A] px-8 py-3 font-semibold text-black"
          >
            Browse Films
          </button>
        </div>
      </div>
    );
  }

  // No booking
  if (!booking) {
    return (
      <div className="min-h-screen bg-[#090B13] flex items-center justify-center text-white">
        <p>No booking found.</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#090B13] text-white"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="mx-auto max-w-[650px] px-6 pt-16 pb-24">

        {/* Success Section */}
        <BookingSuccessSection />

        {/* Booking Reference */}
        <div className="mt-10">
          <BookingReferenceCard
            booking={booking}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="mt-10 flex justify-center gap-4">

          <button
            onClick={() => navigate("/films")}
            className="
              w-full
              rounded-2xl
              bg-[#D4A12A]
              py-4
              text-lg
              font-semibold
              text-black
              transition
              hover:bg-[#E0AF38]
            "
          >
            Browse Films
          </button>

          <button
            onClick={() => navigate("/my-bookings")}
            className="
              w-full
              rounded-2xl
              border
              border-[#2A2E45]
              bg-transparent
              py-4
              text-lg
              font-semibold
              text-white
              transition
              hover:bg-[#181C28]
            "
          >
            My Bookings
          </button>

        </div>

      </div>
    </div>
  );
};

export default BookingConfirmedPage;