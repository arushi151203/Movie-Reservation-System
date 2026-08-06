import { useEffect, useState } from "react";

  const PaymentTimer = () => {
  const getTimeLeft = () => {
    const expiry = sessionStorage.getItem("bookingExpiry");

    if (!expiry) return 0;

    return Math.max(
      0,
      Math.floor((Number(expiry) - Date.now()) / 1000)
    );
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="flex items-center gap-2 rounded-xl border border-[#6B5315] bg-[#241B10] px-4 py-2">
      <span className="text-[#E0AF38] text-sm">⏱</span>

      <span className="text-[14px] text-[#E0AF38]">
        Seats held for
      </span>

      <span className="font-semibold text-[#E0AF38]">
        {minutes}:{seconds}
      </span>
    </div>
  );
};

export default PaymentTimer;