const PaymentCard = ({
  cardHolder,
  expiry,
  cardNumber,
}) => {

  const formatNumber = () => {

    if (!cardNumber) {
      return "•••• •••• •••• ••••";
    }

    return cardNumber
      .replace(/\D/g, "")
      .substring(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  };

  return (

    <div
      className="
      relative
      overflow-hidden
      rounded-[24px]
      h-[205px]
      max-w-[620px]
      border
      border-[#2F3A60]
      "
      style={{
        background:
          "linear-gradient(135deg, #1B2038 0%, #202A49 52%, #234A79 100%)"
      }}
    >

      {/* Right Glow */}

      <div
        className="
        absolute
        -right-10
        -top-10
        h-52
        w-52
        rounded-full
        opacity-30
        blur-3xl
        "
        style={{
          background: "#58A9FF",
        }}
      />

      {/* Soft Diagonal Highlight */}

      <div
        className="
        absolute
        left-20
        -top-10
        h-80
        w-24
        rotate-[-28deg]
        opacity-[0.004]
        "
        style={{
          background:
            "linear-gradient(to bottom,white,transparent)",
        }}
      />

      {/* Content */}

      <div className="relative flex h-full flex-col justify-between p-9">

        {/* Title */}

        <p
          className="
          text-[12px]
          uppercase
          tracking-[0.32em]
          text-[#B4BDD8]
          "
        >
          Payment Card
        </p>

        {/* Card Number */}

        <h2
          className="
          text-[14px]
          tracking-[0.28em]
          font-medium
          text-white
          "
        >
          {formatNumber()}
        </h2>

        {/* Footer */}

        <div className="flex justify-between items-end">

          <div>

            <p className="text-[13px] text-[#B4BDD8]">
              Card Holder
            </p>

            <h3
              className="
              mt-1
              text-[14px]
              font-semibold
              uppercase
              tracking-wide
              "
            >
              {cardHolder || "CardHolder Name"}
            </h3>

          </div>

          <div className="text-right">

            <p className="text-[14px] text-[#B4BDD8]">
              Expires
            </p>

            <h3
              className="
              mt-1
              text-[14px]
              font-medium
              "
            >
              {expiry || "MM/YY"}
            </h3>

          </div>

        </div>

      </div>

    </div>

  );
};

export default PaymentCard;