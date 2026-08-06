const OrderSummaryCard = ({ paymentData }) => {
  return (
    <div
      className="
        mt-10
        rounded-3xl
        border border-[#2A2E45]
        bg-[#13141D]
        p-8
      "
    >
      {/* Movie Section */}

      <div className="flex gap-6">

        {/* Poster */}

        <img
          src={paymentData.poster}
          alt={paymentData.movieTitle}
          className="
            h-34
            w-22
            rounded-xl
            object-cover
            shadow-lg
            flex-shrink-0
          "
        />

        {/* Details */}

        <div className="flex flex-col justify-center">

          <h2 className="text-[18px] font-semibold text-white leading-tight">
            {paymentData.movieTitle}
          </h2>

          <p className="mt-3 text-[14px] text-[#8F95B2]">
            {paymentData.theatre}
          </p>

          <p className="mt-1 text-[14px] text-[#8F95B2]">
            {paymentData.showDate} · {paymentData.showTime}
          </p>

        </div>

    </div>

      {/* Divider */}

    <div className="my-8 h-px bg-[#2A2E45]" />
        {/* Pricing */}
        <div className="space-y-5">

            {/* Seats */}

            <div className="flex items-center justify-between">

                <span className="text-[14px] text-[#8F95B2]">
                    Seats
                </span>

                <span className="text-[14px] font-medium text-white">
                    {paymentData.seats.join(", ")}
                </span>

            </div>

            {/* Seat Cost */}

            <div className="flex items-center justify-between">

                <span className="text-[14px] text-[#8F95B2]">
                    {paymentData.seats.length} × ${paymentData.pricePerSeat}
                </span>

                <span className="text-[14px] text-white">
                    $
                    {(paymentData.pricePerSeat * paymentData.seats.length).toFixed(2)}
                </span>

            </div>

            {/* Service Fee */}

            <div className="flex items-center justify-between">

                <span className="text-[14px] text-[#8F95B2]">
                    Service fee (5%)
                </span>

                <span className="text-[14px] text-[#8F95B2]">
                    ${paymentData.serviceFee.toFixed(2)}
                </span>

            </div>

        </div>

        <div className="my-8 h-px bg-[#2A2E45]" />

            {/* Total */}

            <div className="flex items-center justify-between">

                <span className="text-[16px] font-semibold">
                    Total
                </span>

                <span className="text-[16px] font-bold text-[#D4A12A]">
                    ${paymentData.total.toFixed(2)}
                </span>

            </div>

        </div>
    );
};

export default OrderSummaryCard;