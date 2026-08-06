import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PaymentTimer from "../components/payment/PaymentTimer";
import OrderSummaryCard from "../components/payment/OrderSummaryCard";
import paymentData from "../data/paymentData";

const OrderSummaryPage = () => {
  const navigate = useNavigate();
  const { bookingId } = useParams();

  useEffect(() => {
  if (!sessionStorage.getItem("bookingExpiry")) {
    const expiry = Date.now() + 10 * 60 * 1000;

    sessionStorage.setItem("bookingExpiry", expiry);
  }
}, []);

  return (
    <div className="min-h-screen bg-[#090910] text-white">
      <div className="mx-auto max-w-[650px] pt-16 pb-24">

        {/* Back */}

        <button onClick={() => navigate('/films/:id/seats')} className="text-[#8E93B5] hover:text-white transition">
          ← Edit Seats
        </button>

        {/* Heading */}

        <div className="mt-8 flex items-center justify-between">
          <h1
            className="text-[40px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Order Summary
          </h1>

          <PaymentTimer />
        </div>

        <OrderSummaryCard paymentData={paymentData} />

        <button
          onClick={() => navigate(`/payment/${paymentData.id}`)}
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
          active:scale-[0.99]"
        >
          Proceed to Payment →
        </button>

      </div>
    </div>
  );
};

export default OrderSummaryPage;