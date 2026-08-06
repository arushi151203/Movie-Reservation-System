import BookingSuccessSection from "../components/payment/BookingSuccessSection";
import BookingReferenceCard from "../components/payment/BookingReferenceCard";
import { useNavigate } from "react-router-dom";
import paymentData from "../data/paymentData";

const BookingConfirmedPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-[#090B13] text-white"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="mx-auto max-w-[620px] px-6 py-14">

        <button 
          onClick={() => navigate("/films")}
          className="text-[#8F95B2] hover:text-white transition">
          ← Back to Home
        </button>

        <BookingSuccessSection />

        <BookingReferenceCard paymentData={paymentData} />

        <div className="mt-6 flex justify-center gap-4 space-y-4">
          <button
            onClick={() => navigate("/films")}
            className="
            mt-4
            w-[280px]
            h-16
            rounded-2xl
            bg-[#D4A12A]
            text-lg
            font-semibold
            text-black
            transition
            hover:bg-[#E0AF38]"
          >
            Browse Films
          </button>
          
          <button
            onClick={() => navigate("/my-bookings")}
            className="
            mt-4
            w-[280px]
            h-16
            rounded-2xl
            border
            border-[#2A2E45]
            bg-transparent
            text-lg
            font-semibold
            text-white
            transition
            hover:bg-[#181C28]"
          >
            My Bookings
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmedPage;