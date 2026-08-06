const BookingReferenceCard = ({ paymentData }) => {
  return (
    <div
      className="
        mt-12
        rounded-[28px]
        border
        border-[#2A2E45]
        bg-[#12141D]
        p-8
      "
    >
      {/* Booking Reference */}

      <div className="text-center">

        <p className="text-[13px] uppercase tracking-[0.28em] text-[#8F95B2]">
          Booking Reference
        </p>

        <h2 className="mt-3 text-[28px] font-semibold tracking-[0.18em] text-[#D4A12A]">
          {paymentData.bookingReference}
        </h2>

      </div>

      <div className="my-8 h-px bg-[#2A2E45]" />

      {/* Booking Details */}

      <div className="space-y-6">

        <InfoRow
          label="Movie"
          value={paymentData.movieTitle}
        />

        <InfoRow
          label="Theatre"
          value={paymentData.theatre}
        />

        <InfoRow
          label="Date"
          value={paymentData.showDate}
        />

        <InfoRow
          label="Time"
          value={paymentData.showTime}
        />

        <InfoRow
          label="Seats"
          value={paymentData.seats.join(", ")}
        />

      </div>

      <div className="my-8 h-px bg-[#2A2E45]" />

      {/* Price */}

      <div className="space-y-5">

        <InfoRow
          label="Subtotal"
          value={`$${paymentData.subtotal.toFixed(2)}`}
        />

        <InfoRow
          label="Service Fee"
          value={`$${paymentData.serviceFee.toFixed(2)}`}
        />

      </div>

      <div className="my-8 h-px bg-[#2A2E45]" />

      {/* Total */}

      <div className="flex items-center justify-between">

        <span className="text-[16px] font-semibold text-white">
          Total
        </span>

        <span className="text-[16px] font-bold text-[#D4A12A]">
          ${paymentData.total.toFixed(2)}
        </span>

      </div>

    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="flex items-center justify-between">

    <span className="text-[14px] text-[#8F95B2]">
      {label}
    </span>

    <span className="text-[14px] font-medium text-white text-right">
      {value}
    </span>

  </div>
);

export default BookingReferenceCard;