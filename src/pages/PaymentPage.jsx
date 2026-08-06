import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PaymentForm from "../components/payment/PaymentForm";
import PaymentCard from "../components/payment/PaymentCard";
import PaymentTimer from "../components/payment/PaymentTimer";
import paymentData from "../data/paymentData";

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

  const handlePayment = () => {
    sessionStorage.removeItem("bookingExpiry");
    if (
      !formData.cardNumber.trim() ||
      !formData.cardHolder.trim() ||
      !formData.expiry.trim() ||
      !formData.cvv.trim()
    ) {
      alert("Please fill in all payment details.");
      return;
    }
    navigate(`/booking-confirmed/${bookingId}`);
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

          <button
            onClick={handlePayment}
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
            Pay ${paymentData.total.toFixed(2)} & Confirm
          </button>

      </div>
    </div>
  );
};

export default PaymentPage;