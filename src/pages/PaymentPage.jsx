import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { confirmBooking, getBooking } from "../services/bookingService";
import PaymentForm from "../components/payment/PaymentForm";
import PaymentCard from "../components/payment/PaymentCard";
import PaymentTimer from "../components/payment/PaymentTimer";

const PaymentPage = () => {

  const navigate = useNavigate();
  const { bookingId } = useParams();

  const [formData, setFormData] = useState({
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooking = async () => {
      try {
        console.log("Fetching payment booking:", bookingId);

        const response = await getBooking(bookingId);

        console.log("Payment booking:", response);

        setBooking(response.booking);

      } catch (error) {
        console.error("Failed to load booking:", error);
        setError(error.message || "Unable to load booking.");
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      loadBooking();
    }
  }, [bookingId]);

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    const { cardNumber, cardHolder, expiry, cvv } = formData;

    if (!cardNumber || !cardHolder || !expiry || !cvv) {
      setError("Please fill in all payment details.");
      return;
    }

    try {
      setProcessing(true);
      setError("");

      const confirmedBooking = await confirmBooking(bookingId);
      console.log("Booking confirmed:", confirmedBooking);

      navigate(`/booking-confirmed/${bookingId}`);

    } catch (error) {
      console.error("Payment confirmation failed:", error);
      setError(error.message || "Payment failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#090B13] text-white"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="mx-auto max-w-[650px] px-6 pt-14 pb-20">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="w-full">
            <button onClick={() => navigate(`/order-summary/${bookingId}`)} className="flex items-center gap-2 text-[#8F95B2] hover:text-white transition">
              <span>←</span>
              <span className="text-[15px]">Order Summary</span>
            </button>

            <div className="mt-8 flex items-center justify-between w-full">
              <h1 className="text-[40px] leading-none" style={{ fontFamily: "var(--font-display)" }}>
                Payment
              </h1>

               <PaymentTimer />
            </div>    
          </div>
        </div>

        {/* Payment Card */}
        <div className="mt-8">
          <PaymentCard
            cardHolder={formData.cardHolder}
            expiry={formData.expiry}
            cardNumber={formData.cardNumber}
          />
        </div>

        {/* Form Placeholder */}
          <PaymentForm
            formData={formData}
            handleChange={handleChange}
          />

          {error && (
            <p className="mt-4 text-center text-sm text-red-400">
              {error}
            </p>
         )}

          <button
            onClick={handlePayment}
            disabled={processing}
            className="
              mt-4
              h-14
              w-full
              rounded-2xl
              bg-[#D4A12A]
              text-xl
              font-semibold
              text-black
              transition
              hover:bg-[#E3B23F]"
          >
            {processing ? "Processing..." : `Pay $${Number(booking?.total || 0).toFixed(2)} & Confirm`}
          </button>

      </div>
    </div>
  );
};

export default PaymentPage;