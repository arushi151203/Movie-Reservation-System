import { createContext, useContext, useState, useEffect } from "react";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  /* const [booking, setBooking] = useState({
    id: "123",

    movieTitle: "Whispers in the Deep",
    theatre: "Premiere Suite",

    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",

    showDate: "Mon, Jul 27",
    showTime: "10:30 PM",

    seats: ["C1"],

    pricePerSeat: 18,

    serviceFee: 0.9,

    subtotal: 18,

    total: 18.9,

    reference: "CNV-9X4K2P",
  }); */
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooking = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/bookings");

            const data = await response.json();

            if (data.length > 0) {
                setBooking(data[0]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    loadBooking();
  }, []);

  useEffect(() => {
    const fetchBookings = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/bookings");

            if (!response.ok) {
                throw new Error("Failed to fetch bookings");
            }

            const data = await response.json();

            console.log("Bookings from backend:", data);

            if (Array.isArray(data) && data.length > 0) {
                setBooking(data[0]);
            }
        } catch (error) {
            console.error("Booking API Error:", error.message);
        }
    };
    fetchBookings();
  }, []);

  return (
    <BookingContext.Provider value={{booking, setBooking, loading}}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);