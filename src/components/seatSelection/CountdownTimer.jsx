import { useEffect, useState } from "react";

const INITIAL_TIME = 10 * 60; // 10 minutes

export default function CountdownTimer({
  selectedSeats,
  onExpire,
}) {
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);

  useEffect(() => {
    // No seats selected → reset timer
    if (selectedSeats.length === 0) {
      setTimeLeft(INITIAL_TIME);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          onExpire();
          return INITIAL_TIME;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedSeats, onExpire]);

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="countdown-container">
      <span className="countdown-label">
        Seat Hold
      </span>

      <span className="countdown-time">
        {minutes}:{seconds}
      </span>
    </div>
  );
}