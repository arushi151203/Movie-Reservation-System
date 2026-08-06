const BookingSuccessSection = () => {
  return (
    <div className="mt-10 flex flex-col items-center">

      {/* Success Icon */}

      <div className="relative flex items-center justify-center">

        {/* Outer Glow */}

        <div className="absolute h-22 w-22 rounded-full bg-[#34D399] opacity-15 blur-xl" />

        {/* Circle */}

        <div
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            border-2
            border-[#34D399]
            bg-[#163C30]
          "
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#34D399"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

      </div>

      <h1
        className="mt-8 text-[40px] leading-none text-center"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Booking Confirmed!
      </h1>

      <p className="mt-4 max-w-[420px] text-center text-[16px] leading-7 text-[#8F95B2]">
        Your booking has been confirmed successfully.
      </p>

    </div>
  );
};

export default BookingSuccessSection;