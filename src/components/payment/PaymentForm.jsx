const PaymentForm = ({
  formData,
  handleChange,
}) => {

  const handleCardNumber = (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .substring(0, 16);

    const formatted = value.replace(/(.{4})/g, "$1 ").trim();

    handleChange({
      target: {
        name: "cardNumber",
        value: formatted,
      },
    });
  };

  const handleExpiry = (e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }

    handleChange({
      target: {
        name: "expiry",
        value,
      },
    });
  };

  return (
    <div className="mt-10 space-y-6">

      {/* Card Number */}
      <div>
        <label className="mb-2 block text-[13px] uppercase tracking-[0.18em] text-[#8F95B2]">
          Card Number
        </label>

        <input
          type="text"
          name="cardNumber"
          maxLength={19}
          value={formData.cardNumber}
          onChange={handleCardNumber}
          placeholder="1234 5678 9012 3456"
          className="
            h-13
            w-full
            rounded-2xl
            border
            border-[#2B3148]
            bg-[#121420]
            px-6
            text-lg
            text-white
            placeholder:text-[#777D94]
            outline-none
            focus:border-[#E0AF38]
          "
        />
      </div>

      {/* Cardholder */}
      <div>
        <label className="mb-2 block text-[13px] uppercase tracking-[0.18em] text-[#8F95B2]">
          Cardholder Name
        </label>

        <input
          type="text"
          name="cardHolder"
          value={formData.cardHolder}
          onChange={handleChange}
          placeholder="Cardholder Name"
          className="
            h-13
            w-full
            rounded-2xl
            border
            border-[#2B3148]
            bg-[#121420]
            px-6
            text-lg
            text-white
            placeholder:text-[#777D94]
            outline-none
            focus:border-[#E0AF38]
          "
        />
      </div>

      {/* Expiry + CVV */}
      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="mb-2 block text-[13px] uppercase tracking-[0.18em] text-[#8F95B2]">
            Expiry (MM/YY)
          </label>

          <input
            type="text"
            name="expiry"
            maxLength={5}
            value={formData.expiry}
            onChange={handleExpiry}
            placeholder="08/27"
            className="
              h-13
              w-full
              rounded-2xl
              border
              border-[#2B3148]
              bg-[#121420]
              px-6
              text-lg
              text-white
              placeholder:text-[#777D94]
              outline-none
              focus:border-[#E0AF38]
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-[13px] uppercase tracking-[0.18em] text-[#8F95B2]">
            CVV
          </label>

          <input
            type="password"
            name="cvv"
            maxLength={3}
            value={formData.cvv}
            onChange={handleChange}
            placeholder="•••"
            className="
              h-13
              w-full
              rounded-2xl
              border
              border-[#2B3148]
              bg-[#121420]
              px-6
              text-lg
              text-white
              placeholder:text-[#777D94]
              outline-none
              focus:border-[#E0AF38]
            "
          />
        </div>

      </div>

    </div>
  );
};

export default PaymentForm;